(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xr="170",Sh=0,Qr=1,wh=2,Tc=1,Ac=2,Vn=3,hi=0,$e=1,ge=2,ri=0,ts=1,Eo=2,tl=3,el=4,Eh=5,wi=100,Th=101,Ah=102,Rh=103,Ch=104,Ph=200,Lh=201,Dh=202,Ih=203,To=204,Ao=205,Uh=206,Nh=207,kh=208,zh=209,Bh=210,Fh=211,Oh=212,Hh=213,Gh=214,Ro=0,Co=1,Po=2,is=3,Lo=4,Do=5,Io=6,Uo=7,vr=0,Vh=1,Wh=2,li=0,Xh=1,qh=2,Yh=3,Rc=4,Zh=5,jh=6,$h=7,Cc=300,ss=301,as=302,No=303,ko=304,Da=306,zo=1e3,Ti=1001,Bo=1002,Ee=1003,Kh=1004,js=1005,Dn=1006,Oa=1007,Ai=1008,Zn=1009,Pc=1010,Lc=1011,Fs=1012,Mr=1013,Ci=1014,In=1015,Vs=1016,yr=1017,br=1018,os=1020,Dc=35902,Ic=1021,Uc=1022,wn=1023,Nc=1024,kc=1025,es=1026,rs=1027,Sr=1028,wr=1029,zc=1030,Er=1031,Tr=1033,ba=33776,Sa=33777,wa=33778,Ea=33779,Fo=35840,Oo=35841,Ho=35842,Go=35843,Vo=36196,Wo=37492,Xo=37496,qo=37808,Yo=37809,Zo=37810,jo=37811,$o=37812,Ko=37813,Jo=37814,Qo=37815,tr=37816,er=37817,nr=37818,ir=37819,sr=37820,ar=37821,Ta=36492,or=36494,rr=36495,Bc=36283,lr=36284,cr=36285,hr=36286,Jh=3200,Qh=3201,Fc=0,tf=1,oi="",Ne="srgb",us="srgb-linear",Ia="linear",oe="srgb",Di=7680,nl=519,ef=512,nf=513,sf=514,Oc=515,af=516,of=517,rf=518,lf=519,fr=35044,cf=35048,il="300 es",Xn=2e3,Ra=2001;class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ha=Math.PI/180,dr=180/Math.PI;function ci(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function je(i,t,e){return Math.max(t,Math.min(e,i))}function hf(i,t){return(i%t+t)%t}function Ga(i,t,e){return(1-e)*i+e*t}function Ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,s,a,r,o,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],_=n[8],x=s[0],g=s[3],m=s[6],A=s[1],R=s[4],S=s[7],O=s[2],L=s[5],D=s[8];return a[0]=r*x+o*A+l*O,a[3]=r*g+o*R+l*L,a[6]=r*m+o*S+l*D,a[1]=c*x+h*A+f*O,a[4]=c*g+h*R+f*L,a[7]=c*m+h*S+f*D,a[2]=d*x+p*A+_*O,a[5]=d*g+p*R+_*L,a[8]=d*m+p*S+_*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*r-o*c,d=o*l-h*a,p=c*a-r*l,_=e*f+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*r)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*a-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Va.makeScale(t,e)),this}rotate(t){return this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Va=new Ft;function Hc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ff(){const i=Ca("canvas");return i.style.display="block",i}const sl={};function Ds(i){i in sl||(sl[i]=!0,console.warn(i))}function df(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function uf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $t={enabled:!0,workingColorSpace:us,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?Ia:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const al=[.64,.33,.3,.6,.15,.06],ol=[.2126,.7152,.0722],rl=[.3127,.329],ll=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[us]:{primaries:al,whitePoint:rl,transfer:Ia,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:ol,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:al,whitePoint:rl,transfer:oe,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:ol,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});let Ii;class mf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ii===void 0&&(Ii=Ca("canvas")),Ii.width=t.width,Ii.height=t.height;const n=Ii.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ii}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ca("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=qn(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gf=0;class Gc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Wa(s[r].image)):a.push(Wa(s[r]))}else a=Wa(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _f=0;class He extends ps{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=Ti,s=Ti,a=Dn,r=Ai,o=wn,l=Zn,c=He.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=ci(),this.name="",this.source=new Gc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zo:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zo:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Cc;He.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,s=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],_=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const R=(c+1)/2,S=(p+1)/2,O=(m+1)/2,L=(h+d)/4,D=(f+x)/4,N=(_+g)/4;return R>S&&R>O?R<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(R),s=L/n,a=D/n):S>O?S<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),n=L/s,a=N/s):O<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(O),n=D/a,s=N/a),this.set(n,s,a,e),this}let A=Math.sqrt((g-_)*(g-_)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(g-_)/A,this.y=(f-x)/A,this.z=(d-h)/A,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xf extends ps{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new He(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Gc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends xf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vc extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vf extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ms{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const d=a[r+0],p=a[r+1],_=a[r+2],x=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=_,t[e+3]=x;return}if(f!==x||l!==d||c!==p||h!==_){let g=1-o;const m=l*d+c*p+h*_+f*x,A=m>=0?1:-1,R=1-m*m;if(R>Number.EPSILON){const O=Math.sqrt(R),L=Math.atan2(O,m*A);g=Math.sin(g*L)/O,o=Math.sin(o*L)/O}const S=o*A;if(l=l*g+d*S,c=c*g+p*S,h=h*g+_*S,f=f*g+x*S,g===1-o){const O=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=O,c*=O,h*=O,f*=O}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=a[r],d=a[r+1],p=a[r+2],_=a[r+3];return t[e]=o*_+h*f+l*p-c*d,t[e+1]=l*_+h*d+c*f-o*p,t[e+2]=c*_+h*p+o*d-l*f,t[e+3]=h*_-o*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(a/2),d=l(n/2),p=l(s/2),_=l(a/2);switch(r){case"XYZ":this._x=d*h*f+c*p*_,this._y=c*p*f-d*h*_,this._z=c*h*_+d*p*f,this._w=c*h*f-d*p*_;break;case"YXZ":this._x=d*h*f+c*p*_,this._y=c*p*f-d*h*_,this._z=c*h*_-d*p*f,this._w=c*h*f+d*p*_;break;case"ZXY":this._x=d*h*f-c*p*_,this._y=c*p*f+d*h*_,this._z=c*h*_+d*p*f,this._w=c*h*f-d*p*_;break;case"ZYX":this._x=d*h*f-c*p*_,this._y=c*p*f+d*h*_,this._z=c*h*_-d*p*f,this._w=c*h*f+d*p*_;break;case"YZX":this._x=d*h*f+c*p*_,this._y=c*p*f+d*h*_,this._z=c*h*_-d*p*f,this._w=c*h*f-d*p*_;break;case"XZY":this._x=d*h*f-c*p*_,this._y=c*p*f-d*h*_,this._z=c*h*_+d*p*f,this._w=c*h*f+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=a*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{constructor(t=0,e=0,n=0){y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),h=2*(o*e-a*s),f=2*(a*n-r*e);return this.x=e+l*c+r*f-o*h,this.y=n+l*h+o*c-a*f,this.z=s+l*f+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xa=new y,hl=new ms;class Pi{constructor(t=new y(1/0,1/0,1/0),e=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,xn):xn.fromBufferAttribute(a,r),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),Ks.subVectors(this.max,ys),Ui.subVectors(t.a,ys),Ni.subVectors(t.b,ys),ki.subVectors(t.c,ys),Jn.subVectors(Ni,Ui),Qn.subVectors(ki,Ni),mi.subVectors(Ui,ki);let e=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-mi.z,mi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,mi.z,0,-mi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-mi.y,mi.x,0];return!qa(e,Ui,Ni,ki,Ks)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,Ui,Ni,ki,Ks))?!1:(Js.crossVectors(Jn,Qn),e=[Js.x,Js.y,Js.z],qa(e,Ui,Ni,ki,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new y,new y,new y,new y,new y,new y,new y,new y],xn=new y,$s=new Pi,Ui=new y,Ni=new y,ki=new y,Jn=new y,Qn=new y,mi=new y,ys=new y,Ks=new y,Js=new y,gi=new y;function qa(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){gi.fromArray(i,a);const o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=t.dot(gi),c=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Mf=new Pi,bs=new y,Ya=new y;class Ws{constructor(t=new y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Mf.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);const e=bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(Ya)),this.expandByPoint(bs.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new y,Za=new y,Qs=new y,ti=new y,ja=new y,ta=new y,$a=new y;class Wc{constructor(t=new y,e=new y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Za.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(Za);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Qs),o=ti.dot(this.direction),l=-ti.dot(Qs),c=ti.lengthSq(),h=Math.abs(1-r*r);let f,d,p,_;if(h>0)if(f=r*l-o,d=r*o-l,_=a*h,f>=0)if(d>=-_)if(d<=_){const x=1/h;f*=x,d*=x,p=f*(f+r*d+2*o)+d*(r*f+d+2*l)+c}else d=a,f=Math.max(0,-(r*d+o)),p=-f*f+d*(d+2*l)+c;else d=-a,f=Math.max(0,-(r*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-r*a+o)),d=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(f=Math.max(0,-(r*a+o)),d=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+d*(d+2*l)+c);else d=r>0?-a:a,f=Math.max(0,-(r*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Za).addScaledVector(Qs,d),p}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,a){ja.subVectors(e,t),ta.subVectors(n,t),$a.crossVectors(ja,ta);let r=this.direction.dot($a),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ti.subVectors(this.origin,t);const l=o*this.direction.dot(ta.crossVectors(ti,ta));if(l<0)return null;const c=o*this.direction.dot(ja.cross(ti));if(c<0||l+c>r)return null;const h=-o*ti.dot($a);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,n,s,a,r,o,l,c,h,f,d,p,_,x,g){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,h,f,d,p,_,x,g)}set(t,e,n,s,a,r,o,l,c,h,f,d,p,_,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=p,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),a=1/zi.setFromMatrixColumn(t,1).length(),r=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const d=r*h,p=r*f,_=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+_*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=_+p*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,p=l*f,_=c*h,x=c*f;e[0]=d+x*o,e[4]=_*o-p,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-o,e[2]=p*o-_,e[6]=x+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,p=l*f,_=c*h,x=c*f;e[0]=d-x*o,e[4]=-r*f,e[8]=_+p*o,e[1]=p+_*o,e[5]=r*h,e[9]=x-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,p=r*f,_=o*h,x=o*f;e[0]=l*h,e[4]=_*c-p,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,p=r*c,_=o*l,x=o*c;e[0]=l*h,e[4]=x-d*f,e[8]=_*f+p,e[1]=f,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+_,e[10]=d-x*f}else if(t.order==="XZY"){const d=r*l,p=r*c,_=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=r*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yf,t,bf)}lookAt(t,e,n){const s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),ei.crossVectors(n,Qe),ei.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),ei.crossVectors(n,Qe)),ei.normalize(),ea.crossVectors(Qe,ei),s[0]=ei.x,s[4]=ea.x,s[8]=Qe.x,s[1]=ei.y,s[5]=ea.y,s[9]=Qe.y,s[2]=ei.z,s[6]=ea.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],_=n[2],x=n[6],g=n[10],m=n[14],A=n[3],R=n[7],S=n[11],O=n[15],L=s[0],D=s[4],N=s[8],w=s[12],M=s[1],P=s[5],q=s[9],C=s[13],I=s[2],V=s[6],G=s[10],j=s[14],E=s[3],U=s[7],X=s[11],Q=s[15];return a[0]=r*L+o*M+l*I+c*E,a[4]=r*D+o*P+l*V+c*U,a[8]=r*N+o*q+l*G+c*X,a[12]=r*w+o*C+l*j+c*Q,a[1]=h*L+f*M+d*I+p*E,a[5]=h*D+f*P+d*V+p*U,a[9]=h*N+f*q+d*G+p*X,a[13]=h*w+f*C+d*j+p*Q,a[2]=_*L+x*M+g*I+m*E,a[6]=_*D+x*P+g*V+m*U,a[10]=_*N+x*q+g*G+m*X,a[14]=_*w+x*C+g*j+m*Q,a[3]=A*L+R*M+S*I+O*E,a[7]=A*D+R*P+S*V+O*U,a[11]=A*N+R*q+S*G+O*X,a[15]=A*w+R*C+S*j+O*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],_=t[3],x=t[7],g=t[11],m=t[15];return _*(+a*l*f-s*c*f-a*o*d+n*c*d+s*o*p-n*l*p)+x*(+e*l*p-e*c*d+a*r*d-s*r*p+s*c*h-a*l*h)+g*(+e*c*f-e*o*p-a*r*f+n*r*p+a*o*h-n*c*h)+m*(-s*o*h-e*l*f+e*o*d+s*r*f-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],_=t[12],x=t[13],g=t[14],m=t[15],A=f*g*c-x*d*c+x*l*p-o*g*p-f*l*m+o*d*m,R=_*d*c-h*g*c-_*l*p+r*g*p+h*l*m-r*d*m,S=h*x*c-_*f*c+_*o*p-r*x*p-h*o*m+r*f*m,O=_*f*l-h*x*l-_*o*d+r*x*d+h*o*g-r*f*g,L=e*A+n*R+s*S+a*O;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/L;return t[0]=A*D,t[1]=(x*d*a-f*g*a-x*s*p+n*g*p+f*s*m-n*d*m)*D,t[2]=(o*g*a-x*l*a+x*s*c-n*g*c-o*s*m+n*l*m)*D,t[3]=(f*l*a-o*d*a-f*s*c+n*d*c+o*s*p-n*l*p)*D,t[4]=R*D,t[5]=(h*g*a-_*d*a+_*s*p-e*g*p-h*s*m+e*d*m)*D,t[6]=(_*l*a-r*g*a-_*s*c+e*g*c+r*s*m-e*l*m)*D,t[7]=(r*d*a-h*l*a+h*s*c-e*d*c-r*s*p+e*l*p)*D,t[8]=S*D,t[9]=(_*f*a-h*x*a-_*n*p+e*x*p+h*n*m-e*f*m)*D,t[10]=(r*x*a-_*o*a+_*n*c-e*x*c-r*n*m+e*o*m)*D,t[11]=(h*o*a-r*f*a-h*n*c+e*f*c+r*n*p-e*o*p)*D,t[12]=O*D,t[13]=(h*x*s-_*f*s+_*n*d-e*x*d-h*n*g+e*f*g)*D,t[14]=(_*o*s-r*x*s-_*n*l+e*x*l+r*n*g-e*o*g)*D,t[15]=(r*f*s-h*o*s+h*n*l-e*f*l-r*n*d+e*o*d)*D,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,f=o+o,d=a*c,p=a*h,_=a*f,x=r*h,g=r*f,m=o*f,A=l*c,R=l*h,S=l*f,O=n.x,L=n.y,D=n.z;return s[0]=(1-(x+m))*O,s[1]=(p+S)*O,s[2]=(_-R)*O,s[3]=0,s[4]=(p-S)*L,s[5]=(1-(d+m))*L,s[6]=(g+A)*L,s[7]=0,s[8]=(_+R)*D,s[9]=(g-A)*D,s[10]=(1-(d+x))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=zi.set(s[0],s[1],s[2]).length();const r=zi.set(s[4],s[5],s[6]).length(),o=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);const c=1/a,h=1/r,f=1/o;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,e.setFromRotationMatrix(vn),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,s,a,r,o=Xn){const l=this.elements,c=2*a/(e-t),h=2*a/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,_;if(o===Xn)p=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===Ra)p=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Xn){const l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(r-a),d=(e+t)*c,p=(n+s)*h;let _,x;if(o===Xn)_=(r+a)*f,x=-2*f;else if(o===Ra)_=a*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zi=new y,vn=new ae,yf=new y(0,0,0),bf=new y(1,1,1),ei=new y,ea=new y,Qe=new y,fl=new ae,dl=new ms;class un{constructor(t=0,e=0,n=0,s=un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dl.setFromEuler(this),this.setFromQuaternion(dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class Ar{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Sf=0;const ul=new y,Bi=new ms,Fn=new ae,na=new y,Ss=new y,wf=new y,Ef=new ms,pl=new y(1,0,0),ml=new y(0,1,0),gl=new y(0,0,1),_l={type:"added"},Tf={type:"removed"},Fi={type:"childadded",child:null},Ka={type:"childremoved",child:null};class Te extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new y,e=new un,n=new ms,s=new y(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Ft}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(pl,t)}rotateY(t){return this.rotateOnAxis(ml,t)}rotateZ(t){return this.rotateOnAxis(gl,t)}translateOnAxis(t,e){return ul.copy(t).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pl,t)}translateY(t){return this.translateOnAxis(ml,t)}translateZ(t){return this.translateOnAxis(gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ss,na,this.up):Fn.lookAt(na,Ss,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_l),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_l),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),p=r(t.animations),_=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Te.DEFAULT_UP=new y(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new y,On=new y,Ja=new y,Hn=new y,Oi=new y,Hi=new y,xl=new y,Qa=new y,to=new y,eo=new y,no=new le,io=new le,so=new le;class hn{constructor(t=new y,e=new y,n=new y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Mn.subVectors(s,e),On.subVectors(n,e),Ja.subVectors(t,e);const r=Mn.dot(Mn),o=Mn.dot(On),l=Mn.dot(Ja),c=On.dot(On),h=On.dot(Ja),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;const d=1/f,p=(c*l-o*h)*d,_=(r*h-o*l)*d;return a.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Hn.x),l.addScaledVector(r,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(t,e),io.fromBufferAttribute(t,n),so.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(no,a.x),r.addScaledVector(io,a.y),r.addScaledVector(so,a.z),r}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),On.subVectors(t,e),Mn.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),Mn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;Oi.subVectors(s,n),Hi.subVectors(a,n),Qa.subVectors(t,n);const l=Oi.dot(Qa),c=Hi.dot(Qa);if(l<=0&&c<=0)return e.copy(n);to.subVectors(t,s);const h=Oi.dot(to),f=Hi.dot(to);if(h>=0&&f<=h)return e.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Oi,r);eo.subVectors(t,a);const p=Oi.dot(eo),_=Hi.dot(eo);if(_>=0&&p<=_)return e.copy(a);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Hi,o);const g=h*_-p*f;if(g<=0&&f-h>=0&&p-_>=0)return xl.subVectors(a,s),o=(f-h)/(f-h+(p-_)),e.copy(s).addScaledVector(xl,o);const m=1/(g+x+d);return r=x*m,o=d*m,e.copy(n).addScaledVector(Oi,r).addScaledVector(Hi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},ia={h:0,s:0,l:0};function ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=hf(t,1),e=je(e,0,1),n=je(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=ao(r,a,t+1/3),this.g=ao(r,a,t),this.b=ao(r,a,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=Xc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return $t.fromWorkingColorSpace(Fe.copy(this),t),Math.round(je(Fe.r*255,0,255))*65536+Math.round(je(Fe.g*255,0,255))*256+Math.round(je(Fe.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,a=Fe.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Ne){$t.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(ia);const n=Ga(ni.h,ia.h,e),s=Ga(ni.s,ia.s,e),a=Ga(ni.l,ia.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new kt;kt.NAMES=Xc;let Af=0;class gs extends ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=ci(),this.name="",this.blending=ts,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=To,this.blendDst=Ao,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==To&&(n.blendSrc=this.blendSrc),this.blendDst!==Ao&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class se extends gs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=vr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new y,sa=new Nt;class fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fr,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),a=re(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fr&&(t.usage=this.usage),t}}class qc extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Yc extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ae extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rf=0;const rn=new ae,oo=new Te,Gi=new y,tn=new Pi,ws=new Pi,Pe=new y;class pn extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hc(t)?Yc:qc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ft().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return oo.lookAt(t),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ae(n,3))}else{for(let n=0,s=e.count;n<s;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];tn.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(tn.min,ws.min),tn.expandByPoint(Pe),Pe.addVectors(tn.max,ws.max),tn.expandByPoint(Pe)):(tn.expandByPoint(ws.min),tn.expandByPoint(ws.max))}tn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Pe.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pe.fromBufferAttribute(o,c),l&&(Gi.fromBufferAttribute(t,c),Pe.add(Gi)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new y,l[N]=new y;const c=new y,h=new y,f=new y,d=new Nt,p=new Nt,_=new Nt,x=new y,g=new y;function m(N,w,M){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),d.fromBufferAttribute(a,N),p.fromBufferAttribute(a,w),_.fromBufferAttribute(a,M),h.sub(c),f.sub(c),p.sub(d),_.sub(d);const P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(P),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(P),o[N].add(x),o[w].add(x),o[M].add(x),l[N].add(g),l[w].add(g),l[M].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let N=0,w=A.length;N<w;++N){const M=A[N],P=M.start,q=M.count;for(let C=P,I=P+q;C<I;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const R=new y,S=new y,O=new y,L=new y;function D(N){O.fromBufferAttribute(s,N),L.copy(O);const w=o[N];R.copy(w),R.sub(O.multiplyScalar(O.dot(w))).normalize(),S.crossVectors(L,w);const P=S.dot(l[N])<0?-1:1;r.setXYZW(N,R.x,R.y,R.z,P)}for(let N=0,w=A.length;N<w;++N){const M=A[N],P=M.start,q=M.count;for(let C=P,I=P+q;C<I;C+=3)D(t.getX(C+0)),D(t.getX(C+1)),D(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new y,a=new y,r=new y,o=new y,l=new y,c=new y,h=new y,f=new y;if(t)for(let d=0,p=t.count;d<p;d+=3){const _=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let p=0,_=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let m=0;m<h;m++)d[_++]=c[p++]}return new fn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new pn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],f=a[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vl=new ae,_i=new Wc,aa=new Ws,Ml=new y,oa=new y,ra=new y,la=new y,ro=new y,ca=new y,yl=new y,ha=new y;class Ot extends Te{constructor(t=new pn,e=new se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){ca.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],f=a[l];h!==0&&(ro.fromBufferAttribute(f,t),r?ca.addScaledVector(ro,h):ca.addScaledVector(ro.sub(e),h))}e.add(ca)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(a),_i.copy(t.ray).recast(t.near),!(aa.containsPoint(_i.origin)===!1&&(_i.intersectSphere(aa,Ml)===null||_i.origin.distanceToSquared(Ml)>(t.far-t.near)**2))&&(vl.copy(a).invert(),_i.copy(t.ray).applyMatrix4(vl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,x=d.length;_<x;_++){const g=d[_],m=r[g.materialIndex],A=Math.max(g.start,p.start),R=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=A,O=R;S<O;S+=3){const L=o.getX(S),D=o.getX(S+1),N=o.getX(S+2);s=fa(this,m,t,n,c,h,f,L,D,N),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const A=o.getX(g),R=o.getX(g+1),S=o.getX(g+2);s=fa(this,r,t,n,c,h,f,A,R,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,x=d.length;_<x;_++){const g=d[_],m=r[g.materialIndex],A=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=A,O=R;S<O;S+=3){const L=S,D=S+1,N=S+2;s=fa(this,m,t,n,c,h,f,L,D,N),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const A=g,R=g+1,S=g+2;s=fa(this,r,t,n,c,h,f,A,R,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Cf(i,t,e,n,s,a,r,o){let l;if(t.side===$e?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===hi,o),l===null)return null;ha.copy(o),ha.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:i}}function fa(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,oa),i.getVertexPosition(l,ra),i.getVertexPosition(c,la);const h=Cf(i,t,e,n,oa,ra,la,yl);if(h){const f=new y;hn.getBarycoord(yl,oa,ra,la,f),s&&(h.uv=hn.getInterpolatedAttribute(s,o,l,c,f,new Nt)),a&&(h.uv1=hn.getInterpolatedAttribute(a,o,l,c,f,new Nt)),r&&(h.normal=hn.getInterpolatedAttribute(r,o,l,c,f,new y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new y,materialIndex:0};hn.getNormal(oa,ra,la,d.normal),h.face=d,h.barycoord=f}return h}class ke extends pn{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],f=[];let d=0,p=0;_("z","y","x",-1,-1,n,e,t,r,a,0),_("z","y","x",1,-1,n,e,-t,r,a,1),_("x","z","y",1,1,t,n,e,s,r,2),_("x","z","y",1,-1,t,n,-e,s,r,3),_("x","y","z",1,-1,t,e,n,s,a,4),_("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(f,2));function _(x,g,m,A,R,S,O,L,D,N,w){const M=S/D,P=O/N,q=S/2,C=O/2,I=L/2,V=D+1,G=N+1;let j=0,E=0;const U=new y;for(let X=0;X<G;X++){const Q=X*P-C;for(let ot=0;ot<V;ot++){const Lt=ot*M-q;U[x]=Lt*A,U[g]=Q*R,U[m]=I,c.push(U.x,U.y,U.z),U[x]=0,U[g]=0,U[m]=L>0?1:-1,h.push(U.x,U.y,U.z),f.push(ot/D),f.push(1-X/N),j+=1}}for(let X=0;X<N;X++)for(let Q=0;Q<D;Q++){const ot=d+Q+V*X,Lt=d+Q+V*(X+1),K=d+(Q+1)+V*(X+1),tt=d+(Q+1)+V*X;l.push(ot,Lt,tt),l.push(Lt,K,tt),E+=6}o.addGroup(p,E,w),p+=E,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=ls(i[e]);for(const s in n)t[s]=n[s]}return t}function Pf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Lf={clone:ls,merge:We};var Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,If=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends gs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=If,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class jc extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new y,bl=new Nt,Sl=new Nt;class Xe extends jc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,bl,Sl),e.subVectors(Sl,bl)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Vi=-90,Wi=1;class Uf extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xe(Vi,Wi,t,e);s.layers=this.layers,this.add(s);const a=new Xe(Vi,Wi,t,e);a.layers=this.layers,this.add(a);const r=new Xe(Vi,Wi,t,e);r.layers=this.layers,this.add(r);const o=new Xe(Vi,Wi,t,e);o.layers=this.layers,this.add(o);const l=new Xe(Vi,Wi,t,e);l.layers=this.layers,this.add(l);const c=new Xe(Vi,Wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class $c extends He{constructor(t,e,n,s,a,r,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ss,super(t,e,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nf extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $c(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),a=new di({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ri});a.uniforms.tEquirect.value=e;const r=new Ot(s,a),o=e.minFilter;return e.minFilter===Ai&&(e.minFilter=Dn),new Uf(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}const lo=new y,kf=new y,zf=new Ft;class ai{constructor(t=new y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=lo.subVectors(n,e).cross(kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(lo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zf.getNormalMatrix(t),s=this.coplanarPoint(lo).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new Ws,da=new y;class Rr{constructor(t=new ai,e=new ai,n=new ai,s=new ai,a=new ai,r=new ai){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],p=s[8],_=s[9],x=s[10],g=s[11],m=s[12],A=s[13],R=s[14],S=s[15];if(n[0].setComponents(l-a,d-c,g-p,S-m).normalize(),n[1].setComponents(l+a,d+c,g+p,S+m).normalize(),n[2].setComponents(l+r,d+h,g+_,S+A).normalize(),n[3].setComponents(l-r,d-h,g-_,S-A).normalize(),n[4].setComponents(l-o,d-f,g-x,S-R).normalize(),e===Xn)n[5].setComponents(l+o,d+f,g+x,S+R).normalize();else if(e===Ra)n[5].setComponents(o,f,x,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Kc(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Bf(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<f.length;p++){const _=f[d],x=f[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){const x=f[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}class Ri extends pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,p=[],_=[],x=[],g=[];for(let m=0;m<h;m++){const A=m*d-r;for(let R=0;R<c;R++){const S=R*f-a;_.push(S,-A,0),x.push(0,0,1),g.push(R/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<o;A++){const R=A+c*m,S=A+c*(m+1),O=A+1+c*(m+1),L=A+1+c*m;p.push(R,S,L),p.push(S,O,L)}this.setIndex(p),this.setAttribute("position",new Ae(_,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xf=`#ifdef USE_AOMAP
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
#endif`,qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yf=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ld=`#define PI 3.141592653589793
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
} // validated`,cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hd=`vec3 transformedNormal = objectNormal;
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
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,md="gl_FragColor = linearToOutputTexel( gl_FragColor );",gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_d=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Td=`#ifdef USE_GRADIENTMAP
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
}`,Ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pd=`uniform bool receiveShadow;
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
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kd=`PhysicalMaterial material;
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
#endif`,zd=`struct PhysicalMaterial {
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
}`,Bd=`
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
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zd=`#if defined( USE_POINTS_UV )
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
#endif`,jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tu=`#ifdef USE_MORPHTARGETS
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
#endif`,eu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,su=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,au=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ou=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ru=`#ifdef USE_NORMALMAP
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
#endif`,lu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,du=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_u=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Su=`float getShadowMask() {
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
}`,wu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eu=`#ifdef USE_SKINNING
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
#endif`,Tu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Au=`#ifdef USE_SKINNING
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
#endif`,Ru=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Du=`#ifdef USE_TRANSMISSION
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
#endif`,Iu=`#ifdef USE_TRANSMISSION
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
#endif`,Uu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fu=`uniform sampler2D t2D;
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
}`,Ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wu=`#include <common>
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
}`,Xu=`#if DEPTH_PACKING == 3200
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
}`,qu=`#define DISTANCE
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
}`,Yu=`#define DISTANCE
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
}`,Zu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ju=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$u=`uniform float scale;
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
}`,Ku=`uniform vec3 diffuse;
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
}`,Ju=`#include <common>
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
}`,Qu=`uniform vec3 diffuse;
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
}`,t0=`#define LAMBERT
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,i0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,r0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,c0=`#define STANDARD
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
}`,h0=`#define TOON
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
}`,f0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,u0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,g0=`uniform float rotation;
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
}`,_0=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Ff,alphahash_pars_fragment:Of,alphamap_fragment:Hf,alphamap_pars_fragment:Gf,alphatest_fragment:Vf,alphatest_pars_fragment:Wf,aomap_fragment:Xf,aomap_pars_fragment:qf,batching_pars_vertex:Yf,batching_vertex:Zf,begin_vertex:jf,beginnormal_vertex:$f,bsdfs:Kf,iridescence_fragment:Jf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:td,clipping_planes_pars_fragment:ed,clipping_planes_pars_vertex:nd,clipping_planes_vertex:id,color_fragment:sd,color_pars_fragment:ad,color_pars_vertex:od,color_vertex:rd,common:ld,cube_uv_reflection_fragment:cd,defaultnormal_vertex:hd,displacementmap_pars_vertex:fd,displacementmap_vertex:dd,emissivemap_fragment:ud,emissivemap_pars_fragment:pd,colorspace_fragment:md,colorspace_pars_fragment:gd,envmap_fragment:_d,envmap_common_pars_fragment:xd,envmap_pars_fragment:vd,envmap_pars_vertex:Md,envmap_physical_pars_fragment:Ld,envmap_vertex:yd,fog_vertex:bd,fog_pars_vertex:Sd,fog_fragment:wd,fog_pars_fragment:Ed,gradientmap_pars_fragment:Td,lightmap_pars_fragment:Ad,lights_lambert_fragment:Rd,lights_lambert_pars_fragment:Cd,lights_pars_begin:Pd,lights_toon_fragment:Dd,lights_toon_pars_fragment:Id,lights_phong_fragment:Ud,lights_phong_pars_fragment:Nd,lights_physical_fragment:kd,lights_physical_pars_fragment:zd,lights_fragment_begin:Bd,lights_fragment_maps:Fd,lights_fragment_end:Od,logdepthbuf_fragment:Hd,logdepthbuf_pars_fragment:Gd,logdepthbuf_pars_vertex:Vd,logdepthbuf_vertex:Wd,map_fragment:Xd,map_pars_fragment:qd,map_particle_fragment:Yd,map_particle_pars_fragment:Zd,metalnessmap_fragment:jd,metalnessmap_pars_fragment:$d,morphinstance_vertex:Kd,morphcolor_vertex:Jd,morphnormal_vertex:Qd,morphtarget_pars_vertex:tu,morphtarget_vertex:eu,normal_fragment_begin:nu,normal_fragment_maps:iu,normal_pars_fragment:su,normal_pars_vertex:au,normal_vertex:ou,normalmap_pars_fragment:ru,clearcoat_normal_fragment_begin:lu,clearcoat_normal_fragment_maps:cu,clearcoat_pars_fragment:hu,iridescence_pars_fragment:fu,opaque_fragment:du,packing:uu,premultiplied_alpha_fragment:pu,project_vertex:mu,dithering_fragment:gu,dithering_pars_fragment:_u,roughnessmap_fragment:xu,roughnessmap_pars_fragment:vu,shadowmap_pars_fragment:Mu,shadowmap_pars_vertex:yu,shadowmap_vertex:bu,shadowmask_pars_fragment:Su,skinbase_vertex:wu,skinning_pars_vertex:Eu,skinning_vertex:Tu,skinnormal_vertex:Au,specularmap_fragment:Ru,specularmap_pars_fragment:Cu,tonemapping_fragment:Pu,tonemapping_pars_fragment:Lu,transmission_fragment:Du,transmission_pars_fragment:Iu,uv_pars_fragment:Uu,uv_pars_vertex:Nu,uv_vertex:ku,worldpos_vertex:zu,background_vert:Bu,background_frag:Fu,backgroundCube_vert:Ou,backgroundCube_frag:Hu,cube_vert:Gu,cube_frag:Vu,depth_vert:Wu,depth_frag:Xu,distanceRGBA_vert:qu,distanceRGBA_frag:Yu,equirect_vert:Zu,equirect_frag:ju,linedashed_vert:$u,linedashed_frag:Ku,meshbasic_vert:Ju,meshbasic_frag:Qu,meshlambert_vert:t0,meshlambert_frag:e0,meshmatcap_vert:n0,meshmatcap_frag:i0,meshnormal_vert:s0,meshnormal_frag:a0,meshphong_vert:o0,meshphong_frag:r0,meshphysical_vert:l0,meshphysical_frag:c0,meshtoon_vert:h0,meshtoon_frag:f0,points_vert:d0,points_frag:u0,shadow_vert:p0,shadow_frag:m0,sprite_vert:g0,sprite_frag:_0},dt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Cn={basic:{uniforms:We([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:We([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:We([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:We([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:We([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:We([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:We([dt.points,dt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:We([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:We([dt.common,dt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:We([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:We([dt.sprite,dt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:We([dt.common,dt.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:We([dt.lights,dt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Cn.physical={uniforms:We([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const ua={r:0,b:0,g:0},vi=new un,x0=new ae;function v0(i,t,e,n,s,a,r){const o=new kt(0);let l=a===!0?0:1,c,h,f=null,d=0,p=null;function _(A){let R=A.isScene===!0?A.background:null;return R&&R.isTexture&&(R=(A.backgroundBlurriness>0?e:t).get(R)),R}function x(A){let R=!1;const S=_(A);S===null?m(o,l):S&&S.isColor&&(m(S,1),R=!0);const O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,r):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,R){const S=_(R);S&&(S.isCubeTexture||S.mapping===Da)?(h===void 0&&(h=new Ot(new ke(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:ls(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(R.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(vi)),h.material.toneMapped=$t.getTransfer(S.colorSpace)!==oe,(f!==S||d!==S.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=S,d=S.version,p=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ot(new Ri(2,2),new di({name:"BackgroundMaterial",uniforms:ls(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=$t.getTransfer(S.colorSpace)!==oe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function m(A,R){A.getRGB(ua,Zc(i)),n.buffers.color.setClear(ua.r,ua.g,ua.b,R,r)}return{getClearColor:function(){return o},setClearColor:function(A,R=1){o.set(A),l=R,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(o,l)},render:x,addToRenderList:g}}function M0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(M,P,q,C,I){let V=!1;const G=f(C,q,P);a!==G&&(a=G,c(a.object)),V=p(M,C,q,I),V&&_(M,C,q,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,S(M,P,q,C),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,P,q){const C=q.wireframe===!0;let I=n[M.id];I===void 0&&(I={},n[M.id]=I);let V=I[P.id];V===void 0&&(V={},I[P.id]=V);let G=V[C];return G===void 0&&(G=d(l()),V[C]=G),G}function d(M){const P=[],q=[],C=[];for(let I=0;I<e;I++)P[I]=0,q[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:q,attributeDivisors:C,object:M,attributes:{},index:null}}function p(M,P,q,C){const I=a.attributes,V=P.attributes;let G=0;const j=q.getAttributes();for(const E in j)if(j[E].location>=0){const X=I[E];let Q=V[E];if(Q===void 0&&(E==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),E==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;G++}return a.attributesNum!==G||a.index!==C}function _(M,P,q,C){const I={},V=P.attributes;let G=0;const j=q.getAttributes();for(const E in j)if(j[E].location>=0){let X=V[E];X===void 0&&(E==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),E==="instanceColor"&&M.instanceColor&&(X=M.instanceColor));const Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),I[E]=Q,G++}a.attributes=I,a.attributesNum=G,a.index=C}function x(){const M=a.newAttributes;for(let P=0,q=M.length;P<q;P++)M[P]=0}function g(M){m(M,0)}function m(M,P){const q=a.newAttributes,C=a.enabledAttributes,I=a.attributeDivisors;q[M]=1,C[M]===0&&(i.enableVertexAttribArray(M),C[M]=1),I[M]!==P&&(i.vertexAttribDivisor(M,P),I[M]=P)}function A(){const M=a.newAttributes,P=a.enabledAttributes;for(let q=0,C=P.length;q<C;q++)P[q]!==M[q]&&(i.disableVertexAttribArray(q),P[q]=0)}function R(M,P,q,C,I,V,G){G===!0?i.vertexAttribIPointer(M,P,q,I,V):i.vertexAttribPointer(M,P,q,C,I,V)}function S(M,P,q,C){x();const I=C.attributes,V=q.getAttributes(),G=P.defaultAttributeValues;for(const j in V){const E=V[j];if(E.location>=0){let U=I[j];if(U===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(U=M.instanceColor)),U!==void 0){const X=U.normalized,Q=U.itemSize,ot=t.get(U);if(ot===void 0)continue;const Lt=ot.buffer,K=ot.type,tt=ot.bytesPerElement,ht=K===i.INT||K===i.UNSIGNED_INT||U.gpuType===Mr;if(U.isInterleavedBufferAttribute){const ft=U.data,wt=ft.stride,Rt=U.offset;if(ft.isInstancedInterleavedBuffer){for(let Vt=0;Vt<E.locationSize;Vt++)m(E.location+Vt,ft.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Vt=0;Vt<E.locationSize;Vt++)g(E.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let Vt=0;Vt<E.locationSize;Vt++)R(E.location+Vt,Q/E.locationSize,K,X,wt*tt,(Rt+Q/E.locationSize*Vt)*tt,ht)}else{if(U.isInstancedBufferAttribute){for(let ft=0;ft<E.locationSize;ft++)m(E.location+ft,U.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ft=0;ft<E.locationSize;ft++)g(E.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let ft=0;ft<E.locationSize;ft++)R(E.location+ft,Q/E.locationSize,K,X,Q*tt,Q/E.locationSize*ft*tt,ht)}}else if(G!==void 0){const X=G[j];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(E.location,X);break;case 3:i.vertexAttrib3fv(E.location,X);break;case 4:i.vertexAttrib4fv(E.location,X);break;default:i.vertexAttrib1fv(E.location,X)}}}}A()}function O(){N();for(const M in n){const P=n[M];for(const q in P){const C=P[q];for(const I in C)h(C[I].object),delete C[I];delete P[q]}delete n[M]}}function L(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const q in P){const C=P[q];for(const I in C)h(C[I].object),delete C[I];delete P[q]}delete n[M.id]}function D(M){for(const P in n){const q=n[P];if(q[M.id]===void 0)continue;const C=q[M.id];for(const I in C)h(C[I].object),delete C[I];delete q[M.id]}}function N(){w(),r=!0,a!==s&&(a=s,c(a.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:w,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:g,disableUnusedAttributes:A}}function y0(i,t,e){let n;function s(c){n=c}function a(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_];e.update(p,n,1)}function l(c,h,f,d){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)r(c[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let _=0;for(let x=0;x<f;x++)_+=h[x]*d[x];e.update(_,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function b0(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(D){return!(D!==wn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){const N=D===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Zn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==In&&!N)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=_>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:A,maxVaryings:R,maxFragmentUniforms:S,vertexTextures:O,maxSamples:L}}function S0(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new ai,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){const _=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||_===null||_.length===0||a&&!g)a?h(null):c();else{const A=a?0:n,R=A*4;let S=m.clippingState||null;l.value=S,S=h(_,d,R,p);for(let O=0;O!==R;++O)S[O]=e[O];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,_){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const m=p+x*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,S=p;R!==x;++R,S+=4)r.copy(f[R]).applyMatrix4(A,o),r.normal.toArray(g,S),g[S+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function w0(i){let t=new WeakMap;function e(r,o){return o===No?r.mapping=ss:o===ko&&(r.mapping=as),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===No||o===ko)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Nf(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class Jc extends jc{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ji=4,wl=[.125,.215,.35,.446,.526,.582],Ei=20,co=new Jc,El=new kt;let ho=null,fo=0,uo=0,po=!1;const yi=(1+Math.sqrt(5))/2,Xi=1/yi,Tl=[new y(-yi,Xi,0),new y(yi,Xi,0),new y(-Xi,0,yi),new y(Xi,0,yi),new y(0,yi,-Xi),new y(0,yi,Xi),new y(-1,1,-1),new y(1,1,-1),new y(-1,1,1),new y(1,1,1)];class Al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ho=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ho,fo,uo),this._renderer.xr.enabled=po,t.scissorTest=!1,pa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ho=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Vs,format:wn,colorSpace:us,depthBuffer:!1},s=Rl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rl(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E0(a)),this._blurMaterial=T0(a,t,e)}return s}_compileMaterial(t){const e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,co)}_sceneToCubeUV(t,e,n,s){const o=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(El),h.toneMapping=li,h.autoClear=!1;const p=new se({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),_=new Ot(new ke,p);let x=!1;const g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,x=!0):(p.color.copy(El),x=!0);for(let m=0;m<6;m++){const A=m%3;A===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):A===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const R=this._cubeSize;pa(s,A*R,m>2?R:0,R,R),h.setRenderTarget(s),x&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ss||t.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cl());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new Ot(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;pa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,co)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Tl[(s-a-1)%Tl.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Ot(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ei-1),x=a/_,g=isFinite(a)?1+Math.floor(h*x):Ei;g>Ei&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ei}`);const m=[];let A=0;for(let D=0;D<Ei;++D){const N=D/x,w=Math.exp(-N*N/2);m.push(w),D===0?A+=w:D<g&&(A+=2*w)}for(let D=0;D<m.length;D++)m[D]=m[D]/A;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:R}=this;d.dTheta.value=_,d.mipInt.value=R-n;const S=this._sizeLods[s],O=3*S*(s>R-Ji?s-R+Ji:0),L=4*(this._cubeSize-S);pa(e,O,L,3*S,2*S),l.setRenderTarget(e),l.render(f,co)}}function E0(i){const t=[],e=[],n=[];let s=i;const a=i-Ji+1+wl.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let l=1/o;r>i-Ji?l=wl[r-i+Ji-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,_=6,x=3,g=2,m=1,A=new Float32Array(x*_*p),R=new Float32Array(g*_*p),S=new Float32Array(m*_*p);for(let L=0;L<p;L++){const D=L%3*2/3-1,N=L>2?0:-1,w=[D,N,0,D+2/3,N,0,D+2/3,N+1,0,D,N,0,D+2/3,N+1,0,D,N+1,0];A.set(w,x*_*L),R.set(d,g*_*L);const M=[L,L,L,L,L,L];S.set(M,m*_*L)}const O=new pn;O.setAttribute("position",new fn(A,x)),O.setAttribute("uv",new fn(R,g)),O.setAttribute("faceIndex",new fn(S,m)),t.push(O),s>Ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rl(i,t,e){const n=new fi(i,t,e);return n.texture.mapping=Da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function T0(i,t,e){const n=new Float32Array(Ei),s=new y(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cr(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Cl(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cr(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Pl(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Cr(){return`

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
	`}function A0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===No||l===ko,h=l===ss||l===as;if(c||h){let f=t.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Al(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Al(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function R0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function C0(i,t,e,n){const s={},a=new WeakMap;function r(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);for(const _ in d.morphAttributes){const x=d.morphAttributes[_];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",r),delete s[d.id];const p=a.get(d);p&&(t.remove(p),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const _ in d)t.update(d[_],i.ARRAY_BUFFER);const p=f.morphAttributes;for(const _ in p){const x=p[_];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(f){const d=[],p=f.index,_=f.attributes.position;let x=0;if(p!==null){const A=p.array;x=p.version;for(let R=0,S=A.length;R<S;R+=3){const O=A[R+0],L=A[R+1],D=A[R+2];d.push(O,L,L,D,D,O)}}else if(_!==void 0){const A=_.array;x=_.version;for(let R=0,S=A.length/3-1;R<S;R+=3){const O=R+0,L=R+1,D=R+2;d.push(O,L,L,D,D,O)}}else return;const g=new(Hc(d)?Yc:qc)(d,1);g.version=x;const m=a.get(f);m&&t.remove(m),a.set(f,g)}function h(f){const d=a.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function P0(i,t,e){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,p){i.drawElements(n,p,a,d*r),e.update(p,n,1)}function c(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,a,d*r,_),e.update(p,n,_))}function h(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,d,0,_);let g=0;for(let m=0;m<_;m++)g+=p[m];e.update(g,n,1)}function f(d,p,_,x){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/r,p[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,a,d,0,x,0,_);let m=0;for(let A=0;A<_;A++)m+=p[A]*x[A];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function L0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D0(i,t,e){const n=new WeakMap,s=new le;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let M=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],A=o.morphAttributes.normal||[],R=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),x===!0&&(S=2),g===!0&&(S=3);let O=o.attributes.position.count*S,L=1;O>t.maxTextureSize&&(L=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);const D=new Float32Array(O*L*4*f),N=new Vc(D,O,L,f);N.type=In,N.needsUpdate=!0;const w=S*4;for(let P=0;P<f;P++){const q=m[P],C=A[P],I=R[P],V=O*L*4*P;for(let G=0;G<q.count;G++){const j=G*w;_===!0&&(s.fromBufferAttribute(q,G),D[V+j+0]=s.x,D[V+j+1]=s.y,D[V+j+2]=s.z,D[V+j+3]=0),x===!0&&(s.fromBufferAttribute(C,G),D[V+j+4]=s.x,D[V+j+5]=s.y,D[V+j+6]=s.z,D[V+j+7]=0),g===!0&&(s.fromBufferAttribute(I,G),D[V+j+8]=s.x,D[V+j+9]=s.y,D[V+j+10]=s.z,D[V+j+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:N,size:new Nt(O,L)},n.set(o,d),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function I0(i,t,e,n){let s=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class Qc extends He{constructor(t,e,n,s,a,r,o,l,c,h=es){if(h!==es&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===es&&(n=Ci),n===void 0&&h===rs&&(n=os),super(null,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ee,this.minFilter=l!==void 0?l:Ee,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const th=new He,Ll=new Qc(1,1),eh=new Vc,nh=new vf,ih=new $c,Dl=[],Il=[],Ul=new Float32Array(16),Nl=new Float32Array(9),kl=new Float32Array(4);function _s(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Dl[s];if(a===void 0&&(a=new Float32Array(s),Dl[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ua(i,t){let e=Il[t];e===void 0&&(e=new Int32Array(t),Il[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function U0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function k0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function B0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;kl.set(n),i.uniformMatrix2fv(this.addr,!1,kl),Ce(e,n)}}function F0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Nl.set(n),i.uniformMatrix3fv(this.addr,!1,Nl),Ce(e,n)}}function O0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Ul.set(n),i.uniformMatrix4fv(this.addr,!1,Ul),Ce(e,n)}}function H0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function W0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function X0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function j0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Ll.compareFunction=Oc,a=Ll):a=th,e.setTexture2D(t||a,s)}function $0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nh,s)}function K0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ih,s)}function J0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||eh,s)}function Q0(i){switch(i){case 5126:return U0;case 35664:return N0;case 35665:return k0;case 35666:return z0;case 35674:return B0;case 35675:return F0;case 35676:return O0;case 5124:case 35670:return H0;case 35667:case 35671:return G0;case 35668:case 35672:return V0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return Y0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return J0}}function tp(i,t){i.uniform1fv(this.addr,t)}function ep(i,t){const e=_s(t,this.size,2);i.uniform2fv(this.addr,e)}function np(i,t){const e=_s(t,this.size,3);i.uniform3fv(this.addr,e)}function ip(i,t){const e=_s(t,this.size,4);i.uniform4fv(this.addr,e)}function sp(i,t){const e=_s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ap(i,t){const e=_s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function op(i,t){const e=_s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rp(i,t){i.uniform1iv(this.addr,t)}function lp(i,t){i.uniform2iv(this.addr,t)}function cp(i,t){i.uniform3iv(this.addr,t)}function hp(i,t){i.uniform4iv(this.addr,t)}function fp(i,t){i.uniform1uiv(this.addr,t)}function dp(i,t){i.uniform2uiv(this.addr,t)}function up(i,t){i.uniform3uiv(this.addr,t)}function pp(i,t){i.uniform4uiv(this.addr,t)}function mp(i,t,e){const n=this.cache,s=t.length,a=Ua(e,s);Re(n,a)||(i.uniform1iv(this.addr,a),Ce(n,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||th,a[r])}function gp(i,t,e){const n=this.cache,s=t.length,a=Ua(e,s);Re(n,a)||(i.uniform1iv(this.addr,a),Ce(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||nh,a[r])}function _p(i,t,e){const n=this.cache,s=t.length,a=Ua(e,s);Re(n,a)||(i.uniform1iv(this.addr,a),Ce(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||ih,a[r])}function xp(i,t,e){const n=this.cache,s=t.length,a=Ua(e,s);Re(n,a)||(i.uniform1iv(this.addr,a),Ce(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||eh,a[r])}function vp(i){switch(i){case 5126:return tp;case 35664:return ep;case 35665:return np;case 35666:return ip;case 35674:return sp;case 35675:return ap;case 35676:return op;case 5124:case 35670:return rp;case 35667:case 35671:return lp;case 35668:case 35672:return cp;case 35669:case 35673:return hp;case 5125:return fp;case 36294:return dp;case 36295:return up;case 36296:return pp;case 35678:case 36198:case 36298:case 36306:case 35682:return mp;case 35679:case 36299:case 36307:return gp;case 35680:case 36300:case 36308:case 36293:return _p;case 36289:case 36303:case 36311:case 36292:return xp}}class Mp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q0(e.type)}}class yp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vp(e.type)}}class bp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function zl(i,t){i.seq.push(t),i.map[t.id]=t}function Sp(i,t,e){const n=i.name,s=n.length;for(mo.lastIndex=0;;){const a=mo.exec(n),r=mo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){zl(e,c===void 0?new Mp(o,i,t):new yp(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new bp(o),zl(e,f)),e=f}}}class Aa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);Sp(a,r,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Bl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const wp=37297;let Ep=0;function Tp(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Fl=new Ft;function Ap(i){$t._getMatrix(Fl,$t.workingColorSpace,i);const t=`mat3( ${Fl.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Ia:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ol(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Tp(i.getShaderSource(t),r)}else return s}function Rp(i,t){const e=Ap(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cp(i,t){let e;switch(t){case Xh:e="Linear";break;case qh:e="Reinhard";break;case Yh:e="Cineon";break;case Rc:e="ACESFilmic";break;case jh:e="AgX";break;case $h:e="Neutral";break;case Zh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ma=new y;function Pp(){$t.getLuminanceCoefficients(ma);const i=ma.x.toFixed(4),t=ma.y.toFixed(4),e=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Dp(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ip(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Is(i){return i!==""}function Hl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Up=/^[ \t]*#include +<([\w\d./]+)>/gm;function ur(i){return i.replace(Up,kp)}const Np=new Map;function kp(i,t){let e=Gt[t];if(e===void 0){const n=Np.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ur(e)}const zp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vl(i){return i.replace(zp,Bp)}function Bp(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Wl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Fp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ac?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Op(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ss:case as:t="ENVMAP_TYPE_CUBE";break;case Da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case as:t="ENVMAP_MODE_REFRACTION";break}return t}function Gp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vr:t="ENVMAP_BLENDING_MULTIPLY";break;case Vh:t="ENVMAP_BLENDING_MIX";break;case Wh:t="ENVMAP_BLENDING_ADD";break}return t}function Vp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Wp(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Fp(e),c=Op(e),h=Hp(e),f=Gp(e),d=Vp(e),p=Lp(e),_=Dp(a),x=s.createProgram();let g,m,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Is).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Is).join(`
`),m.length>0&&(m+=`
`)):(g=[Wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),m=[Wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Gt.tonemapping_pars_fragment:"",e.toneMapping!==li?Cp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Rp("linearToOutputTexel",e.outputColorSpace),Pp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),r=ur(r),r=Hl(r,e),r=Gl(r,e),o=ur(o),o=Hl(o,e),o=Gl(o,e),r=Vl(r),o=Vl(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const R=A+g+r,S=A+m+o,O=Bl(s,s.VERTEX_SHADER,R),L=Bl(s,s.FRAGMENT_SHADER,S);s.attachShader(x,O),s.attachShader(x,L),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(P){if(i.debug.checkShaderErrors){const q=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(O).trim(),I=s.getShaderInfoLog(L).trim();let V=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,O,L);else{const j=Ol(s,O,"vertex"),E=Ol(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+j+`
`+E)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(C===""||I==="")&&(G=!1);G&&(P.diagnostics={runnable:V,programLog:q,vertexShader:{log:C,prefix:g},fragmentShader:{log:I,prefix:m}})}s.deleteShader(O),s.deleteShader(L),N=new Aa(s,x),w=Ip(s,x)}let N;this.getUniforms=function(){return N===void 0&&D(this),N};let w;this.getAttributes=function(){return w===void 0&&D(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,wp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ep++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=O,this.fragmentShader=L,this}let Xp=0;class qp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Yp(t),e.set(t,n)),n}}class Yp{constructor(t){this.id=Xp++,this.code=t,this.usedTimes=0}}function Zp(i,t,e,n,s,a,r){const o=new Ar,l=new qp,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,P,q,C){const I=q.fog,V=C.geometry,G=w.isMeshStandardMaterial?q.environment:null,j=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),E=j&&j.mapping===Da?j.image.height:null,U=_[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const X=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Q=X!==void 0?X.length:0;let ot=0;V.morphAttributes.position!==void 0&&(ot=1),V.morphAttributes.normal!==void 0&&(ot=2),V.morphAttributes.color!==void 0&&(ot=3);let Lt,K,tt,ht;if(U){const ne=Cn[U];Lt=ne.vertexShader,K=ne.fragmentShader}else Lt=w.vertexShader,K=w.fragmentShader,l.update(w),tt=l.getVertexShaderID(w),ht=l.getFragmentShaderID(w);const ft=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Rt=C.isInstancedMesh===!0,Vt=C.isBatchedMesh===!0,he=!!w.map,Xt=!!w.matcap,Wt=!!j,z=!!w.aoMap,qe=!!w.lightMap,qt=!!w.bumpMap,Yt=!!w.normalMap,Ct=!!w.displacementMap,ue=!!w.emissiveMap,At=!!w.metalnessMap,T=!!w.roughnessMap,v=w.anisotropy>0,W=w.clearcoat>0,nt=w.dispersion>0,at=w.iridescence>0,et=w.sheen>0,Et=w.transmission>0,pt=v&&!!w.anisotropyMap,xt=W&&!!w.clearcoatMap,jt=W&&!!w.clearcoatNormalMap,rt=W&&!!w.clearcoatRoughnessMap,vt=at&&!!w.iridescenceMap,Pt=at&&!!w.iridescenceThicknessMap,Dt=et&&!!w.sheenColorMap,Mt=et&&!!w.sheenRoughnessMap,Zt=!!w.specularMap,Ht=!!w.specularColorMap,fe=!!w.specularIntensityMap,k=Et&&!!w.transmissionMap,ut=Et&&!!w.thicknessMap,J=!!w.gradientMap,it=!!w.alphaMap,_t=w.alphaTest>0,mt=!!w.alphaHash,zt=!!w.extensions;let ve=li;w.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(ve=i.toneMapping);const ze={shaderID:U,shaderType:w.type,shaderName:w.name,vertexShader:Lt,fragmentShader:K,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:ht,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Vt,batchingColor:Vt&&C._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&C.instanceColor!==null,instancingMorph:Rt&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:us,alphaToCoverage:!!w.alphaToCoverage,map:he,matcap:Xt,envMap:Wt,envMapMode:Wt&&j.mapping,envMapCubeUVHeight:E,aoMap:z,lightMap:qe,bumpMap:qt,normalMap:Yt,displacementMap:d&&Ct,emissiveMap:ue,normalMapObjectSpace:Yt&&w.normalMapType===tf,normalMapTangentSpace:Yt&&w.normalMapType===Fc,metalnessMap:At,roughnessMap:T,anisotropy:v,anisotropyMap:pt,clearcoat:W,clearcoatMap:xt,clearcoatNormalMap:jt,clearcoatRoughnessMap:rt,dispersion:nt,iridescence:at,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:et,sheenColorMap:Dt,sheenRoughnessMap:Mt,specularMap:Zt,specularColorMap:Ht,specularIntensityMap:fe,transmission:Et,transmissionMap:k,thicknessMap:ut,gradientMap:J,opaque:w.transparent===!1&&w.blending===ts&&w.alphaToCoverage===!1,alphaMap:it,alphaTest:_t,alphaHash:mt,combine:w.combine,mapUv:he&&x(w.map.channel),aoMapUv:z&&x(w.aoMap.channel),lightMapUv:qe&&x(w.lightMap.channel),bumpMapUv:qt&&x(w.bumpMap.channel),normalMapUv:Yt&&x(w.normalMap.channel),displacementMapUv:Ct&&x(w.displacementMap.channel),emissiveMapUv:ue&&x(w.emissiveMap.channel),metalnessMapUv:At&&x(w.metalnessMap.channel),roughnessMapUv:T&&x(w.roughnessMap.channel),anisotropyMapUv:pt&&x(w.anisotropyMap.channel),clearcoatMapUv:xt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(w.sheenRoughnessMap.channel),specularMapUv:Zt&&x(w.specularMap.channel),specularColorMapUv:Ht&&x(w.specularColorMap.channel),specularIntensityMapUv:fe&&x(w.specularIntensityMap.channel),transmissionMapUv:k&&x(w.transmissionMap.channel),thicknessMapUv:ut&&x(w.thicknessMap.channel),alphaMapUv:it&&x(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Yt||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!V.attributes.uv&&(he||it),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:wt,skinning:C.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:he&&w.map.isVideoTexture===!0&&$t.getTransfer(w.map.colorSpace)===oe,decodeVideoTextureEmissive:ue&&w.emissiveMap.isVideoTexture===!0&&$t.getTransfer(w.emissiveMap.colorSpace)===oe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ge,flipSided:w.side===$e,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:zt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&w.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function m(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(A(M,w),R(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function A(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function R(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function S(w){const M=_[w.type];let P;if(M){const q=Cn[M];P=Lf.clone(q.uniforms)}else P=w.uniforms;return P}function O(w,M){let P;for(let q=0,C=h.length;q<C;q++){const I=h[q];if(I.cacheKey===M){P=I,++P.usedTimes;break}}return P===void 0&&(P=new Wp(i,M,w,a),h.push(P)),P}function L(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function D(w){l.remove(w)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:O,releaseProgram:L,releaseShaderCache:D,programs:h,dispose:N}}function jp(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function $p(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Xl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ql(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(f,d,p,_,x,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:p,groupOrder:_,renderOrder:f.renderOrder,z:x,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=p,m.groupOrder=_,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function o(f,d,p,_,x,g){const m=r(f,d,p,_,x,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(f,d,p,_,x,g){const m=r(f,d,p,_,x,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,d){e.length>1&&e.sort(f||$p),n.length>1&&n.sort(d||Xl),s.length>1&&s.sort(d||Xl)}function h(){for(let f=t,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function Kp(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new ql,i.set(n,[r])):s>=a.length?(r=new ql,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new y,color:new kt};break;case"SpotLight":e={position:new y,direction:new y,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new y,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new y,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new y,halfWidth:new y,halfHeight:new y};break}return i[t.id]=e,e}}}function Qp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let tm=0;function em(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nm(i){const t=new Jp,e=Qp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new y);const s=new y,a=new ae,r=new ae;function o(c){let h=0,f=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,_=0,x=0,g=0,m=0,A=0,R=0,S=0,O=0,L=0,D=0;c.sort(em);for(let w=0,M=c.length;w<M;w++){const P=c[w],q=P.color,C=P.intensity,I=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=q.r*C,f+=q.g*C,d+=q.b*C;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],C);D++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,E=e.get(P);E.shadowIntensity=j.intensity,E.shadowBias=j.bias,E.shadowNormalBias=j.normalBias,E.shadowRadius=j.radius,E.shadowMapSize=j.mapSize,n.directionalShadow[p]=E,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=P.shadow.matrix,A++}n.directional[p]=G,p++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(q).multiplyScalar(C),G.distance=I,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[x]=G;const j=P.shadow;if(P.map&&(n.spotLightMap[O]=P.map,O++,j.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[x]=j.matrix,P.castShadow){const E=e.get(P);E.shadowIntensity=j.intensity,E.shadowBias=j.bias,E.shadowNormalBias=j.normalBias,E.shadowRadius=j.radius,E.shadowMapSize=j.mapSize,n.spotShadow[x]=E,n.spotShadowMap[x]=V,S++}x++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(q).multiplyScalar(C),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=G,g++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const j=P.shadow,E=e.get(P);E.shadowIntensity=j.intensity,E.shadowBias=j.bias,E.shadowNormalBias=j.normalBias,E.shadowRadius=j.radius,E.shadowMapSize=j.mapSize,E.shadowCameraNear=j.camera.near,E.shadowCameraFar=j.camera.far,n.pointShadow[_]=E,n.pointShadowMap[_]=V,n.pointShadowMatrix[_]=P.shadow.matrix,R++}n.point[_]=G,_++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(C),G.groundColor.copy(P.groundColor).multiplyScalar(C),n.hemi[m]=G,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const N=n.hash;(N.directionalLength!==p||N.pointLength!==_||N.spotLength!==x||N.rectAreaLength!==g||N.hemiLength!==m||N.numDirectionalShadows!==A||N.numPointShadows!==R||N.numSpotShadows!==S||N.numSpotMaps!==O||N.numLightProbes!==D)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=S+O-L,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=D,N.directionalLength=p,N.pointLength=_,N.spotLength=x,N.rectAreaLength=g,N.hemiLength=m,N.numDirectionalShadows=A,N.numPointShadows=R,N.numSpotShadows=S,N.numSpotMaps=O,N.numLightProbes=D,n.version=tm++)}function l(c,h){let f=0,d=0,p=0,_=0,x=0;const g=h.matrixWorldInverse;for(let m=0,A=c.length;m<A;m++){const R=c[m];if(R.isDirectionalLight){const S=n.directional[f];S.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(R.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(R.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(R.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(R.matrixWorld),S.position.applyMatrix4(g),r.identity(),a.copy(R.matrixWorld),a.premultiply(g),r.extractRotation(a),S.halfWidth.set(R.width*.5,0,0),S.halfHeight.set(0,R.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),_++}else if(R.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(R.matrixWorld),S.position.applyMatrix4(g),d++}else if(R.isHemisphereLight){const S=n.hemi[x];S.direction.setFromMatrixPosition(R.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Yl(i){const t=new nm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function im(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Yl(i),t.set(s,[o])):a>=r.length?(o=new Yl(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class sm extends gs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class am extends gs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rm=`uniform sampler2D shadow_pass;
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
}`;function lm(i,t,e){let n=new Rr;const s=new Nt,a=new Nt,r=new le,o=new sm({depthPacking:Qh}),l=new am,c={},h=e.maxTextureSize,f={[hi]:$e,[$e]:hi,[ge]:ge},d=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:om,fragmentShader:rm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new pn;_.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ot(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let m=this.type;this.render=function(L,D,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;const w=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),q=i.state;q.setBlending(ri),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const C=m!==Vn&&this.type===Vn,I=m===Vn&&this.type!==Vn;for(let V=0,G=L.length;V<G;V++){const j=L[V],E=j.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);const U=E.getFrameExtents();if(s.multiply(U),a.copy(E.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/U.x),s.x=a.x*U.x,E.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/U.y),s.y=a.y*U.y,E.mapSize.y=a.y)),E.map===null||C===!0||I===!0){const Q=this.type!==Vn?{minFilter:Ee,magFilter:Ee}:{};E.map!==null&&E.map.dispose(),E.map=new fi(s.x,s.y,Q),E.map.texture.name=j.name+".shadowMap",E.camera.updateProjectionMatrix()}i.setRenderTarget(E.map),i.clear();const X=E.getViewportCount();for(let Q=0;Q<X;Q++){const ot=E.getViewport(Q);r.set(a.x*ot.x,a.y*ot.y,a.x*ot.z,a.y*ot.w),q.viewport(r),E.updateMatrices(j,Q),n=E.getFrustum(),S(D,N,E.camera,j,this.type)}E.isPointLightShadow!==!0&&this.type===Vn&&A(E,N),E.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,M,P)};function A(L,D){const N=t.update(x);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new fi(s.x,s.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(D,null,N,d,x,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(D,null,N,p,x,null)}function R(L,D,N,w){let M=null;const P=N.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(P!==void 0)M=P;else if(M=N.isPointLight===!0?l:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const q=M.uuid,C=D.uuid;let I=c[q];I===void 0&&(I={},c[q]=I);let V=I[C];V===void 0&&(V=M.clone(),I[C]=V,D.addEventListener("dispose",O)),M=V}if(M.visible=D.visible,M.wireframe=D.wireframe,w===Vn?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:f[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const q=i.properties.get(M);q.light=N}return M}function S(L,D,N,w,M){if(L.visible===!1)return;if(L.layers.test(D.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===Vn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,L.matrixWorld);const C=t.update(L),I=L.material;if(Array.isArray(I)){const V=C.groups;for(let G=0,j=V.length;G<j;G++){const E=V[G],U=I[E.materialIndex];if(U&&U.visible){const X=R(L,U,w,M);L.onBeforeShadow(i,L,D,N,C,X,E),i.renderBufferDirect(N,null,C,X,L,E),L.onAfterShadow(i,L,D,N,C,X,E)}}}else if(I.visible){const V=R(L,I,w,M);L.onBeforeShadow(i,L,D,N,C,V,null),i.renderBufferDirect(N,null,C,V,L,null),L.onAfterShadow(i,L,D,N,C,V,null)}}const q=L.children;for(let C=0,I=q.length;C<I;C++)S(q[C],D,N,w,M)}function O(L){L.target.removeEventListener("dispose",O);for(const N in c){const w=c[N],M=L.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const cm={[Ro]:Co,[Po]:Io,[Lo]:Uo,[is]:Do,[Co]:Ro,[Io]:Po,[Uo]:Lo,[Do]:is};function hm(i,t){function e(){let k=!1;const ut=new le;let J=null;const it=new le(0,0,0,0);return{setMask:function(_t){J!==_t&&!k&&(i.colorMask(_t,_t,_t,_t),J=_t)},setLocked:function(_t){k=_t},setClear:function(_t,mt,zt,ve,ze){ze===!0&&(_t*=ve,mt*=ve,zt*=ve),ut.set(_t,mt,zt,ve),it.equals(ut)===!1&&(i.clearColor(_t,mt,zt,ve),it.copy(ut))},reset:function(){k=!1,J=null,it.set(-1,0,0,0)}}}function n(){let k=!1,ut=!1,J=null,it=null,_t=null;return{setReversed:function(mt){if(ut!==mt){const zt=t.get("EXT_clip_control");ut?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const ve=_t;_t=null,this.setClear(ve)}ut=mt},getReversed:function(){return ut},setTest:function(mt){mt?ft(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(mt){J!==mt&&!k&&(i.depthMask(mt),J=mt)},setFunc:function(mt){if(ut&&(mt=cm[mt]),it!==mt){switch(mt){case Ro:i.depthFunc(i.NEVER);break;case Co:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=mt}},setLocked:function(mt){k=mt},setClear:function(mt){_t!==mt&&(ut&&(mt=1-mt),i.clearDepth(mt),_t=mt)},reset:function(){k=!1,J=null,it=null,_t=null,ut=!1}}}function s(){let k=!1,ut=null,J=null,it=null,_t=null,mt=null,zt=null,ve=null,ze=null;return{setTest:function(ne){k||(ne?ft(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(ne){ut!==ne&&!k&&(i.stencilMask(ne),ut=ne)},setFunc:function(ne,gn,Nn){(J!==ne||it!==gn||_t!==Nn)&&(i.stencilFunc(ne,gn,Nn),J=ne,it=gn,_t=Nn)},setOp:function(ne,gn,Nn){(mt!==ne||zt!==gn||ve!==Nn)&&(i.stencilOp(ne,gn,Nn),mt=ne,zt=gn,ve=Nn)},setLocked:function(ne){k=ne},setClear:function(ne){ze!==ne&&(i.clearStencil(ne),ze=ne)},reset:function(){k=!1,ut=null,J=null,it=null,_t=null,mt=null,zt=null,ve=null,ze=null}}}const a=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,p=[],_=null,x=!1,g=null,m=null,A=null,R=null,S=null,O=null,L=null,D=new kt(0,0,0),N=0,w=!1,M=null,P=null,q=null,C=null,I=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(E)[1]),G=j>=1):E.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),G=j>=2);let U=null,X={};const Q=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),Lt=new le().fromArray(Q),K=new le().fromArray(ot);function tt(k,ut,J,it){const _t=new Uint8Array(4),mt=i.createTexture();i.bindTexture(k,mt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<J;zt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(ut+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return mt}const ht={};ht[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),r.setFunc(is),qt(!1),Yt(Qr),ft(i.CULL_FACE),z(ri);function ft(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function wt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Rt(k,ut){return f[k]!==ut?(i.bindFramebuffer(k,ut),f[k]=ut,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ut),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Vt(k,ut){let J=p,it=!1;if(k){J=d.get(ut),J===void 0&&(J=[],d.set(ut,J));const _t=k.textures;if(J.length!==_t.length||J[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,zt=_t.length;mt<zt;mt++)J[mt]=i.COLOR_ATTACHMENT0+mt;J.length=_t.length,it=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,it=!0);it&&i.drawBuffers(J)}function he(k){return _!==k?(i.useProgram(k),_=k,!0):!1}const Xt={[wi]:i.FUNC_ADD,[Th]:i.FUNC_SUBTRACT,[Ah]:i.FUNC_REVERSE_SUBTRACT};Xt[Rh]=i.MIN,Xt[Ch]=i.MAX;const Wt={[Ph]:i.ZERO,[Lh]:i.ONE,[Dh]:i.SRC_COLOR,[To]:i.SRC_ALPHA,[Bh]:i.SRC_ALPHA_SATURATE,[kh]:i.DST_COLOR,[Uh]:i.DST_ALPHA,[Ih]:i.ONE_MINUS_SRC_COLOR,[Ao]:i.ONE_MINUS_SRC_ALPHA,[zh]:i.ONE_MINUS_DST_COLOR,[Nh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Gh]:i.ONE_MINUS_CONSTANT_ALPHA};function z(k,ut,J,it,_t,mt,zt,ve,ze,ne){if(k===ri){x===!0&&(wt(i.BLEND),x=!1);return}if(x===!1&&(ft(i.BLEND),x=!0),k!==Eh){if(k!==g||ne!==w){if((m!==wi||S!==wi)&&(i.blendEquation(i.FUNC_ADD),m=wi,S=wi),ne)switch(k){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eo:i.blendFunc(i.ONE,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}A=null,R=null,O=null,L=null,D.set(0,0,0),N=0,g=k,w=ne}return}_t=_t||ut,mt=mt||J,zt=zt||it,(ut!==m||_t!==S)&&(i.blendEquationSeparate(Xt[ut],Xt[_t]),m=ut,S=_t),(J!==A||it!==R||mt!==O||zt!==L)&&(i.blendFuncSeparate(Wt[J],Wt[it],Wt[mt],Wt[zt]),A=J,R=it,O=mt,L=zt),(ve.equals(D)===!1||ze!==N)&&(i.blendColor(ve.r,ve.g,ve.b,ze),D.copy(ve),N=ze),g=k,w=!1}function qe(k,ut){k.side===ge?wt(i.CULL_FACE):ft(i.CULL_FACE);let J=k.side===$e;ut&&(J=!J),qt(J),k.blending===ts&&k.transparent===!1?z(ri):z(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),a.setMask(k.colorWrite);const it=k.stencilWrite;o.setTest(it),it&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ue(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function Yt(k){k!==Sh?(ft(i.CULL_FACE),k!==P&&(k===Qr?i.cullFace(i.BACK):k===wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),P=k}function Ct(k){k!==q&&(G&&i.lineWidth(k),q=k)}function ue(k,ut,J){k?(ft(i.POLYGON_OFFSET_FILL),(C!==ut||I!==J)&&(i.polygonOffset(ut,J),C=ut,I=J)):wt(i.POLYGON_OFFSET_FILL)}function At(k){k?ft(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function T(k){k===void 0&&(k=i.TEXTURE0+V-1),U!==k&&(i.activeTexture(k),U=k)}function v(k,ut,J){J===void 0&&(U===null?J=i.TEXTURE0+V-1:J=U);let it=X[J];it===void 0&&(it={type:void 0,texture:void 0},X[J]=it),(it.type!==k||it.texture!==ut)&&(U!==J&&(i.activeTexture(J),U=J),i.bindTexture(k,ut||ht[k]),it.type=k,it.texture=ut)}function W(){const k=X[U];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(k){Lt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Lt.copy(k))}function Mt(k){K.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),K.copy(k))}function Zt(k,ut){let J=c.get(ut);J===void 0&&(J=new WeakMap,c.set(ut,J));let it=J.get(k);it===void 0&&(it=i.getUniformBlockIndex(ut,k.name),J.set(k,it))}function Ht(k,ut){const it=c.get(ut).get(k);l.get(ut)!==it&&(i.uniformBlockBinding(ut,it,k.__bindingPointIndex),l.set(ut,it))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},U=null,X={},f={},d=new WeakMap,p=[],_=null,x=!1,g=null,m=null,A=null,R=null,S=null,O=null,L=null,D=new kt(0,0,0),N=0,w=!1,M=null,P=null,q=null,C=null,I=null,Lt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ft,disable:wt,bindFramebuffer:Rt,drawBuffers:Vt,useProgram:he,setBlending:z,setMaterial:qe,setFlipSided:qt,setCullFace:Yt,setLineWidth:Ct,setPolygonOffset:ue,setScissorTest:At,activeTexture:T,bindTexture:v,unbindTexture:W,compressedTexImage2D:nt,compressedTexImage3D:at,texImage2D:vt,texImage3D:Pt,updateUBOMapping:Zt,uniformBlockBinding:Ht,texStorage2D:jt,texStorage3D:rt,texSubImage2D:et,texSubImage3D:Et,compressedTexSubImage2D:pt,compressedTexSubImage3D:xt,scissor:Dt,viewport:Mt,reset:fe}}function Zl(i,t,e,n){const s=fm(n);switch(e){case Ic:return i*t;case Nc:return i*t;case kc:return i*t*2;case Sr:return i*t/s.components*s.byteLength;case wr:return i*t/s.components*s.byteLength;case zc:return i*t*2/s.components*s.byteLength;case Er:return i*t*2/s.components*s.byteLength;case Uc:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case Tr:return i*t*4/s.components*s.byteLength;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:case Go:return Math.max(i,16)*Math.max(t,8)/4;case Fo:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case er:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ir:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ar:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ta:case or:case rr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bc:case lr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cr:case hr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fm(i){switch(i){case Zn:case Pc:return{byteLength:1,components:1};case Fs:case Lc:case Vs:return{byteLength:2,components:1};case yr:case br:return{byteLength:2,components:4};case Ci:case Mr:case In:return{byteLength:4,components:1};case Dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dm(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,v){return p?new OffscreenCanvas(T,v):Ca("canvas")}function x(T,v,W){let nt=1;const at=At(T);if((at.width>W||at.height>W)&&(nt=W/Math.max(at.width,at.height)),nt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const et=Math.floor(nt*at.width),Et=Math.floor(nt*at.height);f===void 0&&(f=_(et,Et));const pt=v?_(et,Et):f;return pt.width=et,pt.height=Et,pt.getContext("2d").drawImage(T,0,0,et,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+et+"x"+Et+")."),pt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),T;return T}function g(T){return T.generateMipmaps}function m(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(T,v,W,nt,at=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let et=v;if(v===i.RED&&(W===i.FLOAT&&(et=i.R32F),W===i.HALF_FLOAT&&(et=i.R16F),W===i.UNSIGNED_BYTE&&(et=i.R8)),v===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.R8UI),W===i.UNSIGNED_SHORT&&(et=i.R16UI),W===i.UNSIGNED_INT&&(et=i.R32UI),W===i.BYTE&&(et=i.R8I),W===i.SHORT&&(et=i.R16I),W===i.INT&&(et=i.R32I)),v===i.RG&&(W===i.FLOAT&&(et=i.RG32F),W===i.HALF_FLOAT&&(et=i.RG16F),W===i.UNSIGNED_BYTE&&(et=i.RG8)),v===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RG8UI),W===i.UNSIGNED_SHORT&&(et=i.RG16UI),W===i.UNSIGNED_INT&&(et=i.RG32UI),W===i.BYTE&&(et=i.RG8I),W===i.SHORT&&(et=i.RG16I),W===i.INT&&(et=i.RG32I)),v===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGB8UI),W===i.UNSIGNED_SHORT&&(et=i.RGB16UI),W===i.UNSIGNED_INT&&(et=i.RGB32UI),W===i.BYTE&&(et=i.RGB8I),W===i.SHORT&&(et=i.RGB16I),W===i.INT&&(et=i.RGB32I)),v===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),W===i.UNSIGNED_INT&&(et=i.RGBA32UI),W===i.BYTE&&(et=i.RGBA8I),W===i.SHORT&&(et=i.RGBA16I),W===i.INT&&(et=i.RGBA32I)),v===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),v===i.RGBA){const Et=at?Ia:$t.getTransfer(nt);W===i.FLOAT&&(et=i.RGBA32F),W===i.HALF_FLOAT&&(et=i.RGBA16F),W===i.UNSIGNED_BYTE&&(et=Et===oe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function S(T,v){let W;return T?v===null||v===Ci||v===os?W=i.DEPTH24_STENCIL8:v===In?W=i.DEPTH32F_STENCIL8:v===Fs&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ci||v===os?W=i.DEPTH_COMPONENT24:v===In?W=i.DEPTH_COMPONENT32F:v===Fs&&(W=i.DEPTH_COMPONENT16),W}function O(T,v){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ee&&T.minFilter!==Dn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function L(T){const v=T.target;v.removeEventListener("dispose",L),N(v),v.isVideoTexture&&h.delete(v)}function D(T){const v=T.target;v.removeEventListener("dispose",D),M(v)}function N(T){const v=n.get(T);if(v.__webglInit===void 0)return;const W=T.source,nt=d.get(W);if(nt){const at=nt[v.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(T),Object.keys(nt).length===0&&d.delete(W)}n.remove(T)}function w(T){const v=n.get(T);i.deleteTexture(v.__webglTexture);const W=T.source,nt=d.get(W);delete nt[v.__cacheKey],r.memory.textures--}function M(T){const v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(v.__webglFramebuffer[nt]))for(let at=0;at<v.__webglFramebuffer[nt].length;at++)i.deleteFramebuffer(v.__webglFramebuffer[nt][at]);else i.deleteFramebuffer(v.__webglFramebuffer[nt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[nt])}else{if(Array.isArray(v.__webglFramebuffer))for(let nt=0;nt<v.__webglFramebuffer.length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[nt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let nt=0;nt<v.__webglColorRenderbuffer.length;nt++)v.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[nt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const W=T.textures;for(let nt=0,at=W.length;nt<at;nt++){const et=n.get(W[nt]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),r.memory.textures--),n.remove(W[nt])}n.remove(T)}let P=0;function q(){P=0}function C(){const T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function I(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function V(T,v){const W=n.get(T);if(T.isVideoTexture&&Ct(T),T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){const nt=T.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,T,v);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+v)}function G(T,v){const W=n.get(T);if(T.version>0&&W.__version!==T.version){K(W,T,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+v)}function j(T,v){const W=n.get(T);if(T.version>0&&W.__version!==T.version){K(W,T,v);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+v)}function E(T,v){const W=n.get(T);if(T.version>0&&W.__version!==T.version){tt(W,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+v)}const U={[zo]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},X={[Ee]:i.NEAREST,[Kh]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[Oa]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},Q={[ef]:i.NEVER,[lf]:i.ALWAYS,[nf]:i.LESS,[Oc]:i.LEQUAL,[sf]:i.EQUAL,[rf]:i.GEQUAL,[af]:i.GREATER,[of]:i.NOTEQUAL};function ot(T,v){if(v.type===In&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Dn||v.magFilter===Oa||v.magFilter===js||v.magFilter===Ai||v.minFilter===Dn||v.minFilter===Oa||v.minFilter===js||v.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,U[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,U[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,U[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,X[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,X[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Q[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ee||v.minFilter!==js&&v.minFilter!==Ai||v.type===In&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Lt(T,v){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",L));const nt=v.source;let at=d.get(nt);at===void 0&&(at={},d.set(nt,at));const et=I(v);if(et!==T.__cacheKey){at[et]===void 0&&(at[et]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,W=!0),at[et].usedTimes++;const Et=at[T.__cacheKey];Et!==void 0&&(at[T.__cacheKey].usedTimes--,Et.usedTimes===0&&w(v)),T.__cacheKey=et,T.__webglTexture=at[et].texture}return W}function K(T,v,W){let nt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(nt=i.TEXTURE_3D);const at=Lt(T,v),et=v.source;e.bindTexture(nt,T.__webglTexture,i.TEXTURE0+W);const Et=n.get(et);if(et.version!==Et.__version||at===!0){e.activeTexture(i.TEXTURE0+W);const pt=$t.getPrimaries($t.workingColorSpace),xt=v.colorSpace===oi?null:$t.getPrimaries(v.colorSpace),jt=v.colorSpace===oi||pt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let rt=x(v.image,!1,s.maxTextureSize);rt=ue(v,rt);const vt=a.convert(v.format,v.colorSpace),Pt=a.convert(v.type);let Dt=R(v.internalFormat,vt,Pt,v.colorSpace,v.isVideoTexture);ot(nt,v);let Mt;const Zt=v.mipmaps,Ht=v.isVideoTexture!==!0,fe=Et.__version===void 0||at===!0,k=et.dataReady,ut=O(v,rt);if(v.isDepthTexture)Dt=S(v.format===rs,v.type),fe&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Dt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,rt.width,rt.height,0,vt,Pt,null));else if(v.isDataTexture)if(Zt.length>0){Ht&&fe&&e.texStorage2D(i.TEXTURE_2D,ut,Dt,Zt[0].width,Zt[0].height);for(let J=0,it=Zt.length;J<it;J++)Mt=Zt[J],Ht?k&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Mt.width,Mt.height,vt,Pt,Mt.data):e.texImage2D(i.TEXTURE_2D,J,Dt,Mt.width,Mt.height,0,vt,Pt,Mt.data);v.generateMipmaps=!1}else Ht?(fe&&e.texStorage2D(i.TEXTURE_2D,ut,Dt,rt.width,rt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,vt,Pt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,rt.width,rt.height,0,vt,Pt,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ht&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Dt,Zt[0].width,Zt[0].height,rt.depth);for(let J=0,it=Zt.length;J<it;J++)if(Mt=Zt[J],v.format!==wn)if(vt!==null)if(Ht){if(k)if(v.layerUpdates.size>0){const _t=Zl(Mt.width,Mt.height,v.format,v.type);for(const mt of v.layerUpdates){const zt=Mt.data.subarray(mt*_t/Mt.data.BYTES_PER_ELEMENT,(mt+1)*_t/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,mt,Mt.width,Mt.height,1,vt,zt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Mt.width,Mt.height,rt.depth,vt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Dt,Mt.width,Mt.height,rt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Mt.width,Mt.height,rt.depth,vt,Pt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Dt,Mt.width,Mt.height,rt.depth,0,vt,Pt,Mt.data)}else{Ht&&fe&&e.texStorage2D(i.TEXTURE_2D,ut,Dt,Zt[0].width,Zt[0].height);for(let J=0,it=Zt.length;J<it;J++)Mt=Zt[J],v.format!==wn?vt!==null?Ht?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Mt.width,Mt.height,vt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Dt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?k&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Mt.width,Mt.height,vt,Pt,Mt.data):e.texImage2D(i.TEXTURE_2D,J,Dt,Mt.width,Mt.height,0,vt,Pt,Mt.data)}else if(v.isDataArrayTexture)if(Ht){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Dt,rt.width,rt.height,rt.depth),k)if(v.layerUpdates.size>0){const J=Zl(rt.width,rt.height,v.format,v.type);for(const it of v.layerUpdates){const _t=rt.data.subarray(it*J/rt.data.BYTES_PER_ELEMENT,(it+1)*J/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,rt.width,rt.height,1,vt,Pt,_t)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,vt,Pt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,rt.width,rt.height,rt.depth,0,vt,Pt,rt.data);else if(v.isData3DTexture)Ht?(fe&&e.texStorage3D(i.TEXTURE_3D,ut,Dt,rt.width,rt.height,rt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,vt,Pt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,rt.width,rt.height,rt.depth,0,vt,Pt,rt.data);else if(v.isFramebufferTexture){if(fe)if(Ht)e.texStorage2D(i.TEXTURE_2D,ut,Dt,rt.width,rt.height);else{let J=rt.width,it=rt.height;for(let _t=0;_t<ut;_t++)e.texImage2D(i.TEXTURE_2D,_t,Dt,J,it,0,vt,Pt,null),J>>=1,it>>=1}}else if(Zt.length>0){if(Ht&&fe){const J=At(Zt[0]);e.texStorage2D(i.TEXTURE_2D,ut,Dt,J.width,J.height)}for(let J=0,it=Zt.length;J<it;J++)Mt=Zt[J],Ht?k&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,vt,Pt,Mt):e.texImage2D(i.TEXTURE_2D,J,Dt,vt,Pt,Mt);v.generateMipmaps=!1}else if(Ht){if(fe){const J=At(rt);e.texStorage2D(i.TEXTURE_2D,ut,Dt,J.width,J.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Pt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,vt,Pt,rt);g(v)&&m(nt),Et.__version=et.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function tt(T,v,W){if(v.image.length!==6)return;const nt=Lt(T,v),at=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+W);const et=n.get(at);if(at.version!==et.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);const Et=$t.getPrimaries($t.workingColorSpace),pt=v.colorSpace===oi?null:$t.getPrimaries(v.colorSpace),xt=v.colorSpace===oi||Et===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const jt=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,vt=[];for(let it=0;it<6;it++)!jt&&!rt?vt[it]=x(v.image[it],!0,s.maxCubemapSize):vt[it]=rt?v.image[it].image:v.image[it],vt[it]=ue(v,vt[it]);const Pt=vt[0],Dt=a.convert(v.format,v.colorSpace),Mt=a.convert(v.type),Zt=R(v.internalFormat,Dt,Mt,v.colorSpace),Ht=v.isVideoTexture!==!0,fe=et.__version===void 0||nt===!0,k=at.dataReady;let ut=O(v,Pt);ot(i.TEXTURE_CUBE_MAP,v);let J;if(jt){Ht&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Zt,Pt.width,Pt.height);for(let it=0;it<6;it++){J=vt[it].mipmaps;for(let _t=0;_t<J.length;_t++){const mt=J[_t];v.format!==wn?Dt!==null?Ht?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,mt.width,mt.height,Dt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,Zt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,mt.width,mt.height,Dt,Mt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,Zt,mt.width,mt.height,0,Dt,Mt,mt.data)}}}else{if(J=v.mipmaps,Ht&&fe){J.length>0&&ut++;const it=At(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Zt,it.width,it.height)}for(let it=0;it<6;it++)if(rt){Ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,vt[it].width,vt[it].height,Dt,Mt,vt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Zt,vt[it].width,vt[it].height,0,Dt,Mt,vt[it].data);for(let _t=0;_t<J.length;_t++){const zt=J[_t].image[it].image;Ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,zt.width,zt.height,Dt,Mt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,Zt,zt.width,zt.height,0,Dt,Mt,zt.data)}}else{Ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Dt,Mt,vt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Zt,Dt,Mt,vt[it]);for(let _t=0;_t<J.length;_t++){const mt=J[_t];Ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,Dt,Mt,mt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,Zt,Dt,Mt,mt.image[it])}}}g(v)&&m(i.TEXTURE_CUBE_MAP),et.__version=at.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ht(T,v,W,nt,at,et){const Et=a.convert(W.format,W.colorSpace),pt=a.convert(W.type),xt=R(W.internalFormat,Et,pt,W.colorSpace),jt=n.get(v),rt=n.get(W);if(rt.__renderTarget=v,!jt.__hasExternalTextures){const vt=Math.max(1,v.width>>et),Pt=Math.max(1,v.height>>et);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,et,xt,vt,Pt,v.depth,0,Et,pt,null):e.texImage2D(at,et,xt,vt,Pt,0,Et,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,at,rt.__webglTexture,0,qt(v)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,at,rt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(T,v,W){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){const nt=v.depthTexture,at=nt&&nt.isDepthTexture?nt.type:null,et=S(v.stencilBuffer,at),Et=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=qt(v);Yt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,et,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,et,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,et,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,T)}else{const nt=v.textures;for(let at=0;at<nt.length;at++){const et=nt[at],Et=a.convert(et.format,et.colorSpace),pt=a.convert(et.type),xt=R(et.internalFormat,Et,pt,et.colorSpace),jt=qt(v);W&&Yt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,xt,v.width,v.height):Yt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,xt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,xt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(v.depthTexture);nt.__renderTarget=v,(!nt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V(v.depthTexture,0);const at=nt.__webglTexture,et=qt(v);if(v.depthTexture.format===es)Yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(v.depthTexture.format===rs)Yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Rt(T){const v=n.get(T),W=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const nt=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),nt){const at=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",at)};nt.addEventListener("dispose",at),v.__depthDisposeCallback=at}v.__boundDepthTexture=nt}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");wt(v.__webglFramebuffer,T)}else if(W){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=i.createRenderbuffer(),ft(v.__webglDepthbuffer[nt],T,!1);else{const at=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=v.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ft(v.__webglDepthbuffer,T,!1);else{const nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(T,v,W){const nt=n.get(T);v!==void 0&&ht(nt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Rt(T)}function he(T){const v=T.texture,W=n.get(T),nt=n.get(v);T.addEventListener("dispose",D);const at=T.textures,et=T.isWebGLCubeRenderTarget===!0,Et=at.length>1;if(Et||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=v.version,r.memory.textures++),et){W.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(v.mipmaps&&v.mipmaps.length>0){W.__webglFramebuffer[pt]=[];for(let xt=0;xt<v.mipmaps.length;xt++)W.__webglFramebuffer[pt][xt]=i.createFramebuffer()}else W.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){W.__webglFramebuffer=[];for(let pt=0;pt<v.mipmaps.length;pt++)W.__webglFramebuffer[pt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Et)for(let pt=0,xt=at.length;pt<xt;pt++){const jt=n.get(at[pt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),r.memory.textures++)}if(T.samples>0&&Yt(T)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pt=0;pt<at.length;pt++){const xt=at[pt];W.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[pt]);const jt=a.convert(xt.format,xt.colorSpace),rt=a.convert(xt.type),vt=R(xt.internalFormat,jt,rt,xt.colorSpace,T.isXRRenderTarget===!0),Pt=qt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,vt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,W.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(W.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),ot(i.TEXTURE_CUBE_MAP,v);for(let pt=0;pt<6;pt++)if(v.mipmaps&&v.mipmaps.length>0)for(let xt=0;xt<v.mipmaps.length;xt++)ht(W.__webglFramebuffer[pt][xt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else ht(W.__webglFramebuffer[pt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(v)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let pt=0,xt=at.length;pt<xt;pt++){const jt=at[pt],rt=n.get(jt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),ot(i.TEXTURE_2D,jt),ht(W.__webglFramebuffer,T,jt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),g(jt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,nt.__webglTexture),ot(pt,v),v.mipmaps&&v.mipmaps.length>0)for(let xt=0;xt<v.mipmaps.length;xt++)ht(W.__webglFramebuffer[xt],T,v,i.COLOR_ATTACHMENT0,pt,xt);else ht(W.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,pt,0);g(v)&&m(pt),e.unbindTexture()}T.depthBuffer&&Rt(T)}function Xt(T){const v=T.textures;for(let W=0,nt=v.length;W<nt;W++){const at=v[W];if(g(at)){const et=A(T),Et=n.get(at).__webglTexture;e.bindTexture(et,Et),m(et),e.unbindTexture()}}}const Wt=[],z=[];function qe(T){if(T.samples>0){if(Yt(T)===!1){const v=T.textures,W=T.width,nt=T.height;let at=i.COLOR_BUFFER_BIT;const et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(T),pt=v.length>1;if(pt)for(let xt=0;xt<v.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let xt=0;xt<v.length;xt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);const jt=n.get(v[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,W,nt,0,0,W,nt,at,i.NEAREST),l===!0&&(Wt.length=0,z.length=0,Wt.push(i.COLOR_ATTACHMENT0+xt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Wt.push(et),z.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let xt=0;xt<v.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);const jt=n.get(v[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function qt(T){return Math.min(s.maxSamples,T.samples)}function Yt(T){const v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ct(T){const v=r.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function ue(T,v){const W=T.colorSpace,nt=T.format,at=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==us&&W!==oi&&($t.getTransfer(W)===oe?(nt!==wn||at!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),v}function At(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=q,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=E,this.rebindTextures=Vt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Yt}function um(i,t){function e(n,s=oi){let a;const r=$t.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===yr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===br)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.BYTE;if(n===Lc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===Mr)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Uc)return i.RGB;if(n===wn)return i.RGBA;if(n===Nc)return i.LUMINANCE;if(n===kc)return i.LUMINANCE_ALPHA;if(n===es)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===Sr)return i.RED;if(n===wr)return i.RED_INTEGER;if(n===zc)return i.RG;if(n===Er)return i.RG_INTEGER;if(n===Tr)return i.RGBA_INTEGER;if(n===ba||n===Sa||n===wa||n===Ea)if(r===oe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ba)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ba)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fo||n===Oo||n===Ho||n===Go)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Fo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Wo||n===Xo)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Vo||n===Wo)return r===oe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Xo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qo||n===Yo||n===Zo||n===jo||n===$o||n===Ko||n===Jo||n===Qo||n===tr||n===er||n===nr||n===ir||n===sr||n===ar)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===qo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===er)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ir)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ar)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ta||n===or||n===rr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Ta)return r===oe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===or)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===lr||n===cr||n===hr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ta)return a.COMPRESSED_RED_RGTC1_EXT;if(n===lr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class pm extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class It extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mm={type:"move"};class go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const gm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_m=`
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

}`;class xm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new He,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new di({vertexShader:gm,fragmentShader:_m,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vm extends ps{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,_=null;const x=new xm,g=e.getContextAttributes();let m=null,A=null;const R=[],S=[],O=new Nt;let L=null;const D=new Xe;D.viewport=new le;const N=new Xe;N.viewport=new le;const w=[D,N],M=new pm;let P=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let tt=R[K];return tt===void 0&&(tt=new go,R[K]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(K){let tt=R[K];return tt===void 0&&(tt=new go,R[K]=tt),tt.getGripSpace()},this.getHand=function(K){let tt=R[K];return tt===void 0&&(tt=new go,R[K]=tt),tt.getHandSpace()};function C(K){const tt=S.indexOf(K.inputSource);if(tt===-1)return;const ht=R[tt];ht!==void 0&&(ht.update(K.inputSource,K.frame,c||r),ht.dispatchEvent({type:K.type,data:K.inputSource}))}function I(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",V);for(let K=0;K<R.length;K++){const tt=S[K];tt!==null&&(S[K]=null,R[K].disconnect(tt))}P=null,q=null,x.reset(),t.setRenderTarget(m),p=null,d=null,f=null,s=null,A=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",I),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){const tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new fi(p.framebufferWidth,p.framebufferHeight,{format:wn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let tt=null,ht=null,ft=null;g.depth&&(ft=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?rs:es,ht=g.stencil?os:Ci);const wt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:a};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new fi(d.textureWidth,d.textureHeight,{format:wn,type:Zn,depthTexture:new Qc(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(K){for(let tt=0;tt<K.removed.length;tt++){const ht=K.removed[tt],ft=S.indexOf(ht);ft>=0&&(S[ft]=null,R[ft].disconnect(ht))}for(let tt=0;tt<K.added.length;tt++){const ht=K.added[tt];let ft=S.indexOf(ht);if(ft===-1){for(let Rt=0;Rt<R.length;Rt++)if(Rt>=S.length){S.push(ht),ft=Rt;break}else if(S[Rt]===null){S[Rt]=ht,ft=Rt;break}if(ft===-1)break}const wt=R[ft];wt&&wt.connect(ht)}}const G=new y,j=new y;function E(K,tt,ht){G.setFromMatrixPosition(tt.matrixWorld),j.setFromMatrixPosition(ht.matrixWorld);const ft=G.distanceTo(j),wt=tt.projectionMatrix.elements,Rt=ht.projectionMatrix.elements,Vt=wt[14]/(wt[10]-1),he=wt[14]/(wt[10]+1),Xt=(wt[9]+1)/wt[5],Wt=(wt[9]-1)/wt[5],z=(wt[8]-1)/wt[0],qe=(Rt[8]+1)/Rt[0],qt=Vt*z,Yt=Vt*qe,Ct=ft/(-z+qe),ue=Ct*-z;if(tt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ue),K.translateZ(Ct),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),wt[10]===-1)K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const At=Vt+Ct,T=he+Ct,v=qt-ue,W=Yt+(ft-ue),nt=Xt*he/T*At,at=Wt*he/T*At;K.projectionMatrix.makePerspective(v,W,nt,at,At,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function U(K,tt){tt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(tt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let tt=K.near,ht=K.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(ht=x.depthFar)),M.near=N.near=D.near=tt,M.far=N.far=D.far=ht,(P!==M.near||q!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,q=M.far),D.layers.mask=K.layers.mask|2,N.layers.mask=K.layers.mask|4,M.layers.mask=D.layers.mask|N.layers.mask;const ft=K.parent,wt=M.cameras;U(M,ft);for(let Rt=0;Rt<wt.length;Rt++)U(wt[Rt],ft);wt.length===2?E(M,D,N):M.projectionMatrix.copy(D.projectionMatrix),X(K,M,ft)};function X(K,tt,ht){ht===null?K.matrix.copy(tt.matrixWorld):(K.matrix.copy(ht.matrixWorld),K.matrix.invert(),K.matrix.multiply(tt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=dr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Q=null;function ot(K,tt){if(h=tt.getViewerPose(c||r),_=tt,h!==null){const ht=h.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let ft=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,ft=!0);for(let Rt=0;Rt<ht.length;Rt++){const Vt=ht[Rt];let he=null;if(p!==null)he=p.getViewport(Vt);else{const Wt=f.getViewSubImage(d,Vt);he=Wt.viewport,Rt===0&&(t.setRenderTargetTextures(A,Wt.colorTexture,d.ignoreDepthValues?void 0:Wt.depthStencilTexture),t.setRenderTarget(A))}let Xt=w[Rt];Xt===void 0&&(Xt=new Xe,Xt.layers.enable(Rt),Xt.viewport=new le,w[Rt]=Xt),Xt.matrix.fromArray(Vt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Vt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(he.x,he.y,he.width,he.height),Rt===0&&(M.matrix.copy(Xt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ft===!0&&M.cameras.push(Xt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Rt=f.getDepthInformation(ht[0]);Rt&&Rt.isValid&&Rt.texture&&x.init(t,Rt,s.renderState)}}for(let ht=0;ht<R.length;ht++){const ft=S[ht],wt=R[ht];ft!==null&&wt!==void 0&&wt.update(ft,tt,c||r)}Q&&Q(K,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),_=null}const Lt=new Kc;Lt.setAnimationLoop(ot),this.setAnimationLoop=function(K){Q=K},this.dispose=function(){}}}const Mi=new un,Mm=new ae;function ym(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Zc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,A,R,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(g,m):m.isMeshToonMaterial?(a(g,m),f(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(a(g,m),_(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),x(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,A,R):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$e&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$e&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const A=t.get(m),R=A.envMap,S=A.envMapRotation;R&&(g.envMap.value=R,Mi.copy(S),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),g.envMapRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(Mi)),g.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,A,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*A,g.scale.value=R*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,A){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const A=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bm(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,R){const S=R.program;n.uniformBlockBinding(A,S)}function c(A,R){let S=s[A.id];S===void 0&&(_(A),S=h(A),s[A.id]=S,A.addEventListener("dispose",g));const O=R.program;n.updateUBOMapping(A,O);const L=t.render.frame;a[A.id]!==L&&(d(A),a[A.id]=L)}function h(A){const R=f();A.__bindingPointIndex=R;const S=i.createBuffer(),O=A.__size,L=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,O,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,S),S}function f(){for(let A=0;A<o;A++)if(r.indexOf(A)===-1)return r.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const R=s[A.id],S=A.uniforms,O=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let L=0,D=S.length;L<D;L++){const N=Array.isArray(S[L])?S[L]:[S[L]];for(let w=0,M=N.length;w<M;w++){const P=N[w];if(p(P,L,w,O)===!0){const q=P.__offset,C=Array.isArray(P.value)?P.value:[P.value];let I=0;for(let V=0;V<C.length;V++){const G=C[V],j=x(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,q+I,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,I),I+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,R,S,O){const L=A.value,D=R+"_"+S;if(O[D]===void 0)return typeof L=="number"||typeof L=="boolean"?O[D]=L:O[D]=L.clone(),!0;{const N=O[D];if(typeof L=="number"||typeof L=="boolean"){if(N!==L)return O[D]=L,!0}else if(N.equals(L)===!1)return N.copy(L),!0}return!1}function _(A){const R=A.uniforms;let S=0;const O=16;for(let D=0,N=R.length;D<N;D++){const w=Array.isArray(R[D])?R[D]:[R[D]];for(let M=0,P=w.length;M<P;M++){const q=w[M],C=Array.isArray(q.value)?q.value:[q.value];for(let I=0,V=C.length;I<V;I++){const G=C[I],j=x(G),E=S%O,U=E%j.boundary,X=E+U;S+=U,X!==0&&O-X<j.storage&&(S+=O-X),q.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=S,S+=j.storage}}}const L=S%O;return L>0&&(S+=O-L),A.__size=S,A.__cache={},this}function x(A){const R={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(R.boundary=4,R.storage=4):A.isVector2?(R.boundary=8,R.storage=8):A.isVector3||A.isColor?(R.boundary=16,R.storage=12):A.isVector4?(R.boundary=16,R.storage=16):A.isMatrix3?(R.boundary=48,R.storage=48):A.isMatrix4?(R.boundary=64,R.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),R}function g(A){const R=A.target;R.removeEventListener("dispose",g);const S=r.indexOf(R.__bindingPointIndex);r.splice(S,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete a[R.id]}function m(){for(const A in s)i.deleteBuffer(s[A]);r=[],s={},a={}}return{bind:l,update:c,dispose:m}}class Sm{constructor(t={}){const{canvas:e=ff(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const A=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=li,this.toneMappingExposure=1;const S=this;let O=!1,L=0,D=0,N=null,w=-1,M=null;const P=new le,q=new le;let C=null;const I=new kt(0);let V=0,G=e.width,j=e.height,E=1,U=null,X=null;const Q=new le(0,0,G,j),ot=new le(0,0,G,j);let Lt=!1;const K=new Rr;let tt=!1,ht=!1;const ft=new ae,wt=new ae,Rt=new y,Vt=new le,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Wt(){return N===null?E:1}let z=n;function qe(b,B){return e.getContext(b,B)}try{const b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xr}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",mt,!1),z===null){const B="webgl2";if(z=qe(B,b),z===null)throw qe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let qt,Yt,Ct,ue,At,T,v,W,nt,at,et,Et,pt,xt,jt,rt,vt,Pt,Dt,Mt,Zt,Ht,fe,k;function ut(){qt=new R0(z),qt.init(),Ht=new um(z,qt),Yt=new b0(z,qt,t,Ht),Ct=new hm(z,qt),Yt.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),ue=new L0(z),At=new jp,T=new dm(z,qt,Ct,At,Yt,Ht,ue),v=new w0(S),W=new A0(S),nt=new Bf(z),fe=new M0(z,nt),at=new C0(z,nt,ue,fe),et=new I0(z,at,nt,ue),Dt=new D0(z,Yt,T),rt=new S0(At),Et=new Zp(S,v,W,qt,Yt,fe,rt),pt=new ym(S,At),xt=new Kp,jt=new im(qt),Pt=new v0(S,v,W,Ct,et,p,l),vt=new lm(S,et,Yt),k=new bm(z,ue,Yt,Ct),Mt=new y0(z,qt,ue),Zt=new P0(z,qt,ue),ue.programs=Et.programs,S.capabilities=Yt,S.extensions=qt,S.properties=At,S.renderLists=xt,S.shadowMap=vt,S.state=Ct,S.info=ue}ut();const J=new vm(S,z);this.xr=J,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const b=qt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=qt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(b){b!==void 0&&(E=b,this.setSize(G,j,!1))},this.getSize=function(b){return b.set(G,j)},this.setSize=function(b,B,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,j=B,e.width=Math.floor(b*E),e.height=Math.floor(B*E),Y===!0&&(e.style.width=b+"px",e.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(G*E,j*E).floor()},this.setDrawingBufferSize=function(b,B,Y){G=b,j=B,E=Y,e.width=Math.floor(b*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(Q)},this.setViewport=function(b,B,Y,Z){b.isVector4?Q.set(b.x,b.y,b.z,b.w):Q.set(b,B,Y,Z),Ct.viewport(P.copy(Q).multiplyScalar(E).round())},this.getScissor=function(b){return b.copy(ot)},this.setScissor=function(b,B,Y,Z){b.isVector4?ot.set(b.x,b.y,b.z,b.w):ot.set(b,B,Y,Z),Ct.scissor(q.copy(ot).multiplyScalar(E).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(b){Ct.setScissorTest(Lt=b)},this.setOpaqueSort=function(b){U=b},this.setTransparentSort=function(b){X=b},this.getClearColor=function(b){return b.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(b=!0,B=!0,Y=!0){let Z=0;if(b){let F=!1;if(N!==null){const lt=N.texture.format;F=lt===Tr||lt===Er||lt===wr}if(F){const lt=N.texture.type,gt=lt===Zn||lt===Ci||lt===Fs||lt===os||lt===yr||lt===br,yt=Pt.getClearColor(),bt=Pt.getClearAlpha(),Ut=yt.r,Bt=yt.g,St=yt.b;gt?(_[0]=Ut,_[1]=Bt,_[2]=St,_[3]=bt,z.clearBufferuiv(z.COLOR,0,_)):(x[0]=Ut,x[1]=Bt,x[2]=St,x[3]=bt,z.clearBufferiv(z.COLOR,0,x))}else Z|=z.COLOR_BUFFER_BIT}B&&(Z|=z.DEPTH_BUFFER_BIT),Y&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),xt.dispose(),jt.dispose(),At.dispose(),v.dispose(),W.dispose(),et.dispose(),fe.dispose(),k.dispose(),Et.dispose(),J.dispose(),J.removeEventListener("sessionstart",Xr),J.removeEventListener("sessionend",qr),pi.stop()};function it(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const b=ue.autoReset,B=vt.enabled,Y=vt.autoUpdate,Z=vt.needsUpdate,F=vt.type;ut(),ue.autoReset=b,vt.enabled=B,vt.autoUpdate=Y,vt.needsUpdate=Z,vt.type=F}function mt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function zt(b){const B=b.target;B.removeEventListener("dispose",zt),ve(B)}function ve(b){ze(b),At.remove(b)}function ze(b){const B=At.get(b).programs;B!==void 0&&(B.forEach(function(Y){Et.releaseProgram(Y)}),b.isShaderMaterial&&Et.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,Y,Z,F,lt){B===null&&(B=he);const gt=F.isMesh&&F.matrixWorld.determinant()<0,yt=Mh(b,B,Y,Z,F);Ct.setMaterial(Z,gt);let bt=Y.index,Ut=1;if(Z.wireframe===!0){if(bt=at.getWireframeAttribute(Y),bt===void 0)return;Ut=2}const Bt=Y.drawRange,St=Y.attributes.position;let Kt=Bt.start*Ut,de=(Bt.start+Bt.count)*Ut;lt!==null&&(Kt=Math.max(Kt,lt.start*Ut),de=Math.min(de,(lt.start+lt.count)*Ut)),bt!==null?(Kt=Math.max(Kt,0),de=Math.min(de,bt.count)):St!=null&&(Kt=Math.max(Kt,0),de=Math.min(de,St.count));const pe=de-Kt;if(pe<0||pe===1/0)return;fe.setup(F,Z,yt,Y,bt);let Ye,Qt=Mt;if(bt!==null&&(Ye=nt.get(bt),Qt=Zt,Qt.setIndex(Ye)),F.isMesh)Z.wireframe===!0?(Ct.setLineWidth(Z.wireframeLinewidth*Wt()),Qt.setMode(z.LINES)):Qt.setMode(z.TRIANGLES);else if(F.isLine){let Tt=Z.linewidth;Tt===void 0&&(Tt=1),Ct.setLineWidth(Tt*Wt()),F.isLineSegments?Qt.setMode(z.LINES):F.isLineLoop?Qt.setMode(z.LINE_LOOP):Qt.setMode(z.LINE_STRIP)}else F.isPoints?Qt.setMode(z.POINTS):F.isSprite&&Qt.setMode(z.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Qt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Tt=F._multiDrawStarts,kn=F._multiDrawCounts,te=F._multiDrawCount,_n=bt?nt.get(bt).bytesPerElement:1,Li=At.get(Z).currentProgram.getUniforms();for(let Je=0;Je<te;Je++)Li.setValue(z,"_gl_DrawID",Je),Qt.render(Tt[Je]/_n,kn[Je])}else if(F.isInstancedMesh)Qt.renderInstances(Kt,pe,F.count);else if(Y.isInstancedBufferGeometry){const Tt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,kn=Math.min(Y.instanceCount,Tt);Qt.renderInstances(Kt,pe,kn)}else Qt.render(Kt,pe)};function ne(b,B,Y){b.transparent===!0&&b.side===ge&&b.forceSinglePass===!1?(b.side=$e,b.needsUpdate=!0,Zs(b,B,Y),b.side=hi,b.needsUpdate=!0,Zs(b,B,Y),b.side=ge):Zs(b,B,Y)}this.compile=function(b,B,Y=null){Y===null&&(Y=b),m=jt.get(Y),m.init(B),R.push(m),Y.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),b!==Y&&b.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();const Z=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const lt=F.material;if(lt)if(Array.isArray(lt))for(let gt=0;gt<lt.length;gt++){const yt=lt[gt];ne(yt,Y,F),Z.add(yt)}else ne(lt,Y,F),Z.add(lt)}),R.pop(),m=null,Z},this.compileAsync=function(b,B,Y=null){const Z=this.compile(b,B,Y);return new Promise(F=>{function lt(){if(Z.forEach(function(gt){At.get(gt).currentProgram.isReady()&&Z.delete(gt)}),Z.size===0){F(b);return}setTimeout(lt,10)}qt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let gn=null;function Nn(b){gn&&gn(b)}function Xr(){pi.stop()}function qr(){pi.start()}const pi=new Kc;pi.setAnimationLoop(Nn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(b){gn=b,J.setAnimationLoop(b),b===null?pi.stop():pi.start()},J.addEventListener("sessionstart",Xr),J.addEventListener("sessionend",qr),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(B),B=J.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,B,N),m=jt.get(b,R.length),m.init(B),R.push(m),wt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(wt),ht=this.localClippingEnabled,tt=rt.init(this.clippingPlanes,ht),g=xt.get(b,A.length),g.init(),A.push(g),J.enabled===!0&&J.isPresenting===!0){const lt=S.xr.getDepthSensingMesh();lt!==null&&Fa(lt,B,-1/0,S.sortObjects)}Fa(b,B,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(U,X),Xt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Xt&&Pt.addToRenderList(g,b),this.info.render.frame++,tt===!0&&rt.beginShadows();const Y=m.state.shadowsArray;vt.render(Y,b,B),tt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,F=g.transmissive;if(m.setupLights(),B.isArrayCamera){const lt=B.cameras;if(F.length>0)for(let gt=0,yt=lt.length;gt<yt;gt++){const bt=lt[gt];Zr(Z,F,b,bt)}Xt&&Pt.render(b);for(let gt=0,yt=lt.length;gt<yt;gt++){const bt=lt[gt];Yr(g,b,bt,bt.viewport)}}else F.length>0&&Zr(Z,F,b,B),Xt&&Pt.render(b),Yr(g,b,B);N!==null&&(T.updateMultisampleRenderTarget(N),T.updateRenderTargetMipmap(N)),b.isScene===!0&&b.onAfterRender(S,b,B),fe.resetDefaultState(),w=-1,M=null,R.pop(),R.length>0?(m=R[R.length-1],tt===!0&&rt.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function Fa(b,B,Y,Z){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||K.intersectsSprite(b)){Z&&Vt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(wt);const gt=et.update(b),yt=b.material;yt.visible&&g.push(b,gt,yt,Y,Vt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||K.intersectsObject(b))){const gt=et.update(b),yt=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Vt.copy(b.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Vt.copy(gt.boundingSphere.center)),Vt.applyMatrix4(b.matrixWorld).applyMatrix4(wt)),Array.isArray(yt)){const bt=gt.groups;for(let Ut=0,Bt=bt.length;Ut<Bt;Ut++){const St=bt[Ut],Kt=yt[St.materialIndex];Kt&&Kt.visible&&g.push(b,gt,Kt,Y,Vt.z,St)}}else yt.visible&&g.push(b,gt,yt,Y,Vt.z,null)}}const lt=b.children;for(let gt=0,yt=lt.length;gt<yt;gt++)Fa(lt[gt],B,Y,Z)}function Yr(b,B,Y,Z){const F=b.opaque,lt=b.transmissive,gt=b.transparent;m.setupLightsView(Y),tt===!0&&rt.setGlobalState(S.clippingPlanes,Y),Z&&Ct.viewport(P.copy(Z)),F.length>0&&Ys(F,B,Y),lt.length>0&&Ys(lt,B,Y),gt.length>0&&Ys(gt,B,Y),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Zr(b,B,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new fi(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?Vs:Zn,minFilter:Ai,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const lt=m.state.transmissionRenderTarget[Z.id],gt=Z.viewport||P;lt.setSize(gt.z,gt.w);const yt=S.getRenderTarget();S.setRenderTarget(lt),S.getClearColor(I),V=S.getClearAlpha(),V<1&&S.setClearColor(16777215,.5),S.clear(),Xt&&Pt.render(Y);const bt=S.toneMapping;S.toneMapping=li;const Ut=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),tt===!0&&rt.setGlobalState(S.clippingPlanes,Z),Ys(b,Y,Z),T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let St=0,Kt=B.length;St<Kt;St++){const de=B[St],pe=de.object,Ye=de.geometry,Qt=de.material,Tt=de.group;if(Qt.side===ge&&pe.layers.test(Z.layers)){const kn=Qt.side;Qt.side=$e,Qt.needsUpdate=!0,jr(pe,Y,Z,Ye,Qt,Tt),Qt.side=kn,Qt.needsUpdate=!0,Bt=!0}}Bt===!0&&(T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt))}S.setRenderTarget(yt),S.setClearColor(I,V),Ut!==void 0&&(Z.viewport=Ut),S.toneMapping=bt}function Ys(b,B,Y){const Z=B.isScene===!0?B.overrideMaterial:null;for(let F=0,lt=b.length;F<lt;F++){const gt=b[F],yt=gt.object,bt=gt.geometry,Ut=Z===null?gt.material:Z,Bt=gt.group;yt.layers.test(Y.layers)&&jr(yt,B,Y,bt,Ut,Bt)}}function jr(b,B,Y,Z,F,lt){b.onBeforeRender(S,B,Y,Z,F,lt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(S,B,Y,Z,b,lt),F.transparent===!0&&F.side===ge&&F.forceSinglePass===!1?(F.side=$e,F.needsUpdate=!0,S.renderBufferDirect(Y,B,Z,F,b,lt),F.side=hi,F.needsUpdate=!0,S.renderBufferDirect(Y,B,Z,F,b,lt),F.side=ge):S.renderBufferDirect(Y,B,Z,F,b,lt),b.onAfterRender(S,B,Y,Z,F,lt)}function Zs(b,B,Y){B.isScene!==!0&&(B=he);const Z=At.get(b),F=m.state.lights,lt=m.state.shadowsArray,gt=F.state.version,yt=Et.getParameters(b,F.state,lt,B,Y),bt=Et.getProgramCacheKey(yt);let Ut=Z.programs;Z.environment=b.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(b.isMeshStandardMaterial?W:v).get(b.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",zt),Ut=new Map,Z.programs=Ut);let Bt=Ut.get(bt);if(Bt!==void 0){if(Z.currentProgram===Bt&&Z.lightsStateVersion===gt)return Kr(b,yt),Bt}else yt.uniforms=Et.getUniforms(b),b.onBeforeCompile(yt,S),Bt=Et.acquireProgram(yt,bt),Ut.set(bt,Bt),Z.uniforms=yt.uniforms;const St=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(St.clippingPlanes=rt.uniform),Kr(b,yt),Z.needsLights=bh(b),Z.lightsStateVersion=gt,Z.needsLights&&(St.ambientLightColor.value=F.state.ambient,St.lightProbe.value=F.state.probe,St.directionalLights.value=F.state.directional,St.directionalLightShadows.value=F.state.directionalShadow,St.spotLights.value=F.state.spot,St.spotLightShadows.value=F.state.spotShadow,St.rectAreaLights.value=F.state.rectArea,St.ltc_1.value=F.state.rectAreaLTC1,St.ltc_2.value=F.state.rectAreaLTC2,St.pointLights.value=F.state.point,St.pointLightShadows.value=F.state.pointShadow,St.hemisphereLights.value=F.state.hemi,St.directionalShadowMap.value=F.state.directionalShadowMap,St.directionalShadowMatrix.value=F.state.directionalShadowMatrix,St.spotShadowMap.value=F.state.spotShadowMap,St.spotLightMatrix.value=F.state.spotLightMatrix,St.spotLightMap.value=F.state.spotLightMap,St.pointShadowMap.value=F.state.pointShadowMap,St.pointShadowMatrix.value=F.state.pointShadowMatrix),Z.currentProgram=Bt,Z.uniformsList=null,Bt}function $r(b){if(b.uniformsList===null){const B=b.currentProgram.getUniforms();b.uniformsList=Aa.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Kr(b,B){const Y=At.get(b);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Mh(b,B,Y,Z,F){B.isScene!==!0&&(B=he),T.resetTextureUnits();const lt=B.fog,gt=Z.isMeshStandardMaterial?B.environment:null,yt=N===null?S.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:us,bt=(Z.isMeshStandardMaterial?W:v).get(Z.envMap||gt),Ut=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Bt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),St=!!Y.morphAttributes.position,Kt=!!Y.morphAttributes.normal,de=!!Y.morphAttributes.color;let pe=li;Z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(pe=S.toneMapping);const Ye=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Qt=Ye!==void 0?Ye.length:0,Tt=At.get(Z),kn=m.state.lights;if(tt===!0&&(ht===!0||b!==M)){const on=b===M&&Z.id===w;rt.setState(Z,b,on)}let te=!1;Z.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==kn.state.version||Tt.outputColorSpace!==yt||F.isBatchedMesh&&Tt.batching===!1||!F.isBatchedMesh&&Tt.batching===!0||F.isBatchedMesh&&Tt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Tt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Tt.instancing===!1||!F.isInstancedMesh&&Tt.instancing===!0||F.isSkinnedMesh&&Tt.skinning===!1||!F.isSkinnedMesh&&Tt.skinning===!0||F.isInstancedMesh&&Tt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Tt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Tt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Tt.instancingMorph===!1&&F.morphTexture!==null||Tt.envMap!==bt||Z.fog===!0&&Tt.fog!==lt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==rt.numPlanes||Tt.numIntersection!==rt.numIntersection)||Tt.vertexAlphas!==Ut||Tt.vertexTangents!==Bt||Tt.morphTargets!==St||Tt.morphNormals!==Kt||Tt.morphColors!==de||Tt.toneMapping!==pe||Tt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Tt.__version=Z.version);let _n=Tt.currentProgram;te===!0&&(_n=Zs(Z,B,F));let Li=!1,Je=!1,vs=!1;const me=_n.getUniforms(),An=Tt.uniforms;if(Ct.useProgram(_n.program)&&(Li=!0,Je=!0,vs=!0),Z.id!==w&&(w=Z.id,Je=!0),Li||M!==b){Ct.buffers.depth.getReversed()?(ft.copy(b.projectionMatrix),uf(ft),pf(ft),me.setValue(z,"projectionMatrix",ft)):me.setValue(z,"projectionMatrix",b.projectionMatrix),me.setValue(z,"viewMatrix",b.matrixWorldInverse);const $n=me.map.cameraPosition;$n!==void 0&&$n.setValue(z,Rt.setFromMatrixPosition(b.matrixWorld)),Yt.logarithmicDepthBuffer&&me.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&me.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Je=!0,vs=!0)}if(F.isSkinnedMesh){me.setOptional(z,F,"bindMatrix"),me.setOptional(z,F,"bindMatrixInverse");const on=F.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),me.setValue(z,"boneTexture",on.boneTexture,T))}F.isBatchedMesh&&(me.setOptional(z,F,"batchingTexture"),me.setValue(z,"batchingTexture",F._matricesTexture,T),me.setOptional(z,F,"batchingIdTexture"),me.setValue(z,"batchingIdTexture",F._indirectTexture,T),me.setOptional(z,F,"batchingColorTexture"),F._colorsTexture!==null&&me.setValue(z,"batchingColorTexture",F._colorsTexture,T));const Ms=Y.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&Dt.update(F,Y,_n),(Je||Tt.receiveShadow!==F.receiveShadow)&&(Tt.receiveShadow=F.receiveShadow,me.setValue(z,"receiveShadow",F.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(An.envMap.value=bt,An.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(An.envMapIntensity.value=B.environmentIntensity),Je&&(me.setValue(z,"toneMappingExposure",S.toneMappingExposure),Tt.needsLights&&yh(An,vs),lt&&Z.fog===!0&&pt.refreshFogUniforms(An,lt),pt.refreshMaterialUniforms(An,Z,E,j,m.state.transmissionRenderTarget[b.id]),Aa.upload(z,$r(Tt),An,T)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Aa.upload(z,$r(Tt),An,T),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&me.setValue(z,"center",F.center),me.setValue(z,"modelViewMatrix",F.modelViewMatrix),me.setValue(z,"normalMatrix",F.normalMatrix),me.setValue(z,"modelMatrix",F.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const on=Z.uniformsGroups;for(let $n=0,Kn=on.length;$n<Kn;$n++){const Jr=on[$n];k.update(Jr,_n),k.bind(Jr,_n)}}return _n}function yh(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function bh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(b,B,Y){At.get(b.texture).__webglTexture=B,At.get(b.depthTexture).__webglTexture=Y;const Z=At.get(b);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,B){const Y=At.get(b);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,Y=0){N=b,L=B,D=Y;let Z=!0,F=null,lt=!1,gt=!1;if(b){const bt=At.get(b);if(bt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(z.FRAMEBUFFER,null),Z=!1;else if(bt.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(bt.__hasExternalTextures)T.rebindTextures(b,At.get(b.texture).__webglTexture,At.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const St=b.depthTexture;if(bt.__boundDepthTexture!==St){if(St!==null&&At.has(St)&&(b.width!==St.image.width||b.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(gt=!0);const Bt=At.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?F=Bt[B][Y]:F=Bt[B],lt=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?F=At.get(b).__webglMultisampledFramebuffer:Array.isArray(Bt)?F=Bt[Y]:F=Bt,P.copy(b.viewport),q.copy(b.scissor),C=b.scissorTest}else P.copy(Q).multiplyScalar(E).floor(),q.copy(ot).multiplyScalar(E).floor(),C=Lt;if(Ct.bindFramebuffer(z.FRAMEBUFFER,F)&&Z&&Ct.drawBuffers(b,F),Ct.viewport(P),Ct.scissor(q),Ct.setScissorTest(C),lt){const bt=At.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,bt.__webglTexture,Y)}else if(gt){const bt=At.get(b.texture),Ut=B||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.__webglTexture,Y||0,Ut)}w=-1},this.readRenderTargetPixels=function(b,B,Y,Z,F,lt,gt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){Ct.bindFramebuffer(z.FRAMEBUFFER,yt);try{const bt=b.texture,Ut=bt.format,Bt=bt.type;if(!Yt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-Z&&Y>=0&&Y<=b.height-F&&z.readPixels(B,Y,Z,F,Ht.convert(Ut),Ht.convert(Bt),lt)}finally{const bt=N!==null?At.get(N).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(b,B,Y,Z,F,lt,gt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){const bt=b.texture,Ut=bt.format,Bt=bt.type;if(!Yt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=b.width-Z&&Y>=0&&Y<=b.height-F){Ct.bindFramebuffer(z.FRAMEBUFFER,yt);const St=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.bufferData(z.PIXEL_PACK_BUFFER,lt.byteLength,z.STREAM_READ),z.readPixels(B,Y,Z,F,Ht.convert(Ut),Ht.convert(Bt),0);const Kt=N!==null?At.get(N).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,Kt);const de=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await df(z,de,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,lt),z.deleteBuffer(St),z.deleteSync(de),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,B=null,Y=0){b.isTexture!==!0&&(Ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1]);const Z=Math.pow(2,-Y),F=Math.floor(b.image.width*Z),lt=Math.floor(b.image.height*Z),gt=B!==null?B.x:0,yt=B!==null?B.y:0;T.setTexture2D(b,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,gt,yt,F,lt),Ct.unbindTexture()},this.copyTextureToTexture=function(b,B,Y=null,Z=null,F=0){b.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,b=arguments[1],B=arguments[2],F=arguments[3]||0,Y=null);let lt,gt,yt,bt,Ut,Bt,St,Kt,de;const pe=b.isCompressedTexture?b.mipmaps[F]:b.image;Y!==null?(lt=Y.max.x-Y.min.x,gt=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,bt=Y.min.x,Ut=Y.min.y,Bt=Y.isBox3?Y.min.z:0):(lt=pe.width,gt=pe.height,yt=pe.depth||1,bt=0,Ut=0,Bt=0),Z!==null?(St=Z.x,Kt=Z.y,de=Z.z):(St=0,Kt=0,de=0);const Ye=Ht.convert(B.format),Qt=Ht.convert(B.type);let Tt;B.isData3DTexture?(T.setTexture3D(B,0),Tt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(T.setTexture2DArray(B,0),Tt=z.TEXTURE_2D_ARRAY):(T.setTexture2D(B,0),Tt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const kn=z.getParameter(z.UNPACK_ROW_LENGTH),te=z.getParameter(z.UNPACK_IMAGE_HEIGHT),_n=z.getParameter(z.UNPACK_SKIP_PIXELS),Li=z.getParameter(z.UNPACK_SKIP_ROWS),Je=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,pe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,bt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ut),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Bt);const vs=b.isDataArrayTexture||b.isData3DTexture,me=B.isDataArrayTexture||B.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const An=At.get(b),Ms=At.get(B),on=At.get(An.__renderTarget),$n=At.get(Ms.__renderTarget);Ct.bindFramebuffer(z.READ_FRAMEBUFFER,on.__webglFramebuffer),Ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Kn=0;Kn<yt;Kn++)vs&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(b).__webglTexture,F,Bt+Kn),b.isDepthTexture?(me&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(B).__webglTexture,F,de+Kn),z.blitFramebuffer(bt,Ut,lt,gt,St,Kt,lt,gt,z.DEPTH_BUFFER_BIT,z.NEAREST)):me?z.copyTexSubImage3D(Tt,F,St,Kt,de+Kn,bt,Ut,lt,gt):z.copyTexSubImage2D(Tt,F,St,Kt,de+Kn,bt,Ut,lt,gt);Ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else me?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Tt,F,St,Kt,de,lt,gt,yt,Ye,Qt,pe.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Tt,F,St,Kt,de,lt,gt,yt,Ye,pe.data):z.texSubImage3D(Tt,F,St,Kt,de,lt,gt,yt,Ye,Qt,pe):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,F,St,Kt,lt,gt,Ye,Qt,pe.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,F,St,Kt,pe.width,pe.height,Ye,pe.data):z.texSubImage2D(z.TEXTURE_2D,F,St,Kt,lt,gt,Ye,Qt,pe);z.pixelStorei(z.UNPACK_ROW_LENGTH,kn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,te),z.pixelStorei(z.UNPACK_SKIP_PIXELS,_n),z.pixelStorei(z.UNPACK_SKIP_ROWS,Li),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Je),F===0&&B.generateMipmaps&&z.generateMipmap(Tt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(b,B,Y=null,Z=null,F=0){return b.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,b=arguments[2],B=arguments[3],F=arguments[4]||0),Ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,B,Y,Z,F)},this.initRenderTarget=function(b){At.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),Ct.unbindTexture()},this.resetState=function(){L=0,D=0,N=null,Ct.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}class Pr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new Pr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Lr extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fr,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new y;class Pa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),a=re(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Pa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xs extends gs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let qi;const Es=new y,Yi=new y,Zi=new y,ji=new Nt,Ts=new Nt,sh=new ae,ga=new y,As=new y,_a=new y,jl=new Nt,_o=new Nt,$l=new Nt;class Na extends Te{constructor(t=new Xs){if(super(),this.isSprite=!0,this.type="Sprite",qi===void 0){qi=new pn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wm(e,5);qi.setIndex([0,1,2,0,2,3]),qi.setAttribute("position",new Pa(n,3,0,!1)),qi.setAttribute("uv",new Pa(n,2,3,!1))}this.geometry=qi,this.material=t,this.center=new Nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),sh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-Zi.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;xa(ga.set(-.5,-.5,0),Zi,r,Yi,s,a),xa(As.set(.5,-.5,0),Zi,r,Yi,s,a),xa(_a.set(.5,.5,0),Zi,r,Yi,s,a),jl.set(0,0),_o.set(1,0),$l.set(1,1);let o=t.ray.intersectTriangle(ga,As,_a,!1,Es);if(o===null&&(xa(As.set(-.5,.5,0),Zi,r,Yi,s,a),_o.set(0,1),o=t.ray.intersectTriangle(ga,_a,As,!1,Es),o===null))return;const l=t.ray.origin.distanceTo(Es);l<t.near||l>t.far||e.push({distance:l,point:Es.clone(),uv:hn.getInterpolation(Es,ga,As,_a,jl,_o,$l,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function xa(i,t,e,n,s,a){ji.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ts.x=a*ji.x-s*ji.y,Ts.y=s*ji.x+a*ji.y):Ts.copy(ji),i.copy(t),i.x+=Ts.x,i.y+=Ts.y,i.applyMatrix4(sh)}class Em extends He{constructor(t=null,e=1,n=1,s,a,r,o,l,c=Ee,h=Ee,f,d){super(null,r,o,l,c,h,s,a,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kl extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $i=new ae,Jl=new ae,va=[],Ql=new Pi,Tm=new ae,Rs=new Ot,Cs=new Ws;class Dr extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Ql.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(Ql)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Cs.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,$i),Jl.multiplyMatrices(n,$i),Rs.matrixWorld=Jl,Rs.raycast(t,va);for(let r=0,o=va.length;r<o;r++){const l=va[r];l.instanceId=a,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Kl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Em(new Float32Array(s*this.count),s,this.count,Sr,In));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class qs extends He{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ir extends pn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new y,h=new Nt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ur extends pn{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],f=[],d=[],p=[];let _=0;const x=[],g=n/2;let m=0;A(),r===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(p,2));function A(){const S=new y,O=new y;let L=0;const D=(e-t)/n;for(let N=0;N<=a;N++){const w=[],M=N/a,P=M*(e-t)+t;for(let q=0;q<=s;q++){const C=q/s,I=C*l+o,V=Math.sin(I),G=Math.cos(I);O.x=P*V,O.y=-M*n+g,O.z=P*G,f.push(O.x,O.y,O.z),S.set(V,D,G).normalize(),d.push(S.x,S.y,S.z),p.push(C,1-M),w.push(_++)}x.push(w)}for(let N=0;N<s;N++)for(let w=0;w<a;w++){const M=x[w][N],P=x[w+1][N],q=x[w+1][N+1],C=x[w][N+1];(t>0||w!==0)&&(h.push(M,P,C),L+=3),(e>0||w!==a-1)&&(h.push(P,q,C),L+=3)}c.addGroup(m,L,0),m+=L}function R(S){const O=_,L=new Nt,D=new y;let N=0;const w=S===!0?t:e,M=S===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,g*M,0),d.push(0,M,0),p.push(.5,.5),_++;const P=_;for(let q=0;q<=s;q++){const I=q/s*l+o,V=Math.cos(I),G=Math.sin(I);D.x=w*G,D.y=g*M,D.z=w*V,f.push(D.x,D.y,D.z),d.push(0,M,0),L.x=V*.5+.5,L.y=G*.5*M+.5,p.push(L.x,L.y),_++}for(let q=0;q<s;q++){const C=O+q,I=P+q;S===!0?h.push(I,I+1,C):h.push(I+1,I,C),N+=3}c.addGroup(m,N,S===!0?1:2),m+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ur(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Nr extends Ur{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Nr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sn extends pn{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let f=t;const d=(e-t)/s,p=new y,_=new Nt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const m=a+g/n*r;p.x=f*Math.cos(m),p.y=f*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}f+=d}for(let x=0;x<s;x++){const g=x*(n+1);for(let m=0;m<n;m++){const A=m+g,R=A,S=A+n+1,O=A+n+2,L=A+1;o.push(R,S,L),o.push(S,O,L)}}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Os extends pn{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],f=new y,d=new y,p=[],_=[],x=[],g=[];for(let m=0;m<=n;m++){const A=[],R=m/n;let S=0;m===0&&r===0?S=.5/e:m===n&&l===Math.PI&&(S=-.5/e);for(let O=0;O<=e;O++){const L=O/e;f.x=-t*Math.cos(s+L*a)*Math.sin(r+R*o),f.y=t*Math.cos(r+R*o),f.z=t*Math.sin(s+L*a)*Math.sin(r+R*o),_.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(L+S,1-R),A.push(c++)}h.push(A)}for(let m=0;m<n;m++)for(let A=0;A<e;A++){const R=h[m][A+1],S=h[m][A],O=h[m+1][A],L=h[m+1][A+1];(m!==0||r>0)&&p.push(R,S,L),(m!==n-1||l<Math.PI)&&p.push(S,O,L)}this.setIndex(p),this.setAttribute("position",new Ae(_,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xs extends gs{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=vr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kr extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ka extends kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xo=new ae,tc=new y,ec=new y;class ah{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(tc),ec.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ec),e.updateMatrixWorld(),xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const nc=new ae,Ps=new y,vo=new y;class Am extends ah{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new y(1,0,0),new y(-1,0,0),new y(0,0,1),new y(0,0,-1),new y(0,1,0),new y(0,-1,0)],this._cubeUps=[new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,0,1),new y(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ps),vo.copy(n.position),vo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vo),n.updateMatrixWorld(),s.makeTranslation(-Ps.x,-Ps.y,-Ps.z),nc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc)}}class ic extends kr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Am}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Rm extends ah{constructor(){super(new Jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class za extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Rm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const sc=new ae;class oh{constructor(t,e,n=0,s=1/0){this.ray=new Wc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sc),this}intersectObject(t,e=!0,n=[]){return pr(t,this,n,e),n.sort(ac),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)pr(t[s],this,n,e);return n.sort(ac),n}}function ac(i,t){return i.distance-t.distance}function pr(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)pr(a[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xr);const Mo={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};class Cm{constructor(t){this.canvas=t,this.keys=new Set,this.pressed={attack:!1,dodge:!1,super:!1},this.held={attack:!1},this.touchHeld={attack:!1},this.touchMove={x:0,y:0},this.mouseNdc=new Nt,this.mouseAim=!1,this.mouseDown=!1,this.enabled=!0,this.onKey=null,window.addEventListener("keydown",e=>{if(e.repeat){(Mo[e.code]||e.code==="Space")&&e.preventDefault();return}this.keys.add(e.code),e.code==="KeyJ"&&(this.pressed.attack=!0,this.mouseAim=!1),(e.code==="Space"||e.code==="KeyK")&&(this.pressed.dodge=!0,e.preventDefault()),(e.code==="KeyE"||e.code==="KeyL")&&(this.pressed.super=!0),Mo[e.code]&&e.preventDefault(),this.onKey&&this.onKey(e.code)}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseDown=!1}),t.addEventListener("mousemove",e=>this._setMouse(e)),t.addEventListener("mousedown",e=>{e.button===0&&(this._setMouse(e),this.mouseDown=!0,this.pressed.attack=!0,this.mouseAim=!0)}),window.addEventListener("mouseup",()=>this.mouseDown=!1),t.addEventListener("contextmenu",e=>e.preventDefault())}_setMouse(t){const e=this.canvas.getBoundingClientRect();this.mouseNdc.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1)}press(t){this.pressed[t]=!0,t==="attack"&&(this.mouseAim=!1)}consume(t){const e=this.pressed[t];return this.pressed[t]=!1,e}attackHeld(){return this.mouseDown||this.keys.has("KeyJ")||this.touchHeld.attack}getMove(){let t=0,e=0;for(const s of this.keys){const a=Mo[s];a&&(t+=a[0],e+=a[1])}t+=this.touchMove.x,e+=this.touchMove.y;const n=Math.hypot(t,e);return n>1&&(t/=n,e/=n),{x:t,y:e}}clear(){this.pressed.attack=this.pressed.dodge=this.pressed.super=!1}}const Pm={star:{rows:["....#....","...###...","...###...","#########",".#######.","..#####..","..##.##..",".##...##.",".#.....#."],color:"#ffd93b",edge:"#e09a10"},heart:{rows:[".##.##.","#######","#######",".#####.","..###..","...#..."],color:"#ff3b5c",edge:"#b0163a"},sparkle:{rows:["...#...","...#...","..###..","#######","..###..","...#...","...#..."],color:"#ffffff",edge:"#fff2a8"}};function Lm(i){const t=Pm[i],e=t.rows.length,n=t.rows[0].length,s=8,a=1,r=document.createElement("canvas");r.width=(n+a*2)*s,r.height=(e+a*2)*s;const o=r.getContext("2d"),l=(h,f)=>t.rows[f]&&t.rows[f][h]==="#";o.fillStyle=t.edge;for(let h=0;h<e;h++)for(let f=0;f<n;f++)if(l(f,h))for(const[d,p]of[[1,0],[-1,0],[0,1],[0,-1]])l(f+d,h+p)||o.fillRect((f+d+a)*s,(h+p+a)*s,s,s);o.fillStyle=t.color;for(let h=0;h<e;h++)for(let f=0;f<n;f++)l(f,h)&&o.fillRect((f+a)*s,(h+a)*s,s,s);o.fillStyle="rgba(255,255,255,0.7)";for(let h=0;h<e;h++)for(let f=0;f<n;f++)l(f,h)&&!l(f-1,h)&&!l(f,h-1)&&o.fillRect((f+a)*s,(h+a)*s,s,s);const c=new qs(r);return c.magFilter=Ee,c.minFilter=Ee,c.colorSpace=Ne,c}function Dm(){const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d");t.fillStyle="#ffffff";const e=[[3,0,2],[1,1,6],[0,2,8],[0,3,8],[0,4,8],[0,5,8],[1,6,6],[3,7,2]];for(const[s,a,r]of e)t.fillRect(s*4,a*4,r*4,4);const n=new qs(i);return n.magFilter=Ee,n.minFilter=Ee,n}const yo={};function zr(i){return yo[i]||(yo[i]=i==="puff"?Dm():Lm(i)),yo[i]}const Ls=new Map;function rh(i,t="#ffffff",e="#2a1838"){const n=i+"|"+t+"|"+e;if(Ls.has(n))return Ls.get(n);const s=document.createElement("canvas"),a=s.getContext("2d"),r='700 72px Oswald, "Arial Black", Impact, sans-serif';a.font=r;const o=Math.ceil(a.measureText(i).width)+28;s.width=o,s.height=100,a.font=r,a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.lineWidth=12,a.strokeStyle=e,a.strokeText(i,o/2,52),a.fillStyle=t,a.fillText(i,o/2,52);const l=new qs(s);return l.colorSpace=Ne,l.userData.aspect=o/100,Ls.size>300&&Ls.clear(),Ls.set(n,l),l}const cs=["#ff4f7b","#ffd93b","#4fd8ff","#7cff6b","#b46bff","#ff9a3b","#ffffff"],yn=new Te,oc=new Map;class Im{constructor(t){this.scene=t,this.maxP=700;const e=new ke(1,1,1),n=new se({color:16777215});this.pmesh=new Dr(e,n,this.maxP),this.pmesh.instanceMatrix.setUsage(cf),this.pmesh.frustumCulled=!1;const s=new kt;this.parts=[];for(let a=0;a<this.maxP;a++)this.pmesh.setColorAt(a,s.set(16777215)),yn.scale.setScalar(0),yn.updateMatrix(),this.pmesh.setMatrixAt(a,yn.matrix),this.parts.push({active:!1,p:new y,v:new y,r:new un,rv:new y});t.add(this.pmesh),this.pNext=0,this.sprites=[],this.meshFx=[],this.shakeAmt=0,this.shakeOffset=new y}particle(t,e,{color:n="#ffffff",size:s=.15,life:a=.8,grav:r=-14,drag:o=.985,spin:l=8,flat:c=!1,floor:h=!0}){const f=this.pNext;this.pNext=(this.pNext+1)%this.maxP;const d=this.parts[f];d.active=!0,d.p.copy(t),d.v.copy(e),d.life=d.max=a,d.size=s,d.grav=r,d.drag=o,d.flat=c,d.floor=h,d.r.set(Math.random()*6,Math.random()*6,Math.random()*6),d.rv.set((Math.random()-.5)*l,(Math.random()-.5)*l,(Math.random()-.5)*l),this.pmesh.setColorAt(f,new kt(n)),this.pmesh.instanceColor.needsUpdate=!0}burst(t,{count:e=12,colors:n=["#ffffff"],speed:s=5,up:a=4,size:r=.15,life:o=.8,grav:l=-14,flat:c=!1,spread:h=1}={}){for(let f=0;f<e;f++){const d=Math.random()*Math.PI*2,p=s*(.4+Math.random()*.6),_=new y(Math.cos(d)*p*h,a*(.5+Math.random()),Math.sin(d)*p*h);this.particle(t,_,{color:n[Math.floor(Math.random()*n.length)],size:r*(.6+Math.random()*.8),life:o*(.6+Math.random()*.6),grav:l,flat:c})}}confetti(t,e=40){for(let n=0;n<e;n++){const s=Math.random()*Math.PI*2,a=2+Math.random()*5;this.particle(t,new y(Math.cos(s)*a,5+Math.random()*6,Math.sin(s)*a),{color:cs[Math.floor(Math.random()*cs.length)],size:.18,life:1.4+Math.random()*.8,grav:-9,drag:.955,spin:14,flat:!0})}}pop(t,e=["#7cff6b"]){const n=t.clone();n.y+=.9,this.confetti(n,34),this.burst(n,{count:14,colors:e,speed:6,up:6,size:.22,life:.9});for(let s=0;s<5;s++){const a=s/5*Math.PI*2;this.sprite(n,"star",{vel:new y(Math.cos(a)*3,4+Math.random()*2,Math.sin(a)*3),life:.9,scale:.55,grav:-9,spin:6})}this.sprite(n,"puff",{life:.45,scale:1.2,grow:2.4,color:"#ffffff"})}sparkleRing(t,e=1.5,n=10,s="sparkle"){for(let a=0;a<n;a++){const r=a/n*Math.PI*2,o=t.clone().add(new y(Math.cos(r)*e,.5+Math.random(),Math.sin(r)*e));this.sprite(o,s,{vel:new y(0,1.5+Math.random()*2,0),life:.8,scale:.4+Math.random()*.3,grav:0})}}sprite(t,e,{vel:n=new y,life:s=1,scale:a=.5,grav:r=0,spin:o=0,grow:l=0,color:c="#ffffff",depthTest:h=!0,map:f=null,aspect:d=1,fadeIn:p=0}={}){const _=new Xs({map:f||zr(e),color:c,transparent:!0,depthTest:h,depthWrite:!1}),x=new Na(_);return x.position.copy(t),x.scale.set(a*d,a,1),x.renderOrder=h?5:20,this.scene.add(x),this.sprites.push({s:x,v:n.clone(),life:s,max:s,scale:a,grav:r,spin:o,grow:l,aspect:d,fadeIn:p}),x}text(t,e,{color:n="#ffffff",size:s=.6,life:a=.9,vel:r=new y(0,2.4,0),stroke:o="#2a1838"}={}){const l=rh(e,n,o);return this.sprite(t,null,{map:l,vel:r,life:a,scale:s,aspect:l.userData.aspect,depthTest:!1,grav:-1.5})}damage(t,e,{crit:n=!1,color:s}={}){const a=t.clone();a.x+=(Math.random()-.5)*.6,a.y+=1.9+Math.random()*.3;const r=["#ffe14d","#ff8af0","#6be4ff","#9dff6b","#ffa64d"],o=s||(n?"#ffd700":r[Math.floor(Math.random()*r.length)]);this.text(a,(n?"★":"")+"-"+Math.round(e),{color:o,size:n?.95:.65,life:.85,vel:new y((Math.random()-.5)*1.5,3.2,0)})}bonk(t,e=null){const n=t.clone();n.y+=1.1;for(let s=0;s<3;s++){const a=Math.random()*Math.PI*2;this.sprite(n,"star",{vel:new y(Math.cos(a)*2.5,2+Math.random()*2,Math.sin(a)*2.5),life:.45,scale:.4,spin:10})}this.sprite(n,"sparkle",{life:.18,scale:1.1,grow:3}),this.burst(n,{count:5,colors:["#ffffff","#ffe14d"],speed:4,up:2,size:.1,life:.35}),e&&this.text(n.clone().add(new y(0,.7,0)),e,{color:"#ffffff",stroke:"#d65a1e",size:.55,life:.55})}puff(t,e=6,n="#ffffff"){for(let s=0;s<e;s++){const a=Math.random()*Math.PI*2,r=t.clone().add(new y(Math.cos(a)*.3,.2+Math.random()*.4,Math.sin(a)*.3));this.sprite(r,"puff",{vel:new y(Math.cos(a)*1.5,.8,Math.sin(a)*1.5),life:.5+Math.random()*.3,scale:.45,grow:1.2,color:n})}}arc(t,e,n,s,a="#ffffff",r=.18,o=.9){const l=n.toFixed(2)+"|"+s.toFixed(2);let c=oc.get(l);c||(c=new sn(n*.45,n,28,1,-Math.PI/2-s/2,s),oc.set(l,c));const h=new se({color:a,transparent:!0,opacity:.8,side:ge,depthWrite:!1,blending:Eo}),f=new It,d=new Ot(c,h);d.rotation.x=-Math.PI/2,f.add(d),f.position.set(t.x,o,t.z),f.rotation.y=e,this.scene.add(f),this.meshFx.push({obj:f,mat:h,life:r,max:r,kind:"arc",dispose:null})}ring(t,e,n="#ffffff",s=.5,a=.2){const r=new sn(.85,1,40),o=new se({color:n,transparent:!0,opacity:.9,side:ge,depthWrite:!1}),l=new Ot(r,o);l.rotation.x=-Math.PI/2,l.position.set(t.x,.08,t.z),l.scale.setScalar(e*a),this.scene.add(l),this.meshFx.push({obj:l,mat:o,life:s,max:s,kind:"ring",radius:e,startScale:a,dispose:r})}shake(t){this.shakeAmt=Math.min(1.2,Math.max(this.shakeAmt,t))}update(t){for(let n=0;n<this.maxP;n++){const s=this.parts[n];if(!s.active)continue;if(s.life-=t,s.life<=0){s.active=!1,yn.scale.setScalar(0),yn.updateMatrix(),this.pmesh.setMatrixAt(n,yn.matrix);continue}s.v.y+=s.grav*t,s.v.multiplyScalar(Math.pow(s.drag,t*60)),s.p.addScaledVector(s.v,t),s.floor&&s.p.y<.05&&(s.p.y=.05,s.v.y*=-.35,s.v.x*=.7,s.v.z*=.7),s.r.x+=s.rv.x*t,s.r.y+=s.rv.y*t,s.r.z+=s.rv.z*t;const a=Math.min(1,s.life/(s.max*.4));yn.position.copy(s.p),yn.rotation.copy(s.r);const r=s.size*a;yn.scale.set(r,s.flat?r*.25:r,r),yn.updateMatrix(),this.pmesh.setMatrixAt(n,yn.matrix)}this.pmesh.instanceMatrix.needsUpdate=!0;for(let n=this.sprites.length-1;n>=0;n--){const s=this.sprites[n];if(s.life-=t,s.life<=0){this.scene.remove(s.s),s.s.material.dispose(),this.sprites.splice(n,1);continue}s.v.y+=s.grav*t,s.s.position.addScaledVector(s.v,t);const a=s.life/s.max;s.s.material.opacity=Math.min(1,a*2.5),s.spin&&(s.s.material.rotation+=s.spin*t);const r=s.max-s.life,o=Math.min(1,r/.08),l=s.scale*(1+s.grow*(1-a))*(.5+.5*o);s.s.scale.set(l*s.aspect,l,1)}for(let n=this.meshFx.length-1;n>=0;n--){const s=this.meshFx[n];s.life-=t;const a=Math.max(0,s.life/s.max);if(s.kind==="ring"){const r=s.radius*(s.startScale+(1-s.startScale)*(1-a*a));s.obj.scale.setScalar(r),s.mat.opacity=a}else s.mat.opacity=a*.85,s.obj.scale.setScalar(1+(1-a)*.15);s.life<=0&&(this.scene.remove(s.obj),s.mat.dispose(),s.dispose&&s.dispose.dispose(),this.meshFx.splice(n,1))}this.shakeAmt=Math.max(0,this.shakeAmt-t*2.2);const e=this.shakeAmt*this.shakeAmt*.6;this.shakeOffset.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)}}class Um{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.musicOn=!1,this.lastPlay={}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.5,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.16,this.musicGain.connect(this.master);const e=this.ctx.sampleRate;this.noiseBuf=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const n=this.noiseBuf.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.5)}tone(t,e,{type:n="square",vol:s=.2,slide:a=null,delay:r=0,out:o=null}={}){if(!this.ctx)return;const l=this.ctx.currentTime+r,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=n,c.frequency.setValueAtTime(t,l),a&&c.frequency.exponentialRampToValueAtTime(a,l+e),h.gain.setValueAtTime(s,l),h.gain.exponentialRampToValueAtTime(.001,l+e),c.connect(h),h.connect(o||this.master),c.start(l),c.stop(l+e+.02)}noise(t,{vol:e=.2,freq:n=1200,q:s=1,delay:a=0,type:r="bandpass"}={}){if(!this.ctx)return;const o=this.ctx.currentTime+a,l=this.ctx.createBufferSource();l.buffer=this.noiseBuf;const c=this.ctx.createBiquadFilter();c.type=r,c.frequency.value=n,c.Q.value=s;const h=this.ctx.createGain();h.gain.setValueAtTime(e,o),h.gain.exponentialRampToValueAtTime(.001,o+t),l.connect(c),c.connect(h),h.connect(this.master),l.start(o,Math.random()*.5),l.stop(o+t+.02)}play(t){if(!this.ctx||this.muted)return;const e=performance.now(),n={tink:40,bonk:45,pop:50,swing:60}[t]??0;if(!(n&&e-(this.lastPlay[t]||0)<n))switch(this.lastPlay[t]=e,t){case"swing":this.noise(.12,{vol:.12,freq:2200,q:.8});break;case"bonk":this.tone(520,.1,{type:"square",vol:.12,slide:180}),this.noise(.06,{vol:.1,freq:900});break;case"pop":this.tone(300,.18,{type:"triangle",vol:.22,slide:1200}),this.noise(.15,{vol:.12,freq:3e3,q:.5}),this.tone(1200,.08,{type:"sine",vol:.1,delay:.08});break;case"chime":this.tone(880,.12,{type:"sine",vol:.18}),this.tone(1320,.18,{type:"sine",vol:.15,delay:.07});break;case"tink":this.tone(1600+Math.random()*600,.07,{type:"sine",vol:.06});break;case"coin":this.tone(1175,.07,{type:"square",vol:.09}),this.tone(1568,.14,{type:"square",vol:.1,delay:.055});break;case"buy":[523,659,784,1047].forEach((s,a)=>this.tone(s,.15,{type:"triangle",vol:.14,delay:a*.055}));break;case"whoosh":this.noise(.25,{vol:.18,freq:700,q:.6});break;case"hurt":this.tone(440,.18,{type:"triangle",vol:.2,slide:220});break;case"shoot":this.tone(900,.1,{type:"triangle",vol:.12,slide:400});break;case"magic":this.tone(600,.15,{type:"sine",vol:.12,slide:1400});break;case"slam":this.tone(120,.45,{type:"sine",vol:.45,slide:40}),this.noise(.4,{vol:.3,freq:300,q:.5,type:"lowpass"});break;case"warn":this.tone(660,.12,{type:"square",vol:.08}),this.tone(660,.12,{type:"square",vol:.08,delay:.2});break;case"super":[523,659,784,1047,1319].forEach((s,a)=>this.tone(s,.25,{type:"square",vol:.1,delay:a*.06})),this.noise(.6,{vol:.15,freq:4e3,q:.4});break;case"yawn":this.tone(500,.5,{type:"sine",vol:.12,slide:250});break;case"bark":this.tone(700,.08,{type:"square",vol:.1,slide:400});break;case"spawn":this.tone(200,.2,{type:"triangle",vol:.12,slide:500});break;case"wave":[392,523,659].forEach((s,a)=>this.tone(s,.2,{type:"square",vol:.1,delay:a*.1}));break;case"victory":[523,659,784,1047,784,1047,1319].forEach((s,a)=>this.tone(s,a===6?.6:.18,{type:"square",vol:.12,delay:a*.13}));break;case"click":this.tone(800,.05,{type:"square",vol:.08});break}}startMusic(){if(!this.ctx||this.musicOn)return;this.musicOn=!0;const e=60/128/2,n=[[261.6,329.6,392],[196,246.9,293.7],[220,261.6,329.6],[174.6,220,261.6]],s=[784,659,784,880,784,659,587,523,587,659,587,494,523,587,659,523];let a=0,r=this.ctx.currentTime+.1;const o=()=>{if(this.musicOn){for(;r<this.ctx.currentTime+.3;){const l=Math.floor(a/8)%4,c=n[l],h=a%8,f=r-this.ctx.currentTime;if(h%4===0&&this.tone(c[0]/2,e*1.8,{type:"triangle",vol:.35,delay:f,out:this.musicGain}),this.tone(c[h%3]*2,e*.9,{type:"triangle",vol:.12,delay:f,out:this.musicGain}),h%2===0){const d=s[Math.floor(a/2)%s.length];(a>>4)%2===1&&this.tone(d,e*1.6,{type:"square",vol:.05,delay:f,out:this.musicGain})}a++,r+=e}this.musicTimer=setTimeout(o,80)}};o()}stopMusic(){this.musicOn=!1,clearTimeout(this.musicTimer)}}const st=new Um,rc="voxel_dungeon_save_v1",Nm=()=>({coins:0,unlocked:{gadget:[0],knight:[0],ranger:[0],ninja:[0],mage:[0],paladin:[0]},equipped:{gadget:0,knight:0,ranger:0,ninja:0,mage:0,paladin:0},unlockedArmors:["explorer"],equippedArmor:"explorer",unlockedShopWeapons:[],equippedShopWeapon:null,petTreat:!1});class km{constructor(){this.state=this._load(),this.listeners=new Set}_load(){const t=Nm();try{const e=localStorage.getItem(rc);if(!e)return t;const n=JSON.parse(e);if(typeof n.coins=="number"&&Number.isFinite(n.coins)&&(t.coins=Math.max(0,Math.floor(n.coins))),n.unlocked&&typeof n.unlocked=="object"){for(const s of Object.keys(t.unlocked))if(Array.isArray(n.unlocked[s])){const a=new Set([0,...n.unlocked[s].filter(r=>r===0||r===1||r===2)]);t.unlocked[s]=Array.from(a).sort()}}if(n.equipped&&typeof n.equipped=="object")for(const s of Object.keys(t.equipped)){const a=n.equipped[s];t.unlocked[s].includes(a)&&(t.equipped[s]=a)}if(Array.isArray(n.unlockedArmors)){const s=new Set(["explorer",...n.unlockedArmors.filter(a=>typeof a=="string")]);t.unlockedArmors=Array.from(s)}(n.equippedArmor===null||typeof n.equippedArmor=="string"&&t.unlockedArmors.includes(n.equippedArmor))&&(t.equippedArmor=n.equippedArmor),Array.isArray(n.unlockedShopWeapons)&&(t.unlockedShopWeapons=Array.from(new Set(n.unlockedShopWeapons.filter(s=>typeof s=="string")))),(n.equippedShopWeapon===null||typeof n.equippedShopWeapon=="string"&&t.unlockedShopWeapons.includes(n.equippedShopWeapon))&&(t.equippedShopWeapon=n.equippedShopWeapon),typeof n.petTreat=="boolean"&&(t.petTreat=n.petTreat)}catch{}return t}_save(){try{localStorage.setItem(rc,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t(this.state)}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}getCoins(){return this.state.coins}addCoins(t){const e=Math.max(0,Math.round(t));e&&(this.state.coins+=e,this._save())}spendCoins(t){return this.state.coins<t?!1:(this.state.coins-=t,this._save(),!0)}hasWeapon(t,e){return(this.state.unlocked[t]||[0]).includes(e)}getWeaponTier(t){return this.state.equipped[t]??0}buyWeapon(t,e,n){return this.hasWeapon(t,e)?(this.equipWeapon(t,e),!0):this.spendCoins(n)?(this.state.unlocked[t]=Array.from(new Set([...this.state.unlocked[t]||[0],e])).sort(),this.state.equipped[t]=e,this._save(),!0):!1}equipWeapon(t,e){return this.hasWeapon(t,e)?(this.state.equipped[t]=e,this._save(),!0):!1}hasPetTreat(){return!!this.state.petTreat}buyPetTreat(t=150){return this.state.petTreat?!0:this.spendCoins(t)?(this.state.petTreat=!0,this._save(),!0):!1}hasArmor(t){return(this.state.unlockedArmors||["explorer"]).includes(t)}getEquippedArmor(){return this.state.equippedArmor??"explorer"}buyArmor(t,e){return this.hasArmor(t)?(this.equipArmor(t),!0):this.state.coins<e?!1:(this.state.coins-=e,this.state.unlockedArmors=Array.from(new Set([...this.state.unlockedArmors||["explorer"],t])),this.state.equippedArmor=t,this._save(),!0)}equipArmor(t){return t!==null&&!this.hasArmor(t)?!1:(this.state.equippedArmor=t,this._save(),!0)}hasShopWeapon(t){return(this.state.unlockedShopWeapons||[]).includes(t)}getEquippedShopWeapon(){return this.state.equippedShopWeapon??null}buyShopWeapon(t,e){return this.hasShopWeapon(t)?(this.equipShopWeapon(t),!0):this.state.coins<e?!1:(this.state.coins-=e,this.state.unlockedShopWeapons=Array.from(new Set([...this.state.unlockedShopWeapons||[],t])),this.state.equippedShopWeapon=t,this._save(),!0)}equipShopWeapon(t){return t!==null&&!this.hasShopWeapon(t)?!1:(this.state.equippedShopWeapon=t,this._save(),!0)}}const ie=new km;function zm(i){let t=i%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function Bm(i){let t=7;for(let e=0;e<i.length;e++)t=(t*31+i.charCodeAt(e))%1000003;return t+11}function Oe(i,t,e,n,s=0,a=0,r=e,o=e){for(let l=a;l<a+o;l++)for(let c=s;c<s+r;c++)i.fillStyle=n[Math.floor(t()*n.length)],i.fillRect(c,l,1,1)}const lc=["#5fbf3a","#6fcf44","#58b236","#7bd94e","#4fa82f","#6cc93f"],cc=["#8a5a36","#7a4e2e","#9a6840","#6e4428","#8f6040"],Fm=["#8d8d8d","#9a9a9a","#7f7f7f","#a5a5a5","#888888","#939393"];function Ma(i,t,e,n,s){Oe(i,t,e,n),i.fillStyle=s,i.fillRect(0,7,e,1),i.fillRect(0,15,e,1),i.fillRect(3,0,1,7),i.fillRect(11,0,1,7),i.fillRect(7,8,1,7),i.fillRect(15,8,1,7)}const Om={noise:(i,t,e)=>Oe(i,t,e,["#ffffff","#f4f4f4","#ebebeb","#f0f0f0","#e2e2e2"]),grass:(i,t,e)=>Oe(i,t,e,lc),dirt:(i,t,e)=>Oe(i,t,e,cc),grassSide:(i,t,e)=>{Oe(i,t,e,cc);for(let n=0;n<e;n++){const s=3+Math.floor(t()*3);Oe(i,t,e,lc,n,0,1,s)}},stone:(i,t,e)=>{Oe(i,t,e,Fm),i.fillStyle="#6f6f6f";for(let n=0;n<6;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),2,1)},stoneBrick:(i,t,e)=>Ma(i,t,e,["#9c9c98","#a8a8a3","#90908c","#b0b0aa"],"#6a6a66"),mossStone:(i,t,e)=>{Ma(i,t,e,["#9c9c98","#a8a8a3","#90908c","#b0b0aa"],"#6a6a66");for(let n=0;n<5;n++){const s=Math.floor(t()*e),a=Math.floor(t()*e);Oe(i,t,e,["#5a9a3a","#6fae44","#4d8a32"],s,a,Math.min(3,e-s),Math.min(3,e-a))}},path:(i,t,e)=>{Oe(i,t,e,["#b9b4a6","#aaa596","#c4bfb0","#a09b8c"]),i.fillStyle="#857f70",i.fillRect(0,0,e,1),i.fillRect(0,0,1,e),i.fillRect(8,0,1,8),i.fillRect(0,8,e,1)},wood:(i,t,e)=>{for(let n=0;n<e;n++){const s=["#7a5230","#6b4728","#86603a","#5e3e22"][n%4];for(let a=0;a<e;a++)i.fillStyle=t()<.15?"#4f331c":s,i.fillRect(n,a,1,1)}},plank:(i,t,e)=>{Oe(i,t,e,["#b8874f","#c39257","#ad7d47","#c99c62"]),i.fillStyle="#7d5a30";for(let n=3;n<e;n+=4)i.fillRect(0,n,e,1);i.fillRect(5,0,1,3),i.fillRect(12,4,1,3),i.fillRect(3,8,1,3),i.fillRect(10,12,1,3)},leaves:(i,t,e)=>{Oe(i,t,e,["#3f9a35","#4caf3f","#37882e","#58bf48","#2f7a28"]),i.fillStyle="#25601f";for(let n=0;n<12;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),1,1)},metal:(i,t,e)=>{Oe(i,t,e,["#a7b0ba","#b5bdc6","#9aa3ad","#c1c8cf"]),i.fillStyle="#6c7680",i.fillRect(0,0,e,1),i.fillRect(0,e-1,e,1),i.fillStyle="#e6ebef",[[2,2],[13,2],[2,13],[13,13]].forEach(([n,s])=>i.fillRect(n,s,1,1))},gold:(i,t,e)=>{Oe(i,t,e,["#f4c430","#ffd447","#e8b020","#ffe070"]),i.fillStyle="#fff6b0";for(let n=0;n<6;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),1,1);i.fillStyle="#b8860b",i.fillRect(0,e-1,e,1)},cryptStone:(i,t,e)=>Ma(i,t,e,["#6f8588","#7b9294","#63787b","#869c9e"],"#445759"),mossyCrypt:(i,t,e)=>{Ma(i,t,e,["#6f8588","#7b9294","#63787b","#869c9e"],"#445759");for(let n=0;n<6;n++){const s=Math.floor(t()*e),a=Math.floor(t()*e);Oe(i,t,e,["#4d9a48","#5fb054","#3f843b"],s,a,Math.min(3,e-s),Math.min(3,e-a))}},turquoiseWater:(i,t,e)=>{Oe(i,t,e,["#32c2d4","#40d2e2","#28b4c8","#52deec"]),i.fillStyle="#b6f8ff";for(let n=0;n<6;n++)i.fillRect(Math.floor(t()*12),Math.floor(t()*e),3,1)},cyanCrystal:(i,t,e)=>{Oe(i,t,e,["#4cf2ff","#7af8ff","#28d2ec","#a6fcff"]),i.fillStyle="#ffffff";for(let n=0;n<5;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),2,1)},barrelWood:(i,t,e)=>{for(let n=0;n<e;n++){const s=["#8c5a32","#7a4d28","#9b673a","#6d4322"][n%4];for(let a=0;a<e;a++)i.fillStyle=a===2||a===13?"#555c66":t()<.14?"#523218":s,i.fillRect(n,a,1,1)}}},bo={};function lh(i){if(bo[i])return bo[i];const t=document.createElement("canvas");t.width=t.height=16;const e=t.getContext("2d");Om[i](e,zm(Bm(i)),16);const n=new qs(t);return n.magFilter=Ee,n.minFilter=Ee,n.generateMipmaps=!1,n.colorSpace=Ne,bo[i]=n,n}const Yn={};function ct(i,t={}){const e="t:"+i+JSON.stringify(t);return Yn[e]||(Yn[e]=new xs({map:lh(i),...t})),Yn[e]}function H(i,t={}){const e="c:"+i+JSON.stringify(t);if(!Yn[e]){const{glow:n,flat:s,...a}=t,r=new xs({color:i,map:s?null:lh("noise"),...a});n&&(r.emissive=new kt(i),r.emissiveIntensity=n),Yn[e]=r}return Yn[e]}function Hm(){if(!Yn.grassBlock){const i=ct("grassSide");Yn.grassBlock=[i,i,ct("grass"),ct("dirt"),i,i]}return Yn.grassBlock}const hs=new se({color:16777215});function Br(i="#5fb4ff",t="#dff3ff"){const e=document.createElement("canvas");e.width=2,e.height=256;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,i),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,2,256);const a=new qs(e);return a.colorSpace=Ne,a}const hc=new Map;function Fr(i,t,e){const n=`${i}|${t}|${e}`;let s=hc.get(n);return s||(s=new ke(i,t,e),hc.set(n,s)),s}function u(i,t,e,n,s=0,a=0,r=0,o=null){const l=typeof n=="string"||typeof n=="number"?H(n):n,c=new Ot(Fr(i,t,e),l);return c.position.set(s,a,r),c.castShadow=!0,o&&o.add(c),c}function $(i=0,t=0,e=0,n=null){const s=new It;return s.position.set(i,t,e),n&&n.add(s),s}function an(i,t,e={}){const n=t/2+.005,s=(e.eyeY??.52)*t,a=t*.21,r=t*.22,o=t*(e.eyeTall??.26),l=$(0,0,0,i);if(e.glowEyes)u(r,o*.8,.03,H(e.glowEyes,{glow:1.2,flat:!0}),-a,s,n,l),u(r,o*.8,.03,H(e.glowEyes,{glow:1.2,flat:!0}),a,s,n,l);else{const f=H(e.eye??"#ffffff",{flat:!0}),d=H(e.pupil??"#2a2238",{flat:!0});u(r,o,.03,f,-a,s,n,l),u(r,o,.03,f,a,s,n,l),u(r*.55,o*.62,.04,d,-a+r*.15,s-o*.12,n+.005,l),u(r*.55,o*.62,.04,d,a-r*.15,s-o*.12,n+.005,l),u(r*.22,o*.22,.045,H("#ffffff",{flat:!0}),-a+r*.25,s+o*.02,n+.01,l),u(r*.22,o*.22,.045,H("#ffffff",{flat:!0}),a-r*.05,s+o*.02,n+.01,l)}const c=H(e.mouthColor??"#7a2e2e",{flat:!0}),h=(e.mouthY??.24)*t;switch(e.mouth??"smile"){case"smile":u(t*.22,t*.06,.03,c,0,h,n,l),u(t*.06,t*.06,.03,c,-t*.14,h+t*.05,n,l),u(t*.06,t*.06,.03,c,t*.14,h+t*.05,n,l);break;case"grin":u(t*.42,t*.1,.03,c,0,h,n,l),u(t*.1,t*.1,.035,H("#ff7a9a",{flat:!0}),t*.08,h-t*.06,n+.004,l),u(t*.08,t*.06,.035,H("#ffffff",{flat:!0}),-t*.1,h+t*.03,n+.004,l);break;case"o":u(t*.12,t*.12,.03,c,0,h,n,l);break}if(e.blush!==!1&&!e.glowEyes){const f=H(e.blushColor??"#ff9aa8",{flat:!0});u(t*.12,t*.06,.025,f,-t*.34,h+t*.1,n,l),u(t*.12,t*.06,.025,f,t*.34,h+t*.1,n,l)}return l}function mn(i){const t=new It,e=$(0,0,0,t),n=i.headSize??.78,s=i.legH??.55,a=i.bodyH??.62,r=i.bodyW??.66,o=i.limbW??.26,l=$(-.16,s,0,e);u(o+.02,s,o+.04,i.pants,0,-s/2,0,l),u(o+.04,.14,o+.1,i.shoes,0,-s+.07,.03,l);const c=$(.16,s,0,e);u(o+.02,s,o+.04,i.pants,0,-s/2,0,c),u(o+.04,.14,o+.1,i.shoes,0,-s+.07,.03,c);const h=$(0,s,0,e);u(r,a,.4,i.shirt,0,a/2,0,h);const f=s+a,d=$(0,f,0,e);u(n,n,n,i.skin,0,n/2,0,d),i.face!==!1&&an(d,n,i.face||{});const p=f-.06,_=r/2+o/2+.01,x=$(-_,p,0,e);u(o-.02,.5,o,i.sleeve??i.shirt,0,-.22,0,x),u(o-.04,.16,o-.02,i.hands??i.skin,0,-.53,0,x);const g=$(_,p,0,e);u(o-.02,.5,o,i.sleeve??i.shirt,0,-.22,0,g),u(o-.04,.16,o-.02,i.hands??i.skin,0,-.53,0,g);const m=$(0,-.55,.02,x),A=$(0,-.55,.02,g);return{root:t,rig:e,head:d,body:h,armL:x,armR:g,legL:l,legR:c,handL:m,handR:A,hs:n,neckY:f,height:f+n}}function Wn(i,t,e,n={}){const s=e?Math.sin(t*11)*.7:0;if(i.legL.rotation.x=s,i.legR.rotation.x=-s,!n.lockArms){const a=n.armBase??0;i.armL.rotation.x=a-s*.7,i.armR.rotation.x=a+s*.7,i.armL.rotation.z=0,i.armR.rotation.z=0}i.rig.position.y=e?Math.abs(Math.sin(t*11))*.07:Math.sin(t*2.2)*.025,i.head.rotation.z=e?Math.sin(t*5.5)*.04:Math.sin(t*1.3)*.03}function fs(i,t,e){i.traverse(n=>{!n.isMesh||n.userData.noFlash||(t?(n.userData.origMat||(n.userData.origMat=n.material),n.material=e):n.userData.origMat&&(n.material=n.userData.origMat,n.userData.origMat=null))})}const ch=[{id:"explorer",name:"Explorer Vest",cost:0,icon:"🧭",theme:"#c49b5a",perkShort:"+10% Speed & Faster Roll",perkDesc:"+10% movement speed and faster dodge roll cooldown!",speedMult:1.1,dodgeCdMult:.7},{id:"sprout",name:"Sprout Guard Armor",cost:100,icon:"🌱",theme:"#5cc448",perkShort:"+20 Max HP & Heart Magnet",perkDesc:"+20 Max HP (6 Hearts!) and wider Heart Orb magnet pull radius!",maxHpBonus:20,heartMagnetMult:2},{id:"crystal",name:"Crystal Shard Suit",cost:180,icon:"💎",theme:"#4cf2ff",perkShort:"Bubble & Slow Immunity",perkDesc:"Complete immunity to Bubble Diver bubble-traps and ice/slow effects!",bubbleImmune:!0,slowImmune:!0},{id:"clockwork",name:"Clockwork Gear Suit",cost:250,icon:"⚙️",theme:"#e09a3a",perkShort:"+25% Attack Speed",perkDesc:"+25% faster weapon swings, combos, and ranged shots!",attackSpeedMult:1.25},{id:"magma",name:"Magma Flame Suit",cost:320,icon:"🔥",theme:"#ff6a1a",perkShort:"Warm Spark Trail on Roll",perkDesc:"Dodge rolling leaves a warm spark trail that bonks enemies rolled past!",magmaRoll:!0},{id:"cosmic",name:"Cosmic Star Plate",cost:450,icon:"🌟",theme:"#9b58ff",perkShort:"Coin Magnet & +25% Hearts",perkDesc:"Strong wide-range Coin Magnet + 25% extra Heart Orb drops from foes!",coinMagnetRange:22,extraHeartChance:.25}];function hh(i){return ch.find(t=>t.id===i)||null}function Gm(i,t){if(!t){i.armorAnim=null;return}const e=i.hs||.8,n={};if(t==="explorer"){const s="#b99c68",a="#d2ba88",r="#6e4724";u(.74,.56,.46,s,0,.34,0,i.body),u(.24,.52,.06,a,-.2,.34,.24,i.body),u(.24,.52,.06,a,.2,.34,.24,i.body),u(.76,.11,.48,r,0,.12,0,i.body),u(.14,.13,.06,"#ffd447",0,.12,.26,i.body),u(.14,.16,.12,"#e8c44a",.3,.1,.22,i.body),u(.76,.15,.48,"#d9363a",0,.6,.02,i.body),u(.32,.22,.08,"#e84448",0,.48,.25,i.body),u(.56,.46,.26,s,0,.34,-.34,i.body),u(.68,.18,.22,a,0,.62,-.34,i.body);for(const c of[-.2,.2])u(.08,.22,.24,r,c,.62,-.34,i.body);const o=e+.12;u(e+.54,.09,e+.54,"#9a7846",0,o,0,i.head),u(e+.14,.11,e+.14,r,0,o+.1,0,i.head),u(e+.08,.24,e+.08,"#87673b",0,o+.24,0,i.head);const l=u(.08,.34,.14,"#fff8ea",e*.48,o+.28,-.06,i.head);l.rotation.z=-.35}else if(t==="sprout"){const s=ct("wood"),a="#48b03e",r="#6ad852";u(.76,.6,.48,s,0,.34,0,i.body);const o=u(.72,.11,.52,r,0,.36,.01,i.body);o.rotation.z=.42;for(let d=-2;d<=2;d++)u(.18,.24,.1,d%2===0?a:r,d*.15,.04,.25,i.body),u(.18,.24,.1,d%2===0?r:a,d*.15,.04,-.25,i.body);for(const[d,p]of[[i.armL,-1],[i.armR,1]]){u(.42,.2,.44,a,p*.04,.06,0,d);const _=u(.24,.12,.26,r,p*.22,.12,0,d);_.rotation.z=-p*.4,u(.32,.12,.32,r,0,-.36,0,d)}const l=e+.1;u(e+.2,.16,e+.2,"#6b4220",0,l,0,i.head),u(e+.12,.26,e+.12,"#8c5a30",0,l+.18,0,i.head),u(e*.65,.14,e*.65,"#7a4d28",0,l+.34,0,i.head);const c=$(0,l+.42,0,i.head);u(.08,.22,.08,a,0,.08,0,c);const h=u(.26,.1,.14,r,-.14,.2,0,c);h.rotation.z=.45;const f=u(.26,.1,.14,r,.14,.2,0,c);f.rotation.z=-.45,n.sprout=c}else if(t==="crystal"){const s=ct("metal"),a=H("#48eeff",{glow:.95}),r=new xs({color:"#62f4ff",emissive:new kt("#22b8cc"),emissiveIntensity:.55,transparent:!0,opacity:.78}),o=new Ot(new ke(.78,.62,.5),r);o.position.set(0,.34,0),i.body.add(o),u(.8,.1,.52,s,0,.1,0,i.body);const l=u(.24,.24,.1,H("#d8ffff",{glow:1.4}),0,.4,.27,i.body);l.rotation.z=Math.PI/4;for(const[f,d]of[[i.armL,-1],[i.armR,1]]){u(.4,.22,.42,s,d*.04,.05,0,f);const p=u(.18,.44,.18,a,d*.18,.26,0,f);p.rotation.z=-d*.45;const _=u(.14,.3,.14,H("#b8ffff",{glow:1.2}),d*.28,.12,.1,f);_.rotation.z=-d*.75,u(.32,.18,.34,a,0,-.34,0,f)}for(const f of[i.legL,i.legR])u(.32,.24,.34,a,0,-.32,.02,f);const c=e+.12;u(e+.18,.18,e+.18,s,0,c,0,i.head);const h=u(.22,.44,.22,a,0,c+.26,.18,i.head);h.rotation.y=Math.PI/4;for(const f of[-1,1]){const d=u(.14,.36,.14,H("#a8fcff",{glow:1.1}),f*(e*.54),c+.18,.04,i.head);d.rotation.z=-f*.35}}else if(t==="clockwork"){const s="#c88c38",a="#9c5e28",r=ct("gold");u(.78,.62,.5,s,0,.34,0,i.body),u(.8,.12,.52,a,0,.1,0,i.body),u(.16,.14,.06,r,0,.1,.27,i.body);const o=$(0,.42,.28,i.body);u(.34,.34,.06,r,0,0,0,o);const l=u(.34,.34,.06,r,0,0,0,o);l.rotation.z=Math.PI/4,u(.14,.14,.08,H("#ffe880",{glow:.7}),0,0,.02,o),n.gear=o,u(.52,.48,.28,a,0,.36,-.36,i.body),u(.16,.44,.16,r,.2,.68,-.36,i.body);const c=$(.2,.96,-.36,i.body);n.steamPipe=c;for(const[f,d]of[[i.armL,-1],[i.armR,1]])u(.42,.24,.44,a,d*.04,.06,0,f),u(.16,.16,.48,r,d*.04,.06,0,f),u(.32,.18,.34,s,0,-.34,0,f);for(const f of[i.legL,i.legR])u(.32,.2,.34,a,0,-.28,.02,f),u(.14,.14,.05,r,0,-.26,.2,f);const h=e+.1;u(e+.18,.22,e+.18,s,0,h,0,i.head),u(e+.22,.12,.1,a,0,h+.04,e/2+.1,i.head);for(const f of[-1,1])u(.28,.24,.12,r,f*.2,h+.06,e/2+.12,i.head),u(.18,.14,.06,H("#7ef8ff",{glow:.9}),f*.2,h+.06,e/2+.18,i.head)}else if(t==="magma"){const s="#28232e",a=H("#ff6a1a",{glow:1.35}),r=H("#ffd43b",{glow:1.5});u(.78,.62,.5,s,0,.34,0,i.body),u(.56,.08,.06,a,0,.44,.26,i.body);const o=u(.46,.07,.06,r,0,.28,.26,i.body);o.rotation.z=.55,u(.16,.26,.06,a,0,.36,.26,i.body),u(.76,.09,.52,a,0,.1,0,i.body);const l=[];for(const[h,f]of[[i.armL,-1],[i.armR,1]]){u(.44,.26,.46,s,f*.04,.06,0,h);const d=u(.24,.28,.24,a,f*.14,.26,0,h),p=u(.14,.24,.14,r,f*.14,.4,0,h);l.push(d,p),u(.32,.2,.34,s,0,-.34,0,h),u(.34,.07,.36,a,0,-.34,0,h)}n.embers=l;for(const h of[i.legL,i.legR])u(.34,.22,.36,s,0,-.38,.02,h),u(.36,.08,.38,a,0,-.44,.02,h);const c=e+.1;u(e+.2,.22,e+.2,s,0,c,0,i.head),u(e+.22,.08,e+.22,a,0,c-.06,0,i.head);for(const h of[-1,1]){u(.16,.24,.16,s,h*(e*.54),c+.16,.05,i.head);const f=u(.14,.34,.14,a,h*(e*.62),c+.38,.08,i.head);f.rotation.z=-h*.28}}else if(t==="cosmic"){const s="#562aa4",a=ct("gold"),r=H("#ffe854",{glow:1.4});u(.78,.62,.5,s,0,.34,0,i.body),u(.8,.1,.52,a,0,.1,0,i.body),u(.8,.08,.52,a,0,.58,0,i.body);const o=u(.24,.24,.08,r,0,.36,.27,i.body);o.rotation.z=Math.PI/4,u(.14,.14,.09,H("#ffffff",{glow:1.7}),0,.36,.28,i.body);for(const[f,d]of[[i.armL,-1],[i.armR,1]])u(.44,.24,.46,s,d*.05,.06,0,f),u(.46,.08,.48,a,d*.05,.18,0,f),u(.14,.14,.06,r,d*.06,.06,.24,f),u(.32,.18,.34,a,0,-.34,0,f);for(const f of[i.legL,i.legR]){u(.32,.24,.34,s,0,-.32,.02,f);const d=u(.14,.14,.06,r,0,-.26,.2,f);d.rotation.z=Math.PI/4}const l=e+.1;u(e+.18,.2,e+.18,s,0,l,0,i.head),u(e+.22,.12,e+.22,a,0,l+.1,0,i.head);const c=u(.22,.28,.1,r,0,l+.26,e/2+.1,i.head);c.rotation.z=Math.PI/4;for(const f of[-1,1]){const d=u(.1,.38,.28,a,f*(e*.58),l+.24,-.02,i.head);d.rotation.z=-f*.4}const h=$(0,i.neckY-.04,-.28,i.rig);u(.76,1.05,.06,"#431d84",0,-.52,0,h),u(.8,.1,.08,a,0,-1.02,0,h);for(const[f,d]of[[-.2,-.3],[.18,-.45],[-.1,-.72],[.22,-.82],[0,-.2]])u(.08,.08,.08,r,f,d,-.03,h);h.rotation.x=.16,n.cape=h}i.armorAnim=(s,a,r,o)=>{if(n.gear&&(n.gear.rotation.z+=s*(r?5.5:2.6)),n.sprout&&(n.sprout.rotation.z=Math.sin(a*4)*.12),n.embers)for(let l=0;l<n.embers.length;l++){const c=.9+Math.sin(a*14+l*2.1)*.2;n.embers[l].scale.set(1,c,1)}if(n.cape&&(n.cape.rotation.x=r?.42+Math.sin(a*11)*.14:.16+Math.sin(a*2.5)*.04),o&&n.steamPipe&&Math.random()<s*4.5){const l=new y;n.steamPipe.getWorldPosition(l),o.sprite(l,"puff",{vel:new y(0,1.6,0),life:.45,scale:.24,grow:1,color:"#ffffff"})}if(o&&t==="cosmic"&&Math.random()<s*5){const l=new y;i.root.getWorldPosition(l),l.add(new y((Math.random()-.5)*1.1,.4+Math.random()*1.3,(Math.random()-.5)*1.1)),o.sprite(l,"sparkle",{vel:new y(0,1,0),life:.45,scale:.26,color:"#ffe866"})}}}const De=(i,t,e)=>i+(t-i)*e,En=i=>1-Math.pow(1-Math.min(1,Math.max(0,i)),3);function So(i,t,e,n){i.rig.rotation.y=0,i.armR.rotation.z=0,t===n-1?(i.armR.rotation.x=-1.5,i.armR.rotation.z=.35,i.rig.rotation.y=-En(e)*Math.PI*2):t%2===0?i.armR.rotation.x=e<.3?De(-.4,-2.9,e/.3):De(-2.9,-.5,En((e-.3)/.7)):(i.armR.rotation.x=-1.45,i.rig.rotation.y=De(1.15,-1.25,En(e)))}function Vm(i,t,e){i.armR.rotation.x=-1.55,i.armR.rotation.z=.45,i.rig.rotation.y=De(1.6,-3.15,En(e))}function Wm(i,t,e){i.rig.rotation.y=0,i.armL.rotation.x=-1.5,i.armR.rotation.x=-1.5,i.armR.rotation.z=e<.5?De(0,-.5,e/.5):De(-.5,0,(e-.5)/.5)}function Xm(i,t,e,n){if(i.rig.rotation.y=0,i.armL.rotation.z=0,i.armR.rotation.z=0,t===n-1)i.armL.rotation.x=-1.4,i.armR.rotation.x=-1.4,i.armL.rotation.z=-.9,i.armR.rotation.z=.9,i.rig.rotation.y=-En(e)*Math.PI*2;else{const s=t%2===0?i.armR:i.armL,a=t%2===0?i.armL:i.armR;s.rotation.x=e<.3?De(-.4,-.15,e/.3):De(-.15,-1.75,En((e-.3)/.7)),a.rotation.x=-.6,i.rig.rotation.y=(t%2===0?-1:1)*.42*Math.sin(e*Math.PI)}}function fc(i,t,e){i.rig.rotation.y=0;const n=e<.4?e/.4:1-(e-.4)*.6;i.armR.rotation.x=De(-.2,-1.4,n),i.staff&&(i.staff.rotation.x=De(0,2.2,n)),i.armL.rotation.x=De(0,-.9,n)}function qm(i,t,e){i.rig.rotation.y=0,i.armL.rotation.x=e<.4?De(-.3,-2.6,e/.4):De(-2.6,-.4,En((e-.4)/.6)),i.armR.rotation.x=e<.4?De(-.3,-3,e/.4):De(-3,-.35,En((e-.4)/.6))}function Ym(i,t,e){i.rig.rotation.y=De(-.6,.85,En(e)),i.armR.rotation.x=De(-2.4,-1.1,En(e)),i.armR.rotation.z=De(-.4,.6,En(e))}const fh=[{id:"gearWrench",name:"Turbo Gear-Wrench",cost:80,icon:"🔧",theme:"#65c448",perkShort:"Wide Spin Swing",perkDesc:"270° spinning wrench swing hits surrounding foes!",style:"melee",range:3.1,arc:4.72,knockback:4.5,lunge:2.6,dmg:[16,16,26],times:[.3,.3,.42],arcColor:"#ffe44d",pose:Vm},{id:"crystalClaymore",name:"Crystal Claymore",cost:100,icon:"🗡️",theme:"#4cf2ff",perkShort:"Cyan Slash Wave",perkDesc:"Launches a cyan crystal slash wave on every 3rd swing!",style:"melee",range:3.05,arc:2.45,knockback:4,lunge:2.8,special:"cyanWave3",dmg:[18,18,30],times:[.3,.3,.44],arcColor:"#54f4ff",pose:So},{id:"emeraldLongbow",name:"Emerald Longbow",cost:120,icon:"🏹",theme:"#3ee068",perkShort:"Piercing Arrows",perkDesc:"Fires emerald arrows that pierce lined-up enemies!",style:"ranged",proj:"emeraldArrow",range:16,knockback:2.6,pierce:!0,dmg:[17,17,22],times:[.27,.27,.38],pose:Wm},{id:"plasmaDaggers",name:"Neon Plasma Daggers",cost:140,icon:"⚔️",theme:"#c458ff",perkShort:"Super Fast Combo",perkDesc:"Super-fast 4-hit plasma flurry with quick dash steps!",style:"melee",range:2.6,arc:2.35,knockback:2.4,lunge:5.4,dmg:[12,12,14,24],times:[.15,.15,.15,.3],arcColor:"#d46bff",pose:Xm},{id:"sapphireStaff",name:"Sapphire Star Staff",cost:160,icon:"🔮",theme:"#48a8ff",perkShort:"Magic Splash Orb",perkDesc:"Shoots sapphire orbs that burst in a star AoE!",style:"ranged",proj:"sapphireOrb",range:16,knockback:3.5,aoe:2.9,dmg:[19,19,26],times:[.34,.34,.46],pose:fc},{id:"goldenHammer",name:"Golden War-Hammer",cost:200,icon:"🔨",theme:"#ffd93b",perkShort:"Heavy Knockback",perkDesc:"Heavy golden overhead bonks with huge knockback!",style:"melee",range:3.15,arc:2.6,knockback:9.2,lunge:2.4,special:"heavyBonk",dmg:[24,24,42],times:[.38,.38,.5],arcColor:"#ffe44d",pose:qm},{id:"frostWand",name:"Frost Bubble Wand",cost:240,icon:"❄️",theme:"#6ef6ff",perkShort:"Freezes & Slows",perkDesc:"Fires icy frost bubbles that chill & slow enemies!",style:"ranged",proj:"frostBubble",range:15,knockback:2.2,slow:3.8,aoe:2,dmg:[16,16,22],times:[.3,.3,.4],pose:fc},{id:"thunderBoomerang",name:"Thunder Boomerang",cost:280,icon:"⚡",theme:"#ffca3b",perkShort:"Hits Twice & Returns",perkDesc:"Curves through foes & zips back, hitting twice!",style:"boomerang",proj:"thunderBoomerang",range:14,knockback:3.5,dmg:[22,22,26],times:[.34,.34,.38],pose:Ym},{id:"magmaAxe",name:"Magma Lava Axe",cost:340,icon:"🪓",theme:"#ff6a1a",perkShort:"Fiery Spark Burst",perkDesc:"Scatters warm kid-friendly spark bursts around foes!",style:"melee",range:3.15,arc:2.75,knockback:5.5,lunge:3,special:"magmaSparks",dmg:[25,25,42],times:[.34,.34,.46],arcColor:"#ff7a1a",pose:So},{id:"rainbowBlade",name:"Rainbow Prism Blade",cost:450,icon:"🌈",theme:"#ff6be8",perkShort:"Homing Star Beams",perkDesc:"Every swing launches homing rainbow star beams!",style:"melee",range:3.2,arc:2.7,knockback:4.5,lunge:3.2,special:"rainbowHoming",dmg:[24,24,38],times:[.27,.27,.38],arcColor:"#ff8af0",pose:So}];function Zm(i){return fh.find(t=>t.id===i)||null}function jm(i,t){const e=[];if(t==="gearWrench"){const n=$(0,0,0,i.handR);n.rotation.x=-.5,u(.16,.16,1.28,ct("metal"),0,0,.56,n),u(.2,.2,.34,"#6e4724",0,0,.02,n),u(.84,.22,.28,ct("gold"),0,0,1.18,n),u(.22,.22,.44,ct("metal"),-.32,0,1.46,n),u(.22,.22,.44,ct("metal"),.32,0,1.46,n);for(const[s,a,r]of[[-.26,.72,.34],[.24,.96,.26]]){const o=$(s,.02,a,n);u(r,.14,r,ct("gold"),0,0,0,o);const l=u(r,.14,r,ct("gold"),0,0,0,o);l.rotation.y=Math.PI/4,e.push(c=>{o.rotation.y+=c*(s<0?5.5:-7)})}i.weapon=n}else if(t==="crystalClaymore"){const n=$(0,0,0,i.handR);n.rotation.x=-.5,u(.26,.09,1.64,H("#4ef4ff",{glow:1.05}),0,0,1.12,n),u(.1,.11,1.54,H("#e0ffff",{glow:1.4}),0,0,1.1,n),u(.68,.14,.16,H("#2a9ed8",{glow:.4}),0,0,.28,n),u(.11,.11,.34,"#244b7a",0,0,.06,n),u(.2,.2,.2,H("#5cf6ff",{glow:1.2}),0,0,-.12,n),i.weapon=n}else if(t==="emeraldLongbow"){const n=$(0,0,0,i.handL),s=ct("wood"),a=H("#38e868",{glow:1.15});for(let r=-3;r<=3;r++){const o=r/3,l=u(.1,.1,.28,Math.abs(r)===2||r===0?a:s,0,-.34*(1-o*o),r*.24,n);l.rotation.x=o*.7}u(.03,.03,1.48,H("#a8ffbc",{glow:1}),0,.02,0,n),u(.18,.18,.18,a,0,-.36,0,n),i.weapon=n}else if(t==="plasmaDaggers"){const n=H("#b84cff",{glow:1.15}),s=H("#4ef8ff",{glow:1.4}),a=[];for(const r of[i.handL,i.handR]){const o=$(0,0,0,r);o.rotation.x=-.32,u(.13,.06,.96,n,0,0,.62,o),u(.06,.08,.88,s,0,0,.64,o),u(.3,.09,.09,"#3a2260",0,0,.12,o),u(.09,.09,.24,"#5a3690",0,0,-.02,o),a.push(o)}i.weapon=a[1],i.daggers=a}else if(t==="sapphireStaff"){const n=$(0,0,0,i.handR);u(.11,1.92,.11,ct("wood"),0,.34,0,n),u(.22,.14,.22,ct("gold"),0,1.24,0,n);const s=$(0,1.56,0,n),a=u(.38,.48,.38,H("#3aa8ff",{glow:1.3}),0,0,0,s);a.rotation.y=Math.PI/4,u(.2,.26,.2,H("#d6f8ff",{glow:1.6}),0,0,0,s);for(const r of[-1,1])u(.08,.34,.08,ct("gold"),r*.24,1.44,0,n);e.push(r=>{s.rotation.y+=r*3}),i.weapon=n,i.staff=n}else if(t==="goldenHammer"){const n=$(0,0,0,i.handR);n.rotation.x=-.5,u(.13,.13,1.22,ct("wood"),0,0,.48,n),u(.76,.5,.5,ct("gold"),0,0,1.12,n),u(.8,.36,.36,H("#fff090",{glow:.55}),0,0,1.12,n);const s=u(.24,.24,.54,H("#ffe84d",{glow:1.1}),0,0,1.12,n);s.rotation.z=Math.PI/4,i.weapon=n}else if(t==="frostWand"){const n=$(0,0,0,i.handR);u(.1,1.75,.1,H("#68dcff",{glow:.6}),0,.28,0,n),u(.26,.14,.26,H("#c8f8ff",{glow:.8}),0,1.1,0,n);const s=$(0,1.46,0,n),a=new Ot(new ke(.5,.5,.5),new xs({color:"#7ef8ff",emissive:new kt("#28b8d8"),emissiveIntensity:.65,transparent:!0,opacity:.62}));s.add(a);const r=u(.34,.08,.08,H("#ffffff",{glow:1.5}),0,0,0,s),o=u(.08,.34,.08,H("#ffffff",{glow:1.5}),0,0,0,s);r.rotation.z=Math.PI/4,o.rotation.z=Math.PI/4,e.push(l=>{s.rotation.y+=l*2.5}),i.weapon=n,i.staff=n}else if(t==="thunderBoomerang"){const n=$(0,0,0,i.handR);n.rotation.x=-.3;const s=H("#36a8ff",{glow:1}),a=H("#ffe44d",{glow:1.3}),r=u(.18,.08,.72,s,-.18,0,.36,n);r.rotation.y=-.45;const o=u(.18,.08,.72,s,.26,0,.74,n);o.rotation.y=.85,u(.22,.1,.22,a,.02,0,.58,n),u(.16,.09,.2,a,-.34,0,.06,n),u(.16,.09,.2,a,.52,0,.92,n),i.weapon=n}else if(t==="magmaAxe"){const n=$(0,0,0,i.handR);n.rotation.x=-.5;const s="#28232e",a=H("#ff6a1a",{glow:1.35}),r=H("#ffd43b",{glow:1.5});u(.12,.12,1.34,"#5a3220",0,0,.55,n),u(.22,.22,.44,s,0,0,1.15,n);for(const o of[-1,1])u(.46,.12,.62,s,o*.34,0,1.16,n),u(.12,.14,.68,a,o*.58,0,1.16,n),u(.24,.15,.1,r,o*.34,0,1.18,n);i.weapon=n}else if(t==="rainbowBlade"){const n=$(0,0,0,i.handR);n.rotation.x=-.5,["#ff4f7b","#ff9a3b","#ffe44d","#6ef068","#4cf8ff","#b85eff"].forEach((a,r)=>{u(.26-r*.015,.09,.26,H(a,{glow:1.25}),0,0,.44+r*.25,n)}),u(.1,.11,1.48,H("#ffffff",{glow:1.5}),0,0,1.06,n),u(.72,.14,.16,ct("gold"),0,0,.28,n),u(.2,.2,.2,H("#ff6be8",{glow:1.3}),0,0,.28,n),u(.11,.11,.34,"#6a38b8",0,0,.06,n),u(.18,.18,.18,ct("gold"),0,0,-.12,n),i.weapon=n}e.length>0&&(i.weaponAnim=n=>{for(const s of e)s(n)})}const Un=(i,t,e)=>i+(t-i)*e,ks=i=>1-Math.pow(1-Math.min(1,Math.max(0,i)),3);function mr(i,t,e,n){i.rig.rotation.y=0,i.armR.rotation.z=0,t===n-1?(i.armR.rotation.x=-1.5,i.armR.rotation.z=.3,i.rig.rotation.y=-ks(e)*Math.PI*2):t%2===0?i.armR.rotation.x=e<.3?Un(-.4,-2.9,e/.3):Un(-2.9,-.5,ks((e-.3)/.7)):(i.armR.rotation.x=-1.4,i.rig.rotation.y=Un(1.1,-1.2,ks(e)))}function $m(i=0){const t=mn({skin:"#f5c6a0",shirt:"#f3ead8",sleeve:"#f3ead8",pants:"#3e6fb8",shoes:"#7a4a2a",headSize:.82,face:{pupil:"#3a2414"}}),e=t.hs,n="#c8532b";u(e+.06,.18,e+.06,n,0,e+.02,0,t.head),u(e+.06,e*.75,.1,n,0,e*.6,-e/2-.03,t.head),u(.08,e*.45,e*.9,n,-(e/2+.03),e*.72,-.03,t.head),u(.08,e*.45,e*.9,n,e/2+.03,e*.72,-.03,t.head),u(e*.5,.1,.06,n,-.12,e*.94,e/2+.02,t.head);for(const a of[-1,1]){const r=$(a*(e/2+.08),e*.72,-.08,t.head);u(.14,.14,.14,"#ffd447",0,0,0,r);const o=u(.24,.46,.24,n,a*.14,-.2,0,r);o.rotation.z=a*.45,u(.18,.14,.18,"#d8643a",a*.26,-.44,0,r)}u(e+.08,.1,e+.08,"#5a3a22",0,e*.84,0,t.head);for(const a of[-1,1])u(.26,.22,.08,"#c99a3a",a*.17,e*.86,e/2+.06,t.head),u(.17,.14,.04,H("#8fe8ff",{glow:.5}),a*.17,e*.86,e/2+.11,t.head);u(.68,.2,.42,"#3e6fb8",0,.1,0,t.body),u(.44,.3,.05,"#3e6fb8",0,.32,.21,t.body);for(const a of[-1,1])u(.08,.34,.44,"#3e6fb8",a*.2,.46,0,t.body),u(.07,.07,.04,"#ffd447",a*.18,.44,.24,t.body);u(.44,.4,.18,"#8a5a32",0,.32,-.29,t.body),u(.18,.18,.04,"#c0c8d0",0,.36,-.39,t.body);const s=$(0,0,0,t.handR);if(s.rotation.x=-.5,i===0)u(.13,.13,1.05,ct("metal"),0,0,.45,s),u(.17,.17,.32,"#e04a3a",0,0,.02,s),u(.66,.18,.24,ct("metal"),0,0,1.02,s),u(.16,.18,.34,ct("metal"),-.25,0,1.24,s),u(.16,.18,.34,ct("metal"),.25,0,1.24,s);else if(i===1){u(.16,.16,1.22,ct("gold"),0,0,.52,s),u(.2,.2,.34,"#e04a3a",0,0,.02,s),u(.84,.22,.3,ct("metal"),0,0,1.18,s),u(.2,.22,.4,ct("gold"),-.32,0,1.44,s),u(.2,.22,.4,ct("gold"),.32,0,1.44,s);const a=u(.42,.26,.42,H("#ffb830",{glow:.4}),0,0,.85,s);a.rotation.y=Math.PI/4}else{const a=H("#4cf8ff",{glow:1.4});u(.18,.18,1.38,ct("gold"),0,0,.6,s),u(.22,.22,.36,"#3668c4",0,0,.02,s),u(.98,.24,.34,ct("gold"),0,0,1.32,s),u(.22,.24,.48,a,-.38,0,1.62,s),u(.22,.24,.48,a,.38,0,1.62,s),u(.56,.1,.1,H("#ffffff",{glow:1.6}),0,0,1.64,s),u(.32,.32,.32,a,0,0,1,s)}return t.weapon=s,t}function Ki(i){return(t=null,e=null)=>{const n=i(0);if(t){if(n.weapon&&n.weapon.parent&&n.weapon.parent.remove(n.weapon),n.daggers){for(const s of n.daggers)s.parent&&s.parent.remove(s);n.daggers=null}n.staff&&n.staff.parent&&n.staff.parent.remove(n.staff),n.staff=null,n.weapon=null,jm(n,t)}return Gm(n,e),n}}function Km(i=0){const t=mn({skin:"#f2c9a5",shirt:"#c9d2dc",sleeve:"#aeb8c4",pants:"#8a96a4",shoes:"#56606c",hands:"#8a96a4",headSize:.8,face:{pupil:"#1e3a6e"}}),e=t.hs,n=ct("metal");u(e+.1,.2,e+.1,n,0,e+.02,0,t.head),u(.08,e*.8,e+.1,n,-(e/2+.04),e*.55,0,t.head),u(.08,e*.8,e+.1,n,e/2+.04,e*.55,0,t.head),u(e+.1,e*.85,.08,n,0,e*.55,-(e/2+.04),t.head),u(e+.1,.1,.08,"#2f5fb8",0,e*.88,e/2+.04,t.head),u(.12,.12,.04,H("#ffd93b",{glow:.4}),0,e*.88,e/2+.1,t.head);for(const r of[-1,1]){const o=u(.06,.34,.26,"#ffffff",r*(e/2+.12),e*.9,-.05,t.head);o.rotation.z=-r*.35}u(.4,.5,.05,"#2f5fb8",0,.28,.21,t.body),u(.14,.14,.03,"#ffd93b",0,.36,.245,t.body),u(.7,.08,.44,"#6b4a2a",0,.06,0,t.body);for(const r of[t.armL,t.armR])u(.34,.16,.36,n,0,0,0,r);const s=$(0,t.neckY-.05,-.23,t.rig);u(.64,.95,.06,"#2f5fb8",0,-.46,0,s),s.rotation.x=.12,t.cape=s;const a=$(0,0,0,t.handR);return a.rotation.x=-.5,i===0?(u(.17,.06,1.3,H("#e6efff",{glow:.25}),0,0,.95,a),u(.05,.07,1.2,"#9fb6d8",0,0,.92,a),u(.52,.1,.12,"#e8b830",0,0,.28,a),u(.09,.09,.3,"#6b4a2a",0,0,.08,a),u(.14,.14,.14,"#e8b830",0,0,-.1,a)):i===1?(u(.24,.08,1.58,H("#54f2ff",{glow:1}),0,0,1.08,a),u(.08,.1,1.48,H("#d8ffff",{glow:1.3}),0,0,1.06,a),u(.66,.14,.16,ct("metal"),0,0,.28,a),u(.11,.11,.34,"#2f5fb8",0,0,.06,a),u(.18,.18,.18,H("#54f2ff",{glow:1.1}),0,0,-.12,a)):(u(.28,.09,1.75,H("#ffe44d",{glow:1.25}),0,0,1.16,a),u(.1,.11,1.65,H("#ffffff",{glow:1.5}),0,0,1.14,a),u(.76,.16,.18,ct("gold"),0,0,.28,a),u(.22,.22,.22,H("#ff7a1a",{glow:1.2}),0,0,.3,a),u(.11,.11,.34,"#b83232",0,0,.06,a),u(.2,.2,.2,ct("gold"),0,0,-.14,a)),t.weapon=a,t}function Jm(i=0){const t=mn({skin:"#f0c49c",shirt:"#3f8a3a",sleeve:"#3f8a3a",pants:"#6b4a2a",shoes:"#4a3220",hands:"#7a5a3a",headSize:.8,face:{pupil:"#2a5a1e"}}),e=t.hs,n="#2f7a2f";u(e+.1,.2,e+.1,n,0,e+.03,0,t.head),u(.1,e*.9,e+.1,n,-(e/2+.05),e*.5,0,t.head),u(.1,e*.9,e+.1,n,e/2+.05,e*.5,0,t.head),u(e+.1,e,.1,n,0,e*.5,-(e/2+.05),t.head),u(e+.1,.12,.08,n,0,e-.04,e/2+.03,t.head);const s=u(.32,.32,.32,n,0,e*.85,-e/2-.12,t.head);s.rotation.x=.6,u(e*.8,.08,.04,"#7a4a22",0,e*.85,e/2+.02,t.head),u(.68,.08,.42,"#7a4a22",0,.08,0,t.body),u(.1,.1,.04,"#e8b830",0,.08,.22,t.body);const a=$(.08,.35,-.3,t.body);a.rotation.z=.45,u(.22,.62,.22,"#8a5a2a",0,0,0,a);for(let h=-1;h<=1;h++)u(.04,.2,.04,"#d8c8a0",h*.06,.38,0,a),u(.08,.1,.02,h===0?"#ff5a4a":"#ffffff",h*.06,.46,0,a);const r=$(0,0,0,t.handL),o=i===0?"#9a6430":i===1?H("#2ed868",{glow:.65}):H("#ffd93b",{glow:1}),l=i===2?H("#6ef8ff",{glow:1.3}):"#f4f4f4",c=i===0?1:i===1?1.18:1.28;for(let h=-3;h<=3;h++){const f=h/3,d=u(.09,.09,.24*c,o,0,-.28*c*(1-f*f),h*.2*c,r);d.rotation.x=f*.7}return u(.025,.025,1.26*c,l,0,.02,0,r),u(.13,.13,.13,i===2?H("#6ef8ff",{glow:1.4}):"#ffd447",0,-.28*c,0,r),t.weapon=r,t}function Qm(i=0){const t=mn({skin:"#f0c49c",shirt:"#5b3fa0",sleeve:"#4a3388",pants:"#4a3388",shoes:"#2a2040",hands:"#2a2040",headSize:.8,face:{mouth:"none",blush:!1,pupil:"#3a1a6a"}}),e=t.hs,n="#3a2a6a";u(e+.06,e*.34,e+.06,n,0,e*.86+.02,0,t.head),u(e+.06,e*.36,e+.06,n,0,e*.18-.01,0,t.head),u(.06,e*.4,e+.06,n,-(e/2+.02),e*.52,0,t.head),u(.06,e*.4,e+.06,n,e/2+.02,e*.52,0,t.head),u(e+.1,.1,e+.1,"#c0c8d0",0,e*.74,0,t.head),u(.22,.12,.04,ct("metal"),0,e*.74,e/2+.07,t.head);for(const o of[-1,1]){const l=u(.08,.08,.44,H("#4ff0ff",{glow:.5}),o*.1,e*.72,-e/2-.24,t.head);l.rotation.y=o*.3,l.rotation.x=-.3}u(.7,.1,.44,"#c09040",0,.12,0,t.body),u(.7,.14,.44,H("#4ff0ff",{glow:.3}),0,.56,0,t.body);const s=[],a=i===0?.6:i===1?.92:1.24,r=i===0?H("#5ff2ff",{glow:.9}):i===1?H("#ff5ae0",{glow:1.25}):H("#ffe854",{glow:1.4});for(const o of[t.handL,t.handR]){const l=$(0,0,0,o);l.rotation.x=-.3,u(.1,.055,a,r,0,0,.14+a*.5,l),i===2&&u(.04,.07,a*.92,H("#6ef8ff",{glow:1.5}),0,0,.14+a*.5,l),u(.28,.08,.08,i===2?ct("gold"):"#2a2040",0,0,.1,l),u(.08,.08,.22,"#6b4a8a",0,0,-.02,l),s.push(l)}return t.weapon=s[1],t.daggers=s,t}function tg(i,t,e,n){if(i.rig.rotation.y=0,i.armL.rotation.z=0,i.armR.rotation.z=0,t===n-1)i.armL.rotation.x=-1.4,i.armR.rotation.x=-1.4,i.armL.rotation.z=-.9,i.armR.rotation.z=.9,i.rig.rotation.y=-ks(e)*Math.PI*2;else{const s=t%2===0?i.armR:i.armL,a=t%2===0?i.armL:i.armR;s.rotation.x=e<.35?Un(-.4,-.2,e/.35):Un(-.2,-1.7,ks((e-.35)/.65)),a.rotation.x=-.6,i.rig.rotation.y=(t%2===0?-1:1)*.35*Math.sin(e*Math.PI)}}function eg(i=0){const t="#6b3fa8",e=mn({skin:"#f5cdab",shirt:t,sleeve:t,pants:t,shoes:"#4a2a1a",headSize:.8,face:{pupil:"#5a2a8a"}}),n=e.hs;u(.76,.46,.5,t,0,-.18,0,e.body),u(.78,.06,.52,"#e8b830",0,-.4,0,e.body),u(.7,.08,.44,"#d8442a",0,.12,0,e.body);for(const[l,c]of[[-.2,.35],[.18,.5],[.15,-.15],[-.2,-.25]])u(.08,.08,.03,H("#ffd93b",{glow:.4}),l,c,.255,e.body);const s="#d8d4f0";u(n+.06,n*.6,.1,s,0,n*.55,-n/2-.03,e.head),u(.08,n*.5,n*.8,s,-(n/2+.03),n*.55,-.05,e.head),u(.08,n*.5,n*.8,s,n/2+.03,n*.55,-.05,e.head),u(n*.9,.1,.06,s,0,n*.86,n/2+.02,e.head);const a="#5a2f9a";u(n+.4,.08,n+.4,a,0,n+.02,0,e.head),u(n*.82,.08,n*.82,"#e8b830",0,n+.1,0,e.head),u(n*.8,.32,n*.8,a,0,n+.26,0,e.head),u(n*.56,.32,n*.56,a,0,n+.54,-.06,e.head);const r=u(.28,.3,.28,a,0,n+.8,-.16,e.head);r.rotation.x=-.4,u(.12,.12,.04,H("#ffd93b",{glow:.6}),0,n+.28,n*.4+.02,e.head);const o=$(0,0,0,e.handR);if(i===0){u(.1,1.75,.1,ct("wood"),0,.28,0,o),u(.26,.36,.26,H("#ffb03a",{glow:1.1}),0,1.3,0,o),u(.14,.14,.14,H("#fff2a0",{glow:1.3}),0,1.3,.1,o);for(const l of[-1,1])u(.06,.3,.06,"#e8b830",l*.16,1.2,0,o)}else if(i===1){u(.11,1.9,.11,ct("metal"),0,.34,0,o);const l=u(.32,.46,.32,H("#3aa8ff",{glow:1.3}),0,1.48,0,o);l.rotation.y=Math.PI/4,u(.18,.26,.18,H("#d4f8ff",{glow:1.5}),0,1.48,0,o);for(const c of[-1,1])u(.07,.36,.07,ct("metal"),c*.2,1.34,0,o)}else u(.11,1.95,.11,ct("gold"),0,.36,0,o),u(.34,.34,.34,H("#ff5ae0",{glow:1.3}),0,1.54,0,o).rotation.set(Math.PI/4,Math.PI/4,0),u(.2,.2,.2,H("#4cf8ff",{glow:1.5}),-.22,1.48,0,o),u(.2,.2,.2,H("#ffe44d",{glow:1.5}),.22,1.48,0,o),u(.16,.16,.16,H("#7cff6b",{glow:1.5}),0,1.84,0,o);return e.weapon=o,e.staff=o,e}function ng(i,t,e){i.rig.rotation.y=0;const n=e<.4?e/.4:1-(e-.4)*.6;i.armR.rotation.x=Un(-.2,-1.3,n),i.staff.rotation.x=Un(0,2.3,n),i.armL.rotation.x=Un(0,-1,n)}function ig(i=0){const t=ct("gold"),e=mn({skin:"#e8b48a",shirt:"#e8b830",sleeve:"#d9a520",pants:"#c8961a",shoes:"#8a6a1a",hands:"#c8961a",headSize:.8,bodyW:.72,face:{pupil:"#5a3a10"}}),n=e.hs;u(n+.1,.2,n+.1,t,0,n+.02,0,e.head),u(.08,n*.9,n+.1,t,-(n/2+.04),n*.5,0,e.head),u(.08,n*.9,n+.1,t,n/2+.04,n*.5,0,e.head),u(n+.1,n,.08,t,0,n*.5,-(n/2+.04),e.head),u(n+.1,.12,.08,t,0,n*.86,n/2+.04,e.head),u(.12,.34,.6,"#ff5a4a",0,n+.24,-.05,e.head),u(.24,.24,.04,H("#ff8a1a",{glow:.5}),0,.36,.22,e.body),u(.76,.1,.44,"#8a5a2a",0,.06,0,e.body);for(const r of[e.armL,e.armR])u(.38,.18,.4,t,0,.02,0,r);const s=$(0,0,0,e.handR);s.rotation.x=-.5,i===0?(u(.11,.11,1,ct("wood"),0,0,.38,s),u(.52,.38,.38,"#b87a38",0,0,.94,s),u(.56,.26,.26,"#e0a85a",0,0,.94,s)):i===1?(u(.13,.13,1.18,ct("metal"),0,0,.48,s),u(.7,.46,.46,t,0,0,1.1,s),u(.74,.34,.34,H("#fff29a",{glow:.6}),0,0,1.1,s)):(u(.14,.14,1.32,t,0,0,.54,s),u(.84,.54,.54,H("#ff7a1a",{glow:1}),0,0,1.24,s),u(.88,.38,.38,H("#ffe854",{glow:1.3}),0,0,1.24,s),u(.42,.42,.64,H("#ffffff",{glow:1.5}),0,0,1.24,s)),e.weapon=s;const a=$(-.1,.05,.05,e.handL);u(.08,.82,.64,t,0,0,0,a),u(.04,.32,.32,H("#ff7a1a",{glow:.4}),-.05,0,0,a);for(const[r,o]of[[.28,0],[-.28,0],[0,.22],[0,-.22]])u(.04,.08,.08,"#ffd93b",-.05,r,o,a);return e.shield=a,e}function sg(i,t,e,n){mr(i,t,e,n),i.armL.rotation.x=-.6}function ag(i,t,e){i.rig.rotation.y=0,i.armL.rotation.x=-1.5,i.armR.rotation.x=-1.5,i.armR.rotation.z=e<.5?Un(0,-.5,e/.5):Un(-.5,0,(e-.5)/.5)}const si=[{id:"knight",name:"Star Knight",weapon:"Iron Sword",desc:"Brave sword slashes that sparkle!",superName:"Star Blade Nova",superType:"nova",style:"melee",speed:6,range:2.5,arc:2.3,dmg:[13,13,24],times:[.32,.32,.46],color:"#3f7fe0",build:Ki(Km),pose:mr,tiers:[{name:"Iron Sword",cost:0,dmgMult:1,rangeBonus:0,perk:"Starter broadsword"},{name:"Crystal Claymore",cost:100,dmgMult:1.28,rangeBonus:.45,perk:"+28% DMG · Longer blade"},{name:"Solar Excalibur",cost:250,dmgMult:1.6,rangeBonus:.7,special:"solarWave",perk:"+60% DMG · Golden slash wave!"}]},{id:"ranger",name:"Forest Ranger",weapon:"Shortbow",desc:"Zips arrows from far away!",superName:"Arrow Rain",superType:"rain",style:"ranged",proj:"arrow",speed:6.4,range:14,dmg:[11,11,9],times:[.28,.28,.42],color:"#3f9a3a",build:Ki(Jm),pose:ag,tiers:[{name:"Shortbow",cost:0,dmgMult:1,rangeBonus:0,perk:"Starter bow"},{name:"Emerald Longbow",cost:100,dmgMult:1.28,rangeBonus:2,perk:"+28% DMG · Faster arrows"},{name:"Starlight Multi-Bow",cost:250,dmgMult:1.5,rangeBonus:3,special:"doubleArrow",perk:"+50% DMG · Double arrows!"}]},{id:"ninja",name:"Turbo Ninja",weapon:"Twin Daggers",desc:"Super-fast double dagger combos!",superName:"Shadow Dash Flurry",superType:"dash",style:"melee",speed:7,range:2.1,arc:2.2,dmg:[8,8,9,16],times:[.18,.18,.18,.36],color:"#7a4fd0",build:Ki(Qm),pose:tg,tiers:[{name:"Twin Daggers",cost:0,dmgMult:1,rangeBonus:0,perk:"Fast dual daggers"},{name:"Neon Plasma Blades",cost:100,dmgMult:1.28,rangeBonus:.4,perk:"+28% DMG · Wider plasma cuts"},{name:"Lightning Katanas",cost:250,dmgMult:1.6,rangeBonus:.65,special:"chainSpark",perk:"+60% DMG · Chain lightning sparks!"}]},{id:"gadget",name:"Gadget Girl",tag:"The Little Girl",weapon:"Starter Wrench",desc:"Bonks baddies with her giant wrench!",superName:"Whirlwind Wrench Spin",superType:"spin",style:"melee",speed:6.2,range:2.4,arc:2.5,dmg:[12,12,22],times:[.3,.3,.45],color:"#e07a3a",build:Ki($m),pose:mr,tiers:[{name:"Starter Wrench",cost:0,dmgMult:1,rangeBonus:0,perk:"Trusty mechanical wrench"},{name:"Turbo Gear-Wrench",cost:100,dmgMult:1.28,rangeBonus:.55,arcBonus:.55,perk:"+28% DMG · Wider swing!"},{name:"Mega Thunder-Spanner",cost:250,dmgMult:1.6,rangeBonus:.75,arcBonus:.65,special:"electricWave",perk:"+60% DMG · Electric spark wave on 3rd hit!"}]},{id:"mage",name:"Ember Mage",weapon:"Amber Staff",desc:"Casts bouncy fire bolts!",superName:"Meteor Sparkle",superType:"meteor",style:"ranged",proj:"firebolt",speed:5.8,range:14,dmg:[14,14,10],times:[.36,.36,.5],color:"#9a4fd0",build:Ki(eg),pose:ng,tiers:[{name:"Amber Staff",cost:0,dmgMult:1,rangeBonus:0,perk:"Starter fire staff"},{name:"Sapphire Crystal Staff",cost:100,dmgMult:1.28,rangeBonus:2,perk:"+28% DMG · Bigger magic splash"},{name:"Rainbow Prism Wand",cost:250,dmgMult:1.58,rangeBonus:3,special:"homingStars",perk:"+58% DMG · Homing rainbow stars!"}]},{id:"paladin",name:"Sun Paladin",weapon:"Bronze Mallet",desc:"Tough golden tank. Big BONKS!",superName:"Sun Shield Slam",superType:"shield",style:"melee",speed:5.6,range:2.6,arc:2.5,armor:.7,dmg:[16,16,30],times:[.4,.4,.55],color:"#e8b830",build:Ki(ig),pose:sg,tiers:[{name:"Bronze Mallet",cost:0,dmgMult:1,rangeBonus:0,perk:"Sturdy hammer & shield"},{name:"Golden War-Hammer",cost:100,dmgMult:1.28,rangeBonus:.45,perk:"+28% DMG · Heavy golden strikes"},{name:"Comet Smasher",cost:250,dmgMult:1.6,rangeBonus:.65,special:"cometRing",perk:"+60% DMG · Mini AoE shockwave ring!"}]}];function dh(i,t,e,n,s,a){const r=[];for(const[o,l]of[[-e,n],[e,n],[-e,-n],[e,-n]]){const c=$(o,t,l,i);u(.15,t,.15,s,0,-t/2,0,c),a&&u(.16,.06,.18,a,0,-t+.03,.01,c),r.push(c)}return r}function uh(i,t,e){const n=e?Math.sin(t*14)*.7:0;i.legs[0].rotation.x=n,i.legs[3].rotation.x=n,i.legs[1].rotation.x=-n,i.legs[2].rotation.x=-n,i.rig.position.y=e?Math.abs(Math.sin(t*14))*.05:0,i.tail&&(i.tail.rotation.y=Math.sin(t*(e?16:7))*.5),i.head&&(i.head.rotation.x=Math.sin(t*2)*.05)}function og(){const i=new It,t=$(0,0,0,i),e=.28,n="#d9a04a";u(.5,.42,.8,n,0,e+.2,0,t),u(.4,.06,.6,"#f0d090",0,e,.02,t);const s=dh(t,e,.16,.26,n,"#f0d090"),a=$(0,e+.32,.4,t),r=.5;u(r,r,r,n,0,r/2,.05,a);const o=$(0,0,.05,a);an(o,r,{mouth:"none",eyeY:.62,pupil:"#2a1a0a"}),u(.26,.18,.16,"#f0d090",0,.15,r/2+.12,a),u(.12,.08,.06,"#2a1a1a",0,.22,r/2+.21,a),u(.1,.1,.04,"#ff7a9a",.02,.04,r/2+.17,a);for(const f of[-1,1]){const d=u(.12,.26,.14,"#9a6430",f*.3,r*.62,.02,a);d.rotation.z=f*.25}u(.52,.08,.3,"#e03a3a",0,.02,.05,a),u(.08,.08,.04,H("#ffd447",{glow:.3}),0,-.04,.22,a);const l=$(0,e+.36,-.38,t),c=u(.1,.1,.34,n,0,.1,-.12,l);c.rotation.x=.8;const h={root:i,rig:t,legs:s,head:a,tail:l};return h.anim=(f,d)=>uh(h,f,d),h}function rg(){const i=new It,t=$(0,0,0,i),e=.26,n="#f0a040",s="#c8742a";u(.42,.36,.7,n,0,e+.18,0,t);for(const f of[-.2,0,.2])u(.44,.06,.08,s,0,e+.34,f,t);u(.34,.05,.5,"#fbe0b8",0,e,.02,t);const a=dh(t,e,.13,.22,n,"#fbe0b8"),r=$(0,e+.28,.34,t),o=.48;u(o,o,o,n,0,o/2,.04,r);const l=$(0,0,.04,r);an(l,o,{mouth:"o",mouthY:.22,pupil:"#2a5a1a",eyeTall:.3}),u(.08,.06,.04,"#ff7a9a",0,o*.36,o/2+.06,r);for(const f of[-1,1])u(.14,.16,.1,n,f*.15,o+.06,.02,r),u(.07,.08,.04,"#ffb0c0",f*.15,o+.04,.08,r),u(.16,.02,.02,"#ffffff",f*.3,o*.32,o/2+.06,r);u(.46,.07,.3,"#3a7ae0",0,.02,.04,r),u(.12,.12,.04,H("#ffd93b",{glow:.6}),0,-.06,.2,r);const c=$(0,e+.3,-.34,t);u(.1,.1,.24,n,0,.05,-.1,c),u(.1,.32,.1,n,0,.26,-.2,c),u(.11,.12,.11,s,0,.44,-.2,c);const h={root:i,rig:t,legs:a,head:r,tail:c};return h.anim=(f,d)=>uh(h,f,d),h}function lg(){const i=new It,t="#8d9289",e="#5aa03a",n=mn({skin:t,shirt:"#7d8279",pants:"#6f746b",shoes:"#5f645b",hands:"#9aa096",headSize:.62,legH:.38,bodyH:.58,bodyW:.86,limbW:.32,face:{glowEyes:"#5ff2d0",mouth:"none"}});u(.7,.12,.66,e,0,.62,0,n.head),u(.3,.2,.08,e,-.1,.3,.22,n.body),u(.36,.14,.38,e,0,.02,0,n.armL),u(.12,.16,.06,"#e85a8a",.12,.7,.2,n.head),n.root.scale.setScalar(.68),i.add(n.root);const s={root:i,rig:n.rig,h:n};return s.anim=(a,r)=>Wn(n,a*.8,r,{lockArms:s.lockArms}),s}function cg(){const i=new It,t=$(0,.55,0,i),e=$(0,0,0,t);u(.62,.5,.62,H("#ff7a1a",{glow:.9}),0,.25,0,e),u(.46,.34,.46,H("#ffae2a",{glow:1}),0,.64,-.02,e),u(.28,.28,.28,H("#ffe060",{glow:1.1}),.04,.92,-.04,e);const n=u(.16,.22,.16,H("#ffe060",{glow:1.1}),-.18,.84,.05,e),s=u(.14,.2,.14,H("#ff9a2a",{glow:1}),.22,.74,-.1,e);u(.4,.14,.4,H("#ff4a1a",{glow:.8}),0,-.05,0,e);const a=$(0,0,0,e);an(a,.62,{pupil:"#4a1400",blushColor:"#ff3a3a",eyeY:.48,mouthY:.2});const r={root:i,rig:t,core:e,tongues:[n,s],fly:!0};return r.anim=o=>{t.position.y=.55+Math.sin(o*3)*.12,e.scale.set(1+Math.sin(o*12)*.04,1+Math.sin(o*9)*.06,1+Math.sin(o*12)*.04),n.position.y=.84+Math.sin(o*10)*.06,s.position.y=.74+Math.sin(o*11+1)*.06},r}function hg(){const i=new It,t=$(0,0,0,i),e="#2a2d3e",n=$(0,.1,0,t);u(.56,.62,.5,e,0,.31,0,n),u(.42,.5,.05,"#f4f6fa",0,.28,.26,n);const s=$(0,.72,.02,t),a=.5;u(a,a,a,e,0,a/2,0,s),u(a*.8,a*.55,.03,"#f4f6fa",0,a*.45,a/2+.002,s),an(s,a,{mouth:"none",eyeY:.55,pupil:"#1a2a4a"}),u(.18,.1,.16,"#ff9a1a",0,a*.3,a/2+.08,s),u(.6,.1,.54,H("#3ab0ff"),0,0,0,s),u(.12,.3,.06,"#3ab0ff",.18,-.14,.27,s);const r=[];for(const h of[-1,1]){const f=$(h*.3,.62,0,t);u(.08,.4,.24,e,h*.03,-.18,0,f),f.rotation.z=h*.2,r.push(f)}const o=[];for(const h of[-1,1])o.push(u(.18,.08,.22,"#ff9a1a",h*.14,.04,.08,t));const l=u(.18,.18,.18,"#ffffff",.04,-.4,.06,r[1]),c={root:i,rig:t,head:s,flippers:r,body:n,ball:l};return c.anim=(h,f)=>{const d=f?Math.sin(h*14):0;t.rotation.z=d*.12,t.position.y=f?Math.abs(d)*.04:0,r[0].rotation.z=-.2-(f?Math.abs(d)*.5:Math.sin(h*2)*.05),r[1].rotation.z=.2+(f?Math.abs(d)*.5:Math.sin(h*2)*.05)},c}function fg(){const i=new It,t=$(0,.45,0,i),e="#4fbf5a",n="#d4f08a";u(.48,.44,.66,e,0,.22,0,t),u(.36,.3,.05,n,0,.18,.33,t);for(const f of[-.2,.05])u(.1,.1,.12,"#ff9a3a",0,.48,f,t);const s=[];for(const[f,d]of[[-.16,.18],[.16,.18],[-.16,-.18],[.16,-.18]]){const p=$(f,.04,d,t);u(.14,.22,.14,e,0,-.1,0,p),s.push(p)}const a=$(0,.36,.34,t),r=.5;u(r,r,r,e,0,r/2,.02,a);const o=$(0,0,.02,a);an(o,r,{mouth:"smile",eyeY:.6,mouthY:.18,pupil:"#2a4a0a"}),u(.3,.16,.14,e,0,.12,r/2+.08,a);for(const f of[-1,1]){u(.04,.04,.02,"#1a3a1a",f*.07,.16,r/2+.16,a);const d=u(.08,.2,.08,"#fff2c8",f*.14,r+.08,-.06,a);d.rotation.x=-.4}const l=[];for(const f of[-1,1]){const d=$(f*.22,.42,-.02,t);u(.5,.05,.36,"#3a9a4a",f*.25,0,0,d),u(.4,.04,.28,"#8ae07a",f*.3,-.03,-.04,d),l.push(d)}const c=$(0,.2,-.32,t);u(.2,.2,.3,e,0,0,-.12,c),u(.14,.14,.26,e,0,.06,-.36,c),u(.12,.12,.08,"#ff9a3a",0,.1,-.52,c);const h={root:i,rig:t,head:a,wings:l,tail:c,legs:s,fly:!0};return h.anim=f=>{t.position.y=.55+Math.sin(f*4)*.1,l[0].rotation.z=.3+Math.sin(f*16)*.6,l[1].rotation.z=-.3-Math.sin(f*16)*.6,c.rotation.y=Math.sin(f*5)*.4;for(const d of s)d.rotation.x=.3},h}const bi=[{id:"dog",name:"Loyal Dog",desc:"Lunge bite with big knockback!",attack:"lunge",range:1.5,cd:1,dmg:10,speed:7.5,power:"Rapid lunges",colors:["#d9a04a","#f0d090"],build:og},{id:"cat",name:"Star Cat",desc:"Pounces for lucky critical hits!",attack:"pounce",range:1.4,cd:.9,dmg:8,speed:8,power:"Every hit crits",colors:["#f0a040","#fbe0b8"],build:rg},{id:"golem",name:"Mini Golem",desc:"Ground THUMP hits everyone nearby!",attack:"thump",range:1.8,cd:1.6,dmg:9,speed:5.5,power:"Mega thump",colors:["#8d9289","#5aa03a"],build:lg},{id:"wisp",name:"Blaze Wisp",desc:"Throws flame orbs from range!",attack:"orb",range:7,cd:1.2,dmg:9,speed:6.5,power:"Triple orbs",colors:["#ff7a1a","#ffe060"],build:cg},{id:"penguin",name:"Frost Penguin",desc:"Snowballs slow enemies down!",attack:"snowball",range:7,cd:1.1,dmg:6,speed:6,power:"Freeze blast",colors:["#ffffff","#3ab0ff"],build:hg},{id:"dragon",name:"Baby Dragon",desc:"Short rainbow breath cone!",attack:"breath",range:3.2,cd:1.8,dmg:3,speed:7,power:"Mega rainbow",colors:["#4fbf5a","#d4f08a"],build:fg}];function Le(i,t,e){const n=Math.sin(i*12.9898+t*78.233+e*37.719)*43758.5453;return n-Math.floor(n)}const La=new ae,dc=new ms,uc=new y,pc=new y;function Qi(i,{castShadow:t=!1,receiveShadow:e=!0}={}){var a;const n={};for(const r of i)(n[a=r.t]||(n[a]=[])).push(r);const s=new It;for(const[r,o]of Object.entries(n)){const l=r==="grass"?Hm():ct(r),c=new Dr(Fr(1,1,1),l,o.length);o.forEach((h,f)=>{La.makeTranslation(h.x,h.y,h.z),c.setMatrixAt(f,La)}),c.castShadow=t,c.receiveShadow=e,s.add(c)}return s}function ph(i,{castShadow:t=!1}={}){const e=new xs({color:16777215}),n=new Dr(Fr(1,1,1),e,Math.max(1,i.length)),s=new kt;return i.forEach((a,r)=>{pc.set(a.x,a.y,a.z),dc.setFromEuler(new un(0,a.ry||0,0)),uc.set(a.sx,a.sy,a.sz),La.compose(pc,dc,uc),n.setMatrixAt(r,La),n.setColorAt(r,s.set(a.c))}),n.castShadow=t,n.receiveShadow=!0,n}function Or(i=!1){const t=new It;i?(u(.7,1.2,.7,ct("stoneBrick"),0,.6,0,t),u(.85,.2,.85,ct("mossStone"),0,1.3,0,t)):(u(.2,1.3,.2,ct("wood"),0,.65,0,t),u(.34,.2,.34,"#4a3a2a",0,1.35,0,t));const n=$(0,1.6,0,t),s=u(i?.4:.26,i?.4:.3,i?.4:.26,H("#ff8a1a",{glow:1.2,flat:!0}),0,0,0,n),a=u(i?.24:.14,i?.3:.2,i?.24:.14,H("#ffe060",{glow:1.3,flat:!0}),0,i?.22:.15,0,n);return s.castShadow=a.castShadow=!1,{group:t,flame:n}}function mc(i,t=1){const e=new It,n=2.6+Math.floor(i()*2)*.6;u(.7,n,.7,ct("wood"),0,n/2,0,e);const s=ct("leaves");u(2.8,1.6,2.8,s,0,n+.3,0,e),u(2,1,2,s,0,n+1.4,0,e),u(1,.7,1,s,.3,n+2.1,-.2,e);for(let a=0;a<4;a++){const r=i()*Math.PI*2;u(.8,.8,.8,s,Math.cos(r)*1.4,n+i()*.8,Math.sin(r)*1.4,e)}return i()<.5&&u(.25,.25,.25,"#ff4a5a",1.2,n-.2,.9,e),e.scale.setScalar(t),e}function Hr(i){const t=new It,e=H("#ffffff",{flat:!0}),n=3+Math.floor(i()*4);for(let s=0;s<n;s++){const a=2+i()*3,r=1.5+i()*2.5,o=u(a,.8+i()*.8,r,e,(s-n/2)*1.6+i(),i()*.6,i()*1.5-.75,t);o.castShadow=!1}return t}function dg(){const i=new It,t=ct("gold");u(2.4,1.2,1.5,t,0,.6,0,i);for(const s of[-.8,.8])u(.22,1.26,1.56,"#8a5a2a",s,.6,0,i);u(2.46,.14,1.56,"#8a5a2a",0,.1,0,i);const e=$(0,1.2,-.75,i);u(2.4,.55,1.5,t,0,.27,.75,e),u(2,.25,1.2,t,0,.62,.75,e);for(const s of[-.8,.8])u(.22,.86,1.56,"#8a5a2a",s,.4,.75,e);u(.4,.46,.14,"#e6ebef",0,-.05,1.52,e),u(.18,.18,.06,H("#ff3b5c",{glow:.8}),0,-.05,1.6,e);const n=u(2.2,.1,1.3,H("#fff2a0",{glow:2,flat:!0}),0,1.15,0,i);return n.visible=!1,{group:i,lid:e,glow:n}}function Gr(i,t,e="#cfeaff",n=45,s=110){i.background=t,i.fog=new Pr(e,n,s)}function ug(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}function pg(i){const e=new fi(128,128),n=new Xe(34,1,.1,30),s=new Lr;s.add(new ka("#ffffff","#8ab0d0",1.6));const a=new za("#fff4d8",2);a.position.set(3,5,6),s.add(a);const r=document.createElement("canvas");r.width=r.height=128;const o=r.getContext("2d"),l=new Uint8Array(16384*4),c={};function h(f,d,p,_,x){s.background=new kt(p),s.add(d),n.position.set(..._),n.lookAt(...x),i.setRenderTarget(e),i.render(s,n),i.readRenderTargetPixels(e,0,0,128,128,l),i.setRenderTarget(null),s.remove(d);const g=o.createImageData(128,128);for(let m=0;m<128;m++){const A=(127-m)*128*4,R=m*128*4;g.data.set(l.subarray(A,A+512),R)}o.putImageData(g,0,0),c[f]=r.toDataURL("image/png")}for(const f of si){const d=f.build();d.root.rotation.y=.25,h("hero:"+f.id,d.root,"#5eb8ff",[0,1.85,2.9],[0,1.48,0])}for(const f of bi){const d=f.build();d.root.rotation.y=.35;const p=f.id==="wisp"||f.id==="dragon"?.9:.62;h("pet:"+f.id,d.root,"#ffd98a",[0,p+.55,2.35],[0,p,0])}return e.dispose(),c}class mg{constructor(t,e,n){this.canvas=t,this.portraits=e,this.onStart=n,this.heroIdx=3,this.petIdx=0,this.islandId=1,this.time=0,this.active=!1,this.scene=new Lr,Gr(this.scene,Br("#49a8ff","#dff4ff"),"#cfeaff",30,85),this.camera=new Xe(38,window.innerWidth/window.innerHeight,.5,120),this.camera.position.set(0,5.4,15.6),this.camera.lookAt(0,1.2,.3),this.scene.add(new ka("#e4f5ff","#6a8a4a",1.45));const s=new za("#fff2d6",2.2);s.position.set(-8,16,12),s.castShadow=!0,s.shadow.mapSize.set(1024,1024);const a=s.shadow.camera;a.left=-14,a.right=14,a.top=12,a.bottom=-12,s.shadow.bias=-.001,this.scene.add(s),this.stage=new It,this.scene.add(this.stage),this._buildStage(),this._buildRoster(),this._bindUI(),this._updateSelection(!1)}_buildStage(){const t=ug(777),e=[];for(let s=-8;s<=8;s++)for(let a=-3;a<=0;a++){const r=Math.abs(s)===8;e.push({x:s,y:.5,z:a,t:r?"grass":a===0?"stoneBrick":"path"}),e.push({x:s,y:-.5,z:a,t:r?"dirt":"stoneBrick"}),Math.abs(s)<=7&&e.push({x:s,y:-1.5,z:a,t:"dirt"}),Math.abs(s)<=6&&a>=-2&&e.push({x:s,y:-2.5,z:a,t:"stone"}),Math.abs(s)<=4&&a===-1&&e.push({x:s,y:-3.5,z:a,t:"stone"})}for(let s=-7;s<=7;s++)for(let a=1;a<=4;a++){if(Math.abs(s)===7&&a===4)continue;const r=Math.abs(s)>=6||a===4;e.push({x:s,y:-.5,z:a,t:r?"grass":"mossStone"}),Math.abs(s)<=6&&a<=3&&e.push({x:s,y:-1.5,z:a,t:"dirt"}),Math.abs(s)<=5&&a<=2&&e.push({x:s,y:-2.5,z:a,t:"stone"})}this.stage.add(Qi(e,{castShadow:!1,receiveShadow:!0})),this.torches=[];for(const s of[-1,1]){const a=Or(!0);a.group.position.set(s*7.8,1,.2),this.stage.add(a.group),this.torches.push({flame:a.flame,seed:s*3.1})}this.floaters=[];const n=[[-6.5,4.4,-1.5,"star"],[6.5,4.1,-1.2,"star"],[-7.2,2.8,.2,"heart"],[7.2,3,.4,"heart"],[-3.5,4.6,-2,"heart"],[4.2,4.8,-1.8,"star"]];for(const[s,a,r,o]of n){const l=new Xs({map:zr(o),transparent:!0}),c=new Na(l);c.position.set(s,a,r),c.scale.setScalar(.55),this.stage.add(c),this.floaters.push({sp:c,baseY:a,phase:s+r})}this.clouds=[];for(let s=0;s<10;s++){const a=Hr(t);a.position.set((t()-.5)*44,1+t()*8,-10-t()*18),a.userData.speed=.35+t()*.45,this.scene.add(a),this.clouds.push(a)}}_buildRoster(){this.heroSlots=[],this.petSlots=[],this.pickables=[];const t=2.4;si.forEach((s,a)=>{const r=(a-(si.length-1)/2)*t,o=-1.45,l=1,c=new It;c.position.set(r,l,o),u(1.5,.22,1.5,ct("stoneBrick"),0,.11,0,c);const h=new se({color:"#ffd93b",transparent:!0,opacity:0,side:ge}),f=new Ot(new sn(.85,1.06,28),h);f.rotation.x=-Math.PI/2,f.position.y=.24,c.add(f),this.stage.add(c);const d=s.build(ie.getEquippedShopWeapon(),ie.getEquippedArmor());d.root.position.set(r,l+.22,o),this.stage.add(d.root);const p=new Ot(new ke(1.7,2.7,1.7),new se({visible:!1}));p.position.set(r,l+1.35,o),p.userData={row:"hero",index:a},this.stage.add(p),this.pickables.push(p),this.heroSlots.push({def:s,model:d,ped:c,ring:f,ringMat:h,baseY:l+.22,x:r,z:o})});const e=2.15,n=["#e0c286","#f2a944","#9aa096","#ff8a3a","#bfe8ff","#7ac74f"];bi.forEach((s,a)=>{const r=(a-(bi.length-1)/2)*e,o=2.35,l=0,c=new It;c.position.set(r,l,o),u(1.4,.26,1.4,H(n[a]),0,.13,0,c);const h=new se({color:"#6be4ff",transparent:!0,opacity:0,side:ge}),f=new Ot(new sn(.76,.96,28),h);f.rotation.x=-Math.PI/2,f.position.y=.28,c.add(f),this.stage.add(c);const d=s.build();d.root.position.set(r,l+.26,o),this.stage.add(d.root);const p=new Ot(new ke(1.5,1.9,1.5),new se({visible:!1}));p.position.set(r,l+.95,o),p.userData={row:"pet",index:a},this.stage.add(p),this.pickables.push(p),this.petSlots.push({def:s,model:d,ped:c,ring:f,ringMat:h,baseY:l+.26,x:r,z:o})}),this.heroGlow=new ic("#ffe79a",10,6),this.stage.add(this.heroGlow),this.petGlow=new ic("#8ceaff",8,5),this.stage.add(this.petGlow)}_bindUI(){this.ui=document.getElementById("select-ui"),this.labelsEl=document.getElementById("select-labels"),this.heroCard=document.getElementById("hero-card"),this.petCard=document.getElementById("pet-card"),this.startBtn=document.getElementById("start-btn"),this.labelsEl.innerHTML="",this.labelEls=[];for(const[t,e]of[["hero",this.heroSlots],["pet",this.petSlots]])e.forEach((n,s)=>{const a=document.createElement("button");a.className="stage-tag",a.type="button",a.innerHTML=`<span>${n.def.name}</span>${n.def.tag?`<small>(${n.def.tag})</small>`:""}`,a.addEventListener("click",()=>{st.unlock(),t==="hero"?this.heroIdx=s:this.petIdx=s,this._updateSelection(!0)}),this.labelsEl.appendChild(a),this.labelEls.push({el:a,row:t,idx:s,slot:n})});this.ui.querySelectorAll(".arrow").forEach(t=>{t.addEventListener("click",()=>{st.unlock();const e=t.dataset.row,n=Number(t.dataset.dir);e==="hero"?this.heroIdx=(this.heroIdx+n+si.length)%si.length:this.petIdx=(this.petIdx+n+bi.length)%bi.length,this._updateSelection(!0)})}),this.islandPills=Array.from(document.querySelectorAll("#island-bar .island-pill")),this.islandPills.forEach(t=>{t.addEventListener("click",()=>{st.unlock();const e=Number(t.dataset.island);if(t.classList.contains("locked")){st.play("hurt"),t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake");return}this.setIsland(e,!0)})}),this.startBtn.addEventListener("click",()=>{st.unlock(),st.play("wave"),this.onStart(si[this.heroIdx],bi[this.petIdx],this.islandId)}),this.raycaster=new oh,this.pointer=new Nt,this._onPointerDown=t=>{if(!this.active)return;const e=this.canvas.getBoundingClientRect();this.pointer.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.raycaster.setFromCamera(this.pointer,this.camera);const n=this.raycaster.intersectObjects(this.pickables,!1);if(n.length>0){st.unlock();const{row:s,index:a}=n[0].object.userData;s==="hero"?this.heroIdx=a:this.petIdx=a,this._updateSelection(!0)}},this.canvas.addEventListener("pointerdown",this._onPointerDown)}_updateSelection(t=!0){t&&st.play("click");const e=si[this.heroIdx],n=bi[this.petIdx];this.heroCard.querySelector(".pick-portrait").src=this.portraits["hero:"+e.id],this.heroCard.querySelector(".pick-name").textContent=e.name+(e.tag?` (${e.tag})`:""),this.heroCard.querySelector(".pick-desc").textContent=e.desc,this.heroCard.querySelector(".pick-super").textContent=`★ Super: ${e.superName}`,this.petCard.querySelector(".pick-portrait").src=this.portraits["pet:"+n.id],this.petCard.querySelector(".pick-name").textContent=n.name,this.petCard.querySelector(".pick-desc").textContent=n.desc,this.petCard.querySelector(".pick-super").textContent=`⚡ Boost: ${n.power}`;const s=this.heroSlots[this.heroIdx],a=this.petSlots[this.petIdx];this.heroGlow.position.set(s.x,s.baseY+1.8,s.z+.8),this.petGlow.position.set(a.x,a.baseY+1.2,a.z+.8);for(const r of this.labelEls){const o=r.row==="hero"&&r.idx===this.heroIdx||r.row==="pet"&&r.idx===this.petIdx;r.el.classList.toggle("selected",o)}}refreshHeroGear(t){const e=this.heroSlots.find(a=>a.def.id===t);if(!e)return;const n=e.model.root.rotation.y,s=e.model.root.scale.clone();this.stage.remove(e.model.root),e.model=e.def.build(ie.getEquippedShopWeapon(),ie.getEquippedArmor()),e.model.root.position.set(e.x,e.baseY,e.z),e.model.root.rotation.y=n,e.model.root.scale.copy(s),this.stage.add(e.model.root),this._updateSelection(!1)}refreshAllGear(){for(const t of this.heroSlots)this.refreshHeroGear(t.def.id)}get selectedHeroId(){return si[this.heroIdx].id}setIsland(t,e=!1){this.islandId=t,e&&st.play("click"),this.islandPills&&this.islandPills.forEach(n=>n.classList.toggle("active",Number(n.dataset.island)===t))}show(){this.active=!0,this.ui.classList.remove("hidden"),this.resize(window.innerWidth,window.innerHeight)}hide(){this.active=!1,this.ui.classList.add("hidden")}resize(t,e){const n=t/Math.max(1,e);this.camera.aspect=n;const s=n<1.15?1.15/Math.max(.5,n):1;this.camera.fov=Math.min(58,36+(s-1)*14),this.camDist=14.8*Math.min(1.55,.88+s*.16),this.camera.updateProjectionMatrix()}update(t){this.time+=t;const e=this.time,n=Math.sin(e*.35)*.14,s=this.camDist||15.2,a=this.camera.aspect<1.15?(this.heroSlots[this.heroIdx].x+this.petSlots[this.petIdx].x)*.32:0;this.panX=(this.panX??0)+(a-(this.panX??0))*Math.min(1,t*6),this.camera.position.set(this.panX+Math.sin(n)*s,5.1+Math.sin(e*.5)*.2,Math.cos(n)*s),this.camera.lookAt(this.panX,1.1,.25),this.heroSlots.forEach((c,h)=>{const f=h===this.heroIdx;Wn(c.model,e+h*.7,f),c.model.armorAnim&&c.model.armorAnim(t,e+h*.7,f,null),c.model.weaponAnim&&c.model.weaponAnim(t),f?(c.model.root.rotation.y+=t*1.15,c.model.root.scale.lerp(new y(1.16,1.16,1.16),Math.min(1,t*8)),c.ringMat.opacity=.85+Math.sin(e*6)*.15,c.ring.rotation.z=e*1.2):(c.model.root.rotation.y+=(0-c.model.root.rotation.y)*Math.min(1,t*6),c.model.root.scale.lerp(new y(.95,.95,.95),Math.min(1,t*8)),c.ringMat.opacity=0)}),this.petSlots.forEach((c,h)=>{const f=h===this.petIdx;c.model.anim(e+h*.9,f),f?(c.model.root.rotation.y+=t*1.3,c.model.root.scale.lerp(new y(1.18,1.18,1.18),Math.min(1,t*8)),c.ringMat.opacity=.85+Math.sin(e*6)*.15,c.ring.rotation.z=-e*1.4):(c.model.root.rotation.y+=(0-c.model.root.rotation.y)*Math.min(1,t*6),c.model.root.scale.lerp(new y(.94,.94,.94),Math.min(1,t*8)),c.ringMat.opacity=0)});for(const c of this.torches){const h=1+Math.sin(e*14+c.seed)*.14;c.flame.scale.set(h,1+(h-1)*2,h)}for(const c of this.floaters)c.sp.position.y=c.baseY+Math.sin(e*2.3+c.phase)*.22;for(const c of this.clouds)c.position.x+=c.userData.speed*t,c.position.x>26&&(c.position.x=-26);const r=window.innerWidth,o=window.innerHeight,l=new y;for(const c of this.labelEls){const h=c.slot;l.set(h.x,h.baseY-.12,h.z+.82),l.project(this.camera);const f=(l.x*.5+.5)*r,d=(-l.y*.5+.5)*o;c.el.style.transform=`translate(-50%, -50%) translate(${f.toFixed(1)}px, ${d.toFixed(1)}px)`}}}function gg(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}const Ze={x:0,z:-3},Ue={x:0,z:-44},en={x:0,z:-86};function Gn(i,t,e,n,s,a=0,r=1){const o=(i-e)/1.15,l=t-n,c=Math.atan2(l,o),h=s+2.2*Math.sin(c*3+r)+1.2*Math.sin(c*5+r*2)-a;return Math.hypot(o,l)<h}function gc(i,t){return Math.abs(i)<=3&&t>=12&&t<=22}function _g(i,t){return Math.abs(i)<=4&&t<=-18&&t>=-30}function xg(i,t){return Math.abs(i)<=4&&t<=-58&&t>=-71}function vg(i,{mobile:t=!1}={}){const e=gg(1337),n=new It;i.add(n),Gr(i,Br("#4fa8ff","#dff4ff"),"#d6efff",75,195);const s=new ka("#d8f0ff","#6a8a4a",1.45);i.add(s);const a=new za("#fff1d6",2.4);a.position.set(-14,30,12),a.target.position.set(0,0,-2),a.castShadow=!0,a.shadow.mapSize.set(t?1024:2048,t?1024:2048);const r=a.shadow.camera;r.left=-32,r.right=32,r.top=32,r.bottom=-32,r.near=1,r.far=90,a.shadow.bias=-8e-4,a.shadow.normalBias=.03,i.add(a,a.target);const o=new Set,l=new Set,c=[],h=[],f=(E,U)=>E+","+U;for(let E=-28;E<=28;E++)for(let U=-108;U<=24;U++){const X=Gn(E,U,Ze.x,Ze.z,19,0,1),Q=Gn(E,U,Ue.x,Ue.z,17.5,0,2.7),ot=Gn(E,U,en.x,en.z,18.5,0,4.3),Lt=gc(E,U),K=_g(E,U),tt=xg(E,U);if(!X&&!Q&&!ot&&!Lt&&!K&&!tt)continue;o.add(f(E,U));const ht=Math.hypot(E-Ze.x,U-Ze.z),ft=Math.hypot(E-Ue.x,U-Ue.z),wt=Math.hypot(E-en.x,U-en.z);let Rt="grass";const Vt=K||tt||Lt||ht<9||ft<9.5||wt<11.2||Math.abs(E)<=2&&U<=22&&U>=-98||Math.abs(U-Ze.z)<=1&&Math.abs(E)<16||Math.abs(U-Ue.z)<=1&&Math.abs(E)<15||Math.abs(U-en.z)<=1&&Math.abs(E)<16;K||tt?(Rt=Math.abs(E)===4?"stoneBrick":Le(E,2,U)<.25?"mossStone":"path",l.add(f(E,U))):Vt&&Le(E,0,U)>.05&&(ot&&Math.abs(wt-9.8)<.95?Rt="gold":Q&&Math.abs(ft-8.2)<.85?Rt="metal":Rt=Le(E,1,U)<.28?"mossStone":"path",l.add(f(E,U))),c.push({x:E,y:-.5,z:U,t:Rt});const he=X||Q||ot,Xt=he?7:2;for(let Wt=1;Wt<=Xt;Wt++){let z=!1;if(X?z=Gn(E,U,Ze.x,Ze.z,19,Wt*2.5+Le(E,Wt,U)*1.6,1):Q?z=Gn(E,U,Ue.x,Ue.z,17.5,Wt*2.5+Le(E,Wt,U)*1.6,2.7):ot?z=Gn(E,U,en.x,en.z,18.5,Wt*2.5+Le(E,Wt,U)*1.6,4.3):z=Wt<=(K||tt?1:2),!z)break;const qe=K||tt?"stoneBrick":Wt===1||Wt<4&&Le(E,Wt,U)<.5?"dirt":"stone";c.push({x:E,y:-.5-Wt,z:U,t:qe})}if(he&&Le(E,5,U)<.14&&(X&&!Gn(E,U,Ze.x,Ze.z,19,1.4,1)||Q&&!Gn(E,U,Ue.x,Ue.z,17.5,1.4,2.7)||ot&&!Gn(E,U,en.x,en.z,18.5,1.4,4.3))){const z=1.4+Le(E,6,U)*3.2;h.push({x:E,y:-1-z/2,z:U,sx:.16,sy:z,sz:.16,c:"#3f8a2f"})}}n.add(Qi(c));const d=[],p=[];for(let E=0;E<8;E++){const U=E/8*Math.PI*2+.39,X=Math.round(Ze.x+Math.cos(U)*12.2),Q=Math.round(Ze.z+Math.sin(U)*12.2);if(Math.abs(X)<=4||Math.abs(Q-Ze.z)<=2)continue;const ot=1+Math.floor(Le(E,2,3)*3);for(let Lt=0;Lt<ot;Lt++)p.push({x:X,y:.5+Lt,z:Q,t:Lt===ot-1?"mossStone":"stoneBrick"});d.push({x:X,z:Q,r:.72})}for(const E of[-3,3]){for(let U=0;U<4;U++)p.push({x:E,y:.5+U,z:17,t:U===1?"mossStone":"stoneBrick"});d.push({x:E,z:17,r:.7})}for(let E=-3;E<=3;E++)p.push({x:E,y:4.5,z:17,t:"stoneBrick"});u(2,1.1,.06,"#d65a1e",0,3.4,17.45,n).castShadow=!1,u(.6,.6,.07,"#f4b956",0,3.45,17.47,n).castShadow=!1;for(const E of[-20,-28,-60,-68])for(const U of[-4,4])p.push({x:U,y:.5,z:E,t:"stoneBrick"}),p.push({x:U,y:1.5,z:E,t:E<-50?"gold":"mossStone"}),d.push({x:U,z:E,r:.6});for(const[E,U]of[[-30,"#3668c4"],[-71,"#6a38b8"]]){for(const X of[-4,4]){for(let Q=0;Q<4;Q++)p.push({x:X,y:.5+Q,z:E,t:Q===3?"gold":"stoneBrick"});d.push({x:X,z:E,r:.7})}for(let X=-4;X<=4;X++)p.push({x:X,y:4.5,z:E,t:E<-50?"gold":"stoneBrick"});u(2.4,1.2,.08,U,0,3.4,E+.45,n).castShadow=!1,u(.7,.7,.1,"#ffd93b",0,3.45,E+.48,n).castShadow=!1}for(let E=0;E<8;E++){const U=E/8*Math.PI*2+.39,X=Math.round(Ue.x+Math.cos(U)*12.2),Q=Math.round(Ue.z+Math.sin(U)*12.2);if(!(Math.abs(X)<=4||Math.abs(Q-Ue.z)<=2)){for(let ot=0;ot<2;ot++)p.push({x:X,y:.5+ot,z:Q,t:ot===1?"metal":"stoneBrick"});d.push({x:X,z:Q,r:.72})}}const _=[];for(const[E,U,X]of[[-6,Ue.z-3.5,2],[6.2,Ue.z+3.5,1.8],[0,Ue.z,2.8]]){const Q=new It;Q.position.set(E,.03,U);for(let ot=0;ot<3;ot++){const Lt=u(X,.06,X,ot%2?"#b88830":"#d8a642",0,0,0,Q);Lt.rotation.y=ot*Math.PI/6,Lt.castShadow=!1}u(X*.4,.08,X*.4,"#4a4e5a",0,.01,0,Q).castShadow=!1,n.add(Q),_.push(Q)}for(let E=0;E<8;E++){const U=E/8*Math.PI*2+.39,X=Math.round(en.x+Math.cos(U)*13.5),Q=Math.round(en.z+Math.sin(U)*13.5);if(!(Math.abs(X)<=4)){for(let ot=0;ot<3;ot++)p.push({x:X,y:.5+ot,z:Q,t:ot===2?"gold":"stoneBrick"});d.push({x:X,z:Q,r:.72})}}n.add(Qi(p,{castShadow:!0}));const x=[[-16,-9],[16,-9],[-14,9],[15,8],[-19,-2],[19,-3],[-12,13],[12,13],[-15,-38],[15,-38],[-16,-50],[16,-50],[-13,-34],[13,-54],[-17,-80],[17,-80],[-17,-92],[17,-92],[-10,-99],[10,-99],[0,-101]];for(const[E,U]of x){if(!o.has(f(E,U))||l.has(f(E,U)))continue;const X=mc(e,1+e()*.25);X.position.set(E,0,U),X.rotation.y=Math.floor(e()*4)*(Math.PI/2),n.add(X),d.push({x:E,z:U,r:.8})}const g=[],m=[[-3.5,13,!1],[3.5,13,!1],[-8.5,-11,!1],[8.5,-11,!1],[-9,4,!1],[9,4,!1],[-3.6,-24,!1],[3.6,-24,!1],[-9,-37,!0],[9,-37,!0],[-9,-51,!0],[9,-51,!0],[-3.6,-64,!1],[3.6,-64,!1],[-10,-77,!0],[10,-77,!0],[-10,-95,!0],[10,-95,!0]];for(const[E,U,X]of m){const Q=Or(X);Q.group.position.set(E,0,U),n.add(Q.group),d.push({x:E,z:U,r:X?.45:.32}),g.push({flame:Q.flame,seed:e()*10})}const A=["#ff4f6b","#ffd93b","#ff8af0","#6bbcff","#ffffff","#ff9a3b"],R=(E,U)=>d.some(X=>Math.hypot(X.x-E,X.z-U)<X.r+.5);for(let E=0;E<1100;E++){const U=Math.round((e()-.5)*52),X=Math.round(-106+e()*128);if(!o.has(f(U,X))||l.has(f(U,X))||gc(U,X))continue;const Q=U+(e()-.5)*.7,ot=X+(e()-.5)*.7;if(R(Q,ot))continue;const Lt=e();if(Lt<.34){const K=A[Math.floor(e()*A.length)];h.push({x:Q,y:.15,z:ot,sx:.06,sy:.3,sz:.06,c:"#3a8a2a"}),h.push({x:Q,y:.34,z:ot,sx:.18,sy:.12,sz:.18,c:K,ry:e()}),h.push({x:Q,y:.34,z:ot,sx:.08,sy:.13,sz:.08,c:"#ffe14d"})}else if(Lt<.9)for(let K=0;K<2;K++){const tt=.18+e()*.22;h.push({x:Q+(e()-.5)*.28,y:tt/2,z:ot+(e()-.5)*.28,sx:.08,sy:tt,sz:.08,c:e()<.5?"#4caf3f":"#6fcf44"})}else h.push({x:Q,y:.12,z:ot,sx:.08,sy:.24,sz:.08,c:"#f4efe1"}),h.push({x:Q,y:.28,z:ot,sx:.28,sy:.12,sz:.28,c:"#e83a3a"})}n.add(ph(h));const S=[[-46,-6,-12],[48,-8,-42],[-45,-7,-76],[46,-5,-92],[0,-10,-128]];for(const[E,U,X]of S){const Q=[];for(let K=-4;K<=4;K++)for(let tt=-4;tt<=4;tt++)if(!(Math.hypot(K,tt)>4.2)){Q.push({x:K,y:-.5,z:tt,t:"grass"});for(let ht=1;ht<5;ht++)Math.hypot(K,tt)<4.2-ht&&Q.push({x:K,y:-.5-ht,z:tt,t:ht===1?"dirt":"stone"})}const ot=Qi(Q,{receiveShadow:!1});ot.position.set(E,U,X);const Lt=mc(e,.95);Lt.position.set(1,0,-1),ot.add(Lt),n.add(ot)}const O=[];for(let E=0;E<24;E++){const U=Hr(e);U.position.set((e()-.5)*110,-14+e()*8,-115+e()*140),U.userData.speed=.4+e()*.6,n.add(U),O.push(U)}const L=(E,U)=>o.has(f(Math.round(E),Math.round(U))),D=(E,U,X)=>{for(const Q of d)if(Math.hypot(Q.x-E,Q.z-U)<Q.r+X)return!0;return!1},N=(E,U,X=.4)=>L(E-X,U-X)&&L(E+X,U-X)&&L(E-X,U+X)&&L(E+X,U+X),w=E=>E.filter(([U,X])=>N(U,X,.7)&&!D(U,X,.7)).map(([U,X])=>new y(U,0,X)),M=[{name:"ZONE 1 · MOSSY RUINS",center:new y(Ze.x,0,Ze.z),checkpoint:new y(0,0,19),bossSpawn:new y(0,0,-6),spawns:w([[-9,-11],[9,-11],[-12,-3],[12,-3],[0,-13],[-10,4],[10,4],[-5,-9],[5,-9]])},{name:"ZONE 2 · CLOCKWORK COURTYARD",center:new y(Ue.x,0,Ue.z),checkpoint:new y(0,0,-25),bossSpawn:new y(0,0,-47),spawns:w([[-9,-39],[9,-39],[-11,-45],[11,-45],[-8,-51],[8,-51],[0,-52],[-6,-44],[6,-44]])},{name:"ZONE 3 · SUN CROWN ARENA",center:new y(en.x,0,en.z),checkpoint:new y(0,0,-65),bossSpawn:new y(0,0,-89),spawns:w([[-10,-81],[10,-81],[-12,-87],[12,-87],[-9,-93],[9,-93],[0,-94]])}],P=[{zMin:-31,zMax:-17,centerX:0},{zMin:-72,zMax:-57,centerX:0}];let q=!1;const C=new It;C.visible=!1;const I=[];for(let E=-104;E>=-118;E--)for(let U=-3;U<=3;U++)I.push({x:U,y:-.5,z:E,t:Math.abs(U)===3?"cyanCrystal":"mossyCrypt"});C.add(Qi(I));const V=new se({color:"#4cf8ff",transparent:!0,opacity:.78,side:ge}),G=new Ot(new sn(1.5,2.3,32),V);G.rotation.x=-Math.PI/2,G.position.set(0,.14,-115),C.add(G);for(const E of[-3,3])u(.9,3.6,.9,ct("mossyCrypt"),E,1.8,-116,C),u(.5,.8,.5,H("#4cf8ff",{glow:1.4}),E,4,-116,C);u(7.2,.9,.9,ct("mossyCrypt"),0,4,-116,C),n.add(C);const j=()=>{if(!q){q=!0,C.visible=!0;for(let E=-104;E>=-118;E--)for(let U=-3;U<=3;U++)o.add(f(U,E))}};return{id:1,title:"ISLAND 1/6 - MOSSY RUINS",root:n,colliders:d,walkable:N,isLand:L,isWater:()=>!1,hitsCollider:D,entrance:M[0].checkpoint.clone(),zones:M,bridges:P,spawnPoints:M[0].spawns,bossSpawn:M[0].bossSpawn,chestPos:M[2].center.clone(),bounds:{minX:-28,maxX:28,minZ:-110,maxZ:26},unlockNextBridge:j,isOnNextPortal:E=>q&&E.z<=-112&&Math.abs(E.x)<=3.5,update(E,U,X=null){q&&(G.rotation.z=U*1.4,G.scale.setScalar(1+Math.sin(U*5)*.12)),X&&(a.target.position.set(X.x,0,X.z),a.position.set(X.x-14,30,X.z+12),a.target.updateMatrixWorld());for(const Q of g){const ot=1+Math.sin(U*13+Q.seed)*.12+Math.sin(U*7.3+Q.seed*2)*.08;Q.flame.scale.set(ot,1+(ot-1)*2,ot)}for(let Q=0;Q<_.length;Q++)_[Q].rotation.y+=E*(Q%2===0?.55:-.75);for(const Q of O)Q.position.x+=Q.userData.speed*E,Q.position.x>65&&(Q.position.x=-65)}}}function Mg(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}const ye={x:0,z:-4,r:20,seed:.6},be={x:0,z:-53,r:19,seed:2.1},_e={x:0,z:-103,r:21,seed:4},Us=[ye,be,_e];function Ve(i,t,e,n=0){const s=(i-e.x)/1.12,a=t-e.z,r=Math.atan2(a,s),o=e.r+1.6*Math.sin(r*4+e.seed)+1*Math.cos(r*6-e.seed)-n;return Math.hypot(s,a)<o}function _c(i,t){return Math.abs(i)<=4&&t>=14&&t<=27}function yg(i,t){return Math.abs(i)<=4&&t<=-22&&t>=-36}function bg(i,t){return Math.abs(i)<=4&&t<=-70&&t>=-84}function xc(i,t){if(Math.abs(i)<=3)return!1;for(const e of Us){if(!Ve(i,t,e,.8))continue;if(Math.hypot(i-e.x,t-e.z)<6.8)return!1;const s=t-e.z,a=Math.abs(s)<=2&&Math.abs(i)>=7,r=Math.abs(i+11)<=2&&Math.abs(s)<=13,o=Math.abs(i-11)<=2&&Math.abs(s)<=13;if(!a&&!r&&!o)continue;const l=Math.abs(i)%4===0&&Math.abs(s)<=1,c=Math.abs(s)%5===0&&(Math.abs(i+11)<=1||Math.abs(i-11)<=1);return!(l||c)}return!1}function vc(i,t=1){const e=new It,n=H("#4cf2ff",{glow:1.1}),s=H("#a8fcff",{glow:1.4}),a=4+Math.floor(i()*3);for(let r=0;r<a;r++){const o=r/a*Math.PI*2+i()*.4,l=(.9+i()*1.4)*t,c=(.28+i()*.22)*t,h=u(c,l,c,r%2===0?n:s,Math.cos(o)*.32*t,l*.45,Math.sin(o)*.32*t,e);h.rotation.z=-Math.cos(o)*(.18+i()*.2),h.rotation.x=Math.sin(o)*(.18+i()*.2),h.rotation.y=i()*Math.PI}return e}function Mc(i=5,t=4,e=!1,n=!1){const s=new It,a=ct("cryptStone"),r=ct("mossyCrypt"),o=Math.floor(i/2);for(let l=0;l<t;l++)u(1,1,1,l%2===0?r:a,-o,.5+l,0,s),(!e||l<t-1)&&u(1,1,1,l%2===1?r:a,o,.5+l,0,s);for(let l=-o;l<=o;l++){if(e&&l>=o-1)continue;const c=n&&Math.abs(l)<=1?ct("cyanCrystal"):(l+o)%2===0?r:a;u(1,1,1,c,l,.5+t,0,s)}return u(.24,1.3,.16,"#4fa044",-o+.45,t-.5,.55,s),u(.22,.9,.16,"#5ab84c",-.4,t-.1,.55,s),s}function Sg(i,{mobile:t=!1}={}){const e=Mg(2026),n=new It;i.add(n),Gr(i,Br("#3b8ed6","#a8ebff"),"#9ce2fa",80,215);const s=new ka("#c8f6ff","#3a6c68",1.45);i.add(s);const a=new za("#e8f8ff",2.25);a.position.set(-14,30,14),a.target.position.set(0,0,ye.z),a.castShadow=!0,a.shadow.mapSize.set(t?1024:2048,t?1024:2048);const r=a.shadow.camera;r.left=-34,r.right=34,r.top=34,r.bottom=-34,r.near=1,r.far=95,a.shadow.bias=-8e-4,a.shadow.normalBias=.03,i.add(a,a.target);const o=new Set,l=new Set,c=[],h=[],f=(C,I)=>C+","+I;for(let C=-26;C<=26;C++)for(let I=-128;I<=28;I++){const V=Ve(C,I,ye),G=Ve(C,I,be),j=Ve(C,I,_e),E=_c(C,I),U=yg(C,I),X=bg(C,I);if(!V&&!G&&!j&&!E&&!U&&!X)continue;o.add(f(C,I));const Q=E||U||X,ot=V||G||j,Lt=ot&&!Q&&xc(C,I);if(Lt)l.add(f(C,I)),c.push({x:C,y:-.78,z:I,t:"turquoiseWater"}),c.push({x:C,y:-1.5,z:I,t:"cryptStone"});else{const tt=Math.hypot(C-ye.x,I-ye.z),ht=Math.hypot(C-be.x,I-be.z),ft=Math.hypot(C-_e.x,I-_e.z);let wt="cryptStone";Q?wt=Math.abs(C)===4?"mossyCrypt":Math.abs(C)===0&&Math.abs(I)%3===0?"cyanCrystal":"cryptStone":V&&Math.abs(tt-6.4)<.85||G&&Math.abs(ht-6.6)<.85||j&&Math.abs(ft-8.2)<.95?wt=Le(C,2,I)<.65?"cyanCrystal":"mossyCrypt":Le(C,1,I)<.42?wt="mossyCrypt":(V&&!Ve(C,I,ye,2.2)||G&&!Ve(C,I,be,2.2)||j&&!Ve(C,I,_e,2.2))&&Le(C,3,I)<.55&&(wt="grass"),c.push({x:C,y:-.5,z:I,t:wt})}const K=ot?5:2;for(let tt=Lt?2:1;tt<=K;tt++){let ht=!1;if(V?ht=Ve(C,I,ye,tt*3.4+Le(C,tt,I)*1.4):G?ht=Ve(C,I,be,tt*3.4+Le(C,tt,I)*1.4):j?ht=Ve(C,I,_e,tt*3.4+Le(C,tt,I)*1.4):ht=tt<=1,!ht)break;c.push({x:C,y:-.5-tt,z:I,t:tt===1?"dirt":"cryptStone"})}if(ot&&Le(C,5,I)<.13&&(V&&!Ve(C,I,ye,1.4)||G&&!Ve(C,I,be,1.4)||j&&!Ve(C,I,_e,1.4))){const ht=1.4+Le(C,6,I)*3.2;h.push({x:C,y:-1-ht/2,z:I,sx:.16,sy:ht,sz:.16,c:"#3f8a42"})}}n.add(Qi(c));const d=[],p=new se({color:"#54e8f8",transparent:!0,opacity:.78}),_=new se({color:"#e0ffff",transparent:!0,opacity:.88}),x=[[-21.8,ye.z,4.2,0],[21.8,ye.z,4.2,0],[-20.8,be.z,4.2,0],[20.8,be.z,4.2,0],[-22.8,_e.z,4.6,0],[22.8,_e.z,4.6,0],[-11,_e.z-19.5,4,Math.PI/2],[11,_e.z-19.5,4,Math.PI/2]];for(const[C,I,V,G]of x){const j=$(C,-.4,I,n);j.rotation.y=G;const E=new Ot(new ke(.42,13,V),p);E.position.y=-6.5,j.add(E);const U=new Ot(new ke(.56,.35,V+.2),_);U.position.y=-.15,j.add(U);const X=[];for(let Q=0;Q<4;Q++){const ot=new Ot(new ke(.5,1.4+e()*1.2,.45),_);ot.position.set(0,-e()*12,(e()-.5)*(V-.8)),j.add(ot),X.push({m:ot,speed:5.5+e()*3.5})}d.push({strips:X})}const g=[];for(const[C,I]of[[16,!1],[-35,!0],[-83,!0]]){const V=Mc(9,4,!1,I);V.position.set(0,0,C),n.add(V),g.push({x:-4,z:C,r:.7},{x:4,z:C,r:.7})}for(const C of Us)for(const[I,V,G,j]of[[-15,-12,.5,!0],[15,-12,-.5,!1],[-15,9,-.4,!1],[15,9,.4,!0]]){const E=C.x+I,U=C.z+V;if(!Ve(E,U,C,2))continue;const X=Mc(5,4,j,C===_e);X.position.set(E,0,U),X.rotation.y=G,n.add(X);const Q=Math.cos(G)*2,ot=-Math.sin(G)*2;g.push({x:E-Q,z:U-ot,r:.7},{x:E+Q,z:U+ot,r:.7})}for(const C of Us){const I=[[-8,-11,1.2],[8,-11,1.2],[-8,8,1.15],[8,8,1.15],[-16,-4,1.35],[16,-4,1.35]];for(const[V,G,j]of I){const E=C.x+V,U=C.z+G;if(!Ve(E,U,C,1.5)||xc(Math.round(E),Math.round(U)))continue;const X=vc(e,j*(C===_e?1.18:1));X.position.set(E,0,U),n.add(X),g.push({x:E,z:U,r:.75*j})}}const m=[],A=[[-3.6,22,!1],[3.6,22,!1],[-3.6,-29,!1],[3.6,-29,!1],[-3.6,-77,!1],[3.6,-77,!1]];for(const C of Us)A.push([-7,C.z+5,!0],[7,C.z+5,!0],[-7,C.z-5,!0],[7,C.z-5,!0]);for(const[C,I,V]of A){const G=Or(V);G.group.position.set(C,0,I),n.add(G.group),g.push({x:C,z:I,r:V?.45:.32}),m.push({flame:G.flame,seed:e()*10})}const R=(C,I)=>g.some(V=>Math.hypot(V.x-C,V.z-I)<V.r+.5);for(let C=0;C<650;C++){const I=Math.round((e()-.5)*46),V=Math.round(-124+e()*144);if(!o.has(f(I,V))||l.has(f(I,V))||_c(I,V))continue;const G=I+(e()-.5)*.65,j=V+(e()-.5)*.65;if(!R(G,j))if(e()<.76){const E=.16+e()*.22;h.push({x:G,y:E/2,z:j,sx:.12,sy:E,sz:.12,c:e()<.5?"#4ca848":"#64bf58"})}else h.push({x:G,y:.14,z:j,sx:.14,sy:.28,sz:.14,c:"#54f0ff",ry:e()*3})}n.add(ph(h));const S=[];for(const C of Us)for(const[I,V,G]of[[-29,-1,5],[29,-2,-6],[-26,0,-14],[27,-1,10]]){const j=new It;if(u(2.2,1.2,2.2,ct("mossyCrypt"),0,0,0,j),u(1.5,1,1.5,ct("dirt"),0,-1,0,j),e()<.55){const E=vc(e,.65);E.position.y=.6,j.add(E)}j.position.set(C.x+I,V,C.z+G),n.add(j),S.push({g:j,baseY:V,phase:e()*6})}const O=[];for(let C=0;C<24;C++){const I=Hr(e);I.position.set((e()-.5)*120,-14+e()*7.5,-135+e()*165),I.userData.speed=.35+e()*.55,n.add(I),O.push(I)}const L=(C,I)=>o.has(f(Math.round(C),Math.round(I))),D=(C,I)=>l.has(f(Math.round(C),Math.round(I))),N=(C,I,V)=>{for(const G of g)if(Math.hypot(G.x-C,G.z-I)<G.r+V)return!0;return!1},w=(C,I,V=.4)=>L(C-V,I-V)&&L(C+V,I-V)&&L(C-V,I+V)&&L(C+V,I+V),M=C=>C.filter(([I,V])=>w(I,V,.7)&&!N(I,V,.7)).map(([I,V])=>new y(I,0,V)),P=[{name:"SUNKEN CRYPT · TIDEPOOL COURTYARD",center:new y(ye.x,0,ye.z),checkpoint:new y(0,0,23),bossSpawn:new y(0,0,ye.z-4),spawns:M([[-10,ye.z-9],[10,ye.z-9],[-13,ye.z],[13,ye.z],[-9,ye.z+7],[9,ye.z+7],[0,ye.z-12]])},{name:"SUNKEN CRYPT · CRYSTAL SANCTUM",center:new y(be.x,0,be.z),checkpoint:new y(0,0,-29),bossSpawn:new y(0,0,be.z-4),spawns:M([[-10,be.z-9],[10,be.z-9],[-13,be.z],[13,be.z],[-9,be.z+7],[9,be.z+7],[0,be.z-12]])},{name:"SUNKEN CRYPT · TITAN'S ABYSS",center:new y(_e.x,0,_e.z),checkpoint:new y(0,0,-77),bossSpawn:new y(0,0,_e.z-5),spawns:M([[-11,_e.z-10],[11,_e.z-10],[-14,_e.z],[14,_e.z],[-10,_e.z+8],[10,_e.z+8],[0,_e.z-14]])}],q=[{zMin:13,zMax:27,centerX:0},{zMin:-37,zMax:-21,centerX:0},{zMin:-85,zMax:-69,centerX:0}];return{id:2,title:"ISLAND 2/6 - SUNKEN CRYPT",root:n,colliders:g,walkable:w,isLand:L,isWater:D,hitsCollider:N,entrance:P[0].checkpoint.clone(),zones:P,bridges:q,spawnPoints:P[0].spawns,bossSpawn:P[0].bossSpawn,chestPos:P[2].center.clone(),bounds:{minX:-26,maxX:26,minZ:-128,maxZ:28},update(C,I,V=null){V&&(a.target.position.set(V.x,0,V.z),a.position.set(V.x-14,30,V.z+14),a.target.updateMatrixWorld());for(const G of m){const j=1+Math.sin(I*13+G.seed)*.12+Math.sin(I*7.3+G.seed*2)*.08;G.flame.scale.set(j,1+(j-1)*2,j)}for(const G of d)for(const j of G.strips)j.m.position.y-=j.speed*C,j.m.position.y<-12.5&&(j.m.position.y=-.5);for(const G of S)G.g.position.y=G.baseY+Math.sin(I*1.4+G.phase)*.45;for(const G of O)G.position.x+=G.userData.speed*C,G.position.x>65&&(G.position.x=-65)}}}function bn(i,t,e,n,s){const a=Math.min(.55,n*.65);let r=i.x+t,o=i.z+e;s.walkable(r,i.z,a)||(r=i.x),s.walkable(r,o,a)||(o=i.z);for(let l=0;l<3;l++){for(const c of s.colliders){const h=r-c.x,f=o-c.z,d=Math.hypot(h,f),p=c.r+n;if(d<p)if(d>1e-4){const _=p-d;r+=h/d*_,o+=f/d*_}else r+=p}s.walkable(r,o,a)||(s.walkable(r,i.z,a)?o=i.z:s.walkable(i.x,o,a)?r=i.x:(r=i.x,o=i.z))}i.x=r,i.z=o}function Rn(i,t,e,n,s,a,r,o=null){const l=Math.min(.55,s*.65);let c=t.x,h=t.z;if(a.bridges)for(const N of a.bridges){const w=i.z>N.zMax&&t.z<N.zMin,M=i.z<N.zMin&&t.z>N.zMax;if(w||M){Math.abs(i.x-N.centerX)>2.4&&(c=N.centerX,h=w?N.zMax+1.2:N.zMin-1.2);break}}const f=c-i.x,d=h-i.z,p=Math.hypot(f,d);if(p<.05)return Math.atan2(t.x-i.x,t.z-i.z);const _=Math.atan2(f,d),x=Math.min(p,Math.max(1.25,s+.85)),g=(N,w)=>{const M=i.x+Math.sin(N)*w,P=i.z+Math.cos(N)*w;return a.walkable(M,P,l)&&!a.hitsCollider(M,P,s*.92)};let m=_;const A=r.avoidSide||1;if(!(g(_,x)&&g(_,x*.5))){const N=[A*.52,A*1,A*1.48,-A*.52,-A*1,-A*1.48,A*2.05,-A*2.05];let w=!1;for(const M of N){const P=_+M;if(g(P,x)&&g(P,x*.5)){m=P,r.avoidSide=M>=0?1:-1,w=!0;break}}w||(m=Math.atan2(-i.x,d))}let S=Math.sin(m)*e,O=Math.cos(m)*e;if(o)for(const N of o){if(!N.alive||N.pos===i)continue;const w=i.x-N.pos.x,M=i.z-N.pos.z,P=Math.hypot(w,M),q=s+N.radius+.25;if(P>.01&&P<q){const C=(q-P)/q*e*.7;S+=w/P*C,O+=M/P*C}}const L=i.x,D=i.z;if(bn(i,S*n,O*n,s,a),r.stuckCheckT=(r.stuckCheckT||0)+n,r.lastX===void 0&&(r.lastX=L,r.lastZ=D),r.stuckCheckT>=.65){const N=Math.hypot(i.x-r.lastX,i.z-r.lastZ);if(r.lastX=i.x,r.lastZ=i.z,r.stuckCheckT=0,N<e*.22){if(r.stuckStrikes=(r.stuckStrikes||0)+1,r.avoidSide=-(r.avoidSide||1),r.stuckStrikes>=2){const w=[_+1.2,_-1.2,_+.6,_-.6,Math.atan2(-i.x,0)];for(const M of w){const P=i.x+Math.sin(M)*(s+.8),q=i.z+Math.cos(M)*(s+.8);if(a.walkable(P,q,l)&&!a.hitsCollider(P,q,s*.85)){i.x=P,i.z=q;break}}r.stuckStrikes=0}}else r.stuckStrikes=0}return m}function Se(i,t){let e=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return e<-Math.PI&&(e+=Math.PI*2),e}const yc=["BONK!","ZAP!","POW!","WHACK!","BOING!"];class wg{constructor(t,e,n,s){var f;this.scene=t,this.def=e,this.fx=n,this.projectiles=s,this.shopWeaponId=ie.getEquippedShopWeapon(),this.armorId=ie.getEquippedArmor(),this.model=e.build(this.shopWeaponId,this.armorId),this.root=this.model.root,t.add(this.root),this.boomerangOut=!1;const a=new sn(.55,.72,24);this.ringMat=new se({color:"#ffd93b",transparent:!0,opacity:.65,side:ge}),this.ring=new Ot(a,this.ringMat),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.05,this.ring.userData.noFlash=!0,this.root.add(this.ring),this.compass=new It,this.compass.position.y=.07;const r=new se({color:"#ffd93b",side:ge}),o=new Nr(.24,.48,3);o.rotateX(Math.PI/2);const l=new Ot(o,r);l.position.z=1.05,l.userData.noFlash=!0,this.compass.add(l),this.compass.visible=!1,t.add(this.compass);const c=new Os(1.15,16,12),h=new se({color:"#7ef8ff",transparent:!0,opacity:.42,depthWrite:!1});this.bubbleMesh=new Ot(c,h),this.bubbleMesh.position.y=1.1,this.bubbleMesh.visible=!1,this.bubbleMesh.userData.noFlash=!0,this.root.add(this.bubbleMesh),this.bubbleT=0,this.bubbleTaps=0,this.splashT=0,this.pos=new y(0,0,14),this.yaw=Math.PI,this.radius=.52,this.maxHp=100+(((f=this.armorSpec)==null?void 0:f.maxHpBonus)||0),this.hp=this.maxHp,this.superCharge=0,this.superTimer=0,this.superState=null,this.invuln=0,this.flashT=0,this.respawnT=0,this.animT=0,this.atkTimer=0,this.atkDur=0,this.atkIndex=0,this.atkHitDone=!1,this.comboWindow=0,this.queuedAttack=!1,this.dodgeTimer=0,this.dodgeCd=0,this.dodgeDir=new y(0,0,-1),this.rollHitSet=new Set,this.rollSparkT=0,this.raycaster=new oh,this.groundPlane=new ai(new y(0,1,0),0),this.aimPt=new y,this.stats={defeated:0,heartsPicked:0,supersUsed:0,respawns:0,coinsEarned:0},this.onOops=null,this.onSuper=null}applyGear(t=this.shopWeaponId,e=this.armorId){var s;const n=this.maxHp;this.shopWeaponId=t,this.armorId=e,this.boomerangOut=!1,this.atkTimer=0,this.atkIndex=0,this.maxHp=100+(((s=this.armorSpec)==null?void 0:s.maxHpBonus)||0),this.maxHp>n?this.hp=Math.min(this.maxHp,this.hp+(this.maxHp-n)):this.hp=Math.min(this.maxHp,this.hp),this.root.remove(this.ring),this.root.remove(this.bubbleMesh),this.scene.remove(this.root),this.model=this.def.build(this.shopWeaponId,this.armorId),this.root=this.model.root,this.root.add(this.ring),this.root.add(this.bubbleMesh),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw,this.scene.add(this.root),this.fx.sparkleRing(this.pos,1.45,14,"star")}applyShopWeapon(t){t!==this.shopWeaponId&&this.applyGear(t,this.armorId)}applyArmor(t){t!==this.armorId&&this.applyGear(this.shopWeaponId,t)}get armorSpec(){return hh(this.armorId)}get combat(){return Zm(this.shopWeaponId)||this.def}reset(t){this.pos.copy(t),this.yaw=Math.PI,this.hp=this.maxHp,this.invuln=1.5,this.bubbleT=0,this.bubbleMesh.visible=!1,this.atkTimer=0,this.dodgeTimer=0,this.superTimer=0,this.superState=null,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}heal(t){this.hp=Math.min(this.maxHp,this.hp+t),this.stats.heartsPicked++}addSuper(t){this.superCharge=Math.min(100,this.superCharge+t)}bounce(t,e=9.5){this.dodgeTimer>0||this.respawnT>0||(t&&(this.knockVel=t.clone().setY(0).normalize().multiplyScalar(e)),st.play("pop"),this.fx.text(this.pos.clone().add(new y(0,2.1,0)),"BOING!",{color:"#7ef8ff",stroke:"#1c4a6b",size:.65,life:.7}))}trapInBubble(){if(!(this.invuln>0||this.dodgeTimer>0||this.respawnT>0||this.bubbleT>0)&&!(this.superState&&this.superState.invuln)){if(this.armorSpec&&this.armorSpec.bubbleImmune){st.play("tink"),this.fx.burst(this.pos.clone().add(new y(0,1.1,0)),{count:10,colors:["#4cf8ff","#ffffff"],speed:4,up:3,size:.12,life:.4}),this.fx.text(this.pos.clone().add(new y(0,2.3,0)),"IMMUNE!",{color:"#6cf8ff",stroke:"#12465c",size:.6,life:.8});return}this.bubbleT=2.8,this.bubbleTaps=1,this.atkTimer=0,this.bubbleMesh.visible=!0,st.play("pop"),this.fx.text(this.pos.clone().add(new y(0,2.5,0)),"BUBBLED! TAP ATTACK!",{color:"#8ff8ff",stroke:"#12465c",size:.56,life:1.2})}}_popBubble(){this.bubbleT=0,this.bubbleMesh.visible=!1,this.model.rig.position.y=0,this.invuln=Math.max(this.invuln,.45),st.play("pop"),this.fx.burst(this.pos.clone().add(new y(0,1.1,0)),{count:14,colors:["#8ff8ff","#ffffff","#ff9fe8"],speed:5,up:4,size:.14,life:.5}),this.fx.text(this.pos.clone().add(new y(0,2.1,0)),"POP!",{color:"#ffffff",stroke:"#1c6d8a",size:.65,life:.6})}takeDamage(t,e=null){if(this.invuln>0||this.dodgeTimer>0||this.respawnT>0||this.superState&&this.superState.invuln)return;const n=Math.max(4,Math.round(t*(this.def.armor??1)));this.hp=Math.max(0,this.hp-n),this.invuln=.85,this.flashT=.16,fs(this.root,!0,hs),st.play("hurt"),this.fx.shake(.32),this.fx.damage(this.pos,n,{color:"#ff5a7a"}),this.fx.burst(this.pos.clone().add(new y(0,1,0)),{count:6,colors:["#ff9aa8","#ffffff"],speed:3.5,up:3,size:.12,life:.4}),e&&(this.knockVel=e.clone().setY(0).normalize().multiplyScalar(5.5)),this.hp<=0&&(this.respawnT=1.35,this.stats.respawns++,this.fx.puff(this.pos,10,"#ffffff"),this.fx.confetti(this.pos.clone().add(new y(0,1,0)),18),this.onOops&&this.onOops(!0))}update(t,{input:e,camera:n,level:s,enemies:a,pet:r,checkpoint:o,objectivePos:l}){var g,m,A,R;if(this.animT+=t,l&&this.respawnT<=0){const S=l.x-this.pos.x,O=l.z-this.pos.z;Math.hypot(S,O)>7.5?(this.compass.visible=!0,this.compass.position.set(this.pos.x,.08,this.pos.z),this.compass.rotation.y=Math.atan2(S,O)):this.compass.visible=!1}else this.compass.visible=!1;if(this.flashT>0&&(this.flashT-=t,this.flashT<=0&&fs(this.root,!1,hs)),this.invuln>0?(this.invuln-=t,this.root.visible=this.invuln<=0||Math.floor(this.invuln*16)%2===0):this.root.visible=!0,this.respawnT>0){this.respawnT-=t,this.root.visible=!1,this.respawnT<=0&&(this.reset(o||s.entrance),this.root.visible=!0,this.fx.sparkleRing(this.pos,1.4,12,"star"),st.play("chime"),this.onOops&&this.onOops(!1));return}if(this.knockVel&&this.knockVel.lengthSq()>.05&&(bn(this.pos,this.knockVel.x*t,this.knockVel.z*t,this.radius,s),this.knockVel.multiplyScalar(Math.pow(.08,t))),this.dodgeCd>0&&(this.dodgeCd-=t),this.comboWindow>0&&(this.comboWindow-=t),this.bubbleT>0){this.bubbleT-=t,this.model.rig.position.y=.38+Math.sin(this.animT*7)*.14;const S=1+Math.sin(this.animT*10)*.06;this.bubbleMesh.scale.setScalar(S),e.consume("attack")||e.consume("dodge")||e.consume("super")?(this.bubbleTaps--,this.bubbleTaps<=0&&this._popBubble()):this.bubbleT<=0&&this._popBubble(),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}const c=e.getMove(),h=Math.hypot(c.x,c.y)>.08;h&&s.isWater&&s.isWater(this.pos.x,this.pos.z)&&(this.splashT-=t,this.splashT<=0&&(this.splashT=.14,this.fx.burst(this.pos.clone().add(new y(0,.15,0)),{count:3,colors:["#8ff8ff","#ffffff","#38cde0"],speed:2.2,up:2.4,size:.1,life:.35})));const f=c.x,d=-c.y;if(e.consume("super")&&this.superCharge>=100&&!this.superState&&this._triggerSuper(a,r),this.superState){this._updateSuper(t,{moveWorldX:f,moveWorldZ:d,level:s,enemies:a}),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}if(e.consume("dodge")&&this.dodgeCd<=0&&this.dodgeTimer<=0&&(this.dodgeTimer=.28,this.dodgeCd=.72*(((g=this.armorSpec)==null?void 0:g.dodgeCdMult)||1),this.atkTimer=0,this.rollHitSet.clear(),this.rollSparkT=0,h?(this.dodgeDir.set(f,0,d).normalize(),this.yaw=Math.atan2(this.dodgeDir.x,this.dodgeDir.z)):this.dodgeDir.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),st.play("whoosh"),this.fx.puff(this.pos,6,(m=this.armorSpec)!=null&&m.magmaRoll?"#ff942a":"#ffffff")),this.dodgeTimer>0){this.dodgeTimer-=t;const S=this.def.speed*(((A=this.armorSpec)==null?void 0:A.speedMult)||1)*2.55;bn(this.pos,this.dodgeDir.x*S*t,this.dodgeDir.z*S*t,this.radius,s);const O=1-this.dodgeTimer/.28;if(this.model.rig.rotation.x=O*Math.PI*2,this.model.rig.position.y=Math.sin(O*Math.PI)*.45,this.armorSpec&&this.armorSpec.magmaRoll){this.rollSparkT-=t,this.rollSparkT<=0&&(this.rollSparkT=.045,this.fx.burst(this.pos.clone().add(new y(0,.35,0)),{count:5,colors:["#ff6a1a","#ffd43b","#ffffff"],speed:2.8,up:3.2,size:.14,life:.45}),this.fx.sprite(this.pos.clone().add(new y(0,.45,0)),"star",{vel:new y(0,1.5,0),life:.4,scale:.38,color:"#ffae2a"}));for(const L of a)if(!(!L.alive||this.rollHitSet.has(L))&&Math.hypot(L.pos.x-this.pos.x,L.pos.z-this.pos.z)<2.25+L.radius){this.rollHitSet.add(L);const D=L.pos.clone().sub(this.pos).setY(0).normalize();L.takeDamage(20,{knockDir:D,knockback:4.5,bypassShield:!0,word:"SIZZLE!"})}}this.dodgeTimer<=0&&(this.model.rig.rotation.x=0,this.model.rig.position.y=0),this.model.armorAnim&&this.model.armorAnim(t,this.animT,!0,this.fx),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}(e.consume("attack")||e.attackHeld()&&this.atkTimer<=.04)&&(this.atkTimer<=0?this._startAttack(e,n,a,h,f,d):this.atkTimer<this.atkDur*.45&&(this.queuedAttack=!0));const _=(this.atkTimer>0?.4:1)*(((R=this.armorSpec)==null?void 0:R.speedMult)||1);if(h){const S=this.def.speed*_;if(bn(this.pos,f*S*t,d*S*t,this.radius,s),this.atkTimer<=0){const O=Math.atan2(f,d);this.yaw+=Se(this.yaw,O)*Math.min(1,t*16)}}const x=this.combat;if(this.atkTimer>0){this.atkTimer-=t;const S=1-Math.max(0,this.atkTimer/this.atkDur);if(x.pose(this.model,this.atkIndex,S,x.dmg.length),x.style==="melee"&&S>.14&&S<.56){const O=(x.lunge??2.6)*t;bn(this.pos,Math.sin(this.yaw)*O,Math.cos(this.yaw)*O,this.radius,s)}!this.atkHitDone&&S>=.35&&(this.atkHitDone=!0,this._executeAttackHit(a)),this.atkTimer<=0&&(this.model.rig.rotation.y=0,this.model.staff&&(this.model.staff.rotation.x=0),this.comboWindow=.55,this.queuedAttack&&(this.queuedAttack=!1,this._startAttack(e,n,a,h,f,d)))}else Wn(this.model,this.animT,h),this.model.cape&&(this.model.cape.rotation.x=h?.35+Math.sin(this.animT*11)*.12:.12);this.superCharge>=100?(this.ringMat.color.set("#fff066"),this.ringMat.opacity=.75+Math.sin(this.animT*10)*.25,this.ring.scale.setScalar(1.12+Math.sin(this.animT*8)*.08)):(this.ringMat.color.set("#ffd93b"),this.ringMat.opacity=.5,this.ring.scale.setScalar(1)),this.model.armorAnim&&this.model.armorAnim(t,this.animT,h,this.fx),this.model.weaponAnim&&this.model.weaponAnim(t),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}_startAttack(t,e,n,s,a,r){var f;const o=this.combat;if(o.style==="boomerang"&&this.boomerangOut)return;this.comboWindow>0?this.atkIndex=(this.atkIndex+1)%o.dmg.length:this.atkIndex=0;const l=((f=this.armorSpec)==null?void 0:f.attackSpeedMult)||1;this.atkDur=o.times[this.atkIndex]/l,this.atkTimer=this.atkDur,this.atkHitDone=!1;let c=!1;if(t.mouseAim&&(this.raycaster.setFromCamera(t.mouseNdc,e),this.raycaster.ray.intersectPlane(this.groundPlane,this.aimPt))){const d=this.aimPt.x-this.pos.x,p=this.aimPt.z-this.pos.z;Math.hypot(d,p)>.25&&(this.yaw=Math.atan2(d,p),c=!0)}if(!c){const d=o.style!=="melee"?15:4.5;let p=null,_=d;for(const x of n){if(!x.alive)continue;const g=Math.hypot(x.pos.x-this.pos.x,x.pos.z-this.pos.z);g<_&&(_=g,p=x)}p?this.yaw=Math.atan2(p.pos.x-this.pos.x,p.pos.z-this.pos.z):s&&(this.yaw=Math.atan2(a,r))}const h=o.style==="boomerang"?"whoosh":o.style==="ranged"?o.proj==="arrow"||o.proj==="emeraldArrow"?"shoot":"magic":"swing";st.play(h)}_executeAttackHit(t){const e=this.combat,n=e.dmg[this.atkIndex],s=this.atkIndex===e.dmg.length-1,a=new y(Math.sin(this.yaw),0,Math.cos(this.yaw));if(e.style==="boomerang"){const h=this.pos.clone().add(new y(0,1.05,0)).addScaledVector(a,.8),f=new y(a.z,0,-a.x);this.boomerangOut=!0,this.model.weapon&&(this.model.weapon.visible=!1),this.projectiles.spawn({kind:"thunderBoomerang",team:"player",pierce:!0,boomerang:!0,pos:h,vel:a.clone().multiplyScalar(22).addScaledVector(f,-4.5),curveDir:f,dmg:n,radius:.78,life:2,knockback:e.knockback||3.5,trailColor:"#ffe44d",onReturn:()=>{this.boomerangOut=!1,this.model.weapon&&(this.model.weapon.visible=!0),st.play("tink")}});return}if(e.style==="ranged"){const h=this.pos.clone().add(new y(0,1.05,0)).addScaledVector(a,.7),f=e.proj||"arrow",d=f==="arrow"||f==="emeraldArrow",p=s&&f!=="sapphireOrb"&&f!=="frostBubble"?3:1;for(let _=0;_<p;_++){const x=p===1?0:(_-1)*.2,g=this.yaw+x,m=new y(Math.sin(g),0,Math.cos(g)),A=f==="emeraldArrow"?23:d?19:f==="frostBubble"?13.5:16,R=f==="emeraldArrow"?"#4cf878":f==="sapphireOrb"?"#48a8ff":f==="frostBubble"?"#9ff8ff":f==="firebolt"?"#ffae2a":"#7cff6b";this.projectiles.spawn({kind:f,team:"player",pos:h,vel:m.multiplyScalar(A),dmg:n,radius:d?.38:.5,knockback:e.knockback??(s?4:2.2),pierce:!!e.pierce,aoe:e.aoe??(f==="firebolt"?1.5:0),slow:e.slow??0,spin:d?0:8,trailColor:R})}return}const r=e.range+(s?.5:0),o=s?Math.PI*2:e.arc;if(this.fx.arc(this.pos,this.yaw,r,Math.min(Math.PI*1.95,o),e.arcColor||(s?"#ffd93b":"#ffffff"),.2),(s||e.arc>=4.2)&&this.fx.ring(this.pos,r,e.theme||this.def.color,.26),e.special==="cyanWave3"&&s)this.projectiles.spawn({kind:"cyanSlashWave",team:"player",pierce:!0,pos:this.pos.clone().add(new y(0,.95,0)).addScaledVector(a,.9),vel:a.clone().multiplyScalar(16.5),dmg:Math.round(n*.85),radius:1.05,life:.55,knockback:4.5,trailColor:"#4cf8ff"}),st.play("magic");else if(e.special==="rainbowHoming"){const h=s?2:1;for(let f=0;f<h;f++){const d=h===1?0:f===0?-.35:.35,p=this.yaw+d,_=new y(Math.sin(p),0,Math.cos(p));this.projectiles.spawn({kind:"homingStar",team:"player",homing:!0,pos:this.pos.clone().add(new y(0,1.05,0)).addScaledVector(_,.8),vel:_.multiplyScalar(15),dmg:Math.round(n*.72),radius:.48,life:1.6,knockback:2.5,spin:10,trailColor:"#ff6be8"})}st.play("tink")}let l=!1;const c=e.knockback??(s?6.2:3.2);for(const h of t){if(!h.alive)continue;const f=h.pos.clone().sub(this.pos).setY(0),d=f.length();if(d>r+h.radius||!s&&o<Math.PI*1.9&&d>.2&&Math.abs(Se(this.yaw,Math.atan2(f.x,f.z)))>o*.55)continue;const p=d>.01?f.divideScalar(d):a;if(h.takeDamage(n,{knockDir:p,knockback:s?c*1.35:c,crit:s||e.special==="heavyBonk",attackerPos:this.pos,bypassShield:s||e.special==="heavyBonk"||e.arc>=4.2,word:e.special==="heavyBonk"?"MEGA BONK!":s?yc[Math.floor(Math.random()*yc.length)]:null}),e.special==="magmaSparks"){this.fx.burst(h.pos.clone().add(new y(0,1,0)),{count:14,colors:["#ff6a1a","#ffd43b","#ffffff"],speed:5.5,up:4.5,size:.14,life:.5}),this.fx.ring(h.pos,2.8,"#ff7a1a",.28);for(const _ of t)!_.alive||_===h||Math.hypot(_.pos.x-h.pos.x,_.pos.z-h.pos.z)<=2.8+_.radius&&_.takeDamage(Math.round(n*.45),{knockDir:_.pos.clone().sub(h.pos).setY(0).normalize(),knockback:3.5,bypassShield:!0,word:"SPARK!"})}l=!0}l&&(this.fx.shake(e.special==="heavyBonk"?.45:s?.34:.16),this.addSuper(s?3:1.5))}_triggerSuper(t,e){this.superCharge=0,this.stats.supersUsed++,st.play("super"),this.fx.shake(.65),this.fx.sparkleRing(this.pos,2.2,16,"star"),this.fx.confetti(this.pos.clone().add(new y(0,1.5,0)),32),this.fx.text(this.pos.clone().add(new y(0,2.6,0)),this.def.superName.toUpperCase()+"!",{color:"#ffd93b",stroke:"#7a2e00",size:.78,life:1.4}),e&&e.powerUp(6),this.onSuper&&this.onSuper(this.def.superName);const n=this.def.superType;n==="spin"?this.superState={type:n,timer:2.2,tick:0,invuln:!0}:n==="nova"?this.superState={type:n,timer:.7,done:!1,invuln:!0}:n==="rain"?this.superState={type:n,timer:1.5,tick:0,invuln:!1}:n==="dash"?this.superState={type:n,timer:1.1,dashes:3,tick:0,invuln:!0}:n==="meteor"?this.superState={type:n,timer:1.6,tick:0,invuln:!1}:n==="shield"&&(this.superState={type:n,timer:.7,done:!1,invuln:!0},this.invuln=4)}_updateSuper(t,{moveWorldX:e,moveWorldZ:n,level:s,enemies:a}){const r=this.superState;if(r.timer-=t,r.type==="spin"){if(bn(this.pos,e*this.def.speed*1.15*t,n*this.def.speed*1.15*t,this.radius,s),this.model.rig.rotation.y-=t*22,this.model.armR.rotation.x=-1.5,this.model.armR.rotation.z=.4,r.tick-=t,r.tick<=0){r.tick=.22,this.fx.ring(this.pos,3.8,"#ffd93b",.26),this.fx.sparkleRing(this.pos,2.8,6,"sparkle"),st.play("swing");for(const o of a){if(!o.alive)continue;if(Math.hypot(o.pos.x-this.pos.x,o.pos.z-this.pos.z)<3.8+o.radius){const c=o.pos.clone().sub(this.pos).setY(0).normalize();o.takeDamage(14,{knockDir:c,knockback:6.5,crit:!0,bypassShield:!0,word:"SPIN!"})}}}}else if(r.type==="nova"||r.type==="shield"){if(this.model.armR.rotation.x=-2.6,this.model.armL.rotation.x=-2,!r.done&&r.timer<.42){r.done=!0;const o=r.type==="nova"?6.5:6,l=r.type==="nova"?"#6be4ff":"#ffd93b";this.fx.ring(this.pos,o,l,.55),this.fx.ring(this.pos,o*.7,"#ffffff",.4),this.fx.sparkleRing(this.pos,o*.6,16,"star"),this.fx.shake(.7),st.play("slam");for(const c of a){if(!c.alive)continue;if(Math.hypot(c.pos.x-this.pos.x,c.pos.z-this.pos.z)<=o+c.radius){const f=c.pos.clone().sub(this.pos).setY(0).normalize();c.takeDamage(55,{knockDir:f,knockback:9,crit:!0,bypassShield:!0,word:r.type==="nova"?"NOVA!":"SUN SLAM!"})}}}}else if(r.type==="rain"||r.type==="meteor"){bn(this.pos,e*this.def.speed*t,n*this.def.speed*t,this.radius,s),Wn(this.model,this.animT,Math.hypot(e,n)>.1),r.tick-=t;const o=r.type==="rain"?.08:.18;if(r.tick<=0){r.tick=o;const l=a.filter(_=>_.alive),c=l.length>0?l[Math.floor(Math.random()*l.length)].pos:this.pos,h=c.x+(Math.random()-.5)*4.5,f=c.z+(Math.random()-.5)*4.5,d=new y(h+(Math.random()-.5)*2,11,f+(Math.random()-.5)*2),p=r.type==="meteor";this.projectiles.spawn({kind:p?"meteor":"arrow",team:"player",pos:d,vel:new y((h-d.x)*1.4,-18,(f-d.z)*1.4),dmg:p?34:18,radius:p?.6:.4,aoe:p?2.6:1.6,gravity:-12,knockback:4.5,spin:p?9:0,trailColor:p?"#ff8a1a":"#7cff6b"}),st.play(p?"magic":"shoot")}}else if(r.type==="dash"&&(r.tick-=t,r.tick<=0&&r.dashes>0)){r.dashes--,r.tick=.3;const o=a.filter(c=>c.alive);let l;o.length>0?l=o[Math.floor(Math.random()*o.length)].pos.clone().sub(this.pos).setY(0).normalize():l=new y(Math.sin(this.yaw),0,Math.cos(this.yaw)),this.yaw=Math.atan2(l.x,l.z),this.fx.puff(this.pos,8,"#5ff2ff");for(let c=0;c<8;c++){bn(this.pos,l.x*.55,l.z*.55,this.radius,s);for(const h of a)h.alive&&Math.hypot(h.pos.x-this.pos.x,h.pos.z-this.pos.z)<2.2+h.radius&&h.takeDamage(22,{knockDir:l,knockback:4.5,crit:!0,bypassShield:!0,word:"ZIP!"})}this.fx.arc(this.pos,this.yaw,2.8,Math.PI*1.8,"#5ff2ff",.25),st.play("whoosh")}r.timer<=0&&(this.model.rig.rotation.y=0,this.model.armR.rotation.z=0,this.superState=null)}}class Eg{constructor(t,e,n,s){this.scene=t,this.def=e,this.fx=n,this.projectiles=s,this.model=e.build(),this.root=this.model.root,t.add(this.root);const a=new sn(.45,.62,20);this.auraMat=new se({color:"#ffd93b",transparent:!0,opacity:0,side:ge}),this.aura=new Ot(a,this.auraMat),this.aura.rotation.x=-Math.PI/2,this.aura.position.y=.05,this.aura.userData.noFlash=!0,this.root.add(this.aura),this.pos=new y(1.5,0,14.5),this.yaw=Math.PI,this.radius=.42,this.maxStamina=60,this.stamina=60,this.napping=!1,this.napTimer=0,this.zzzTick=0,this.cd=.5,this.lungeT=0,this.lungeDir=new y,this.powerTimer=0,this.flashT=0,this.animT=0,this.stateLabel="Ready!",this.nav={avoidSide:1}}reset(t){this.pos.set(t.x+1.4,0,t.z+.6),this.yaw=Math.PI,this.stamina=this.maxStamina,this.napping=!1,this.napTimer=0,this.powerTimer=0,this.cd=.4,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}powerUp(t=6){this.powerTimer=t,this.napping=!1,this.napTimer=0,this.stamina=this.maxStamina,this.fx.sparkleRing(this.pos,1,8,"star")}takeHit(t){this.napping||this.powerTimer>0||(this.stamina=Math.max(0,this.stamina-t),this.flashT=.14,fs(this.root,!0,hs),this.stamina<=0&&(this.napping=!0,this.napTimer=3,this.zzzTick=0,this.stateLabel="Napping Zzz...",st.play("yawn"),this.fx.text(this.pos.clone().add(new y(0,1.5,0)),"Zzz...",{color:"#bfeaff",size:.55,life:.9})))}update(t,{player:e,enemies:n,level:s}){this.animT+=t,this.flashT>0&&(this.flashT-=t,this.flashT<=0&&fs(this.root,!1,hs));const a=ie.hasPetTreat();if(this.powerTimer>0?(this.powerTimer-=t,this.auraMat.color.set("#ffd93b"),this.auraMat.opacity=.65+Math.sin(this.animT*10)*.25,this.aura.scale.setScalar(1.15+Math.sin(this.animT*8)*.1)):a?(this.auraMat.color.set("#ffe866"),this.auraMat.opacity=.42+Math.sin(this.animT*6)*.14,this.aura.scale.setScalar(1.04+Math.sin(this.animT*5)*.05),Math.random()<t*4.5&&this.fx.sprite(this.pos.clone().add(new y((Math.random()-.5)*.9,.4+Math.random()*.7,(Math.random()-.5)*.9)),"sparkle",{vel:new y(0,1.1,0),life:.45,scale:.28,color:"#ffe44d"})):this.auraMat.opacity=0,Math.hypot(this.pos.x-e.pos.x,this.pos.z-e.pos.z)>14&&(this.fx.puff(this.pos,6,"#bfeaff"),this.pos.set(e.pos.x+1.2,0,e.pos.z+.8),s.walkable(this.pos.x,this.pos.z,.4)||this.pos.copy(e.pos),this.fx.puff(this.pos,6,"#ffd93b"),st.play("tink")),this.napping){this.napTimer-=t,this.zzzTick-=t,this.model.rig.rotation.z=.45,this.model.rig.position.y=Math.sin(this.animT*3)*.03,this.zzzTick<=0&&(this.zzzTick=.7,this.fx.text(this.pos.clone().add(new y(.2,1.2,0)),"Zzz",{color:"#bfeaff",stroke:"#2c4a7a",size:.48,life:.85,vel:new y(.3,1.4,0)})),this.napTimer<=0&&(this.napping=!1,this.stamina=this.maxStamina,this.model.rig.rotation.z=0,this.fx.sparkleRing(this.pos,.8,6,"sparkle"),st.play("chime")),this.root.position.copy(this.pos);return}if(this.model.rig.rotation.z=0,this.stamina<this.maxStamina&&(this.stamina=Math.min(this.maxStamina,this.stamina+t*4)),this.cd>0&&(this.cd-=t),this.lungeT>0){this.lungeT-=t,bn(this.pos,this.lungeDir.x*11*t,this.lungeDir.z*11*t,this.radius,s),this.model.rig.position.y=Math.sin(this.lungeT/.2*Math.PI)*.45,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}let o=null,l=15;for(const d of n){if(!d.alive)continue;const p=Math.hypot(d.pos.x-this.pos.x,d.pos.z-this.pos.z);p<l&&(l=p,o=d)}const c=this.powerTimer>0,h=this.def.speed*(c?1.3:1);let f=!1;if(o){this.stateLabel=c?"SUPER BOOST!":"Battling!";const d=o.pos.x-this.pos.x,p=o.pos.z-this.pos.z,_=Math.hypot(d,p),x=Math.atan2(d,p);this.yaw+=Se(this.yaw,x)*Math.min(1,t*14);const g=this.def.range+o.radius*.65;if(_>g){const m=Rn(this.pos,o.pos,h,t,this.radius,s,this.nav);this.yaw+=Se(this.yaw,m)*Math.min(1,t*12),f=!0}else this.cd<=0&&this._attack(o,n,c)}else{this.stateLabel=c?"SUPER BOOST!":"Following";const d=new y(e.pos.x-Math.sin(e.yaw)*1.4+Math.cos(e.yaw)*1.2,0,e.pos.z-Math.cos(e.yaw)*1.4-Math.sin(e.yaw)*1.2),p=Math.hypot(d.x-this.pos.x,d.z-this.pos.z);if(p>.85){const _=Math.min(h*1.2,p*3.5),x=Rn(this.pos,d,_,t,this.radius,s,this.nav);this.yaw+=Se(this.yaw,x)*Math.min(1,t*10),f=!0}}this.model.anim(this.animT,f),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}_attack(t,e,n){this.cd=this.def.cd*(n?.55:1);const s=t.pos.clone().sub(this.pos).setY(0).normalize(),a=ie.hasPetTreat()?1.3:1,r=Math.round(this.def.dmg*(n?1.5:1)*a),o=this.pos.clone().add(new y(0,.65,0));switch(this.def.attack){case"lunge":this.lungeT=.18,this.lungeDir.copy(s),st.play("bark"),t.takeDamage(r,{knockDir:s,knockback:n?8.5:6,attackerPos:this.pos,word:"CHOMP!"}),this.fx.burst(t.pos.clone().add(new y(0,.8,0)),{count:6,colors:this.def.colors,speed:4,up:3,size:.12});break;case"pounce":{this.lungeT=.18,this.lungeDir.copy(s);const l=n||Math.random()<.45;st.play("bonk"),t.takeDamage(l?r*2:r,{knockDir:s,knockback:3.5,crit:l,attackerPos:this.pos,word:l?"PURR CRIT!":"POUNCE!"}),l&&this.fx.sparkleRing(t.pos,1,6,"star");break}case"thump":{const l=n?3.8:2.6;st.play("slam"),this.fx.ring(this.pos,l,"#7cff6b",.35),this.fx.shake(.24);for(const c of e){if(!c.alive)continue;if(Math.hypot(c.pos.x-this.pos.x,c.pos.z-this.pos.z)<=l+c.radius){const f=c.pos.clone().sub(this.pos).setY(0).normalize();c.takeDamage(r,{knockDir:f,knockback:5.5,bypassShield:!0,word:"THUMP!"})}}break}case"orb":{st.play("magic");const l=n?[-.25,0,.25]:[0],c=Math.atan2(s.x,s.z);for(const h of l){const f=c+h;this.projectiles.spawn({kind:"orb",team:"player",pos:o,vel:new y(Math.sin(f)*14,0,Math.cos(f)*14),dmg:r,radius:.42,knockback:2.5,aoe:1.2,spin:8,trailColor:"#ffae2a"})}break}case"snowball":{st.play("shoot"),this.projectiles.spawn({kind:"snowball",team:"player",pos:o,vel:s.clone().multiplyScalar(15),dmg:r,radius:.42,knockback:2,slow:n?3.5:2.2,aoe:n?2.4:.8,trailColor:"#8fe8ff"});break}case"breath":{st.play("magic");const l=n?7:4,c=Math.atan2(s.x,s.z);for(let h=0;h<l;h++){const f=(h/(l-1)-.5)*(n?.9:.65),d=c+f;this.projectiles.spawn({kind:"rainbow",team:"player",pos:o,vel:new y(Math.sin(d)*(n?13:10),0,Math.cos(d)*(n?13:10)),dmg:r+2,radius:.4,life:n?.55:.36,knockback:2,pierce:!0})}break}}}}function Tg(i){const t=new It;switch(i){case"arrow":case"enemyArrow":{const e=i==="enemyArrow"?"#ff5a5a":"#ffd93b";u(.08,.08,.75,"#b8874f",0,0,0,t),u(.16,.16,.2,H(e,{glow:.5}),0,0,.42,t),u(.2,.04,.2,i==="enemyArrow"?"#e04a4a":"#ffffff",0,0,-.34,t);break}case"firebolt":{u(.32,.32,.32,H("#ff7a1a",{glow:1.1}),0,0,0,t),u(.18,.18,.18,H("#fff090",{glow:1.3}),0,0,.14,t);break}case"orb":{u(.3,.3,.3,H("#ff942a",{glow:1.2}),0,0,0,t),u(.16,.16,.16,H("#ffe880",{glow:1.4}),0,0,0,t);break}case"snowball":{u(.28,.28,.28,H("#dff6ff",{glow:.4}),0,0,0,t),u(.16,.16,.32,H("#7ae0ff",{glow:.6}),0,0,0,t);break}case"rainbow":{const e=cs[Math.floor(Math.random()*6)];u(.26,.26,.26,H(e,{glow:1.1}),0,0,0,t);break}case"meteor":{u(.55,.55,.55,H("#ff6a1a",{glow:1.2}),0,0,0,t),u(.34,.34,.34,H("#fff288",{glow:1.4}),0,0,0,t);break}case"acorn":{u(.32,.34,.32,"#9a6430",0,0,0,t),u(.38,.16,.38,"#5a3a18",0,.18,0,t);break}case"gear":{u(.52,.12,.52,H("#ffd93b",{glow:.7}),0,0,0,t);const e=u(.52,.12,.52,H("#f0a820",{glow:.6}),0,0,0,t);e.rotation.y=Math.PI/4,u(.2,.16,.2,H("#5ff2ff",{glow:1.2}),0,0,0,t);break}case"royalOrb":{u(.42,.42,.42,H("#ff5ae0",{glow:1.2}),0,0,0,t),u(.24,.24,.24,H("#ffd93b",{glow:1.4}),0,0,0,t);break}case"bubble":{const e=new Ot(new Os(.42,12,10),new se({color:"#7ef8ff",transparent:!0,opacity:.65,depthWrite:!1})),n=new Ot(new ke(.14,.14,.14),new se({color:"#ffffff"}));n.position.set(-.14,.16,.28),t.add(e,n);break}case"crystalBolt":{const e=u(.26,.26,.65,H("#4cf6ff",{glow:1.3}),0,0,0,t);e.rotation.z=Math.PI/4,u(.16,.16,.35,H("#ffffff",{glow:1.6}),0,0,.2,t);break}case"bouncingOrb":{u(.54,.54,.54,H("#4cf8ff",{glow:1.4}),0,0,0,t).rotation.set(Math.PI/4,Math.PI/4,0),u(.3,.3,.3,H("#ffffff",{glow:1.7}),0,0,0,t);break}case"electricWave":{u(1.5,.14,.28,H("#4cf8ff",{glow:1.5}),0,0,0,t),u(1.2,.1,.16,H("#ffffff",{glow:1.7}),0,.04,.1,t);break}case"solarWave":{u(1.75,.16,.32,H("#ffe44d",{glow:1.4}),0,0,0,t),u(1.3,.12,.18,H("#ffffff",{glow:1.7}),0,.04,.12,t);break}case"homingStar":{const e=cs[Math.floor(Math.random()*6)];u(.38,.38,.38,H(e,{glow:1.4}),0,0,0,t).rotation.set(Math.PI/4,Math.PI/4,0),u(.2,.2,.2,H("#ffffff",{glow:1.7}),0,0,0,t);break}case"emeraldArrow":{u(.09,.09,.92,"#7a5230",0,0,0,t),u(.22,.22,.28,H("#38f068",{glow:1.3}),0,0,.5,t),u(.24,.06,.22,H("#a8ffbc",{glow:1}),0,0,-.4,t);break}case"sapphireOrb":{u(.46,.46,.46,H("#3aa8ff",{glow:1.35}),0,0,0,t).rotation.set(Math.PI/4,Math.PI/4,0),u(.24,.24,.24,H("#e0f8ff",{glow:1.6}),0,0,0,t);break}case"frostBubble":{const e=new Ot(new Os(.44,12,10),new se({color:"#7ef8ff",transparent:!0,opacity:.65,depthWrite:!1}));u(.32,.08,.08,H("#ffffff",{glow:1.5}),0,0,0,t),u(.08,.32,.08,H("#ffffff",{glow:1.5}),0,0,0,t),t.add(e);break}case"thunderBoomerang":{const e=H("#36a8ff",{glow:1.15}),n=H("#ffe44d",{glow:1.4}),s=u(.2,.1,.72,e,-.18,0,.24,t);s.rotation.y=-.5;const a=u(.2,.1,.72,e,.24,0,-.16,t);a.rotation.y=.85,u(.24,.12,.24,n,0,0,0,t),u(.18,.11,.18,n,-.34,0,.52,t),u(.18,.11,.18,n,.5,0,-.34,t);break}case"cyanSlashWave":{u(1.9,.16,.34,H("#4cf8ff",{glow:1.5}),0,0,0,t),u(1.4,.12,.18,H("#ffffff",{glow:1.7}),0,.04,.12,t);break}default:u(.24,.24,.24,H("#ffffff",{glow:.8}),0,0,0,t)}return t}class Ag{constructor(t,e){this.scene=t,this.fx=e,this.list=[],this.waveRings=[]}spawn({kind:t,team:e="player",pos:n,vel:s,dmg:a=10,radius:r=.4,life:o=2,knockback:l=2.5,slow:c=0,aoe:h=0,gravity:f=0,spin:d=0,trailColor:p=null,pierce:_=!1,trapBubble:x=!1,bounces:g=0,homing:m=!1,boomerang:A=!1,curveDir:R=null,onReturn:S=null}){const O=Tg(t);O.position.copy(n),Math.hypot(s.x,s.z)>.01&&(O.rotation.y=Math.atan2(s.x,s.z)),this.scene.add(O),this.list.push({kind:t,team:e,mesh:O,pos:n.clone(),vel:s.clone(),dmg:a,radius:r,life:o,maxLife:o,knockback:l,slow:c,aoe:h,gravity:f,spin:d,trailColor:p,pierce:_,trapBubble:x,bounces:g,homing:m,boomerang:A,returning:!1,curveDir:R?R.clone():null,onReturn:S,hitSet:new Set,trailT:0})}spawnWaveRing({pos:t,maxRadius:e=15,speed:n=7.2,dmg:s=18,color:a="#4cf4ff"}){const r=new sn(.86,1,48),o=new se({color:a,transparent:!0,opacity:.88,side:ge,depthWrite:!1}),l=new Ot(r,o);l.rotation.x=-Math.PI/2,l.position.set(t.x,.16,t.z),l.scale.setScalar(1.6),this.scene.add(l),this.waveRings.push({mesh:l,geo:r,mat:o,center:t.clone(),r:1.6,maxRadius:e,speed:n,dmg:s,hitPlayer:!1})}clear(){for(const t of this.list)this.scene.remove(t.mesh);this.list.length=0;for(const t of this.waveRings)this.scene.remove(t.mesh),t.geo.dispose(),t.mat.dispose();this.waveRings.length=0}update(t,{player:e,pet:n,enemies:s,level:a}){for(let r=this.waveRings.length-1;r>=0;r--){const o=this.waveRings[r];if(o.r+=o.speed*t,o.mesh.scale.setScalar(o.r),o.mat.opacity=Math.max(0,.92*(1-o.r/o.maxRadius)),!o.hitPlayer){const l=Math.hypot(e.pos.x-o.center.x,e.pos.z-o.center.z);if(Math.abs(l-o.r)<.72){o.hitPlayer=!0;const c=e.pos.clone().sub(o.center).setY(0).normalize();e.takeDamage(o.dmg,c)}}o.r>=o.maxRadius&&(this.scene.remove(o.mesh),o.geo.dispose(),o.mat.dispose(),this.waveRings.splice(r,1))}for(let r=this.list.length-1;r>=0;r--){const o=this.list[r];if(o.life-=t,o.gravity&&(o.vel.y+=o.gravity*t),o.boomerang){const h=o.maxLife-o.life;if(!o.returning)o.curveDir&&o.vel.addScaledVector(o.curveDir,18*t),o.vel.multiplyScalar(Math.pow(.28,t)),h>=.48&&(o.returning=!0,o.hitSet.clear());else{const f=e.pos.clone().add(new y(0,1,0)).sub(o.pos);f.length()<1.15?o.life=0:o.vel.copy(f.normalize().multiplyScalar(22))}}if(o.homing&&o.team==="player"){let h=null,f=14;for(const d of s){if(!d.alive||o.hitSet.has(d))continue;const p=Math.hypot(d.pos.x-o.pos.x,d.pos.z-o.pos.z);p<f&&(f=p,h=d)}if(h){const d=Math.max(10,o.vel.length()),p=new y(h.pos.x-o.pos.x,0,h.pos.z-o.pos.z).normalize().multiplyScalar(d);o.vel.lerp(p,Math.min(1,t*8))}}const l=o.pos.clone().addScaledVector(o.vel,t);o.bounces>0&&o.gravity===0&&(a.hitsCollider(l.x,l.z,o.radius*.65)||!a.isLand(l.x,l.z))&&(o.bounces--,a.isLand(o.pos.x-o.vel.x*t,o.pos.z+o.vel.z*t)&&!a.hitsCollider(o.pos.x-o.vel.x*t,o.pos.z+o.vel.z*t,o.radius*.65)?o.vel.x=-o.vel.x:o.vel.z=-o.vel.z,this.fx.burst(o.pos,{count:7,colors:["#4cf8ff","#ffffff"],speed:4,up:3,size:.12,life:.3}),l.copy(o.pos).addScaledVector(o.vel,t)),o.pos.copy(l),o.kind==="bubble"?o.mesh.position.set(o.pos.x,o.pos.y+Math.sin(o.life*8)*.14,o.pos.z):o.mesh.position.copy(o.pos),o.boomerang?o.mesh.rotation.y+=18*t:o.spin?(o.mesh.rotation.x+=o.spin*t,o.mesh.rotation.z+=o.spin*.7*t):o.vel.lengthSq()>.1&&o.mesh.lookAt(o.pos.clone().add(o.vel)),o.trailColor&&(o.trailT-=t,o.trailT<=0&&(o.trailT=.04,this.fx.particle(o.pos,new y((Math.random()-.5)*.8,.5,(Math.random()-.5)*.8),{color:o.trailColor,size:.12,life:.25,grav:0,floor:!1})));let c=o.life<=0;if(!c&&o.gravity<0&&o.pos.y<=.15&&(c=!0,o.aoe>0)){this.fx.ring(o.pos,o.aoe,o.kind==="meteor"?"#ff942a":"#7cff6b",.4),this.fx.burst(o.pos,{count:14,colors:["#ff942a","#ffd93b","#ffffff"],speed:5,up:4,size:.16}),this.fx.shake(.35);for(const h of s){if(!h.alive)continue;if(Math.hypot(h.pos.x-o.pos.x,h.pos.z-o.pos.z)<=o.aoe+h.radius){const d=h.pos.clone().sub(o.pos).setY(0).normalize();h.takeDamage(o.dmg,{knockDir:d,knockback:o.knockback,slow:o.slow,bypassShield:!0})}}}if(!c&&!o.boomerang&&o.bounces===0&&o.pos.y<1.6&&o.gravity===0&&a.hitsCollider(o.pos.x,o.pos.z,o.radius*.5)&&(c=!0,this.fx.burst(o.pos,{count:5,colors:["#ffffff","#ffd93b"],speed:3,up:2,size:.1,life:.3})),!c&&o.team==="player")for(const h of s){if(!h.alive||o.hitSet.has(h))continue;if(Math.hypot(h.pos.x-o.pos.x,h.pos.z-o.pos.z)<h.radius+o.radius){const d=o.vel.clone().setY(0).normalize();if(h.takeDamage(o.dmg,{knockDir:d,knockback:o.knockback,slow:o.slow,attackerPos:o.pos}),o.hitSet.add(h),o.aoe>0){const p=o.kind==="frostBubble"?"#7ef8ff":o.kind==="sapphireOrb"?"#48a8ff":"#ffae2a";this.fx.ring(o.pos,o.aoe,p,.35),o.kind==="sapphireOrb"&&this.fx.sparkleRing(o.pos,o.aoe*.55,7,"star"),o.kind==="frostBubble"&&this.fx.burst(o.pos,{count:12,colors:["#ffffff","#8ff8ff","#4ce0ff"],speed:4.5,up:3.5,size:.13,life:.5});for(const _ of s)!_.alive||_===h||Math.hypot(_.pos.x-o.pos.x,_.pos.z-o.pos.z)<=o.aoe+_.radius&&_.takeDamage(Math.round(o.dmg*.72),{knockDir:d,knockback:o.knockback*.6,slow:o.slow,bypassShield:!0})}if(!o.pierce){c=!0;break}}}else if(!c&&o.team==="enemy")if(Math.hypot(e.pos.x-o.pos.x,e.pos.z-o.pos.z)<e.radius+o.radius){const f=o.vel.clone().setY(0).normalize();o.trapBubble?(e.trapInBubble(),o.dmg>0&&e.takeDamage(o.dmg,f)):e.takeDamage(o.dmg,f),c=!0}else n&&!n.napping&&!o.trapBubble&&Math.hypot(n.pos.x-o.pos.x,n.pos.z-o.pos.z)<.65+o.radius&&(n.takeHit(o.dmg),c=!0);c&&(o.onReturn&&o.onReturn(),this.scene.remove(o.mesh),this.list.splice(r,1))}}}function Rg(){const i=new It,t=H("#ffd93b",{glow:.75}),e=H("#fff6a8",{glow:1.1,flat:!0});return u(.42,.42,.12,t,0,0,0,i),u(.24,.24,.15,e,0,0,0,i),i}function Cg(){const i=new It,t=["#4cf8ff","#ff5ae0","#ffd93b","#7cff6b"],e=H(t[Math.floor(Math.random()*t.length)],{glow:1.25}),n=H("#ffffff",{glow:1.5,flat:!0}),s=u(.36,.56,.36,e,0,.08,0,i);s.rotation.y=Math.PI/4;const a=u(.24,.38,.24,e,.2,-.02,.08,i);a.rotation.z=-.35;const r=u(.22,.34,.22,n,-.18,0,-.06,i);return r.rotation.z=.35,i}class Pg{constructor(t,e){this.scene=t,this.fx=e,this.items=[],this.onCoinGain=null}spawnHeart(t,e=15){const n=e>=20?.94:.82;this._spawnSprite("heart",t,{value:e,scale:n,magnetRange:6.2})}spawnStars(t,e=4,n=20){const s=n/e;for(let a=0;a<e;a++)this._spawnSprite("star",t,{value:s,scale:.56,magnetRange:8.5})}spawnCoins(t,e,n=!1){if(e<=0)return;const s=n?Math.min(10,Math.max(5,Math.round(e/14))):Math.min(6,Math.max(2,Math.round(e/2.2))),a=n?e>=120?4:e>=70?3:2:0,r=a>0?Math.round(e*.55):0,o=e-r,l=Math.floor(o/s);let c=o-l*s;for(let h=0;h<s;h++){const f=l+(c>0?1:0);c>0&&c--,!(f<=0)&&this._spawn3D("coin",t,{value:f,magnetRange:9.5})}if(a>0){const h=Math.floor(r/a);let f=r-h*a;for(let d=0;d<a;d++){const p=h+(f>0?1:0);f>0&&f--,this._spawn3D("gem",t,{value:p,magnetRange:10.5})}}}_spawnSprite(t,e,{value:n,scale:s,magnetRange:a}){const r=new Xs({map:zr(t),transparent:!0,depthWrite:!1}),o=new Na(r);o.scale.setScalar(s);const l=Math.random()*Math.PI*2,c=2+Math.random()*2.5,h=e.clone();h.y=.85,o.position.copy(h),this.scene.add(o),this.items.push({kind:t,is3D:!1,obj:o,pos:h,vel:new y(Math.cos(l)*c,4.2+Math.random()*2.2,Math.sin(l)*c),value:n,scale:s,magnetRange:a,age:0,life:18})}_spawn3D(t,e,{value:n,magnetRange:s}){const a=t==="gem"?Cg():Rg(),r=Math.random()*Math.PI*2,o=2.4+Math.random()*3,l=e.clone();l.y=.9,a.position.copy(l),this.scene.add(a),this.items.push({kind:t,is3D:!0,obj:a,pos:l,vel:new y(Math.cos(r)*o,4.8+Math.random()*2.6,Math.sin(r)*o),value:n,scale:1,magnetRange:s,age:0,life:22,spin:5.5+Math.random()*3})}clear(){for(const t of this.items)this.scene.remove(t.obj),!t.is3D&&t.obj.material&&t.obj.material.dispose();this.items.length=0}update(t,e){const n=e.pos.clone();n.y=.9;for(let s=this.items.length-1;s>=0;s--){const a=this.items[s];if(a.age+=t,a.life-=t,a.life<=0){this._remove(s);continue}a.vel.y-=14*t,a.pos.addScaledVector(a.vel,t),a.pos.y<.45&&(a.pos.y=.45,Math.abs(a.vel.y)>1.2?(a.vel.y=-a.vel.y*.52,a.vel.x*=.65,a.vel.z*=.65):(a.vel.y=0,a.vel.x*=.82,a.vel.z*=.82));const r=a.pos.distanceTo(n),o=e.armorSpec;let l=a.magnetRange;if(a.kind==="heart"&&o&&o.heartMagnetMult&&(l*=o.heartMagnetMult),(a.kind==="coin"||a.kind==="gem")&&o&&o.coinMagnetRange&&(l=Math.max(l,o.coinMagnetRange)),a.age>.32&&r<l){const h=13+(l-r)*2.8,f=n.clone().sub(a.pos).normalize();a.pos.addScaledVector(f,h*t),a.vel.multiplyScalar(.84)}const c=Math.sin(a.age*7)*.1;if(a.obj.position.set(a.pos.x,a.pos.y+c,a.pos.z),a.is3D)a.obj.rotation.y+=a.spin*t;else{const h=1+Math.sin(a.age*9)*.08;a.obj.scale.setScalar(a.scale*h)}a.age>.25&&r<1.1&&(a.kind==="heart"?(e.heal(a.value),st.play("chime"),this.fx.text(e.pos.clone().add(new y(0,2.2,0)),`+${a.value} HP`,{color:"#ff6b8a",size:.66,life:.95}),this.fx.sparkleRing(e.pos,.95,7,"heart")):a.kind==="star"?(e.addSuper(a.value),st.play("tink"),this.fx.burst(n,{count:4,colors:["#ffd93b","#ffffff"],speed:3,up:2,size:.1,life:.35})):(a.kind==="coin"||a.kind==="gem")&&(ie.addCoins(a.value),e.stats&&(e.stats.coinsEarned=(e.stats.coinsEarned||0)+a.value),st.play("coin"),this.fx.burst(n,{count:a.kind==="gem"?8:5,colors:a.kind==="gem"?["#4cf8ff","#ff5ae0","#ffd93b","#ffffff"]:["#ffd93b","#fff4a8","#ffffff"],speed:3.8,up:2.8,size:.11,life:.4}),this.fx.text(e.pos.clone().add(new y((Math.random()-.5)*.6,2.35,0)),`+${a.value}g`,{color:a.kind==="gem"?"#8ff8ff":"#ffe44d",stroke:"#5c3600",size:a.kind==="gem"?.62:.52,life:.8}),this.onCoinGain&&this.onCoinGain(a.value)),this._remove(s))}}_remove(t){const e=this.items[t];this.scene.remove(e.obj),!e.is3D&&e.obj.material&&e.obj.material.dispose(),this.items.splice(t,1)}}function Lg(){const i=mn({skin:"#7cc850",shirt:"#3aa6a6",sleeve:"#3aa6a6",pants:"#5a4aaa",shoes:"#3a3a4a",hands:"#7cc850",headSize:.8,face:{mouth:"grin",pupil:"#1a3a1a",blush:!1,eyeTall:.3}}),t=i.hs;return u(.3,.14,.3,"#3f7a2a",-.12,t+.05,.05,i.head),u(.2,.1,.2,"#3f7a2a",.18,t+.04,-.1,i.head),u(.2,.16,.03,"#5fd0d0",.15,.2,.205,i.body),u(.12,.12,.03,"#ffd447",-.18,.42,.205,i.body),i.colors=["#7cc850","#3aa6a6","#5a4aaa"],i}function Dg(){const i="#ecebe2",t=mn({skin:i,shirt:"#dddbd0",sleeve:i,pants:"#d2d0c5",shoes:"#b8b6aa",hands:i,headSize:.78,bodyW:.52,limbW:.18,face:{eye:"#2e2a3e",pupil:"#bfeaff",mouth:"smile",mouthColor:"#4a4458",blush:!1,eyeTall:.3}});for(const n of[.18,.32,.46])u(.54,.04,.42,"#b8b6aa",0,n,0,t.body);u(t.hs+.06,.16,t.hs+.06,"#e04a4a",0,t.hs*.92,0,t.head),u(.1,.1,.26,"#e04a4a",.1,t.hs*.85,-t.hs/2-.12,t.head);const e=$(0,0,0,t.handL);for(let n=-3;n<=3;n++){const s=n/3,a=u(.07,.07,.2,"#8a6a4a",0,-.22*(1-s*s),n*.17,e);a.rotation.x=s*.7}return u(.02,.02,1.04,"#f4f4f4",0,.02,0,e),t.bow=e,t.colors=[i,"#e04a4a","#bfeaff"],t}function Ig(){const i=new It,t=$(0,0,0,i),e=ct("metal"),n="#c07a3e",s=$(-.45,1,0,t),a=$(.45,1,0,t);for(const x of[s,a])u(.55,1,.6,e,0,-.5,0,x),u(.68,.26,.82,"#6a4a2a",0,-.87,.08,x);const r=$(0,1,0,t);u(1.7,1.3,1.1,n,0,.65,0,r),u(1.76,.14,1.16,"#8a5a2a",0,.1,0,r),u(1,.72,.08,"#8a9098",0,.72,.56,r);const o=$(0,.72,.62,r);u(.5,.5,.06,"#e8b830",0,0,0,o);const l=u(.5,.5,.06,"#e8b830",0,0,0,o);l.rotation.z=Math.PI/4,u(.22,.22,.08,H("#7cff6b",{glow:1}),0,0,.02,o);for(const[x,g]of[[-.7,1.15],[.7,1.15],[-.7,.3],[.7,.3]])u(.1,.1,.06,"#e6ebef",x,g,.56,r);const c=$(0,.8,-.6,r);for(let x=0;x<3;x++){const g=u(.8,.8,.08,x%2?"#a8803a":"#e8b830",0,0,0,c);g.rotation.z=x*Math.PI/6}const h=$(0,2.28,.05,t),f=.95;u(1.05,.88,f,e,0,.44,0,h);const d=$(0,0,0,h);an(d,f,{glowEyes:"#7cff6b",mouth:"none",eyeY:.6,eyeTall:.28});for(let x=-2;x<=2;x++)u(.08,.16,.04,"#3a3f48",x*.13,.2,f/2+.02,h);u(.44,.08,.05,"#4a4f58",-0,.34,f/2+.03,h),u(1.12,.26,1.02,"#2f4fa0",0,.98,0,h),u(1.14,.06,.42,"#1f2f70",0,.86,.6,h),u(.26,.2,.05,H("#ffd93b",{glow:.5}),0,1,.52,h);const p=$(-1.1,2,0,t),_=$(1.1,2,0,t);for(const[x,g]of[[p,-1],[_,1]])u(.68,.52,.76,"#8a9098",g*.05,.08,0,x),u(.46,.9,.5,n,0,-.5,0,x),u(.76,.68,.76,e,0,-1.2,.02,x),u(.78,.1,.78,"#e8b830",0,-.88,.02,x);return i.userData.parts={rig:t,legL:s,legR:a,body:r,head:h,armL:p,armR:_,gearB:c,gearF:o},{root:i,rig:t,legL:s,legR:a,body:r,head:h,armL:p,armR:_,gearB:c,gearF:o,colors:["#c07a3e","#8a9098","#e8b830","#7cff6b"]}}function Ug(){const i=new It,t=$(0,0,0,i),e=ct("wood"),n=ct("leaves"),s=$(-.46,.85,0,t),a=$(.46,.85,0,t);for(const d of[s,a])u(.56,.85,.62,e,0,-.42,0,d),u(.68,.24,.78,"#4a6b28",0,-.74,.08,d);const r=$(0,.85,0,t);u(1.75,1.35,1.35,e,0,.68,0,r),u(1.86,.36,1.44,n,0,1.24,0,r),u(.7,.45,.08,"#5aa03a",-.25,.55,.69,r),u(.45,.35,.08,"#72bf44",.4,.8,.69,r);const o=$(0,2.2,.08,t),l=1.05;u(1.18,.96,l,e,0,.48,0,o);const c=$(0,.04,0,o);an(c,l,{eye:"#fff8d8",pupil:"#2b4a12",mouth:"grin",mouthColor:"#3a1f0d",blushColor:"#ff96a8",eyeY:.58,eyeTall:.3}),u(1.45,.42,1.35,n,0,1.08,0,o),u(.95,.32,.95,n,0,1.38,-.05,o);for(const[d,p,_,x]of[[-.48,1.28,.52,"#ff4f7b"],[.05,1.56,.28,"#ffd93b"],[.5,1.26,.45,"#ff8af0"],[-.35,1.48,-.35,"#6be4ff"]])u(.24,.22,.24,H(x,{glow:.35}),d,p,_,o);const h=$(-1.16,1.92,0,t),f=$(1.16,1.92,0,t);for(const[d,p]of[[h,-1],[f,1]])u(.68,.54,.72,n,p*.05,.08,0,d),u(.5,.95,.52,e,0,-.52,0,d),u(.76,.66,.76,e,0,-1.18,.04,d),u(.8,.16,.8,n,0,-.88,.04,d);return{root:i,rig:t,legL:s,legR:a,body:r,head:o,armL:h,armR:f,colors:["#5fbf3a","#8a5a36","#ffd93b","#ff6b8a"]}}function Ng(){const i=new It,t=$(0,0,0,i),e=ct("metal"),n=ct("gold"),s="#3668c4",a=$(-.56,1.2,0,t),r=$(.56,1.2,0,t);for(const _ of[a,r])u(.64,1.2,.7,s,0,-.6,0,_),u(.76,.3,.96,e,0,-1.05,.1,_),u(.68,.14,.74,n,0,-.45,0,_);const o=$(0,1.2,0,t);u(2.05,1.6,1.28,s,0,.8,0,o),u(2.12,.18,1.34,n,0,.14,0,o),u(1.3,.92,.1,"#26324d",0,.86,.65,o);const l=$(0,.86,.74,o);for(let _=0;_<3;_++){const x=u(.68,.68,.08,n,0,0,0,l);x.rotation.z=_*Math.PI/6}u(.32,.32,.12,H("#4ff0ff",{glow:1.3}),0,0,.03,l);const c=$(0,.95,-.72,o);for(let _=0;_<3;_++){const x=u(1.05,1.05,.1,n,0,0,0,c);x.rotation.z=_*Math.PI/6}const h=$(0,2.78,.06,t),f=1.1;u(1.24,1,f,e,0,.5,0,h),u(1.02,.34,.08,"#1b2438",0,.58,f/2+.02,h),u(.28,.22,.06,H("#5ff2ff",{glow:1.4,flat:!0}),-.24,.58,f/2+.06,h),u(.28,.22,.06,H("#5ff2ff",{glow:1.4,flat:!0}),.24,.58,f/2+.06,h),u(.56,.14,.05,"#2b3448",0,.24,f/2+.03,h),u(.42,.06,.05,H("#ffd93b",{glow:.7,flat:!0}),0,.24,f/2+.05,h),u(1.3,.24,1.16,s,0,1.08,0,h),u(.14,.55,.14,e,0,1.45,0,h),u(.28,.28,.28,H("#ff6b4a",{glow:1.2}),0,1.78,0,h);const d=$(-1.38,2.45,0,t),p=$(1.38,2.45,0,t);for(const[_,x]of[[d,-1],[p,1]])u(.82,.64,.88,n,x*.06,.1,0,_),u(.56,1.05,.6,s,0,-.58,0,_),u(.92,.82,.92,e,0,-1.36,.04,_),u(.45,.45,.1,H("#5ff2ff",{glow:1}),0,-1.36,.52,_);return{root:i,rig:t,legL:a,legR:r,body:o,head:h,armL:d,armR:p,gearB:c,gearF:l,colors:["#3668c4","#ffd93b","#5ff2ff","#a7b0ba"]}}function kg(){const i=new It,t=$(0,0,0,i),e=ct("gold"),n=ct("metal"),s="#6a38b8",a="#d63a52",r=$(-.68,1.42,0,t),o=$(.68,1.42,0,t);for(const m of[r,o])u(.76,1.42,.82,s,0,-.71,0,m),u(.88,.36,1.1,e,0,-1.24,.12,m),u(.8,.18,.86,e,0,-.45,0,m);const l=$(0,1.42,0,t);u(2.45,1.92,1.5,s,0,.96,0,l),u(2.54,.24,1.58,e,0,.16,0,l),u(2.54,.24,1.58,e,0,1.82,0,l);const c=$(0,1.02,.82,l);for(let m=0;m<4;m++){const A=u(.86,.86,.1,e,0,0,0,c);A.rotation.z=m*Math.PI/8}u(.42,.42,.14,H("#ff5ae0",{glow:1.4}),0,0,.04,c);const h=u(2.2,2.35,.14,a,0,.55,-.84,l);h.rotation.x=.14,u(2.26,.22,.18,"#fff7e6",0,1.72,-.82,l);const f=$(0,1.25,-.96,l);for(let m=0;m<3;m++){const A=u(1.35,1.35,.1,e,0,0,0,f);A.rotation.z=m*Math.PI/6}const d=$(0,3.34,.08,t),p=1.26;u(1.42,1.18,p,n,0,.59,0,d);const _=$(0,.05,0,d);an(_,p,{glowEyes:"#ffd93b",mouth:"none",eyeY:.62,eyeTall:.26}),u(.76,.16,.1,"#ffffff",0,.36,p/2+.06,d),u(.22,.22,.1,"#ffffff",-.42,.42,p/2+.06,d),u(.22,.22,.1,"#ffffff",.42,.42,p/2+.06,d),u(.44,.1,.05,"#2a1838",0,.2,p/2+.04,d),u(1.52,.32,1.38,e,0,1.3,0,d);for(const[m,A]of[[-.56,.56],[0,.58],[.56,.56],[-.56,-.56],[.56,-.56]])u(.24,.44,.24,e,m,1.66,A,d);u(.26,.26,.1,H("#ff3b5c",{glow:1.2}),0,1.36,.72,d),u(.2,.2,.1,H("#4fd8ff",{glow:1.2}),-.5,1.36,.72,d),u(.2,.2,.1,H("#7cff6b",{glow:1.2}),.5,1.36,.72,d);const x=$(-1.66,2.95,0,t),g=$(1.66,2.95,0,t);for(const[m,A]of[[x,-1],[g,1]])u(1,.82,1.05,e,A*.08,.14,0,m),u(.68,1.28,.72,s,0,-.68,0,m),u(1.12,1,1.12,e,0,-1.62,.05,m),u(.55,.55,.14,H("#ff5ae0",{glow:1.2}),0,-1.62,.62,m);return{root:i,rig:t,legL:r,legR:o,body:l,head:d,armL:x,armR:g,gearB:f,gearF:c,colors:["#6a38b8","#ffd93b","#ff5ae0","#d63a52","#4fd8ff"]}}function zg(){const i=mn({skin:"#76c44e",shirt:"#3a868c",sleeve:"#3a868c",pants:"#3e4c68",shoes:"#5a3b22",hands:"#76c44e",headSize:.74,face:{mouth:"grin",pupil:"#1a3818",blush:!1,eyeTall:.28}}),t=i.hs;for(const r of[-.18,.18])u(.09,.56,.44,"#6e4526",r,.34,0,i.body);u(.7,.11,.44,"#5a3820",0,.1,0,i.body),u(.14,.12,.05,"#e8b830",0,.1,.23,i.body);const e=ct("barrelWood"),n="#68737d";u(.98,.14,.98,e,0,t+.12,0,i.head),u(.98,.92,.14,e,0,t*.54,-.44,i.head),u(.14,.92,.92,e,-.44,t*.54,0,i.head),u(.14,.92,.92,e,.44,t*.54,0,i.head),u(1.02,.12,1.02,n,0,.04,0,i.head),u(1.02,.1,1.02,n,0,t+.04,0,i.head);for(const r of[-1,1])u(.12,.28,.28,"#4a535c",r*.54,t*.54,0,i.head);u(.94,.12,.12,n,0,t*.94,.44,i.head),u(.94,.12,.12,n,0,t*.12,.44,i.head);const s=new Ot(new ke(.74,.68,.04),new se({color:"#9ff6ff",transparent:!0,opacity:.28,depthWrite:!1}));s.position.set(0,t*.53,.46),s.userData.noFlash=!0,i.head.add(s);for(const[r,o,l,c,h,f]of[[-.22,t+.22,.18,.22,.12,.45],[.18,t+.23,-.1,.28,.12,.36],[.36,t+.04,.32,.14,.42,.12],[-.38,t+.06,.28,.12,.34,.12]])u(c,h,f,"#4b9e3d",r,o,l,i.head);const a=$(0,0,0,i.handR);return a.rotation.x=-.55,u(.09,.09,1.25,ct("wood"),0,0,.45,a),u(.34,.07,.56,ct("plank"),0,0,1.24,a),i.weapon=a,i.colors=["#76c44e","#8c5a32","#52deec","#4b9e3d"],i}function bc(i=!1){const t=new It,e=$(0,0,0,t),n=i?.52:1.08,s=new xs({color:"#5cf4eb",emissive:new kt("#1ea8b8"),emissiveIntensity:.55,transparent:!0,opacity:.68}),a=new Ot(new ke(n,n,n),s);a.position.y=n/2,a.castShadow=!0,e.add(a),u(n*.58,n*.58,n*.58,H("#22bfd0",{glow:.7}),0,n*.48,0,e),u(n*.22,n*.12,n*.12,H("#ffffff",{glow:.9,flat:!0}),-n*.28,n*.82,n*.44,e);const r=$(0,0,0,e);return an(r,n,{eye:"#102830",pupil:"#0b1c22",mouth:"smile",mouthColor:"#10303a",blushColor:"#88fff6",eyeY:.54,mouthY:.28,eyeTall:.22}),{root:t,rig:e,outer:a,size:n,colors:["#5cf4eb","#22bfd0","#b6ffff"]}}function Bg(){const i="#ecebe2",t=mn({skin:i,shirt:"#dddbd0",sleeve:i,pants:"#d2d0c5",shoes:"#b8b6aa",hands:i,headSize:.78,bodyW:.52,limbW:.18,face:{eye:"#2b283a",pupil:"#8be8ff",mouth:"smile",mouthColor:"#484356",blush:!1,eyeTall:.28}});for(const a of[.18,.32,.46])u(.54,.04,.42,"#a8a69a",0,a,0,t.body);const e=$(-.08,.08,.28,t.handL);u(.86,1.04,.14,ct("mossyCrypt"),0,0,0,e),u(.92,.1,.18,"#5a6b6c",0,.5,0,e),u(.92,.1,.18,"#5a6b6c",0,-.5,0,e);const n=H("#a2c8be",{glow:.35});u(.46,.08,.05,n,0,.2,.09,e),u(.08,.44,.05,n,.2,.02,.09,e),u(.42,.08,.05,n,.02,-.18,.09,e),u(.08,.26,.05,n,-.16,-.04,.09,e),u(.22,.08,.05,n,-.02,.05,.09,e),u(.32,.14,.18,"#4f9e44",-.22,.54,.02,e),t.shield=e;const s=$(0,0,0,t.handR);return s.rotation.x=-.5,u(.14,.06,.88,ct("metal"),0,0,.62,s),u(.36,.08,.09,"#7a5230",0,0,.18,s),u(.08,.08,.24,"#5a3a20",0,0,.02,s),t.weapon=s,t.colors=[i,"#6f8588","#4f9e44","#a7b0ba"],t}function Fg(){const i=new It,t=$(0,.85,0,i),e="#3d80c8",n="#f4e09a",s="#e8c468";u(.95,.5,.95,e,0,.22,0,t),u(.95,.44,.95,n,0,-.22,0,t),u(.78,.16,.78,e,0,.52,0,t),u(.78,.14,.78,n,0,-.48,0,t);const a=$(0,-.35,0,t);an(a,.96,{mouth:"o",mouthColor:"#c8723a",eyeY:.52,mouthY:.26,pupil:"#162844"});const r=[[0,.66,0],[.55,.26,.3],[-.55,.26,.3],[.55,.26,-.3],[-.55,.26,-.3],[.54,-.24,.28],[-.54,-.24,.28],[.3,.56,.32],[-.3,.56,.32],[.3,.56,-.32],[-.3,.56,-.32],[0,-.62,.2],[0,.2,-.58],[0,-.2,-.58]];for(const[h,f,d]of r)u(.14,.14,.14,f>0?"#68b4f4":s,h,f,d,t);const o=$(-.54,0,.05,t);u(.28,.14,.24,"#7ac6ff",-.14,0,0,o);const l=$(.54,0,.05,t);u(.28,.14,.24,"#7ac6ff",.14,0,0,l);const c=$(0,.04,-.52,t);return u(.1,.44,.34,"#5ba8ee",0,0,-.16,c),{root:i,rig:t,finL:o,finR:l,tail:c,colors:[e,n,"#7ac6ff","#ffd93b"]}}function Og(){const i=new It,t=$(0,1.5,0,i),e="#6e42ad",n="#4a2a7d",s=H("#4ef6ff",{glow:1});u(.46,.52,.42,n,0,-.14,0,t);const a=$(0,.08,.1,t),r=.54;u(r,r,r,e,0,r/2,0,a),an(a,r,{glowEyes:"#ff96e6",mouth:"smile",mouthColor:"#ffffff",eyeY:.52,mouthY:.22});for(const c of[-1,1])u(.14,.26,.12,e,c*.2,r+.1,0,a),u(.08,.16,.05,"#b67aff",c*.2,r+.08,.05,a);const o=$(-.22,.06,-.04,t);u(.75,.06,.48,e,-.38,0,0,o),u(.48,.06,.36,e,-.92,.05,.04,o),u(1.18,.08,.09,s,-.6,.02,.24,o),u(.95,.07,.08,s,-.58,.02,-.22,o);const l=$(.22,.06,-.04,t);return u(.75,.06,.48,e,.38,0,0,l),u(.48,.06,.36,e,.92,.05,.04,l),u(1.18,.08,.09,s,.6,.02,.24,l),u(.95,.07,.08,s,.58,.02,-.22,l),{root:i,rig:t,head:a,wingL:o,wingR:l,colors:[e,"#4ef6ff","#b67aff","#ff96e6"]}}function Hg(){const i=new It,t=$(0,0,0,i),e="#e6722a",n="#f5923e",s="#b64a16",a=ct("mossyCrypt"),r=$(0,.72,0,t);u(1.9,.85,1.85,e,0,.32,0,r),u(1.65,.3,1.55,n,0,.8,0,r);for(const f of[-.42,.42])u(.16,.34,.16,e,f,.72,.88,r),u(.26,.26,.22,"#ffffff",f,.92,.92,r),u(.14,.14,.06,"#1e1828",f,.92,1.04,r);u(.56,.1,.06,"#5c1f0a",0,.28,.94,r);const o=$(0,.95,-.1,r);u(1.85,.36,1.55,a,0,.14,0,o);for(const f of[-.66,.66])u(.42,1.15,.48,a,f,.85,0,o);u(1.76,.42,.54,a,0,1.56,0,o),u(1.25,.24,.48,ct("cryptStone"),0,1.84,0,o),u(.45,.22,.58,"#4ea042",-.52,1.72,.04,o),u(.22,.58,.14,"#4ea042",-.78,1.24,.28,o),u(.32,.18,.56,"#5ab84c",.48,.36,.45,o);const l=[];for(const f of[-1,1])for(let d=0;d<3;d++){const p=.48-d*.48,_=$(f*.92,.55,p,t);u(.68,.22,.22,s,f*.34,.02,0,_);const x=u(.22,.68,.22,e,f*.68,-.26,0,_);x.rotation.z=f*.22,l.push({p:_,sx:f,i:d})}const c=$(-.98,.85,.72,t),h=$(.98,.85,.72,t);for(const[f,d]of[[c,-1],[h,1]])u(.42,.38,.65,s,d*.18,0,.28,f),u(.76,.64,.92,n,d*.26,.06,.95,f),u(.3,.22,.48,e,d*.04,.22,1.54,f),u(.3,.2,.46,s,d*.04,-.14,1.52,f);return{root:i,rig:t,body:r,legs:l,armL:c,armR:h,colors:[e,n,"#6f8588","#4ea042","#7ef6ff"]}}function Gg(){const i="#ecebe2",t="#225e66",e="#59328f",n=ct("gold"),s=mn({skin:i,shirt:t,sleeve:t,pants:e,shoes:"#2c1f44",hands:i,headSize:.92,legH:.78,bodyH:.98,bodyW:.88,limbW:.3,face:{eye:"#1a1e2e",pupil:"#5ff6ff",mouth:"smile",mouthColor:"#363244",blush:!1,eyeTall:.3}}),a=s.hs;u(1.06,.72,.66,e,0,-.34,0,s.body),u(1.1,.12,.7,n,0,-.66,0,s.body),u(.32,.92,.48,e,0,.42,.04,s.body),u(.92,.12,.48,n,0,.12,0,s.body),u(.24,.28,.08,H("#4ff4ff",{glow:1.2}),0,.68,.26,s.body);for(const c of[s.armL,s.armR])u(.46,.24,.48,e,0,.04,0,c),u(.48,.08,.5,n,0,.16,0,c);u(a+.18,.22,a+.18,t,0,a+.06,0,s.head),u(.14,a+.1,a+.18,t,-(a/2+.09),a*.52,0,s.head),u(.14,a+.1,a+.18,t,a/2+.09,a*.52,0,s.head),u(a+.18,a+.12,.16,t,0,a*.52,-(a/2+.08),s.head),u(a+.22,.24,a+.22,n,0,a+.24,0,s.head);for(const[c,h]of[[-.4,.44],[0,.46],[.4,.44],[-.4,-.44],[.4,-.44]])u(.18,.28,.18,n,c,a+.48,h,s.head);u(.18,.18,.06,H("#4ff4ff",{glow:1.3}),0,a+.26,a/2+.14,s.head);const r=$(0,0,0,s.handR);u(.12,2.35,.12,ct("metal"),0,.45,0,r),u(.32,.14,.32,n,0,1.56,0,r);const o=$(0,1.98,0,r),l=u(.38,.58,.38,H("#52ecff",{glow:1.3}),0,0,0,o);return l.rotation.y=Math.PI/4,u(.22,.72,.22,H("#d6ffff",{glow:1.5}),0,.04,0,o),s.root.scale.setScalar(1.28),s.staff=r,s.crystal=o,s.colors=[t,e,"#ffd93b","#52ecff",i],s}function Vg(){const i=new It,t=$(0,0,0,i),e=ct("mossyCrypt"),n=ct("cryptStone"),s="#52a044",a=H("#4cf8ff",{glow:1.4,flat:!0}),r=$(-.74,1.5,0,t),o=$(.74,1.5,0,t);for(const[g,m]of[[r,-1],[o,1]])u(.84,1.5,.9,e,0,-.75,0,g),u(.96,.36,1.12,n,0,-1.32,.1,g),u(.46,.1,.06,a,0,-.58,.47,g),u(.1,.34,.06,a,m*.16,-.78,.47,g),u(.42,.18,.4,s,m*.2,-.15,.28,g);const l=$(0,1.5,0,t);u(2.65,2.05,1.58,e,0,1.02,0,l),u(2.74,.3,1.66,s,0,1.98,0,l),u(.92,.92,.16,"#26383e",0,1.08,.78,l);const c=$(0,1.08,.9,l);u(.56,.56,.56,H("#4cf8ff",{glow:1.5}),0,0,0,c).rotation.set(Math.PI/4,Math.PI/4,0),u(.28,.28,.28,H("#ffffff",{glow:1.8,flat:!0}),0,0,.1,c);for(const g of[-1,1])u(.42,.1,.06,a,g*.85,1.32,.81,l),u(.1,.44,.06,a,g*.98,1.12,.81,l),u(.34,.1,.06,a,g*.82,.92,.81,l);const f=$(0,3.55,.08,t),d=1.24;u(1.38,1.16,d,e,0,.58,0,f),u(1.44,.24,d+.08,s,0,1.18,0,f);const p=$(0,.06,0,f);an(p,d,{glowEyes:"#62fbff",mouth:"none",eyeY:.58,eyeTall:.22}),u(.84,.14,.08,n,0,.92,d/2+.03,f),u(.54,.1,.06,"#28363a",0,.22,d/2+.03,f);const _=$(-1.76,3.12,0,t),x=$(1.76,3.12,0,t);for(const[g,m]of[[_,-1],[x,1]])u(1.08,.92,1.12,e,ya(m)*.08,.16,0,g),u(1.12,.22,1.16,s,ya(m)*.08,.62,0,g),u(.76,1.36,.82,n,0,-.72,0,g),u(1.16,1.06,1.16,e,0,-1.72,.06,g),u(.42,.1,.06,a,ya(m)*.1,.18,.58,g),u(.1,.42,.06,a,ya(m)*.25,.02,.58,g),u(.46,.1,.06,a,0,-1.62,.66,g),u(.1,.4,.06,a,0,-1.8,.66,g);return{root:i,rig:t,legL:r,legR:o,body:l,head:f,armL:_,armR:x,core:c,colors:["#6f8588","#52a044","#4cf8ff","#ffffff"]}}function ya(i){return i<0?-1:1}const Wg={zombie:{name:"Goofy Zombie",hp:60,speed:2.55,radius:.55,dmg:14,range:1.48,cd:1.18,stars:16,coins:[5,8],heartChance:1,heartValue:15,build:Lg},skeleton:{name:"Skeleton Archer",hp:49,speed:2.8,radius:.52,dmg:12,range:8.8,cd:1.75,stars:20,coins:[5,8],heartChance:1,heartValue:15,build:Dg},boss:{name:"CAPTAIN CLANK JR.",tier:"MINI-BOSS",tierClass:"mini",hp:690,damageScale:.7,speed:2.45,radius:1.25,dmg:24,slamDmg:29,chargeDmg:22,punchDmg:19,slamRad:4.3,range:2.4,cd:1.35,stars:45,coins:[40,40],heartDrops:3,heartValue:20,build:Ig,isBoss:!0},bramble:{name:"BRAMBLE CHOMPER",tier:"MINI-BOSS",tierClass:"mini",hp:648,damageScale:.7,speed:2.35,radius:1.3,dmg:22,slamDmg:26,punchDmg:18,slamRad:4.5,range:2.5,cd:1.4,stars:45,coins:[40,40],heartDrops:3,heartValue:20,build:Ug,isBoss:!0},midboss:{name:"GENERAL GEARBOT",tier:"MIDDLE BOSS",tierClass:"middle",hp:1044,damageScale:.7,speed:2.55,radius:1.45,dmg:26,slamDmg:32,chargeDmg:24,punchDmg:22,slamRad:4.9,range:2.8,cd:1.25,stars:65,coins:[75,75],heartDrops:4,heartValue:20,build:Ng,isBoss:!0},finalboss:{name:"EMPEROR CLANK-REX",tier:"FINAL BOSS",tierClass:"final",hp:1548,damageScale:.7,speed:2.65,radius:1.7,dmg:30,slamDmg:34,chargeDmg:26,punchDmg:24,slamRad:5.5,range:3.1,cd:1.15,stars:100,coins:[150,150],heartDrops:5,heartValue:20,build:kg,isBoss:!0},bubbleDiver:{name:"Bubble Diver",hp:72,speed:2.65,radius:.58,dmg:17,range:1.6,cd:1.25,stars:18,coins:[5,8],heartChance:1,heartValue:15,build:zg},crystalSlime:{name:"Crystal Slime",hp:66,speed:2.45,radius:.62,dmg:15,range:1.35,cd:1.2,stars:16,coins:[5,8],heartChance:.75,heartValue:15,splits:!0,build:()=>bc(!1)},miniSlime:{name:"Mini Crystal Slime",hp:28,speed:3.1,radius:.36,dmg:10,range:1.05,cd:1.05,stars:12,coins:[2,3],heartChance:1,heartValue:15,build:()=>bc(!0)},shieldSkeleton:{name:"Shield Skeleton",hp:78,speed:2.5,radius:.58,dmg:18,range:1.55,cd:1.25,stars:20,coins:[12,15],heartChance:1,heartValue:15,hasShield:!0,build:Bg},glowPuffer:{name:"Glow-Puffer",hp:58,speed:2.75,radius:.58,dmg:0,range:2.4,cd:2.6,stars:18,coins:[12,15],heartChance:1,heartValue:15,flying:!0,build:Fg},crystalBat:{name:"Crystal Bat",hp:54,speed:3.55,radius:.5,dmg:16,range:7.5,cd:2.2,stars:18,coins:[2,3],heartChance:1,heartValue:15,flying:!0,build:Og},snapperClaw:{name:"SNAPPER CLAW",tier:"MINI-BOSS",tierClass:"mini",hp:780,damageScale:.7,speed:2.8,radius:1.5,dmg:24,slamDmg:28,punchDmg:20,slamRad:4.6,range:2.7,cd:1.3,stars:55,coins:[40,40],heartDrops:3,heartValue:20,build:Hg,isBoss:!0},cryptCaller:{name:"CRYPT CALLER",tier:"MIDDLE BOSS",tierClass:"middle",hp:1180,damageScale:.7,speed:2.65,radius:1.1,dmg:26,slamDmg:30,punchDmg:20,slamRad:5,range:7.5,cd:1.4,stars:75,coins:[75,75],heartDrops:4,heartValue:20,build:Gg,isBoss:!0},sunkenTitan:{name:"THE SUNKEN TITAN",tier:"BIG BOSS",tierClass:"titan",hp:1750,damageScale:.7,speed:2.5,radius:1.8,dmg:32,slamDmg:36,punchDmg:26,slamRad:5.6,range:3.3,cd:1.2,stars:100,coins:[150,150],heartDrops:5,heartValue:20,build:Vg,isBoss:!0}};class wo{constructor(t,e,n,s,a,r,o,l=null){this.scene=t,this.kind=e,this.spec=Wg[e],this.fx=s,this.projectiles=a,this.pickups=r,this.onDefeat=o,this.onSummon=l,this.model=this.spec.build(),this.root=this.model.root,this.pos=n.clone(),this.pos.y=0,this.yaw=0,this.radius=this.spec.radius,this.maxHp=this.spec.hp,this.hp=this.maxHp,this.alive=!0,this.isBoss=!!this.spec.isBoss,this.phase2=!1,this.animT=Math.random()*6,this.spawnPop=.4,this.flashT=0,this.slowT=0,this.cd=.7+Math.random()*.45,this.knockVel=new y,this.nav={avoidSide:Math.random()<.5?1:-1},this.state="chase",this.stateT=0,this.slamCd=2.8,this.specialCd=4.6,this.summonCd=8.5,this.bubbleCd=3.2,this.beamTicks=0,this.beamAngle=0,this.strafeDir=Math.random()<.5?1:-1,this.strafeT=2.4,this.chargeDir=new y,this.leapStart=new y,this.leapTarget=new y,this.swoopDir=new y,this.telegraph=null,this.isBoss||this._buildMiniBar(),this.root.position.copy(this.pos),this.root.scale.setScalar(.01),t.add(this.root),this.fx.puff(this.pos,this.isBoss?14:7,"#ffffff"),st.play("spawn")}_buildMiniBar(){const t=new It;t.position.y=this.kind==="crystalBat"?2.55:this.kind==="miniSlime"?1.15:2.35;const e=new Ot(new Ri(1.1,.16),new se({color:"#1b1d2a",side:ge})),n=new Ot(new Ri(1.02,.1),new se({color:"#ff5268",side:ge}));n.position.z=.01,e.userData.noFlash=n.userData.noFlash=!0,t.add(e,n),t.visible=!1,this.root.add(t),this.bar={g:t,fill:n}}takeDamage(t,{knockDir:e=null,knockback:n=2.5,crit:s=!1,slow:a=0,word:r=null,attackerPos:o=null,bypassShield:l=!1}={}){if(!this.alive)return;if(this.spec.hasShield&&!l&&o){const h=Math.atan2(o.x-this.pos.x,o.z-this.pos.z);if(Math.abs(Se(this.yaw,h))<1.12){st.play("tink"),this.fx.burst(this.pos.clone().add(new y(Math.sin(this.yaw)*.6,1.1,Math.cos(this.yaw)*.6)),{count:10,colors:["#ffffff","#ffd93b","#bfeaff"],speed:5,up:3,size:.12,life:.35}),this.fx.text(this.pos.clone().add(new y(0,2.25,0)),"CLANG!",{color:"#e8f6ff",stroke:"#2c4654",size:.66,life:.7}),e&&this.knockVel.copy(e).setY(0).normalize().multiplyScalar(1.8);return}}const c=this.spec.damageScale?Math.max(1,Math.round(t*this.spec.damageScale)):t;if(this.hp=Math.max(0,this.hp-c),this.flashT=.12,fs(this.root,!0,hs),a>0&&(this.slowT=Math.max(this.slowT,a)),this.bar){this.bar.g.visible=!0;const h=Math.max(.01,this.hp/this.maxHp);this.bar.fill.scale.x=h,this.bar.fill.position.x=-(1-h)*.51}if(st.play("bonk"),this.fx.bonk(this.pos,r),this.fx.damage(this.pos,c,{crit:s}),e&&!this.isBoss?this.knockVel.copy(e).setY(0).normalize().multiplyScalar(n):e&&this.isBoss&&this.knockVel.copy(e).setY(0).normalize().multiplyScalar(n*.16),(this.kind==="finalboss"||this.kind==="sunkenTitan")&&!this.phase2&&this.hp>0&&this.hp<=this.maxHp*.5){this.phase2=!0,st.play("super"),this.fx.shake(.75),this.fx.sparkleRing(this.pos,3.4,18,"star"),this.fx.confetti(this.pos.clone().add(new y(0,2.5,0)),45);const h=this.kind==="sunkenTitan"?"TIDAL OVERDRIVE!":"SUPER ROYAL MODE!";this.fx.text(this.pos.clone().add(new y(0,4.7,0)),h,{color:this.kind==="sunkenTitan"?"#5cf8ff":"#ffd93b",stroke:"#16384c",size:.85,life:1.6})}this.hp<=0&&this.die()}die(){if(!this.alive)return;if(this.alive=!1,this._clearTelegraph(),this.scene.remove(this.root),this.spec.splits&&this.onSummon&&(this.onSummon(this.pos,"miniSlime",2),this.fx.text(this.pos.clone().add(new y(0,1.8,0)),"SPLIT!",{color:"#6ef8ff",stroke:"#124658",size:.62,life:.8})),st.play("pop"),this.fx.pop(this.pos,this.model.colors||["#7cff6b"]),this.isBoss){const e=this.kind==="finalboss"||this.kind==="sunkenTitan"?140:90;this.fx.confetti(this.pos.clone().add(new y(0,2,0)),e),this.fx.shake(.85);const n=this.spec.heartDrops||3,s=this.spec.heartValue||20;for(let a=0;a<n;a++){const r=a/n*Math.PI*2;this.pickups.spawnHeart(this.pos.clone().add(new y(Math.cos(r)*1,0,Math.sin(r)*1)),s)}}else Math.random()<this.spec.heartChance&&this.pickups.spawnHeart(this.pos,this.spec.heartValue||15);const t=hh(ie.getEquippedArmor());if(t&&t.extraHeartChance&&Math.random()<t.extraHeartChance&&this.pickups.spawnHeart(this.pos.clone().add(new y(.65,0,-.55)),this.spec.heartValue||15),this.pickups.spawnStars(this.pos,this.isBoss?10:4,this.spec.stars),this.spec.coins){const[e,n]=this.spec.coins,s=e+Math.floor(Math.random()*(n-e+1));this.pickups.spawnCoins(this.pos,s,this.isBoss)}this.onDefeat&&this.onDefeat(this)}_clearTelegraph(){if(this.telegraph){this.scene.remove(this.telegraph.group);for(const t of this.telegraph.geos)t.dispose();for(const t of this.telegraph.mats)t.dispose();this.telegraph=null}}_createRingTelegraph(t,e,{color:n="#ff3b4f",fillCol:s="#ff4f5e",label:a="DANGER!"}={}){this._clearTelegraph();const r=new It;r.position.set(t.x,.09,t.z);const o=new sn(e-.22,e,44),l=new se({color:n,transparent:!0,opacity:.95,side:ge,depthWrite:!1}),c=new Ot(o,l);c.rotation.x=-Math.PI/2;const h=new Ir(e,44),f=new se({color:s,transparent:!0,opacity:.24,side:ge,depthWrite:!1}),d=new Ot(h,f);d.rotation.x=-Math.PI/2,d.scale.setScalar(.08),r.add(c,d),this.scene.add(r),this.telegraph={group:r,outer:c,fill:d,outerMat:l,fillMat:f,radius:e,center:t.clone(),geos:[o,h],mats:[l,f]},a&&this.fx.text(t.clone().add(new y(0,this.isBoss?3.8:2.2,0)),a,{color:n,stroke:"#3a1420",size:this.isBoss?.74:.56,life:.95}),st.play("warn")}_createLineTelegraph(t,e,n=8.5){this._clearTelegraph();const s=new It;s.position.set(t.x,.1,t.z),s.rotation.y=e;const a=new Ri(1.1,n),r=new se({color:"#ff4f7b",transparent:!0,opacity:.35,side:ge,depthWrite:!1}),o=new Ot(a,r);o.rotation.x=-Math.PI/2,o.position.z=n/2,s.add(o),this.scene.add(s),this.telegraph={group:s,fillMat:r,outerMat:r,geos:[a],mats:[r]},st.play("warn")}cleanup(){this._clearTelegraph(),this.scene.remove(this.root)}update(t,{player:e,pet:n,level:s,camera:a,enemies:r,zoneSpawns:o}){if(!this.alive)return;if(this.animT+=t,this.spawnPop>0){this.spawnPop=Math.max(0,this.spawnPop-t);const d=1-this.spawnPop/.4,p=d<.7?d/.7*1.12:1.12-(d-.7)/.3*.12;this.root.scale.setScalar(Math.max(.01,p))}else this.root.scale.setScalar(1);this.flashT>0&&(this.flashT-=t,this.flashT<=0&&fs(this.root,!1,hs)),this.slowT>0&&(this.slowT-=t,Math.random()<t*8&&this.fx.particle(this.pos.clone().add(new y((Math.random()-.5)*.9,1,(Math.random()-.5)*.9)),new y(0,.8,0),{color:"#8fe8ff",size:.12,life:.35,grav:0,floor:!1})),this.bar&&this.bar.g.visible&&this.bar.g.quaternion.copy(a.quaternion),this.knockVel.lengthSq()>.05&&(this.spec.flying?(this.pos.x+=this.knockVel.x*t,this.pos.z+=this.knockVel.z*t):bn(this.pos,this.knockVel.x*t,this.knockVel.z*t,this.radius,s),this.knockVel.multiplyScalar(Math.pow(.06,t))),this.cd>0&&(this.cd-=t);const l=(this.slowT>0?.48:1)*(this.phase2?1.18:1);let c=e;const h=Math.hypot(e.pos.x-this.pos.x,e.pos.z-this.pos.z);n&&!n.napping&&!this.isBoss&&Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z)<h*.55&&(c=n);const f={player:e,pet:n,target:c,level:s,speedMult:l,enemies:r,zoneSpawns:o};switch(this.kind){case"skeleton":this._updateSkeleton(t,f);break;case"bubbleDiver":this._updateBubbleDiver(t,f);break;case"crystalSlime":case"miniSlime":this._updateSlime(t,f);break;case"glowPuffer":this._updateGlowPuffer(t,f);break;case"crystalBat":this._updateCrystalBat(t,f);break;case"snapperClaw":this._updateSnapperClaw(t,f);break;case"cryptCaller":this._updateCryptCaller(t,f);break;case"sunkenTitan":this._updateSunkenTitan(t,f);break;default:this.isBoss?this._updateLevel1Boss(t,f):this._updateMeleeMob(t,f)}this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}_updateMeleeMob(t,{target:e,level:n,speedMult:s,enemies:a}){const r=e.pos.x-this.pos.x,o=e.pos.z-this.pos.z,l=Math.hypot(r,o);if(this.state==="windup"){if(this.stateT-=t,this.model.armR.rotation.x=-2.35,this.spec.hasShield||(this.model.armL.rotation.x=-2.35),this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd,this.model.armR.rotation.x=-1,l<=this.spec.range+.65)){const f=new y(r,0,o).normalize();e.takeDamage?e.takeDamage(this.spec.dmg,f):e.takeHit&&e.takeHit(this.spec.dmg)}return}let c=!1,h=Math.atan2(r,o);if(l>this.spec.range){const f=this.spec.speed*s;h=Rn(this.pos,e.pos,f,t,this.radius,n,this.nav,a),c=!0}else this.cd<=0&&(this.state="windup",this.stateT=.34);this.yaw+=Se(this.yaw,h)*Math.min(1,t*10),Wn(this.model,this.animT*.9,c,{armBase:this.spec.hasShield?-.55:-1.35}),this.spec.hasShield&&(this.model.armL.rotation.x=-.9)}_updateBubbleDiver(t,{player:e,target:n,level:s,speedMult:a,enemies:r}){const o=s.isWater&&s.isWater(this.pos.x,this.pos.z),l=o?1.4:1;this.bubbleCd-=t,o&&Math.random()<t*8&&this.fx.particle(this.pos.clone().add(new y(0,.2,0)),new y((Math.random()-.5)*2,2.2,(Math.random()-.5)*2),{color:"#8ff8ff",size:.1,life:.35});const c=n.pos.x-this.pos.x,h=n.pos.z-this.pos.z,f=Math.hypot(c,h);if(this.state==="bubble"){if(this.stateT-=t,this.yaw+=Se(this.yaw,Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z))*Math.min(1,t*10),this.stateT<=0){this.state="chase",this.bubbleCd=4.6;const d=new y(Math.sin(this.yaw),0,Math.cos(this.yaw));this.projectiles.spawn({kind:"bubble",team:"enemy",trapBubble:!0,pos:this.pos.clone().add(new y(0,1.35,0)).addScaledVector(d,.7),vel:d.multiplyScalar(7.4),dmg:0,radius:.55,life:3,trailColor:"#9ff8ff"}),st.play("pop")}return}if(this.bubbleCd<=0&&f>3.2&&f<11.5&&e.bubbleT<=0){this.state="bubble",this.stateT=.45;return}this._updateMeleeMob(t,{target:n,level:s,speedMult:a*l,enemies:r})}_updateSlime(t,{target:e,level:n,speedMult:s,enemies:a}){const r=e.pos.x-this.pos.x,o=e.pos.z-this.pos.z,l=Math.hypot(r,o),c=this.kind==="miniSlime"?8.5:5.5,h=Math.abs(Math.sin(this.animT*c));this.model.rig.position.y=h*(this.kind==="miniSlime"?.55:.78);const f=1+(.5-h)*.24;this.model.rig.scale.set(f,1/f,f);let d=Math.atan2(r,o);if(l>this.spec.range){const p=this.spec.speed*s*(.45+h*.9);d=Rn(this.pos,e.pos,p,t,this.radius,n,this.nav,a)}else if(this.cd<=0){this.cd=this.spec.cd;const p=new y(r,0,o).normalize();e.takeDamage?e.takeDamage(this.spec.dmg,p):e.takeHit&&e.takeHit(this.spec.dmg)}this.yaw+=Se(this.yaw,d)*Math.min(1,t*10)}_updateGlowPuffer(t,{player:e,level:n,speedMult:s}){this.model.finL.rotation.z=Math.sin(this.animT*14)*.45,this.model.finR.rotation.z=-Math.sin(this.animT*14)*.45,this.model.tail.rotation.y=Math.sin(this.animT*11)*.4,this.model.rig.position.y=.85+Math.sin(this.animT*3.5)*.14;const a=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,o=Math.hypot(a,r);if(this.yaw+=Se(this.yaw,Math.atan2(a,r))*Math.min(1,t*8),this.state==="puff"){this.stateT-=t;const l=1-Math.max(0,this.stateT/1),c=1+l*.62;if(this.model.rig.scale.setScalar(c),this.telegraph&&(this.telegraph.fill.scale.setScalar(.12+l*.88),this.telegraph.fillMat.opacity=.2+l*.35),this.stateT<=0&&(this._clearTelegraph(),this.model.rig.scale.setScalar(1),this.state="chase",this.cd=this.spec.cd,this.fx.ring(this.pos,3.6,"#ffd93b",.4),this.fx.burst(this.pos.clone().add(new y(0,.9,0)),{count:18,colors:["#ffd93b","#7ef8ff","#ffffff","#3d80c8"],speed:5.5,up:4,size:.15,life:.55}),st.play("pop"),o<=3.6+e.radius)){const f=e.pos.clone().sub(this.pos).setY(0).normalize();e.bounce(f,11.5)}return}if(this.model.rig.scale.setScalar(1),o>this.spec.range){const l=this.spec.speed*s,c=this.pos.x+a/o*l*t,h=this.pos.z+r/o*l*t;n.isLand(c,h)&&(this.pos.x=c,this.pos.z=h)}else this.cd<=0&&(this.state="puff",this.stateT=1,this._createRingTelegraph(this.pos,3.6,{color:"#ffd93b",fillCol:"#ffe868",label:"PUFF!"}))}_updateCrystalBat(t,{player:e,level:n,speedMult:s}){this.model.wingL.rotation.z=Math.sin(this.animT*18)*.72,this.model.wingR.rotation.z=-Math.sin(this.animT*18)*.72,this.model.rig.position.y=(this.state==="swoop"?.95:1.55)+Math.sin(this.animT*5)*.15;const a=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,o=Math.hypot(a,r);if(this.state==="aimSwoop"){this.stateT-=t,this.stateT<=0&&(this._clearTelegraph(),this.state="swoop",this.stateT=.58,this.swoopHit=!1,st.play("whoosh"));return}if(this.state==="swoop"){this.stateT-=t;const l=14.5*s,c=this.pos.x+this.swoopDir.x*l*t,h=this.pos.z+this.swoopDir.z*l*t;n.isLand(c,h)&&(this.pos.x=c,this.pos.z=h),!this.swoopHit&&o<e.radius+.75&&(this.swoopHit=!0,e.takeDamage(this.spec.dmg,this.swoopDir)),this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd);return}if(this.yaw+=Se(this.yaw,Math.atan2(a,r))*Math.min(1,t*10),o>this.spec.range){const l=this.spec.speed*s,c=this.pos.x+a/o*l*t,h=this.pos.z+r/o*l*t;n.isLand(c,h)&&(this.pos.x=c,this.pos.z=h)}else if(this.cd<=0&&o>1.8){this.state="aimSwoop",this.stateT=.78;const l=Math.atan2(a,r);this.yaw=l,this.swoopDir.set(Math.sin(l),0,Math.cos(l)),this._createLineTelegraph(this.pos,l,8.5)}}_updateSkeleton(t,{target:e,level:n,speedMult:s,enemies:a}){const r=e.pos.x-this.pos.x,o=e.pos.z-this.pos.z,l=Math.hypot(r,o);if(this.state==="shoot"){if(this.yaw+=Se(this.yaw,Math.atan2(r,o))*Math.min(1,t*9),this.stateT-=t,this.model.armL.rotation.x=-1.55,this.model.armR.rotation.x=-1.55,this.stateT<=0){this.state="chase",this.cd=this.spec.cd;const d=new y(Math.sin(this.yaw),0,Math.cos(this.yaw));this.projectiles.spawn({kind:"enemyArrow",team:"enemy",pos:this.pos.clone().add(new y(0,1.05,0)).addScaledVector(d,.7),vel:d.multiplyScalar(12.2),dmg:this.spec.dmg,radius:.36,life:2.3,trailColor:"#ff7a7a"}),st.play("shoot")}return}let c=!1,h=Math.atan2(r,o);const f=this.spec.speed*s;if(l>this.spec.range)h=Rn(this.pos,e.pos,f,t,this.radius,n,this.nav,a),c=!0;else if(l<4.5){const d=new y(this.pos.x-r/Math.max(.1,l)*3,0,this.pos.z-o/Math.max(.1,l)*3);Rn(this.pos,d,f*.85,t,this.radius,n,this.nav,a),c=!0}else this.cd<=0&&(this.state="shoot",this.stateT=.44,this.fx.sprite(this.pos.clone().add(new y(0,1.5,0)),"sparkle",{life:.35,scale:.7,color:"#ff8888"}));this.yaw+=Se(this.yaw,h)*Math.min(1,t*9),Wn(this.model,this.animT,c)}_updateSnapperClaw(t,{player:e,pet:n,level:s,speedMult:a,enemies:r}){const o=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,c=Math.hypot(o,l);this.slamCd-=t,this.specialCd-=t;for(const x of this.model.legs)x.p.rotation.z=Math.sin(this.animT*12+x.i*1.4)*.22*x.sx;if(this.model.armL.rotation.y=Math.sin(this.animT*6)*.16,this.model.armR.rotation.y=-Math.sin(this.animT*6)*.16,this.state==="slam"){this.stateT-=t;const x=1-Math.max(0,this.stateT/1.15);if(this.model.armL.rotation.x=-x*1.8,this.model.armR.rotation.x=-x*1.8,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+x*.9),this.telegraph.fillMat.opacity=.24+x*.36),this.stateT<=0){const g=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.model.armL.rotation.x=0,this.model.armR.rotation.x=0,this.state="chase",this.slamCd=4.4,this._slamImpact(this.pos,g,this.spec.slamDmg,e,n)}return}if(this.state==="beam"){this.stateT-=t;const x=1-Math.max(0,this.stateT/1.5),g=this.beamAngle-.85+x*1.7;if(this.yaw=g,this.beamTicks-=t,this.beamTicks<=0){this.beamTicks=.16;const m=new y(Math.sin(g),0,Math.cos(g));this.projectiles.spawn({kind:"bubble",team:"enemy",trapBubble:!0,pos:this.pos.clone().add(new y(0,1.15,0)).addScaledVector(m,1.5),vel:m.multiplyScalar(10.5),dmg:10,radius:.56,life:1.8,trailColor:"#7ef8ff"}),st.play("pop")}this.stateT<=0&&(this.state="chase",this.specialCd=5.2);return}if(this.yaw+=Se(this.yaw,Math.atan2(o,l))*Math.min(1,t*8),this.slamCd<=0&&c<5.6){this.state="slam",this.stateT=1.15,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:"CLAW CRUSH!"});return}if(this.specialCd<=0&&c<13.5){this.state="beam",this.stateT=1.5,this.beamTicks=0,this.beamAngle=Math.atan2(o,l),this.fx.text(this.pos.clone().add(new y(0,3.6,0)),"BUBBLE BEAM!",{color:"#7ef8ff",stroke:"#10445a",size:.72,life:1}),st.play("warn");return}this.strafeT-=t,this.strafeT<=0&&(this.strafeT=2+Math.random()*1.5,this.strafeDir*=-1);const h=Math.atan2(o,l),d=c>4.2?1:-.3,p=this.pos.x+(Math.sin(h)*d+Math.cos(h)*this.strafeDir*.9)*3.5,_=this.pos.z+(Math.cos(h)*d-Math.sin(h)*this.strafeDir*.9)*3.5;Rn(this.pos,new y(p,0,_),this.spec.speed*a,t,this.radius,s,this.nav,r)}_updateCryptCaller(t,{player:e,pet:n,level:s,speedMult:a,enemies:r,zoneSpawns:o}){this.model.crystal&&(this.model.crystal.rotation.y+=t*3.5);const l=e.pos.x-this.pos.x,c=e.pos.z-this.pos.z,h=Math.hypot(l,c);if(this.slamCd-=t,this.specialCd-=t,this.summonCd-=t,this.state==="slam"){this.stateT-=t;const d=1-Math.max(0,this.stateT/1.15);if(this.model.armR.rotation.x=-2.4,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+d*.9),this.telegraph.fillMat.opacity=.24+d*.36),this.stateT<=0){const p=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.state="chase",this.slamCd=4.8,this._slamImpact(this.pos,p,this.spec.slamDmg,e,n)}return}if(this.state==="volley"){if(this.stateT-=t,this.model.armR.rotation.x=-1.9,this.stateT<=0){this.state="chase",this.cd=1.6;const d=Math.atan2(l,c),p=this.pos.clone().add(new y(0,1.8,0));for(const _ of[-.42,-.21,0,.21,.42]){const x=d+_;this.projectiles.spawn({kind:"crystalBolt",team:"enemy",pos:p,vel:new y(Math.sin(x)*11.8,0,Math.cos(x)*11.8),dmg:16,radius:.42,life:2.6,trailColor:"#52f4ff"})}st.play("magic")}return}if(this.yaw+=Se(this.yaw,Math.atan2(l,c))*Math.min(1,t*9),this.specialCd<=0){this.specialCd=5.4;const d=o&&o.length>0?o:s.spawnPoints,p=d[Math.floor(Math.random()*d.length)];p&&(this.fx.puff(this.pos,10,"#8554c7"),this.fx.sparkleRing(this.pos,1.8,10,"sparkle"),this.pos.copy(p),this.fx.puff(this.pos,10,"#52f4ff"),this.fx.sparkleRing(this.pos,1.8,10,"star"),this.fx.text(this.pos.clone().add(new y(0,3.3,0)),"POOF!",{color:"#b67aff",stroke:"#221038",size:.65,life:.8}),st.play("magic"));return}if(this.summonCd<=0&&this.onSummon){this.summonCd=9.5,this.onSummon(this.pos,"crystalSlime",2),this.fx.text(this.pos.clone().add(new y(0,3.5,0)),"RISE, SLIMES!",{color:"#5cf4eb",stroke:"#103844",size:.7,life:1.1}),st.play("wave");return}if(this.slamCd<=0&&h<5.2){this.state="slam",this.stateT=1.15,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:"CRYPT NOVA!"});return}if(this.cd<=0&&h<14){this.state="volley",this.stateT=.5;return}let f=!1;h>8.5&&(Rn(this.pos,e.pos,this.spec.speed*a,t,this.radius,s,this.nav,r),f=!0),Wn(this.model,this.animT*.8,f)}_updateSunkenTitan(t,{player:e,pet:n,level:s,speedMult:a,enemies:r}){this.model.core&&(this.model.core.rotation.y+=t*(this.phase2?5.5:2.2),this.model.core.rotation.x+=t*(this.phase2?3.5:1.4));const o=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,c=Math.hypot(o,l);if(this.slamCd-=t,this.specialCd-=t,this.state==="slam"){this.stateT-=t;const f=this.phase2?1.05:1.25,d=1-Math.max(0,this.stateT/f);if(this.model.armL.rotation.x=-.5-d*2.5,this.model.armR.rotation.x=-.5-d*2.5,this.model.rig.position.y=Math.sin(d*Math.PI)*.5,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+d*.9),this.telegraph.fillMat.opacity=.24+d*.36),this.stateT<=0){const p=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.model.armL.rotation.x=-.3,this.model.armR.rotation.x=-.3,this.model.rig.position.y=0,this.state="chase",this.slamCd=this.phase2?3.2:4.2,this._slamImpact(this.pos,p,this.spec.slamDmg,e,n),this.projectiles.spawnWaveRing({pos:this.pos,maxRadius:17,speed:this.phase2?8.6:6.8,dmg:18,color:"#4cf8ff"})}return}if(this.state==="volley"){if(this.stateT-=t,this.model.armL.rotation.x=-2,this.model.armR.rotation.x=-2,this.stateT<=0){this.state="chase",this.specialCd=this.phase2?4.2:5.4;const f=this.pos.clone().add(new y(0,2.2,0));if(this.phase2){for(let p=0;p<6;p++){const _=p/6*Math.PI*2+this.animT*.6;this.projectiles.spawn({kind:"bouncingOrb",team:"enemy",pos:f,vel:new y(Math.sin(_)*10.5,0,Math.cos(_)*10.5),dmg:18,radius:.56,life:4.5,bounces:3,spin:8,trailColor:"#4cf8ff"})}this.fx.sparkleRing(this.pos,3.2,14,"star"),st.play("magic")}else this.projectiles.spawnWaveRing({pos:this.pos,maxRadius:18,speed:7.4,dmg:18,color:"#52f4ff"}),this.fx.shake(.55),st.play("slam")}return}if(this.state==="windup"){this.stateT-=t,this.model.armR.rotation.x=-2.4,this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd,this.model.armR.rotation.x=-.3,st.play("bonk"),c<=this.spec.range+.9&&e.takeDamage(this.spec.punchDmg,new y(o,0,l).normalize()));return}if(this.yaw+=Se(this.yaw,Math.atan2(o,l))*Math.min(1,t*6),this.slamCd<=0&&c<8.5){this.state="slam",this.stateT=this.phase2?1.05:1.25,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:"TIDAL SLAM!"});return}if(this.specialCd<=0&&c<17){this.state="volley",this.stateT=.6;const f=this.phase2?"BOUNCING CRYSTALS!":"WATER WAVE!";this.fx.text(this.pos.clone().add(new y(0,4.4,0)),f,{color:"#5cf8ff",stroke:"#103a4c",size:.74,life:1}),st.play("warn");return}let h=!1;if(c>this.spec.range){const f=Rn(this.pos,e.pos,this.spec.speed*a,t,this.radius,s,this.nav,r);this.yaw+=Se(this.yaw,f)*Math.min(1,t*8),h=!0}else this.cd<=0&&(this.state="windup",this.stateT=.44);Wn(this.model,this.animT*.65,h)}_updateLevel1Boss(t,{player:e,pet:n,level:s,speedMult:a,enemies:r}){this.model.gearF&&(this.model.gearF.rotation.z+=t*(this.state==="slam"||this.phase2?7:2.5)),this.model.gearB&&(this.model.gearB.rotation.z-=t*(this.state==="charge"||this.phase2?9:1.8));const o=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,c=Math.hypot(o,l);if(this.slamCd-=t,this.specialCd-=t,this.kind==="finalboss"&&(this.summonCd-=t),this.state==="slam"){this.stateT-=t;const f=this.phase2?1.05:1.22,d=1-Math.max(0,this.stateT/f);if(this.model.armL.rotation.x=-.5-d*2.4,this.model.armR.rotation.x=-.5-d*2.4,this.model.rig.position.y=Math.sin(d*Math.PI)*.42,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+d*.9),this.telegraph.fillMat.opacity=.22+d*.38),this.stateT<=0){const p=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.state="chase",this.slamCd=this.phase2?3.2:4.2,this.cd=1.1,this.model.armL.rotation.x=-.4,this.model.armR.rotation.x=-.4,this.model.rig.position.y=0,this._slamImpact(this.pos,p,this.spec.slamDmg,e,n)}return}if(this.state==="leap"){this.stateT-=t;const f=1-Math.max(0,this.stateT/1.1);if(this.pos.lerpVectors(this.leapStart,this.leapTarget,f),this.model.rig.position.y=Math.sin(f*Math.PI)*5.2,this.model.armL.rotation.x=-2.6,this.model.armR.rotation.x=-2.6,this.telegraph&&this.telegraph.fill.scale.setScalar(.1+f*.9),this.stateT<=0){const d=this.telegraph?this.telegraph.radius:4.6;this._clearTelegraph(),this.model.rig.position.y=0,this.model.armL.rotation.x=-.3,this.model.armR.rotation.x=-.3,this.state="chase",this.slamCd=3,this.cd=1.1,this._slamImpact(this.pos,d,this.spec.slamDmg,e,n)}return}if(this.state==="volley"){if(this.stateT-=t,this.model.armL.rotation.x=-2.1,this.model.armR.rotation.x=-2.1,this.stateT<=0){this.state="chase",this.cd=1.15;const f=this.pos.clone().add(new y(0,1.5,0));if(this.kind==="bramble"){const d=Math.atan2(o,l);for(const p of[-.32,0,.32]){const _=d+p;this.projectiles.spawn({kind:"acorn",team:"enemy",pos:f,vel:new y(Math.sin(_)*11,0,Math.cos(_)*11),dmg:14,radius:.42,life:2.4,spin:9,trailColor:"#7cff6b"})}st.play("shoot")}else if(this.kind==="midboss"){for(let d=0;d<8;d++){const p=d/8*Math.PI*2+this.animT;this.projectiles.spawn({kind:"gear",team:"enemy",pos:f,vel:new y(Math.sin(p)*10.5,0,Math.cos(p)*10.5),dmg:16,radius:.48,life:2.6,spin:12,trailColor:"#ffd93b"})}this.fx.ring(this.pos,3.2,"#5ff2ff",.35),st.play("magic")}else if(this.kind==="finalboss"){const d=this.phase2?12:8;for(let p=0;p<d;p++){const _=p/d*Math.PI*2+this.animT*.7;this.projectiles.spawn({kind:"royalOrb",team:"enemy",pos:f,vel:new y(Math.sin(_)*(this.phase2?11.5:9.8),0,Math.cos(_)*(this.phase2?11.5:9.8)),dmg:18,radius:.48,life:2.9,spin:10,trailColor:"#ff5ae0"})}this.fx.sparkleRing(this.pos,2.8,12,"star"),st.play("magic")}}return}if(this.state==="charge"){this.stateT-=t;const f=(this.kind==="midboss"?6.4:5.6)*a;bn(this.pos,this.chargeDir.x*f*t,this.chargeDir.z*f*t,this.radius,s),this.model.armL.rotation.x=-1.6,this.model.armR.rotation.x=-1.6,this.model.legL.rotation.x=Math.sin(this.animT*14)*.7,this.model.legR.rotation.x=-Math.sin(this.animT*14)*.7,Math.random()<t*15&&this.fx.puff(this.pos,1,"#f4efe1"),c<this.radius+e.radius+.35&&(e.takeDamage(this.spec.chargeDmg||22,this.chargeDir),this.state="chase",this.cd=1.15),this.stateT<=0&&(this.state="chase",this.cd=1.05);return}if(this.state==="windup"){this.stateT-=t,this.model.armR.rotation.x=-2.4,this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd,this.model.armR.rotation.x=-.3,st.play("bonk"),c<=this.spec.range+.85&&e.takeDamage(this.spec.punchDmg||19,new y(o,0,l).normalize()));return}if(this.yaw+=Se(this.yaw,Math.atan2(o,l))*Math.min(1,t*6),this.kind==="finalboss"&&this.summonCd<=0&&c<16&&(this.summonCd=11.5,this.onSummon&&(this.onSummon(this.pos,"zombie",2),this.fx.text(this.pos.clone().add(new y(0,4.4,0)),"MINIONS, ROLL OUT!",{color:"#7cff6b",stroke:"#1a4a1a",size:.68,life:1.1}))),this.slamCd<=0&&c<(this.phase2?11.5:6.2)){this.kind==="finalboss"&&this.phase2&&c>4.2&&s.walkable(e.pos.x,e.pos.z,1.4)?(this.state="leap",this.stateT=1.1,this.leapStart.copy(this.pos),this.leapTarget.copy(e.pos),this._createRingTelegraph(this.leapTarget,4.8,{label:"ROYAL LEAP!"})):(this.state="slam",this.stateT=this.phase2?1.05:1.22,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:this.kind==="bramble"?"VINE STOMP!":"DANGER!"}));return}if(this.specialCd<=0&&c<13.5){if(this.kind==="boss"&&c>4.5){this.state="charge",this.stateT=1.15,this.specialCd=6.5,this.chargeDir.set(o,0,l).normalize(),this.fx.text(this.pos.clone().add(new y(0,3.5,0)),"CHOO-CHOO!",{color:"#ffd93b",stroke:"#5a2a00",size:.65,life:.8}),st.play("warn");return}else if(this.kind==="midboss"&&Math.random()<.45&&c>5){this.state="charge",this.stateT=1.15,this.specialCd=5.5,this.chargeDir.set(o,0,l).normalize(),this.fx.text(this.pos.clone().add(new y(0,3.8,0)),"TURBO CHARGE!",{color:"#5ff2ff",stroke:"#10305a",size:.68,life:.9}),st.play("warn");return}else if(this.kind==="bramble"||this.kind==="midboss"||this.kind==="finalboss"){this.state="volley",this.stateT=.55,this.specialCd=this.phase2?4.2:5.4;const f=this.kind==="bramble"?"ACORN POP!":this.kind==="midboss"?"GEAR BARRAGE!":"CROWN STARS!";this.fx.text(this.pos.clone().add(new y(0,3.9,0)),f,{color:"#ffd93b",stroke:"#4a185a",size:.68,life:.9}),st.play("warn");return}}let h=!1;if(c>this.spec.range){const f=Rn(this.pos,e.pos,this.spec.speed*a,t,this.radius,s,this.nav,r);this.yaw+=Se(this.yaw,f)*Math.min(1,t*8),h=!0}else this.cd<=0&&(this.state="windup",this.stateT=.42);Wn(this.model,this.animT*.72,h)}_slamImpact(t,e,n,s,a){if(st.play("slam"),this.fx.shake(.8),this.fx.ring(t,e,"#ff5a5a",.48),this.fx.ring(t,e*.65,"#ffd93b",.34),this.fx.burst(t.clone().add(new y(0,.35,0)),{count:26,colors:this.model.colors||["#ffd93b","#ff6b4a","#ffffff"],speed:6.5,up:5.5,size:.22,life:.75}),Math.hypot(s.pos.x-t.x,s.pos.z-t.z)<=e+s.radius*.5){const o=s.pos.clone().sub(t).setY(0).normalize();s.takeDamage(n,o)}a&&!a.napping&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<=e&&a.takeHit(Math.round(n*.85))}}const Xg=new Set(["boss","bramble","midboss","finalboss","snapperClaw","cryptCaller","sunkenTitan"]),Sc={1:[{zone:0,title:"WAVE 1!",sub:"4 Goofy Green Zombies",mobs:["zombie","zombie","zombie","zombie"]},{zone:0,title:"WAVE 2!",sub:"4 Zombies + 2 Skeleton Archers",mobs:["zombie","zombie","zombie","zombie","skeleton","skeleton"]},{zone:0,title:"MINI-BOSS 1!",sub:"Captain Clank Jr. Approaches!",mobs:["boss"],isBoss:!0},{zone:1,triggerZ:-21,travelTitle:"HEAD NORTH!",travelSub:"Cross Bridge to Clockwork Courtyard",title:"MINI-BOSS 2!",sub:"Bramble Chomper + Forest Squad!",mobs:["bramble","zombie","zombie","skeleton","skeleton"],isBoss:!0},{zone:1,title:"MIDDLE BOSS!",sub:"General Gearbot Deploys!",mobs:["midboss","skeleton","skeleton"],isBoss:!0},{zone:2,triggerZ:-61,travelTitle:"ONWARD TO VICTORY!",travelSub:"Cross Grand Bridge to Sun Crown Arena!",title:"FINAL BOSS!",sub:"Emperor Clank-Rex Awakens!",mobs:["finalboss"],isBoss:!0}],2:[{zone:0,triggerZ:12,travelTitle:"SUNKEN CRYPT!",travelSub:"Enter Tidepool Courtyard!",travelHint:"ENTER COURTYARD ↑",title:"WAVE 1 · TIDEPOOL COURTYARD!",sub:"Defeat half the squad to draw out Snapper Claw!",mobs:["bubbleDiver","bubbleDiver","bubbleDiver","bubbleDiver","crystalSlime","crystalSlime"],delayedBoss:{kind:"snapperClaw",title:"MINI-BOSS: SNAPPER CLAW!",sub:"The Mossy Hermit Crab Awakens!"}},{zone:1,triggerZ:-31,travelTitle:"MINI-BOSS DEFEATED!",travelSub:"Head North to Crystal Sanctum (or visit Merchant Anvil!)",travelHint:"TO CRYSTAL SANCTUM ↑",title:"WAVE 2 · CRYSTAL SANCTUM!",sub:"Defeat half the squad to face Crypt Caller!",mobs:["shieldSkeleton","shieldSkeleton","shieldSkeleton","crystalBat","crystalBat","glowPuffer"],delayedBoss:{kind:"cryptCaller",title:"MIDDLE BOSS: CRYPT CALLER!",sub:"The Crowned Skeleton Mage Appears!"}},{zone:2,triggerZ:-80,travelTitle:"MIDDLE BOSS DEFEATED!",travelSub:"Cross Bridge to Titan's Abyss for Big Boss!",travelHint:"TO TITAN'S ABYSS ↑",title:"WAVE 3 · TITAN'S ABYSS!",sub:"Clear half the guardians to awaken The Sunken Titan!",mobs:["bubbleDiver","bubbleDiver","shieldSkeleton","shieldSkeleton","glowPuffer","glowPuffer","crystalBat","crystalBat"],delayedBoss:{kind:"sunkenTitan",title:"BIG BOSS: THE SUNKEN TITAN!",sub:"The Ancient Guardian Rises!"}}]};class qg{constructor(t,e,n,s,a,r){this.scene=t,this.level=e,this.islandId=e.id||1,this.waveList=Sc[this.islandId]||Sc[1],this.fx=n,this.projectiles=s,this.pickups=a,this.cb=r,this.enemies=[],this.waveIndex=-1,this.zoneIndex=0,this.boss=null,this.pendingBoss=null,this.normalGoal=0,this.normalDefeated=0,this.state="intro",this.timer=1.25,this.chest=null,this.chestT=0;const o=new sn(1.1,1.65,32);this.beaconMat=new se({color:"#ffd93b",transparent:!0,opacity:.85,side:ge,depthWrite:!1}),this.beacon=new Ot(o,this.beaconMat),this.beacon.rotation.x=-Math.PI/2,this.beacon.position.y=.12,this.beacon.visible=!1,t.add(this.beacon);const l=this.waveList[0];if(l&&l.triggerZ!==void 0){this.state="travel",this.zoneIndex=l.zone;const c=this.level.zones[l.zone].center;this.beacon.position.set(c.x,.14,c.z),this.beacon.visible=!0,this.cb.onBanner&&this.cb.onBanner(l.travelTitle,l.travelSub,"clear")}}get travelHint(){const t=this.waveList[this.waveIndex+1];return t&&t.travelHint||"CROSS BRIDGE NORTH ↑"}get totalWaves(){return this.waveList.length}get currentZone(){return this.level.zones[this.zoneIndex]||this.level.zones[0]}get checkpoint(){return this.currentZone.checkpoint}getObjectivePos(t){if(this.state==="travel"){const s=this.waveList[this.waveIndex+1];if(s)return this.level.zones[s.zone].center}let e=null,n=1/0;for(const s of this.enemies){if(!s.alive)continue;const a=Math.hypot(s.pos.x-t.x,s.pos.z-t.z);a<n&&(n=a,e=s.pos)}return e}aliveCount(){let t=0;for(const e of this.enemies)e.alive&&t++;return t}jumpToWave(t,e=null,n=null){let s=Math.max(0,Math.min(this.waveList.length-1,t-1));if(this.islandId===1){const r=[2,4,5];t>=1&&t<=3&&(s=r[t-1])}for(const r of this.enemies)r.cleanup();this.enemies.length=0,this.projectiles.clear(),this.chest&&(this.scene.remove(this.chest.group),this.chest=null),this.beacon.visible=!1;const a=this.waveList[s];if(this.zoneIndex=a.zone,e){const r=this.level.zones[a.zone].checkpoint;e.pos.set(r.x,0,r.z-2),n&&n.pos.set(r.x+1.5,0,r.z-1.5)}this.waveIndex=s-1,this.startNextWave()}_prepareNextWave(){const t=this.waveIndex+1;if(t>=this.waveList.length){this._spawnChest();return}const e=this.waveList[t];if(e.triggerZ!==void 0){this.state="travel",this.zoneIndex=e.zone;const n=this.level.zones[e.zone].center;this.beacon.position.set(n.x,.14,n.z),this.beacon.visible=!0,st.play("chime"),this.cb.onBanner&&this.cb.onBanner(e.travelTitle,e.travelSub,"clear")}else this.state="between",this.timer=2,this.cb.onBanner&&this.cb.onBanner(`WAVE ${this.waveIndex+1} CLEARED!`,"Next wave incoming...","clear"),st.play("chime")}startNextWave(){if(this.waveIndex++,this.waveIndex>=this.waveList.length){this._spawnChest();return}const t=this.waveList[this.waveIndex];this.zoneIndex=t.zone,this.beacon.visible=!1,this.state="active",this.boss=null,this.pendingBoss=t.delayedBoss?{...t.delayedBoss}:null,this.normalGoal=t.delayedBoss?Math.ceil(t.mobs.length/2):0,this.normalDefeated=0,st.play("wave"),this.cb.onBanner&&this.cb.onBanner(t.title,t.sub,t.isBoss?"boss":"normal");const e=this.level.zones[t.zone],n=e.spawns;t.mobs.forEach((s,a)=>{const o=Xg.has(s)?e.bossSpawn.clone():n[(a*2+this.waveIndex*3)%n.length].clone(),l=(h,f,d=2)=>this._summonHelpers(h,f,d,e),c=new wo(this.scene,s,o,this.fx,this.projectiles,this.pickups,h=>{this.cb.onEnemyDefeated&&this.cb.onEnemyDefeated(h),this.pendingBoss&&!h.isBoss&&h.kind!=="miniSlime"&&(this.normalDefeated++,this.normalDefeated>=this.normalGoal&&this._spawnPendingBoss())},l);this.enemies.push(c),c.isBoss&&(this.boss=c)})}_spawnPendingBoss(){if(!this.pendingBoss)return;const t=this.pendingBoss;this.pendingBoss=null;const e=this.currentZone,n=e.bossSpawn.clone(),s=(r,o,l=2)=>this._summonHelpers(r,o,l,e),a=new wo(this.scene,t.kind,n,this.fx,this.projectiles,this.pickups,r=>{this.cb.onEnemyDefeated&&this.cb.onEnemyDefeated(r)},s);this.enemies.push(a),this.boss=a,this.fx.shake(.65),this.fx.sparkleRing(n,3.4,16,"star"),st.play("wave"),this.cb.onBanner&&this.cb.onBanner(t.title,t.sub,"boss")}_summonHelpers(t,e="zombie",n=2,s=this.currentZone){if(!(e!=="miniSlime"&&this.enemies.filter(r=>r.alive&&!r.isBoss).length>=4))for(let a=0;a<n;a++){const r=a/Math.max(1,n)*Math.PI*2+Math.random(),o=e==="miniSlime"?1.1:3,l=new y(t.x+Math.cos(r)*o,0,t.z+Math.sin(r)*o);this.level.walkable(l.x,l.z,.5)||l.copy(s.spawns[Math.floor(Math.random()*s.spawns.length)]);const c=e==="crystalSlime"?(f,d,p)=>this._summonHelpers(f,d,p,s):null,h=new wo(this.scene,e,l,this.fx,this.projectiles,this.pickups,f=>{this.cb.onEnemyDefeated&&this.cb.onEnemyDefeated(f)},c);this.enemies.push(h)}}debugClearWave(t=null,e=null){if(this.state==="intro"||this.state==="between"){this.timer=.05;return}if(this.state==="travel"){const n=this.waveList[this.waveIndex+1];if(t&&n){const s=this.level.zones[n.zone].checkpoint;t.pos.set(s.x,0,s.z-4),e&&e.pos.set(s.x+1.5,0,s.z-3)}this.startNextWave();return}for(const n of[...this.enemies])n.alive&&n.die()}_spawnChest(){if(this.state="chest",this.chestT=0,this.beacon.visible=!1,this.chest=dg(),this.chest.group.position.set(this.level.chestPos.x,12,this.level.chestPos.z),this.scene.add(this.chest.group),this.level.unlockNextBridge&&this.level.unlockNextBridge(),this.cb.onBanner){const t=this.islandId===1?"Bridge to Sunken Crypt Unlocked!":"Sunken Crypt Treasure!";this.cb.onBanner("ALL BOSSES DEFEATED!",t,"victory")}st.play("victory")}update(t,e){const n={...e,enemies:this.enemies,zoneSpawns:this.currentZone.spawns};for(let s=this.enemies.length-1;s>=0;s--){const a=this.enemies[s];if(!a.alive){this.enemies.splice(s,1);continue}a.update(t,n)}if(this.state==="intro"||this.state==="between")this.timer-=t,this.timer<=0&&this.startNextWave();else if(this.state==="travel"){const s=performance.now()*.005;this.beacon.scale.setScalar(1+Math.sin(s)*.14),this.beacon.rotation.z=s*.5;const a=this.waveList[this.waveIndex+1];a&&e.player.pos.z<=a.triggerZ&&this.startNextWave()}else if(this.state==="active")this.pendingBoss&&this.aliveCount()===0?this._spawnPendingBoss():!this.pendingBoss&&this.aliveCount()===0&&this._prepareNextWave();else if(this.state==="chest"&&this.chest){this.chestT+=t;const s=this.chest.group;if(this.chestT<.75){const a=this.chestT/.75;s.position.y=12*(1-a*a),s.rotation.y=(1-a)*Math.PI*2}else{s.position.y>.01&&(s.position.y=0,s.rotation.y=0,this.fx.shake(.6),this.fx.ring(s.position,5,"#ffd93b",.65),this.fx.confetti(s.position.clone().add(new y(0,1.5,0)),90),st.play("slam"));const a=Math.min(1,(this.chestT-.9)/.6);a>0&&(this.chest.lid.rotation.x=-a*1.65,this.chest.glow.visible=!0,Math.random()<t*16&&this.fx.sparkleRing(s.position,2,2,"star")),this.chestT>=2.2&&(this.state="victory",this.cb.onVictory&&this.cb.onVictory())}}}}class Yg{constructor(t){this.scene=t,this.group=new It,this.pos=new y,this.visible=!1,this.nearPlayer=!1,this.time=0,u(1.5,.36,1.5,ct("stoneBrick"),0,.18,0,this.group),u(1.2,.24,1.2,ct("gold"),0,.48,0,this.group);const e=$(0,.6,0,this.group);u(.95,.24,.65,"#4c5460",0,.12,0,e),u(.55,.36,.45,"#3b424d",0,.42,0,e),u(1.28,.34,.72,ct("metal"),0,.74,0,e),u(.45,.22,.42,ct("metal"),.72,.76,0,e),this.anvil=e;const n=$(0,1.95,0,this.group);u(.1,.75,.1,ct("wood"),0,-.15,0,n),u(.56,.32,.32,H("#ffd93b",{glow:.9}),0,.26,0,n),n.rotation.z=.35,this.hammer=n;const s=new sn(1.15,1.45,32);this.ringMat=new se({color:"#ffd93b",transparent:!0,opacity:.78,side:ge,depthWrite:!1}),this.ring=new Ot(s,this.ringMat),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.08,this.group.add(this.ring);const a=rh("⚒ SHOP","#ffe866","#4a2800"),r=new Na(new Xs({map:a,transparent:!0,depthTest:!1}));r.position.set(0,2.95,0),r.scale.set(.75*a.userData.aspect,.75,1),this.group.add(r),this.group.visible=!1,t.add(this.group)}place(t){this.pos.copy(t),this.group.position.copy(t),this.visible=!0,this.group.visible=!0}hide(){this.visible=!1,this.nearPlayer=!1,this.group.visible=!1}update(t,e){if(!this.visible){this.nearPlayer=!1;return}this.time+=t,this.hammer.position.y=1.95+Math.sin(this.time*4)*.14,this.hammer.rotation.y+=t*2.2,this.ring.rotation.z-=t*1.1,this.ring.scale.setScalar(1+Math.sin(this.time*5)*.06);const n=Math.hypot(e.x-this.pos.x,e.z-this.pos.z);this.nearPlayer=n<=4.3}}function Zg(i){return`<svg class="heart-svg ${i}" viewBox="0 0 12 11" aria-hidden="true">
    <defs>
      <linearGradient id="half-heart" x1="0" x2="1" y1="0" y2="0">
        <stop offset="50%" stop-color="#ff3b5c"/>
        <stop offset="50%" stop-color="#3a2c3e"/>
      </linearGradient>
    </defs>
    <path d="M2 0h3v1h2V0h3v1h1v1h1v3h-1v1h-1v1H9v1H8v1H7v1H5V9H4V8H3V7H2V6H1V5H0V2h1V1h1V0z" fill="#220e1b"/>
    <path d="M2 1h3v1h2V1h3v1h1v3h-1v1H9v1H8v1H7v1H5V8H4V7H3V6H2V5H1V2h1V1z" fill="${i==="full"?"#ff3b5c":i==="empty"?"#3a2c3e":"url(#half-heart)"}"/>
    ${i!=="empty"?'<rect x="2" y="2" width="2" height="1" fill="#ff9fb0"/>':""}
  </svg>`}class jg{constructor(){this.el=document.getElementById("hud"),this.portrait=document.getElementById("hud-portrait"),this.hearts=document.getElementById("hud-hearts"),this.name=document.getElementById("hud-name"),this.superRing=document.getElementById("super-ring"),this.superPct=document.getElementById("super-pct"),this.superHint=document.getElementById("super-hint"),this.petPortrait=document.getElementById("pet-portrait"),this.petName=document.getElementById("pet-name"),this.petStatus=document.getElementById("pet-status"),this.petBar=document.getElementById("pet-stamina-bar"),this.coinBadge=document.getElementById("coin-badge"),this.hudCoins=document.getElementById("hud-coins"),this.selectCoins=document.getElementById("select-coins"),this.anvilPrompt=document.getElementById("anvil-prompt"),this.lastCoins=-1,ie.onChange(()=>this.syncCoins(!0)),this.syncCoins(!1),this.bossBar=document.getElementById("boss-bar"),this.bossTitle=this.bossBar.querySelector(".boss-title"),this.bossFill=document.getElementById("boss-fill"),this.islandName=document.querySelector(".island-name"),this.waveText=document.getElementById("wave-text"),this.enemyText=document.getElementById("enemy-text"),this.pcHint=document.getElementById("pc-hint"),this.banner=document.getElementById("banner"),this.bannerMain=this.banner.querySelector(".banner-main"),this.bannerSub=this.banner.querySelector(".banner-sub"),this.bannerT=0,this.oopsEl=document.getElementById("oops"),this.pauseEl=document.getElementById("pause"),this.victoryEl=document.getElementById("victory"),this.victoryTitle=this.victoryEl.querySelector(".victory-title"),this.victoryStats=document.getElementById("victory-stats"),this.nextIslandBtn=document.getElementById("next-island-btn"),this.confettiLayer=document.getElementById("confetti-layer"),this.qI1=document.getElementById("q-i1"),this.qI2=document.getElementById("q-i2"),this.lastHp=-1,this.lastMaxHp=-1}setup(t,e,n,s=1){this.portrait.src=n["hero:"+t.id],this.name.textContent="P1 "+t.name.toUpperCase(),this.petPortrait.src=n["pet:"+e.id],this.petName.textContent=e.name,this.lastHp=-1,this.lastMaxHp=-1,this.bossBar.classList.add("hidden"),this.oopsEl.classList.add("hidden"),this.victoryEl.classList.add("hidden"),this.qI1&&this.qI1.classList.toggle("active",s===1),this.qI2&&this.qI2.classList.toggle("active",s===2)}syncCoins(t=!1){const e=ie.getCoins(),n=e.toLocaleString();this.hudCoins&&(this.hudCoins.textContent=n),this.selectCoins&&(this.selectCoins.textContent=n),t&&e!==this.lastCoins&&this.coinBadge&&(this.coinBadge.classList.remove("pop"),this.coinBadge.offsetWidth,this.coinBadge.classList.add("pop")),this.lastCoins=e}setAnvilPrompt(t){this.anvilPrompt&&this.anvilPrompt.classList.toggle("hidden",!t)}show(){this.el.classList.remove("hidden"),this.syncCoins(!1)}hide(){this.el.classList.add("hidden")}showBanner(t,e="",n="normal"){this.bannerMain.textContent=t,this.bannerSub.textContent=e,this.banner.className="banner show "+n,this.bannerT=2.4}showOops(t){this.oopsEl.classList.toggle("hidden",!t)}showPause(t){this.pauseEl.classList.toggle("hidden",!t)}showVictory(t,e,n,s,a=1){const r=Math.floor(s/60),o=Math.floor(s%60).toString().padStart(2,"0");this.victoryTitle&&(this.victoryTitle.textContent=`LEVEL ${a} CLEARED!`),this.nextIslandBtn&&this.nextIslandBtn.classList.toggle("hidden",a!==1),this.victoryStats.innerHTML=`
      <div><span>Hero &amp; Pet</span><strong>${t.name} &amp; ${e.name}</strong></div>
      <div><span>Monsters Popped</span><strong>${n.defeated}</strong></div>
      <div><span>Gold Earned</span><strong>🪙 ${n.coinsEarned||0}</strong></div>
      <div><span>Time</span><strong>${r}:${o}</strong></div>
    `,this.confettiLayer.innerHTML="";for(let l=0;l<48;l++){const c=document.createElement("i");c.className="confetti-piece",c.style.left=Math.random()*100+"%",c.style.background=cs[l%cs.length],c.style.animationDelay=(Math.random()*1.8).toFixed(2)+"s",c.style.animationDuration=(2.4+Math.random()*2).toFixed(2)+"s",this.confettiLayer.appendChild(c)}this.victoryEl.classList.remove("hidden")}hideVictory(){this.victoryEl.classList.add("hidden")}update(t,{player:e,pet:n,waves:s,touchVisible:a}){if(this.pcHint.classList.toggle("hidden",a),e.hp!==this.lastHp||e.maxHp!==this.lastMaxHp){this.lastHp=e.hp,this.lastMaxHp=e.maxHp;const p=Math.ceil(e.maxHp/20);let _="";for(let x=0;x<p;x++){const g=e.hp-x*20,m=g>=15?"full":g>=5?"half":"empty";_+=Zg(m)}this.hearts.innerHTML=_}const r=Math.round(e.superCharge);this.superPct.textContent=r+"%";const o=r/100*360;this.superRing.style.setProperty("--deg",o+"deg");const l=r>=100;this.superRing.classList.toggle("ready",l),this.superHint.textContent=l?a?"TAP SUPER!":"PRESS E!":"",this.petStatus.textContent=n.stateLabel,this.petStatus.classList.toggle("nap",n.napping),this.petStatus.classList.toggle("boost",n.powerTimer>0);const c=n.napping?(3-n.napTimer)/3*100:n.stamina/n.maxStamina*100;this.petBar.style.width=Math.max(0,Math.min(100,c))+"%",this.islandName&&(s.islandId===2?this.islandName.textContent="ISLAND 2/6 - SUNKEN CRYPT":this.islandName.textContent=s.currentZone?`ISLAND 1/6 · ${s.currentZone.name.replace(/^ZONE \d+ · /,"")}`:"ISLAND 1/6 - MOSSY RUINS");const h=s.totalWaves||3,f=Math.max(1,Math.min(h,s.waveIndex+1));this.waveText.textContent=`WAVE ${s.waveIndex<0?1:f}/${h}`;const d=s.aliveCount();if(s.state==="chest"||s.state==="victory")this.enemyText.textContent="ISLAND CLEARED!";else if(s.state==="travel")this.enemyText.textContent=s.travelHint;else if(s.state==="intro"||s.state==="between")this.enemyText.textContent="GET READY!";else if(s.pendingBoss){const p=Math.max(0,s.normalGoal-s.normalDefeated);this.enemyText.textContent=`ENEMIES: ${d} · BOSS IN ${p}`}else this.enemyText.textContent=`ENEMIES: ${d} LEFT`;if(s.boss&&s.boss.alive){const p=s.boss.spec;this.bossBar.className="boss-bar "+(p.tierClass||"mini");const _=s.boss.phase2?" ★ PHASE 2":"";this.bossTitle.textContent=`${p.tier||"BOSS"}: ${p.name}${_}`;const x=Math.max(0,s.boss.hp/s.boss.maxHp*100);this.bossFill.style.width=x+"%"}else this.bossBar.classList.add("hidden");this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&this.banner.classList.remove("show"))}}class $g{constructor(t){this.input=t,this.el=document.getElementById("touch"),this.zone=document.getElementById("touch-left"),this.base=document.getElementById("joy-base"),this.knob=document.getElementById("joy-knob"),this.btnAttack=document.getElementById("btn-attack"),this.btnDodge=document.getElementById("btn-dodge"),this.btnSuper=document.getElementById("btn-super"),this.visible=!1,this.joyId=null,this.origin={x:0,y:0},this.maxR=54,this._bindJoystick(),this._bindButtons(),window.addEventListener("touchstart",()=>{this.inPlay&&!this.visible&&this.setVisible(!0)},{passive:!0})}shouldShowByDefault(){if(new URLSearchParams(window.location.search).get("touch")==="1")return!0;const e=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,n="ontouchstart"in window&&navigator.maxTouchPoints>0,s=window.innerWidth<=900;return e||n||s}setPlayMode(t){this.inPlay=t,t?this.setVisible(this.shouldShowByDefault()):(this.setVisible(!1),this._resetJoy())}setVisible(t){this.visible=t,this.el.classList.toggle("hidden",!t),t&&this._placeDefaultJoy()}_placeDefaultJoy(){this.base.style.left="86px",this.base.style.bottom="84px",this.base.style.top="auto",this.base.classList.remove("active"),this.knob.style.transform="translate(-50%, -50%)"}_resetJoy(){this.joyId=null,this.input.touchMove.x=0,this.input.touchMove.y=0,this._placeDefaultJoy()}_bindJoystick(){this.zone.addEventListener("pointerdown",e=>{this.joyId===null&&(st.unlock(),this.joyId=e.pointerId,this.zone.setPointerCapture(e.pointerId),this.origin.x=e.clientX,this.origin.y=e.clientY,this.base.style.left=e.clientX+"px",this.base.style.top=e.clientY+"px",this.base.style.bottom="auto",this.base.classList.add("active"),this._updateJoy(e.clientX,e.clientY))}),this.zone.addEventListener("pointermove",e=>{e.pointerId===this.joyId&&this._updateJoy(e.clientX,e.clientY)});const t=e=>{e.pointerId===this.joyId&&this._resetJoy()};this.zone.addEventListener("pointerup",t),this.zone.addEventListener("pointercancel",t)}_updateJoy(t,e){const n=t-this.origin.x,s=e-this.origin.y,a=Math.hypot(n,s),r=Math.min(this.maxR,a),o=a>.01?n/a*(r/this.maxR):0,l=a>.01?s/a*(r/this.maxR):0;this.input.touchMove.x=o,this.input.touchMove.y=-l,this.knob.style.transform=`translate(calc(-50% + ${(o*this.maxR).toFixed(1)}px), calc(-50% + ${(l*this.maxR).toFixed(1)}px))`}_bindButtons(){this.btnAttack.addEventListener("pointerdown",e=>{e.preventDefault(),st.unlock(),this.btnAttack.classList.add("pressed"),this.input.press("attack"),this.input.touchHeld.attack=!0});const t=()=>{this.btnAttack.classList.remove("pressed"),this.input.touchHeld.attack=!1};this.btnAttack.addEventListener("pointerup",t),this.btnAttack.addEventListener("pointercancel",t),this.btnAttack.addEventListener("pointerleave",t),this.btnDodge.addEventListener("pointerdown",e=>{e.preventDefault(),st.unlock(),this.btnDodge.classList.add("pressed"),this.input.press("dodge"),setTimeout(()=>this.btnDodge.classList.remove("pressed"),140)}),this.btnSuper.addEventListener("pointerdown",e=>{e.preventDefault(),st.unlock(),this.btnSuper.classList.add("pressed"),this.input.press("super"),setTimeout(()=>this.btnSuper.classList.remove("pressed"),160)})}update(t){if(!this.visible)return;const e=t.superCharge>=100;this.btnSuper.classList.toggle("ready",e),this.btnDodge.classList.toggle("cooldown",t.dodgeCd>0)}}class Kg{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.w=t.width,this.h=t.height,this.minX=-28,this.maxX=28,this.minZ=-110,this.maxZ=26,this.bgCanvas=document.createElement("canvas"),this.bgCanvas.width=this.w,this.bgCanvas.height=this.h,this.built=!1}_toMap(t,e){const s=this.w-16,a=this.h-16,r=(t-this.minX)/(this.maxX-this.minX),o=(e-this.minZ)/(this.maxZ-this.minZ);return{x:8+r*s,y:8+o*a}}bakeTerrain(t){const e=t.bounds||{minX:-28,maxX:28,minZ:-110,maxZ:26};this.minX=e.minX,this.maxX=e.maxX,this.minZ=e.minZ,this.maxZ=e.maxZ;const n=this.maxX-this.minX,s=this.maxZ-this.minZ;this.w=128,this.h=Math.max(128,Math.min(220,Math.round(128*(s/n)))),this.canvas.width=this.w,this.canvas.height=this.h,this.canvas.style.aspectRatio=`${this.w} / ${this.h}`,this.bgCanvas.width=this.w,this.bgCanvas.height=this.h;const a=this.bgCanvas.getContext("2d");a.clearRect(0,0,this.w,this.h);const r=a.createLinearGradient(0,0,0,this.h);r.addColorStop(0,t.id===2?"#153a4d":"#1e3554"),r.addColorStop(1,t.id===2?"#1d566b":"#264973"),a.fillStyle=r,a.fillRect(0,0,this.w,this.h);const o=Math.ceil((this.w-16)/n)+1,l=Math.ceil((this.h-16)/s)+1;a.fillStyle="#112018";for(let c=Math.ceil(this.minX);c<=Math.floor(this.maxX);c++)for(let h=Math.ceil(this.minZ);h<=Math.floor(this.maxZ);h++){if(!t.isLand(c,h))continue;const f=this._toMap(c,h);a.fillRect(Math.round(f.x-o*.5)-1,Math.round(f.y-l*.5)-1,o+2,l+2)}for(let c=Math.ceil(this.minX);c<=Math.floor(this.maxX);c++)for(let h=Math.ceil(this.minZ);h<=Math.floor(this.maxZ);h++){if(!t.isLand(c,h))continue;const f=this._toMap(c,h);if(t.id===2)if(t.isWater&&t.isWater(c,h))a.fillStyle="#3ad4e6";else{const d=Math.hypot(c,h+4),p=Math.hypot(c,h+53),_=Math.hypot(c,h+103);Math.abs(d-6.4)<.9||Math.abs(p-6.6)<.9||Math.abs(_-8.2)<1?a.fillStyle="#6cf8ff":a.fillStyle=(c+h)%3===0?"#5c9658":"#7c9394"}else{const d=Math.hypot(c,h+3),p=Math.hypot(c,h+44),_=Math.hypot(c,h+86),x=Math.abs(c)<=4&&(h<=-18&&h>=-30||h<=-58&&h>=-71),g=Math.abs(c)<=2||d<9||p<9.5||_<11.2;_>8.8&&_<10.8?a.fillStyle="#f0c430":x||g?a.fillStyle="#bfb9a8":a.fillStyle="#62c444"}a.fillRect(Math.round(f.x-o*.5),Math.round(f.y-l*.5),o,l)}this.built=!0}update({player:t,pet:e,waves:n,level:s,time:a}){!this.built&&s&&this.bakeTerrain(s);const r=this.ctx;r.clearRect(0,0,this.w,this.h),r.drawImage(this.bgCanvas,0,0);const o=.5+.5*Math.sin(a*7);if(n.state==="travel"){const l=n.getObjectivePos(t.pos);if(l){const c=this._toMap(l.x,l.z);r.strokeStyle="#ffd93b",r.lineWidth=2,r.beginPath(),r.arc(c.x,c.y,5+o*4,0,Math.PI*2),r.stroke()}}else if(n.state==="chest"||n.state==="victory"){const l=this._toMap(s.chestPos.x,s.chestPos.z);r.fillStyle="#ffd93b",r.strokeStyle="#6a3800",r.lineWidth=2,r.fillRect(l.x-5,l.y-4,10,8),r.strokeRect(l.x-5,l.y-4,10,8)}for(const l of n.enemies){if(!l.alive)continue;const c=this._toMap(l.pos.x,l.pos.z);if(l.isBoss){const h=5.5+o*1.6;r.fillStyle=l.kind==="sunkenTitan"?"#4cf8ff":l.kind==="finalboss"?"#ff5ae0":l.kind==="midboss"||l.kind==="cryptCaller"?"#4fd8ff":"#ff6b35",r.strokeStyle="#ffd93b",r.lineWidth=2,r.beginPath(),r.moveTo(c.x,c.y-h),r.lineTo(c.x+h,c.y),r.lineTo(c.x,c.y+h),r.lineTo(c.x-h,c.y),r.closePath(),r.fill(),r.stroke()}else r.fillStyle=l.kind==="crystalSlime"||l.kind==="miniSlime"?"#6cf8ff":"#ff3b4f",r.strokeStyle="#220b14",r.lineWidth=1.5,r.beginPath(),r.arc(c.x,c.y,3.6,0,Math.PI*2),r.fill(),r.stroke()}if(e){const l=this._toMap(e.pos.x,e.pos.z);r.fillStyle=e.napping?"#b8c8d8":"#6be4ff",r.strokeStyle="#12283a",r.lineWidth=1.5,r.beginPath(),r.arc(l.x,l.y,3.2,0,Math.PI*2),r.fill(),r.stroke()}if(t){const l=this._toMap(t.pos.x,t.pos.z);r.save(),r.translate(l.x,l.y),r.rotate(-t.yaw),r.fillStyle="#ffd93b",r.strokeStyle="#1a1228",r.lineWidth=2,r.beginPath(),r.moveTo(0,6.5),r.lineTo(-4.8,-4.5),r.lineTo(0,-2.2),r.lineTo(4.8,-4.5),r.closePath(),r.fill(),r.stroke(),r.restore()}}}class Jg{constructor(t,{onChange:e,onClose:n}={}){this.portraits=t,this.onChange=e,this.onClose=n,this.el=document.getElementById("shop-modal"),this.coinsEl=document.getElementById("shop-coins"),this.gridEl=document.getElementById("shop-grid"),this.treatEl=document.getElementById("shop-treat"),this.starterBtn=document.getElementById("weapon-starter-btn"),this.weaponsPane=document.getElementById("shop-weapons-pane"),this.armorsPane=document.getElementById("shop-armors-pane"),this.armorGrid=document.getElementById("armor-grid"),this.armorNoneBtn=document.getElementById("armor-none-btn"),this.modeBtns=Array.from(this.el.querySelectorAll(".shop-mode-btn")),this.closeBtn=document.getElementById("shop-close"),this.activeMode="weapons",this.isOpen=!1,this.closeBtn.addEventListener("click",()=>this.close()),this.el.addEventListener("click",s=>{s.target===this.el&&this.close()}),this.modeBtns.forEach(s=>{s.addEventListener("click",()=>{st.unlock(),st.play("click"),this.activeMode=s.dataset.mode,this.render()})}),this.starterBtn.addEventListener("click",()=>{st.unlock(),ie.equipShopWeapon(null),st.play("click"),this.onChange&&this.onChange("weapon",null),this.render()}),this.armorNoneBtn.addEventListener("click",()=>{st.unlock(),ie.equipArmor(null),st.play("click"),this.onChange&&this.onChange("armor",null),this.render()}),ie.onChange(()=>{this.isOpen&&this.render()})}open(t=null,e=null){st.unlock(),st.play("click"),e&&(this.activeMode=e),this.isOpen=!0,this.el.classList.remove("hidden"),this.render()}close(){this.isOpen&&(st.play("click"),this.isOpen=!1,this.el.classList.add("hidden"),this.onClose&&this.onClose())}render(){const t=ie.getCoins();this.coinsEl.textContent=t.toLocaleString(),this.modeBtns.forEach(e=>e.classList.toggle("active",e.dataset.mode===this.activeMode)),this.weaponsPane.classList.toggle("hidden",this.activeMode!=="weapons"),this.armorsPane.classList.toggle("hidden",this.activeMode!=="armors"),this.activeMode==="armors"?this._renderArmors(t):this._renderWeapons(t)}_renderWeapons(t){const e=ie.getEquippedShopWeapon();this.gridEl.innerHTML="";for(const r of fh){const o=ie.hasShopWeapon(r.id),l=e===r.id,c=t>=r.cost,h=document.createElement("div");h.className=`wshop-card${l?" equipped":""}`,h.style.setProperty("--suit-color",r.theme),h.innerHTML=`
        <div class="armor-price-tag">${r.cost} COINS</div>
        <div class="wshop-icon">${r.icon}</div>
        <div class="wshop-name">${r.name}</div>
        <div class="armor-perk-pill">${r.perkShort}</div>
        <button type="button" class="shop-buy-btn ${l?"is-eq":o?"is-own":c?"can-buy":"no-coins"}">
          ${l?"✓ EQUIPPED":o?"EQUIP":`<i class="gcoin"></i>${r.cost}`}
        </button>
      `;const f=h.querySelector(".shop-buy-btn");f.addEventListener("click",()=>{st.unlock(),!l&&(o?(ie.equipShopWeapon(r.id),st.play("chime"),this.onChange&&this.onChange("weapon",r.id),this.render()):ie.buyShopWeapon(r.id,r.cost)?(st.play("buy"),this.onChange&&this.onChange("weapon",r.id),this.render()):(st.play("hurt"),f.classList.remove("shake"),f.offsetWidth,f.classList.add("shake")))}),this.gridEl.appendChild(h)}this.starterBtn.classList.toggle("active",e===null),this.starterBtn.textContent=e===null?"✓ Using Hero's Free Starter Weapon":"Use Hero's Free Starter Weapon";const n=ie.hasPetTreat(),s=t>=150;this.treatEl.className=`shop-treat${n?" owned":""}`,this.treatEl.innerHTML=`
      <div class="treat-ico">🦴✨</div>
      <div class="treat-info">
        <div class="treat-title">GOLDEN PET TREAT</div>
        <div class="treat-desc">Boosts your active Combat Pet's damage by <strong>+30%</strong> and adds a permanent sparkling golden aura!</div>
      </div>
      <button type="button" class="shop-buy-btn ${n?"is-eq":s?"can-buy":"no-coins"}">
        ${n?"★ ACTIVE!":'<i class="gcoin"></i>150'}
      </button>
    `;const a=this.treatEl.querySelector(".shop-buy-btn");a.addEventListener("click",()=>{st.unlock(),!n&&(ie.buyPetTreat(150)?(st.play("buy"),this.onChange&&this.onChange("petTreat",1),this.render()):(st.play("hurt"),a.classList.remove("shake"),a.offsetWidth,a.classList.add("shake")))})}_renderArmors(t){const e=ie.getEquippedArmor();this.armorGrid.innerHTML="";for(const n of ch){const s=ie.hasArmor(n.id),a=e===n.id,r=t>=n.cost,o=n.cost===0?"FREE / Starter":`${n.cost} COINS`,l=document.createElement("div");l.className=`armor-card${a?" equipped":""}`,l.style.setProperty("--suit-color",n.theme),l.innerHTML=`
        <div class="armor-price-tag">${o}</div>
        <div class="armor-icon">${n.icon}</div>
        <div class="armor-name">${n.name}</div>
        <div class="armor-perk-pill">${n.perkShort}</div>
        <div class="armor-desc">${n.perkDesc}</div>
        <button type="button" class="shop-buy-btn ${a?"is-eq":s?"is-own":r?"can-buy":"no-coins"}">
          ${a?"✓ EQUIPPED":s?"EQUIP":`<i class="gcoin"></i>${n.cost}`}
        </button>
      `;const c=l.querySelector(".shop-buy-btn");c.addEventListener("click",()=>{st.unlock(),!a&&(s?(ie.equipArmor(n.id),st.play("chime"),this.onChange&&this.onChange("armor",n.id),this.render()):ie.buyArmor(n.id,n.cost)?(st.play("buy"),this.onChange&&this.onChange("armor",n.id),this.render()):(st.play("hurt"),c.classList.remove("shake"),c.offsetWidth,c.classList.add("shake")))}),this.armorGrid.appendChild(l)}this.armorNoneBtn.classList.toggle("active",e===null),this.armorNoneBtn.textContent=e===null?"✓ Wearing Classic Look (No Suit)":"Remove Suit (Classic Look)"}}const Qg=new URLSearchParams(window.location.search),gr=Qg.get("debug")==="1",Vr=document.getElementById("game-canvas"),ds=window.innerWidth<=900||"ontouchstart"in window&&navigator.maxTouchPoints>0,Tn=new Sm({canvas:Vr,antialias:!ds,powerPreference:"high-performance"});Tn.setPixelRatio(Math.min(window.devicePixelRatio||1,ds?1.5:2));Tn.setSize(window.innerWidth,window.innerHeight);Tn.shadowMap.enabled=!0;Tn.shadowMap.type=Ac;Tn.outputColorSpace=Ne;Tn.toneMapping=Rc;Tn.toneMappingExposure=1.08;const Ba=new Cm(Vr),ce=new jg,ui=new $g(Ba),mh=new Kg(document.getElementById("minimap")),Wr=pg(Tn);let ee="SELECT",Ie=null,Ke=null,Hs=1,ln=null,Sn=null,we=null,Pn=null,Ns=null,_r=null,Jt=null,nn=null,xe=null,cn=null,zs=null,Bs=0,Si=new y;const dn=new mg(Vr,Wr,(i,t,e)=>{jn(i,t,e||1)}),Gs=new Jg(Wr,{onChange:(i,t)=>{i==="armor"?(dn.refreshAllGear(),Jt&&Jt.applyArmor(t)):i==="weapon"&&(dn.refreshAllGear(),Jt&&Jt.applyShopWeapon(t)),ce.syncCoins(!0)},onClose:()=>{zs&&(ee=zs,zs=null)}});function gh(){ee==="PLAY"&&(zs="PLAY",ee="PAUSE",ce.setAnvilPrompt(!1),Gs.open(Ie?Ie.id:"gadget"))}document.getElementById("select-shop-btn").addEventListener("click",()=>{zs=null,Gs.open(dn.selectedHeroId)});document.getElementById("anvil-prompt").addEventListener("click",gh);function jn(i,t,e=1){Ie=i,Ke=t,Hs=e,dn.setIsland(e,!1),dn.hide(),ce.hideVictory(),ce.showPause(!1),ln=new Lr,Sn=new Xe(42,window.innerWidth/window.innerHeight,.5,190),we=e===2?Sg(ln,{mobile:ds}):vg(ln,{mobile:ds}),mh.bakeTerrain(we),Pn=new Im(ln),Ns=new Ag(ln,Pn),_r=new Pg(ln,Pn),Jt=new wg(ln,i,Pn,Ns),Jt.reset(we.entrance),Jt.onOops=n=>ce.showOops(n),Jt.onSuper=n=>ce.showBanner(n.toUpperCase()+"!",`${t.name} Powered Up!`,"victory"),nn=new Eg(ln,t,Pn,Ns),nn.reset(we.entrance),xe=new qg(ln,we,Pn,Ns,_r,{onBanner:(n,s,a)=>ce.showBanner(n,s,a),onEnemyDefeated:()=>{Jt.stats.defeated++},onVictory:()=>{ee="VICTORY",ui.setPlayMode(!1),ce.setAnvilPrompt(!1),ce.showVictory(Ie,Ke,Jt.stats,Bs,Hs)}}),cn=new Yg(ln),cn.place(new y(we.entrance.x-2.6,0,we.entrance.z-2.2)),Si.copy(Jt.pos).add(new y(0,0,4.5)),Bs=0,ee="PLAY",ce.setup(i,t,Wr,e),ce.show(),ui.setPlayMode(!0),Ba.clear(),st.startMusic(),xh()}function _h(){ee="SELECT",ce.hide(),ce.hideVictory(),ce.showPause(!1),ce.showOops(!1),ce.setAnvilPrompt(!1),ui.setPlayMode(!1),st.stopMusic(),dn.show()}const wc=document.getElementById("mute-btn");wc.addEventListener("click",()=>{st.unlock(),st.setMuted(!st.muted),wc.textContent=st.muted?"🔇":"🔊"});document.getElementById("pause-btn").addEventListener("click",()=>{ee==="PLAY"?(ee="PAUSE",ce.showPause(!0)):ee==="PAUSE"&&(ee="PLAY",ce.showPause(!1))});document.getElementById("resume-btn").addEventListener("click",()=>{ee==="PAUSE"&&(ee="PLAY",ce.showPause(!1))});document.getElementById("quit-btn").addEventListener("click",_h);document.getElementById("again-btn").addEventListener("click",()=>jn(Ie,Ke,Hs));document.getElementById("next-island-btn").addEventListener("click",()=>jn(Ie,Ke,2));document.getElementById("new-btn").addEventListener("click",_h);document.getElementById("q-i1").addEventListener("click",()=>{Ie&&Ke&&jn(Ie,Ke,1)});document.getElementById("q-i2").addEventListener("click",()=>{Ie&&Ke&&jn(Ie,Ke,2)});for(const i of[1,2,3])document.getElementById("q-w"+i).addEventListener("click",()=>{xe&&(ee==="PLAY"||ee==="VICTORY")&&(ee="PLAY",ce.hideVictory(),ui.setPlayMode(!0),xe.jumpToWave(i,Jt,nn))});Ba.onKey=i=>{if(i==="Escape"){if(Gs.isOpen){Gs.close();return}ee==="PLAY"?(ee="PAUSE",ce.showPause(!0)):ee==="PAUSE"&&(ee="PLAY",ce.showPause(!1))}if(i==="KeyF"&&ee==="PLAY"&&cn&&cn.nearPlayer){gh();return}if(ee==="PLAY"&&Ie&&Ke){if(i==="Digit1"){jn(Ie,Ke,1);return}if(i==="Digit2"){jn(Ie,Ke,2);return}}if(gr&&i==="Digit6"){ie.addCoins(250),ee==="PLAY"&&ce.showBanner("DEBUG: +250 GOLD!","Visit the Gear & Armor Shop!","victory");return}!gr||ee!=="PLAY"||(i==="Digit9"?xe.debugClearWave(Jt,nn):i==="Digit8"?(Jt.addSuper(100),ce.showBanner("DEBUG: SUPER 100%!","Press E to unleash!","victory")):i==="Digit7"&&Jt.takeDamage(999))};gr&&(window.__GAME__={get mode(){return ee},get island(){return Hs},get level(){return we},get player(){return Jt},get pet(){return nn},get waves(){return xe},get save(){return ie},get anvil(){return cn},addCoins:i=>ie.addCoins(i),openShop:()=>Gs.open(Ie?Ie.id:dn.selectedHeroId),goIsland:i=>Ie&&Ke&&jn(Ie,Ke,i),jumpWave:i=>xe&&xe.jumpToWave(i,Jt,nn),clearWave:()=>xe&&xe.debugClearWave(Jt,nn),fillSuper:()=>Jt&&Jt.addSuper(100),showTouch:(i=!0)=>ui.setVisible(i)});function xh(){const i=window.innerWidth,t=window.innerHeight;Tn.setSize(i,t),dn.resize(i,t),Sn&&(Sn.aspect=i/Math.max(1,t),Sn.fov=i/Math.max(1,t)<.85?54:42,Sn.updateProjectionMatrix()),ee==="PLAY"&&ui.setPlayMode(!0)}window.addEventListener("resize",xh);document.getElementById("loading").classList.add("hidden");dn.show();let Ec=performance.now();function vh(i){requestAnimationFrame(vh);const t=Math.min(.05,(i-Ec)/1e3);if(Ec=i,ee==="SELECT"){dn.update(t),Tn.render(dn.scene,dn.camera);return}if(ee==="PLAY"||ee==="VICTORY"){if(ee==="PLAY"&&(Bs+=t),we.update(t,Bs,Si),ee==="PLAY"){if(Jt.update(t,{input:Ba,camera:Sn,level:we,enemies:xe.enemies,pet:nn,checkpoint:xe.checkpoint,objectivePos:xe.getObjectivePos(Jt.pos)}),nn.update(t,{player:Jt,enemies:xe.enemies,level:we}),Ns.update(t,{player:Jt,pet:nn,enemies:xe.enemies,level:we}),_r.update(t,Jt),xe.update(t,{player:Jt,pet:nn,level:we,camera:Sn}),cn)if(xe.state==="travel"||xe.state==="between"||xe.state==="intro"){if(!cn.visible){const r=xe.checkpoint,o=r.x-2.4,l=r.z-1.5;cn.place(new y(we.walkable(o,l,.5)?o:r.x,0,we.walkable(o,l,.5)?l:r.z))}cn.update(t,Jt.pos),ce.setAnvilPrompt(cn.nearPlayer)}else cn.visible&&cn.hide(),ce.setAnvilPrompt(!1);if(Hs===1&&we.isOnNextPortal&&we.isOnNextPortal(Jt.pos)){jn(Ie,Ke,2);return}}Pn.update(t);const e=xe.state==="chest"||xe.state==="victory"?we.chestPos:Jt.pos;Si.lerp(e,Math.min(1,t*6));const n=ds?16.5:14.8,s=ds?15:13.6;Sn.position.set(Si.x+Pn.shakeOffset.x,n+Pn.shakeOffset.y,Si.z+s+Pn.shakeOffset.z),Sn.lookAt(Si.x,.6,Si.z-.6),ce.update(t,{player:Jt,pet:nn,waves:xe,touchVisible:ui.visible}),mh.update({player:Jt,pet:nn,waves:xe,level:we,time:Bs}),ui.update(Jt)}ln&&Sn&&Tn.render(ln,Sn)}requestAnimationFrame(vh);
