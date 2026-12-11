(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ro="170",ch=0,Vo=1,lh=2,pl=1,ml=2,On=3,ai=0,qe=1,pe=2,ei=0,ji=1,pr=2,Go=3,Wo=4,hh=5,Mi=100,fh=101,dh=102,uh=103,ph=104,mh=200,gh=201,_h=202,xh=203,mr=204,gr=205,vh=206,Mh=207,yh=208,Sh=209,bh=210,Eh=211,wh=212,Th=213,Ah=214,_r=0,xr=1,vr=2,Ji=3,Mr=4,yr=5,Sr=6,br=7,oo=0,Rh=1,Ch=2,ni=0,Ph=1,Lh=2,Dh=3,gl=4,Ih=5,Uh=6,Nh=7,_l=300,Qi=301,ts=302,Er=303,wr=304,Sa=306,Tr=1e3,Si=1001,Ar=1002,be=1003,zh=1004,Bs=1005,An=1006,Da=1007,bi=1008,Gn=1009,xl=1010,vl=1011,Ls=1012,co=1013,wi=1014,Rn=1015,Us=1016,lo=1017,ho=1018,es=1020,Ml=35902,yl=1021,Sl=1022,Mn=1023,bl=1024,El=1025,Ki=1026,ns=1027,fo=1028,uo=1029,wl=1030,po=1031,mo=1033,da=33776,ua=33777,pa=33778,ma=33779,Rr=35840,Cr=35841,Pr=35842,Lr=35843,Dr=36196,Ir=37492,Ur=37496,Nr=37808,zr=37809,Fr=37810,Or=37811,Br=37812,kr=37813,Hr=37814,Vr=37815,Gr=37816,Wr=37817,Xr=37818,Yr=37819,qr=37820,Zr=37821,ga=36492,jr=36494,Kr=36495,Tl=36283,$r=36284,Jr=36285,Qr=36286,Fh=3200,Oh=3201,Al=0,Bh=1,ti="",Le="srgb",os="srgb-linear",ba="linear",ne="srgb",Ri=7680,Xo=519,kh=512,Hh=513,Vh=514,Rl=515,Gh=516,Wh=517,Xh=518,Yh=519,to=35044,qh=35048,Yo="300 es",kn=2e3,xa=2001;class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ia=Math.PI/180,eo=180/Math.PI;function ii(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function Zh(i,t){return(i%t+t)%t}function Ua(i,t,e){return(1-e)*i+e*t}function Tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ut{constructor(t=0,e=0){Ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,s,a,r,o,c,l){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l)}set(t,e,n,s,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],p=n[5],_=n[8],x=s[0],m=s[3],u=s[6],A=s[1],C=s[4],E=s[7],V=s[2],L=s[5],D=s[8];return a[0]=r*x+o*A+c*V,a[3]=r*m+o*C+c*L,a[6]=r*u+o*E+c*D,a[1]=l*x+h*A+f*V,a[4]=l*m+h*C+f*L,a[7]=l*u+h*E+f*D,a[2]=d*x+p*A+_*V,a[5]=d*m+p*C+_*L,a[8]=d*u+p*E+_*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-n*a*h+n*o*c+s*a*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*r-o*l,d=o*c-h*a,p=l*a-r*c,_=e*f+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*r)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*a-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-s*l,s*c,-s*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Na.makeScale(t,e)),this}rotate(t){return this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Na=new Ot;function Cl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jh(){const i=va("canvas");return i.style.display="block",i}const qo={};function ws(i){i in qo||(qo[i]=!0,console.warn(i))}function Kh(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function $h(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Kt={enabled:!0,workingColorSpace:os,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ti?ba:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Zo=[.64,.33,.3,.6,.15,.06],jo=[.2126,.7152,.0722],Ko=[.3127,.329],$o=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jo=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[os]:{primaries:Zo,whitePoint:Ko,transfer:ba,toXYZ:$o,fromXYZ:Jo,luminanceCoefficients:jo,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:Zo,whitePoint:Ko,transfer:ne,toXYZ:$o,fromXYZ:Jo,luminanceCoefficients:jo,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}});let Ci;class Qh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=va("canvas")),Ci.width=t.width,Ci.height=t.height;const n=Ci.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=va("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Hn(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tf=0;class Pl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(za(s[r].image)):a.push(za(s[r]))}else a=za(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ef=0;class ze extends cs{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Si,s=Si,a=An,r=bi,o=Mn,c=Gn,l=ze.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=ii(),this.name="",this.source=new Pl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tr:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tr:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=_l;ze.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,s=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],_=c[9],x=c[2],m=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(l+1)/2,E=(p+1)/2,V=(u+1)/2,L=(h+d)/4,D=(f+x)/4,N=(_+m)/4;return C>E&&C>V?C<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(C),s=L/n,a=D/n):E>V?E<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(E),n=L/s,a=N/s):V<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(V),n=D/a,s=N/a),this.set(n,s,a,e),this}let A=Math.sqrt((m-_)*(m-_)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(m-_)/A,this.y=(f-x)/A,this.z=(d-h)/A,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nf extends cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Pl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends nf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ll extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sf extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ls{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const d=a[r+0],p=a[r+1],_=a[r+2],x=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=_,t[e+3]=x;return}if(f!==x||c!==d||l!==p||h!==_){let m=1-o;const u=c*d+l*p+h*_+f*x,A=u>=0?1:-1,C=1-u*u;if(C>Number.EPSILON){const V=Math.sqrt(C),L=Math.atan2(V,u*A);m=Math.sin(m*L)/V,o=Math.sin(o*L)/V}const E=o*A;if(c=c*m+d*E,l=l*m+p*E,h=h*m+_*E,f=f*m+x*E,m===1-o){const V=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=V,l*=V,h*=V,f*=V}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=a[r],d=a[r+1],p=a[r+2],_=a[r+3];return t[e]=o*_+h*f+c*p-l*d,t[e+1]=c*_+h*d+l*f-o*p,t[e+2]=l*_+h*p+o*d-c*f,t[e+3]=h*_-o*f-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(a/2),d=c(n/2),p=c(s/2),_=c(a/2);switch(r){case"XYZ":this._x=d*h*f+l*p*_,this._y=l*p*f-d*h*_,this._z=l*h*_+d*p*f,this._w=l*h*f-d*p*_;break;case"YXZ":this._x=d*h*f+l*p*_,this._y=l*p*f-d*h*_,this._z=l*h*_-d*p*f,this._w=l*h*f+d*p*_;break;case"ZXY":this._x=d*h*f-l*p*_,this._y=l*p*f+d*h*_,this._z=l*h*_+d*p*f,this._w=l*h*f-d*p*_;break;case"ZYX":this._x=d*h*f-l*p*_,this._y=l*p*f+d*h*_,this._z=l*h*_-d*p*f,this._w=l*h*f+d*p*_;break;case"YZX":this._x=d*h*f+l*p*_,this._y=l*p*f+d*h*_,this._z=l*h*_-d*p*f,this._w=l*h*f-d*p*_;break;case"XZY":this._x=d*h*f-l*p*_,this._y=l*p*f-d*h*_,this._z=l*h*_+d*p*f,this._w=l*h*f+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(r-s)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+l)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(a-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(r-s)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-s*o,this._w=r*h-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=a*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(t=0,e=0,n=0){b.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*s-o*n),h=2*(o*e-a*s),f=2*(a*n-r*e);return this.x=e+c*l+r*f-o*h,this.y=n+c*h+o*l-a*f,this.z=s+c*f+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fa=new b,Qo=new ls;class Ti{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,un):un.fromBufferAttribute(a,r),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),Hs.subVectors(this.max,ps),Pi.subVectors(t.a,ps),Li.subVectors(t.b,ps),Di.subVectors(t.c,ps),qn.subVectors(Li,Pi),Zn.subVectors(Di,Li),hi.subVectors(Pi,Di);let e=[0,-qn.z,qn.y,0,-Zn.z,Zn.y,0,-hi.z,hi.y,qn.z,0,-qn.x,Zn.z,0,-Zn.x,hi.z,0,-hi.x,-qn.y,qn.x,0,-Zn.y,Zn.x,0,-hi.y,hi.x,0];return!Oa(e,Pi,Li,Di,Hs)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,Pi,Li,Di,Hs))?!1:(Vs.crossVectors(qn,Zn),e=[Vs.x,Vs.y,Vs.z],Oa(e,Pi,Li,Di,Hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Dn=[new b,new b,new b,new b,new b,new b,new b,new b],un=new b,ks=new Ti,Pi=new b,Li=new b,Di=new b,qn=new b,Zn=new b,hi=new b,ps=new b,Hs=new b,Vs=new b,fi=new b;function Oa(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){fi.fromArray(i,a);const o=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),c=t.dot(fi),l=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const af=new Ti,ms=new b,Ba=new b;class Ns{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):af.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);const e=ms.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(Ba)),this.expandByPoint(ms.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new b,ka=new b,Gs=new b,jn=new b,Ha=new b,Ws=new b,Va=new b;class Dl{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ka.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(ka);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Gs),o=jn.dot(this.direction),c=-jn.dot(Gs),l=jn.lengthSq(),h=Math.abs(1-r*r);let f,d,p,_;if(h>0)if(f=r*c-o,d=r*o-c,_=a*h,f>=0)if(d>=-_)if(d<=_){const x=1/h;f*=x,d*=x,p=f*(f+r*d+2*o)+d*(r*f+d+2*c)+l}else d=a,f=Math.max(0,-(r*d+o)),p=-f*f+d*(d+2*c)+l;else d=-a,f=Math.max(0,-(r*d+o)),p=-f*f+d*(d+2*c)+l;else d<=-_?(f=Math.max(0,-(-r*a+o)),d=f>0?-a:Math.min(Math.max(-a,-c),a),p=-f*f+d*(d+2*c)+l):d<=_?(f=0,d=Math.min(Math.max(-a,-c),a),p=d*(d+2*c)+l):(f=Math.max(0,-(r*a+o)),d=f>0?a:Math.min(Math.max(-a,-c),a),p=-f*f+d*(d+2*c)+l);else d=r>0?-a:a,f=Math.max(0,-(r*d+o)),p=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ka).addScaledVector(Gs,d),p}intersectSphere(t,e){In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,a){Ha.subVectors(e,t),Ws.subVectors(n,t),Va.crossVectors(Ha,Ws);let r=this.direction.dot(Va),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;jn.subVectors(this.origin,t);const c=o*this.direction.dot(Ws.crossVectors(jn,Ws));if(c<0)return null;const l=o*this.direction.dot(Ha.cross(jn));if(l<0||c+l>r)return null;const h=-o*jn.dot(Va);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,s,a,r,o,c,l,h,f,d,p,_,x,m){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l,h,f,d,p,_,x,m)}set(t,e,n,s,a,r,o,c,l,h,f,d,p,_,x,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=_,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ii.setFromMatrixColumn(t,0).length(),a=1/Ii.setFromMatrixColumn(t,1).length(),r=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const d=r*h,p=r*f,_=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+_*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=_+p*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,p=c*f,_=l*h,x=l*f;e[0]=d+x*o,e[4]=_*o-p,e[8]=r*l,e[1]=r*f,e[5]=r*h,e[9]=-o,e[2]=p*o-_,e[6]=x+d*o,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,p=c*f,_=l*h,x=l*f;e[0]=d-x*o,e[4]=-r*f,e[8]=_+p*o,e[1]=p+_*o,e[5]=r*h,e[9]=x-d*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,p=r*f,_=o*h,x=o*f;e[0]=c*h,e[4]=_*l-p,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=p*l-_,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,p=r*l,_=o*c,x=o*l;e[0]=c*h,e[4]=x-d*f,e[8]=_*f+p,e[1]=f,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*f+_,e[10]=d-x*f}else if(t.order==="XZY"){const d=r*c,p=r*l,_=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=r*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rf,t,of)}lookAt(t,e,n){const s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Kn.crossVectors(n,$e),Kn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Kn.crossVectors(n,$e)),Kn.normalize(),Xs.crossVectors($e,Kn),s[0]=Kn.x,s[4]=Xs.x,s[8]=$e.x,s[1]=Kn.y,s[5]=Xs.y,s[9]=$e.y,s[2]=Kn.z,s[6]=Xs.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],p=n[13],_=n[2],x=n[6],m=n[10],u=n[14],A=n[3],C=n[7],E=n[11],V=n[15],L=s[0],D=s[4],N=s[8],S=s[12],M=s[1],P=s[5],X=s[9],R=s[13],I=s[2],H=s[6],k=s[10],Z=s[14],w=s[3],U=s[7],W=s[11],$=s[15];return a[0]=r*L+o*M+c*I+l*w,a[4]=r*D+o*P+c*H+l*U,a[8]=r*N+o*X+c*k+l*W,a[12]=r*S+o*R+c*Z+l*$,a[1]=h*L+f*M+d*I+p*w,a[5]=h*D+f*P+d*H+p*U,a[9]=h*N+f*X+d*k+p*W,a[13]=h*S+f*R+d*Z+p*$,a[2]=_*L+x*M+m*I+u*w,a[6]=_*D+x*P+m*H+u*U,a[10]=_*N+x*X+m*k+u*W,a[14]=_*S+x*R+m*Z+u*$,a[3]=A*L+C*M+E*I+V*w,a[7]=A*D+C*P+E*H+V*U,a[11]=A*N+C*X+E*k+V*W,a[15]=A*S+C*R+E*Z+V*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],p=t[14],_=t[3],x=t[7],m=t[11],u=t[15];return _*(+a*c*f-s*l*f-a*o*d+n*l*d+s*o*p-n*c*p)+x*(+e*c*p-e*l*d+a*r*d-s*r*p+s*l*h-a*c*h)+m*(+e*l*f-e*o*p-a*r*f+n*r*p+a*o*h-n*l*h)+u*(-s*o*h-e*c*f+e*o*d+s*r*f-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],p=t[11],_=t[12],x=t[13],m=t[14],u=t[15],A=f*m*l-x*d*l+x*c*p-o*m*p-f*c*u+o*d*u,C=_*d*l-h*m*l-_*c*p+r*m*p+h*c*u-r*d*u,E=h*x*l-_*f*l+_*o*p-r*x*p-h*o*u+r*f*u,V=_*f*c-h*x*c-_*o*d+r*x*d+h*o*m-r*f*m,L=e*A+n*C+s*E+a*V;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/L;return t[0]=A*D,t[1]=(x*d*a-f*m*a-x*s*p+n*m*p+f*s*u-n*d*u)*D,t[2]=(o*m*a-x*c*a+x*s*l-n*m*l-o*s*u+n*c*u)*D,t[3]=(f*c*a-o*d*a-f*s*l+n*d*l+o*s*p-n*c*p)*D,t[4]=C*D,t[5]=(h*m*a-_*d*a+_*s*p-e*m*p-h*s*u+e*d*u)*D,t[6]=(_*c*a-r*m*a-_*s*l+e*m*l+r*s*u-e*c*u)*D,t[7]=(r*d*a-h*c*a+h*s*l-e*d*l-r*s*p+e*c*p)*D,t[8]=E*D,t[9]=(_*f*a-h*x*a-_*n*p+e*x*p+h*n*u-e*f*u)*D,t[10]=(r*x*a-_*o*a+_*n*l-e*x*l-r*n*u+e*o*u)*D,t[11]=(h*o*a-r*f*a-h*n*l+e*f*l+r*n*p-e*o*p)*D,t[12]=V*D,t[13]=(h*x*s-_*f*s+_*n*d-e*x*d-h*n*m+e*f*m)*D,t[14]=(_*o*s-r*x*s-_*n*c+e*x*c+r*n*m-e*o*m)*D,t[15]=(r*f*s-h*o*s+h*n*c-e*f*c-r*n*d+e*o*d)*D,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,f=o+o,d=a*l,p=a*h,_=a*f,x=r*h,m=r*f,u=o*f,A=c*l,C=c*h,E=c*f,V=n.x,L=n.y,D=n.z;return s[0]=(1-(x+u))*V,s[1]=(p+E)*V,s[2]=(_-C)*V,s[3]=0,s[4]=(p-E)*L,s[5]=(1-(d+u))*L,s[6]=(m+A)*L,s[7]=0,s[8]=(_+C)*D,s[9]=(m-A)*D,s[10]=(1-(d+x))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=Ii.set(s[0],s[1],s[2]).length();const r=Ii.set(s[4],s[5],s[6]).length(),o=Ii.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);const l=1/a,h=1/r,f=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=f,pn.elements[9]*=f,pn.elements[10]*=f,e.setFromRotationMatrix(pn),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,s,a,r,o=kn){const c=this.elements,l=2*a/(e-t),h=2*a/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,_;if(o===kn)p=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===xa)p=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=kn){const c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(r-a),d=(e+t)*l,p=(n+s)*h;let _,x;if(o===kn)_=(r+a)*f,x=-2*f;else if(o===xa)_=a*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ii=new b,pn=new ee,rf=new b(0,0,0),of=new b(1,1,1),Kn=new b,Xs=new b,$e=new b,tc=new ee,ec=new ls;class on{constructor(t=0,e=0,n=0,s=on.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ec.setFromEuler(this),this.setFromQuaternion(ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class go{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cf=0;const nc=new b,Ui=new ls,Un=new ee,Ys=new b,gs=new b,lf=new b,hf=new ls,ic=new b(1,0,0),sc=new b(0,1,0),ac=new b(0,0,1),rc={type:"added"},ff={type:"removed"},Ni={type:"childadded",child:null},Ga={type:"childremoved",child:null};class Ee extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new b,e=new on,n=new ls,s=new b(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Ot}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(ic,t)}rotateY(t){return this.rotateOnAxis(sc,t)}rotateZ(t){return this.rotateOnAxis(ac,t)}translateOnAxis(t,e){return nc.copy(t).applyQuaternion(this.quaternion),this.position.add(nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ic,t)}translateY(t){return this.translateOnAxis(sc,t)}translateZ(t){return this.translateOnAxis(ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(gs,Ys,this.up):Un.lookAt(Ys,gs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(Un),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rc),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ff),Ga.child=t,this.dispatchEvent(Ga),Ga.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rc),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,lf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];a(t.shapes,f)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),p=r(t.animations),_=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ee.DEFAULT_UP=new b(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new b,Nn=new b,Wa=new b,zn=new b,zi=new b,Fi=new b,oc=new b,Xa=new b,Ya=new b,qa=new b,Za=new se,ja=new se,Ka=new se;class an{constructor(t=new b,e=new b,n=new b){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){mn.subVectors(s,e),Nn.subVectors(n,e),Wa.subVectors(t,e);const r=mn.dot(mn),o=mn.dot(Nn),c=mn.dot(Wa),l=Nn.dot(Nn),h=Nn.dot(Wa),f=r*l-o*o;if(f===0)return a.set(0,0,0),null;const d=1/f,p=(l*c-o*h)*d,_=(r*h-o*c)*d;return a.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,s,a,r,o,c){return this.getBarycoord(t,e,n,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,zn.x),c.addScaledVector(r,zn.y),c.addScaledVector(o,zn.z),c)}static getInterpolatedAttribute(t,e,n,s,a,r){return Za.setScalar(0),ja.setScalar(0),Ka.setScalar(0),Za.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),Ka.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Za,a.x),r.addScaledVector(ja,a.y),r.addScaledVector(Ka,a.z),r}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Nn.subVectors(t,e),mn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),mn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return an.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;zi.subVectors(s,n),Fi.subVectors(a,n),Xa.subVectors(t,n);const c=zi.dot(Xa),l=Fi.dot(Xa);if(c<=0&&l<=0)return e.copy(n);Ya.subVectors(t,s);const h=zi.dot(Ya),f=Fi.dot(Ya);if(h>=0&&f<=h)return e.copy(s);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(zi,r);qa.subVectors(t,a);const p=zi.dot(qa),_=Fi.dot(qa);if(_>=0&&p<=_)return e.copy(a);const x=p*l-c*_;if(x<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(Fi,o);const m=h*_-p*f;if(m<=0&&f-h>=0&&p-_>=0)return oc.subVectors(a,s),o=(f-h)/(f-h+(p-_)),e.copy(s).addScaledVector(oc,o);const u=1/(m+x+d);return r=x*u,o=d*u,e.copy(n).addScaledVector(zi,r).addScaledVector(Fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Il={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},qs={h:0,s:0,l:0};function $a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Zh(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=$a(r,a,t+1/3),this.g=$a(r,a,t),this.b=$a(r,a,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const n=Il[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Kt.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Ye(Ue.r*255,0,255))*65536+Math.round(Ye(Ue.g*255,0,255))*256+Math.round(Ye(Ue.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,s=Ue.g,a=Ue.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const f=r-o;switch(l=h<=.5?f/(r+o):f/(2-r-o),r){case n:c=(s-a)/f+(s<a?6:0);break;case s:c=(a-n)/f+2;break;case a:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Le){Kt.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,s=Ue.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(qs);const n=Ua($n.h,qs.h,e),s=Ua($n.s,qs.s,e),a=Ua($n.l,qs.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Ht;Ht.NAMES=Il;let df=0;class hs extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=ii(),this.name="",this.blending=ji,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mr,this.blendDst=gr,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mr&&(n.blendSrc=this.blendSrc),this.blendDst!==gr&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class re extends hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new b,Zs=new Ut;class rn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=to,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),a=ie(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==to&&(t.usage=this.usage),t}}class Ul extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nl extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class we extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let uf=0;const sn=new ee,Ja=new Ee,Oi=new b,Je=new Ti,_s=new Ti,Re=new b;class ln extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cl(t)?Nl:Ul)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ot().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Ja.lookAt(t),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new we(n,3))}else{for(let n=0,s=e.count;n<s;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];Je.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(Je.min,_s.min),Je.expandByPoint(Re),Re.addVectors(Je.max,_s.max),Je.expandByPoint(Re)):(Je.expandByPoint(_s.min),Je.expandByPoint(_s.max))}Je.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Re.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Re.fromBufferAttribute(o,l),c&&(Oi.fromBufferAttribute(t,l),Re.add(Oi)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let N=0;N<n.count;N++)o[N]=new b,c[N]=new b;const l=new b,h=new b,f=new b,d=new Ut,p=new Ut,_=new Ut,x=new b,m=new b;function u(N,S,M){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),d.fromBufferAttribute(a,N),p.fromBufferAttribute(a,S),_.fromBufferAttribute(a,M),h.sub(l),f.sub(l),p.sub(d),_.sub(d);const P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(P),o[N].add(x),o[S].add(x),o[M].add(x),c[N].add(m),c[S].add(m),c[M].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let N=0,S=A.length;N<S;++N){const M=A[N],P=M.start,X=M.count;for(let R=P,I=P+X;R<I;R+=3)u(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const C=new b,E=new b,V=new b,L=new b;function D(N){V.fromBufferAttribute(s,N),L.copy(V);const S=o[N];C.copy(S),C.sub(V.multiplyScalar(V.dot(S))).normalize(),E.crossVectors(L,S);const P=E.dot(c[N])<0?-1:1;r.setXYZW(N,C.x,C.y,C.z,P)}for(let N=0,S=A.length;N<S;++N){const M=A[N],P=M.start,X=M.count;for(let R=P,I=P+X;R<I;R+=3)D(t.getX(R+0)),D(t.getX(R+1)),D(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new b,a=new b,r=new b,o=new b,c=new b,l=new b,h=new b,f=new b;if(t)for(let d=0,p=t.count;d<p;d+=3){const _=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h);let p=0,_=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let u=0;u<h;u++)d[_++]=l[p++]}return new rn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ln,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,f=l.length;h<f;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],f=a[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cc=new ee,di=new Dl,js=new Ns,lc=new b,Ks=new b,$s=new b,Js=new b,Qa=new b,Qs=new b,hc=new b,ta=new b;class Gt extends Ee{constructor(t=new ln,e=new re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){Qs.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],f=a[c];h!==0&&(Qa.fromBufferAttribute(f,t),r?Qs.addScaledVector(Qa,h):Qs.addScaledVector(Qa.sub(e),h))}e.add(Qs)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(a),di.copy(t.ray).recast(t.near),!(js.containsPoint(di.origin)===!1&&(di.intersectSphere(js,lc)===null||di.origin.distanceToSquared(lc)>(t.far-t.near)**2))&&(cc.copy(a).invert(),di.copy(t.ray).applyMatrix4(cc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,x=d.length;_<x;_++){const m=d[_],u=r[m.materialIndex],A=Math.max(m.start,p.start),C=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let E=A,V=C;E<V;E+=3){const L=o.getX(E),D=o.getX(E+1),N=o.getX(E+2);s=ea(this,u,t,n,l,h,f,L,D,N),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=_,u=x;m<u;m+=3){const A=o.getX(m),C=o.getX(m+1),E=o.getX(m+2);s=ea(this,r,t,n,l,h,f,A,C,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let _=0,x=d.length;_<x;_++){const m=d[_],u=r[m.materialIndex],A=Math.max(m.start,p.start),C=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let E=A,V=C;E<V;E+=3){const L=E,D=E+1,N=E+2;s=ea(this,u,t,n,l,h,f,L,D,N),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=_,u=x;m<u;m+=3){const A=m,C=m+1,E=m+2;s=ea(this,r,t,n,l,h,f,A,C,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function pf(i,t,e,n,s,a,r,o){let c;if(t.side===qe?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,t.side===ai,o),c===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ta);return l<e.near||l>e.far?null:{distance:l,point:ta.clone(),object:i}}function ea(i,t,e,n,s,a,r,o,c,l){i.getVertexPosition(o,Ks),i.getVertexPosition(c,$s),i.getVertexPosition(l,Js);const h=pf(i,t,e,n,Ks,$s,Js,hc);if(h){const f=new b;an.getBarycoord(hc,Ks,$s,Js,f),s&&(h.uv=an.getInterpolatedAttribute(s,o,c,l,f,new Ut)),a&&(h.uv1=an.getInterpolatedAttribute(a,o,c,l,f,new Ut)),r&&(h.normal=an.getInterpolatedAttribute(r,o,c,l,f,new b),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new b,materialIndex:0};an.getNormal(Ks,$s,Js,d.normal),h.face=d,h.barycoord=f}return h}class Ve extends ln{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],f=[];let d=0,p=0;_("z","y","x",-1,-1,n,e,t,r,a,0),_("z","y","x",1,-1,n,e,-t,r,a,1),_("x","z","y",1,1,t,n,e,s,r,2),_("x","z","y",1,-1,t,n,-e,s,r,3),_("x","y","z",1,-1,t,e,n,s,a,4),_("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2));function _(x,m,u,A,C,E,V,L,D,N,S){const M=E/D,P=V/N,X=E/2,R=V/2,I=L/2,H=D+1,k=N+1;let Z=0,w=0;const U=new b;for(let W=0;W<k;W++){const $=W*P-R;for(let st=0;st<H;st++){const Pt=st*M-X;U[x]=Pt*A,U[m]=$*C,U[u]=I,l.push(U.x,U.y,U.z),U[x]=0,U[m]=0,U[u]=L>0?1:-1,h.push(U.x,U.y,U.z),f.push(st/D),f.push(1-W/N),Z+=1}}for(let W=0;W<N;W++)for(let $=0;$<D;$++){const st=d+$+H*W,Pt=d+$+H*(W+1),j=d+($+1)+H*(W+1),J=d+($+1)+H*W;c.push(st,Pt,J),c.push(Pt,j,J),w+=6}o.addGroup(p,w,S),p+=w,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function is(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=is(i[e]);for(const s in n)t[s]=n[s]}return t}function mf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const gf={clone:is,merge:Be};var _f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=mf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Fl extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new b,fc=new Ut,dc=new Ut;class He extends Fl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,fc,dc),e.subVectors(dc,fc)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bi=-90,ki=1;class vf extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new He(Bi,ki,t,e);s.layers=this.layers,this.add(s);const a=new He(Bi,ki,t,e);a.layers=this.layers,this.add(a);const r=new He(Bi,ki,t,e);r.layers=this.layers,this.add(r);const o=new He(Bi,ki,t,e);o.layers=this.layers,this.add(o);const c=new He(Bi,ki,t,e);c.layers=this.layers,this.add(c);const l=new He(Bi,ki,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Ol extends ze{constructor(t,e,n,s,a,r,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Mf extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ol(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ve(5,5,5),a=new oi({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:ei});a.uniforms.tEquirect.value=e;const r=new Gt(s,a),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=An),new vf(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}const tr=new b,yf=new b,Sf=new Ot;class Qn{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=tr.subVectors(n,e).cross(yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(tr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Sf.getNormalMatrix(t),s=this.coplanarPoint(tr).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new Ns,na=new b;class _o{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,a=new Qn,r=new Qn){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){const n=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],p=s[8],_=s[9],x=s[10],m=s[11],u=s[12],A=s[13],C=s[14],E=s[15];if(n[0].setComponents(c-a,d-l,m-p,E-u).normalize(),n[1].setComponents(c+a,d+l,m+p,E+u).normalize(),n[2].setComponents(c+r,d+h,m+_,E+A).normalize(),n[3].setComponents(c-r,d-h,m-_,E-A).normalize(),n[4].setComponents(c-o,d-f,m-x,E-C).normalize(),e===kn)n[5].setComponents(c+o,d+f,m+x,E+C).normalize();else if(e===xa)n[5].setComponents(o,f,x,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Bl(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function bf(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<f.length;p++){const _=f[d],x=f[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){const x=f[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}class Ei extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,d=e/c,p=[],_=[],x=[],m=[];for(let u=0;u<h;u++){const A=u*d-r;for(let C=0;C<l;C++){const E=C*f-a;_.push(E,-A,0),x.push(0,0,1),m.push(C/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let A=0;A<o;A++){const C=A+l*u,E=A+l*(u+1),V=A+1+l*(u+1),L=A+1+l*u;p.push(C,E,L),p.push(E,V,L)}this.setIndex(p),this.setAttribute("position",new we(_,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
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
#endif`,Lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`#ifdef USE_BATCHING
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
#endif`,If=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qf=`#define PI 3.141592653589793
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
} // validated`,Zf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,td="gl_FragColor = linearToOutputTexel( gl_FragColor );",ed=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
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
}`,dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,md=`uniform bool receiveShadow;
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
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,_d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yd=`PhysicalMaterial material;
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
#endif`,Sd=`struct PhysicalMaterial {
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
}`,bd=`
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
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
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
#endif`,wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Td=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ad=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Id=`#if defined( USE_POINTS_UV )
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
#endif`,Ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`#ifdef USE_MORPHTARGETS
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
#endif`,kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yd=`#ifdef USE_NORMALMAP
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
#endif`,qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,su=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,au=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ru=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ou=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cu=`float getShadowMask() {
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
}`,lu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hu=`#ifdef USE_SKINNING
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
#endif`,fu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,du=`#ifdef USE_SKINNING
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
#endif`,uu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_u=`#ifdef USE_TRANSMISSION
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
#endif`,xu=`#ifdef USE_TRANSMISSION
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
#endif`,vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Su=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eu=`uniform sampler2D t2D;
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
}`,wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ru=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cu=`#include <common>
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
}`,Pu=`#if DEPTH_PACKING == 3200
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
}`,Lu=`#define DISTANCE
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
}`,Du=`#define DISTANCE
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
}`,Iu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nu=`uniform float scale;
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
}`,zu=`uniform vec3 diffuse;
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
}`,Fu=`#include <common>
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
}`,Ou=`uniform vec3 diffuse;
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
}`,Bu=`#define LAMBERT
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
}`,ku=`#define LAMBERT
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
}`,Hu=`#define MATCAP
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
}`,Vu=`#define MATCAP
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
}`,Gu=`#define NORMAL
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
}`,Wu=`#define NORMAL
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
}`,Xu=`#define PHONG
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
}`,Yu=`#define PHONG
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
}`,qu=`#define STANDARD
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
}`,Zu=`#define STANDARD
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
}`,ju=`#define TOON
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
}`,Ku=`#define TOON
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
}`,$u=`uniform float size;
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
}`,Ju=`uniform vec3 diffuse;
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
}`,Qu=`#include <common>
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
}`,tp=`uniform vec3 color;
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
}`,ep=`uniform float rotation;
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
}`,np=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Ef,alphahash_pars_fragment:wf,alphamap_fragment:Tf,alphamap_pars_fragment:Af,alphatest_fragment:Rf,alphatest_pars_fragment:Cf,aomap_fragment:Pf,aomap_pars_fragment:Lf,batching_pars_vertex:Df,batching_vertex:If,begin_vertex:Uf,beginnormal_vertex:Nf,bsdfs:zf,iridescence_fragment:Ff,bumpmap_pars_fragment:Of,clipping_planes_fragment:Bf,clipping_planes_pars_fragment:kf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Vf,color_fragment:Gf,color_pars_fragment:Wf,color_pars_vertex:Xf,color_vertex:Yf,common:qf,cube_uv_reflection_fragment:Zf,defaultnormal_vertex:jf,displacementmap_pars_vertex:Kf,displacementmap_vertex:$f,emissivemap_fragment:Jf,emissivemap_pars_fragment:Qf,colorspace_fragment:td,colorspace_pars_fragment:ed,envmap_fragment:nd,envmap_common_pars_fragment:id,envmap_pars_fragment:sd,envmap_pars_vertex:ad,envmap_physical_pars_fragment:gd,envmap_vertex:rd,fog_vertex:od,fog_pars_vertex:cd,fog_fragment:ld,fog_pars_fragment:hd,gradientmap_pars_fragment:fd,lightmap_pars_fragment:dd,lights_lambert_fragment:ud,lights_lambert_pars_fragment:pd,lights_pars_begin:md,lights_toon_fragment:_d,lights_toon_pars_fragment:xd,lights_phong_fragment:vd,lights_phong_pars_fragment:Md,lights_physical_fragment:yd,lights_physical_pars_fragment:Sd,lights_fragment_begin:bd,lights_fragment_maps:Ed,lights_fragment_end:wd,logdepthbuf_fragment:Td,logdepthbuf_pars_fragment:Ad,logdepthbuf_pars_vertex:Rd,logdepthbuf_vertex:Cd,map_fragment:Pd,map_pars_fragment:Ld,map_particle_fragment:Dd,map_particle_pars_fragment:Id,metalnessmap_fragment:Ud,metalnessmap_pars_fragment:Nd,morphinstance_vertex:zd,morphcolor_vertex:Fd,morphnormal_vertex:Od,morphtarget_pars_vertex:Bd,morphtarget_vertex:kd,normal_fragment_begin:Hd,normal_fragment_maps:Vd,normal_pars_fragment:Gd,normal_pars_vertex:Wd,normal_vertex:Xd,normalmap_pars_fragment:Yd,clearcoat_normal_fragment_begin:qd,clearcoat_normal_fragment_maps:Zd,clearcoat_pars_fragment:jd,iridescence_pars_fragment:Kd,opaque_fragment:$d,packing:Jd,premultiplied_alpha_fragment:Qd,project_vertex:tu,dithering_fragment:eu,dithering_pars_fragment:nu,roughnessmap_fragment:iu,roughnessmap_pars_fragment:su,shadowmap_pars_fragment:au,shadowmap_pars_vertex:ru,shadowmap_vertex:ou,shadowmask_pars_fragment:cu,skinbase_vertex:lu,skinning_pars_vertex:hu,skinning_vertex:fu,skinnormal_vertex:du,specularmap_fragment:uu,specularmap_pars_fragment:pu,tonemapping_fragment:mu,tonemapping_pars_fragment:gu,transmission_fragment:_u,transmission_pars_fragment:xu,uv_pars_fragment:vu,uv_pars_vertex:Mu,uv_vertex:yu,worldpos_vertex:Su,background_vert:bu,background_frag:Eu,backgroundCube_vert:wu,backgroundCube_frag:Tu,cube_vert:Au,cube_frag:Ru,depth_vert:Cu,depth_frag:Pu,distanceRGBA_vert:Lu,distanceRGBA_frag:Du,equirect_vert:Iu,equirect_frag:Uu,linedashed_vert:Nu,linedashed_frag:zu,meshbasic_vert:Fu,meshbasic_frag:Ou,meshlambert_vert:Bu,meshlambert_frag:ku,meshmatcap_vert:Hu,meshmatcap_frag:Vu,meshnormal_vert:Gu,meshnormal_frag:Wu,meshphong_vert:Xu,meshphong_frag:Yu,meshphysical_vert:qu,meshphysical_frag:Zu,meshtoon_vert:ju,meshtoon_frag:Ku,points_vert:$u,points_frag:Ju,shadow_vert:Qu,shadow_frag:tp,sprite_vert:ep,sprite_frag:np},ht={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},En={basic:{uniforms:Be([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Be([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ht(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Be([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Be([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Be([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Ht(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Be([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Be([ht.points,ht.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Be([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Be([ht.common,ht.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Be([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Be([ht.sprite,ht.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Be([ht.common,ht.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Be([ht.lights,ht.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};En.physical={uniforms:Be([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const ia={r:0,b:0,g:0},pi=new on,ip=new ee;function sp(i,t,e,n,s,a,r){const o=new Ht(0);let c=a===!0?0:1,l,h,f=null,d=0,p=null;function _(A){let C=A.isScene===!0?A.background:null;return C&&C.isTexture&&(C=(A.backgroundBlurriness>0?e:t).get(C)),C}function x(A){let C=!1;const E=_(A);E===null?u(o,c):E&&E.isColor&&(u(E,1),C=!0);const V=i.xr.getEnvironmentBlendMode();V==="additive"?n.buffers.color.setClear(0,0,0,1,r):V==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,C){const E=_(C);E&&(E.isCubeTexture||E.mapping===Sa)?(h===void 0&&(h=new Gt(new Ve(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:is(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(V,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pi.copy(C.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ip.makeRotationFromEuler(pi)),h.material.toneMapped=Kt.getTransfer(E.colorSpace)!==ne,(f!==E||d!==E.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,d=E.version,p=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Gt(new Ei(2,2),new oi({name:"BackgroundMaterial",uniforms:is(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(E.colorSpace)!==ne,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=E,d=E.version,p=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function u(A,C){A.getRGB(ia,zl(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,C,r)}return{getClearColor:function(){return o},setClearColor:function(A,C=1){o.set(A),c=C,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,u(o,c)},render:x,addToRenderList:m}}function ap(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(M,P,X,R,I){let H=!1;const k=f(R,X,P);a!==k&&(a=k,l(a.object)),H=p(M,R,X,I),H&&_(M,R,X,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,E(M,P,X,R),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,P,X){const R=X.wireframe===!0;let I=n[M.id];I===void 0&&(I={},n[M.id]=I);let H=I[P.id];H===void 0&&(H={},I[P.id]=H);let k=H[R];return k===void 0&&(k=d(c()),H[R]=k),k}function d(M){const P=[],X=[],R=[];for(let I=0;I<e;I++)P[I]=0,X[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:X,attributeDivisors:R,object:M,attributes:{},index:null}}function p(M,P,X,R){const I=a.attributes,H=P.attributes;let k=0;const Z=X.getAttributes();for(const w in Z)if(Z[w].location>=0){const W=I[w];let $=H[w];if($===void 0&&(w==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),w==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),W===void 0||W.attribute!==$||$&&W.data!==$.data)return!0;k++}return a.attributesNum!==k||a.index!==R}function _(M,P,X,R){const I={},H=P.attributes;let k=0;const Z=X.getAttributes();for(const w in Z)if(Z[w].location>=0){let W=H[w];W===void 0&&(w==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),w==="instanceColor"&&M.instanceColor&&(W=M.instanceColor));const $={};$.attribute=W,W&&W.data&&($.data=W.data),I[w]=$,k++}a.attributes=I,a.attributesNum=k,a.index=R}function x(){const M=a.newAttributes;for(let P=0,X=M.length;P<X;P++)M[P]=0}function m(M){u(M,0)}function u(M,P){const X=a.newAttributes,R=a.enabledAttributes,I=a.attributeDivisors;X[M]=1,R[M]===0&&(i.enableVertexAttribArray(M),R[M]=1),I[M]!==P&&(i.vertexAttribDivisor(M,P),I[M]=P)}function A(){const M=a.newAttributes,P=a.enabledAttributes;for(let X=0,R=P.length;X<R;X++)P[X]!==M[X]&&(i.disableVertexAttribArray(X),P[X]=0)}function C(M,P,X,R,I,H,k){k===!0?i.vertexAttribIPointer(M,P,X,I,H):i.vertexAttribPointer(M,P,X,R,I,H)}function E(M,P,X,R){x();const I=R.attributes,H=X.getAttributes(),k=P.defaultAttributeValues;for(const Z in H){const w=H[Z];if(w.location>=0){let U=I[Z];if(U===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(U=M.instanceColor)),U!==void 0){const W=U.normalized,$=U.itemSize,st=t.get(U);if(st===void 0)continue;const Pt=st.buffer,j=st.type,J=st.bytesPerElement,ct=j===i.INT||j===i.UNSIGNED_INT||U.gpuType===co;if(U.isInterleavedBufferAttribute){const lt=U.data,bt=lt.stride,At=U.offset;if(lt.isInstancedInterleavedBuffer){for(let Vt=0;Vt<w.locationSize;Vt++)u(w.location+Vt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Vt=0;Vt<w.locationSize;Vt++)m(w.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let Vt=0;Vt<w.locationSize;Vt++)C(w.location+Vt,$/w.locationSize,j,W,bt*J,(At+$/w.locationSize*Vt)*J,ct)}else{if(U.isInstancedBufferAttribute){for(let lt=0;lt<w.locationSize;lt++)u(w.location+lt,U.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let lt=0;lt<w.locationSize;lt++)m(w.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let lt=0;lt<w.locationSize;lt++)C(w.location+lt,$/w.locationSize,j,W,$*J,$/w.locationSize*lt*J,ct)}}else if(k!==void 0){const W=k[Z];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(w.location,W);break;case 3:i.vertexAttrib3fv(w.location,W);break;case 4:i.vertexAttrib4fv(w.location,W);break;default:i.vertexAttrib1fv(w.location,W)}}}}A()}function V(){N();for(const M in n){const P=n[M];for(const X in P){const R=P[X];for(const I in R)h(R[I].object),delete R[I];delete P[X]}delete n[M]}}function L(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const X in P){const R=P[X];for(const I in R)h(R[I].object),delete R[I];delete P[X]}delete n[M.id]}function D(M){for(const P in n){const X=n[P];if(X[M.id]===void 0)continue;const R=X[M.id];for(const I in R)h(R[I].object),delete R[I];delete X[M.id]}}function N(){S(),r=!0,a!==s&&(a=s,l(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:S,dispose:V,releaseStatesOfGeometry:L,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function rp(i,t,e){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_];e.update(p,n,1)}function c(l,h,f,d){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)r(l[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let _=0;for(let x=0;x<f;x++)_+=h[x]*d[x];e.update(_,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function op(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(D){return!(D!==Mn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){const N=D===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Gn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Rn&&!N)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),V=_>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:E,vertexTextures:V,maxSamples:L}}function cp(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Qn,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){const _=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||_===null||_.length===0||a&&!m)a?h(null):l();else{const A=a?0:n,C=A*4;let E=u.clippingState||null;c.value=E,E=h(_,d,C,p);for(let V=0;V!==C;++V)E[V]=e[V];u.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,_){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=c.value,_!==!0||m===null){const u=p+x*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<u)&&(m=new Float32Array(u));for(let C=0,E=p;C!==x;++C,E+=4)r.copy(f[C]).applyMatrix4(A,o),r.normal.toArray(m,E),m[E+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function lp(i){let t=new WeakMap;function e(r,o){return o===Er?r.mapping=Qi:o===wr&&(r.mapping=ts),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Er||o===wr)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Mf(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class kl extends Fl{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const qi=4,uc=[.125,.215,.35,.446,.526,.582],yi=20,er=new kl,pc=new Ht;let nr=null,ir=0,sr=0,ar=!1;const gi=(1+Math.sqrt(5))/2,Hi=1/gi,mc=[new b(-gi,Hi,0),new b(gi,Hi,0),new b(-Hi,0,gi),new b(Hi,0,gi),new b(0,gi,-Hi),new b(0,gi,Hi),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)];class gc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),sr=this._renderer.getActiveMipmapLevel(),ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nr,ir,sr),this._renderer.xr.enabled=ar,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),sr=this._renderer.getActiveMipmapLevel(),ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Us,format:Mn,colorSpace:os,depthBuffer:!1},s=_c(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_c(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hp(a)),this._blurMaterial=fp(a,t,e)}return s}_compileMaterial(t){const e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,er)}_sceneToCubeUV(t,e,n,s){const o=new He(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(pc),h.toneMapping=ni,h.autoClear=!1;const p=new re({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),_=new Gt(new Ve,p);let x=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(pc),x=!0);for(let u=0;u<6;u++){const A=u%3;A===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):A===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));const C=this._cubeSize;sa(s,A*C,u>2?C:0,C,C),h.setRenderTarget(s),x&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xc());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new Gt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;sa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,er)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=mc[(s-a-1)%mc.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Gt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*yi-1),x=a/_,m=isFinite(a)?1+Math.floor(h*x):yi;m>yi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);const u=[];let A=0;for(let D=0;D<yi;++D){const N=D/x,S=Math.exp(-N*N/2);u.push(S),D===0?A+=S:D<m&&(A+=2*S)}for(let D=0;D<u.length;D++)u[D]=u[D]/A;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:C}=this;d.dTheta.value=_,d.mipInt.value=C-n;const E=this._sizeLods[s],V=3*E*(s>C-qi?s-C+qi:0),L=4*(this._cubeSize-E);sa(e,V,L,3*E,2*E),c.setRenderTarget(e),c.render(f,er)}}function hp(i){const t=[],e=[],n=[];let s=i;const a=i-qi+1+uc.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let c=1/o;r>i-qi?c=uc[r-i+qi-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,_=6,x=3,m=2,u=1,A=new Float32Array(x*_*p),C=new Float32Array(m*_*p),E=new Float32Array(u*_*p);for(let L=0;L<p;L++){const D=L%3*2/3-1,N=L>2?0:-1,S=[D,N,0,D+2/3,N,0,D+2/3,N+1,0,D,N,0,D+2/3,N+1,0,D,N+1,0];A.set(S,x*_*L),C.set(d,m*_*L);const M=[L,L,L,L,L,L];E.set(M,u*_*L)}const V=new ln;V.setAttribute("position",new rn(A,x)),V.setAttribute("uv",new rn(C,m)),V.setAttribute("faceIndex",new rn(E,u)),t.push(V),s>qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _c(i,t,e){const n=new ri(i,t,e);return n.texture.mapping=Sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function fp(i,t,e){const n=new Float32Array(yi),s=new b(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xo(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function xc(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xo(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function vc(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function xo(){return`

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
	`}function dp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Er||c===wr,h=c===Qi||c===ts;if(l||h){let f=t.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new gc(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new gc(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function up(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pp(i,t,e,n){const s={},a=new WeakMap;function r(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);for(const _ in d.morphAttributes){const x=d.morphAttributes[_];for(let m=0,u=x.length;m<u;m++)t.remove(x[m])}d.removeEventListener("dispose",r),delete s[d.id];const p=a.get(d);p&&(t.remove(p),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(f){const d=f.attributes;for(const _ in d)t.update(d[_],i.ARRAY_BUFFER);const p=f.morphAttributes;for(const _ in p){const x=p[_];for(let m=0,u=x.length;m<u;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(f){const d=[],p=f.index,_=f.attributes.position;let x=0;if(p!==null){const A=p.array;x=p.version;for(let C=0,E=A.length;C<E;C+=3){const V=A[C+0],L=A[C+1],D=A[C+2];d.push(V,L,L,D,D,V)}}else if(_!==void 0){const A=_.array;x=_.version;for(let C=0,E=A.length/3-1;C<E;C+=3){const V=C+0,L=C+1,D=C+2;d.push(V,L,L,D,D,V)}}else return;const m=new(Cl(d)?Nl:Ul)(d,1);m.version=x;const u=a.get(f);u&&t.remove(u),a.set(f,m)}function h(f){const d=a.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return a.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function mp(i,t,e){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,p){i.drawElements(n,p,a,d*r),e.update(p,n,1)}function l(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,a,d*r,_),e.update(p,n,_))}function h(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,d,0,_);let m=0;for(let u=0;u<_;u++)m+=p[u];e.update(m,n,1)}function f(d,p,_,x){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)l(d[u]/r,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,a,d,0,x,0,_);let u=0;for(let A=0;A<_;A++)u+=p[A]*x[A];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function gp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _p(i,t,e){const n=new WeakMap,s=new se;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let M=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],A=o.morphAttributes.normal||[],C=o.morphAttributes.color||[];let E=0;_===!0&&(E=1),x===!0&&(E=2),m===!0&&(E=3);let V=o.attributes.position.count*E,L=1;V>t.maxTextureSize&&(L=Math.ceil(V/t.maxTextureSize),V=t.maxTextureSize);const D=new Float32Array(V*L*4*f),N=new Ll(D,V,L,f);N.type=Rn,N.needsUpdate=!0;const S=E*4;for(let P=0;P<f;P++){const X=u[P],R=A[P],I=C[P],H=V*L*4*P;for(let k=0;k<X.count;k++){const Z=k*S;_===!0&&(s.fromBufferAttribute(X,k),D[H+Z+0]=s.x,D[H+Z+1]=s.y,D[H+Z+2]=s.z,D[H+Z+3]=0),x===!0&&(s.fromBufferAttribute(R,k),D[H+Z+4]=s.x,D[H+Z+5]=s.y,D[H+Z+6]=s.z,D[H+Z+7]=0),m===!0&&(s.fromBufferAttribute(I,k),D[H+Z+8]=s.x,D[H+Z+9]=s.y,D[H+Z+10]=s.z,D[H+Z+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:N,size:new Ut(V,L)},n.set(o,d),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const x=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function xp(i,t,e,n){let s=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}class Hl extends ze{constructor(t,e,n,s,a,r,o,c,l,h=Ki){if(h!==Ki&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=wi),n===void 0&&h===ns&&(n=es),super(null,s,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:be,this.minFilter=c!==void 0?c:be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Vl=new ze,Mc=new Hl(1,1),Gl=new Ll,Wl=new sf,Xl=new Ol,yc=[],Sc=[],bc=new Float32Array(16),Ec=new Float32Array(9),wc=new Float32Array(4);function fs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=yc[s];if(a===void 0&&(a=new Float32Array(s),yc[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ea(i,t){let e=Sc[t];e===void 0&&(e=new Int32Array(t),Sc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function yp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function Sp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function bp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;wc.set(n),i.uniformMatrix2fv(this.addr,!1,wc),Ae(e,n)}}function Ep(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Ec.set(n),i.uniformMatrix3fv(this.addr,!1,Ec),Ae(e,n)}}function wp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;bc.set(n),i.uniformMatrix4fv(this.addr,!1,bc),Ae(e,n)}}function Tp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ap(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function Rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function Cp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function Pp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function Dp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Ip(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function Up(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Mc.compareFunction=Rl,a=Mc):a=Vl,e.setTexture2D(t||a,s)}function Np(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wl,s)}function zp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xl,s)}function Fp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gl,s)}function Op(i){switch(i){case 5126:return vp;case 35664:return Mp;case 35665:return yp;case 35666:return Sp;case 35674:return bp;case 35675:return Ep;case 35676:return wp;case 5124:case 35670:return Tp;case 35667:case 35671:return Ap;case 35668:case 35672:return Rp;case 35669:case 35673:return Cp;case 5125:return Pp;case 36294:return Lp;case 36295:return Dp;case 36296:return Ip;case 35678:case 36198:case 36298:case 36306:case 35682:return Up;case 35679:case 36299:case 36307:return Np;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return Fp}}function Bp(i,t){i.uniform1fv(this.addr,t)}function kp(i,t){const e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Hp(i,t){const e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function Vp(i,t){const e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function Gp(i,t){const e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wp(i,t){const e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xp(i,t){const e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yp(i,t){i.uniform1iv(this.addr,t)}function qp(i,t){i.uniform2iv(this.addr,t)}function Zp(i,t){i.uniform3iv(this.addr,t)}function jp(i,t){i.uniform4iv(this.addr,t)}function Kp(i,t){i.uniform1uiv(this.addr,t)}function $p(i,t){i.uniform2uiv(this.addr,t)}function Jp(i,t){i.uniform3uiv(this.addr,t)}function Qp(i,t){i.uniform4uiv(this.addr,t)}function t0(i,t,e){const n=this.cache,s=t.length,a=Ea(e,s);Te(n,a)||(i.uniform1iv(this.addr,a),Ae(n,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Vl,a[r])}function e0(i,t,e){const n=this.cache,s=t.length,a=Ea(e,s);Te(n,a)||(i.uniform1iv(this.addr,a),Ae(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Wl,a[r])}function n0(i,t,e){const n=this.cache,s=t.length,a=Ea(e,s);Te(n,a)||(i.uniform1iv(this.addr,a),Ae(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Xl,a[r])}function i0(i,t,e){const n=this.cache,s=t.length,a=Ea(e,s);Te(n,a)||(i.uniform1iv(this.addr,a),Ae(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Gl,a[r])}function s0(i){switch(i){case 5126:return Bp;case 35664:return kp;case 35665:return Hp;case 35666:return Vp;case 35674:return Gp;case 35675:return Wp;case 35676:return Xp;case 5124:case 35670:return Yp;case 35667:case 35671:return qp;case 35668:case 35672:return Zp;case 35669:case 35673:return jp;case 5125:return Kp;case 36294:return $p;case 36295:return Jp;case 36296:return Qp;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}class a0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Op(e.type)}}class r0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s0(e.type)}}class o0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const rr=/(\w+)(\])?(\[|\.)?/g;function Tc(i,t){i.seq.push(t),i.map[t.id]=t}function c0(i,t,e){const n=i.name,s=n.length;for(rr.lastIndex=0;;){const a=rr.exec(n),r=rr.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Tc(e,l===void 0?new a0(o,i,t):new r0(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new o0(o),Tc(e,f)),e=f}}}class _a{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);c0(a,r,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Ac(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const l0=37297;let h0=0;function f0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Rc=new Ot;function d0(i){Kt._getMatrix(Rc,Kt.workingColorSpace,i);const t=`mat3( ${Rc.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case ba:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+f0(i.getShaderSource(t),r)}else return s}function u0(i,t){const e=d0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function p0(i,t){let e;switch(t){case Ph:e="Linear";break;case Lh:e="Reinhard";break;case Dh:e="Cineon";break;case gl:e="ACESFilmic";break;case Uh:e="AgX";break;case Nh:e="Neutral";break;case Ih:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const aa=new b;function m0(){Kt.getLuminanceCoefficients(aa);const i=aa.x.toFixed(4),t=aa.y.toFixed(4),e=aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function _0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Ts(i){return i!==""}function Pc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const v0=/^[ \t]*#include +<([\w\d./]+)>/gm;function no(i){return i.replace(v0,y0)}const M0=new Map;function y0(i,t){let e=kt[t];if(e===void 0){const n=M0.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return no(e)}const S0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(i){return i.replace(S0,b0)}function b0(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Ic(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function E0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ml?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function w0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function T0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function A0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oo:t="ENVMAP_BLENDING_MULTIPLY";break;case Rh:t="ENVMAP_BLENDING_MIX";break;case Ch:t="ENVMAP_BLENDING_ADD";break}return t}function R0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function C0(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=E0(e),l=w0(e),h=T0(e),f=A0(e),d=R0(e),p=g0(e),_=_0(a),x=s.createProgram();let m,u,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ts).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ts).join(`
`),u.length>0&&(u+=`
`)):(m=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),u=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?kt.tonemapping_pars_fragment:"",e.toneMapping!==ni?p0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,u0("linearToOutputTexel",e.outputColorSpace),m0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),r=no(r),r=Pc(r,e),r=Lc(r,e),o=no(o),o=Pc(o,e),o=Lc(o,e),r=Dc(r),o=Dc(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const C=A+m+r,E=A+u+o,V=Ac(s,s.VERTEX_SHADER,C),L=Ac(s,s.FRAGMENT_SHADER,E);s.attachShader(x,V),s.attachShader(x,L),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(P){if(i.debug.checkShaderErrors){const X=s.getProgramInfoLog(x).trim(),R=s.getShaderInfoLog(V).trim(),I=s.getShaderInfoLog(L).trim();let H=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,V,L);else{const Z=Cc(s,V,"vertex"),w=Cc(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+Z+`
`+w)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(R===""||I==="")&&(k=!1);k&&(P.diagnostics={runnable:H,programLog:X,vertexShader:{log:R,prefix:m},fragmentShader:{log:I,prefix:u}})}s.deleteShader(V),s.deleteShader(L),N=new _a(s,x),S=x0(s,x)}let N;this.getUniforms=function(){return N===void 0&&D(this),N};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,l0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=V,this.fragmentShader=L,this}let P0=0;class L0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new D0(t),e.set(t,n)),n}}class D0{constructor(t){this.id=P0++,this.code=t,this.usedTimes=0}}function I0(i,t,e,n,s,a,r){const o=new go,c=new L0,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,X,R){const I=X.fog,H=R.geometry,k=S.isMeshStandardMaterial?X.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),w=Z&&Z.mapping===Sa?Z.image.height:null,U=_[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const W=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,$=W!==void 0?W.length:0;let st=0;H.morphAttributes.position!==void 0&&(st=1),H.morphAttributes.normal!==void 0&&(st=2),H.morphAttributes.color!==void 0&&(st=3);let Pt,j,J,ct;if(U){const te=En[U];Pt=te.vertexShader,j=te.fragmentShader}else Pt=S.vertexShader,j=S.fragmentShader,c.update(S),J=c.getVertexShaderID(S),ct=c.getFragmentShaderID(S);const lt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),At=R.isInstancedMesh===!0,Vt=R.isBatchedMesh===!0,oe=!!S.map,Xt=!!S.matcap,Wt=!!Z,F=!!S.aoMap,Ge=!!S.lightMap,Yt=!!S.bumpMap,qt=!!S.normalMap,Rt=!!S.displacementMap,he=!!S.emissiveMap,Tt=!!S.metalnessMap,T=!!S.roughnessMap,v=S.anisotropy>0,G=S.clearcoat>0,et=S.dispersion>0,it=S.iridescence>0,tt=S.sheen>0,Et=S.transmission>0,ut=v&&!!S.anisotropyMap,_t=G&&!!S.clearcoatMap,jt=G&&!!S.clearcoatNormalMap,at=G&&!!S.clearcoatRoughnessMap,xt=it&&!!S.iridescenceMap,Ct=it&&!!S.iridescenceThicknessMap,Lt=tt&&!!S.sheenColorMap,vt=tt&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,Bt=!!S.specularColorMap,ce=!!S.specularIntensityMap,z=Et&&!!S.transmissionMap,dt=Et&&!!S.thicknessMap,K=!!S.gradientMap,nt=!!S.alphaMap,gt=S.alphaTest>0,pt=!!S.alphaHash,zt=!!S.extensions;let ge=ni;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ge=i.toneMapping);const De={shaderID:U,shaderType:S.type,shaderName:S.name,vertexShader:Pt,fragmentShader:j,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:ct,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Vt,batchingColor:Vt&&R._colorsTexture!==null,instancing:At,instancingColor:At&&R.instanceColor!==null,instancingMorph:At&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:os,alphaToCoverage:!!S.alphaToCoverage,map:oe,matcap:Xt,envMap:Wt,envMapMode:Wt&&Z.mapping,envMapCubeUVHeight:w,aoMap:F,lightMap:Ge,bumpMap:Yt,normalMap:qt,displacementMap:d&&Rt,emissiveMap:he,normalMapObjectSpace:qt&&S.normalMapType===Bh,normalMapTangentSpace:qt&&S.normalMapType===Al,metalnessMap:Tt,roughnessMap:T,anisotropy:v,anisotropyMap:ut,clearcoat:G,clearcoatMap:_t,clearcoatNormalMap:jt,clearcoatRoughnessMap:at,dispersion:et,iridescence:it,iridescenceMap:xt,iridescenceThicknessMap:Ct,sheen:tt,sheenColorMap:Lt,sheenRoughnessMap:vt,specularMap:Zt,specularColorMap:Bt,specularIntensityMap:ce,transmission:Et,transmissionMap:z,thicknessMap:dt,gradientMap:K,opaque:S.transparent===!1&&S.blending===ji&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:gt,alphaHash:pt,combine:S.combine,mapUv:oe&&x(S.map.channel),aoMapUv:F&&x(S.aoMap.channel),lightMapUv:Ge&&x(S.lightMap.channel),bumpMapUv:Yt&&x(S.bumpMap.channel),normalMapUv:qt&&x(S.normalMap.channel),displacementMapUv:Rt&&x(S.displacementMap.channel),emissiveMapUv:he&&x(S.emissiveMap.channel),metalnessMapUv:Tt&&x(S.metalnessMap.channel),roughnessMapUv:T&&x(S.roughnessMap.channel),anisotropyMapUv:ut&&x(S.anisotropyMap.channel),clearcoatMapUv:_t&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(S.sheenRoughnessMap.channel),specularMapUv:Zt&&x(S.specularMap.channel),specularColorMapUv:Bt&&x(S.specularColorMap.channel),specularIntensityMapUv:ce&&x(S.specularIntensityMap.channel),transmissionMapUv:z&&x(S.transmissionMap.channel),thicknessMapUv:dt&&x(S.thicknessMap.channel),alphaMapUv:nt&&x(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(qt||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!H.attributes.uv&&(oe||nt),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:bt,skinning:R.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:st,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:oe&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===ne,decodeVideoTextureEmissive:he&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pe,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:zt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&S.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function u(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(A(M,S),C(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function A(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function C(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function E(S){const M=_[S.type];let P;if(M){const X=En[M];P=gf.clone(X.uniforms)}else P=S.uniforms;return P}function V(S,M){let P;for(let X=0,R=h.length;X<R;X++){const I=h[X];if(I.cacheKey===M){P=I,++P.usedTimes;break}}return P===void 0&&(P=new C0(i,M,S,a),h.push(P)),P}function L(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function D(S){c.remove(S)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:E,acquireProgram:V,releaseProgram:L,releaseShaderCache:D,programs:h,dispose:N}}function U0(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function N0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nc(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(f,d,p,_,x,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:_,renderOrder:f.renderOrder,z:x,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=_,u.renderOrder=f.renderOrder,u.z=x,u.group=m),t++,u}function o(f,d,p,_,x,m){const u=r(f,d,p,_,x,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function c(f,d,p,_,x,m){const u=r(f,d,p,_,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,d){e.length>1&&e.sort(f||N0),n.length>1&&n.sort(d||Uc),s.length>1&&s.sort(d||Uc)}function h(){for(let f=t,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:h,sort:l}}function z0(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new Nc,i.set(n,[r])):s>=a.length?(r=new Nc,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function F0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new b,color:new Ht};break;case"SpotLight":e={position:new b,direction:new b,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new b,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new b,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new b,halfWidth:new b,halfHeight:new b};break}return i[t.id]=e,e}}}function O0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let B0=0;function k0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function H0(i){const t=new F0,e=O0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new b);const s=new b,a=new ee,r=new ee;function o(l){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,_=0,x=0,m=0,u=0,A=0,C=0,E=0,V=0,L=0,D=0;l.sort(k0);for(let S=0,M=l.length;S<M;S++){const P=l[S],X=P.color,R=P.intensity,I=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=X.r*R,f+=X.g*R,d+=X.b*R;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],R);D++}else if(P.isDirectionalLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,w=e.get(P);w.shadowIntensity=Z.intensity,w.shadowBias=Z.bias,w.shadowNormalBias=Z.normalBias,w.shadowRadius=Z.radius,w.shadowMapSize=Z.mapSize,n.directionalShadow[p]=w,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=P.shadow.matrix,A++}n.directional[p]=k,p++}else if(P.isSpotLight){const k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(X).multiplyScalar(R),k.distance=I,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[x]=k;const Z=P.shadow;if(P.map&&(n.spotLightMap[V]=P.map,V++,Z.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[x]=Z.matrix,P.castShadow){const w=e.get(P);w.shadowIntensity=Z.intensity,w.shadowBias=Z.bias,w.shadowNormalBias=Z.normalBias,w.shadowRadius=Z.radius,w.shadowMapSize=Z.mapSize,n.spotShadow[x]=w,n.spotShadowMap[x]=H,E++}x++}else if(P.isRectAreaLight){const k=t.get(P);k.color.copy(X).multiplyScalar(R),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=k,m++}else if(P.isPointLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const Z=P.shadow,w=e.get(P);w.shadowIntensity=Z.intensity,w.shadowBias=Z.bias,w.shadowNormalBias=Z.normalBias,w.shadowRadius=Z.radius,w.shadowMapSize=Z.mapSize,w.shadowCameraNear=Z.camera.near,w.shadowCameraFar=Z.camera.far,n.pointShadow[_]=w,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=P.shadow.matrix,C++}n.point[_]=k,_++}else if(P.isHemisphereLight){const k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(R),k.groundColor.copy(P.groundColor).multiplyScalar(R),n.hemi[u]=k,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const N=n.hash;(N.directionalLength!==p||N.pointLength!==_||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==u||N.numDirectionalShadows!==A||N.numPointShadows!==C||N.numSpotShadows!==E||N.numSpotMaps!==V||N.numLightProbes!==D)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=E+V-L,n.spotLightMap.length=V,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=D,N.directionalLength=p,N.pointLength=_,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=u,N.numDirectionalShadows=A,N.numPointShadows=C,N.numSpotShadows=E,N.numSpotMaps=V,N.numLightProbes=D,n.version=B0++)}function c(l,h){let f=0,d=0,p=0,_=0,x=0;const m=h.matrixWorldInverse;for(let u=0,A=l.length;u<A;u++){const C=l[u];if(C.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(C.isSpotLight){const E=n.spot[p];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(C.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(m),r.identity(),a.copy(C.matrixWorld),a.premultiply(m),r.extractRotation(a),E.halfWidth.set(C.width*.5,0,0),E.halfHeight.set(0,C.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),_++}else if(C.isPointLight){const E=n.point[d];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(m),d++}else if(C.isHemisphereLight){const E=n.hemi[x];E.direction.setFromMatrixPosition(C.matrixWorld),E.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function zc(i){const t=new H0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function V0(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new zc(i),t.set(s,[o])):a>=r.length?(o=new zc(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class G0 extends hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class W0 extends hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y0=`uniform sampler2D shadow_pass;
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
}`;function q0(i,t,e){let n=new _o;const s=new Ut,a=new Ut,r=new se,o=new G0({depthPacking:Oh}),c=new W0,l={},h=e.maxTextureSize,f={[ai]:qe,[qe]:ai,[pe]:pe},d=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:X0,fragmentShader:Y0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new ln;_.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Gt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pl;let u=this.type;this.render=function(L,D,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ei),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const R=u!==On&&this.type===On,I=u===On&&this.type!==On;for(let H=0,k=L.length;H<k;H++){const Z=L[H],w=Z.shadow;if(w===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(w.autoUpdate===!1&&w.needsUpdate===!1)continue;s.copy(w.mapSize);const U=w.getFrameExtents();if(s.multiply(U),a.copy(w.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/U.x),s.x=a.x*U.x,w.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/U.y),s.y=a.y*U.y,w.mapSize.y=a.y)),w.map===null||R===!0||I===!0){const $=this.type!==On?{minFilter:be,magFilter:be}:{};w.map!==null&&w.map.dispose(),w.map=new ri(s.x,s.y,$),w.map.texture.name=Z.name+".shadowMap",w.camera.updateProjectionMatrix()}i.setRenderTarget(w.map),i.clear();const W=w.getViewportCount();for(let $=0;$<W;$++){const st=w.getViewport($);r.set(a.x*st.x,a.y*st.y,a.x*st.z,a.y*st.w),X.viewport(r),w.updateMatrices(Z,$),n=w.getFrustum(),E(D,N,w.camera,Z,this.type)}w.isPointLightShadow!==!0&&this.type===On&&A(w,N),w.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,P)};function A(L,D){const N=t.update(x);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ri(s.x,s.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(D,null,N,d,x,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(D,null,N,p,x,null)}function C(L,D,N,S){let M=null;const P=N.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(P!==void 0)M=P;else if(M=N.isPointLight===!0?c:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const X=M.uuid,R=D.uuid;let I=l[X];I===void 0&&(I={},l[X]=I);let H=I[R];H===void 0&&(H=M.clone(),I[R]=H,D.addEventListener("dispose",V)),M=H}if(M.visible=D.visible,M.wireframe=D.wireframe,S===On?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:f[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const X=i.properties.get(M);X.light=N}return M}function E(L,D,N,S,M){if(L.visible===!1)return;if(L.layers.test(D.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===On)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,L.matrixWorld);const R=t.update(L),I=L.material;if(Array.isArray(I)){const H=R.groups;for(let k=0,Z=H.length;k<Z;k++){const w=H[k],U=I[w.materialIndex];if(U&&U.visible){const W=C(L,U,S,M);L.onBeforeShadow(i,L,D,N,R,W,w),i.renderBufferDirect(N,null,R,W,L,w),L.onAfterShadow(i,L,D,N,R,W,w)}}}else if(I.visible){const H=C(L,I,S,M);L.onBeforeShadow(i,L,D,N,R,H,null),i.renderBufferDirect(N,null,R,H,L,null),L.onAfterShadow(i,L,D,N,R,H,null)}}const X=L.children;for(let R=0,I=X.length;R<I;R++)E(X[R],D,N,S,M)}function V(L){L.target.removeEventListener("dispose",V);for(const N in l){const S=l[N],M=L.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Z0={[_r]:xr,[vr]:Sr,[Mr]:br,[Ji]:yr,[xr]:_r,[Sr]:vr,[br]:Mr,[yr]:Ji};function j0(i,t){function e(){let z=!1;const dt=new se;let K=null;const nt=new se(0,0,0,0);return{setMask:function(gt){K!==gt&&!z&&(i.colorMask(gt,gt,gt,gt),K=gt)},setLocked:function(gt){z=gt},setClear:function(gt,pt,zt,ge,De){De===!0&&(gt*=ge,pt*=ge,zt*=ge),dt.set(gt,pt,zt,ge),nt.equals(dt)===!1&&(i.clearColor(gt,pt,zt,ge),nt.copy(dt))},reset:function(){z=!1,K=null,nt.set(-1,0,0,0)}}}function n(){let z=!1,dt=!1,K=null,nt=null,gt=null;return{setReversed:function(pt){if(dt!==pt){const zt=t.get("EXT_clip_control");dt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const ge=gt;gt=null,this.setClear(ge)}dt=pt},getReversed:function(){return dt},setTest:function(pt){pt?lt(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(pt){K!==pt&&!z&&(i.depthMask(pt),K=pt)},setFunc:function(pt){if(dt&&(pt=Z0[pt]),nt!==pt){switch(pt){case _r:i.depthFunc(i.NEVER);break;case xr:i.depthFunc(i.ALWAYS);break;case vr:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Mr:i.depthFunc(i.EQUAL);break;case yr:i.depthFunc(i.GEQUAL);break;case Sr:i.depthFunc(i.GREATER);break;case br:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=pt}},setLocked:function(pt){z=pt},setClear:function(pt){gt!==pt&&(dt&&(pt=1-pt),i.clearDepth(pt),gt=pt)},reset:function(){z=!1,K=null,nt=null,gt=null,dt=!1}}}function s(){let z=!1,dt=null,K=null,nt=null,gt=null,pt=null,zt=null,ge=null,De=null;return{setTest:function(te){z||(te?lt(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(te){dt!==te&&!z&&(i.stencilMask(te),dt=te)},setFunc:function(te,fn,Pn){(K!==te||nt!==fn||gt!==Pn)&&(i.stencilFunc(te,fn,Pn),K=te,nt=fn,gt=Pn)},setOp:function(te,fn,Pn){(pt!==te||zt!==fn||ge!==Pn)&&(i.stencilOp(te,fn,Pn),pt=te,zt=fn,ge=Pn)},setLocked:function(te){z=te},setClear:function(te){De!==te&&(i.clearStencil(te),De=te)},reset:function(){z=!1,dt=null,K=null,nt=null,gt=null,pt=null,zt=null,ge=null,De=null}}}const a=new e,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,p=[],_=null,x=!1,m=null,u=null,A=null,C=null,E=null,V=null,L=null,D=new Ht(0,0,0),N=0,S=!1,M=null,P=null,X=null,R=null,I=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Z=0;const w=i.getParameter(i.VERSION);w.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(w)[1]),k=Z>=1):w.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),k=Z>=2);let U=null,W={};const $=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),Pt=new se().fromArray($),j=new se().fromArray(st);function J(z,dt,K,nt){const gt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(z,pt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<K;zt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(dt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return pt}const ct={};ct[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),r.setFunc(Ji),Yt(!1),qt(Vo),lt(i.CULL_FACE),F(ei);function lt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function bt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function At(z,dt){return f[z]!==dt?(i.bindFramebuffer(z,dt),f[z]=dt,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=dt),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Vt(z,dt){let K=p,nt=!1;if(z){K=d.get(dt),K===void 0&&(K=[],d.set(dt,K));const gt=z.textures;if(K.length!==gt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,zt=gt.length;pt<zt;pt++)K[pt]=i.COLOR_ATTACHMENT0+pt;K.length=gt.length,nt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,nt=!0);nt&&i.drawBuffers(K)}function oe(z){return _!==z?(i.useProgram(z),_=z,!0):!1}const Xt={[Mi]:i.FUNC_ADD,[fh]:i.FUNC_SUBTRACT,[dh]:i.FUNC_REVERSE_SUBTRACT};Xt[uh]=i.MIN,Xt[ph]=i.MAX;const Wt={[mh]:i.ZERO,[gh]:i.ONE,[_h]:i.SRC_COLOR,[mr]:i.SRC_ALPHA,[bh]:i.SRC_ALPHA_SATURATE,[yh]:i.DST_COLOR,[vh]:i.DST_ALPHA,[xh]:i.ONE_MINUS_SRC_COLOR,[gr]:i.ONE_MINUS_SRC_ALPHA,[Sh]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[Eh]:i.CONSTANT_COLOR,[wh]:i.ONE_MINUS_CONSTANT_COLOR,[Th]:i.CONSTANT_ALPHA,[Ah]:i.ONE_MINUS_CONSTANT_ALPHA};function F(z,dt,K,nt,gt,pt,zt,ge,De,te){if(z===ei){x===!0&&(bt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),z!==hh){if(z!==m||te!==S){if((u!==Mi||E!==Mi)&&(i.blendEquation(i.FUNC_ADD),u=Mi,E=Mi),te)switch(z){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pr:i.blendFunc(i.ONE,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}A=null,C=null,V=null,L=null,D.set(0,0,0),N=0,m=z,S=te}return}gt=gt||dt,pt=pt||K,zt=zt||nt,(dt!==u||gt!==E)&&(i.blendEquationSeparate(Xt[dt],Xt[gt]),u=dt,E=gt),(K!==A||nt!==C||pt!==V||zt!==L)&&(i.blendFuncSeparate(Wt[K],Wt[nt],Wt[pt],Wt[zt]),A=K,C=nt,V=pt,L=zt),(ge.equals(D)===!1||De!==N)&&(i.blendColor(ge.r,ge.g,ge.b,De),D.copy(ge),N=De),m=z,S=!1}function Ge(z,dt){z.side===pe?bt(i.CULL_FACE):lt(i.CULL_FACE);let K=z.side===qe;dt&&(K=!K),Yt(K),z.blending===ji&&z.transparent===!1?F(ei):F(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),a.setMask(z.colorWrite);const nt=z.stencilWrite;o.setTest(nt),nt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),he(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function qt(z){z!==ch?(lt(i.CULL_FACE),z!==P&&(z===Vo?i.cullFace(i.BACK):z===lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),P=z}function Rt(z){z!==X&&(k&&i.lineWidth(z),X=z)}function he(z,dt,K){z?(lt(i.POLYGON_OFFSET_FILL),(R!==dt||I!==K)&&(i.polygonOffset(dt,K),R=dt,I=K)):bt(i.POLYGON_OFFSET_FILL)}function Tt(z){z?lt(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function T(z){z===void 0&&(z=i.TEXTURE0+H-1),U!==z&&(i.activeTexture(z),U=z)}function v(z,dt,K){K===void 0&&(U===null?K=i.TEXTURE0+H-1:K=U);let nt=W[K];nt===void 0&&(nt={type:void 0,texture:void 0},W[K]=nt),(nt.type!==z||nt.texture!==dt)&&(U!==K&&(i.activeTexture(K),U=K),i.bindTexture(z,dt||ct[z]),nt.type=z,nt.texture=dt)}function G(){const z=W[U];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(z){Pt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Pt.copy(z))}function vt(z){j.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function Zt(z,dt){let K=l.get(dt);K===void 0&&(K=new WeakMap,l.set(dt,K));let nt=K.get(z);nt===void 0&&(nt=i.getUniformBlockIndex(dt,z.name),K.set(z,nt))}function Bt(z,dt){const nt=l.get(dt).get(z);c.get(dt)!==nt&&(i.uniformBlockBinding(dt,nt,z.__bindingPointIndex),c.set(dt,nt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},U=null,W={},f={},d=new WeakMap,p=[],_=null,x=!1,m=null,u=null,A=null,C=null,E=null,V=null,L=null,D=new Ht(0,0,0),N=0,S=!1,M=null,P=null,X=null,R=null,I=null,Pt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:lt,disable:bt,bindFramebuffer:At,drawBuffers:Vt,useProgram:oe,setBlending:F,setMaterial:Ge,setFlipSided:Yt,setCullFace:qt,setLineWidth:Rt,setPolygonOffset:he,setScissorTest:Tt,activeTexture:T,bindTexture:v,unbindTexture:G,compressedTexImage2D:et,compressedTexImage3D:it,texImage2D:xt,texImage3D:Ct,updateUBOMapping:Zt,uniformBlockBinding:Bt,texStorage2D:jt,texStorage3D:at,texSubImage2D:tt,texSubImage3D:Et,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:Lt,viewport:vt,reset:ce}}function Fc(i,t,e,n){const s=K0(n);switch(e){case yl:return i*t;case bl:return i*t;case El:return i*t*2;case fo:return i*t/s.components*s.byteLength;case uo:return i*t/s.components*s.byteLength;case wl:return i*t*2/s.components*s.byteLength;case po:return i*t*2/s.components*s.byteLength;case Sl:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case mo:return i*t*4/s.components*s.byteLength;case da:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cr:case Lr:return Math.max(i,16)*Math.max(t,8)/4;case Rr:case Pr:return Math.max(i,8)*Math.max(t,8)/2;case Dr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Or:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Br:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ga:case jr:case Kr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tl:case $r:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jr:case Qr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(i){switch(i){case Gn:case xl:return{byteLength:1,components:1};case Ls:case vl:case Us:return{byteLength:2,components:1};case lo:case ho:return{byteLength:2,components:4};case wi:case co:case Rn:return{byteLength:4,components:1};case Ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function $0(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,h=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,v){return p?new OffscreenCanvas(T,v):va("canvas")}function x(T,v,G){let et=1;const it=Tt(T);if((it.width>G||it.height>G)&&(et=G/Math.max(it.width,it.height)),et<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const tt=Math.floor(et*it.width),Et=Math.floor(et*it.height);f===void 0&&(f=_(tt,Et));const ut=v?_(tt,Et):f;return ut.width=tt,ut.height=Et,ut.getContext("2d").drawImage(T,0,0,tt,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+tt+"x"+Et+")."),ut}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),T;return T}function m(T){return T.generateMipmaps}function u(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(T,v,G,et,it=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let tt=v;if(v===i.RED&&(G===i.FLOAT&&(tt=i.R32F),G===i.HALF_FLOAT&&(tt=i.R16F),G===i.UNSIGNED_BYTE&&(tt=i.R8)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.R8UI),G===i.UNSIGNED_SHORT&&(tt=i.R16UI),G===i.UNSIGNED_INT&&(tt=i.R32UI),G===i.BYTE&&(tt=i.R8I),G===i.SHORT&&(tt=i.R16I),G===i.INT&&(tt=i.R32I)),v===i.RG&&(G===i.FLOAT&&(tt=i.RG32F),G===i.HALF_FLOAT&&(tt=i.RG16F),G===i.UNSIGNED_BYTE&&(tt=i.RG8)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RG8UI),G===i.UNSIGNED_SHORT&&(tt=i.RG16UI),G===i.UNSIGNED_INT&&(tt=i.RG32UI),G===i.BYTE&&(tt=i.RG8I),G===i.SHORT&&(tt=i.RG16I),G===i.INT&&(tt=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),G===i.UNSIGNED_INT&&(tt=i.RGB32UI),G===i.BYTE&&(tt=i.RGB8I),G===i.SHORT&&(tt=i.RGB16I),G===i.INT&&(tt=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),G===i.UNSIGNED_INT&&(tt=i.RGBA32UI),G===i.BYTE&&(tt=i.RGBA8I),G===i.SHORT&&(tt=i.RGBA16I),G===i.INT&&(tt=i.RGBA32I)),v===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),v===i.RGBA){const Et=it?ba:Kt.getTransfer(et);G===i.FLOAT&&(tt=i.RGBA32F),G===i.HALF_FLOAT&&(tt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(tt=Et===ne?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function E(T,v){let G;return T?v===null||v===wi||v===es?G=i.DEPTH24_STENCIL8:v===Rn?G=i.DEPTH32F_STENCIL8:v===Ls&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===wi||v===es?G=i.DEPTH_COMPONENT24:v===Rn?G=i.DEPTH_COMPONENT32F:v===Ls&&(G=i.DEPTH_COMPONENT16),G}function V(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==be&&T.minFilter!==An?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function L(T){const v=T.target;v.removeEventListener("dispose",L),N(v),v.isVideoTexture&&h.delete(v)}function D(T){const v=T.target;v.removeEventListener("dispose",D),M(v)}function N(T){const v=n.get(T);if(v.__webglInit===void 0)return;const G=T.source,et=d.get(G);if(et){const it=et[v.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(T),Object.keys(et).length===0&&d.delete(G)}n.remove(T)}function S(T){const v=n.get(T);i.deleteTexture(v.__webglTexture);const G=T.source,et=d.get(G);delete et[v.__cacheKey],r.memory.textures--}function M(T){const v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(v.__webglFramebuffer[et]))for(let it=0;it<v.__webglFramebuffer[et].length;it++)i.deleteFramebuffer(v.__webglFramebuffer[et][it]);else i.deleteFramebuffer(v.__webglFramebuffer[et]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[et])}else{if(Array.isArray(v.__webglFramebuffer))for(let et=0;et<v.__webglFramebuffer.length;et++)i.deleteFramebuffer(v.__webglFramebuffer[et]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let et=0;et<v.__webglColorRenderbuffer.length;et++)v.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[et]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const G=T.textures;for(let et=0,it=G.length;et<it;et++){const tt=n.get(G[et]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),r.memory.textures--),n.remove(G[et])}n.remove(T)}let P=0;function X(){P=0}function R(){const T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function I(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function H(T,v){const G=n.get(T);if(T.isVideoTexture&&Rt(T),T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){const et=T.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,T,v);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function k(T,v){const G=n.get(T);if(T.version>0&&G.__version!==T.version){j(G,T,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function Z(T,v){const G=n.get(T);if(T.version>0&&G.__version!==T.version){j(G,T,v);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function w(T,v){const G=n.get(T);if(T.version>0&&G.__version!==T.version){J(G,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}const U={[Tr]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},W={[be]:i.NEAREST,[zh]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},$={[kh]:i.NEVER,[Yh]:i.ALWAYS,[Hh]:i.LESS,[Rl]:i.LEQUAL,[Vh]:i.EQUAL,[Xh]:i.GEQUAL,[Gh]:i.GREATER,[Wh]:i.NOTEQUAL};function st(T,v){if(v.type===Rn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===An||v.magFilter===Da||v.magFilter===Bs||v.magFilter===bi||v.minFilter===An||v.minFilter===Da||v.minFilter===Bs||v.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,U[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,U[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,U[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,W[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,W[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,$[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===be||v.minFilter!==Bs&&v.minFilter!==bi||v.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Pt(T,v){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",L));const et=v.source;let it=d.get(et);it===void 0&&(it={},d.set(et,it));const tt=I(v);if(tt!==T.__cacheKey){it[tt]===void 0&&(it[tt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,G=!0),it[tt].usedTimes++;const Et=it[T.__cacheKey];Et!==void 0&&(it[T.__cacheKey].usedTimes--,Et.usedTimes===0&&S(v)),T.__cacheKey=tt,T.__webglTexture=it[tt].texture}return G}function j(T,v,G){let et=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=i.TEXTURE_3D);const it=Pt(T,v),tt=v.source;e.bindTexture(et,T.__webglTexture,i.TEXTURE0+G);const Et=n.get(tt);if(tt.version!==Et.__version||it===!0){e.activeTexture(i.TEXTURE0+G);const ut=Kt.getPrimaries(Kt.workingColorSpace),_t=v.colorSpace===ti?null:Kt.getPrimaries(v.colorSpace),jt=v.colorSpace===ti||ut===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let at=x(v.image,!1,s.maxTextureSize);at=he(v,at);const xt=a.convert(v.format,v.colorSpace),Ct=a.convert(v.type);let Lt=C(v.internalFormat,xt,Ct,v.colorSpace,v.isVideoTexture);st(et,v);let vt;const Zt=v.mipmaps,Bt=v.isVideoTexture!==!0,ce=Et.__version===void 0||it===!0,z=tt.dataReady,dt=V(v,at);if(v.isDepthTexture)Lt=E(v.format===ns,v.type),ce&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Lt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Lt,at.width,at.height,0,xt,Ct,null));else if(v.isDataTexture)if(Zt.length>0){Bt&&ce&&e.texStorage2D(i.TEXTURE_2D,dt,Lt,Zt[0].width,Zt[0].height);for(let K=0,nt=Zt.length;K<nt;K++)vt=Zt[K],Bt?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,vt.width,vt.height,xt,Ct,vt.data):e.texImage2D(i.TEXTURE_2D,K,Lt,vt.width,vt.height,0,xt,Ct,vt.data);v.generateMipmaps=!1}else Bt?(ce&&e.texStorage2D(i.TEXTURE_2D,dt,Lt,at.width,at.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,xt,Ct,at.data)):e.texImage2D(i.TEXTURE_2D,0,Lt,at.width,at.height,0,xt,Ct,at.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Bt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Lt,Zt[0].width,Zt[0].height,at.depth);for(let K=0,nt=Zt.length;K<nt;K++)if(vt=Zt[K],v.format!==Mn)if(xt!==null)if(Bt){if(z)if(v.layerUpdates.size>0){const gt=Fc(vt.width,vt.height,v.format,v.type);for(const pt of v.layerUpdates){const zt=vt.data.subarray(pt*gt/vt.data.BYTES_PER_ELEMENT,(pt+1)*gt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,pt,vt.width,vt.height,1,xt,zt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,vt.width,vt.height,at.depth,xt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Lt,vt.width,vt.height,at.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,vt.width,vt.height,at.depth,xt,Ct,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Lt,vt.width,vt.height,at.depth,0,xt,Ct,vt.data)}else{Bt&&ce&&e.texStorage2D(i.TEXTURE_2D,dt,Lt,Zt[0].width,Zt[0].height);for(let K=0,nt=Zt.length;K<nt;K++)vt=Zt[K],v.format!==Mn?xt!==null?Bt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,vt.width,vt.height,xt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Lt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,vt.width,vt.height,xt,Ct,vt.data):e.texImage2D(i.TEXTURE_2D,K,Lt,vt.width,vt.height,0,xt,Ct,vt.data)}else if(v.isDataArrayTexture)if(Bt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Lt,at.width,at.height,at.depth),z)if(v.layerUpdates.size>0){const K=Fc(at.width,at.height,v.format,v.type);for(const nt of v.layerUpdates){const gt=at.data.subarray(nt*K/at.data.BYTES_PER_ELEMENT,(nt+1)*K/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,at.width,at.height,1,xt,Ct,gt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,xt,Ct,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,at.width,at.height,at.depth,0,xt,Ct,at.data);else if(v.isData3DTexture)Bt?(ce&&e.texStorage3D(i.TEXTURE_3D,dt,Lt,at.width,at.height,at.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,xt,Ct,at.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,at.width,at.height,at.depth,0,xt,Ct,at.data);else if(v.isFramebufferTexture){if(ce)if(Bt)e.texStorage2D(i.TEXTURE_2D,dt,Lt,at.width,at.height);else{let K=at.width,nt=at.height;for(let gt=0;gt<dt;gt++)e.texImage2D(i.TEXTURE_2D,gt,Lt,K,nt,0,xt,Ct,null),K>>=1,nt>>=1}}else if(Zt.length>0){if(Bt&&ce){const K=Tt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Lt,K.width,K.height)}for(let K=0,nt=Zt.length;K<nt;K++)vt=Zt[K],Bt?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,xt,Ct,vt):e.texImage2D(i.TEXTURE_2D,K,Lt,xt,Ct,vt);v.generateMipmaps=!1}else if(Bt){if(ce){const K=Tt(at);e.texStorage2D(i.TEXTURE_2D,dt,Lt,K.width,K.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Ct,at)}else e.texImage2D(i.TEXTURE_2D,0,Lt,xt,Ct,at);m(v)&&u(et),Et.__version=tt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function J(T,v,G){if(v.image.length!==6)return;const et=Pt(T,v),it=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+G);const tt=n.get(it);if(it.version!==tt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);const Et=Kt.getPrimaries(Kt.workingColorSpace),ut=v.colorSpace===ti?null:Kt.getPrimaries(v.colorSpace),_t=v.colorSpace===ti||Et===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const jt=v.isCompressedTexture||v.image[0].isCompressedTexture,at=v.image[0]&&v.image[0].isDataTexture,xt=[];for(let nt=0;nt<6;nt++)!jt&&!at?xt[nt]=x(v.image[nt],!0,s.maxCubemapSize):xt[nt]=at?v.image[nt].image:v.image[nt],xt[nt]=he(v,xt[nt]);const Ct=xt[0],Lt=a.convert(v.format,v.colorSpace),vt=a.convert(v.type),Zt=C(v.internalFormat,Lt,vt,v.colorSpace),Bt=v.isVideoTexture!==!0,ce=tt.__version===void 0||et===!0,z=it.dataReady;let dt=V(v,Ct);st(i.TEXTURE_CUBE_MAP,v);let K;if(jt){Bt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Zt,Ct.width,Ct.height);for(let nt=0;nt<6;nt++){K=xt[nt].mipmaps;for(let gt=0;gt<K.length;gt++){const pt=K[gt];v.format!==Mn?Lt!==null?Bt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,0,0,pt.width,pt.height,Lt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,Zt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,0,0,pt.width,pt.height,Lt,vt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,Zt,pt.width,pt.height,0,Lt,vt,pt.data)}}}else{if(K=v.mipmaps,Bt&&ce){K.length>0&&dt++;const nt=Tt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Zt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(at){Bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,xt[nt].width,xt[nt].height,Lt,vt,xt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,xt[nt].width,xt[nt].height,0,Lt,vt,xt[nt].data);for(let gt=0;gt<K.length;gt++){const zt=K[gt].image[nt].image;Bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,0,0,zt.width,zt.height,Lt,vt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,Zt,zt.width,zt.height,0,Lt,vt,zt.data)}}else{Bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Lt,vt,xt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,Lt,vt,xt[nt]);for(let gt=0;gt<K.length;gt++){const pt=K[gt];Bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,0,0,Lt,vt,pt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,Zt,Lt,vt,pt.image[nt])}}}m(v)&&u(i.TEXTURE_CUBE_MAP),tt.__version=it.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ct(T,v,G,et,it,tt){const Et=a.convert(G.format,G.colorSpace),ut=a.convert(G.type),_t=C(G.internalFormat,Et,ut,G.colorSpace),jt=n.get(v),at=n.get(G);if(at.__renderTarget=v,!jt.__hasExternalTextures){const xt=Math.max(1,v.width>>tt),Ct=Math.max(1,v.height>>tt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,tt,_t,xt,Ct,v.depth,0,Et,ut,null):e.texImage2D(it,tt,_t,xt,Ct,0,Et,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),qt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,it,at.__webglTexture,0,Yt(v)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,it,at.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(T,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){const et=v.depthTexture,it=et&&et.isDepthTexture?et.type:null,tt=E(v.stencilBuffer,it),Et=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Yt(v);qt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,tt,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,tt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,tt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,T)}else{const et=v.textures;for(let it=0;it<et.length;it++){const tt=et[it],Et=a.convert(tt.format,tt.colorSpace),ut=a.convert(tt.type),_t=C(tt.internalFormat,Et,ut,tt.colorSpace),jt=Yt(v);G&&qt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,_t,v.width,v.height):qt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,_t,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,_t,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(v.depthTexture);et.__renderTarget=v,(!et.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);const it=et.__webglTexture,tt=Yt(v);if(v.depthTexture.format===Ki)qt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(v.depthTexture.format===ns)qt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function At(T){const v=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const et=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){const it=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",it)};et.addEventListener("dispose",it),v.__depthDisposeCallback=it}v.__boundDepthTexture=et}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");bt(v.__webglFramebuffer,T)}else if(G){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=i.createRenderbuffer(),lt(v.__webglDepthbuffer[et],T,!1);else{const it=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=v.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),lt(v.__webglDepthbuffer,T,!1);else{const et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(T,v,G){const et=n.get(T);v!==void 0&&ct(et.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&At(T)}function oe(T){const v=T.texture,G=n.get(T),et=n.get(v);T.addEventListener("dispose",D);const it=T.textures,tt=T.isWebGLCubeRenderTarget===!0,Et=it.length>1;if(Et||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=v.version,r.memory.textures++),tt){G.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[ut]=[];for(let _t=0;_t<v.mipmaps.length;_t++)G.__webglFramebuffer[ut][_t]=i.createFramebuffer()}else G.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let ut=0;ut<v.mipmaps.length;ut++)G.__webglFramebuffer[ut]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ut=0,_t=it.length;ut<_t;ut++){const jt=n.get(it[ut]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),r.memory.textures++)}if(T.samples>0&&qt(T)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){const _t=it[ut];G.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ut]);const jt=a.convert(_t.format,_t.colorSpace),at=a.convert(_t.type),xt=C(_t.internalFormat,jt,at,_t.colorSpace,T.isXRRenderTarget===!0),Ct=Yt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,xt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,G.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),st(i.TEXTURE_CUBE_MAP,v);for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0)for(let _t=0;_t<v.mipmaps.length;_t++)ct(G.__webglFramebuffer[ut][_t],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else ct(G.__webglFramebuffer[ut],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(v)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ut=0,_t=it.length;ut<_t;ut++){const jt=it[ut],at=n.get(jt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),st(i.TEXTURE_2D,jt),ct(G.__webglFramebuffer,T,jt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(jt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ut=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,et.__webglTexture),st(ut,v),v.mipmaps&&v.mipmaps.length>0)for(let _t=0;_t<v.mipmaps.length;_t++)ct(G.__webglFramebuffer[_t],T,v,i.COLOR_ATTACHMENT0,ut,_t);else ct(G.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,ut,0);m(v)&&u(ut),e.unbindTexture()}T.depthBuffer&&At(T)}function Xt(T){const v=T.textures;for(let G=0,et=v.length;G<et;G++){const it=v[G];if(m(it)){const tt=A(T),Et=n.get(it).__webglTexture;e.bindTexture(tt,Et),u(tt),e.unbindTexture()}}}const Wt=[],F=[];function Ge(T){if(T.samples>0){if(qt(T)===!1){const v=T.textures,G=T.width,et=T.height;let it=i.COLOR_BUFFER_BIT;const tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(T),ut=v.length>1;if(ut)for(let _t=0;_t<v.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let _t=0;_t<v.length;_t++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[_t]);const jt=n.get(v[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,G,et,0,0,G,et,it,i.NEAREST),c===!0&&(Wt.length=0,F.length=0,Wt.push(i.COLOR_ATTACHMENT0+_t),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Wt.push(tt),F.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<v.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Et.__webglColorRenderbuffer[_t]);const jt=n.get(v[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Yt(T){return Math.min(s.maxSamples,T.samples)}function qt(T){const v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Rt(T){const v=r.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function he(T,v){const G=T.colorSpace,et=T.format,it=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==os&&G!==ti&&(Kt.getTransfer(G)===ne?(et!==Mn||it!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function Tt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=X,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=w,this.rebindTextures=Vt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=qt}function J0(i,t){function e(n,s=ti){let a;const r=Kt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xl)return i.BYTE;if(n===vl)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Us)return i.HALF_FLOAT;if(n===yl)return i.ALPHA;if(n===Sl)return i.RGB;if(n===Mn)return i.RGBA;if(n===bl)return i.LUMINANCE;if(n===El)return i.LUMINANCE_ALPHA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===fo)return i.RED;if(n===uo)return i.RED_INTEGER;if(n===wl)return i.RG;if(n===po)return i.RG_INTEGER;if(n===mo)return i.RGBA_INTEGER;if(n===da||n===ua||n===pa||n===ma)if(r===ne)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===da)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===da)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rr||n===Cr||n===Pr||n===Lr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Rr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dr||n===Ir||n===Ur)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Dr||n===Ir)return r===ne?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ur)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nr||n===zr||n===Fr||n===Or||n===Br||n===kr||n===Hr||n===Vr||n===Gr||n===Wr||n===Xr||n===Yr||n===qr||n===Zr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Nr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Or)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Br)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ga||n===jr||n===Kr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===ga)return r===ne?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===$r||n===Jr||n===Qr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===ga)return a.COMPRESSED_RED_RGTC1_EXT;if(n===$r)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Q0 extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Nt extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tm={type:"move"};class or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),u=this._getHandJoint(l,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,_=.005;l.inputState.pinching&&d>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const em=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nm=`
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

}`;class im{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ze,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new oi({vertexShader:em,fragmentShader:nm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sm extends cs{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,_=null;const x=new im,m=e.getContextAttributes();let u=null,A=null;const C=[],E=[],V=new Ut;let L=null;const D=new He;D.viewport=new se;const N=new He;N.viewport=new se;const S=[D,N],M=new Q0;let P=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let J=C[j];return J===void 0&&(J=new or,C[j]=J),J.getTargetRaySpace()},this.getControllerGrip=function(j){let J=C[j];return J===void 0&&(J=new or,C[j]=J),J.getGripSpace()},this.getHand=function(j){let J=C[j];return J===void 0&&(J=new or,C[j]=J),J.getHandSpace()};function R(j){const J=E.indexOf(j.inputSource);if(J===-1)return;const ct=C[J];ct!==void 0&&(ct.update(j.inputSource,j.frame,l||r),ct.dispatchEvent({type:j.type,data:j.inputSource}))}function I(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",H);for(let j=0;j<C.length;j++){const J=E[j];J!==null&&(E[j]=null,C[j].disconnect(J))}P=null,X=null,x.reset(),t.setRenderTarget(u),p=null,d=null,f=null,s=null,A=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(V.width,V.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",I),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(V),s.renderState.layers===void 0){const J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new ri(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,ct=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=m.stencil?ns:Ki,ct=m.stencil?es:wi);const bt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:a};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new ri(d.textureWidth,d.textureHeight,{format:Mn,type:Gn,depthTexture:new Hl(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(j){for(let J=0;J<j.removed.length;J++){const ct=j.removed[J],lt=E.indexOf(ct);lt>=0&&(E[lt]=null,C[lt].disconnect(ct))}for(let J=0;J<j.added.length;J++){const ct=j.added[J];let lt=E.indexOf(ct);if(lt===-1){for(let At=0;At<C.length;At++)if(At>=E.length){E.push(ct),lt=At;break}else if(E[At]===null){E[At]=ct,lt=At;break}if(lt===-1)break}const bt=C[lt];bt&&bt.connect(ct)}}const k=new b,Z=new b;function w(j,J,ct){k.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(ct.matrixWorld);const lt=k.distanceTo(Z),bt=J.projectionMatrix.elements,At=ct.projectionMatrix.elements,Vt=bt[14]/(bt[10]-1),oe=bt[14]/(bt[10]+1),Xt=(bt[9]+1)/bt[5],Wt=(bt[9]-1)/bt[5],F=(bt[8]-1)/bt[0],Ge=(At[8]+1)/At[0],Yt=Vt*F,qt=Vt*Ge,Rt=lt/(-F+Ge),he=Rt*-F;if(J.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(he),j.translateZ(Rt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),bt[10]===-1)j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Tt=Vt+Rt,T=oe+Rt,v=Yt-he,G=qt+(lt-he),et=Xt*oe/T*Tt,it=Wt*oe/T*Tt;j.projectionMatrix.makePerspective(v,G,et,it,Tt,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function U(j,J){J===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(J.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let J=j.near,ct=j.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(ct=x.depthFar)),M.near=N.near=D.near=J,M.far=N.far=D.far=ct,(P!==M.near||X!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,X=M.far),D.layers.mask=j.layers.mask|2,N.layers.mask=j.layers.mask|4,M.layers.mask=D.layers.mask|N.layers.mask;const lt=j.parent,bt=M.cameras;U(M,lt);for(let At=0;At<bt.length;At++)U(bt[At],lt);bt.length===2?w(M,D,N):M.projectionMatrix.copy(D.projectionMatrix),W(j,M,lt)};function W(j,J,ct){ct===null?j.matrix.copy(J.matrixWorld):(j.matrix.copy(ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(J.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=eo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let $=null;function st(j,J){if(h=J.getViewerPose(l||r),_=J,h!==null){const ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let lt=!1;ct.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let At=0;At<ct.length;At++){const Vt=ct[At];let oe=null;if(p!==null)oe=p.getViewport(Vt);else{const Wt=f.getViewSubImage(d,Vt);oe=Wt.viewport,At===0&&(t.setRenderTargetTextures(A,Wt.colorTexture,d.ignoreDepthValues?void 0:Wt.depthStencilTexture),t.setRenderTarget(A))}let Xt=S[At];Xt===void 0&&(Xt=new He,Xt.layers.enable(At),Xt.viewport=new se,S[At]=Xt),Xt.matrix.fromArray(Vt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Vt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(oe.x,oe.y,oe.width,oe.height),At===0&&(M.matrix.copy(Xt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(Xt)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const At=f.getDepthInformation(ct[0]);At&&At.isValid&&At.texture&&x.init(t,At,s.renderState)}}for(let ct=0;ct<C.length;ct++){const lt=E[ct],bt=C[ct];lt!==null&&bt!==void 0&&bt.update(lt,J,l||r)}$&&$(j,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),_=null}const Pt=new Bl;Pt.setAnimationLoop(st),this.setAnimationLoop=function(j){$=j},this.dispose=function(){}}}const mi=new on,am=new ee;function rm(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,zl(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,A,C,E){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(m,u):u.isMeshToonMaterial?(a(m,u),f(m,u)):u.isMeshPhongMaterial?(a(m,u),h(m,u)):u.isMeshStandardMaterial?(a(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,E)):u.isMeshMatcapMaterial?(a(m,u),_(m,u)):u.isMeshDepthMaterial?a(m,u):u.isMeshDistanceMaterial?(a(m,u),x(m,u)):u.isMeshNormalMaterial?a(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,A,C):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===qe&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===qe&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const A=t.get(u),C=A.envMap,E=A.envMapRotation;C&&(m.envMap.value=C,mi.copy(E),mi.x*=-1,mi.y*=-1,mi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(am.makeRotationFromEuler(mi)),m.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,A,C){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*A,m.scale.value=C*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,A){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===qe&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){const A=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function om(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,C){const E=C.program;n.uniformBlockBinding(A,E)}function l(A,C){let E=s[A.id];E===void 0&&(_(A),E=h(A),s[A.id]=E,A.addEventListener("dispose",m));const V=C.program;n.updateUBOMapping(A,V);const L=t.render.frame;a[A.id]!==L&&(d(A),a[A.id]=L)}function h(A){const C=f();A.__bindingPointIndex=C;const E=i.createBuffer(),V=A.__size,L=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,V,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,E),E}function f(){for(let A=0;A<o;A++)if(r.indexOf(A)===-1)return r.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const C=s[A.id],E=A.uniforms,V=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let L=0,D=E.length;L<D;L++){const N=Array.isArray(E[L])?E[L]:[E[L]];for(let S=0,M=N.length;S<M;S++){const P=N[S];if(p(P,L,S,V)===!0){const X=P.__offset,R=Array.isArray(P.value)?P.value:[P.value];let I=0;for(let H=0;H<R.length;H++){const k=R[H],Z=x(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,X+I,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,C,E,V){const L=A.value,D=C+"_"+E;if(V[D]===void 0)return typeof L=="number"||typeof L=="boolean"?V[D]=L:V[D]=L.clone(),!0;{const N=V[D];if(typeof L=="number"||typeof L=="boolean"){if(N!==L)return V[D]=L,!0}else if(N.equals(L)===!1)return N.copy(L),!0}return!1}function _(A){const C=A.uniforms;let E=0;const V=16;for(let D=0,N=C.length;D<N;D++){const S=Array.isArray(C[D])?C[D]:[C[D]];for(let M=0,P=S.length;M<P;M++){const X=S[M],R=Array.isArray(X.value)?X.value:[X.value];for(let I=0,H=R.length;I<H;I++){const k=R[I],Z=x(k),w=E%V,U=w%Z.boundary,W=w+U;E+=U,W!==0&&V-W<Z.storage&&(E+=V-W),X.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=E,E+=Z.storage}}}const L=E%V;return L>0&&(E+=V-L),A.__size=E,A.__cache={},this}function x(A){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=48,C.storage=48):A.isMatrix4?(C.boundary=64,C.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),C}function m(A){const C=A.target;C.removeEventListener("dispose",m);const E=r.indexOf(C.__bindingPointIndex);r.splice(E,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete a[C.id]}function u(){for(const A in s)i.deleteBuffer(s[A]);r=[],s={},a={}}return{bind:c,update:l,dispose:u}}class cm{constructor(t={}){const{canvas:e=jh(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const _=new Uint32Array(4),x=new Int32Array(4);let m=null,u=null;const A=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=ni,this.toneMappingExposure=1;const E=this;let V=!1,L=0,D=0,N=null,S=-1,M=null;const P=new se,X=new se;let R=null;const I=new Ht(0);let H=0,k=e.width,Z=e.height,w=1,U=null,W=null;const $=new se(0,0,k,Z),st=new se(0,0,k,Z);let Pt=!1;const j=new _o;let J=!1,ct=!1;const lt=new ee,bt=new ee,At=new b,Vt=new se,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Wt(){return N===null?w:1}let F=n;function Ge(y,O){return e.getContext(y,O)}try{const y={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ro}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),F===null){const O="webgl2";if(F=Ge(O,y),F===null)throw Ge(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Yt,qt,Rt,he,Tt,T,v,G,et,it,tt,Et,ut,_t,jt,at,xt,Ct,Lt,vt,Zt,Bt,ce,z;function dt(){Yt=new up(F),Yt.init(),Bt=new J0(F,Yt),qt=new op(F,Yt,t,Bt),Rt=new j0(F,Yt),qt.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),he=new gp(F),Tt=new U0,T=new $0(F,Yt,Rt,Tt,qt,Bt,he),v=new lp(E),G=new dp(E),et=new bf(F),ce=new ap(F,et),it=new pp(F,et,he,ce),tt=new xp(F,it,et,he),Lt=new _p(F,qt,T),at=new cp(Tt),Et=new I0(E,v,G,Yt,qt,ce,at),ut=new rm(E,Tt),_t=new z0,jt=new V0(Yt),Ct=new sp(E,v,G,Rt,tt,p,c),xt=new q0(E,tt,qt),z=new om(F,he,qt,Rt),vt=new rp(F,Yt,he),Zt=new mp(F,Yt,he),he.programs=Et.programs,E.capabilities=qt,E.extensions=Yt,E.properties=Tt,E.renderLists=_t,E.shadowMap=xt,E.state=Rt,E.info=he}dt();const K=new sm(E,F);this.xr=K,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const y=Yt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Yt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return w},this.setPixelRatio=function(y){y!==void 0&&(w=y,this.setSize(k,Z,!1))},this.getSize=function(y){return y.set(k,Z)},this.setSize=function(y,O,Y=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=y,Z=O,e.width=Math.floor(y*w),e.height=Math.floor(O*w),Y===!0&&(e.style.width=y+"px",e.style.height=O+"px"),this.setViewport(0,0,y,O)},this.getDrawingBufferSize=function(y){return y.set(k*w,Z*w).floor()},this.setDrawingBufferSize=function(y,O,Y){k=y,Z=O,w=Y,e.width=Math.floor(y*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,y,O)},this.getCurrentViewport=function(y){return y.copy(P)},this.getViewport=function(y){return y.copy($)},this.setViewport=function(y,O,Y,q){y.isVector4?$.set(y.x,y.y,y.z,y.w):$.set(y,O,Y,q),Rt.viewport(P.copy($).multiplyScalar(w).round())},this.getScissor=function(y){return y.copy(st)},this.setScissor=function(y,O,Y,q){y.isVector4?st.set(y.x,y.y,y.z,y.w):st.set(y,O,Y,q),Rt.scissor(X.copy(st).multiplyScalar(w).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(y){Rt.setScissorTest(Pt=y)},this.setOpaqueSort=function(y){U=y},this.setTransparentSort=function(y){W=y},this.getClearColor=function(y){return y.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(y=!0,O=!0,Y=!0){let q=0;if(y){let B=!1;if(N!==null){const ot=N.texture.format;B=ot===mo||ot===po||ot===uo}if(B){const ot=N.texture.type,mt=ot===Gn||ot===wi||ot===Ls||ot===es||ot===lo||ot===ho,Mt=Ct.getClearColor(),yt=Ct.getClearAlpha(),It=Mt.r,Ft=Mt.g,St=Mt.b;mt?(_[0]=It,_[1]=Ft,_[2]=St,_[3]=yt,F.clearBufferuiv(F.COLOR,0,_)):(x[0]=It,x[1]=Ft,x[2]=St,x[3]=yt,F.clearBufferiv(F.COLOR,0,x))}else q|=F.COLOR_BUFFER_BIT}O&&(q|=F.DEPTH_BUFFER_BIT),Y&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),_t.dispose(),jt.dispose(),Tt.dispose(),v.dispose(),G.dispose(),tt.dispose(),ce.dispose(),z.dispose(),Et.dispose(),K.dispose(),K.removeEventListener("sessionstart",Uo),K.removeEventListener("sessionend",No),li.stop()};function nt(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const y=he.autoReset,O=xt.enabled,Y=xt.autoUpdate,q=xt.needsUpdate,B=xt.type;dt(),he.autoReset=y,xt.enabled=O,xt.autoUpdate=Y,xt.needsUpdate=q,xt.type=B}function pt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function zt(y){const O=y.target;O.removeEventListener("dispose",zt),ge(O)}function ge(y){De(y),Tt.remove(y)}function De(y){const O=Tt.get(y).programs;O!==void 0&&(O.forEach(function(Y){Et.releaseProgram(Y)}),y.isShaderMaterial&&Et.releaseShaderCache(y))}this.renderBufferDirect=function(y,O,Y,q,B,ot){O===null&&(O=oe);const mt=B.isMesh&&B.matrixWorld.determinant()<0,Mt=ah(y,O,Y,q,B);Rt.setMaterial(q,mt);let yt=Y.index,It=1;if(q.wireframe===!0){if(yt=it.getWireframeAttribute(Y),yt===void 0)return;It=2}const Ft=Y.drawRange,St=Y.attributes.position;let $t=Ft.start*It,le=(Ft.start+Ft.count)*It;ot!==null&&($t=Math.max($t,ot.start*It),le=Math.min(le,(ot.start+ot.count)*It)),yt!==null?($t=Math.max($t,0),le=Math.min(le,yt.count)):St!=null&&($t=Math.max($t,0),le=Math.min(le,St.count));const fe=le-$t;if(fe<0||fe===1/0)return;ce.setup(B,q,Mt,Y,yt);let We,Jt=vt;if(yt!==null&&(We=et.get(yt),Jt=Zt,Jt.setIndex(We)),B.isMesh)q.wireframe===!0?(Rt.setLineWidth(q.wireframeLinewidth*Wt()),Jt.setMode(F.LINES)):Jt.setMode(F.TRIANGLES);else if(B.isLine){let wt=q.linewidth;wt===void 0&&(wt=1),Rt.setLineWidth(wt*Wt()),B.isLineSegments?Jt.setMode(F.LINES):B.isLineLoop?Jt.setMode(F.LINE_LOOP):Jt.setMode(F.LINE_STRIP)}else B.isPoints?Jt.setMode(F.POINTS):B.isSprite&&Jt.setMode(F.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Jt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const wt=B._multiDrawStarts,Ln=B._multiDrawCounts,Qt=B._multiDrawCount,dn=yt?et.get(yt).bytesPerElement:1,Ai=Tt.get(q).currentProgram.getUniforms();for(let Ke=0;Ke<Qt;Ke++)Ai.setValue(F,"_gl_DrawID",Ke),Jt.render(wt[Ke]/dn,Ln[Ke])}else if(B.isInstancedMesh)Jt.renderInstances($t,fe,B.count);else if(Y.isInstancedBufferGeometry){const wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ln=Math.min(Y.instanceCount,wt);Jt.renderInstances($t,fe,Ln)}else Jt.render($t,fe)};function te(y,O,Y){y.transparent===!0&&y.side===pe&&y.forceSinglePass===!1?(y.side=qe,y.needsUpdate=!0,Os(y,O,Y),y.side=ai,y.needsUpdate=!0,Os(y,O,Y),y.side=pe):Os(y,O,Y)}this.compile=function(y,O,Y=null){Y===null&&(Y=y),u=jt.get(Y),u.init(O),C.push(u),Y.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(u.pushLight(B),B.castShadow&&u.pushShadow(B))}),y!==Y&&y.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(u.pushLight(B),B.castShadow&&u.pushShadow(B))}),u.setupLights();const q=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ot=B.material;if(ot)if(Array.isArray(ot))for(let mt=0;mt<ot.length;mt++){const Mt=ot[mt];te(Mt,Y,B),q.add(Mt)}else te(ot,Y,B),q.add(ot)}),C.pop(),u=null,q},this.compileAsync=function(y,O,Y=null){const q=this.compile(y,O,Y);return new Promise(B=>{function ot(){if(q.forEach(function(mt){Tt.get(mt).currentProgram.isReady()&&q.delete(mt)}),q.size===0){B(y);return}setTimeout(ot,10)}Yt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let fn=null;function Pn(y){fn&&fn(y)}function Uo(){li.stop()}function No(){li.start()}const li=new Bl;li.setAnimationLoop(Pn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(y){fn=y,K.setAnimationLoop(y),y===null?li.stop():li.start()},K.addEventListener("sessionstart",Uo),K.addEventListener("sessionend",No),this.render=function(y,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),y.isScene===!0&&y.onBeforeRender(E,y,O,N),u=jt.get(y,C.length),u.init(O),C.push(u),bt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(bt),ct=this.localClippingEnabled,J=at.init(this.clippingPlanes,ct),m=_t.get(y,A.length),m.init(),A.push(m),K.enabled===!0&&K.isPresenting===!0){const ot=E.xr.getDepthSensingMesh();ot!==null&&La(ot,O,-1/0,E.sortObjects)}La(y,O,0,E.sortObjects),m.finish(),E.sortObjects===!0&&m.sort(U,W),Xt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Xt&&Ct.addToRenderList(m,y),this.info.render.frame++,J===!0&&at.beginShadows();const Y=u.state.shadowsArray;xt.render(Y,y,O),J===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,B=m.transmissive;if(u.setupLights(),O.isArrayCamera){const ot=O.cameras;if(B.length>0)for(let mt=0,Mt=ot.length;mt<Mt;mt++){const yt=ot[mt];Fo(q,B,y,yt)}Xt&&Ct.render(y);for(let mt=0,Mt=ot.length;mt<Mt;mt++){const yt=ot[mt];zo(m,y,yt,yt.viewport)}}else B.length>0&&Fo(q,B,y,O),Xt&&Ct.render(y),zo(m,y,O);N!==null&&(T.updateMultisampleRenderTarget(N),T.updateRenderTargetMipmap(N)),y.isScene===!0&&y.onAfterRender(E,y,O),ce.resetDefaultState(),S=-1,M=null,C.pop(),C.length>0?(u=C[C.length-1],J===!0&&at.setGlobalState(E.clippingPlanes,u.state.camera)):u=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function La(y,O,Y,q){if(y.visible===!1)return;if(y.layers.test(O.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(O);else if(y.isLight)u.pushLight(y),y.castShadow&&u.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||j.intersectsSprite(y)){q&&Vt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(bt);const mt=tt.update(y),Mt=y.material;Mt.visible&&m.push(y,mt,Mt,Y,Vt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||j.intersectsObject(y))){const mt=tt.update(y),Mt=y.material;if(q&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Vt.copy(y.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Vt.copy(mt.boundingSphere.center)),Vt.applyMatrix4(y.matrixWorld).applyMatrix4(bt)),Array.isArray(Mt)){const yt=mt.groups;for(let It=0,Ft=yt.length;It<Ft;It++){const St=yt[It],$t=Mt[St.materialIndex];$t&&$t.visible&&m.push(y,mt,$t,Y,Vt.z,St)}}else Mt.visible&&m.push(y,mt,Mt,Y,Vt.z,null)}}const ot=y.children;for(let mt=0,Mt=ot.length;mt<Mt;mt++)La(ot[mt],O,Y,q)}function zo(y,O,Y,q){const B=y.opaque,ot=y.transmissive,mt=y.transparent;u.setupLightsView(Y),J===!0&&at.setGlobalState(E.clippingPlanes,Y),q&&Rt.viewport(P.copy(q)),B.length>0&&Fs(B,O,Y),ot.length>0&&Fs(ot,O,Y),mt.length>0&&Fs(mt,O,Y),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Fo(y,O,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[q.id]===void 0&&(u.state.transmissionRenderTarget[q.id]=new ri(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Us:Gn,minFilter:bi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const ot=u.state.transmissionRenderTarget[q.id],mt=q.viewport||P;ot.setSize(mt.z,mt.w);const Mt=E.getRenderTarget();E.setRenderTarget(ot),E.getClearColor(I),H=E.getClearAlpha(),H<1&&E.setClearColor(16777215,.5),E.clear(),Xt&&Ct.render(Y);const yt=E.toneMapping;E.toneMapping=ni;const It=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),u.setupLightsView(q),J===!0&&at.setGlobalState(E.clippingPlanes,q),Fs(y,Y,q),T.updateMultisampleRenderTarget(ot),T.updateRenderTargetMipmap(ot),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let St=0,$t=O.length;St<$t;St++){const le=O[St],fe=le.object,We=le.geometry,Jt=le.material,wt=le.group;if(Jt.side===pe&&fe.layers.test(q.layers)){const Ln=Jt.side;Jt.side=qe,Jt.needsUpdate=!0,Oo(fe,Y,q,We,Jt,wt),Jt.side=Ln,Jt.needsUpdate=!0,Ft=!0}}Ft===!0&&(T.updateMultisampleRenderTarget(ot),T.updateRenderTargetMipmap(ot))}E.setRenderTarget(Mt),E.setClearColor(I,H),It!==void 0&&(q.viewport=It),E.toneMapping=yt}function Fs(y,O,Y){const q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ot=y.length;B<ot;B++){const mt=y[B],Mt=mt.object,yt=mt.geometry,It=q===null?mt.material:q,Ft=mt.group;Mt.layers.test(Y.layers)&&Oo(Mt,O,Y,yt,It,Ft)}}function Oo(y,O,Y,q,B,ot){y.onBeforeRender(E,O,Y,q,B,ot),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(E,O,Y,q,y,ot),B.transparent===!0&&B.side===pe&&B.forceSinglePass===!1?(B.side=qe,B.needsUpdate=!0,E.renderBufferDirect(Y,O,q,B,y,ot),B.side=ai,B.needsUpdate=!0,E.renderBufferDirect(Y,O,q,B,y,ot),B.side=pe):E.renderBufferDirect(Y,O,q,B,y,ot),y.onAfterRender(E,O,Y,q,B,ot)}function Os(y,O,Y){O.isScene!==!0&&(O=oe);const q=Tt.get(y),B=u.state.lights,ot=u.state.shadowsArray,mt=B.state.version,Mt=Et.getParameters(y,B.state,ot,O,Y),yt=Et.getProgramCacheKey(Mt);let It=q.programs;q.environment=y.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(y.isMeshStandardMaterial?G:v).get(y.envMap||q.environment),q.envMapRotation=q.environment!==null&&y.envMap===null?O.environmentRotation:y.envMapRotation,It===void 0&&(y.addEventListener("dispose",zt),It=new Map,q.programs=It);let Ft=It.get(yt);if(Ft!==void 0){if(q.currentProgram===Ft&&q.lightsStateVersion===mt)return ko(y,Mt),Ft}else Mt.uniforms=Et.getUniforms(y),y.onBeforeCompile(Mt,E),Ft=Et.acquireProgram(Mt,yt),It.set(yt,Ft),q.uniforms=Mt.uniforms;const St=q.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(St.clippingPlanes=at.uniform),ko(y,Mt),q.needsLights=oh(y),q.lightsStateVersion=mt,q.needsLights&&(St.ambientLightColor.value=B.state.ambient,St.lightProbe.value=B.state.probe,St.directionalLights.value=B.state.directional,St.directionalLightShadows.value=B.state.directionalShadow,St.spotLights.value=B.state.spot,St.spotLightShadows.value=B.state.spotShadow,St.rectAreaLights.value=B.state.rectArea,St.ltc_1.value=B.state.rectAreaLTC1,St.ltc_2.value=B.state.rectAreaLTC2,St.pointLights.value=B.state.point,St.pointLightShadows.value=B.state.pointShadow,St.hemisphereLights.value=B.state.hemi,St.directionalShadowMap.value=B.state.directionalShadowMap,St.directionalShadowMatrix.value=B.state.directionalShadowMatrix,St.spotShadowMap.value=B.state.spotShadowMap,St.spotLightMatrix.value=B.state.spotLightMatrix,St.spotLightMap.value=B.state.spotLightMap,St.pointShadowMap.value=B.state.pointShadowMap,St.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Ft,q.uniformsList=null,Ft}function Bo(y){if(y.uniformsList===null){const O=y.currentProgram.getUniforms();y.uniformsList=_a.seqWithValue(O.seq,y.uniforms)}return y.uniformsList}function ko(y,O){const Y=Tt.get(y);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function ah(y,O,Y,q,B){O.isScene!==!0&&(O=oe),T.resetTextureUnits();const ot=O.fog,mt=q.isMeshStandardMaterial?O.environment:null,Mt=N===null?E.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:os,yt=(q.isMeshStandardMaterial?G:v).get(q.envMap||mt),It=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ft=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),St=!!Y.morphAttributes.position,$t=!!Y.morphAttributes.normal,le=!!Y.morphAttributes.color;let fe=ni;q.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(fe=E.toneMapping);const We=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Jt=We!==void 0?We.length:0,wt=Tt.get(q),Ln=u.state.lights;if(J===!0&&(ct===!0||y!==M)){const nn=y===M&&q.id===S;at.setState(q,y,nn)}let Qt=!1;q.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Ln.state.version||wt.outputColorSpace!==Mt||B.isBatchedMesh&&wt.batching===!1||!B.isBatchedMesh&&wt.batching===!0||B.isBatchedMesh&&wt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&wt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&wt.instancing===!1||!B.isInstancedMesh&&wt.instancing===!0||B.isSkinnedMesh&&wt.skinning===!1||!B.isSkinnedMesh&&wt.skinning===!0||B.isInstancedMesh&&wt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&wt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&wt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&wt.instancingMorph===!1&&B.morphTexture!==null||wt.envMap!==yt||q.fog===!0&&wt.fog!==ot||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==at.numPlanes||wt.numIntersection!==at.numIntersection)||wt.vertexAlphas!==It||wt.vertexTangents!==Ft||wt.morphTargets!==St||wt.morphNormals!==$t||wt.morphColors!==le||wt.toneMapping!==fe||wt.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,wt.__version=q.version);let dn=wt.currentProgram;Qt===!0&&(dn=Os(q,O,B));let Ai=!1,Ke=!1,ds=!1;const de=dn.getUniforms(),Sn=wt.uniforms;if(Rt.useProgram(dn.program)&&(Ai=!0,Ke=!0,ds=!0),q.id!==S&&(S=q.id,Ke=!0),Ai||M!==y){Rt.buffers.depth.getReversed()?(lt.copy(y.projectionMatrix),$h(lt),Jh(lt),de.setValue(F,"projectionMatrix",lt)):de.setValue(F,"projectionMatrix",y.projectionMatrix),de.setValue(F,"viewMatrix",y.matrixWorldInverse);const Xn=de.map.cameraPosition;Xn!==void 0&&Xn.setValue(F,At.setFromMatrixPosition(y.matrixWorld)),qt.logarithmicDepthBuffer&&de.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&de.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,Ke=!0,ds=!0)}if(B.isSkinnedMesh){de.setOptional(F,B,"bindMatrix"),de.setOptional(F,B,"bindMatrixInverse");const nn=B.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),de.setValue(F,"boneTexture",nn.boneTexture,T))}B.isBatchedMesh&&(de.setOptional(F,B,"batchingTexture"),de.setValue(F,"batchingTexture",B._matricesTexture,T),de.setOptional(F,B,"batchingIdTexture"),de.setValue(F,"batchingIdTexture",B._indirectTexture,T),de.setOptional(F,B,"batchingColorTexture"),B._colorsTexture!==null&&de.setValue(F,"batchingColorTexture",B._colorsTexture,T));const us=Y.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&Lt.update(B,Y,dn),(Ke||wt.receiveShadow!==B.receiveShadow)&&(wt.receiveShadow=B.receiveShadow,de.setValue(F,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Sn.envMap.value=yt,Sn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Sn.envMapIntensity.value=O.environmentIntensity),Ke&&(de.setValue(F,"toneMappingExposure",E.toneMappingExposure),wt.needsLights&&rh(Sn,ds),ot&&q.fog===!0&&ut.refreshFogUniforms(Sn,ot),ut.refreshMaterialUniforms(Sn,q,w,Z,u.state.transmissionRenderTarget[y.id]),_a.upload(F,Bo(wt),Sn,T)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(_a.upload(F,Bo(wt),Sn,T),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&de.setValue(F,"center",B.center),de.setValue(F,"modelViewMatrix",B.modelViewMatrix),de.setValue(F,"normalMatrix",B.normalMatrix),de.setValue(F,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const nn=q.uniformsGroups;for(let Xn=0,Yn=nn.length;Xn<Yn;Xn++){const Ho=nn[Xn];z.update(Ho,dn),z.bind(Ho,dn)}}return dn}function rh(y,O){y.ambientLightColor.needsUpdate=O,y.lightProbe.needsUpdate=O,y.directionalLights.needsUpdate=O,y.directionalLightShadows.needsUpdate=O,y.pointLights.needsUpdate=O,y.pointLightShadows.needsUpdate=O,y.spotLights.needsUpdate=O,y.spotLightShadows.needsUpdate=O,y.rectAreaLights.needsUpdate=O,y.hemisphereLights.needsUpdate=O}function oh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(y,O,Y){Tt.get(y.texture).__webglTexture=O,Tt.get(y.depthTexture).__webglTexture=Y;const q=Tt.get(y);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,O){const Y=Tt.get(y);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(y,O=0,Y=0){N=y,L=O,D=Y;let q=!0,B=null,ot=!1,mt=!1;if(y){const yt=Tt.get(y);if(yt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(F.FRAMEBUFFER,null),q=!1;else if(yt.__webglFramebuffer===void 0)T.setupRenderTarget(y);else if(yt.__hasExternalTextures)T.rebindTextures(y,Tt.get(y.texture).__webglTexture,Tt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const St=y.depthTexture;if(yt.__boundDepthTexture!==St){if(St!==null&&Tt.has(St)&&(y.width!==St.image.width||y.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(y)}}const It=y.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(mt=!0);const Ft=Tt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?B=Ft[O][Y]:B=Ft[O],ot=!0):y.samples>0&&T.useMultisampledRTT(y)===!1?B=Tt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ft)?B=Ft[Y]:B=Ft,P.copy(y.viewport),X.copy(y.scissor),R=y.scissorTest}else P.copy($).multiplyScalar(w).floor(),X.copy(st).multiplyScalar(w).floor(),R=Pt;if(Rt.bindFramebuffer(F.FRAMEBUFFER,B)&&q&&Rt.drawBuffers(y,B),Rt.viewport(P),Rt.scissor(X),Rt.setScissorTest(R),ot){const yt=Tt.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,Y)}else if(mt){const yt=Tt.get(y.texture),It=O||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,yt.__webglTexture,Y||0,It)}S=-1},this.readRenderTargetPixels=function(y,O,Y,q,B,ot,mt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Tt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){Rt.bindFramebuffer(F.FRAMEBUFFER,Mt);try{const yt=y.texture,It=yt.format,Ft=yt.type;if(!qt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=y.width-q&&Y>=0&&Y<=y.height-B&&F.readPixels(O,Y,q,B,Bt.convert(It),Bt.convert(Ft),ot)}finally{const yt=N!==null?Tt.get(N).__webglFramebuffer:null;Rt.bindFramebuffer(F.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(y,O,Y,q,B,ot,mt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Tt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){const yt=y.texture,It=yt.format,Ft=yt.type;if(!qt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=y.width-q&&Y>=0&&Y<=y.height-B){Rt.bindFramebuffer(F.FRAMEBUFFER,Mt);const St=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.bufferData(F.PIXEL_PACK_BUFFER,ot.byteLength,F.STREAM_READ),F.readPixels(O,Y,q,B,Bt.convert(It),Bt.convert(Ft),0);const $t=N!==null?Tt.get(N).__webglFramebuffer:null;Rt.bindFramebuffer(F.FRAMEBUFFER,$t);const le=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Kh(F,le,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ot),F.deleteBuffer(St),F.deleteSync(le),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,O=null,Y=0){y.isTexture!==!0&&(ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,y=arguments[1]);const q=Math.pow(2,-Y),B=Math.floor(y.image.width*q),ot=Math.floor(y.image.height*q),mt=O!==null?O.x:0,Mt=O!==null?O.y:0;T.setTexture2D(y,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,mt,Mt,B,ot),Rt.unbindTexture()},this.copyTextureToTexture=function(y,O,Y=null,q=null,B=0){y.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,y=arguments[1],O=arguments[2],B=arguments[3]||0,Y=null);let ot,mt,Mt,yt,It,Ft,St,$t,le;const fe=y.isCompressedTexture?y.mipmaps[B]:y.image;Y!==null?(ot=Y.max.x-Y.min.x,mt=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,yt=Y.min.x,It=Y.min.y,Ft=Y.isBox3?Y.min.z:0):(ot=fe.width,mt=fe.height,Mt=fe.depth||1,yt=0,It=0,Ft=0),q!==null?(St=q.x,$t=q.y,le=q.z):(St=0,$t=0,le=0);const We=Bt.convert(O.format),Jt=Bt.convert(O.type);let wt;O.isData3DTexture?(T.setTexture3D(O,0),wt=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(T.setTexture2DArray(O,0),wt=F.TEXTURE_2D_ARRAY):(T.setTexture2D(O,0),wt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const Ln=F.getParameter(F.UNPACK_ROW_LENGTH),Qt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),dn=F.getParameter(F.UNPACK_SKIP_PIXELS),Ai=F.getParameter(F.UNPACK_SKIP_ROWS),Ke=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,yt),F.pixelStorei(F.UNPACK_SKIP_ROWS,It),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ft);const ds=y.isDataArrayTexture||y.isData3DTexture,de=O.isDataArrayTexture||O.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){const Sn=Tt.get(y),us=Tt.get(O),nn=Tt.get(Sn.__renderTarget),Xn=Tt.get(us.__renderTarget);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,nn.__webglFramebuffer),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Yn=0;Yn<Mt;Yn++)ds&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(y).__webglTexture,B,Ft+Yn),y.isDepthTexture?(de&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(O).__webglTexture,B,le+Yn),F.blitFramebuffer(yt,It,ot,mt,St,$t,ot,mt,F.DEPTH_BUFFER_BIT,F.NEAREST)):de?F.copyTexSubImage3D(wt,B,St,$t,le+Yn,yt,It,ot,mt):F.copyTexSubImage2D(wt,B,St,$t,le+Yn,yt,It,ot,mt);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else de?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(wt,B,St,$t,le,ot,mt,Mt,We,Jt,fe.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,B,St,$t,le,ot,mt,Mt,We,fe.data):F.texSubImage3D(wt,B,St,$t,le,ot,mt,Mt,We,Jt,fe):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,B,St,$t,ot,mt,We,Jt,fe.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,B,St,$t,fe.width,fe.height,We,fe.data):F.texSubImage2D(F.TEXTURE_2D,B,St,$t,ot,mt,We,Jt,fe);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ln),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,dn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ai),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ke),B===0&&O.generateMipmaps&&F.generateMipmap(wt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(y,O,Y=null,q=null,B=0){return y.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,y=arguments[2],O=arguments[3],B=arguments[4]||0),ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,O,Y,q,B)},this.initRenderTarget=function(y){Tt.get(y).__webglFramebuffer===void 0&&T.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?T.setTextureCube(y,0):y.isData3DTexture?T.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?T.setTexture2DArray(y,0):T.setTexture2D(y,0),Rt.unbindTexture()},this.resetState=function(){L=0,D=0,N=null,Rt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}class vo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new vo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Mo extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=to,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Fe=new b;class Ma{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),a=ie(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ma(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wa extends hs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vi;const xs=new b,Gi=new b,Wi=new b,Xi=new Ut,vs=new Ut,Yl=new ee,ra=new b,Ms=new b,oa=new b,Oc=new Ut,cr=new Ut,Bc=new Ut;class yo extends Ee{constructor(t=new wa){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new ln;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lm(e,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new Ma(n,3,0,!1)),Vi.setAttribute("uv",new Ma(n,2,3,!1))}this.geometry=Vi,this.material=t,this.center=new Ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gi.setFromMatrixScale(this.matrixWorld),Yl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gi.multiplyScalar(-Wi.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;ca(ra.set(-.5,-.5,0),Wi,r,Gi,s,a),ca(Ms.set(.5,-.5,0),Wi,r,Gi,s,a),ca(oa.set(.5,.5,0),Wi,r,Gi,s,a),Oc.set(0,0),cr.set(1,0),Bc.set(1,1);let o=t.ray.intersectTriangle(ra,Ms,oa,!1,xs);if(o===null&&(ca(Ms.set(-.5,.5,0),Wi,r,Gi,s,a),cr.set(0,1),o=t.ray.intersectTriangle(ra,oa,Ms,!1,xs),o===null))return;const c=t.ray.origin.distanceTo(xs);c<t.near||c>t.far||e.push({distance:c,point:xs.clone(),uv:an.getInterpolation(xs,ra,Ms,oa,Oc,cr,Bc,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ca(i,t,e,n,s,a){Xi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(vs.x=a*Xi.x-s*Xi.y,vs.y=s*Xi.x+a*Xi.y):vs.copy(Xi),i.copy(t),i.x+=vs.x,i.y+=vs.y,i.applyMatrix4(Yl)}class hm extends ze{constructor(t=null,e=1,n=1,s,a,r,o,c,l=be,h=be,f,d){super(null,r,o,c,l,h,s,a,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kc extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Yi=new ee,Hc=new ee,la=[],Vc=new Ti,fm=new ee,ys=new Gt,Ss=new Ns;class So extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Vc.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(Vc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Ss.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Yi),Hc.multiplyMatrices(n,Yi),ys.matrixWorld=Hc,ys.raycast(t,la);for(let r=0,o=la.length;r<o;r++){const c=la[r];c.instanceId=a,c.object=this,e.push(c)}la.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hm(new Float32Array(s*this.count),s,this.count,fo,Rn));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=s*t;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class zs extends ze{constructor(t,e,n,s,a,r,o,c,l){super(t,e,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bo extends ln{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new b,h=new Ut;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Eo extends ln{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],f=[],d=[],p=[];let _=0;const x=[],m=n/2;let u=0;A(),r===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2));function A(){const E=new b,V=new b;let L=0;const D=(e-t)/n;for(let N=0;N<=a;N++){const S=[],M=N/a,P=M*(e-t)+t;for(let X=0;X<=s;X++){const R=X/s,I=R*c+o,H=Math.sin(I),k=Math.cos(I);V.x=P*H,V.y=-M*n+m,V.z=P*k,f.push(V.x,V.y,V.z),E.set(H,D,k).normalize(),d.push(E.x,E.y,E.z),p.push(R,1-M),S.push(_++)}x.push(S)}for(let N=0;N<s;N++)for(let S=0;S<a;S++){const M=x[S][N],P=x[S+1][N],X=x[S+1][N+1],R=x[S][N+1];(t>0||S!==0)&&(h.push(M,P,R),L+=3),(e>0||S!==a-1)&&(h.push(P,X,R),L+=3)}l.addGroup(u,L,0),u+=L}function C(E){const V=_,L=new Ut,D=new b;let N=0;const S=E===!0?t:e,M=E===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),_++;const P=_;for(let X=0;X<=s;X++){const I=X/s*c+o,H=Math.cos(I),k=Math.sin(I);D.x=S*k,D.y=m*M,D.z=S*H,f.push(D.x,D.y,D.z),d.push(0,M,0),L.x=H*.5+.5,L.y=k*.5*M+.5,p.push(L.x,L.y),_++}for(let X=0;X<s;X++){const R=V+X,I=P+X;E===!0?h.push(I,I+1,R):h.push(I+1,I,R),N+=3}l.addGroup(u,N,E===!0?1:2),u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wo extends Eo{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new wo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cn extends ln{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let f=t;const d=(e-t)/s,p=new b,_=new Ut;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const u=a+m/n*r;p.x=f*Math.cos(u),p.y=f*Math.sin(u),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}f+=d}for(let x=0;x<s;x++){const m=x*(n+1);for(let u=0;u<n;u++){const A=u+m,C=A,E=A+n+1,V=A+n+2,L=A+1;o.push(C,E,L),o.push(E,V,L)}}this.setIndex(o),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ta extends ln{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],f=new b,d=new b,p=[],_=[],x=[],m=[];for(let u=0;u<=n;u++){const A=[],C=u/n;let E=0;u===0&&r===0?E=.5/e:u===n&&c===Math.PI&&(E=-.5/e);for(let V=0;V<=e;V++){const L=V/e;f.x=-t*Math.cos(s+L*a)*Math.sin(r+C*o),f.y=t*Math.cos(r+C*o),f.z=t*Math.sin(s+L*a)*Math.sin(r+C*o),_.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(L+E,1-C),A.push(l++)}h.push(A)}for(let u=0;u<n;u++)for(let A=0;A<e;A++){const C=h[u][A+1],E=h[u][A],V=h[u+1][A],L=h[u+1][A+1];(u!==0||r>0)&&p.push(C,E,L),(u!==n-1||c<Math.PI)&&p.push(E,V,L)}this.setIndex(p),this.setAttribute("position",new we(_,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Aa extends hs{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class To extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ra extends To{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const lr=new ee,Gc=new b,Wc=new b;class ql{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),lr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Xc=new ee,bs=new b,hr=new b;class dm extends ql{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ut(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(bs),hr.copy(n.position),hr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hr),n.updateMatrixWorld(),s.makeTranslation(-bs.x,-bs.y,-bs.z),Xc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc)}}class Yc extends To{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class um extends ql{constructor(){super(new kl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ca extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new um}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const qc=new ee;class Zl{constructor(t,e,n=0,s=1/0){this.ray=new Dl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qc),this}intersectObject(t,e=!0,n=[]){return io(t,this,n,e),n.sort(Zc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)io(t[s],this,n,e);return n.sort(Zc),n}}function Zc(i,t){return i.distance-t.distance}function io(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)io(a[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ro}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ro);const fr={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};class pm{constructor(t){this.canvas=t,this.keys=new Set,this.pressed={attack:!1,dodge:!1,super:!1},this.held={attack:!1},this.touchHeld={attack:!1},this.touchMove={x:0,y:0},this.mouseNdc=new Ut,this.mouseAim=!1,this.mouseDown=!1,this.enabled=!0,this.onKey=null,window.addEventListener("keydown",e=>{if(e.repeat){(fr[e.code]||e.code==="Space")&&e.preventDefault();return}this.keys.add(e.code),e.code==="KeyJ"&&(this.pressed.attack=!0,this.mouseAim=!1),(e.code==="Space"||e.code==="KeyK")&&(this.pressed.dodge=!0,e.preventDefault()),(e.code==="KeyE"||e.code==="KeyL")&&(this.pressed.super=!0),fr[e.code]&&e.preventDefault(),this.onKey&&this.onKey(e.code)}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseDown=!1}),t.addEventListener("mousemove",e=>this._setMouse(e)),t.addEventListener("mousedown",e=>{e.button===0&&(this._setMouse(e),this.mouseDown=!0,this.pressed.attack=!0,this.mouseAim=!0)}),window.addEventListener("mouseup",()=>this.mouseDown=!1),t.addEventListener("contextmenu",e=>e.preventDefault())}_setMouse(t){const e=this.canvas.getBoundingClientRect();this.mouseNdc.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1)}press(t){this.pressed[t]=!0,t==="attack"&&(this.mouseAim=!1)}consume(t){const e=this.pressed[t];return this.pressed[t]=!1,e}attackHeld(){return this.mouseDown||this.keys.has("KeyJ")||this.touchHeld.attack}getMove(){let t=0,e=0;for(const s of this.keys){const a=fr[s];a&&(t+=a[0],e+=a[1])}t+=this.touchMove.x,e+=this.touchMove.y;const n=Math.hypot(t,e);return n>1&&(t/=n,e/=n),{x:t,y:e}}clear(){this.pressed.attack=this.pressed.dodge=this.pressed.super=!1}}const mm={star:{rows:["....#....","...###...","...###...","#########",".#######.","..#####..","..##.##..",".##...##.",".#.....#."],color:"#ffd93b",edge:"#e09a10"},heart:{rows:[".##.##.","#######","#######",".#####.","..###..","...#..."],color:"#ff3b5c",edge:"#b0163a"},sparkle:{rows:["...#...","...#...","..###..","#######","..###..","...#...","...#..."],color:"#ffffff",edge:"#fff2a8"}};function gm(i){const t=mm[i],e=t.rows.length,n=t.rows[0].length,s=8,a=1,r=document.createElement("canvas");r.width=(n+a*2)*s,r.height=(e+a*2)*s;const o=r.getContext("2d"),c=(h,f)=>t.rows[f]&&t.rows[f][h]==="#";o.fillStyle=t.edge;for(let h=0;h<e;h++)for(let f=0;f<n;f++)if(c(f,h))for(const[d,p]of[[1,0],[-1,0],[0,1],[0,-1]])c(f+d,h+p)||o.fillRect((f+d+a)*s,(h+p+a)*s,s,s);o.fillStyle=t.color;for(let h=0;h<e;h++)for(let f=0;f<n;f++)c(f,h)&&o.fillRect((f+a)*s,(h+a)*s,s,s);o.fillStyle="rgba(255,255,255,0.7)";for(let h=0;h<e;h++)for(let f=0;f<n;f++)c(f,h)&&!c(f-1,h)&&!c(f,h-1)&&o.fillRect((f+a)*s,(h+a)*s,s,s);const l=new zs(r);return l.magFilter=be,l.minFilter=be,l.colorSpace=Le,l}function _m(){const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d");t.fillStyle="#ffffff";const e=[[3,0,2],[1,1,6],[0,2,8],[0,3,8],[0,4,8],[0,5,8],[1,6,6],[3,7,2]];for(const[s,a,r]of e)t.fillRect(s*4,a*4,r*4,4);const n=new zs(i);return n.magFilter=be,n.minFilter=be,n}const dr={};function Ao(i){return dr[i]||(dr[i]=i==="puff"?_m():gm(i)),dr[i]}const Es=new Map;function xm(i,t="#ffffff",e="#2a1838"){const n=i+"|"+t+"|"+e;if(Es.has(n))return Es.get(n);const s=document.createElement("canvas"),a=s.getContext("2d"),r='700 72px Oswald, "Arial Black", Impact, sans-serif';a.font=r;const o=Math.ceil(a.measureText(i).width)+28;s.width=o,s.height=100,a.font=r,a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.lineWidth=12,a.strokeStyle=e,a.strokeText(i,o/2,52),a.fillStyle=t,a.fillText(i,o/2,52);const c=new zs(s);return c.colorSpace=Le,c.userData.aspect=o/100,Es.size>300&&Es.clear(),Es.set(n,c),c}const Ds=["#ff4f7b","#ffd93b","#4fd8ff","#7cff6b","#b46bff","#ff9a3b","#ffffff"],gn=new Ee,jc=new Map;class vm{constructor(t){this.scene=t,this.maxP=700;const e=new Ve(1,1,1),n=new re({color:16777215});this.pmesh=new So(e,n,this.maxP),this.pmesh.instanceMatrix.setUsage(qh),this.pmesh.frustumCulled=!1;const s=new Ht;this.parts=[];for(let a=0;a<this.maxP;a++)this.pmesh.setColorAt(a,s.set(16777215)),gn.scale.setScalar(0),gn.updateMatrix(),this.pmesh.setMatrixAt(a,gn.matrix),this.parts.push({active:!1,p:new b,v:new b,r:new on,rv:new b});t.add(this.pmesh),this.pNext=0,this.sprites=[],this.meshFx=[],this.shakeAmt=0,this.shakeOffset=new b}particle(t,e,{color:n="#ffffff",size:s=.15,life:a=.8,grav:r=-14,drag:o=.985,spin:c=8,flat:l=!1,floor:h=!0}){const f=this.pNext;this.pNext=(this.pNext+1)%this.maxP;const d=this.parts[f];d.active=!0,d.p.copy(t),d.v.copy(e),d.life=d.max=a,d.size=s,d.grav=r,d.drag=o,d.flat=l,d.floor=h,d.r.set(Math.random()*6,Math.random()*6,Math.random()*6),d.rv.set((Math.random()-.5)*c,(Math.random()-.5)*c,(Math.random()-.5)*c),this.pmesh.setColorAt(f,new Ht(n)),this.pmesh.instanceColor.needsUpdate=!0}burst(t,{count:e=12,colors:n=["#ffffff"],speed:s=5,up:a=4,size:r=.15,life:o=.8,grav:c=-14,flat:l=!1,spread:h=1}={}){for(let f=0;f<e;f++){const d=Math.random()*Math.PI*2,p=s*(.4+Math.random()*.6),_=new b(Math.cos(d)*p*h,a*(.5+Math.random()),Math.sin(d)*p*h);this.particle(t,_,{color:n[Math.floor(Math.random()*n.length)],size:r*(.6+Math.random()*.8),life:o*(.6+Math.random()*.6),grav:c,flat:l})}}confetti(t,e=40){for(let n=0;n<e;n++){const s=Math.random()*Math.PI*2,a=2+Math.random()*5;this.particle(t,new b(Math.cos(s)*a,5+Math.random()*6,Math.sin(s)*a),{color:Ds[Math.floor(Math.random()*Ds.length)],size:.18,life:1.4+Math.random()*.8,grav:-9,drag:.955,spin:14,flat:!0})}}pop(t,e=["#7cff6b"]){const n=t.clone();n.y+=.9,this.confetti(n,34),this.burst(n,{count:14,colors:e,speed:6,up:6,size:.22,life:.9});for(let s=0;s<5;s++){const a=s/5*Math.PI*2;this.sprite(n,"star",{vel:new b(Math.cos(a)*3,4+Math.random()*2,Math.sin(a)*3),life:.9,scale:.55,grav:-9,spin:6})}this.sprite(n,"puff",{life:.45,scale:1.2,grow:2.4,color:"#ffffff"})}sparkleRing(t,e=1.5,n=10,s="sparkle"){for(let a=0;a<n;a++){const r=a/n*Math.PI*2,o=t.clone().add(new b(Math.cos(r)*e,.5+Math.random(),Math.sin(r)*e));this.sprite(o,s,{vel:new b(0,1.5+Math.random()*2,0),life:.8,scale:.4+Math.random()*.3,grav:0})}}sprite(t,e,{vel:n=new b,life:s=1,scale:a=.5,grav:r=0,spin:o=0,grow:c=0,color:l="#ffffff",depthTest:h=!0,map:f=null,aspect:d=1,fadeIn:p=0}={}){const _=new wa({map:f||Ao(e),color:l,transparent:!0,depthTest:h,depthWrite:!1}),x=new yo(_);return x.position.copy(t),x.scale.set(a*d,a,1),x.renderOrder=h?5:20,this.scene.add(x),this.sprites.push({s:x,v:n.clone(),life:s,max:s,scale:a,grav:r,spin:o,grow:c,aspect:d,fadeIn:p}),x}text(t,e,{color:n="#ffffff",size:s=.6,life:a=.9,vel:r=new b(0,2.4,0),stroke:o="#2a1838"}={}){const c=xm(e,n,o);return this.sprite(t,null,{map:c,vel:r,life:a,scale:s,aspect:c.userData.aspect,depthTest:!1,grav:-1.5})}damage(t,e,{crit:n=!1,color:s}={}){const a=t.clone();a.x+=(Math.random()-.5)*.6,a.y+=1.9+Math.random()*.3;const r=["#ffe14d","#ff8af0","#6be4ff","#9dff6b","#ffa64d"],o=s||(n?"#ffd700":r[Math.floor(Math.random()*r.length)]);this.text(a,(n?"★":"")+"-"+Math.round(e),{color:o,size:n?.95:.65,life:.85,vel:new b((Math.random()-.5)*1.5,3.2,0)})}bonk(t,e=null){const n=t.clone();n.y+=1.1;for(let s=0;s<3;s++){const a=Math.random()*Math.PI*2;this.sprite(n,"star",{vel:new b(Math.cos(a)*2.5,2+Math.random()*2,Math.sin(a)*2.5),life:.45,scale:.4,spin:10})}this.sprite(n,"sparkle",{life:.18,scale:1.1,grow:3}),this.burst(n,{count:5,colors:["#ffffff","#ffe14d"],speed:4,up:2,size:.1,life:.35}),e&&this.text(n.clone().add(new b(0,.7,0)),e,{color:"#ffffff",stroke:"#d65a1e",size:.55,life:.55})}puff(t,e=6,n="#ffffff"){for(let s=0;s<e;s++){const a=Math.random()*Math.PI*2,r=t.clone().add(new b(Math.cos(a)*.3,.2+Math.random()*.4,Math.sin(a)*.3));this.sprite(r,"puff",{vel:new b(Math.cos(a)*1.5,.8,Math.sin(a)*1.5),life:.5+Math.random()*.3,scale:.45,grow:1.2,color:n})}}arc(t,e,n,s,a="#ffffff",r=.18,o=.9){const c=n.toFixed(2)+"|"+s.toFixed(2);let l=jc.get(c);l||(l=new cn(n*.45,n,28,1,-Math.PI/2-s/2,s),jc.set(c,l));const h=new re({color:a,transparent:!0,opacity:.8,side:pe,depthWrite:!1,blending:pr}),f=new Nt,d=new Gt(l,h);d.rotation.x=-Math.PI/2,f.add(d),f.position.set(t.x,o,t.z),f.rotation.y=e,this.scene.add(f),this.meshFx.push({obj:f,mat:h,life:r,max:r,kind:"arc",dispose:null})}ring(t,e,n="#ffffff",s=.5,a=.2){const r=new cn(.85,1,40),o=new re({color:n,transparent:!0,opacity:.9,side:pe,depthWrite:!1}),c=new Gt(r,o);c.rotation.x=-Math.PI/2,c.position.set(t.x,.08,t.z),c.scale.setScalar(e*a),this.scene.add(c),this.meshFx.push({obj:c,mat:o,life:s,max:s,kind:"ring",radius:e,startScale:a,dispose:r})}shake(t){this.shakeAmt=Math.min(1.2,Math.max(this.shakeAmt,t))}update(t){for(let n=0;n<this.maxP;n++){const s=this.parts[n];if(!s.active)continue;if(s.life-=t,s.life<=0){s.active=!1,gn.scale.setScalar(0),gn.updateMatrix(),this.pmesh.setMatrixAt(n,gn.matrix);continue}s.v.y+=s.grav*t,s.v.multiplyScalar(Math.pow(s.drag,t*60)),s.p.addScaledVector(s.v,t),s.floor&&s.p.y<.05&&(s.p.y=.05,s.v.y*=-.35,s.v.x*=.7,s.v.z*=.7),s.r.x+=s.rv.x*t,s.r.y+=s.rv.y*t,s.r.z+=s.rv.z*t;const a=Math.min(1,s.life/(s.max*.4));gn.position.copy(s.p),gn.rotation.copy(s.r);const r=s.size*a;gn.scale.set(r,s.flat?r*.25:r,r),gn.updateMatrix(),this.pmesh.setMatrixAt(n,gn.matrix)}this.pmesh.instanceMatrix.needsUpdate=!0;for(let n=this.sprites.length-1;n>=0;n--){const s=this.sprites[n];if(s.life-=t,s.life<=0){this.scene.remove(s.s),s.s.material.dispose(),this.sprites.splice(n,1);continue}s.v.y+=s.grav*t,s.s.position.addScaledVector(s.v,t);const a=s.life/s.max;s.s.material.opacity=Math.min(1,a*2.5),s.spin&&(s.s.material.rotation+=s.spin*t);const r=s.max-s.life,o=Math.min(1,r/.08),c=s.scale*(1+s.grow*(1-a))*(.5+.5*o);s.s.scale.set(c*s.aspect,c,1)}for(let n=this.meshFx.length-1;n>=0;n--){const s=this.meshFx[n];s.life-=t;const a=Math.max(0,s.life/s.max);if(s.kind==="ring"){const r=s.radius*(s.startScale+(1-s.startScale)*(1-a*a));s.obj.scale.setScalar(r),s.mat.opacity=a}else s.mat.opacity=a*.85,s.obj.scale.setScalar(1+(1-a)*.15);s.life<=0&&(this.scene.remove(s.obj),s.mat.dispose(),s.dispose&&s.dispose.dispose(),this.meshFx.splice(n,1))}this.shakeAmt=Math.max(0,this.shakeAmt-t*2.2);const e=this.shakeAmt*this.shakeAmt*.6;this.shakeOffset.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)}}class Mm{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.musicOn=!1,this.lastPlay={}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.5,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.16,this.musicGain.connect(this.master);const e=this.ctx.sampleRate;this.noiseBuf=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const n=this.noiseBuf.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.5)}tone(t,e,{type:n="square",vol:s=.2,slide:a=null,delay:r=0,out:o=null}={}){if(!this.ctx)return;const c=this.ctx.currentTime+r,l=this.ctx.createOscillator(),h=this.ctx.createGain();l.type=n,l.frequency.setValueAtTime(t,c),a&&l.frequency.exponentialRampToValueAtTime(a,c+e),h.gain.setValueAtTime(s,c),h.gain.exponentialRampToValueAtTime(.001,c+e),l.connect(h),h.connect(o||this.master),l.start(c),l.stop(c+e+.02)}noise(t,{vol:e=.2,freq:n=1200,q:s=1,delay:a=0,type:r="bandpass"}={}){if(!this.ctx)return;const o=this.ctx.currentTime+a,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type=r,l.frequency.value=n,l.Q.value=s;const h=this.ctx.createGain();h.gain.setValueAtTime(e,o),h.gain.exponentialRampToValueAtTime(.001,o+t),c.connect(l),l.connect(h),h.connect(this.master),c.start(o,Math.random()*.5),c.stop(o+t+.02)}play(t){if(!this.ctx||this.muted)return;const e=performance.now(),n={tink:40,bonk:45,pop:50,swing:60}[t]??0;if(!(n&&e-(this.lastPlay[t]||0)<n))switch(this.lastPlay[t]=e,t){case"swing":this.noise(.12,{vol:.12,freq:2200,q:.8});break;case"bonk":this.tone(520,.1,{type:"square",vol:.12,slide:180}),this.noise(.06,{vol:.1,freq:900});break;case"pop":this.tone(300,.18,{type:"triangle",vol:.22,slide:1200}),this.noise(.15,{vol:.12,freq:3e3,q:.5}),this.tone(1200,.08,{type:"sine",vol:.1,delay:.08});break;case"chime":this.tone(880,.12,{type:"sine",vol:.18}),this.tone(1320,.18,{type:"sine",vol:.15,delay:.07});break;case"tink":this.tone(1600+Math.random()*600,.07,{type:"sine",vol:.06});break;case"whoosh":this.noise(.25,{vol:.18,freq:700,q:.6});break;case"hurt":this.tone(440,.18,{type:"triangle",vol:.2,slide:220});break;case"shoot":this.tone(900,.1,{type:"triangle",vol:.12,slide:400});break;case"magic":this.tone(600,.15,{type:"sine",vol:.12,slide:1400});break;case"slam":this.tone(120,.45,{type:"sine",vol:.45,slide:40}),this.noise(.4,{vol:.3,freq:300,q:.5,type:"lowpass"});break;case"warn":this.tone(660,.12,{type:"square",vol:.08}),this.tone(660,.12,{type:"square",vol:.08,delay:.2});break;case"super":[523,659,784,1047,1319].forEach((s,a)=>this.tone(s,.25,{type:"square",vol:.1,delay:a*.06})),this.noise(.6,{vol:.15,freq:4e3,q:.4});break;case"yawn":this.tone(500,.5,{type:"sine",vol:.12,slide:250});break;case"bark":this.tone(700,.08,{type:"square",vol:.1,slide:400});break;case"spawn":this.tone(200,.2,{type:"triangle",vol:.12,slide:500});break;case"wave":[392,523,659].forEach((s,a)=>this.tone(s,.2,{type:"square",vol:.1,delay:a*.1}));break;case"victory":[523,659,784,1047,784,1047,1319].forEach((s,a)=>this.tone(s,a===6?.6:.18,{type:"square",vol:.12,delay:a*.13}));break;case"click":this.tone(800,.05,{type:"square",vol:.08});break}}startMusic(){if(!this.ctx||this.musicOn)return;this.musicOn=!0;const e=60/128/2,n=[[261.6,329.6,392],[196,246.9,293.7],[220,261.6,329.6],[174.6,220,261.6]],s=[784,659,784,880,784,659,587,523,587,659,587,494,523,587,659,523];let a=0,r=this.ctx.currentTime+.1;const o=()=>{if(this.musicOn){for(;r<this.ctx.currentTime+.3;){const c=Math.floor(a/8)%4,l=n[c],h=a%8,f=r-this.ctx.currentTime;if(h%4===0&&this.tone(l[0]/2,e*1.8,{type:"triangle",vol:.35,delay:f,out:this.musicGain}),this.tone(l[h%3]*2,e*.9,{type:"triangle",vol:.12,delay:f,out:this.musicGain}),h%2===0){const d=s[Math.floor(a/2)%s.length];(a>>4)%2===1&&this.tone(d,e*1.6,{type:"square",vol:.05,delay:f,out:this.musicGain})}a++,r+=e}this.musicTimer=setTimeout(o,80)}};o()}stopMusic(){this.musicOn=!1,clearTimeout(this.musicTimer)}}const ft=new Mm;function ym(i){let t=i%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function Sm(i){let t=7;for(let e=0;e<i.length;e++)t=(t*31+i.charCodeAt(e))%1000003;return t+11}function Ne(i,t,e,n,s=0,a=0,r=e,o=e){for(let c=a;c<a+o;c++)for(let l=s;l<s+r;l++)i.fillStyle=n[Math.floor(t()*n.length)],i.fillRect(l,c,1,1)}const Kc=["#5fbf3a","#6fcf44","#58b236","#7bd94e","#4fa82f","#6cc93f"],$c=["#8a5a36","#7a4e2e","#9a6840","#6e4428","#8f6040"],bm=["#8d8d8d","#9a9a9a","#7f7f7f","#a5a5a5","#888888","#939393"];function ha(i,t,e,n,s){Ne(i,t,e,n),i.fillStyle=s,i.fillRect(0,7,e,1),i.fillRect(0,15,e,1),i.fillRect(3,0,1,7),i.fillRect(11,0,1,7),i.fillRect(7,8,1,7),i.fillRect(15,8,1,7)}const Em={noise:(i,t,e)=>Ne(i,t,e,["#ffffff","#f4f4f4","#ebebeb","#f0f0f0","#e2e2e2"]),grass:(i,t,e)=>Ne(i,t,e,Kc),dirt:(i,t,e)=>Ne(i,t,e,$c),grassSide:(i,t,e)=>{Ne(i,t,e,$c);for(let n=0;n<e;n++){const s=3+Math.floor(t()*3);Ne(i,t,e,Kc,n,0,1,s)}},stone:(i,t,e)=>{Ne(i,t,e,bm),i.fillStyle="#6f6f6f";for(let n=0;n<6;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),2,1)},stoneBrick:(i,t,e)=>ha(i,t,e,["#9c9c98","#a8a8a3","#90908c","#b0b0aa"],"#6a6a66"),mossStone:(i,t,e)=>{ha(i,t,e,["#9c9c98","#a8a8a3","#90908c","#b0b0aa"],"#6a6a66");for(let n=0;n<5;n++){const s=Math.floor(t()*e),a=Math.floor(t()*e);Ne(i,t,e,["#5a9a3a","#6fae44","#4d8a32"],s,a,Math.min(3,e-s),Math.min(3,e-a))}},path:(i,t,e)=>{Ne(i,t,e,["#b9b4a6","#aaa596","#c4bfb0","#a09b8c"]),i.fillStyle="#857f70",i.fillRect(0,0,e,1),i.fillRect(0,0,1,e),i.fillRect(8,0,1,8),i.fillRect(0,8,e,1)},wood:(i,t,e)=>{for(let n=0;n<e;n++){const s=["#7a5230","#6b4728","#86603a","#5e3e22"][n%4];for(let a=0;a<e;a++)i.fillStyle=t()<.15?"#4f331c":s,i.fillRect(n,a,1,1)}},plank:(i,t,e)=>{Ne(i,t,e,["#b8874f","#c39257","#ad7d47","#c99c62"]),i.fillStyle="#7d5a30";for(let n=3;n<e;n+=4)i.fillRect(0,n,e,1);i.fillRect(5,0,1,3),i.fillRect(12,4,1,3),i.fillRect(3,8,1,3),i.fillRect(10,12,1,3)},leaves:(i,t,e)=>{Ne(i,t,e,["#3f9a35","#4caf3f","#37882e","#58bf48","#2f7a28"]),i.fillStyle="#25601f";for(let n=0;n<12;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),1,1)},metal:(i,t,e)=>{Ne(i,t,e,["#a7b0ba","#b5bdc6","#9aa3ad","#c1c8cf"]),i.fillStyle="#6c7680",i.fillRect(0,0,e,1),i.fillRect(0,e-1,e,1),i.fillStyle="#e6ebef",[[2,2],[13,2],[2,13],[13,13]].forEach(([n,s])=>i.fillRect(n,s,1,1))},gold:(i,t,e)=>{Ne(i,t,e,["#f4c430","#ffd447","#e8b020","#ffe070"]),i.fillStyle="#fff6b0";for(let n=0;n<6;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),1,1);i.fillStyle="#b8860b",i.fillRect(0,e-1,e,1)},cryptStone:(i,t,e)=>ha(i,t,e,["#6f8588","#7b9294","#63787b","#869c9e"],"#445759"),mossyCrypt:(i,t,e)=>{ha(i,t,e,["#6f8588","#7b9294","#63787b","#869c9e"],"#445759");for(let n=0;n<6;n++){const s=Math.floor(t()*e),a=Math.floor(t()*e);Ne(i,t,e,["#4d9a48","#5fb054","#3f843b"],s,a,Math.min(3,e-s),Math.min(3,e-a))}},turquoiseWater:(i,t,e)=>{Ne(i,t,e,["#32c2d4","#40d2e2","#28b4c8","#52deec"]),i.fillStyle="#b6f8ff";for(let n=0;n<6;n++)i.fillRect(Math.floor(t()*12),Math.floor(t()*e),3,1)},cyanCrystal:(i,t,e)=>{Ne(i,t,e,["#4cf2ff","#7af8ff","#28d2ec","#a6fcff"]),i.fillStyle="#ffffff";for(let n=0;n<5;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),2,1)},barrelWood:(i,t,e)=>{for(let n=0;n<e;n++){const s=["#8c5a32","#7a4d28","#9b673a","#6d4322"][n%4];for(let a=0;a<e;a++)i.fillStyle=a===2||a===13?"#555c66":t()<.14?"#523218":s,i.fillRect(n,a,1,1)}}},ur={};function jl(i){if(ur[i])return ur[i];const t=document.createElement("canvas");t.width=t.height=16;const e=t.getContext("2d");Em[i](e,ym(Sm(i)),16);const n=new zs(t);return n.magFilter=be,n.minFilter=be,n.generateMipmaps=!1,n.colorSpace=Le,ur[i]=n,n}const Vn={};function Dt(i,t={}){const e="t:"+i+JSON.stringify(t);return Vn[e]||(Vn[e]=new Aa({map:jl(i),...t})),Vn[e]}function rt(i,t={}){const e="c:"+i+JSON.stringify(t);if(!Vn[e]){const{glow:n,flat:s,...a}=t,r=new Aa({color:i,map:s?null:jl("noise"),...a});n&&(r.emissive=new Ht(i),r.emissiveIntensity=n),Vn[e]=r}return Vn[e]}function wm(){if(!Vn.grassBlock){const i=Dt("grassSide");Vn.grassBlock=[i,i,Dt("grass"),Dt("dirt"),i,i]}return Vn.grassBlock}const ss=new re({color:16777215});function Ro(i="#5fb4ff",t="#dff3ff"){const e=document.createElement("canvas");e.width=2,e.height=256;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,i),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,2,256);const a=new zs(e);return a.colorSpace=Le,a}const Jc=new Map;function Co(i,t,e){const n=`${i}|${t}|${e}`;let s=Jc.get(n);return s||(s=new Ve(i,t,e),Jc.set(n,s)),s}function g(i,t,e,n,s=0,a=0,r=0,o=null){const c=typeof n=="string"||typeof n=="number"?rt(n):n,l=new Gt(Co(i,t,e),c);return l.position.set(s,a,r),l.castShadow=!0,o&&o.add(l),l}function Q(i=0,t=0,e=0,n=null){const s=new Nt;return s.position.set(i,t,e),n&&n.add(s),s}function en(i,t,e={}){const n=t/2+.005,s=(e.eyeY??.52)*t,a=t*.21,r=t*.22,o=t*(e.eyeTall??.26),c=Q(0,0,0,i);if(e.glowEyes)g(r,o*.8,.03,rt(e.glowEyes,{glow:1.2,flat:!0}),-a,s,n,c),g(r,o*.8,.03,rt(e.glowEyes,{glow:1.2,flat:!0}),a,s,n,c);else{const f=rt(e.eye??"#ffffff",{flat:!0}),d=rt(e.pupil??"#2a2238",{flat:!0});g(r,o,.03,f,-a,s,n,c),g(r,o,.03,f,a,s,n,c),g(r*.55,o*.62,.04,d,-a+r*.15,s-o*.12,n+.005,c),g(r*.55,o*.62,.04,d,a-r*.15,s-o*.12,n+.005,c),g(r*.22,o*.22,.045,rt("#ffffff",{flat:!0}),-a+r*.25,s+o*.02,n+.01,c),g(r*.22,o*.22,.045,rt("#ffffff",{flat:!0}),a-r*.05,s+o*.02,n+.01,c)}const l=rt(e.mouthColor??"#7a2e2e",{flat:!0}),h=(e.mouthY??.24)*t;switch(e.mouth??"smile"){case"smile":g(t*.22,t*.06,.03,l,0,h,n,c),g(t*.06,t*.06,.03,l,-t*.14,h+t*.05,n,c),g(t*.06,t*.06,.03,l,t*.14,h+t*.05,n,c);break;case"grin":g(t*.42,t*.1,.03,l,0,h,n,c),g(t*.1,t*.1,.035,rt("#ff7a9a",{flat:!0}),t*.08,h-t*.06,n+.004,c),g(t*.08,t*.06,.035,rt("#ffffff",{flat:!0}),-t*.1,h+t*.03,n+.004,c);break;case"o":g(t*.12,t*.12,.03,l,0,h,n,c);break}if(e.blush!==!1&&!e.glowEyes){const f=rt(e.blushColor??"#ff9aa8",{flat:!0});g(t*.12,t*.06,.025,f,-t*.34,h+t*.1,n,c),g(t*.12,t*.06,.025,f,t*.34,h+t*.1,n,c)}return c}function hn(i){const t=new Nt,e=Q(0,0,0,t),n=i.headSize??.78,s=i.legH??.55,a=i.bodyH??.62,r=i.bodyW??.66,o=i.limbW??.26,c=Q(-.16,s,0,e);g(o+.02,s,o+.04,i.pants,0,-s/2,0,c),g(o+.04,.14,o+.1,i.shoes,0,-s+.07,.03,c);const l=Q(.16,s,0,e);g(o+.02,s,o+.04,i.pants,0,-s/2,0,l),g(o+.04,.14,o+.1,i.shoes,0,-s+.07,.03,l);const h=Q(0,s,0,e);g(r,a,.4,i.shirt,0,a/2,0,h);const f=s+a,d=Q(0,f,0,e);g(n,n,n,i.skin,0,n/2,0,d),i.face!==!1&&en(d,n,i.face||{});const p=f-.06,_=r/2+o/2+.01,x=Q(-_,p,0,e);g(o-.02,.5,o,i.sleeve??i.shirt,0,-.22,0,x),g(o-.04,.16,o-.02,i.hands??i.skin,0,-.53,0,x);const m=Q(_,p,0,e);g(o-.02,.5,o,i.sleeve??i.shirt,0,-.22,0,m),g(o-.04,.16,o-.02,i.hands??i.skin,0,-.53,0,m);const u=Q(0,-.55,.02,x),A=Q(0,-.55,.02,m);return{root:t,rig:e,head:d,body:h,armL:x,armR:m,legL:c,legR:l,handL:u,handR:A,hs:n,neckY:f,height:f+n}}function Bn(i,t,e,n={}){const s=e?Math.sin(t*11)*.7:0;if(i.legL.rotation.x=s,i.legR.rotation.x=-s,!n.lockArms){const a=n.armBase??0;i.armL.rotation.x=a-s*.7,i.armR.rotation.x=a+s*.7,i.armL.rotation.z=0,i.armR.rotation.z=0}i.rig.position.y=e?Math.abs(Math.sin(t*11))*.07:Math.sin(t*2.2)*.025,i.head.rotation.z=e?Math.sin(t*5.5)*.04:Math.sin(t*1.3)*.03}function as(i,t,e){i.traverse(n=>{!n.isMesh||n.userData.noFlash||(t?(n.userData.origMat||(n.userData.origMat=n.material),n.material=e):n.userData.origMat&&(n.material=n.userData.origMat,n.userData.origMat=null))})}const Cn=(i,t,e)=>i+(t-i)*e,Cs=i=>1-Math.pow(1-Math.min(1,Math.max(0,i)),3);function so(i,t,e,n){i.rig.rotation.y=0,i.armR.rotation.z=0,t===n-1?(i.armR.rotation.x=-1.5,i.armR.rotation.z=.3,i.rig.rotation.y=-Cs(e)*Math.PI*2):t%2===0?i.armR.rotation.x=e<.3?Cn(-.4,-2.9,e/.3):Cn(-2.9,-.5,Cs((e-.3)/.7)):(i.armR.rotation.x=-1.4,i.rig.rotation.y=Cn(1.1,-1.2,Cs(e)))}function Tm(){const i=hn({skin:"#f5c6a0",shirt:"#f3ead8",sleeve:"#f3ead8",pants:"#3e6fb8",shoes:"#7a4a2a",headSize:.82,face:{pupil:"#3a2414"}}),t=i.hs,e="#c8532b";g(t+.06,.18,t+.06,e,0,t+.02,0,i.head),g(t+.06,t*.75,.1,e,0,t*.6,-t/2-.03,i.head),g(.08,t*.45,t*.9,e,-(t/2+.03),t*.72,-.03,i.head),g(.08,t*.45,t*.9,e,t/2+.03,t*.72,-.03,i.head),g(t*.5,.1,.06,e,-.12,t*.94,t/2+.02,i.head);for(const s of[-1,1]){const a=Q(s*(t/2+.08),t*.72,-.08,i.head);g(.14,.14,.14,"#ffd447",0,0,0,a);const r=g(.24,.46,.24,e,s*.14,-.2,0,a);r.rotation.z=s*.45,g(.18,.14,.18,"#d8643a",s*.26,-.44,0,a)}g(t+.08,.1,t+.08,"#5a3a22",0,t*.84,0,i.head);for(const s of[-1,1])g(.26,.22,.08,"#c99a3a",s*.17,t*.86,t/2+.06,i.head),g(.17,.14,.04,rt("#8fe8ff",{glow:.5}),s*.17,t*.86,t/2+.11,i.head);g(.68,.2,.42,"#3e6fb8",0,.1,0,i.body),g(.44,.3,.05,"#3e6fb8",0,.32,.21,i.body);for(const s of[-1,1])g(.08,.34,.44,"#3e6fb8",s*.2,.46,0,i.body),g(.07,.07,.04,"#ffd447",s*.18,.44,.24,i.body);g(.44,.4,.18,"#8a5a32",0,.32,-.29,i.body),g(.18,.18,.04,"#c0c8d0",0,.36,-.39,i.body);const n=Q(0,0,0,i.handR);return n.rotation.x=-.5,g(.13,.13,1.05,Dt("metal"),0,0,.45,n),g(.17,.17,.32,"#e04a3a",0,0,.02,n),g(.66,.18,.24,Dt("metal"),0,0,1.02,n),g(.16,.18,.34,Dt("metal"),-.25,0,1.24,n),g(.16,.18,.34,Dt("metal"),.25,0,1.24,n),i.weapon=n,i}function Am(){const i=hn({skin:"#f2c9a5",shirt:"#c9d2dc",sleeve:"#aeb8c4",pants:"#8a96a4",shoes:"#56606c",hands:"#8a96a4",headSize:.8,face:{pupil:"#1e3a6e"}}),t=i.hs,e=Dt("metal");g(t+.1,.2,t+.1,e,0,t+.02,0,i.head),g(.08,t*.8,t+.1,e,-(t/2+.04),t*.55,0,i.head),g(.08,t*.8,t+.1,e,t/2+.04,t*.55,0,i.head),g(t+.1,t*.85,.08,e,0,t*.55,-(t/2+.04),i.head),g(t+.1,.1,.08,"#2f5fb8",0,t*.88,t/2+.04,i.head),g(.12,.12,.04,rt("#ffd93b",{glow:.4}),0,t*.88,t/2+.1,i.head);for(const a of[-1,1]){const r=g(.06,.34,.26,"#ffffff",a*(t/2+.12),t*.9,-.05,i.head);r.rotation.z=-a*.35}g(.4,.5,.05,"#2f5fb8",0,.28,.21,i.body),g(.14,.14,.03,"#ffd93b",0,.36,.245,i.body),g(.7,.08,.44,"#6b4a2a",0,.06,0,i.body);for(const a of[i.armL,i.armR])g(.34,.16,.36,e,0,0,0,a);const n=Q(0,i.neckY-.05,-.23,i.rig);g(.64,.95,.06,"#2f5fb8",0,-.46,0,n),n.rotation.x=.12,i.cape=n;const s=Q(0,0,0,i.handR);return s.rotation.x=-.5,g(.17,.06,1.3,rt("#e6efff",{glow:.25}),0,0,.95,s),g(.05,.07,1.2,"#9fb6d8",0,0,.92,s),g(.52,.1,.12,"#e8b830",0,0,.28,s),g(.09,.09,.3,"#6b4a2a",0,0,.08,s),g(.14,.14,.14,"#e8b830",0,0,-.1,s),i.weapon=s,i}function Rm(){const i=hn({skin:"#f0c49c",shirt:"#3f8a3a",sleeve:"#3f8a3a",pants:"#6b4a2a",shoes:"#4a3220",hands:"#7a5a3a",headSize:.8,face:{pupil:"#2a5a1e"}}),t=i.hs,e="#2f7a2f";g(t+.1,.2,t+.1,e,0,t+.03,0,i.head),g(.1,t*.9,t+.1,e,-(t/2+.05),t*.5,0,i.head),g(.1,t*.9,t+.1,e,t/2+.05,t*.5,0,i.head),g(t+.1,t,.1,e,0,t*.5,-(t/2+.05),i.head),g(t+.1,.12,.08,e,0,t-.04,t/2+.03,i.head);const n=g(.32,.32,.32,e,0,t*.85,-t/2-.12,i.head);n.rotation.x=.6,g(t*.8,.08,.04,"#7a4a22",0,t*.85,t/2+.02,i.head),g(.68,.08,.42,"#7a4a22",0,.08,0,i.body),g(.1,.1,.04,"#e8b830",0,.08,.22,i.body);const s=Q(.08,.35,-.3,i.body);s.rotation.z=.45,g(.22,.62,.22,"#8a5a2a",0,0,0,s);for(let r=-1;r<=1;r++)g(.04,.2,.04,"#d8c8a0",r*.06,.38,0,s),g(.08,.1,.02,r===0?"#ff5a4a":"#ffffff",r*.06,.46,0,s);const a=Q(0,0,0,i.handL);for(let r=-3;r<=3;r++){const o=r/3,c=g(.08,.08,.24,"#9a6430",0,-.26*(1-o*o),r*.2,a);c.rotation.x=o*.7}return g(.02,.02,1.24,"#f4f4f4",0,.02,0,a),g(.1,.1,.1,"#ffd447",0,-.26,0,a),i.weapon=a,i}function Cm(){const i=hn({skin:"#f0c49c",shirt:"#5b3fa0",sleeve:"#4a3388",pants:"#4a3388",shoes:"#2a2040",hands:"#2a2040",headSize:.8,face:{mouth:"none",blush:!1,pupil:"#3a1a6a"}}),t=i.hs,e="#3a2a6a";g(t+.06,t*.34,t+.06,e,0,t*.86+.02,0,i.head),g(t+.06,t*.36,t+.06,e,0,t*.18-.01,0,i.head),g(.06,t*.4,t+.06,e,-(t/2+.02),t*.52,-0,i.head),g(.06,t*.4,t+.06,e,t/2+.02,t*.52,-0,i.head),g(t+.1,.1,t+.1,"#c0c8d0",0,t*.74,0,i.head),g(.22,.12,.04,Dt("metal"),0,t*.74,t/2+.07,i.head);for(const s of[-1,1]){const a=g(.08,.08,.44,rt("#4ff0ff",{glow:.5}),s*.1,t*.72,-t/2-.24,i.head);a.rotation.y=s*.3,a.rotation.x=-.3}g(.7,.1,.44,"#c09040",0,.12,0,i.body),g(.7,.14,.44,rt("#4ff0ff",{glow:.3}),0,.56,0,i.body);const n=[];for(const s of[i.handL,i.handR]){const a=Q(0,0,0,s);a.rotation.x=-.3,g(.09,.05,.6,rt("#5ff2ff",{glow:.9}),0,0,.42,a),g(.24,.07,.07,"#2a2040",0,0,.1,a),g(.08,.08,.2,"#6b4a8a",0,0,-.02,a),n.push(a)}return i.weapon=n[1],i.daggers=n,i}function Pm(i,t,e,n){if(i.rig.rotation.y=0,i.armL.rotation.z=0,i.armR.rotation.z=0,t===n-1)i.armL.rotation.x=-1.4,i.armR.rotation.x=-1.4,i.armL.rotation.z=-.9,i.armR.rotation.z=.9,i.rig.rotation.y=-Cs(e)*Math.PI*2;else{const s=t%2===0?i.armR:i.armL,a=t%2===0?i.armL:i.armR;s.rotation.x=e<.35?Cn(-.4,-.2,e/.35):Cn(-.2,-1.7,Cs((e-.35)/.65)),a.rotation.x=-.6,i.rig.rotation.y=(t%2===0?-1:1)*.35*Math.sin(e*Math.PI)}}function Lm(){const i="#6b3fa8",t=hn({skin:"#f5cdab",shirt:i,sleeve:i,pants:i,shoes:"#4a2a1a",headSize:.8,face:{pupil:"#5a2a8a"}}),e=t.hs;g(.76,.46,.5,i,0,-.18,0,t.body),g(.78,.06,.52,"#e8b830",0,-.4,0,t.body),g(.7,.08,.44,"#d8442a",0,.12,0,t.body);for(const[o,c]of[[-.2,.35],[.18,.5],[.15,-.15],[-.2,-.25]])g(.08,.08,.03,rt("#ffd93b",{glow:.4}),o,c,.255,t.body);const n="#d8d4f0";g(e+.06,e*.6,.1,n,0,e*.55,-e/2-.03,t.head),g(.08,e*.5,e*.8,n,-(e/2+.03),e*.55,-.05,t.head),g(.08,e*.5,e*.8,n,e/2+.03,e*.55,-.05,t.head),g(e*.9,.1,.06,n,0,e*.86,e/2+.02,t.head);const s="#5a2f9a";g(e+.4,.08,e+.4,s,0,e+.02,0,t.head),g(e*.82,.08,e*.82,"#e8b830",0,e+.1,0,t.head),g(e*.8,.32,e*.8,s,0,e+.26,0,t.head),g(e*.56,.32,e*.56,s,0,e+.54,-.06,t.head);const a=g(.28,.3,.28,s,0,e+.8,-.16,t.head);a.rotation.x=-.4,g(.12,.12,.04,rt("#ffd93b",{glow:.6}),0,e+.28,e*.4+.02,t.head);const r=Q(0,0,0,t.handR);g(.1,1.75,.1,Dt("wood"),0,.28,0,r),g(.26,.36,.26,rt("#ffb03a",{glow:1.1}),0,1.3,0,r),g(.14,.14,.14,rt("#fff2a0",{glow:1.3}),0,1.3,.1,r);for(const o of[-1,1])g(.06,.3,.06,"#e8b830",o*.16,1.2,0,r);return t.weapon=r,t.staff=r,t}function Dm(i,t,e){i.rig.rotation.y=0;const n=e<.4?e/.4:1-(e-.4)*.6;i.armR.rotation.x=Cn(-.2,-1.3,n),i.staff.rotation.x=Cn(0,2.3,n),i.armL.rotation.x=Cn(0,-1,n)}function Im(){const i=Dt("gold"),t=hn({skin:"#e8b48a",shirt:"#e8b830",sleeve:"#d9a520",pants:"#c8961a",shoes:"#8a6a1a",hands:"#c8961a",headSize:.8,bodyW:.72,face:{pupil:"#5a3a10"}}),e=t.hs;g(e+.1,.2,e+.1,i,0,e+.02,0,t.head),g(.08,e*.9,e+.1,i,-(e/2+.04),e*.5,0,t.head),g(.08,e*.9,e+.1,i,e/2+.04,e*.5,0,t.head),g(e+.1,e,.08,i,0,e*.5,-(e/2+.04),t.head),g(e+.1,.12,.08,i,0,e*.86,e/2+.04,t.head),g(.12,.34,.6,"#ff5a4a",0,e+.24,-.05,t.head),g(.24,.24,.04,rt("#ff8a1a",{glow:.5}),0,.36,.22,t.body),g(.76,.1,.44,"#8a5a2a",0,.06,0,t.body);for(const a of[t.armL,t.armR])g(.38,.18,.4,i,0,.02,0,a);const n=Q(0,0,0,t.handR);n.rotation.x=-.5,g(.11,.11,1,Dt("wood"),0,0,.38,n),g(.54,.4,.4,i,0,0,.95,n),g(.58,.3,.3,"#fff0a0",0,0,.95,n),t.weapon=n;const s=Q(-.1,.05,.05,t.handL);g(.08,.82,.64,i,0,0,0,s),g(.04,.32,.32,rt("#ff7a1a",{glow:.4}),-.05,0,0,s);for(const[a,r]of[[.28,0],[-.28,0],[0,.22],[0,-.22]])g(.04,.08,.08,"#ffd93b",-.05,a,r,s);return t.shield=s,t}function Um(i,t,e,n){so(i,t,e,n),i.armL.rotation.x=-.6}function Nm(i,t,e){i.rig.rotation.y=0,i.armL.rotation.x=-1.5,i.armR.rotation.x=-1.5,i.armR.rotation.z=e<.5?Cn(0,-.5,e/.5):Cn(-.5,0,(e-.5)/.5)}const _i=[{id:"knight",name:"Star Knight",weapon:"Star Broadsword",desc:"Brave sword slashes that sparkle!",superName:"Star Blade Nova",superType:"nova",style:"melee",speed:6,range:2.5,arc:2.3,dmg:[13,13,24],times:[.32,.32,.46],color:"#3f7fe0",build:Am,pose:so},{id:"ranger",name:"Forest Ranger",weapon:"Leaf Bow",desc:"Zips arrows from far away!",superName:"Arrow Rain",superType:"rain",style:"ranged",proj:"arrow",speed:6.4,range:14,dmg:[11,11,9],times:[.28,.28,.42],color:"#3f9a3a",build:Rm,pose:Nm},{id:"ninja",name:"Turbo Ninja",weapon:"Energy Daggers",desc:"Super-fast double dagger combos!",superName:"Shadow Dash Flurry",superType:"dash",style:"melee",speed:7,range:2.1,arc:2.2,dmg:[8,8,9,16],times:[.18,.18,.18,.36],color:"#7a4fd0",build:Cm,pose:Pm},{id:"gadget",name:"Gadget Girl",tag:"The Little Girl",weapon:"Mega Wrench",desc:"Bonks baddies with her giant wrench!",superName:"Whirlwind Wrench Spin",superType:"spin",style:"melee",speed:6.2,range:2.4,arc:2.5,dmg:[12,12,22],times:[.3,.3,.45],color:"#e07a3a",build:Tm,pose:so},{id:"mage",name:"Ember Mage",weapon:"Ember Staff",desc:"Casts bouncy fire bolts!",superName:"Meteor Sparkle",superType:"meteor",style:"ranged",proj:"firebolt",speed:5.8,range:14,dmg:[14,14,10],times:[.36,.36,.5],color:"#9a4fd0",build:Lm,pose:Dm},{id:"paladin",name:"Sun Paladin",weapon:"Sun Hammer & Shield",desc:"Tough golden tank. Big BONKS!",superName:"Sun Shield Slam",superType:"shield",style:"melee",speed:5.6,range:2.6,arc:2.5,armor:.7,dmg:[16,16,30],times:[.4,.4,.55],color:"#e8b830",build:Im,pose:Um}];function Kl(i,t,e,n,s,a){const r=[];for(const[o,c]of[[-e,n],[e,n],[-e,-n],[e,-n]]){const l=Q(o,t,c,i);g(.15,t,.15,s,0,-t/2,0,l),a&&g(.16,.06,.18,a,0,-t+.03,.01,l),r.push(l)}return r}function $l(i,t,e){const n=e?Math.sin(t*14)*.7:0;i.legs[0].rotation.x=n,i.legs[3].rotation.x=n,i.legs[1].rotation.x=-n,i.legs[2].rotation.x=-n,i.rig.position.y=e?Math.abs(Math.sin(t*14))*.05:0,i.tail&&(i.tail.rotation.y=Math.sin(t*(e?16:7))*.5),i.head&&(i.head.rotation.x=Math.sin(t*2)*.05)}function zm(){const i=new Nt,t=Q(0,0,0,i),e=.28,n="#d9a04a";g(.5,.42,.8,n,0,e+.2,0,t),g(.4,.06,.6,"#f0d090",0,e,.02,t);const s=Kl(t,e,.16,.26,n,"#f0d090"),a=Q(0,e+.32,.4,t),r=.5;g(r,r,r,n,0,r/2,.05,a);const o=Q(0,0,.05,a);en(o,r,{mouth:"none",eyeY:.62,pupil:"#2a1a0a"}),g(.26,.18,.16,"#f0d090",0,.15,r/2+.12,a),g(.12,.08,.06,"#2a1a1a",0,.22,r/2+.21,a),g(.1,.1,.04,"#ff7a9a",.02,.04,r/2+.17,a);for(const f of[-1,1]){const d=g(.12,.26,.14,"#9a6430",f*.3,r*.62,.02,a);d.rotation.z=f*.25}g(.52,.08,.3,"#e03a3a",0,.02,.05,a),g(.08,.08,.04,rt("#ffd447",{glow:.3}),0,-.04,.22,a);const c=Q(0,e+.36,-.38,t),l=g(.1,.1,.34,n,0,.1,-.12,c);l.rotation.x=.8;const h={root:i,rig:t,legs:s,head:a,tail:c};return h.anim=(f,d)=>$l(h,f,d),h}function Fm(){const i=new Nt,t=Q(0,0,0,i),e=.26,n="#f0a040",s="#c8742a";g(.42,.36,.7,n,0,e+.18,0,t);for(const f of[-.2,0,.2])g(.44,.06,.08,s,0,e+.34,f,t);g(.34,.05,.5,"#fbe0b8",0,e,.02,t);const a=Kl(t,e,.13,.22,n,"#fbe0b8"),r=Q(0,e+.28,.34,t),o=.48;g(o,o,o,n,0,o/2,.04,r);const c=Q(0,0,.04,r);en(c,o,{mouth:"o",mouthY:.22,pupil:"#2a5a1a",eyeTall:.3}),g(.08,.06,.04,"#ff7a9a",0,o*.36,o/2+.06,r);for(const f of[-1,1])g(.14,.16,.1,n,f*.15,o+.06,.02,r),g(.07,.08,.04,"#ffb0c0",f*.15,o+.04,.08,r),g(.16,.02,.02,"#ffffff",f*.3,o*.32,o/2+.06,r);g(.46,.07,.3,"#3a7ae0",0,.02,.04,r),g(.12,.12,.04,rt("#ffd93b",{glow:.6}),0,-.06,.2,r);const l=Q(0,e+.3,-.34,t);g(.1,.1,.24,n,0,.05,-.1,l),g(.1,.32,.1,n,0,.26,-.2,l),g(.11,.12,.11,s,0,.44,-.2,l);const h={root:i,rig:t,legs:a,head:r,tail:l};return h.anim=(f,d)=>$l(h,f,d),h}function Om(){const i=new Nt,t="#8d9289",e="#5aa03a",n=hn({skin:t,shirt:"#7d8279",pants:"#6f746b",shoes:"#5f645b",hands:"#9aa096",headSize:.62,legH:.38,bodyH:.58,bodyW:.86,limbW:.32,face:{glowEyes:"#5ff2d0",mouth:"none"}});g(.7,.12,.66,e,0,.62,0,n.head),g(.3,.2,.08,e,-.1,.3,.22,n.body),g(.36,.14,.38,e,0,.02,0,n.armL),g(.12,.16,.06,"#e85a8a",.12,.7,.2,n.head),n.root.scale.setScalar(.68),i.add(n.root);const s={root:i,rig:n.rig,h:n};return s.anim=(a,r)=>Bn(n,a*.8,r,{lockArms:s.lockArms}),s}function Bm(){const i=new Nt,t=Q(0,.55,0,i),e=Q(0,0,0,t);g(.62,.5,.62,rt("#ff7a1a",{glow:.9}),0,.25,0,e),g(.46,.34,.46,rt("#ffae2a",{glow:1}),0,.64,-.02,e),g(.28,.28,.28,rt("#ffe060",{glow:1.1}),.04,.92,-.04,e);const n=g(.16,.22,.16,rt("#ffe060",{glow:1.1}),-.18,.84,.05,e),s=g(.14,.2,.14,rt("#ff9a2a",{glow:1}),.22,.74,-.1,e);g(.4,.14,.4,rt("#ff4a1a",{glow:.8}),0,-.05,0,e);const a=Q(0,0,0,e);en(a,.62,{pupil:"#4a1400",blushColor:"#ff3a3a",eyeY:.48,mouthY:.2});const r={root:i,rig:t,core:e,tongues:[n,s],fly:!0};return r.anim=o=>{t.position.y=.55+Math.sin(o*3)*.12,e.scale.set(1+Math.sin(o*12)*.04,1+Math.sin(o*9)*.06,1+Math.sin(o*12)*.04),n.position.y=.84+Math.sin(o*10)*.06,s.position.y=.74+Math.sin(o*11+1)*.06},r}function km(){const i=new Nt,t=Q(0,0,0,i),e="#2a2d3e",n=Q(0,.1,0,t);g(.56,.62,.5,e,0,.31,0,n),g(.42,.5,.05,"#f4f6fa",0,.28,.26,n);const s=Q(0,.72,.02,t),a=.5;g(a,a,a,e,0,a/2,0,s),g(a*.8,a*.55,.03,"#f4f6fa",0,a*.45,a/2+.002,s),en(s,a,{mouth:"none",eyeY:.55,pupil:"#1a2a4a"}),g(.18,.1,.16,"#ff9a1a",0,a*.3,a/2+.08,s),g(.6,.1,.54,rt("#3ab0ff"),0,0,0,s),g(.12,.3,.06,"#3ab0ff",.18,-.14,.27,s);const r=[];for(const h of[-1,1]){const f=Q(h*.3,.62,0,t);g(.08,.4,.24,e,h*.03,-.18,0,f),f.rotation.z=h*.2,r.push(f)}const o=[];for(const h of[-1,1])o.push(g(.18,.08,.22,"#ff9a1a",h*.14,.04,.08,t));const c=g(.18,.18,.18,"#ffffff",.04,-.4,.06,r[1]),l={root:i,rig:t,head:s,flippers:r,body:n,ball:c};return l.anim=(h,f)=>{const d=f?Math.sin(h*14):0;t.rotation.z=d*.12,t.position.y=f?Math.abs(d)*.04:0,r[0].rotation.z=-.2-(f?Math.abs(d)*.5:Math.sin(h*2)*.05),r[1].rotation.z=.2+(f?Math.abs(d)*.5:Math.sin(h*2)*.05)},l}function Hm(){const i=new Nt,t=Q(0,.45,0,i),e="#4fbf5a",n="#d4f08a";g(.48,.44,.66,e,0,.22,0,t),g(.36,.3,.05,n,0,.18,.33,t);for(const f of[-.2,.05])g(.1,.1,.12,"#ff9a3a",0,.48,f,t);const s=[];for(const[f,d]of[[-.16,.18],[.16,.18],[-.16,-.18],[.16,-.18]]){const p=Q(f,.04,d,t);g(.14,.22,.14,e,0,-.1,0,p),s.push(p)}const a=Q(0,.36,.34,t),r=.5;g(r,r,r,e,0,r/2,.02,a);const o=Q(0,0,.02,a);en(o,r,{mouth:"smile",eyeY:.6,mouthY:.18,pupil:"#2a4a0a"}),g(.3,.16,.14,e,0,.12,r/2+.08,a);for(const f of[-1,1]){g(.04,.04,.02,"#1a3a1a",f*.07,.16,r/2+.16,a);const d=g(.08,.2,.08,"#fff2c8",f*.14,r+.08,-.06,a);d.rotation.x=-.4}const c=[];for(const f of[-1,1]){const d=Q(f*.22,.42,-.02,t);g(.5,.05,.36,"#3a9a4a",f*.25,0,0,d),g(.4,.04,.28,"#8ae07a",f*.3,-.03,-.04,d),c.push(d)}const l=Q(0,.2,-.32,t);g(.2,.2,.3,e,0,0,-.12,l),g(.14,.14,.26,e,0,.06,-.36,l),g(.12,.12,.08,"#ff9a3a",0,.1,-.52,l);const h={root:i,rig:t,head:a,wings:c,tail:l,legs:s,fly:!0};return h.anim=f=>{t.position.y=.55+Math.sin(f*4)*.1,c[0].rotation.z=.3+Math.sin(f*16)*.6,c[1].rotation.z=-.3-Math.sin(f*16)*.6,l.rotation.y=Math.sin(f*5)*.4;for(const d of s)d.rotation.x=.3},h}const xi=[{id:"dog",name:"Loyal Dog",desc:"Lunge bite with big knockback!",attack:"lunge",range:1.5,cd:1,dmg:10,speed:7.5,power:"Rapid lunges",colors:["#d9a04a","#f0d090"],build:zm},{id:"cat",name:"Star Cat",desc:"Pounces for lucky critical hits!",attack:"pounce",range:1.4,cd:.9,dmg:8,speed:8,power:"Every hit crits",colors:["#f0a040","#fbe0b8"],build:Fm},{id:"golem",name:"Mini Golem",desc:"Ground THUMP hits everyone nearby!",attack:"thump",range:1.8,cd:1.6,dmg:9,speed:5.5,power:"Mega thump",colors:["#8d9289","#5aa03a"],build:Om},{id:"wisp",name:"Blaze Wisp",desc:"Throws flame orbs from range!",attack:"orb",range:7,cd:1.2,dmg:9,speed:6.5,power:"Triple orbs",colors:["#ff7a1a","#ffe060"],build:Bm},{id:"penguin",name:"Frost Penguin",desc:"Snowballs slow enemies down!",attack:"snowball",range:7,cd:1.1,dmg:6,speed:6,power:"Freeze blast",colors:["#ffffff","#3ab0ff"],build:km},{id:"dragon",name:"Baby Dragon",desc:"Short rainbow breath cone!",attack:"breath",range:3.2,cd:1.8,dmg:3,speed:7,power:"Mega rainbow",colors:["#4fbf5a","#d4f08a"],build:Hm}];function Ce(i,t,e){const n=Math.sin(i*12.9898+t*78.233+e*37.719)*43758.5453;return n-Math.floor(n)}const ya=new ee,Qc=new ls,tl=new b,el=new b;function Zi(i,{castShadow:t=!1,receiveShadow:e=!0}={}){var a;const n={};for(const r of i)(n[a=r.t]||(n[a]=[])).push(r);const s=new Nt;for(const[r,o]of Object.entries(n)){const c=r==="grass"?wm():Dt(r),l=new So(Co(1,1,1),c,o.length);o.forEach((h,f)=>{ya.makeTranslation(h.x,h.y,h.z),l.setMatrixAt(f,ya)}),l.castShadow=t,l.receiveShadow=e,s.add(l)}return s}function Jl(i,{castShadow:t=!1}={}){const e=new Aa({color:16777215}),n=new So(Co(1,1,1),e,Math.max(1,i.length)),s=new Ht;return i.forEach((a,r)=>{el.set(a.x,a.y,a.z),Qc.setFromEuler(new on(0,a.ry||0,0)),tl.set(a.sx,a.sy,a.sz),ya.compose(el,Qc,tl),n.setMatrixAt(r,ya),n.setColorAt(r,s.set(a.c))}),n.castShadow=t,n.receiveShadow=!0,n}function Po(i=!1){const t=new Nt;i?(g(.7,1.2,.7,Dt("stoneBrick"),0,.6,0,t),g(.85,.2,.85,Dt("mossStone"),0,1.3,0,t)):(g(.2,1.3,.2,Dt("wood"),0,.65,0,t),g(.34,.2,.34,"#4a3a2a",0,1.35,0,t));const n=Q(0,1.6,0,t),s=g(i?.4:.26,i?.4:.3,i?.4:.26,rt("#ff8a1a",{glow:1.2,flat:!0}),0,0,0,n),a=g(i?.24:.14,i?.3:.2,i?.24:.14,rt("#ffe060",{glow:1.3,flat:!0}),0,i?.22:.15,0,n);return s.castShadow=a.castShadow=!1,{group:t,flame:n}}function nl(i,t=1){const e=new Nt,n=2.6+Math.floor(i()*2)*.6;g(.7,n,.7,Dt("wood"),0,n/2,0,e);const s=Dt("leaves");g(2.8,1.6,2.8,s,0,n+.3,0,e),g(2,1,2,s,0,n+1.4,0,e),g(1,.7,1,s,.3,n+2.1,-.2,e);for(let a=0;a<4;a++){const r=i()*Math.PI*2;g(.8,.8,.8,s,Math.cos(r)*1.4,n+i()*.8,Math.sin(r)*1.4,e)}return i()<.5&&g(.25,.25,.25,"#ff4a5a",1.2,n-.2,.9,e),e.scale.setScalar(t),e}function Lo(i){const t=new Nt,e=rt("#ffffff",{flat:!0}),n=3+Math.floor(i()*4);for(let s=0;s<n;s++){const a=2+i()*3,r=1.5+i()*2.5,o=g(a,.8+i()*.8,r,e,(s-n/2)*1.6+i(),i()*.6,i()*1.5-.75,t);o.castShadow=!1}return t}function Vm(){const i=new Nt,t=Dt("gold");g(2.4,1.2,1.5,t,0,.6,0,i);for(const s of[-.8,.8])g(.22,1.26,1.56,"#8a5a2a",s,.6,0,i);g(2.46,.14,1.56,"#8a5a2a",0,.1,0,i);const e=Q(0,1.2,-.75,i);g(2.4,.55,1.5,t,0,.27,.75,e),g(2,.25,1.2,t,0,.62,.75,e);for(const s of[-.8,.8])g(.22,.86,1.56,"#8a5a2a",s,.4,.75,e);g(.4,.46,.14,"#e6ebef",0,-.05,1.52,e),g(.18,.18,.06,rt("#ff3b5c",{glow:.8}),0,-.05,1.6,e);const n=g(2.2,.1,1.3,rt("#fff2a0",{glow:2,flat:!0}),0,1.15,0,i);return n.visible=!1,{group:i,lid:e,glow:n}}function Do(i,t,e="#cfeaff",n=45,s=110){i.background=t,i.fog=new vo(e,n,s)}function Gm(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}function Wm(i){const e=new ri(128,128),n=new He(34,1,.1,30),s=new Mo;s.add(new Ra("#ffffff","#8ab0d0",1.6));const a=new Ca("#fff4d8",2);a.position.set(3,5,6),s.add(a);const r=document.createElement("canvas");r.width=r.height=128;const o=r.getContext("2d"),c=new Uint8Array(16384*4),l={};function h(f,d,p,_,x){s.background=new Ht(p),s.add(d),n.position.set(..._),n.lookAt(...x),i.setRenderTarget(e),i.render(s,n),i.readRenderTargetPixels(e,0,0,128,128,c),i.setRenderTarget(null),s.remove(d);const m=o.createImageData(128,128);for(let u=0;u<128;u++){const A=(127-u)*128*4,C=u*128*4;m.data.set(c.subarray(A,A+512),C)}o.putImageData(m,0,0),l[f]=r.toDataURL("image/png")}for(const f of _i){const d=f.build();d.root.rotation.y=.25,h("hero:"+f.id,d.root,"#5eb8ff",[0,1.85,2.9],[0,1.48,0])}for(const f of xi){const d=f.build();d.root.rotation.y=.35;const p=f.id==="wisp"||f.id==="dragon"?.9:.62;h("pet:"+f.id,d.root,"#ffd98a",[0,p+.55,2.35],[0,p,0])}return e.dispose(),l}class Xm{constructor(t,e,n){this.canvas=t,this.portraits=e,this.onStart=n,this.heroIdx=3,this.petIdx=0,this.islandId=1,this.time=0,this.active=!1,this.scene=new Mo,Do(this.scene,Ro("#49a8ff","#dff4ff"),"#cfeaff",30,85),this.camera=new He(38,window.innerWidth/window.innerHeight,.5,120),this.camera.position.set(0,5.4,15.6),this.camera.lookAt(0,1.2,.3),this.scene.add(new Ra("#e4f5ff","#6a8a4a",1.45));const s=new Ca("#fff2d6",2.2);s.position.set(-8,16,12),s.castShadow=!0,s.shadow.mapSize.set(1024,1024);const a=s.shadow.camera;a.left=-14,a.right=14,a.top=12,a.bottom=-12,s.shadow.bias=-.001,this.scene.add(s),this.stage=new Nt,this.scene.add(this.stage),this._buildStage(),this._buildRoster(),this._bindUI(),this._updateSelection(!1)}_buildStage(){const t=Gm(777),e=[];for(let s=-8;s<=8;s++)for(let a=-3;a<=0;a++){const r=Math.abs(s)===8;e.push({x:s,y:.5,z:a,t:r?"grass":a===0?"stoneBrick":"path"}),e.push({x:s,y:-.5,z:a,t:r?"dirt":"stoneBrick"}),Math.abs(s)<=7&&e.push({x:s,y:-1.5,z:a,t:"dirt"}),Math.abs(s)<=6&&a>=-2&&e.push({x:s,y:-2.5,z:a,t:"stone"}),Math.abs(s)<=4&&a===-1&&e.push({x:s,y:-3.5,z:a,t:"stone"})}for(let s=-7;s<=7;s++)for(let a=1;a<=4;a++){if(Math.abs(s)===7&&a===4)continue;const r=Math.abs(s)>=6||a===4;e.push({x:s,y:-.5,z:a,t:r?"grass":"mossStone"}),Math.abs(s)<=6&&a<=3&&e.push({x:s,y:-1.5,z:a,t:"dirt"}),Math.abs(s)<=5&&a<=2&&e.push({x:s,y:-2.5,z:a,t:"stone"})}this.stage.add(Zi(e,{castShadow:!1,receiveShadow:!0})),this.torches=[];for(const s of[-1,1]){const a=Po(!0);a.group.position.set(s*7.8,1,.2),this.stage.add(a.group),this.torches.push({flame:a.flame,seed:s*3.1})}this.floaters=[];const n=[[-6.5,4.4,-1.5,"star"],[6.5,4.1,-1.2,"star"],[-7.2,2.8,.2,"heart"],[7.2,3,.4,"heart"],[-3.5,4.6,-2,"heart"],[4.2,4.8,-1.8,"star"]];for(const[s,a,r,o]of n){const c=new wa({map:Ao(o),transparent:!0}),l=new yo(c);l.position.set(s,a,r),l.scale.setScalar(.55),this.stage.add(l),this.floaters.push({sp:l,baseY:a,phase:s+r})}this.clouds=[];for(let s=0;s<10;s++){const a=Lo(t);a.position.set((t()-.5)*44,1+t()*8,-10-t()*18),a.userData.speed=.35+t()*.45,this.scene.add(a),this.clouds.push(a)}}_buildRoster(){this.heroSlots=[],this.petSlots=[],this.pickables=[];const t=2.4;_i.forEach((s,a)=>{const r=(a-(_i.length-1)/2)*t,o=-1.45,c=1,l=new Nt;l.position.set(r,c,o),g(1.5,.22,1.5,Dt("stoneBrick"),0,.11,0,l);const h=new re({color:"#ffd93b",transparent:!0,opacity:0,side:pe}),f=new Gt(new cn(.85,1.06,28),h);f.rotation.x=-Math.PI/2,f.position.y=.24,l.add(f),this.stage.add(l);const d=s.build();d.root.position.set(r,c+.22,o),this.stage.add(d.root);const p=new Gt(new Ve(1.7,2.7,1.7),new re({visible:!1}));p.position.set(r,c+1.35,o),p.userData={row:"hero",index:a},this.stage.add(p),this.pickables.push(p),this.heroSlots.push({def:s,model:d,ped:l,ring:f,ringMat:h,baseY:c+.22,x:r,z:o})});const e=2.15,n=["#e0c286","#f2a944","#9aa096","#ff8a3a","#bfe8ff","#7ac74f"];xi.forEach((s,a)=>{const r=(a-(xi.length-1)/2)*e,o=2.35,c=0,l=new Nt;l.position.set(r,c,o),g(1.4,.26,1.4,rt(n[a]),0,.13,0,l);const h=new re({color:"#6be4ff",transparent:!0,opacity:0,side:pe}),f=new Gt(new cn(.76,.96,28),h);f.rotation.x=-Math.PI/2,f.position.y=.28,l.add(f),this.stage.add(l);const d=s.build();d.root.position.set(r,c+.26,o),this.stage.add(d.root);const p=new Gt(new Ve(1.5,1.9,1.5),new re({visible:!1}));p.position.set(r,c+.95,o),p.userData={row:"pet",index:a},this.stage.add(p),this.pickables.push(p),this.petSlots.push({def:s,model:d,ped:l,ring:f,ringMat:h,baseY:c+.26,x:r,z:o})}),this.heroGlow=new Yc("#ffe79a",10,6),this.stage.add(this.heroGlow),this.petGlow=new Yc("#8ceaff",8,5),this.stage.add(this.petGlow)}_bindUI(){this.ui=document.getElementById("select-ui"),this.labelsEl=document.getElementById("select-labels"),this.heroCard=document.getElementById("hero-card"),this.petCard=document.getElementById("pet-card"),this.startBtn=document.getElementById("start-btn"),this.labelsEl.innerHTML="",this.labelEls=[];for(const[t,e]of[["hero",this.heroSlots],["pet",this.petSlots]])e.forEach((n,s)=>{const a=document.createElement("button");a.className="stage-tag",a.type="button",a.innerHTML=`<span>${n.def.name}</span>${n.def.tag?`<small>(${n.def.tag})</small>`:""}`,a.addEventListener("click",()=>{ft.unlock(),t==="hero"?this.heroIdx=s:this.petIdx=s,this._updateSelection(!0)}),this.labelsEl.appendChild(a),this.labelEls.push({el:a,row:t,idx:s,slot:n})});this.ui.querySelectorAll(".arrow").forEach(t=>{t.addEventListener("click",()=>{ft.unlock();const e=t.dataset.row,n=Number(t.dataset.dir);e==="hero"?this.heroIdx=(this.heroIdx+n+_i.length)%_i.length:this.petIdx=(this.petIdx+n+xi.length)%xi.length,this._updateSelection(!0)})}),this.islandPills=Array.from(document.querySelectorAll("#island-bar .island-pill")),this.islandPills.forEach(t=>{t.addEventListener("click",()=>{ft.unlock();const e=Number(t.dataset.island);if(t.classList.contains("locked")){ft.play("hurt"),t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake");return}this.setIsland(e,!0)})}),this.startBtn.addEventListener("click",()=>{ft.unlock(),ft.play("wave"),this.onStart(_i[this.heroIdx],xi[this.petIdx],this.islandId)}),this.raycaster=new Zl,this.pointer=new Ut,this._onPointerDown=t=>{if(!this.active)return;const e=this.canvas.getBoundingClientRect();this.pointer.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.raycaster.setFromCamera(this.pointer,this.camera);const n=this.raycaster.intersectObjects(this.pickables,!1);if(n.length>0){ft.unlock();const{row:s,index:a}=n[0].object.userData;s==="hero"?this.heroIdx=a:this.petIdx=a,this._updateSelection(!0)}},this.canvas.addEventListener("pointerdown",this._onPointerDown)}_updateSelection(t=!0){t&&ft.play("click");const e=_i[this.heroIdx],n=xi[this.petIdx];this.heroCard.querySelector(".pick-portrait").src=this.portraits["hero:"+e.id],this.heroCard.querySelector(".pick-name").textContent=e.name+(e.tag?` (${e.tag})`:""),this.heroCard.querySelector(".pick-desc").textContent=e.desc,this.heroCard.querySelector(".pick-super").textContent=`★ Super: ${e.superName}`,this.petCard.querySelector(".pick-portrait").src=this.portraits["pet:"+n.id],this.petCard.querySelector(".pick-name").textContent=n.name,this.petCard.querySelector(".pick-desc").textContent=n.desc,this.petCard.querySelector(".pick-super").textContent=`⚡ Boost: ${n.power}`;const s=this.heroSlots[this.heroIdx],a=this.petSlots[this.petIdx];this.heroGlow.position.set(s.x,s.baseY+1.8,s.z+.8),this.petGlow.position.set(a.x,a.baseY+1.2,a.z+.8);for(const r of this.labelEls){const o=r.row==="hero"&&r.idx===this.heroIdx||r.row==="pet"&&r.idx===this.petIdx;r.el.classList.toggle("selected",o)}}setIsland(t,e=!1){this.islandId=t,e&&ft.play("click"),this.islandPills&&this.islandPills.forEach(n=>n.classList.toggle("active",Number(n.dataset.island)===t))}show(){this.active=!0,this.ui.classList.remove("hidden"),this.resize(window.innerWidth,window.innerHeight)}hide(){this.active=!1,this.ui.classList.add("hidden")}resize(t,e){const n=t/Math.max(1,e);this.camera.aspect=n;const s=n<1.15?1.15/Math.max(.5,n):1;this.camera.fov=Math.min(58,36+(s-1)*14),this.camDist=14.8*Math.min(1.55,.88+s*.16),this.camera.updateProjectionMatrix()}update(t){this.time+=t;const e=this.time,n=Math.sin(e*.35)*.14,s=this.camDist||15.2,a=this.camera.aspect<1.15?(this.heroSlots[this.heroIdx].x+this.petSlots[this.petIdx].x)*.32:0;this.panX=(this.panX??0)+(a-(this.panX??0))*Math.min(1,t*6),this.camera.position.set(this.panX+Math.sin(n)*s,5.1+Math.sin(e*.5)*.2,Math.cos(n)*s),this.camera.lookAt(this.panX,1.1,.25),this.heroSlots.forEach((l,h)=>{const f=h===this.heroIdx;Bn(l.model,e+h*.7,f),f?(l.model.root.rotation.y+=t*1.15,l.model.root.scale.lerp(new b(1.16,1.16,1.16),Math.min(1,t*8)),l.ringMat.opacity=.85+Math.sin(e*6)*.15,l.ring.rotation.z=e*1.2):(l.model.root.rotation.y+=(0-l.model.root.rotation.y)*Math.min(1,t*6),l.model.root.scale.lerp(new b(.95,.95,.95),Math.min(1,t*8)),l.ringMat.opacity=0)}),this.petSlots.forEach((l,h)=>{const f=h===this.petIdx;l.model.anim(e+h*.9,f),f?(l.model.root.rotation.y+=t*1.3,l.model.root.scale.lerp(new b(1.18,1.18,1.18),Math.min(1,t*8)),l.ringMat.opacity=.85+Math.sin(e*6)*.15,l.ring.rotation.z=-e*1.4):(l.model.root.rotation.y+=(0-l.model.root.rotation.y)*Math.min(1,t*6),l.model.root.scale.lerp(new b(.94,.94,.94),Math.min(1,t*8)),l.ringMat.opacity=0)});for(const l of this.torches){const h=1+Math.sin(e*14+l.seed)*.14;l.flame.scale.set(h,1+(h-1)*2,h)}for(const l of this.floaters)l.sp.position.y=l.baseY+Math.sin(e*2.3+l.phase)*.22;for(const l of this.clouds)l.position.x+=l.userData.speed*t,l.position.x>26&&(l.position.x=-26);const r=window.innerWidth,o=window.innerHeight,c=new b;for(const l of this.labelEls){const h=l.slot;c.set(h.x,h.baseY-.12,h.z+.82),c.project(this.camera);const f=(c.x*.5+.5)*r,d=(-c.y*.5+.5)*o;l.el.style.transform=`translate(-50%, -50%) translate(${f.toFixed(1)}px, ${d.toFixed(1)}px)`}}}function Ym(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}const Xe={x:0,z:-3},Pe={x:0,z:-44},Qe={x:0,z:-86};function Fn(i,t,e,n,s,a=0,r=1){const o=(i-e)/1.15,c=t-n,l=Math.atan2(c,o),h=s+2.2*Math.sin(l*3+r)+1.2*Math.sin(l*5+r*2)-a;return Math.hypot(o,c)<h}function il(i,t){return Math.abs(i)<=3&&t>=12&&t<=22}function qm(i,t){return Math.abs(i)<=4&&t<=-18&&t>=-30}function Zm(i,t){return Math.abs(i)<=4&&t<=-58&&t>=-71}function jm(i,{mobile:t=!1}={}){const e=Ym(1337),n=new Nt;i.add(n),Do(i,Ro("#4fa8ff","#dff4ff"),"#d6efff",75,195);const s=new Ra("#d8f0ff","#6a8a4a",1.45);i.add(s);const a=new Ca("#fff1d6",2.4);a.position.set(-14,30,12),a.target.position.set(0,0,-2),a.castShadow=!0,a.shadow.mapSize.set(t?1024:2048,t?1024:2048);const r=a.shadow.camera;r.left=-32,r.right=32,r.top=32,r.bottom=-32,r.near=1,r.far=90,a.shadow.bias=-8e-4,a.shadow.normalBias=.03,i.add(a,a.target);const o=new Set,c=new Set,l=[],h=[],f=(w,U)=>w+","+U;for(let w=-28;w<=28;w++)for(let U=-108;U<=24;U++){const W=Fn(w,U,Xe.x,Xe.z,19,0,1),$=Fn(w,U,Pe.x,Pe.z,17.5,0,2.7),st=Fn(w,U,Qe.x,Qe.z,18.5,0,4.3),Pt=il(w,U),j=qm(w,U),J=Zm(w,U);if(!W&&!$&&!st&&!Pt&&!j&&!J)continue;o.add(f(w,U));const ct=Math.hypot(w-Xe.x,U-Xe.z),lt=Math.hypot(w-Pe.x,U-Pe.z),bt=Math.hypot(w-Qe.x,U-Qe.z);let At="grass";const Vt=j||J||Pt||ct<9||lt<9.5||bt<11.2||Math.abs(w)<=2&&U<=22&&U>=-98||Math.abs(U-Xe.z)<=1&&Math.abs(w)<16||Math.abs(U-Pe.z)<=1&&Math.abs(w)<15||Math.abs(U-Qe.z)<=1&&Math.abs(w)<16;j||J?(At=Math.abs(w)===4?"stoneBrick":Ce(w,2,U)<.25?"mossStone":"path",c.add(f(w,U))):Vt&&Ce(w,0,U)>.05&&(st&&Math.abs(bt-9.8)<.95?At="gold":$&&Math.abs(lt-8.2)<.85?At="metal":At=Ce(w,1,U)<.28?"mossStone":"path",c.add(f(w,U))),l.push({x:w,y:-.5,z:U,t:At});const oe=W||$||st,Xt=oe?7:2;for(let Wt=1;Wt<=Xt;Wt++){let F=!1;if(W?F=Fn(w,U,Xe.x,Xe.z,19,Wt*2.5+Ce(w,Wt,U)*1.6,1):$?F=Fn(w,U,Pe.x,Pe.z,17.5,Wt*2.5+Ce(w,Wt,U)*1.6,2.7):st?F=Fn(w,U,Qe.x,Qe.z,18.5,Wt*2.5+Ce(w,Wt,U)*1.6,4.3):F=Wt<=(j||J?1:2),!F)break;const Ge=j||J?"stoneBrick":Wt===1||Wt<4&&Ce(w,Wt,U)<.5?"dirt":"stone";l.push({x:w,y:-.5-Wt,z:U,t:Ge})}if(oe&&Ce(w,5,U)<.14&&(W&&!Fn(w,U,Xe.x,Xe.z,19,1.4,1)||$&&!Fn(w,U,Pe.x,Pe.z,17.5,1.4,2.7)||st&&!Fn(w,U,Qe.x,Qe.z,18.5,1.4,4.3))){const F=1.4+Ce(w,6,U)*3.2;h.push({x:w,y:-1-F/2,z:U,sx:.16,sy:F,sz:.16,c:"#3f8a2f"})}}n.add(Zi(l));const d=[],p=[];for(let w=0;w<8;w++){const U=w/8*Math.PI*2+.39,W=Math.round(Xe.x+Math.cos(U)*12.2),$=Math.round(Xe.z+Math.sin(U)*12.2);if(Math.abs(W)<=4||Math.abs($-Xe.z)<=2)continue;const st=1+Math.floor(Ce(w,2,3)*3);for(let Pt=0;Pt<st;Pt++)p.push({x:W,y:.5+Pt,z:$,t:Pt===st-1?"mossStone":"stoneBrick"});d.push({x:W,z:$,r:.72})}for(const w of[-3,3]){for(let U=0;U<4;U++)p.push({x:w,y:.5+U,z:17,t:U===1?"mossStone":"stoneBrick"});d.push({x:w,z:17,r:.7})}for(let w=-3;w<=3;w++)p.push({x:w,y:4.5,z:17,t:"stoneBrick"});g(2,1.1,.06,"#d65a1e",0,3.4,17.45,n).castShadow=!1,g(.6,.6,.07,"#f4b956",0,3.45,17.47,n).castShadow=!1;for(const w of[-20,-28,-60,-68])for(const U of[-4,4])p.push({x:U,y:.5,z:w,t:"stoneBrick"}),p.push({x:U,y:1.5,z:w,t:w<-50?"gold":"mossStone"}),d.push({x:U,z:w,r:.6});for(const[w,U]of[[-30,"#3668c4"],[-71,"#6a38b8"]]){for(const W of[-4,4]){for(let $=0;$<4;$++)p.push({x:W,y:.5+$,z:w,t:$===3?"gold":"stoneBrick"});d.push({x:W,z:w,r:.7})}for(let W=-4;W<=4;W++)p.push({x:W,y:4.5,z:w,t:w<-50?"gold":"stoneBrick"});g(2.4,1.2,.08,U,0,3.4,w+.45,n).castShadow=!1,g(.7,.7,.1,"#ffd93b",0,3.45,w+.48,n).castShadow=!1}for(let w=0;w<8;w++){const U=w/8*Math.PI*2+.39,W=Math.round(Pe.x+Math.cos(U)*12.2),$=Math.round(Pe.z+Math.sin(U)*12.2);if(!(Math.abs(W)<=4||Math.abs($-Pe.z)<=2)){for(let st=0;st<2;st++)p.push({x:W,y:.5+st,z:$,t:st===1?"metal":"stoneBrick"});d.push({x:W,z:$,r:.72})}}const _=[];for(const[w,U,W]of[[-6,Pe.z-3.5,2],[6.2,Pe.z+3.5,1.8],[0,Pe.z,2.8]]){const $=new Nt;$.position.set(w,.03,U);for(let st=0;st<3;st++){const Pt=g(W,.06,W,st%2?"#b88830":"#d8a642",0,0,0,$);Pt.rotation.y=st*Math.PI/6,Pt.castShadow=!1}g(W*.4,.08,W*.4,"#4a4e5a",0,.01,0,$).castShadow=!1,n.add($),_.push($)}for(let w=0;w<8;w++){const U=w/8*Math.PI*2+.39,W=Math.round(Qe.x+Math.cos(U)*13.5),$=Math.round(Qe.z+Math.sin(U)*13.5);if(!(Math.abs(W)<=4)){for(let st=0;st<3;st++)p.push({x:W,y:.5+st,z:$,t:st===2?"gold":"stoneBrick"});d.push({x:W,z:$,r:.72})}}n.add(Zi(p,{castShadow:!0}));const x=[[-16,-9],[16,-9],[-14,9],[15,8],[-19,-2],[19,-3],[-12,13],[12,13],[-15,-38],[15,-38],[-16,-50],[16,-50],[-13,-34],[13,-54],[-17,-80],[17,-80],[-17,-92],[17,-92],[-10,-99],[10,-99],[0,-101]];for(const[w,U]of x){if(!o.has(f(w,U))||c.has(f(w,U)))continue;const W=nl(e,1+e()*.25);W.position.set(w,0,U),W.rotation.y=Math.floor(e()*4)*(Math.PI/2),n.add(W),d.push({x:w,z:U,r:.8})}const m=[],u=[[-3.5,13,!1],[3.5,13,!1],[-8.5,-11,!1],[8.5,-11,!1],[-9,4,!1],[9,4,!1],[-3.6,-24,!1],[3.6,-24,!1],[-9,-37,!0],[9,-37,!0],[-9,-51,!0],[9,-51,!0],[-3.6,-64,!1],[3.6,-64,!1],[-10,-77,!0],[10,-77,!0],[-10,-95,!0],[10,-95,!0]];for(const[w,U,W]of u){const $=Po(W);$.group.position.set(w,0,U),n.add($.group),d.push({x:w,z:U,r:W?.45:.32}),m.push({flame:$.flame,seed:e()*10})}const A=["#ff4f6b","#ffd93b","#ff8af0","#6bbcff","#ffffff","#ff9a3b"],C=(w,U)=>d.some(W=>Math.hypot(W.x-w,W.z-U)<W.r+.5);for(let w=0;w<1100;w++){const U=Math.round((e()-.5)*52),W=Math.round(-106+e()*128);if(!o.has(f(U,W))||c.has(f(U,W))||il(U,W))continue;const $=U+(e()-.5)*.7,st=W+(e()-.5)*.7;if(C($,st))continue;const Pt=e();if(Pt<.34){const j=A[Math.floor(e()*A.length)];h.push({x:$,y:.15,z:st,sx:.06,sy:.3,sz:.06,c:"#3a8a2a"}),h.push({x:$,y:.34,z:st,sx:.18,sy:.12,sz:.18,c:j,ry:e()}),h.push({x:$,y:.34,z:st,sx:.08,sy:.13,sz:.08,c:"#ffe14d"})}else if(Pt<.9)for(let j=0;j<2;j++){const J=.18+e()*.22;h.push({x:$+(e()-.5)*.28,y:J/2,z:st+(e()-.5)*.28,sx:.08,sy:J,sz:.08,c:e()<.5?"#4caf3f":"#6fcf44"})}else h.push({x:$,y:.12,z:st,sx:.08,sy:.24,sz:.08,c:"#f4efe1"}),h.push({x:$,y:.28,z:st,sx:.28,sy:.12,sz:.28,c:"#e83a3a"})}n.add(Jl(h));const E=[[-46,-6,-12],[48,-8,-42],[-45,-7,-76],[46,-5,-92],[0,-10,-128]];for(const[w,U,W]of E){const $=[];for(let j=-4;j<=4;j++)for(let J=-4;J<=4;J++)if(!(Math.hypot(j,J)>4.2)){$.push({x:j,y:-.5,z:J,t:"grass"});for(let ct=1;ct<5;ct++)Math.hypot(j,J)<4.2-ct&&$.push({x:j,y:-.5-ct,z:J,t:ct===1?"dirt":"stone"})}const st=Zi($,{receiveShadow:!1});st.position.set(w,U,W);const Pt=nl(e,.95);Pt.position.set(1,0,-1),st.add(Pt),n.add(st)}const V=[];for(let w=0;w<24;w++){const U=Lo(e);U.position.set((e()-.5)*110,-14+e()*8,-115+e()*140),U.userData.speed=.4+e()*.6,n.add(U),V.push(U)}const L=(w,U)=>o.has(f(Math.round(w),Math.round(U))),D=(w,U,W)=>{for(const $ of d)if(Math.hypot($.x-w,$.z-U)<$.r+W)return!0;return!1},N=(w,U,W=.4)=>L(w-W,U-W)&&L(w+W,U-W)&&L(w-W,U+W)&&L(w+W,U+W),S=w=>w.filter(([U,W])=>N(U,W,.7)&&!D(U,W,.7)).map(([U,W])=>new b(U,0,W)),M=[{name:"ZONE 1 · MOSSY RUINS",center:new b(Xe.x,0,Xe.z),checkpoint:new b(0,0,19),bossSpawn:new b(0,0,-6),spawns:S([[-9,-11],[9,-11],[-12,-3],[12,-3],[0,-13],[-10,4],[10,4],[-5,-9],[5,-9]])},{name:"ZONE 2 · CLOCKWORK COURTYARD",center:new b(Pe.x,0,Pe.z),checkpoint:new b(0,0,-25),bossSpawn:new b(0,0,-47),spawns:S([[-9,-39],[9,-39],[-11,-45],[11,-45],[-8,-51],[8,-51],[0,-52],[-6,-44],[6,-44]])},{name:"ZONE 3 · SUN CROWN ARENA",center:new b(Qe.x,0,Qe.z),checkpoint:new b(0,0,-65),bossSpawn:new b(0,0,-89),spawns:S([[-10,-81],[10,-81],[-12,-87],[12,-87],[-9,-93],[9,-93],[0,-94]])}],P=[{zMin:-31,zMax:-17,centerX:0},{zMin:-72,zMax:-57,centerX:0}];let X=!1;const R=new Nt;R.visible=!1;const I=[];for(let w=-104;w>=-118;w--)for(let U=-3;U<=3;U++)I.push({x:U,y:-.5,z:w,t:Math.abs(U)===3?"cyanCrystal":"mossyCrypt"});R.add(Zi(I));const H=new re({color:"#4cf8ff",transparent:!0,opacity:.78,side:pe}),k=new Gt(new cn(1.5,2.3,32),H);k.rotation.x=-Math.PI/2,k.position.set(0,.14,-115),R.add(k);for(const w of[-3,3])g(.9,3.6,.9,Dt("mossyCrypt"),w,1.8,-116,R),g(.5,.8,.5,rt("#4cf8ff",{glow:1.4}),w,4,-116,R);g(7.2,.9,.9,Dt("mossyCrypt"),0,4,-116,R),n.add(R);const Z=()=>{if(!X){X=!0,R.visible=!0;for(let w=-104;w>=-118;w--)for(let U=-3;U<=3;U++)o.add(f(U,w))}};return{id:1,title:"ISLAND 1/6 - MOSSY RUINS",root:n,colliders:d,walkable:N,isLand:L,isWater:()=>!1,hitsCollider:D,entrance:M[0].checkpoint.clone(),zones:M,bridges:P,spawnPoints:M[0].spawns,bossSpawn:M[0].bossSpawn,chestPos:M[2].center.clone(),bounds:{minX:-28,maxX:28,minZ:-110,maxZ:26},unlockNextBridge:Z,isOnNextPortal:w=>X&&w.z<=-112&&Math.abs(w.x)<=3.5,update(w,U,W=null){X&&(k.rotation.z=U*1.4,k.scale.setScalar(1+Math.sin(U*5)*.12)),W&&(a.target.position.set(W.x,0,W.z),a.position.set(W.x-14,30,W.z+12),a.target.updateMatrixWorld());for(const $ of m){const st=1+Math.sin(U*13+$.seed)*.12+Math.sin(U*7.3+$.seed*2)*.08;$.flame.scale.set(st,1+(st-1)*2,st)}for(let $=0;$<_.length;$++)_[$].rotation.y+=w*($%2===0?.55:-.75);for(const $ of V)$.position.x+=$.userData.speed*w,$.position.x>65&&($.position.x=-65)}}}function Km(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}const xe={x:0,z:-4,r:20,seed:.6},Me={x:0,z:-53,r:19,seed:2.1},me={x:0,z:-103,r:21,seed:4},As=[xe,Me,me];function Oe(i,t,e,n=0){const s=(i-e.x)/1.12,a=t-e.z,r=Math.atan2(a,s),o=e.r+1.6*Math.sin(r*4+e.seed)+1*Math.cos(r*6-e.seed)-n;return Math.hypot(s,a)<o}function sl(i,t){return Math.abs(i)<=4&&t>=14&&t<=27}function $m(i,t){return Math.abs(i)<=4&&t<=-22&&t>=-36}function Jm(i,t){return Math.abs(i)<=4&&t<=-70&&t>=-84}function al(i,t){if(Math.abs(i)<=3)return!1;for(const e of As){if(!Oe(i,t,e,.8))continue;if(Math.hypot(i-e.x,t-e.z)<6.8)return!1;const s=t-e.z,a=Math.abs(s)<=2&&Math.abs(i)>=7,r=Math.abs(i+11)<=2&&Math.abs(s)<=13,o=Math.abs(i-11)<=2&&Math.abs(s)<=13;if(!a&&!r&&!o)continue;const c=Math.abs(i)%4===0&&Math.abs(s)<=1,l=Math.abs(s)%5===0&&(Math.abs(i+11)<=1||Math.abs(i-11)<=1);return!(c||l)}return!1}function rl(i,t=1){const e=new Nt,n=rt("#4cf2ff",{glow:1.1}),s=rt("#a8fcff",{glow:1.4}),a=4+Math.floor(i()*3);for(let r=0;r<a;r++){const o=r/a*Math.PI*2+i()*.4,c=(.9+i()*1.4)*t,l=(.28+i()*.22)*t,h=g(l,c,l,r%2===0?n:s,Math.cos(o)*.32*t,c*.45,Math.sin(o)*.32*t,e);h.rotation.z=-Math.cos(o)*(.18+i()*.2),h.rotation.x=Math.sin(o)*(.18+i()*.2),h.rotation.y=i()*Math.PI}return e}function ol(i=5,t=4,e=!1,n=!1){const s=new Nt,a=Dt("cryptStone"),r=Dt("mossyCrypt"),o=Math.floor(i/2);for(let c=0;c<t;c++)g(1,1,1,c%2===0?r:a,-o,.5+c,0,s),(!e||c<t-1)&&g(1,1,1,c%2===1?r:a,o,.5+c,0,s);for(let c=-o;c<=o;c++){if(e&&c>=o-1)continue;const l=n&&Math.abs(c)<=1?Dt("cyanCrystal"):(c+o)%2===0?r:a;g(1,1,1,l,c,.5+t,0,s)}return g(.24,1.3,.16,"#4fa044",-o+.45,t-.5,.55,s),g(.22,.9,.16,"#5ab84c",-.4,t-.1,.55,s),s}function Qm(i,{mobile:t=!1}={}){const e=Km(2026),n=new Nt;i.add(n),Do(i,Ro("#3b8ed6","#a8ebff"),"#9ce2fa",80,215);const s=new Ra("#c8f6ff","#3a6c68",1.45);i.add(s);const a=new Ca("#e8f8ff",2.25);a.position.set(-14,30,14),a.target.position.set(0,0,xe.z),a.castShadow=!0,a.shadow.mapSize.set(t?1024:2048,t?1024:2048);const r=a.shadow.camera;r.left=-34,r.right=34,r.top=34,r.bottom=-34,r.near=1,r.far=95,a.shadow.bias=-8e-4,a.shadow.normalBias=.03,i.add(a,a.target);const o=new Set,c=new Set,l=[],h=[],f=(R,I)=>R+","+I;for(let R=-26;R<=26;R++)for(let I=-128;I<=28;I++){const H=Oe(R,I,xe),k=Oe(R,I,Me),Z=Oe(R,I,me),w=sl(R,I),U=$m(R,I),W=Jm(R,I);if(!H&&!k&&!Z&&!w&&!U&&!W)continue;o.add(f(R,I));const $=w||U||W,st=H||k||Z,Pt=st&&!$&&al(R,I);if(Pt)c.add(f(R,I)),l.push({x:R,y:-.78,z:I,t:"turquoiseWater"}),l.push({x:R,y:-1.5,z:I,t:"cryptStone"});else{const J=Math.hypot(R-xe.x,I-xe.z),ct=Math.hypot(R-Me.x,I-Me.z),lt=Math.hypot(R-me.x,I-me.z);let bt="cryptStone";$?bt=Math.abs(R)===4?"mossyCrypt":Math.abs(R)===0&&Math.abs(I)%3===0?"cyanCrystal":"cryptStone":H&&Math.abs(J-6.4)<.85||k&&Math.abs(ct-6.6)<.85||Z&&Math.abs(lt-8.2)<.95?bt=Ce(R,2,I)<.65?"cyanCrystal":"mossyCrypt":Ce(R,1,I)<.42?bt="mossyCrypt":(H&&!Oe(R,I,xe,2.2)||k&&!Oe(R,I,Me,2.2)||Z&&!Oe(R,I,me,2.2))&&Ce(R,3,I)<.55&&(bt="grass"),l.push({x:R,y:-.5,z:I,t:bt})}const j=st?5:2;for(let J=Pt?2:1;J<=j;J++){let ct=!1;if(H?ct=Oe(R,I,xe,J*3.4+Ce(R,J,I)*1.4):k?ct=Oe(R,I,Me,J*3.4+Ce(R,J,I)*1.4):Z?ct=Oe(R,I,me,J*3.4+Ce(R,J,I)*1.4):ct=J<=1,!ct)break;l.push({x:R,y:-.5-J,z:I,t:J===1?"dirt":"cryptStone"})}if(st&&Ce(R,5,I)<.13&&(H&&!Oe(R,I,xe,1.4)||k&&!Oe(R,I,Me,1.4)||Z&&!Oe(R,I,me,1.4))){const ct=1.4+Ce(R,6,I)*3.2;h.push({x:R,y:-1-ct/2,z:I,sx:.16,sy:ct,sz:.16,c:"#3f8a42"})}}n.add(Zi(l));const d=[],p=new re({color:"#54e8f8",transparent:!0,opacity:.78}),_=new re({color:"#e0ffff",transparent:!0,opacity:.88}),x=[[-21.8,xe.z,4.2,0],[21.8,xe.z,4.2,0],[-20.8,Me.z,4.2,0],[20.8,Me.z,4.2,0],[-22.8,me.z,4.6,0],[22.8,me.z,4.6,0],[-11,me.z-19.5,4,Math.PI/2],[11,me.z-19.5,4,Math.PI/2]];for(const[R,I,H,k]of x){const Z=Q(R,-.4,I,n);Z.rotation.y=k;const w=new Gt(new Ve(.42,13,H),p);w.position.y=-6.5,Z.add(w);const U=new Gt(new Ve(.56,.35,H+.2),_);U.position.y=-.15,Z.add(U);const W=[];for(let $=0;$<4;$++){const st=new Gt(new Ve(.5,1.4+e()*1.2,.45),_);st.position.set(0,-e()*12,(e()-.5)*(H-.8)),Z.add(st),W.push({m:st,speed:5.5+e()*3.5})}d.push({strips:W})}const m=[];for(const[R,I]of[[16,!1],[-35,!0],[-83,!0]]){const H=ol(9,4,!1,I);H.position.set(0,0,R),n.add(H),m.push({x:-4,z:R,r:.7},{x:4,z:R,r:.7})}for(const R of As)for(const[I,H,k,Z]of[[-15,-12,.5,!0],[15,-12,-.5,!1],[-15,9,-.4,!1],[15,9,.4,!0]]){const w=R.x+I,U=R.z+H;if(!Oe(w,U,R,2))continue;const W=ol(5,4,Z,R===me);W.position.set(w,0,U),W.rotation.y=k,n.add(W);const $=Math.cos(k)*2,st=-Math.sin(k)*2;m.push({x:w-$,z:U-st,r:.7},{x:w+$,z:U+st,r:.7})}for(const R of As){const I=[[-8,-11,1.2],[8,-11,1.2],[-8,8,1.15],[8,8,1.15],[-16,-4,1.35],[16,-4,1.35]];for(const[H,k,Z]of I){const w=R.x+H,U=R.z+k;if(!Oe(w,U,R,1.5)||al(Math.round(w),Math.round(U)))continue;const W=rl(e,Z*(R===me?1.18:1));W.position.set(w,0,U),n.add(W),m.push({x:w,z:U,r:.75*Z})}}const u=[],A=[[-3.6,22,!1],[3.6,22,!1],[-3.6,-29,!1],[3.6,-29,!1],[-3.6,-77,!1],[3.6,-77,!1]];for(const R of As)A.push([-7,R.z+5,!0],[7,R.z+5,!0],[-7,R.z-5,!0],[7,R.z-5,!0]);for(const[R,I,H]of A){const k=Po(H);k.group.position.set(R,0,I),n.add(k.group),m.push({x:R,z:I,r:H?.45:.32}),u.push({flame:k.flame,seed:e()*10})}const C=(R,I)=>m.some(H=>Math.hypot(H.x-R,H.z-I)<H.r+.5);for(let R=0;R<650;R++){const I=Math.round((e()-.5)*46),H=Math.round(-124+e()*144);if(!o.has(f(I,H))||c.has(f(I,H))||sl(I,H))continue;const k=I+(e()-.5)*.65,Z=H+(e()-.5)*.65;if(!C(k,Z))if(e()<.76){const w=.16+e()*.22;h.push({x:k,y:w/2,z:Z,sx:.12,sy:w,sz:.12,c:e()<.5?"#4ca848":"#64bf58"})}else h.push({x:k,y:.14,z:Z,sx:.14,sy:.28,sz:.14,c:"#54f0ff",ry:e()*3})}n.add(Jl(h));const E=[];for(const R of As)for(const[I,H,k]of[[-29,-1,5],[29,-2,-6],[-26,0,-14],[27,-1,10]]){const Z=new Nt;if(g(2.2,1.2,2.2,Dt("mossyCrypt"),0,0,0,Z),g(1.5,1,1.5,Dt("dirt"),0,-1,0,Z),e()<.55){const w=rl(e,.65);w.position.y=.6,Z.add(w)}Z.position.set(R.x+I,H,R.z+k),n.add(Z),E.push({g:Z,baseY:H,phase:e()*6})}const V=[];for(let R=0;R<24;R++){const I=Lo(e);I.position.set((e()-.5)*120,-14+e()*7.5,-135+e()*165),I.userData.speed=.35+e()*.55,n.add(I),V.push(I)}const L=(R,I)=>o.has(f(Math.round(R),Math.round(I))),D=(R,I)=>c.has(f(Math.round(R),Math.round(I))),N=(R,I,H)=>{for(const k of m)if(Math.hypot(k.x-R,k.z-I)<k.r+H)return!0;return!1},S=(R,I,H=.4)=>L(R-H,I-H)&&L(R+H,I-H)&&L(R-H,I+H)&&L(R+H,I+H),M=R=>R.filter(([I,H])=>S(I,H,.7)&&!N(I,H,.7)).map(([I,H])=>new b(I,0,H)),P=[{name:"SUNKEN CRYPT · TIDEPOOL COURTYARD",center:new b(xe.x,0,xe.z),checkpoint:new b(0,0,23),bossSpawn:new b(0,0,xe.z-4),spawns:M([[-10,xe.z-9],[10,xe.z-9],[-13,xe.z],[13,xe.z],[-9,xe.z+7],[9,xe.z+7],[0,xe.z-12]])},{name:"SUNKEN CRYPT · CRYSTAL SANCTUM",center:new b(Me.x,0,Me.z),checkpoint:new b(0,0,-29),bossSpawn:new b(0,0,Me.z-4),spawns:M([[-10,Me.z-9],[10,Me.z-9],[-13,Me.z],[13,Me.z],[-9,Me.z+7],[9,Me.z+7],[0,Me.z-12]])},{name:"SUNKEN CRYPT · TITAN'S ABYSS",center:new b(me.x,0,me.z),checkpoint:new b(0,0,-77),bossSpawn:new b(0,0,me.z-5),spawns:M([[-11,me.z-10],[11,me.z-10],[-14,me.z],[14,me.z],[-10,me.z+8],[10,me.z+8],[0,me.z-14]])}],X=[{zMin:13,zMax:27,centerX:0},{zMin:-37,zMax:-21,centerX:0},{zMin:-85,zMax:-69,centerX:0}];return{id:2,title:"ISLAND 2/6 - SUNKEN CRYPT",root:n,colliders:m,walkable:S,isLand:L,isWater:D,hitsCollider:N,entrance:P[0].checkpoint.clone(),zones:P,bridges:X,spawnPoints:P[0].spawns,bossSpawn:P[0].bossSpawn,chestPos:P[2].center.clone(),bounds:{minX:-26,maxX:26,minZ:-128,maxZ:28},update(R,I,H=null){H&&(a.target.position.set(H.x,0,H.z),a.position.set(H.x-14,30,H.z+14),a.target.updateMatrixWorld());for(const k of u){const Z=1+Math.sin(I*13+k.seed)*.12+Math.sin(I*7.3+k.seed*2)*.08;k.flame.scale.set(Z,1+(Z-1)*2,Z)}for(const k of d)for(const Z of k.strips)Z.m.position.y-=Z.speed*R,Z.m.position.y<-12.5&&(Z.m.position.y=-.5);for(const k of E)k.g.position.y=k.baseY+Math.sin(I*1.4+k.phase)*.45;for(const k of V)k.position.x+=k.userData.speed*R,k.position.x>65&&(k.position.x=-65)}}}function xn(i,t,e,n,s){const a=Math.min(.55,n*.65);let r=i.x+t,o=i.z+e;s.walkable(r,i.z,a)||(r=i.x),s.walkable(r,o,a)||(o=i.z);for(let c=0;c<3;c++){for(const l of s.colliders){const h=r-l.x,f=o-l.z,d=Math.hypot(h,f),p=l.r+n;if(d<p)if(d>1e-4){const _=p-d;r+=h/d*_,o+=f/d*_}else r+=p}s.walkable(r,o,a)||(s.walkable(r,i.z,a)?o=i.z:s.walkable(i.x,o,a)?r=i.x:(r=i.x,o=i.z))}i.x=r,i.z=o}function bn(i,t,e,n,s,a,r,o=null){const c=Math.min(.55,s*.65);let l=t.x,h=t.z;if(a.bridges)for(const N of a.bridges){const S=i.z>N.zMax&&t.z<N.zMin,M=i.z<N.zMin&&t.z>N.zMax;if(S||M){Math.abs(i.x-N.centerX)>2.4&&(l=N.centerX,h=S?N.zMax+1.2:N.zMin-1.2);break}}const f=l-i.x,d=h-i.z,p=Math.hypot(f,d);if(p<.05)return Math.atan2(t.x-i.x,t.z-i.z);const _=Math.atan2(f,d),x=Math.min(p,Math.max(1.25,s+.85)),m=(N,S)=>{const M=i.x+Math.sin(N)*S,P=i.z+Math.cos(N)*S;return a.walkable(M,P,c)&&!a.hitsCollider(M,P,s*.92)};let u=_;const A=r.avoidSide||1;if(!(m(_,x)&&m(_,x*.5))){const N=[A*.52,A*1,A*1.48,-A*.52,-A*1,-A*1.48,A*2.05,-A*2.05];let S=!1;for(const M of N){const P=_+M;if(m(P,x)&&m(P,x*.5)){u=P,r.avoidSide=M>=0?1:-1,S=!0;break}}S||(u=Math.atan2(-i.x,d))}let E=Math.sin(u)*e,V=Math.cos(u)*e;if(o)for(const N of o){if(!N.alive||N.pos===i)continue;const S=i.x-N.pos.x,M=i.z-N.pos.z,P=Math.hypot(S,M),X=s+N.radius+.25;if(P>.01&&P<X){const R=(X-P)/X*e*.7;E+=S/P*R,V+=M/P*R}}const L=i.x,D=i.z;if(xn(i,E*n,V*n,s,a),r.stuckCheckT=(r.stuckCheckT||0)+n,r.lastX===void 0&&(r.lastX=L,r.lastZ=D),r.stuckCheckT>=.65){const N=Math.hypot(i.x-r.lastX,i.z-r.lastZ);if(r.lastX=i.x,r.lastZ=i.z,r.stuckCheckT=0,N<e*.22){if(r.stuckStrikes=(r.stuckStrikes||0)+1,r.avoidSide=-(r.avoidSide||1),r.stuckStrikes>=2){const S=[_+1.2,_-1.2,_+.6,_-.6,Math.atan2(-i.x,0)];for(const M of S){const P=i.x+Math.sin(M)*(s+.8),X=i.z+Math.cos(M)*(s+.8);if(a.walkable(P,X,c)&&!a.hitsCollider(P,X,s*.85)){i.x=P,i.z=X;break}}r.stuckStrikes=0}}else r.stuckStrikes=0}return u}function ye(i,t){let e=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return e<-Math.PI&&(e+=Math.PI*2),e}const cl=["BONK!","ZAP!","POW!","WHACK!","BOING!"];class tg{constructor(t,e,n,s){this.scene=t,this.def=e,this.fx=n,this.projectiles=s,this.model=e.build(),this.root=this.model.root,t.add(this.root);const a=new cn(.55,.72,24);this.ringMat=new re({color:"#ffd93b",transparent:!0,opacity:.65,side:pe}),this.ring=new Gt(a,this.ringMat),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.05,this.ring.userData.noFlash=!0,this.root.add(this.ring),this.compass=new Nt,this.compass.position.y=.07;const r=new re({color:"#ffd93b",side:pe}),o=new wo(.24,.48,3);o.rotateX(Math.PI/2);const c=new Gt(o,r);c.position.z=1.05,c.userData.noFlash=!0,this.compass.add(c),this.compass.visible=!1,t.add(this.compass);const l=new Ta(1.15,16,12),h=new re({color:"#7ef8ff",transparent:!0,opacity:.42,depthWrite:!1});this.bubbleMesh=new Gt(l,h),this.bubbleMesh.position.y=1.1,this.bubbleMesh.visible=!1,this.bubbleMesh.userData.noFlash=!0,this.root.add(this.bubbleMesh),this.bubbleT=0,this.bubbleTaps=0,this.splashT=0,this.pos=new b(0,0,14),this.yaw=Math.PI,this.radius=.52,this.maxHp=100,this.hp=100,this.superCharge=0,this.superTimer=0,this.superState=null,this.invuln=0,this.flashT=0,this.respawnT=0,this.animT=0,this.atkTimer=0,this.atkDur=0,this.atkIndex=0,this.atkHitDone=!1,this.comboWindow=0,this.queuedAttack=!1,this.dodgeTimer=0,this.dodgeCd=0,this.dodgeDir=new b(0,0,-1),this.raycaster=new Zl,this.groundPlane=new Qn(new b(0,1,0),0),this.aimPt=new b,this.stats={defeated:0,heartsPicked:0,supersUsed:0,respawns:0},this.onOops=null,this.onSuper=null}reset(t){this.pos.copy(t),this.yaw=Math.PI,this.hp=this.maxHp,this.invuln=1.5,this.bubbleT=0,this.bubbleMesh.visible=!1,this.atkTimer=0,this.dodgeTimer=0,this.superTimer=0,this.superState=null,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}heal(t){this.hp=Math.min(this.maxHp,this.hp+t),this.stats.heartsPicked++}addSuper(t){this.superCharge=Math.min(100,this.superCharge+t)}bounce(t,e=9.5){this.dodgeTimer>0||this.respawnT>0||(t&&(this.knockVel=t.clone().setY(0).normalize().multiplyScalar(e)),ft.play("pop"),this.fx.text(this.pos.clone().add(new b(0,2.1,0)),"BOING!",{color:"#7ef8ff",stroke:"#1c4a6b",size:.65,life:.7}))}trapInBubble(){this.invuln>0||this.dodgeTimer>0||this.respawnT>0||this.bubbleT>0||this.superState&&this.superState.invuln||(this.bubbleT=2.8,this.bubbleTaps=1,this.atkTimer=0,this.bubbleMesh.visible=!0,ft.play("pop"),this.fx.text(this.pos.clone().add(new b(0,2.5,0)),"BUBBLED! TAP ATTACK!",{color:"#8ff8ff",stroke:"#12465c",size:.56,life:1.2}))}_popBubble(){this.bubbleT=0,this.bubbleMesh.visible=!1,this.model.rig.position.y=0,this.invuln=Math.max(this.invuln,.45),ft.play("pop"),this.fx.burst(this.pos.clone().add(new b(0,1.1,0)),{count:14,colors:["#8ff8ff","#ffffff","#ff9fe8"],speed:5,up:4,size:.14,life:.5}),this.fx.text(this.pos.clone().add(new b(0,2.1,0)),"POP!",{color:"#ffffff",stroke:"#1c6d8a",size:.65,life:.6})}takeDamage(t,e=null){if(this.invuln>0||this.dodgeTimer>0||this.respawnT>0||this.superState&&this.superState.invuln)return;const n=Math.max(4,Math.round(t*(this.def.armor??1)));this.hp=Math.max(0,this.hp-n),this.invuln=.85,this.flashT=.16,as(this.root,!0,ss),ft.play("hurt"),this.fx.shake(.32),this.fx.damage(this.pos,n,{color:"#ff5a7a"}),this.fx.burst(this.pos.clone().add(new b(0,1,0)),{count:6,colors:["#ff9aa8","#ffffff"],speed:3.5,up:3,size:.12,life:.4}),e&&(this.knockVel=e.clone().setY(0).normalize().multiplyScalar(5.5)),this.hp<=0&&(this.respawnT=1.35,this.stats.respawns++,this.fx.puff(this.pos,10,"#ffffff"),this.fx.confetti(this.pos.clone().add(new b(0,1,0)),18),this.onOops&&this.onOops(!0))}update(t,{input:e,camera:n,level:s,enemies:a,pet:r,checkpoint:o,objectivePos:c}){if(this.animT+=t,c&&this.respawnT<=0){const x=c.x-this.pos.x,m=c.z-this.pos.z;Math.hypot(x,m)>7.5?(this.compass.visible=!0,this.compass.position.set(this.pos.x,.08,this.pos.z),this.compass.rotation.y=Math.atan2(x,m)):this.compass.visible=!1}else this.compass.visible=!1;if(this.flashT>0&&(this.flashT-=t,this.flashT<=0&&as(this.root,!1,ss)),this.invuln>0?(this.invuln-=t,this.root.visible=this.invuln<=0||Math.floor(this.invuln*16)%2===0):this.root.visible=!0,this.respawnT>0){this.respawnT-=t,this.root.visible=!1,this.respawnT<=0&&(this.reset(o||s.entrance),this.root.visible=!0,this.fx.sparkleRing(this.pos,1.4,12,"star"),ft.play("chime"),this.onOops&&this.onOops(!1));return}if(this.knockVel&&this.knockVel.lengthSq()>.05&&(xn(this.pos,this.knockVel.x*t,this.knockVel.z*t,this.radius,s),this.knockVel.multiplyScalar(Math.pow(.08,t))),this.dodgeCd>0&&(this.dodgeCd-=t),this.comboWindow>0&&(this.comboWindow-=t),this.bubbleT>0){this.bubbleT-=t,this.model.rig.position.y=.38+Math.sin(this.animT*7)*.14;const x=1+Math.sin(this.animT*10)*.06;this.bubbleMesh.scale.setScalar(x),e.consume("attack")||e.consume("dodge")||e.consume("super")?(this.bubbleTaps--,this.bubbleTaps<=0&&this._popBubble()):this.bubbleT<=0&&this._popBubble(),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}const l=e.getMove(),h=Math.hypot(l.x,l.y)>.08;h&&s.isWater&&s.isWater(this.pos.x,this.pos.z)&&(this.splashT-=t,this.splashT<=0&&(this.splashT=.14,this.fx.burst(this.pos.clone().add(new b(0,.15,0)),{count:3,colors:["#8ff8ff","#ffffff","#38cde0"],speed:2.2,up:2.4,size:.1,life:.35})));const f=l.x,d=-l.y;if(e.consume("super")&&this.superCharge>=100&&!this.superState&&this._triggerSuper(a,r),this.superState){this._updateSuper(t,{moveWorldX:f,moveWorldZ:d,level:s,enemies:a}),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}if(e.consume("dodge")&&this.dodgeCd<=0&&this.dodgeTimer<=0&&(this.dodgeTimer=.28,this.dodgeCd=.72,this.atkTimer=0,h?(this.dodgeDir.set(f,0,d).normalize(),this.yaw=Math.atan2(this.dodgeDir.x,this.dodgeDir.z)):this.dodgeDir.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),ft.play("whoosh"),this.fx.puff(this.pos,6,"#ffffff")),this.dodgeTimer>0){this.dodgeTimer-=t;const x=this.def.speed*2.55;xn(this.pos,this.dodgeDir.x*x*t,this.dodgeDir.z*x*t,this.radius,s);const m=1-this.dodgeTimer/.28;this.model.rig.rotation.x=m*Math.PI*2,this.model.rig.position.y=Math.sin(m*Math.PI)*.45,this.dodgeTimer<=0&&(this.model.rig.rotation.x=0,this.model.rig.position.y=0),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}(e.consume("attack")||e.attackHeld()&&this.atkTimer<=.04)&&(this.atkTimer<=0?this._startAttack(e,n,a,h,f,d):this.atkTimer<this.atkDur*.45&&(this.queuedAttack=!0));const _=this.atkTimer>0?.4:1;if(h){const x=this.def.speed*_;if(xn(this.pos,f*x*t,d*x*t,this.radius,s),this.atkTimer<=0){const m=Math.atan2(f,d);this.yaw+=ye(this.yaw,m)*Math.min(1,t*16)}}if(this.atkTimer>0){this.atkTimer-=t;const x=1-Math.max(0,this.atkTimer/this.atkDur);if(this.def.pose(this.model,this.atkIndex,x,this.def.dmg.length),this.def.style==="melee"&&x>.15&&x<.55){const m=2.6*t;xn(this.pos,Math.sin(this.yaw)*m,Math.cos(this.yaw)*m,this.radius,s)}!this.atkHitDone&&x>=.35&&(this.atkHitDone=!0,this._executeAttackHit(a)),this.atkTimer<=0&&(this.model.rig.rotation.y=0,this.model.staff&&(this.model.staff.rotation.x=0),this.comboWindow=.55,this.queuedAttack&&(this.queuedAttack=!1,this._startAttack(e,n,a,h,f,d)))}else Bn(this.model,this.animT,h),this.model.cape&&(this.model.cape.rotation.x=h?.35+Math.sin(this.animT*11)*.12:.12);this.superCharge>=100?(this.ringMat.color.set("#fff066"),this.ringMat.opacity=.75+Math.sin(this.animT*10)*.25,this.ring.scale.setScalar(1.12+Math.sin(this.animT*8)*.08)):(this.ringMat.color.set("#ffd93b"),this.ringMat.opacity=.5,this.ring.scale.setScalar(1)),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}_startAttack(t,e,n,s,a,r){this.comboWindow>0?this.atkIndex=(this.atkIndex+1)%this.def.dmg.length:this.atkIndex=0,this.atkDur=this.def.times[this.atkIndex],this.atkTimer=this.atkDur,this.atkHitDone=!1;let o=!1;if(t.mouseAim&&(this.raycaster.setFromCamera(t.mouseNdc,e),this.raycaster.ray.intersectPlane(this.groundPlane,this.aimPt))){const c=this.aimPt.x-this.pos.x,l=this.aimPt.z-this.pos.z;Math.hypot(c,l)>.25&&(this.yaw=Math.atan2(c,l),o=!0)}if(!o){const c=this.def.style==="ranged"?14:4.2;let l=null,h=c;for(const f of n){if(!f.alive)continue;const d=Math.hypot(f.pos.x-this.pos.x,f.pos.z-this.pos.z);d<h&&(h=d,l=f)}l?this.yaw=Math.atan2(l.pos.x-this.pos.x,l.pos.z-this.pos.z):s&&(this.yaw=Math.atan2(a,r))}ft.play(this.def.style==="ranged"?this.def.proj==="firebolt"?"magic":"shoot":"swing")}_executeAttackHit(t){const e=this.def.dmg[this.atkIndex],n=this.atkIndex===this.def.dmg.length-1,s=new b(Math.sin(this.yaw),0,Math.cos(this.yaw));if(this.def.style==="ranged"){const c=this.pos.clone().add(new b(0,1.05,0)).addScaledVector(s,.7),l=n?3:1;for(let h=0;h<l;h++){const f=l===1?0:(h-1)*.2,d=this.yaw+f,p=new b(Math.sin(d),0,Math.cos(d)),_=this.def.proj==="firebolt";this.projectiles.spawn({kind:this.def.proj,team:"player",pos:c,vel:p.multiplyScalar(_?15:19),dmg:e,radius:_?.45:.35,knockback:n?4:2.2,aoe:_?1.5:0,spin:_?8:0,trailColor:_?"#ffae2a":"#7cff6b"})}return}const a=this.def.range+(n?.55:0),r=n?Math.PI*2:this.def.arc;this.fx.arc(this.pos,this.yaw,a,Math.min(Math.PI*1.9,r),n?"#ffd93b":"#ffffff",.2),n&&this.fx.ring(this.pos,a,this.def.color,.28);let o=!1;for(const c of t){if(!c.alive)continue;const l=c.pos.clone().sub(this.pos).setY(0),h=l.length();if(h>a+c.radius||!n&&h>.2&&Math.abs(ye(this.yaw,Math.atan2(l.x,l.z)))>r*.55)continue;const f=h>.01?l.divideScalar(h):s;c.takeDamage(e,{knockDir:f,knockback:n?6.2:3.2,crit:n,attackerPos:this.pos,bypassShield:n,word:n?cl[Math.floor(Math.random()*cl.length)]:null}),o=!0}o&&(this.fx.shake(n?.34:.16),this.addSuper(n?3:1.5))}_triggerSuper(t,e){this.superCharge=0,this.stats.supersUsed++,ft.play("super"),this.fx.shake(.65),this.fx.sparkleRing(this.pos,2.2,16,"star"),this.fx.confetti(this.pos.clone().add(new b(0,1.5,0)),32),this.fx.text(this.pos.clone().add(new b(0,2.6,0)),this.def.superName.toUpperCase()+"!",{color:"#ffd93b",stroke:"#7a2e00",size:.78,life:1.4}),e&&e.powerUp(6),this.onSuper&&this.onSuper(this.def.superName);const n=this.def.superType;n==="spin"?this.superState={type:n,timer:2.2,tick:0,invuln:!0}:n==="nova"?this.superState={type:n,timer:.7,done:!1,invuln:!0}:n==="rain"?this.superState={type:n,timer:1.5,tick:0,invuln:!1}:n==="dash"?this.superState={type:n,timer:1.1,dashes:3,tick:0,invuln:!0}:n==="meteor"?this.superState={type:n,timer:1.6,tick:0,invuln:!1}:n==="shield"&&(this.superState={type:n,timer:.7,done:!1,invuln:!0},this.invuln=4)}_updateSuper(t,{moveWorldX:e,moveWorldZ:n,level:s,enemies:a}){const r=this.superState;if(r.timer-=t,r.type==="spin"){if(xn(this.pos,e*this.def.speed*1.15*t,n*this.def.speed*1.15*t,this.radius,s),this.model.rig.rotation.y-=t*22,this.model.armR.rotation.x=-1.5,this.model.armR.rotation.z=.4,r.tick-=t,r.tick<=0){r.tick=.22,this.fx.ring(this.pos,3.8,"#ffd93b",.26),this.fx.sparkleRing(this.pos,2.8,6,"sparkle"),ft.play("swing");for(const o of a){if(!o.alive)continue;if(Math.hypot(o.pos.x-this.pos.x,o.pos.z-this.pos.z)<3.8+o.radius){const l=o.pos.clone().sub(this.pos).setY(0).normalize();o.takeDamage(14,{knockDir:l,knockback:6.5,crit:!0,bypassShield:!0,word:"SPIN!"})}}}}else if(r.type==="nova"||r.type==="shield"){if(this.model.armR.rotation.x=-2.6,this.model.armL.rotation.x=-2,!r.done&&r.timer<.42){r.done=!0;const o=r.type==="nova"?6.5:6,c=r.type==="nova"?"#6be4ff":"#ffd93b";this.fx.ring(this.pos,o,c,.55),this.fx.ring(this.pos,o*.7,"#ffffff",.4),this.fx.sparkleRing(this.pos,o*.6,16,"star"),this.fx.shake(.7),ft.play("slam");for(const l of a){if(!l.alive)continue;if(Math.hypot(l.pos.x-this.pos.x,l.pos.z-this.pos.z)<=o+l.radius){const f=l.pos.clone().sub(this.pos).setY(0).normalize();l.takeDamage(55,{knockDir:f,knockback:9,crit:!0,bypassShield:!0,word:r.type==="nova"?"NOVA!":"SUN SLAM!"})}}}}else if(r.type==="rain"||r.type==="meteor"){xn(this.pos,e*this.def.speed*t,n*this.def.speed*t,this.radius,s),Bn(this.model,this.animT,Math.hypot(e,n)>.1),r.tick-=t;const o=r.type==="rain"?.08:.18;if(r.tick<=0){r.tick=o;const c=a.filter(_=>_.alive),l=c.length>0?c[Math.floor(Math.random()*c.length)].pos:this.pos,h=l.x+(Math.random()-.5)*4.5,f=l.z+(Math.random()-.5)*4.5,d=new b(h+(Math.random()-.5)*2,11,f+(Math.random()-.5)*2),p=r.type==="meteor";this.projectiles.spawn({kind:p?"meteor":"arrow",team:"player",pos:d,vel:new b((h-d.x)*1.4,-18,(f-d.z)*1.4),dmg:p?34:18,radius:p?.6:.4,aoe:p?2.6:1.6,gravity:-12,knockback:4.5,spin:p?9:0,trailColor:p?"#ff8a1a":"#7cff6b"}),ft.play(p?"magic":"shoot")}}else if(r.type==="dash"&&(r.tick-=t,r.tick<=0&&r.dashes>0)){r.dashes--,r.tick=.3;const o=a.filter(l=>l.alive);let c;o.length>0?c=o[Math.floor(Math.random()*o.length)].pos.clone().sub(this.pos).setY(0).normalize():c=new b(Math.sin(this.yaw),0,Math.cos(this.yaw)),this.yaw=Math.atan2(c.x,c.z),this.fx.puff(this.pos,8,"#5ff2ff");for(let l=0;l<8;l++){xn(this.pos,c.x*.55,c.z*.55,this.radius,s);for(const h of a)h.alive&&Math.hypot(h.pos.x-this.pos.x,h.pos.z-this.pos.z)<2.2+h.radius&&h.takeDamage(22,{knockDir:c,knockback:4.5,crit:!0,bypassShield:!0,word:"ZIP!"})}this.fx.arc(this.pos,this.yaw,2.8,Math.PI*1.8,"#5ff2ff",.25),ft.play("whoosh")}r.timer<=0&&(this.model.rig.rotation.y=0,this.model.armR.rotation.z=0,this.superState=null)}}class eg{constructor(t,e,n,s){this.scene=t,this.def=e,this.fx=n,this.projectiles=s,this.model=e.build(),this.root=this.model.root,t.add(this.root);const a=new cn(.45,.62,20);this.auraMat=new re({color:"#ffd93b",transparent:!0,opacity:0,side:pe}),this.aura=new Gt(a,this.auraMat),this.aura.rotation.x=-Math.PI/2,this.aura.position.y=.05,this.aura.userData.noFlash=!0,this.root.add(this.aura),this.pos=new b(1.5,0,14.5),this.yaw=Math.PI,this.radius=.42,this.maxStamina=60,this.stamina=60,this.napping=!1,this.napTimer=0,this.zzzTick=0,this.cd=.5,this.lungeT=0,this.lungeDir=new b,this.powerTimer=0,this.flashT=0,this.animT=0,this.stateLabel="Ready!",this.nav={avoidSide:1}}reset(t){this.pos.set(t.x+1.4,0,t.z+.6),this.yaw=Math.PI,this.stamina=this.maxStamina,this.napping=!1,this.napTimer=0,this.powerTimer=0,this.cd=.4,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}powerUp(t=6){this.powerTimer=t,this.napping=!1,this.napTimer=0,this.stamina=this.maxStamina,this.fx.sparkleRing(this.pos,1,8,"star")}takeHit(t){this.napping||this.powerTimer>0||(this.stamina=Math.max(0,this.stamina-t),this.flashT=.14,as(this.root,!0,ss),this.stamina<=0&&(this.napping=!0,this.napTimer=3,this.zzzTick=0,this.stateLabel="Napping Zzz...",ft.play("yawn"),this.fx.text(this.pos.clone().add(new b(0,1.5,0)),"Zzz...",{color:"#bfeaff",size:.55,life:.9})))}update(t,{player:e,enemies:n,level:s}){if(this.animT+=t,this.flashT>0&&(this.flashT-=t,this.flashT<=0&&as(this.root,!1,ss)),this.powerTimer>0?(this.powerTimer-=t,this.auraMat.opacity=.6+Math.sin(this.animT*10)*.25,this.aura.scale.setScalar(1.1+Math.sin(this.animT*8)*.1)):this.auraMat.opacity=0,Math.hypot(this.pos.x-e.pos.x,this.pos.z-e.pos.z)>14&&(this.fx.puff(this.pos,6,"#bfeaff"),this.pos.set(e.pos.x+1.2,0,e.pos.z+.8),s.walkable(this.pos.x,this.pos.z,.4)||this.pos.copy(e.pos),this.fx.puff(this.pos,6,"#ffd93b"),ft.play("tink")),this.napping){this.napTimer-=t,this.zzzTick-=t,this.model.rig.rotation.z=.45,this.model.rig.position.y=Math.sin(this.animT*3)*.03,this.zzzTick<=0&&(this.zzzTick=.7,this.fx.text(this.pos.clone().add(new b(.2,1.2,0)),"Zzz",{color:"#bfeaff",stroke:"#2c4a7a",size:.48,life:.85,vel:new b(.3,1.4,0)})),this.napTimer<=0&&(this.napping=!1,this.stamina=this.maxStamina,this.model.rig.rotation.z=0,this.fx.sparkleRing(this.pos,.8,6,"sparkle"),ft.play("chime")),this.root.position.copy(this.pos);return}if(this.model.rig.rotation.z=0,this.stamina<this.maxStamina&&(this.stamina=Math.min(this.maxStamina,this.stamina+t*4)),this.cd>0&&(this.cd-=t),this.lungeT>0){this.lungeT-=t,xn(this.pos,this.lungeDir.x*11*t,this.lungeDir.z*11*t,this.radius,s),this.model.rig.position.y=Math.sin(this.lungeT/.2*Math.PI)*.45,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}let r=null,o=15;for(const f of n){if(!f.alive)continue;const d=Math.hypot(f.pos.x-this.pos.x,f.pos.z-this.pos.z);d<o&&(o=d,r=f)}const c=this.powerTimer>0,l=this.def.speed*(c?1.3:1);let h=!1;if(r){this.stateLabel=c?"SUPER BOOST!":"Battling!";const f=r.pos.x-this.pos.x,d=r.pos.z-this.pos.z,p=Math.hypot(f,d),_=Math.atan2(f,d);this.yaw+=ye(this.yaw,_)*Math.min(1,t*14);const x=this.def.range+r.radius*.65;if(p>x){const m=bn(this.pos,r.pos,l,t,this.radius,s,this.nav);this.yaw+=ye(this.yaw,m)*Math.min(1,t*12),h=!0}else this.cd<=0&&this._attack(r,n,c)}else{this.stateLabel=c?"SUPER BOOST!":"Following";const f=new b(e.pos.x-Math.sin(e.yaw)*1.4+Math.cos(e.yaw)*1.2,0,e.pos.z-Math.cos(e.yaw)*1.4-Math.sin(e.yaw)*1.2),d=Math.hypot(f.x-this.pos.x,f.z-this.pos.z);if(d>.85){const p=Math.min(l*1.2,d*3.5),_=bn(this.pos,f,p,t,this.radius,s,this.nav);this.yaw+=ye(this.yaw,_)*Math.min(1,t*10),h=!0}}this.model.anim(this.animT,h),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}_attack(t,e,n){this.cd=this.def.cd*(n?.55:1);const s=t.pos.clone().sub(this.pos).setY(0).normalize(),a=Math.round(this.def.dmg*(n?1.5:1)),r=this.pos.clone().add(new b(0,.65,0));switch(this.def.attack){case"lunge":this.lungeT=.18,this.lungeDir.copy(s),ft.play("bark"),t.takeDamage(a,{knockDir:s,knockback:n?8.5:6,attackerPos:this.pos,word:"CHOMP!"}),this.fx.burst(t.pos.clone().add(new b(0,.8,0)),{count:6,colors:this.def.colors,speed:4,up:3,size:.12});break;case"pounce":{this.lungeT=.18,this.lungeDir.copy(s);const o=n||Math.random()<.45;ft.play("bonk"),t.takeDamage(o?a*2:a,{knockDir:s,knockback:3.5,crit:o,attackerPos:this.pos,word:o?"PURR CRIT!":"POUNCE!"}),o&&this.fx.sparkleRing(t.pos,1,6,"star");break}case"thump":{const o=n?3.8:2.6;ft.play("slam"),this.fx.ring(this.pos,o,"#7cff6b",.35),this.fx.shake(.24);for(const c of e){if(!c.alive)continue;if(Math.hypot(c.pos.x-this.pos.x,c.pos.z-this.pos.z)<=o+c.radius){const h=c.pos.clone().sub(this.pos).setY(0).normalize();c.takeDamage(a,{knockDir:h,knockback:5.5,bypassShield:!0,word:"THUMP!"})}}break}case"orb":{ft.play("magic");const o=n?[-.25,0,.25]:[0],c=Math.atan2(s.x,s.z);for(const l of o){const h=c+l;this.projectiles.spawn({kind:"orb",team:"player",pos:r,vel:new b(Math.sin(h)*14,0,Math.cos(h)*14),dmg:a,radius:.42,knockback:2.5,aoe:1.2,spin:8,trailColor:"#ffae2a"})}break}case"snowball":{ft.play("shoot"),this.projectiles.spawn({kind:"snowball",team:"player",pos:r,vel:s.clone().multiplyScalar(15),dmg:a,radius:.42,knockback:2,slow:n?3.5:2.2,aoe:n?2.4:.8,trailColor:"#8fe8ff"});break}case"breath":{ft.play("magic");const o=n?7:4,c=Math.atan2(s.x,s.z);for(let l=0;l<o;l++){const h=(l/(o-1)-.5)*(n?.9:.65),f=c+h;this.projectiles.spawn({kind:"rainbow",team:"player",pos:r,vel:new b(Math.sin(f)*(n?13:10),0,Math.cos(f)*(n?13:10)),dmg:a+2,radius:.4,life:n?.55:.36,knockback:2,pierce:!0})}break}}}}function ng(i){const t=new Nt;switch(i){case"arrow":case"enemyArrow":{const e=i==="enemyArrow"?"#ff5a5a":"#ffd93b";g(.08,.08,.75,"#b8874f",0,0,0,t),g(.16,.16,.2,rt(e,{glow:.5}),0,0,.42,t),g(.2,.04,.2,i==="enemyArrow"?"#e04a4a":"#ffffff",0,0,-.34,t);break}case"firebolt":{g(.32,.32,.32,rt("#ff7a1a",{glow:1.1}),0,0,0,t),g(.18,.18,.18,rt("#fff090",{glow:1.3}),0,0,.14,t);break}case"orb":{g(.3,.3,.3,rt("#ff942a",{glow:1.2}),0,0,0,t),g(.16,.16,.16,rt("#ffe880",{glow:1.4}),0,0,0,t);break}case"snowball":{g(.28,.28,.28,rt("#dff6ff",{glow:.4}),0,0,0,t),g(.16,.16,.32,rt("#7ae0ff",{glow:.6}),0,0,0,t);break}case"rainbow":{const e=Ds[Math.floor(Math.random()*6)];g(.26,.26,.26,rt(e,{glow:1.1}),0,0,0,t);break}case"meteor":{g(.55,.55,.55,rt("#ff6a1a",{glow:1.2}),0,0,0,t),g(.34,.34,.34,rt("#fff288",{glow:1.4}),0,0,0,t);break}case"acorn":{g(.32,.34,.32,"#9a6430",0,0,0,t),g(.38,.16,.38,"#5a3a18",0,.18,0,t);break}case"gear":{g(.52,.12,.52,rt("#ffd93b",{glow:.7}),0,0,0,t);const e=g(.52,.12,.52,rt("#f0a820",{glow:.6}),0,0,0,t);e.rotation.y=Math.PI/4,g(.2,.16,.2,rt("#5ff2ff",{glow:1.2}),0,0,0,t);break}case"royalOrb":{g(.42,.42,.42,rt("#ff5ae0",{glow:1.2}),0,0,0,t),g(.24,.24,.24,rt("#ffd93b",{glow:1.4}),0,0,0,t);break}case"bubble":{const e=new Gt(new Ta(.42,12,10),new re({color:"#7ef8ff",transparent:!0,opacity:.65,depthWrite:!1})),n=new Gt(new Ve(.14,.14,.14),new re({color:"#ffffff"}));n.position.set(-.14,.16,.28),t.add(e,n);break}case"crystalBolt":{const e=g(.26,.26,.65,rt("#4cf6ff",{glow:1.3}),0,0,0,t);e.rotation.z=Math.PI/4,g(.16,.16,.35,rt("#ffffff",{glow:1.6}),0,0,.2,t);break}case"bouncingOrb":{g(.54,.54,.54,rt("#4cf8ff",{glow:1.4}),0,0,0,t).rotation.set(Math.PI/4,Math.PI/4,0),g(.3,.3,.3,rt("#ffffff",{glow:1.7}),0,0,0,t);break}default:g(.24,.24,.24,rt("#ffffff",{glow:.8}),0,0,0,t)}return t}class ig{constructor(t,e){this.scene=t,this.fx=e,this.list=[],this.waveRings=[]}spawn({kind:t,team:e="player",pos:n,vel:s,dmg:a=10,radius:r=.4,life:o=2,knockback:c=2.5,slow:l=0,aoe:h=0,gravity:f=0,spin:d=0,trailColor:p=null,pierce:_=!1,trapBubble:x=!1,bounces:m=0}){const u=ng(t);u.position.copy(n),Math.hypot(s.x,s.z)>.01&&(u.rotation.y=Math.atan2(s.x,s.z)),this.scene.add(u),this.list.push({kind:t,team:e,mesh:u,pos:n.clone(),vel:s.clone(),dmg:a,radius:r,life:o,knockback:c,slow:l,aoe:h,gravity:f,spin:d,trailColor:p,pierce:_,trapBubble:x,bounces:m,hitSet:new Set,trailT:0})}spawnWaveRing({pos:t,maxRadius:e=15,speed:n=7.2,dmg:s=18,color:a="#4cf4ff"}){const r=new cn(.86,1,48),o=new re({color:a,transparent:!0,opacity:.88,side:pe,depthWrite:!1}),c=new Gt(r,o);c.rotation.x=-Math.PI/2,c.position.set(t.x,.16,t.z),c.scale.setScalar(1.6),this.scene.add(c),this.waveRings.push({mesh:c,geo:r,mat:o,center:t.clone(),r:1.6,maxRadius:e,speed:n,dmg:s,hitPlayer:!1})}clear(){for(const t of this.list)this.scene.remove(t.mesh);this.list.length=0;for(const t of this.waveRings)this.scene.remove(t.mesh),t.geo.dispose(),t.mat.dispose();this.waveRings.length=0}update(t,{player:e,pet:n,enemies:s,level:a}){for(let r=this.waveRings.length-1;r>=0;r--){const o=this.waveRings[r];if(o.r+=o.speed*t,o.mesh.scale.setScalar(o.r),o.mat.opacity=Math.max(0,.92*(1-o.r/o.maxRadius)),!o.hitPlayer){const c=Math.hypot(e.pos.x-o.center.x,e.pos.z-o.center.z);if(Math.abs(c-o.r)<.72){o.hitPlayer=!0;const l=e.pos.clone().sub(o.center).setY(0).normalize();e.takeDamage(o.dmg,l)}}o.r>=o.maxRadius&&(this.scene.remove(o.mesh),o.geo.dispose(),o.mat.dispose(),this.waveRings.splice(r,1))}for(let r=this.list.length-1;r>=0;r--){const o=this.list[r];o.life-=t,o.gravity&&(o.vel.y+=o.gravity*t);const c=o.pos.clone().addScaledVector(o.vel,t);o.bounces>0&&o.gravity===0&&(a.hitsCollider(c.x,c.z,o.radius*.65)||!a.isLand(c.x,c.z))&&(o.bounces--,a.isLand(o.pos.x-o.vel.x*t,o.pos.z+o.vel.z*t)&&!a.hitsCollider(o.pos.x-o.vel.x*t,o.pos.z+o.vel.z*t,o.radius*.65)?o.vel.x=-o.vel.x:o.vel.z=-o.vel.z,this.fx.burst(o.pos,{count:7,colors:["#4cf8ff","#ffffff"],speed:4,up:3,size:.12,life:.3}),c.copy(o.pos).addScaledVector(o.vel,t)),o.pos.copy(c),o.kind==="bubble"?o.mesh.position.set(o.pos.x,o.pos.y+Math.sin(o.life*8)*.14,o.pos.z):o.mesh.position.copy(o.pos),o.spin?(o.mesh.rotation.x+=o.spin*t,o.mesh.rotation.z+=o.spin*.7*t):o.vel.lengthSq()>.1&&o.mesh.lookAt(o.pos.clone().add(o.vel)),o.trailColor&&(o.trailT-=t,o.trailT<=0&&(o.trailT=.04,this.fx.particle(o.pos,new b((Math.random()-.5)*.8,.5,(Math.random()-.5)*.8),{color:o.trailColor,size:.12,life:.25,grav:0,floor:!1})));let l=o.life<=0;if(!l&&o.gravity<0&&o.pos.y<=.15&&(l=!0,o.aoe>0)){this.fx.ring(o.pos,o.aoe,o.kind==="meteor"?"#ff942a":"#7cff6b",.4),this.fx.burst(o.pos,{count:14,colors:["#ff942a","#ffd93b","#ffffff"],speed:5,up:4,size:.16}),this.fx.shake(.35);for(const h of s){if(!h.alive)continue;if(Math.hypot(h.pos.x-o.pos.x,h.pos.z-o.pos.z)<=o.aoe+h.radius){const d=h.pos.clone().sub(o.pos).setY(0).normalize();h.takeDamage(o.dmg,{knockDir:d,knockback:o.knockback,slow:o.slow,bypassShield:!0})}}}if(!l&&o.bounces===0&&o.pos.y<1.6&&o.gravity===0&&a.hitsCollider(o.pos.x,o.pos.z,o.radius*.5)&&(l=!0,this.fx.burst(o.pos,{count:5,colors:["#ffffff","#ffd93b"],speed:3,up:2,size:.1,life:.3})),!l&&o.team==="player")for(const h of s){if(!h.alive||o.hitSet.has(h))continue;if(Math.hypot(h.pos.x-o.pos.x,h.pos.z-o.pos.z)<h.radius+o.radius){const d=o.vel.clone().setY(0).normalize();if(h.takeDamage(o.dmg,{knockDir:d,knockback:o.knockback,slow:o.slow,attackerPos:o.pos}),o.hitSet.add(h),o.aoe>0){this.fx.ring(o.pos,o.aoe,"#ffae2a",.35);for(const p of s)!p.alive||p===h||Math.hypot(p.pos.x-o.pos.x,p.pos.z-o.pos.z)<=o.aoe+p.radius&&p.takeDamage(Math.round(o.dmg*.7),{knockDir:d,knockback:o.knockback*.6,slow:o.slow,bypassShield:!0})}if(!o.pierce){l=!0;break}}}else if(!l&&o.team==="enemy")if(Math.hypot(e.pos.x-o.pos.x,e.pos.z-o.pos.z)<e.radius+o.radius){const f=o.vel.clone().setY(0).normalize();o.trapBubble?(e.trapInBubble(),o.dmg>0&&e.takeDamage(o.dmg,f)):e.takeDamage(o.dmg,f),l=!0}else n&&!n.napping&&!o.trapBubble&&Math.hypot(n.pos.x-o.pos.x,n.pos.z-o.pos.z)<.65+o.radius&&(n.takeHit(o.dmg),l=!0);l&&(this.scene.remove(o.mesh),this.list.splice(r,1))}}}class sg{constructor(t,e){this.scene=t,this.fx=e,this.items=[]}spawnHeart(t,e=15){const n=e>=20?.94:.82;this._spawn("heart",t,{value:e,scale:n,magnetRange:6.2})}spawnStars(t,e=4,n=20){const s=n/e;for(let a=0;a<e;a++)this._spawn("star",t,{value:s,scale:.56,magnetRange:8.5})}_spawn(t,e,{value:n,scale:s,magnetRange:a}){const r=new wa({map:Ao(t),transparent:!0,depthWrite:!1}),o=new yo(r);o.scale.setScalar(s);const c=Math.random()*Math.PI*2,l=2+Math.random()*2.5,h=e.clone();h.y=.85,o.position.copy(h),this.scene.add(o),this.items.push({kind:t,sp:o,pos:h,vel:new b(Math.cos(c)*l,4.2+Math.random()*2.2,Math.sin(c)*l),value:n,scale:s,magnetRange:a,age:0,life:16})}clear(){for(const t of this.items)this.scene.remove(t.sp),t.sp.material.dispose();this.items.length=0}update(t,e){const n=e.pos.clone();n.y=.9;for(let s=this.items.length-1;s>=0;s--){const a=this.items[s];if(a.age+=t,a.life-=t,a.life<=0){this._remove(s);continue}a.vel.y-=14*t,a.pos.addScaledVector(a.vel,t),a.pos.y<.45&&(a.pos.y=.45,Math.abs(a.vel.y)>1.2?(a.vel.y=-a.vel.y*.5,a.vel.x*=.65,a.vel.z*=.65):(a.vel.y=0,a.vel.x*=.82,a.vel.z*=.82));const r=a.pos.distanceTo(n);if(a.age>.35&&r<a.magnetRange){const l=12+(a.magnetRange-r)*2.5,h=n.clone().sub(a.pos).normalize();a.pos.addScaledVector(h,l*t),a.vel.multiplyScalar(.85)}const o=Math.sin(a.age*7)*.1;a.sp.position.set(a.pos.x,a.pos.y+o,a.pos.z);const c=1+Math.sin(a.age*9)*.08;a.sp.scale.setScalar(a.scale*c),a.age>.25&&r<1.05&&(a.kind==="heart"?(e.heal(a.value),ft.play("chime"),this.fx.text(e.pos.clone().add(new b(0,2.2,0)),`+${a.value} HP`,{color:"#ff6b8a",size:.66,life:.95}),this.fx.sparkleRing(e.pos,.95,7,"heart")):(e.addSuper(a.value),ft.play("tink"),this.fx.burst(n,{count:4,colors:["#ffd93b","#ffffff"],speed:3,up:2,size:.1,life:.35})),this._remove(s))}}_remove(t){const e=this.items[t];this.scene.remove(e.sp),e.sp.material.dispose(),this.items.splice(t,1)}}function ag(){const i=hn({skin:"#7cc850",shirt:"#3aa6a6",sleeve:"#3aa6a6",pants:"#5a4aaa",shoes:"#3a3a4a",hands:"#7cc850",headSize:.8,face:{mouth:"grin",pupil:"#1a3a1a",blush:!1,eyeTall:.3}}),t=i.hs;return g(.3,.14,.3,"#3f7a2a",-.12,t+.05,.05,i.head),g(.2,.1,.2,"#3f7a2a",.18,t+.04,-.1,i.head),g(.2,.16,.03,"#5fd0d0",.15,.2,.205,i.body),g(.12,.12,.03,"#ffd447",-.18,.42,.205,i.body),i.colors=["#7cc850","#3aa6a6","#5a4aaa"],i}function rg(){const i="#ecebe2",t=hn({skin:i,shirt:"#dddbd0",sleeve:i,pants:"#d2d0c5",shoes:"#b8b6aa",hands:i,headSize:.78,bodyW:.52,limbW:.18,face:{eye:"#2e2a3e",pupil:"#bfeaff",mouth:"smile",mouthColor:"#4a4458",blush:!1,eyeTall:.3}});for(const n of[.18,.32,.46])g(.54,.04,.42,"#b8b6aa",0,n,0,t.body);g(t.hs+.06,.16,t.hs+.06,"#e04a4a",0,t.hs*.92,0,t.head),g(.1,.1,.26,"#e04a4a",.1,t.hs*.85,-t.hs/2-.12,t.head);const e=Q(0,0,0,t.handL);for(let n=-3;n<=3;n++){const s=n/3,a=g(.07,.07,.2,"#8a6a4a",0,-.22*(1-s*s),n*.17,e);a.rotation.x=s*.7}return g(.02,.02,1.04,"#f4f4f4",0,.02,0,e),t.bow=e,t.colors=[i,"#e04a4a","#bfeaff"],t}function og(){const i=new Nt,t=Q(0,0,0,i),e=Dt("metal"),n="#c07a3e",s=Q(-.45,1,0,t),a=Q(.45,1,0,t);for(const x of[s,a])g(.55,1,.6,e,0,-.5,0,x),g(.68,.26,.82,"#6a4a2a",0,-.87,.08,x);const r=Q(0,1,0,t);g(1.7,1.3,1.1,n,0,.65,0,r),g(1.76,.14,1.16,"#8a5a2a",0,.1,0,r),g(1,.72,.08,"#8a9098",0,.72,.56,r);const o=Q(0,.72,.62,r);g(.5,.5,.06,"#e8b830",0,0,0,o);const c=g(.5,.5,.06,"#e8b830",0,0,0,o);c.rotation.z=Math.PI/4,g(.22,.22,.08,rt("#7cff6b",{glow:1}),0,0,.02,o);for(const[x,m]of[[-.7,1.15],[.7,1.15],[-.7,.3],[.7,.3]])g(.1,.1,.06,"#e6ebef",x,m,.56,r);const l=Q(0,.8,-.6,r);for(let x=0;x<3;x++){const m=g(.8,.8,.08,x%2?"#a8803a":"#e8b830",0,0,0,l);m.rotation.z=x*Math.PI/6}const h=Q(0,2.28,.05,t),f=.95;g(1.05,.88,f,e,0,.44,0,h);const d=Q(0,0,0,h);en(d,f,{glowEyes:"#7cff6b",mouth:"none",eyeY:.6,eyeTall:.28});for(let x=-2;x<=2;x++)g(.08,.16,.04,"#3a3f48",x*.13,.2,f/2+.02,h);g(.44,.08,.05,"#4a4f58",-0,.34,f/2+.03,h),g(1.12,.26,1.02,"#2f4fa0",0,.98,0,h),g(1.14,.06,.42,"#1f2f70",0,.86,.6,h),g(.26,.2,.05,rt("#ffd93b",{glow:.5}),0,1,.52,h);const p=Q(-1.1,2,0,t),_=Q(1.1,2,0,t);for(const[x,m]of[[p,-1],[_,1]])g(.68,.52,.76,"#8a9098",m*.05,.08,0,x),g(.46,.9,.5,n,0,-.5,0,x),g(.76,.68,.76,e,0,-1.2,.02,x),g(.78,.1,.78,"#e8b830",0,-.88,.02,x);return i.userData.parts={rig:t,legL:s,legR:a,body:r,head:h,armL:p,armR:_,gearB:l,gearF:o},{root:i,rig:t,legL:s,legR:a,body:r,head:h,armL:p,armR:_,gearB:l,gearF:o,colors:["#c07a3e","#8a9098","#e8b830","#7cff6b"]}}function cg(){const i=new Nt,t=Q(0,0,0,i),e=Dt("wood"),n=Dt("leaves"),s=Q(-.46,.85,0,t),a=Q(.46,.85,0,t);for(const d of[s,a])g(.56,.85,.62,e,0,-.42,0,d),g(.68,.24,.78,"#4a6b28",0,-.74,.08,d);const r=Q(0,.85,0,t);g(1.75,1.35,1.35,e,0,.68,0,r),g(1.86,.36,1.44,n,0,1.24,0,r),g(.7,.45,.08,"#5aa03a",-.25,.55,.69,r),g(.45,.35,.08,"#72bf44",.4,.8,.69,r);const o=Q(0,2.2,.08,t),c=1.05;g(1.18,.96,c,e,0,.48,0,o);const l=Q(0,.04,0,o);en(l,c,{eye:"#fff8d8",pupil:"#2b4a12",mouth:"grin",mouthColor:"#3a1f0d",blushColor:"#ff96a8",eyeY:.58,eyeTall:.3}),g(1.45,.42,1.35,n,0,1.08,0,o),g(.95,.32,.95,n,0,1.38,-.05,o);for(const[d,p,_,x]of[[-.48,1.28,.52,"#ff4f7b"],[.05,1.56,.28,"#ffd93b"],[.5,1.26,.45,"#ff8af0"],[-.35,1.48,-.35,"#6be4ff"]])g(.24,.22,.24,rt(x,{glow:.35}),d,p,_,o);const h=Q(-1.16,1.92,0,t),f=Q(1.16,1.92,0,t);for(const[d,p]of[[h,-1],[f,1]])g(.68,.54,.72,n,p*.05,.08,0,d),g(.5,.95,.52,e,0,-.52,0,d),g(.76,.66,.76,e,0,-1.18,.04,d),g(.8,.16,.8,n,0,-.88,.04,d);return{root:i,rig:t,legL:s,legR:a,body:r,head:o,armL:h,armR:f,colors:["#5fbf3a","#8a5a36","#ffd93b","#ff6b8a"]}}function lg(){const i=new Nt,t=Q(0,0,0,i),e=Dt("metal"),n=Dt("gold"),s="#3668c4",a=Q(-.56,1.2,0,t),r=Q(.56,1.2,0,t);for(const _ of[a,r])g(.64,1.2,.7,s,0,-.6,0,_),g(.76,.3,.96,e,0,-1.05,.1,_),g(.68,.14,.74,n,0,-.45,0,_);const o=Q(0,1.2,0,t);g(2.05,1.6,1.28,s,0,.8,0,o),g(2.12,.18,1.34,n,0,.14,0,o),g(1.3,.92,.1,"#26324d",0,.86,.65,o);const c=Q(0,.86,.74,o);for(let _=0;_<3;_++){const x=g(.68,.68,.08,n,0,0,0,c);x.rotation.z=_*Math.PI/6}g(.32,.32,.12,rt("#4ff0ff",{glow:1.3}),0,0,.03,c);const l=Q(0,.95,-.72,o);for(let _=0;_<3;_++){const x=g(1.05,1.05,.1,n,0,0,0,l);x.rotation.z=_*Math.PI/6}const h=Q(0,2.78,.06,t),f=1.1;g(1.24,1,f,e,0,.5,0,h),g(1.02,.34,.08,"#1b2438",0,.58,f/2+.02,h),g(.28,.22,.06,rt("#5ff2ff",{glow:1.4,flat:!0}),-.24,.58,f/2+.06,h),g(.28,.22,.06,rt("#5ff2ff",{glow:1.4,flat:!0}),.24,.58,f/2+.06,h),g(.56,.14,.05,"#2b3448",0,.24,f/2+.03,h),g(.42,.06,.05,rt("#ffd93b",{glow:.7,flat:!0}),0,.24,f/2+.05,h),g(1.3,.24,1.16,s,0,1.08,0,h),g(.14,.55,.14,e,0,1.45,0,h),g(.28,.28,.28,rt("#ff6b4a",{glow:1.2}),0,1.78,0,h);const d=Q(-1.38,2.45,0,t),p=Q(1.38,2.45,0,t);for(const[_,x]of[[d,-1],[p,1]])g(.82,.64,.88,n,x*.06,.1,0,_),g(.56,1.05,.6,s,0,-.58,0,_),g(.92,.82,.92,e,0,-1.36,.04,_),g(.45,.45,.1,rt("#5ff2ff",{glow:1}),0,-1.36,.52,_);return{root:i,rig:t,legL:a,legR:r,body:o,head:h,armL:d,armR:p,gearB:l,gearF:c,colors:["#3668c4","#ffd93b","#5ff2ff","#a7b0ba"]}}function hg(){const i=new Nt,t=Q(0,0,0,i),e=Dt("gold"),n=Dt("metal"),s="#6a38b8",a="#d63a52",r=Q(-.68,1.42,0,t),o=Q(.68,1.42,0,t);for(const u of[r,o])g(.76,1.42,.82,s,0,-.71,0,u),g(.88,.36,1.1,e,0,-1.24,.12,u),g(.8,.18,.86,e,0,-.45,0,u);const c=Q(0,1.42,0,t);g(2.45,1.92,1.5,s,0,.96,0,c),g(2.54,.24,1.58,e,0,.16,0,c),g(2.54,.24,1.58,e,0,1.82,0,c);const l=Q(0,1.02,.82,c);for(let u=0;u<4;u++){const A=g(.86,.86,.1,e,0,0,0,l);A.rotation.z=u*Math.PI/8}g(.42,.42,.14,rt("#ff5ae0",{glow:1.4}),0,0,.04,l);const h=g(2.2,2.35,.14,a,0,.55,-.84,c);h.rotation.x=.14,g(2.26,.22,.18,"#fff7e6",0,1.72,-.82,c);const f=Q(0,1.25,-.96,c);for(let u=0;u<3;u++){const A=g(1.35,1.35,.1,e,0,0,0,f);A.rotation.z=u*Math.PI/6}const d=Q(0,3.34,.08,t),p=1.26;g(1.42,1.18,p,n,0,.59,0,d);const _=Q(0,.05,0,d);en(_,p,{glowEyes:"#ffd93b",mouth:"none",eyeY:.62,eyeTall:.26}),g(.76,.16,.1,"#ffffff",0,.36,p/2+.06,d),g(.22,.22,.1,"#ffffff",-.42,.42,p/2+.06,d),g(.22,.22,.1,"#ffffff",.42,.42,p/2+.06,d),g(.44,.1,.05,"#2a1838",0,.2,p/2+.04,d),g(1.52,.32,1.38,e,0,1.3,0,d);for(const[u,A]of[[-.56,.56],[0,.58],[.56,.56],[-.56,-.56],[.56,-.56]])g(.24,.44,.24,e,u,1.66,A,d);g(.26,.26,.1,rt("#ff3b5c",{glow:1.2}),0,1.36,.72,d),g(.2,.2,.1,rt("#4fd8ff",{glow:1.2}),-.5,1.36,.72,d),g(.2,.2,.1,rt("#7cff6b",{glow:1.2}),.5,1.36,.72,d);const x=Q(-1.66,2.95,0,t),m=Q(1.66,2.95,0,t);for(const[u,A]of[[x,-1],[m,1]])g(1,.82,1.05,e,A*.08,.14,0,u),g(.68,1.28,.72,s,0,-.68,0,u),g(1.12,1,1.12,e,0,-1.62,.05,u),g(.55,.55,.14,rt("#ff5ae0",{glow:1.2}),0,-1.62,.62,u);return{root:i,rig:t,legL:r,legR:o,body:c,head:d,armL:x,armR:m,gearB:f,gearF:l,colors:["#6a38b8","#ffd93b","#ff5ae0","#d63a52","#4fd8ff"]}}function fg(){const i=hn({skin:"#76c44e",shirt:"#3a868c",sleeve:"#3a868c",pants:"#3e4c68",shoes:"#5a3b22",hands:"#76c44e",headSize:.74,face:{mouth:"grin",pupil:"#1a3818",blush:!1,eyeTall:.28}}),t=i.hs;for(const r of[-.18,.18])g(.09,.56,.44,"#6e4526",r,.34,0,i.body);g(.7,.11,.44,"#5a3820",0,.1,0,i.body),g(.14,.12,.05,"#e8b830",0,.1,.23,i.body);const e=Dt("barrelWood"),n="#68737d";g(.98,.14,.98,e,0,t+.12,0,i.head),g(.98,.92,.14,e,0,t*.54,-.44,i.head),g(.14,.92,.92,e,-.44,t*.54,0,i.head),g(.14,.92,.92,e,.44,t*.54,0,i.head),g(1.02,.12,1.02,n,0,.04,0,i.head),g(1.02,.1,1.02,n,0,t+.04,0,i.head);for(const r of[-1,1])g(.12,.28,.28,"#4a535c",r*.54,t*.54,0,i.head);g(.94,.12,.12,n,0,t*.94,.44,i.head),g(.94,.12,.12,n,0,t*.12,.44,i.head);const s=new Gt(new Ve(.74,.68,.04),new re({color:"#9ff6ff",transparent:!0,opacity:.28,depthWrite:!1}));s.position.set(0,t*.53,.46),s.userData.noFlash=!0,i.head.add(s);for(const[r,o,c,l,h,f]of[[-.22,t+.22,.18,.22,.12,.45],[.18,t+.23,-.1,.28,.12,.36],[.36,t+.04,.32,.14,.42,.12],[-.38,t+.06,.28,.12,.34,.12]])g(l,h,f,"#4b9e3d",r,o,c,i.head);const a=Q(0,0,0,i.handR);return a.rotation.x=-.55,g(.09,.09,1.25,Dt("wood"),0,0,.45,a),g(.34,.07,.56,Dt("plank"),0,0,1.24,a),i.weapon=a,i.colors=["#76c44e","#8c5a32","#52deec","#4b9e3d"],i}function ll(i=!1){const t=new Nt,e=Q(0,0,0,t),n=i?.52:1.08,s=new Aa({color:"#5cf4eb",emissive:new Ht("#1ea8b8"),emissiveIntensity:.55,transparent:!0,opacity:.68}),a=new Gt(new Ve(n,n,n),s);a.position.y=n/2,a.castShadow=!0,e.add(a),g(n*.58,n*.58,n*.58,rt("#22bfd0",{glow:.7}),0,n*.48,0,e),g(n*.22,n*.12,n*.12,rt("#ffffff",{glow:.9,flat:!0}),-n*.28,n*.82,n*.44,e);const r=Q(0,0,0,e);return en(r,n,{eye:"#102830",pupil:"#0b1c22",mouth:"smile",mouthColor:"#10303a",blushColor:"#88fff6",eyeY:.54,mouthY:.28,eyeTall:.22}),{root:t,rig:e,outer:a,size:n,colors:["#5cf4eb","#22bfd0","#b6ffff"]}}function dg(){const i="#ecebe2",t=hn({skin:i,shirt:"#dddbd0",sleeve:i,pants:"#d2d0c5",shoes:"#b8b6aa",hands:i,headSize:.78,bodyW:.52,limbW:.18,face:{eye:"#2b283a",pupil:"#8be8ff",mouth:"smile",mouthColor:"#484356",blush:!1,eyeTall:.28}});for(const a of[.18,.32,.46])g(.54,.04,.42,"#a8a69a",0,a,0,t.body);const e=Q(-.08,.08,.28,t.handL);g(.86,1.04,.14,Dt("mossyCrypt"),0,0,0,e),g(.92,.1,.18,"#5a6b6c",0,.5,0,e),g(.92,.1,.18,"#5a6b6c",0,-.5,0,e);const n=rt("#a2c8be",{glow:.35});g(.46,.08,.05,n,0,.2,.09,e),g(.08,.44,.05,n,.2,.02,.09,e),g(.42,.08,.05,n,.02,-.18,.09,e),g(.08,.26,.05,n,-.16,-.04,.09,e),g(.22,.08,.05,n,-.02,.05,.09,e),g(.32,.14,.18,"#4f9e44",-.22,.54,.02,e),t.shield=e;const s=Q(0,0,0,t.handR);return s.rotation.x=-.5,g(.14,.06,.88,Dt("metal"),0,0,.62,s),g(.36,.08,.09,"#7a5230",0,0,.18,s),g(.08,.08,.24,"#5a3a20",0,0,.02,s),t.weapon=s,t.colors=[i,"#6f8588","#4f9e44","#a7b0ba"],t}function ug(){const i=new Nt,t=Q(0,.85,0,i),e="#3d80c8",n="#f4e09a",s="#e8c468";g(.95,.5,.95,e,0,.22,0,t),g(.95,.44,.95,n,0,-.22,0,t),g(.78,.16,.78,e,0,.52,0,t),g(.78,.14,.78,n,0,-.48,0,t);const a=Q(0,-.35,0,t);en(a,.96,{mouth:"o",mouthColor:"#c8723a",eyeY:.52,mouthY:.26,pupil:"#162844"});const r=[[0,.66,0],[.55,.26,.3],[-.55,.26,.3],[.55,.26,-.3],[-.55,.26,-.3],[.54,-.24,.28],[-.54,-.24,.28],[.3,.56,.32],[-.3,.56,.32],[.3,.56,-.32],[-.3,.56,-.32],[0,-.62,.2],[0,.2,-.58],[0,-.2,-.58]];for(const[h,f,d]of r)g(.14,.14,.14,f>0?"#68b4f4":s,h,f,d,t);const o=Q(-.54,0,.05,t);g(.28,.14,.24,"#7ac6ff",-.14,0,0,o);const c=Q(.54,0,.05,t);g(.28,.14,.24,"#7ac6ff",.14,0,0,c);const l=Q(0,.04,-.52,t);return g(.1,.44,.34,"#5ba8ee",0,0,-.16,l),{root:i,rig:t,finL:o,finR:c,tail:l,colors:[e,n,"#7ac6ff","#ffd93b"]}}function pg(){const i=new Nt,t=Q(0,1.5,0,i),e="#6e42ad",n="#4a2a7d",s=rt("#4ef6ff",{glow:1});g(.46,.52,.42,n,0,-.14,0,t);const a=Q(0,.08,.1,t),r=.54;g(r,r,r,e,0,r/2,0,a),en(a,r,{glowEyes:"#ff96e6",mouth:"smile",mouthColor:"#ffffff",eyeY:.52,mouthY:.22});for(const l of[-1,1])g(.14,.26,.12,e,l*.2,r+.1,0,a),g(.08,.16,.05,"#b67aff",l*.2,r+.08,.05,a);const o=Q(-.22,.06,-.04,t);g(.75,.06,.48,e,-.38,0,0,o),g(.48,.06,.36,e,-.92,.05,.04,o),g(1.18,.08,.09,s,-.6,.02,.24,o),g(.95,.07,.08,s,-.58,.02,-.22,o);const c=Q(.22,.06,-.04,t);return g(.75,.06,.48,e,.38,0,0,c),g(.48,.06,.36,e,.92,.05,.04,c),g(1.18,.08,.09,s,.6,.02,.24,c),g(.95,.07,.08,s,.58,.02,-.22,c),{root:i,rig:t,head:a,wingL:o,wingR:c,colors:[e,"#4ef6ff","#b67aff","#ff96e6"]}}function mg(){const i=new Nt,t=Q(0,0,0,i),e="#e6722a",n="#f5923e",s="#b64a16",a=Dt("mossyCrypt"),r=Q(0,.72,0,t);g(1.9,.85,1.85,e,0,.32,0,r),g(1.65,.3,1.55,n,0,.8,0,r);for(const f of[-.42,.42])g(.16,.34,.16,e,f,.72,.88,r),g(.26,.26,.22,"#ffffff",f,.92,.92,r),g(.14,.14,.06,"#1e1828",f,.92,1.04,r);g(.56,.1,.06,"#5c1f0a",0,.28,.94,r);const o=Q(0,.95,-.1,r);g(1.85,.36,1.55,a,0,.14,0,o);for(const f of[-.66,.66])g(.42,1.15,.48,a,f,.85,0,o);g(1.76,.42,.54,a,0,1.56,0,o),g(1.25,.24,.48,Dt("cryptStone"),0,1.84,0,o),g(.45,.22,.58,"#4ea042",-.52,1.72,.04,o),g(.22,.58,.14,"#4ea042",-.78,1.24,.28,o),g(.32,.18,.56,"#5ab84c",.48,.36,.45,o);const c=[];for(const f of[-1,1])for(let d=0;d<3;d++){const p=.48-d*.48,_=Q(f*.92,.55,p,t);g(.68,.22,.22,s,f*.34,.02,0,_);const x=g(.22,.68,.22,e,f*.68,-.26,0,_);x.rotation.z=f*.22,c.push({p:_,sx:f,i:d})}const l=Q(-.98,.85,.72,t),h=Q(.98,.85,.72,t);for(const[f,d]of[[l,-1],[h,1]])g(.42,.38,.65,s,d*.18,0,.28,f),g(.76,.64,.92,n,d*.26,.06,.95,f),g(.3,.22,.48,e,d*.04,.22,1.54,f),g(.3,.2,.46,s,d*.04,-.14,1.52,f);return{root:i,rig:t,body:r,legs:c,armL:l,armR:h,colors:[e,n,"#6f8588","#4ea042","#7ef6ff"]}}function gg(){const i="#ecebe2",t="#225e66",e="#59328f",n=Dt("gold"),s=hn({skin:i,shirt:t,sleeve:t,pants:e,shoes:"#2c1f44",hands:i,headSize:.92,legH:.78,bodyH:.98,bodyW:.88,limbW:.3,face:{eye:"#1a1e2e",pupil:"#5ff6ff",mouth:"smile",mouthColor:"#363244",blush:!1,eyeTall:.3}}),a=s.hs;g(1.06,.72,.66,e,0,-.34,0,s.body),g(1.1,.12,.7,n,0,-.66,0,s.body),g(.32,.92,.48,e,0,.42,.04,s.body),g(.92,.12,.48,n,0,.12,0,s.body),g(.24,.28,.08,rt("#4ff4ff",{glow:1.2}),0,.68,.26,s.body);for(const l of[s.armL,s.armR])g(.46,.24,.48,e,0,.04,0,l),g(.48,.08,.5,n,0,.16,0,l);g(a+.18,.22,a+.18,t,0,a+.06,0,s.head),g(.14,a+.1,a+.18,t,-(a/2+.09),a*.52,0,s.head),g(.14,a+.1,a+.18,t,a/2+.09,a*.52,0,s.head),g(a+.18,a+.12,.16,t,0,a*.52,-(a/2+.08),s.head),g(a+.22,.24,a+.22,n,0,a+.24,0,s.head);for(const[l,h]of[[-.4,.44],[0,.46],[.4,.44],[-.4,-.44],[.4,-.44]])g(.18,.28,.18,n,l,a+.48,h,s.head);g(.18,.18,.06,rt("#4ff4ff",{glow:1.3}),0,a+.26,a/2+.14,s.head);const r=Q(0,0,0,s.handR);g(.12,2.35,.12,Dt("metal"),0,.45,0,r),g(.32,.14,.32,n,0,1.56,0,r);const o=Q(0,1.98,0,r),c=g(.38,.58,.38,rt("#52ecff",{glow:1.3}),0,0,0,o);return c.rotation.y=Math.PI/4,g(.22,.72,.22,rt("#d6ffff",{glow:1.5}),0,.04,0,o),s.root.scale.setScalar(1.28),s.staff=r,s.crystal=o,s.colors=[t,e,"#ffd93b","#52ecff",i],s}function _g(){const i=new Nt,t=Q(0,0,0,i),e=Dt("mossyCrypt"),n=Dt("cryptStone"),s="#52a044",a=rt("#4cf8ff",{glow:1.4,flat:!0}),r=Q(-.74,1.5,0,t),o=Q(.74,1.5,0,t);for(const[m,u]of[[r,-1],[o,1]])g(.84,1.5,.9,e,0,-.75,0,m),g(.96,.36,1.12,n,0,-1.32,.1,m),g(.46,.1,.06,a,0,-.58,.47,m),g(.1,.34,.06,a,u*.16,-.78,.47,m),g(.42,.18,.4,s,u*.2,-.15,.28,m);const c=Q(0,1.5,0,t);g(2.65,2.05,1.58,e,0,1.02,0,c),g(2.74,.3,1.66,s,0,1.98,0,c),g(.92,.92,.16,"#26383e",0,1.08,.78,c);const l=Q(0,1.08,.9,c);g(.56,.56,.56,rt("#4cf8ff",{glow:1.5}),0,0,0,l).rotation.set(Math.PI/4,Math.PI/4,0),g(.28,.28,.28,rt("#ffffff",{glow:1.8,flat:!0}),0,0,.1,l);for(const m of[-1,1])g(.42,.1,.06,a,m*.85,1.32,.81,c),g(.1,.44,.06,a,m*.98,1.12,.81,c),g(.34,.1,.06,a,m*.82,.92,.81,c);const f=Q(0,3.55,.08,t),d=1.24;g(1.38,1.16,d,e,0,.58,0,f),g(1.44,.24,d+.08,s,0,1.18,0,f);const p=Q(0,.06,0,f);en(p,d,{glowEyes:"#62fbff",mouth:"none",eyeY:.58,eyeTall:.22}),g(.84,.14,.08,n,0,.92,d/2+.03,f),g(.54,.1,.06,"#28363a",0,.22,d/2+.03,f);const _=Q(-1.76,3.12,0,t),x=Q(1.76,3.12,0,t);for(const[m,u]of[[_,-1],[x,1]])g(1.08,.92,1.12,e,fa(u)*.08,.16,0,m),g(1.12,.22,1.16,s,fa(u)*.08,.62,0,m),g(.76,1.36,.82,n,0,-.72,0,m),g(1.16,1.06,1.16,e,0,-1.72,.06,m),g(.42,.1,.06,a,fa(u)*.1,.18,.58,m),g(.1,.42,.06,a,fa(u)*.25,.02,.58,m),g(.46,.1,.06,a,0,-1.62,.66,m),g(.1,.4,.06,a,0,-1.8,.66,m);return{root:i,rig:t,legL:r,legR:o,body:c,head:f,armL:_,armR:x,core:l,colors:["#6f8588","#52a044","#4cf8ff","#ffffff"]}}function fa(i){return i<0?-1:1}const xg={zombie:{name:"Goofy Zombie",hp:60,speed:2.55,radius:.55,dmg:14,range:1.48,cd:1.18,stars:16,heartChance:1,heartValue:15,build:ag},skeleton:{name:"Skeleton Archer",hp:49,speed:2.8,radius:.52,dmg:12,range:8.8,cd:1.75,stars:20,heartChance:1,heartValue:15,build:rg},boss:{name:"CAPTAIN CLANK JR.",tier:"MINI-BOSS",tierClass:"mini",hp:690,damageScale:.7,speed:2.45,radius:1.25,dmg:24,slamDmg:29,chargeDmg:22,punchDmg:19,slamRad:4.3,range:2.4,cd:1.35,stars:45,heartDrops:3,heartValue:20,build:og,isBoss:!0},bramble:{name:"BRAMBLE CHOMPER",tier:"MINI-BOSS",tierClass:"mini",hp:648,damageScale:.7,speed:2.35,radius:1.3,dmg:22,slamDmg:26,punchDmg:18,slamRad:4.5,range:2.5,cd:1.4,stars:45,heartDrops:3,heartValue:20,build:cg,isBoss:!0},midboss:{name:"GENERAL GEARBOT",tier:"MIDDLE BOSS",tierClass:"middle",hp:1044,damageScale:.7,speed:2.55,radius:1.45,dmg:26,slamDmg:32,chargeDmg:24,punchDmg:22,slamRad:4.9,range:2.8,cd:1.25,stars:65,heartDrops:4,heartValue:20,build:lg,isBoss:!0},finalboss:{name:"EMPEROR CLANK-REX",tier:"FINAL BOSS",tierClass:"final",hp:1548,damageScale:.7,speed:2.65,radius:1.7,dmg:30,slamDmg:34,chargeDmg:26,punchDmg:24,slamRad:5.5,range:3.1,cd:1.15,stars:100,heartDrops:5,heartValue:20,build:hg,isBoss:!0},bubbleDiver:{name:"Bubble Diver",hp:72,speed:2.65,radius:.58,dmg:17,range:1.6,cd:1.25,stars:18,heartChance:1,heartValue:15,build:fg},crystalSlime:{name:"Crystal Slime",hp:66,speed:2.45,radius:.62,dmg:15,range:1.35,cd:1.2,stars:16,heartChance:.75,heartValue:15,splits:!0,build:()=>ll(!1)},miniSlime:{name:"Mini Crystal Slime",hp:28,speed:3.1,radius:.36,dmg:10,range:1.05,cd:1.05,stars:12,heartChance:1,heartValue:15,build:()=>ll(!0)},shieldSkeleton:{name:"Shield Skeleton",hp:78,speed:2.5,radius:.58,dmg:18,range:1.55,cd:1.25,stars:20,heartChance:1,heartValue:15,hasShield:!0,build:dg},glowPuffer:{name:"Glow-Puffer",hp:58,speed:2.75,radius:.58,dmg:0,range:2.4,cd:2.6,stars:18,heartChance:1,heartValue:15,flying:!0,build:ug},crystalBat:{name:"Crystal Bat",hp:54,speed:3.55,radius:.5,dmg:16,range:7.5,cd:2.2,stars:18,heartChance:1,heartValue:15,flying:!0,build:pg},snapperClaw:{name:"SNAPPER CLAW",tier:"MINI-BOSS",tierClass:"mini",hp:780,damageScale:.7,speed:2.8,radius:1.5,dmg:24,slamDmg:28,punchDmg:20,slamRad:4.6,range:2.7,cd:1.3,stars:55,heartDrops:3,heartValue:20,build:mg,isBoss:!0},cryptCaller:{name:"CRYPT CALLER",tier:"MIDDLE BOSS",tierClass:"middle",hp:1180,damageScale:.7,speed:2.65,radius:1.1,dmg:26,slamDmg:30,punchDmg:20,slamRad:5,range:7.5,cd:1.4,stars:75,heartDrops:4,heartValue:20,build:gg,isBoss:!0},sunkenTitan:{name:"THE SUNKEN TITAN",tier:"BIG BOSS",tierClass:"titan",hp:1750,damageScale:.7,speed:2.5,radius:1.8,dmg:32,slamDmg:36,punchDmg:26,slamRad:5.6,range:3.3,cd:1.2,stars:100,heartDrops:5,heartValue:20,build:_g,isBoss:!0}};class hl{constructor(t,e,n,s,a,r,o,c=null){this.scene=t,this.kind=e,this.spec=xg[e],this.fx=s,this.projectiles=a,this.pickups=r,this.onDefeat=o,this.onSummon=c,this.model=this.spec.build(),this.root=this.model.root,this.pos=n.clone(),this.pos.y=0,this.yaw=0,this.radius=this.spec.radius,this.maxHp=this.spec.hp,this.hp=this.maxHp,this.alive=!0,this.isBoss=!!this.spec.isBoss,this.phase2=!1,this.animT=Math.random()*6,this.spawnPop=.4,this.flashT=0,this.slowT=0,this.cd=.7+Math.random()*.45,this.knockVel=new b,this.nav={avoidSide:Math.random()<.5?1:-1},this.state="chase",this.stateT=0,this.slamCd=2.8,this.specialCd=4.6,this.summonCd=8.5,this.bubbleCd=3.2,this.beamTicks=0,this.beamAngle=0,this.strafeDir=Math.random()<.5?1:-1,this.strafeT=2.4,this.chargeDir=new b,this.leapStart=new b,this.leapTarget=new b,this.swoopDir=new b,this.telegraph=null,this.isBoss||this._buildMiniBar(),this.root.position.copy(this.pos),this.root.scale.setScalar(.01),t.add(this.root),this.fx.puff(this.pos,this.isBoss?14:7,"#ffffff"),ft.play("spawn")}_buildMiniBar(){const t=new Nt;t.position.y=this.kind==="crystalBat"?2.55:this.kind==="miniSlime"?1.15:2.35;const e=new Gt(new Ei(1.1,.16),new re({color:"#1b1d2a",side:pe})),n=new Gt(new Ei(1.02,.1),new re({color:"#ff5268",side:pe}));n.position.z=.01,e.userData.noFlash=n.userData.noFlash=!0,t.add(e,n),t.visible=!1,this.root.add(t),this.bar={g:t,fill:n}}takeDamage(t,{knockDir:e=null,knockback:n=2.5,crit:s=!1,slow:a=0,word:r=null,attackerPos:o=null,bypassShield:c=!1}={}){if(!this.alive)return;if(this.spec.hasShield&&!c&&o){const h=Math.atan2(o.x-this.pos.x,o.z-this.pos.z);if(Math.abs(ye(this.yaw,h))<1.12){ft.play("tink"),this.fx.burst(this.pos.clone().add(new b(Math.sin(this.yaw)*.6,1.1,Math.cos(this.yaw)*.6)),{count:10,colors:["#ffffff","#ffd93b","#bfeaff"],speed:5,up:3,size:.12,life:.35}),this.fx.text(this.pos.clone().add(new b(0,2.25,0)),"CLANG!",{color:"#e8f6ff",stroke:"#2c4654",size:.66,life:.7}),e&&this.knockVel.copy(e).setY(0).normalize().multiplyScalar(1.8);return}}const l=this.spec.damageScale?Math.max(1,Math.round(t*this.spec.damageScale)):t;if(this.hp=Math.max(0,this.hp-l),this.flashT=.12,as(this.root,!0,ss),a>0&&(this.slowT=Math.max(this.slowT,a)),this.bar){this.bar.g.visible=!0;const h=Math.max(.01,this.hp/this.maxHp);this.bar.fill.scale.x=h,this.bar.fill.position.x=-(1-h)*.51}if(ft.play("bonk"),this.fx.bonk(this.pos,r),this.fx.damage(this.pos,l,{crit:s}),e&&!this.isBoss?this.knockVel.copy(e).setY(0).normalize().multiplyScalar(n):e&&this.isBoss&&this.knockVel.copy(e).setY(0).normalize().multiplyScalar(n*.16),(this.kind==="finalboss"||this.kind==="sunkenTitan")&&!this.phase2&&this.hp>0&&this.hp<=this.maxHp*.5){this.phase2=!0,ft.play("super"),this.fx.shake(.75),this.fx.sparkleRing(this.pos,3.4,18,"star"),this.fx.confetti(this.pos.clone().add(new b(0,2.5,0)),45);const h=this.kind==="sunkenTitan"?"TIDAL OVERDRIVE!":"SUPER ROYAL MODE!";this.fx.text(this.pos.clone().add(new b(0,4.7,0)),h,{color:this.kind==="sunkenTitan"?"#5cf8ff":"#ffd93b",stroke:"#16384c",size:.85,life:1.6})}this.hp<=0&&this.die()}die(){if(this.alive){if(this.alive=!1,this._clearTelegraph(),this.scene.remove(this.root),this.spec.splits&&this.onSummon&&(this.onSummon(this.pos,"miniSlime",2),this.fx.text(this.pos.clone().add(new b(0,1.8,0)),"SPLIT!",{color:"#6ef8ff",stroke:"#124658",size:.62,life:.8})),ft.play("pop"),this.fx.pop(this.pos,this.model.colors||["#7cff6b"]),this.isBoss){const t=this.kind==="finalboss"||this.kind==="sunkenTitan"?140:90;this.fx.confetti(this.pos.clone().add(new b(0,2,0)),t),this.fx.shake(.85);const e=this.spec.heartDrops||3,n=this.spec.heartValue||20;for(let s=0;s<e;s++){const a=s/e*Math.PI*2;this.pickups.spawnHeart(this.pos.clone().add(new b(Math.cos(a)*1,0,Math.sin(a)*1)),n)}}else Math.random()<this.spec.heartChance&&this.pickups.spawnHeart(this.pos,this.spec.heartValue||15);this.pickups.spawnStars(this.pos,this.isBoss?10:4,this.spec.stars),this.onDefeat&&this.onDefeat(this)}}_clearTelegraph(){if(this.telegraph){this.scene.remove(this.telegraph.group);for(const t of this.telegraph.geos)t.dispose();for(const t of this.telegraph.mats)t.dispose();this.telegraph=null}}_createRingTelegraph(t,e,{color:n="#ff3b4f",fillCol:s="#ff4f5e",label:a="DANGER!"}={}){this._clearTelegraph();const r=new Nt;r.position.set(t.x,.09,t.z);const o=new cn(e-.22,e,44),c=new re({color:n,transparent:!0,opacity:.95,side:pe,depthWrite:!1}),l=new Gt(o,c);l.rotation.x=-Math.PI/2;const h=new bo(e,44),f=new re({color:s,transparent:!0,opacity:.24,side:pe,depthWrite:!1}),d=new Gt(h,f);d.rotation.x=-Math.PI/2,d.scale.setScalar(.08),r.add(l,d),this.scene.add(r),this.telegraph={group:r,outer:l,fill:d,outerMat:c,fillMat:f,radius:e,center:t.clone(),geos:[o,h],mats:[c,f]},a&&this.fx.text(t.clone().add(new b(0,this.isBoss?3.8:2.2,0)),a,{color:n,stroke:"#3a1420",size:this.isBoss?.74:.56,life:.95}),ft.play("warn")}_createLineTelegraph(t,e,n=8.5){this._clearTelegraph();const s=new Nt;s.position.set(t.x,.1,t.z),s.rotation.y=e;const a=new Ei(1.1,n),r=new re({color:"#ff4f7b",transparent:!0,opacity:.35,side:pe,depthWrite:!1}),o=new Gt(a,r);o.rotation.x=-Math.PI/2,o.position.z=n/2,s.add(o),this.scene.add(s),this.telegraph={group:s,fillMat:r,outerMat:r,geos:[a],mats:[r]},ft.play("warn")}cleanup(){this._clearTelegraph(),this.scene.remove(this.root)}update(t,{player:e,pet:n,level:s,camera:a,enemies:r,zoneSpawns:o}){if(!this.alive)return;if(this.animT+=t,this.spawnPop>0){this.spawnPop=Math.max(0,this.spawnPop-t);const d=1-this.spawnPop/.4,p=d<.7?d/.7*1.12:1.12-(d-.7)/.3*.12;this.root.scale.setScalar(Math.max(.01,p))}else this.root.scale.setScalar(1);this.flashT>0&&(this.flashT-=t,this.flashT<=0&&as(this.root,!1,ss)),this.slowT>0&&(this.slowT-=t,Math.random()<t*8&&this.fx.particle(this.pos.clone().add(new b((Math.random()-.5)*.9,1,(Math.random()-.5)*.9)),new b(0,.8,0),{color:"#8fe8ff",size:.12,life:.35,grav:0,floor:!1})),this.bar&&this.bar.g.visible&&this.bar.g.quaternion.copy(a.quaternion),this.knockVel.lengthSq()>.05&&(this.spec.flying?(this.pos.x+=this.knockVel.x*t,this.pos.z+=this.knockVel.z*t):xn(this.pos,this.knockVel.x*t,this.knockVel.z*t,this.radius,s),this.knockVel.multiplyScalar(Math.pow(.06,t))),this.cd>0&&(this.cd-=t);const c=(this.slowT>0?.48:1)*(this.phase2?1.18:1);let l=e;const h=Math.hypot(e.pos.x-this.pos.x,e.pos.z-this.pos.z);n&&!n.napping&&!this.isBoss&&Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z)<h*.55&&(l=n);const f={player:e,pet:n,target:l,level:s,speedMult:c,enemies:r,zoneSpawns:o};switch(this.kind){case"skeleton":this._updateSkeleton(t,f);break;case"bubbleDiver":this._updateBubbleDiver(t,f);break;case"crystalSlime":case"miniSlime":this._updateSlime(t,f);break;case"glowPuffer":this._updateGlowPuffer(t,f);break;case"crystalBat":this._updateCrystalBat(t,f);break;case"snapperClaw":this._updateSnapperClaw(t,f);break;case"cryptCaller":this._updateCryptCaller(t,f);break;case"sunkenTitan":this._updateSunkenTitan(t,f);break;default:this.isBoss?this._updateLevel1Boss(t,f):this._updateMeleeMob(t,f)}this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}_updateMeleeMob(t,{target:e,level:n,speedMult:s,enemies:a}){const r=e.pos.x-this.pos.x,o=e.pos.z-this.pos.z,c=Math.hypot(r,o);if(this.state==="windup"){if(this.stateT-=t,this.model.armR.rotation.x=-2.35,this.spec.hasShield||(this.model.armL.rotation.x=-2.35),this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd,this.model.armR.rotation.x=-1,c<=this.spec.range+.65)){const f=new b(r,0,o).normalize();e.takeDamage?e.takeDamage(this.spec.dmg,f):e.takeHit&&e.takeHit(this.spec.dmg)}return}let l=!1,h=Math.atan2(r,o);if(c>this.spec.range){const f=this.spec.speed*s;h=bn(this.pos,e.pos,f,t,this.radius,n,this.nav,a),l=!0}else this.cd<=0&&(this.state="windup",this.stateT=.34);this.yaw+=ye(this.yaw,h)*Math.min(1,t*10),Bn(this.model,this.animT*.9,l,{armBase:this.spec.hasShield?-.55:-1.35}),this.spec.hasShield&&(this.model.armL.rotation.x=-.9)}_updateBubbleDiver(t,{player:e,target:n,level:s,speedMult:a,enemies:r}){const o=s.isWater&&s.isWater(this.pos.x,this.pos.z),c=o?1.4:1;this.bubbleCd-=t,o&&Math.random()<t*8&&this.fx.particle(this.pos.clone().add(new b(0,.2,0)),new b((Math.random()-.5)*2,2.2,(Math.random()-.5)*2),{color:"#8ff8ff",size:.1,life:.35});const l=n.pos.x-this.pos.x,h=n.pos.z-this.pos.z,f=Math.hypot(l,h);if(this.state==="bubble"){if(this.stateT-=t,this.yaw+=ye(this.yaw,Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z))*Math.min(1,t*10),this.stateT<=0){this.state="chase",this.bubbleCd=4.6;const d=new b(Math.sin(this.yaw),0,Math.cos(this.yaw));this.projectiles.spawn({kind:"bubble",team:"enemy",trapBubble:!0,pos:this.pos.clone().add(new b(0,1.35,0)).addScaledVector(d,.7),vel:d.multiplyScalar(7.4),dmg:0,radius:.55,life:3,trailColor:"#9ff8ff"}),ft.play("pop")}return}if(this.bubbleCd<=0&&f>3.2&&f<11.5&&e.bubbleT<=0){this.state="bubble",this.stateT=.45;return}this._updateMeleeMob(t,{target:n,level:s,speedMult:a*c,enemies:r})}_updateSlime(t,{target:e,level:n,speedMult:s,enemies:a}){const r=e.pos.x-this.pos.x,o=e.pos.z-this.pos.z,c=Math.hypot(r,o),l=this.kind==="miniSlime"?8.5:5.5,h=Math.abs(Math.sin(this.animT*l));this.model.rig.position.y=h*(this.kind==="miniSlime"?.55:.78);const f=1+(.5-h)*.24;this.model.rig.scale.set(f,1/f,f);let d=Math.atan2(r,o);if(c>this.spec.range){const p=this.spec.speed*s*(.45+h*.9);d=bn(this.pos,e.pos,p,t,this.radius,n,this.nav,a)}else if(this.cd<=0){this.cd=this.spec.cd;const p=new b(r,0,o).normalize();e.takeDamage?e.takeDamage(this.spec.dmg,p):e.takeHit&&e.takeHit(this.spec.dmg)}this.yaw+=ye(this.yaw,d)*Math.min(1,t*10)}_updateGlowPuffer(t,{player:e,level:n,speedMult:s}){this.model.finL.rotation.z=Math.sin(this.animT*14)*.45,this.model.finR.rotation.z=-Math.sin(this.animT*14)*.45,this.model.tail.rotation.y=Math.sin(this.animT*11)*.4,this.model.rig.position.y=.85+Math.sin(this.animT*3.5)*.14;const a=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,o=Math.hypot(a,r);if(this.yaw+=ye(this.yaw,Math.atan2(a,r))*Math.min(1,t*8),this.state==="puff"){this.stateT-=t;const c=1-Math.max(0,this.stateT/1),l=1+c*.62;if(this.model.rig.scale.setScalar(l),this.telegraph&&(this.telegraph.fill.scale.setScalar(.12+c*.88),this.telegraph.fillMat.opacity=.2+c*.35),this.stateT<=0&&(this._clearTelegraph(),this.model.rig.scale.setScalar(1),this.state="chase",this.cd=this.spec.cd,this.fx.ring(this.pos,3.6,"#ffd93b",.4),this.fx.burst(this.pos.clone().add(new b(0,.9,0)),{count:18,colors:["#ffd93b","#7ef8ff","#ffffff","#3d80c8"],speed:5.5,up:4,size:.15,life:.55}),ft.play("pop"),o<=3.6+e.radius)){const f=e.pos.clone().sub(this.pos).setY(0).normalize();e.bounce(f,11.5)}return}if(this.model.rig.scale.setScalar(1),o>this.spec.range){const c=this.spec.speed*s,l=this.pos.x+a/o*c*t,h=this.pos.z+r/o*c*t;n.isLand(l,h)&&(this.pos.x=l,this.pos.z=h)}else this.cd<=0&&(this.state="puff",this.stateT=1,this._createRingTelegraph(this.pos,3.6,{color:"#ffd93b",fillCol:"#ffe868",label:"PUFF!"}))}_updateCrystalBat(t,{player:e,level:n,speedMult:s}){this.model.wingL.rotation.z=Math.sin(this.animT*18)*.72,this.model.wingR.rotation.z=-Math.sin(this.animT*18)*.72,this.model.rig.position.y=(this.state==="swoop"?.95:1.55)+Math.sin(this.animT*5)*.15;const a=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,o=Math.hypot(a,r);if(this.state==="aimSwoop"){this.stateT-=t,this.stateT<=0&&(this._clearTelegraph(),this.state="swoop",this.stateT=.58,this.swoopHit=!1,ft.play("whoosh"));return}if(this.state==="swoop"){this.stateT-=t;const c=14.5*s,l=this.pos.x+this.swoopDir.x*c*t,h=this.pos.z+this.swoopDir.z*c*t;n.isLand(l,h)&&(this.pos.x=l,this.pos.z=h),!this.swoopHit&&o<e.radius+.75&&(this.swoopHit=!0,e.takeDamage(this.spec.dmg,this.swoopDir)),this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd);return}if(this.yaw+=ye(this.yaw,Math.atan2(a,r))*Math.min(1,t*10),o>this.spec.range){const c=this.spec.speed*s,l=this.pos.x+a/o*c*t,h=this.pos.z+r/o*c*t;n.isLand(l,h)&&(this.pos.x=l,this.pos.z=h)}else if(this.cd<=0&&o>1.8){this.state="aimSwoop",this.stateT=.78;const c=Math.atan2(a,r);this.yaw=c,this.swoopDir.set(Math.sin(c),0,Math.cos(c)),this._createLineTelegraph(this.pos,c,8.5)}}_updateSkeleton(t,{target:e,level:n,speedMult:s,enemies:a}){const r=e.pos.x-this.pos.x,o=e.pos.z-this.pos.z,c=Math.hypot(r,o);if(this.state==="shoot"){if(this.yaw+=ye(this.yaw,Math.atan2(r,o))*Math.min(1,t*9),this.stateT-=t,this.model.armL.rotation.x=-1.55,this.model.armR.rotation.x=-1.55,this.stateT<=0){this.state="chase",this.cd=this.spec.cd;const d=new b(Math.sin(this.yaw),0,Math.cos(this.yaw));this.projectiles.spawn({kind:"enemyArrow",team:"enemy",pos:this.pos.clone().add(new b(0,1.05,0)).addScaledVector(d,.7),vel:d.multiplyScalar(12.2),dmg:this.spec.dmg,radius:.36,life:2.3,trailColor:"#ff7a7a"}),ft.play("shoot")}return}let l=!1,h=Math.atan2(r,o);const f=this.spec.speed*s;if(c>this.spec.range)h=bn(this.pos,e.pos,f,t,this.radius,n,this.nav,a),l=!0;else if(c<4.5){const d=new b(this.pos.x-r/Math.max(.1,c)*3,0,this.pos.z-o/Math.max(.1,c)*3);bn(this.pos,d,f*.85,t,this.radius,n,this.nav,a),l=!0}else this.cd<=0&&(this.state="shoot",this.stateT=.44,this.fx.sprite(this.pos.clone().add(new b(0,1.5,0)),"sparkle",{life:.35,scale:.7,color:"#ff8888"}));this.yaw+=ye(this.yaw,h)*Math.min(1,t*9),Bn(this.model,this.animT,l)}_updateSnapperClaw(t,{player:e,pet:n,level:s,speedMult:a,enemies:r}){const o=e.pos.x-this.pos.x,c=e.pos.z-this.pos.z,l=Math.hypot(o,c);this.slamCd-=t,this.specialCd-=t;for(const x of this.model.legs)x.p.rotation.z=Math.sin(this.animT*12+x.i*1.4)*.22*x.sx;if(this.model.armL.rotation.y=Math.sin(this.animT*6)*.16,this.model.armR.rotation.y=-Math.sin(this.animT*6)*.16,this.state==="slam"){this.stateT-=t;const x=1-Math.max(0,this.stateT/1.15);if(this.model.armL.rotation.x=-x*1.8,this.model.armR.rotation.x=-x*1.8,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+x*.9),this.telegraph.fillMat.opacity=.24+x*.36),this.stateT<=0){const m=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.model.armL.rotation.x=0,this.model.armR.rotation.x=0,this.state="chase",this.slamCd=4.4,this._slamImpact(this.pos,m,this.spec.slamDmg,e,n)}return}if(this.state==="beam"){this.stateT-=t;const x=1-Math.max(0,this.stateT/1.5),m=this.beamAngle-.85+x*1.7;if(this.yaw=m,this.beamTicks-=t,this.beamTicks<=0){this.beamTicks=.16;const u=new b(Math.sin(m),0,Math.cos(m));this.projectiles.spawn({kind:"bubble",team:"enemy",trapBubble:!0,pos:this.pos.clone().add(new b(0,1.15,0)).addScaledVector(u,1.5),vel:u.multiplyScalar(10.5),dmg:10,radius:.56,life:1.8,trailColor:"#7ef8ff"}),ft.play("pop")}this.stateT<=0&&(this.state="chase",this.specialCd=5.2);return}if(this.yaw+=ye(this.yaw,Math.atan2(o,c))*Math.min(1,t*8),this.slamCd<=0&&l<5.6){this.state="slam",this.stateT=1.15,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:"CLAW CRUSH!"});return}if(this.specialCd<=0&&l<13.5){this.state="beam",this.stateT=1.5,this.beamTicks=0,this.beamAngle=Math.atan2(o,c),this.fx.text(this.pos.clone().add(new b(0,3.6,0)),"BUBBLE BEAM!",{color:"#7ef8ff",stroke:"#10445a",size:.72,life:1}),ft.play("warn");return}this.strafeT-=t,this.strafeT<=0&&(this.strafeT=2+Math.random()*1.5,this.strafeDir*=-1);const h=Math.atan2(o,c),d=l>4.2?1:-.3,p=this.pos.x+(Math.sin(h)*d+Math.cos(h)*this.strafeDir*.9)*3.5,_=this.pos.z+(Math.cos(h)*d-Math.sin(h)*this.strafeDir*.9)*3.5;bn(this.pos,new b(p,0,_),this.spec.speed*a,t,this.radius,s,this.nav,r)}_updateCryptCaller(t,{player:e,pet:n,level:s,speedMult:a,enemies:r,zoneSpawns:o}){this.model.crystal&&(this.model.crystal.rotation.y+=t*3.5);const c=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,h=Math.hypot(c,l);if(this.slamCd-=t,this.specialCd-=t,this.summonCd-=t,this.state==="slam"){this.stateT-=t;const d=1-Math.max(0,this.stateT/1.15);if(this.model.armR.rotation.x=-2.4,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+d*.9),this.telegraph.fillMat.opacity=.24+d*.36),this.stateT<=0){const p=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.state="chase",this.slamCd=4.8,this._slamImpact(this.pos,p,this.spec.slamDmg,e,n)}return}if(this.state==="volley"){if(this.stateT-=t,this.model.armR.rotation.x=-1.9,this.stateT<=0){this.state="chase",this.cd=1.6;const d=Math.atan2(c,l),p=this.pos.clone().add(new b(0,1.8,0));for(const _ of[-.42,-.21,0,.21,.42]){const x=d+_;this.projectiles.spawn({kind:"crystalBolt",team:"enemy",pos:p,vel:new b(Math.sin(x)*11.8,0,Math.cos(x)*11.8),dmg:16,radius:.42,life:2.6,trailColor:"#52f4ff"})}ft.play("magic")}return}if(this.yaw+=ye(this.yaw,Math.atan2(c,l))*Math.min(1,t*9),this.specialCd<=0){this.specialCd=5.4;const d=o&&o.length>0?o:s.spawnPoints,p=d[Math.floor(Math.random()*d.length)];p&&(this.fx.puff(this.pos,10,"#8554c7"),this.fx.sparkleRing(this.pos,1.8,10,"sparkle"),this.pos.copy(p),this.fx.puff(this.pos,10,"#52f4ff"),this.fx.sparkleRing(this.pos,1.8,10,"star"),this.fx.text(this.pos.clone().add(new b(0,3.3,0)),"POOF!",{color:"#b67aff",stroke:"#221038",size:.65,life:.8}),ft.play("magic"));return}if(this.summonCd<=0&&this.onSummon){this.summonCd=9.5,this.onSummon(this.pos,"crystalSlime",2),this.fx.text(this.pos.clone().add(new b(0,3.5,0)),"RISE, SLIMES!",{color:"#5cf4eb",stroke:"#103844",size:.7,life:1.1}),ft.play("wave");return}if(this.slamCd<=0&&h<5.2){this.state="slam",this.stateT=1.15,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:"CRYPT NOVA!"});return}if(this.cd<=0&&h<14){this.state="volley",this.stateT=.5;return}let f=!1;h>8.5&&(bn(this.pos,e.pos,this.spec.speed*a,t,this.radius,s,this.nav,r),f=!0),Bn(this.model,this.animT*.8,f)}_updateSunkenTitan(t,{player:e,pet:n,level:s,speedMult:a,enemies:r}){this.model.core&&(this.model.core.rotation.y+=t*(this.phase2?5.5:2.2),this.model.core.rotation.x+=t*(this.phase2?3.5:1.4));const o=e.pos.x-this.pos.x,c=e.pos.z-this.pos.z,l=Math.hypot(o,c);if(this.slamCd-=t,this.specialCd-=t,this.state==="slam"){this.stateT-=t;const f=this.phase2?1.05:1.25,d=1-Math.max(0,this.stateT/f);if(this.model.armL.rotation.x=-.5-d*2.5,this.model.armR.rotation.x=-.5-d*2.5,this.model.rig.position.y=Math.sin(d*Math.PI)*.5,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+d*.9),this.telegraph.fillMat.opacity=.24+d*.36),this.stateT<=0){const p=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.model.armL.rotation.x=-.3,this.model.armR.rotation.x=-.3,this.model.rig.position.y=0,this.state="chase",this.slamCd=this.phase2?3.2:4.2,this._slamImpact(this.pos,p,this.spec.slamDmg,e,n),this.projectiles.spawnWaveRing({pos:this.pos,maxRadius:17,speed:this.phase2?8.6:6.8,dmg:18,color:"#4cf8ff"})}return}if(this.state==="volley"){if(this.stateT-=t,this.model.armL.rotation.x=-2,this.model.armR.rotation.x=-2,this.stateT<=0){this.state="chase",this.specialCd=this.phase2?4.2:5.4;const f=this.pos.clone().add(new b(0,2.2,0));if(this.phase2){for(let p=0;p<6;p++){const _=p/6*Math.PI*2+this.animT*.6;this.projectiles.spawn({kind:"bouncingOrb",team:"enemy",pos:f,vel:new b(Math.sin(_)*10.5,0,Math.cos(_)*10.5),dmg:18,radius:.56,life:4.5,bounces:3,spin:8,trailColor:"#4cf8ff"})}this.fx.sparkleRing(this.pos,3.2,14,"star"),ft.play("magic")}else this.projectiles.spawnWaveRing({pos:this.pos,maxRadius:18,speed:7.4,dmg:18,color:"#52f4ff"}),this.fx.shake(.55),ft.play("slam")}return}if(this.state==="windup"){this.stateT-=t,this.model.armR.rotation.x=-2.4,this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd,this.model.armR.rotation.x=-.3,ft.play("bonk"),l<=this.spec.range+.9&&e.takeDamage(this.spec.punchDmg,new b(o,0,c).normalize()));return}if(this.yaw+=ye(this.yaw,Math.atan2(o,c))*Math.min(1,t*6),this.slamCd<=0&&l<8.5){this.state="slam",this.stateT=this.phase2?1.05:1.25,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:"TIDAL SLAM!"});return}if(this.specialCd<=0&&l<17){this.state="volley",this.stateT=.6;const f=this.phase2?"BOUNCING CRYSTALS!":"WATER WAVE!";this.fx.text(this.pos.clone().add(new b(0,4.4,0)),f,{color:"#5cf8ff",stroke:"#103a4c",size:.74,life:1}),ft.play("warn");return}let h=!1;if(l>this.spec.range){const f=bn(this.pos,e.pos,this.spec.speed*a,t,this.radius,s,this.nav,r);this.yaw+=ye(this.yaw,f)*Math.min(1,t*8),h=!0}else this.cd<=0&&(this.state="windup",this.stateT=.44);Bn(this.model,this.animT*.65,h)}_updateLevel1Boss(t,{player:e,pet:n,level:s,speedMult:a,enemies:r}){this.model.gearF&&(this.model.gearF.rotation.z+=t*(this.state==="slam"||this.phase2?7:2.5)),this.model.gearB&&(this.model.gearB.rotation.z-=t*(this.state==="charge"||this.phase2?9:1.8));const o=e.pos.x-this.pos.x,c=e.pos.z-this.pos.z,l=Math.hypot(o,c);if(this.slamCd-=t,this.specialCd-=t,this.kind==="finalboss"&&(this.summonCd-=t),this.state==="slam"){this.stateT-=t;const f=this.phase2?1.05:1.22,d=1-Math.max(0,this.stateT/f);if(this.model.armL.rotation.x=-.5-d*2.4,this.model.armR.rotation.x=-.5-d*2.4,this.model.rig.position.y=Math.sin(d*Math.PI)*.42,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+d*.9),this.telegraph.fillMat.opacity=.22+d*.38),this.stateT<=0){const p=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.state="chase",this.slamCd=this.phase2?3.2:4.2,this.cd=1.1,this.model.armL.rotation.x=-.4,this.model.armR.rotation.x=-.4,this.model.rig.position.y=0,this._slamImpact(this.pos,p,this.spec.slamDmg,e,n)}return}if(this.state==="leap"){this.stateT-=t;const f=1-Math.max(0,this.stateT/1.1);if(this.pos.lerpVectors(this.leapStart,this.leapTarget,f),this.model.rig.position.y=Math.sin(f*Math.PI)*5.2,this.model.armL.rotation.x=-2.6,this.model.armR.rotation.x=-2.6,this.telegraph&&this.telegraph.fill.scale.setScalar(.1+f*.9),this.stateT<=0){const d=this.telegraph?this.telegraph.radius:4.6;this._clearTelegraph(),this.model.rig.position.y=0,this.model.armL.rotation.x=-.3,this.model.armR.rotation.x=-.3,this.state="chase",this.slamCd=3,this.cd=1.1,this._slamImpact(this.pos,d,this.spec.slamDmg,e,n)}return}if(this.state==="volley"){if(this.stateT-=t,this.model.armL.rotation.x=-2.1,this.model.armR.rotation.x=-2.1,this.stateT<=0){this.state="chase",this.cd=1.15;const f=this.pos.clone().add(new b(0,1.5,0));if(this.kind==="bramble"){const d=Math.atan2(o,c);for(const p of[-.32,0,.32]){const _=d+p;this.projectiles.spawn({kind:"acorn",team:"enemy",pos:f,vel:new b(Math.sin(_)*11,0,Math.cos(_)*11),dmg:14,radius:.42,life:2.4,spin:9,trailColor:"#7cff6b"})}ft.play("shoot")}else if(this.kind==="midboss"){for(let d=0;d<8;d++){const p=d/8*Math.PI*2+this.animT;this.projectiles.spawn({kind:"gear",team:"enemy",pos:f,vel:new b(Math.sin(p)*10.5,0,Math.cos(p)*10.5),dmg:16,radius:.48,life:2.6,spin:12,trailColor:"#ffd93b"})}this.fx.ring(this.pos,3.2,"#5ff2ff",.35),ft.play("magic")}else if(this.kind==="finalboss"){const d=this.phase2?12:8;for(let p=0;p<d;p++){const _=p/d*Math.PI*2+this.animT*.7;this.projectiles.spawn({kind:"royalOrb",team:"enemy",pos:f,vel:new b(Math.sin(_)*(this.phase2?11.5:9.8),0,Math.cos(_)*(this.phase2?11.5:9.8)),dmg:18,radius:.48,life:2.9,spin:10,trailColor:"#ff5ae0"})}this.fx.sparkleRing(this.pos,2.8,12,"star"),ft.play("magic")}}return}if(this.state==="charge"){this.stateT-=t;const f=(this.kind==="midboss"?6.4:5.6)*a;xn(this.pos,this.chargeDir.x*f*t,this.chargeDir.z*f*t,this.radius,s),this.model.armL.rotation.x=-1.6,this.model.armR.rotation.x=-1.6,this.model.legL.rotation.x=Math.sin(this.animT*14)*.7,this.model.legR.rotation.x=-Math.sin(this.animT*14)*.7,Math.random()<t*15&&this.fx.puff(this.pos,1,"#f4efe1"),l<this.radius+e.radius+.35&&(e.takeDamage(this.spec.chargeDmg||22,this.chargeDir),this.state="chase",this.cd=1.15),this.stateT<=0&&(this.state="chase",this.cd=1.05);return}if(this.state==="windup"){this.stateT-=t,this.model.armR.rotation.x=-2.4,this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd,this.model.armR.rotation.x=-.3,ft.play("bonk"),l<=this.spec.range+.85&&e.takeDamage(this.spec.punchDmg||19,new b(o,0,c).normalize()));return}if(this.yaw+=ye(this.yaw,Math.atan2(o,c))*Math.min(1,t*6),this.kind==="finalboss"&&this.summonCd<=0&&l<16&&(this.summonCd=11.5,this.onSummon&&(this.onSummon(this.pos,"zombie",2),this.fx.text(this.pos.clone().add(new b(0,4.4,0)),"MINIONS, ROLL OUT!",{color:"#7cff6b",stroke:"#1a4a1a",size:.68,life:1.1}))),this.slamCd<=0&&l<(this.phase2?11.5:6.2)){this.kind==="finalboss"&&this.phase2&&l>4.2&&s.walkable(e.pos.x,e.pos.z,1.4)?(this.state="leap",this.stateT=1.1,this.leapStart.copy(this.pos),this.leapTarget.copy(e.pos),this._createRingTelegraph(this.leapTarget,4.8,{label:"ROYAL LEAP!"})):(this.state="slam",this.stateT=this.phase2?1.05:1.22,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:this.kind==="bramble"?"VINE STOMP!":"DANGER!"}));return}if(this.specialCd<=0&&l<13.5){if(this.kind==="boss"&&l>4.5){this.state="charge",this.stateT=1.15,this.specialCd=6.5,this.chargeDir.set(o,0,c).normalize(),this.fx.text(this.pos.clone().add(new b(0,3.5,0)),"CHOO-CHOO!",{color:"#ffd93b",stroke:"#5a2a00",size:.65,life:.8}),ft.play("warn");return}else if(this.kind==="midboss"&&Math.random()<.45&&l>5){this.state="charge",this.stateT=1.15,this.specialCd=5.5,this.chargeDir.set(o,0,c).normalize(),this.fx.text(this.pos.clone().add(new b(0,3.8,0)),"TURBO CHARGE!",{color:"#5ff2ff",stroke:"#10305a",size:.68,life:.9}),ft.play("warn");return}else if(this.kind==="bramble"||this.kind==="midboss"||this.kind==="finalboss"){this.state="volley",this.stateT=.55,this.specialCd=this.phase2?4.2:5.4;const f=this.kind==="bramble"?"ACORN POP!":this.kind==="midboss"?"GEAR BARRAGE!":"CROWN STARS!";this.fx.text(this.pos.clone().add(new b(0,3.9,0)),f,{color:"#ffd93b",stroke:"#4a185a",size:.68,life:.9}),ft.play("warn");return}}let h=!1;if(l>this.spec.range){const f=bn(this.pos,e.pos,this.spec.speed*a,t,this.radius,s,this.nav,r);this.yaw+=ye(this.yaw,f)*Math.min(1,t*8),h=!0}else this.cd<=0&&(this.state="windup",this.stateT=.42);Bn(this.model,this.animT*.72,h)}_slamImpact(t,e,n,s,a){if(ft.play("slam"),this.fx.shake(.8),this.fx.ring(t,e,"#ff5a5a",.48),this.fx.ring(t,e*.65,"#ffd93b",.34),this.fx.burst(t.clone().add(new b(0,.35,0)),{count:26,colors:this.model.colors||["#ffd93b","#ff6b4a","#ffffff"],speed:6.5,up:5.5,size:.22,life:.75}),Math.hypot(s.pos.x-t.x,s.pos.z-t.z)<=e+s.radius*.5){const o=s.pos.clone().sub(t).setY(0).normalize();s.takeDamage(n,o)}a&&!a.napping&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<=e&&a.takeHit(Math.round(n*.85))}}const vg=new Set(["boss","bramble","midboss","finalboss","snapperClaw","cryptCaller","sunkenTitan"]),fl={1:[{zone:0,title:"WAVE 1!",sub:"4 Goofy Green Zombies",mobs:["zombie","zombie","zombie","zombie"]},{zone:0,title:"WAVE 2!",sub:"4 Zombies + 2 Skeleton Archers",mobs:["zombie","zombie","zombie","zombie","skeleton","skeleton"]},{zone:0,title:"MINI-BOSS 1!",sub:"Captain Clank Jr. Approaches!",mobs:["boss"],isBoss:!0},{zone:1,triggerZ:-21,travelTitle:"HEAD NORTH!",travelSub:"Cross Bridge to Clockwork Courtyard",title:"MINI-BOSS 2!",sub:"Bramble Chomper + Forest Squad!",mobs:["bramble","zombie","zombie","skeleton","skeleton"],isBoss:!0},{zone:1,title:"MIDDLE BOSS!",sub:"General Gearbot Deploys!",mobs:["midboss","skeleton","skeleton"],isBoss:!0},{zone:2,triggerZ:-61,travelTitle:"ONWARD TO VICTORY!",travelSub:"Cross Grand Bridge to Sun Crown Arena!",title:"FINAL BOSS!",sub:"Emperor Clank-Rex Awakens!",mobs:["finalboss"],isBoss:!0}],2:[{zone:0,triggerZ:12,travelTitle:"SUNKEN CRYPT!",travelSub:"Enter Tidepool Courtyard for Mini-Boss!",travelHint:"ENTER COURTYARD ↑",title:"MINI-BOSS: SNAPPER CLAW!",sub:"Bubble Divers & Crystal Slimes!",mobs:["bubbleDiver","bubbleDiver","bubbleDiver","crystalSlime","crystalSlime","snapperClaw"],isBoss:!0},{zone:1,triggerZ:-31,travelTitle:"MINI-BOSS DEFEATED!",travelSub:"Head North to Crystal Sanctum for Middle Boss!",travelHint:"TO CRYSTAL SANCTUM ↑",title:"MIDDLE BOSS: CRYPT CALLER!",sub:"Shield Skeletons, Crystal Bats & Glow-Puffer!",mobs:["shieldSkeleton","shieldSkeleton","shieldSkeleton","crystalBat","crystalBat","glowPuffer","cryptCaller"],isBoss:!0},{zone:2,triggerZ:-80,travelTitle:"MIDDLE BOSS DEFEATED!",travelSub:"Cross Bridge to Titan's Abyss for Big Boss!",travelHint:"TO TITAN'S ABYSS ↑",title:"BIG BOSS: THE SUNKEN TITAN!",sub:"The Ancient Guardian Awakens!",mobs:["bubbleDiver","shieldSkeleton","glowPuffer","glowPuffer","crystalBat","sunkenTitan"],isBoss:!0}]};class Mg{constructor(t,e,n,s,a,r){this.scene=t,this.level=e,this.islandId=e.id||1,this.waveList=fl[this.islandId]||fl[1],this.fx=n,this.projectiles=s,this.pickups=a,this.cb=r,this.enemies=[],this.waveIndex=-1,this.zoneIndex=0,this.boss=null,this.state="intro",this.timer=1.25,this.chest=null,this.chestT=0;const o=new cn(1.1,1.65,32);this.beaconMat=new re({color:"#ffd93b",transparent:!0,opacity:.85,side:pe,depthWrite:!1}),this.beacon=new Gt(o,this.beaconMat),this.beacon.rotation.x=-Math.PI/2,this.beacon.position.y=.12,this.beacon.visible=!1,t.add(this.beacon);const c=this.waveList[0];if(c&&c.triggerZ!==void 0){this.state="travel",this.zoneIndex=c.zone;const l=this.level.zones[c.zone].center;this.beacon.position.set(l.x,.14,l.z),this.beacon.visible=!0,this.cb.onBanner&&this.cb.onBanner(c.travelTitle,c.travelSub,"clear")}}get travelHint(){const t=this.waveList[this.waveIndex+1];return t&&t.travelHint||"CROSS BRIDGE NORTH ↑"}get totalWaves(){return this.waveList.length}get currentZone(){return this.level.zones[this.zoneIndex]||this.level.zones[0]}get checkpoint(){return this.currentZone.checkpoint}getObjectivePos(t){if(this.state==="travel"){const s=this.waveList[this.waveIndex+1];if(s)return this.level.zones[s.zone].center}let e=null,n=1/0;for(const s of this.enemies){if(!s.alive)continue;const a=Math.hypot(s.pos.x-t.x,s.pos.z-t.z);a<n&&(n=a,e=s.pos)}return e}aliveCount(){let t=0;for(const e of this.enemies)e.alive&&t++;return t}jumpToWave(t,e=null,n=null){let s=Math.max(0,Math.min(this.waveList.length-1,t-1));if(this.islandId===1){const r=[2,4,5];t>=1&&t<=3&&(s=r[t-1])}for(const r of this.enemies)r.cleanup();this.enemies.length=0,this.projectiles.clear(),this.chest&&(this.scene.remove(this.chest.group),this.chest=null),this.beacon.visible=!1;const a=this.waveList[s];if(this.zoneIndex=a.zone,e){const r=this.level.zones[a.zone].checkpoint;e.pos.set(r.x,0,r.z-2),n&&n.pos.set(r.x+1.5,0,r.z-1.5)}this.waveIndex=s-1,this.startNextWave()}_prepareNextWave(){const t=this.waveIndex+1;if(t>=this.waveList.length){this._spawnChest();return}const e=this.waveList[t];if(e.triggerZ!==void 0){this.state="travel",this.zoneIndex=e.zone;const n=this.level.zones[e.zone].center;this.beacon.position.set(n.x,.14,n.z),this.beacon.visible=!0,ft.play("chime"),this.cb.onBanner&&this.cb.onBanner(e.travelTitle,e.travelSub,"clear")}else this.state="between",this.timer=2,this.cb.onBanner&&this.cb.onBanner(`WAVE ${this.waveIndex+1} CLEARED!`,"Next wave incoming...","clear"),ft.play("chime")}startNextWave(){if(this.waveIndex++,this.waveIndex>=this.waveList.length){this._spawnChest();return}const t=this.waveList[this.waveIndex];this.zoneIndex=t.zone,this.beacon.visible=!1,this.state="active",this.boss=null,ft.play("wave"),this.cb.onBanner&&this.cb.onBanner(t.title,t.sub,t.isBoss?"boss":"normal");const e=this.level.zones[t.zone],n=e.spawns;t.mobs.forEach((s,a)=>{const o=vg.has(s)?e.bossSpawn.clone():n[(a*2+this.waveIndex*3)%n.length].clone(),c=(h,f,d=2)=>this._summonHelpers(h,f,d,e),l=new hl(this.scene,s,o,this.fx,this.projectiles,this.pickups,h=>{this.cb.onEnemyDefeated&&this.cb.onEnemyDefeated(h)},c);this.enemies.push(l),l.isBoss&&(this.boss=l)})}_summonHelpers(t,e="zombie",n=2,s=this.currentZone){if(!(e!=="miniSlime"&&this.enemies.filter(r=>r.alive&&!r.isBoss).length>=4))for(let a=0;a<n;a++){const r=a/Math.max(1,n)*Math.PI*2+Math.random(),o=e==="miniSlime"?1.1:3,c=new b(t.x+Math.cos(r)*o,0,t.z+Math.sin(r)*o);this.level.walkable(c.x,c.z,.5)||c.copy(s.spawns[Math.floor(Math.random()*s.spawns.length)]);const l=e==="crystalSlime"?(f,d,p)=>this._summonHelpers(f,d,p,s):null,h=new hl(this.scene,e,c,this.fx,this.projectiles,this.pickups,f=>{this.cb.onEnemyDefeated&&this.cb.onEnemyDefeated(f)},l);this.enemies.push(h)}}debugClearWave(t=null,e=null){if(this.state==="intro"||this.state==="between"){this.timer=.05;return}if(this.state==="travel"){const n=this.waveList[this.waveIndex+1];if(t&&n){const s=this.level.zones[n.zone].checkpoint;t.pos.set(s.x,0,s.z-4),e&&e.pos.set(s.x+1.5,0,s.z-3)}this.startNextWave();return}for(const n of[...this.enemies])n.alive&&n.die()}_spawnChest(){if(this.state="chest",this.chestT=0,this.beacon.visible=!1,this.chest=Vm(),this.chest.group.position.set(this.level.chestPos.x,12,this.level.chestPos.z),this.scene.add(this.chest.group),this.level.unlockNextBridge&&this.level.unlockNextBridge(),this.cb.onBanner){const t=this.islandId===1?"Bridge to Sunken Crypt Unlocked!":"Sunken Crypt Treasure!";this.cb.onBanner("ALL BOSSES DEFEATED!",t,"victory")}ft.play("victory")}update(t,e){const n={...e,enemies:this.enemies,zoneSpawns:this.currentZone.spawns};for(let s=this.enemies.length-1;s>=0;s--){const a=this.enemies[s];if(!a.alive){this.enemies.splice(s,1);continue}a.update(t,n)}if(this.state==="intro"||this.state==="between")this.timer-=t,this.timer<=0&&this.startNextWave();else if(this.state==="travel"){const s=performance.now()*.005;this.beacon.scale.setScalar(1+Math.sin(s)*.14),this.beacon.rotation.z=s*.5;const a=this.waveList[this.waveIndex+1];a&&e.player.pos.z<=a.triggerZ&&this.startNextWave()}else if(this.state==="active")this.aliveCount()===0&&this._prepareNextWave();else if(this.state==="chest"&&this.chest){this.chestT+=t;const s=this.chest.group;if(this.chestT<.75){const a=this.chestT/.75;s.position.y=12*(1-a*a),s.rotation.y=(1-a)*Math.PI*2}else{s.position.y>.01&&(s.position.y=0,s.rotation.y=0,this.fx.shake(.6),this.fx.ring(s.position,5,"#ffd93b",.65),this.fx.confetti(s.position.clone().add(new b(0,1.5,0)),90),ft.play("slam"));const a=Math.min(1,(this.chestT-.9)/.6);a>0&&(this.chest.lid.rotation.x=-a*1.65,this.chest.glow.visible=!0,Math.random()<t*16&&this.fx.sparkleRing(s.position,2,2,"star")),this.chestT>=2.2&&(this.state="victory",this.cb.onVictory&&this.cb.onVictory())}}}}function yg(i){return`<svg class="heart-svg ${i}" viewBox="0 0 12 11" aria-hidden="true">
    <defs>
      <linearGradient id="half-heart" x1="0" x2="1" y1="0" y2="0">
        <stop offset="50%" stop-color="#ff3b5c"/>
        <stop offset="50%" stop-color="#3a2c3e"/>
      </linearGradient>
    </defs>
    <path d="M2 0h3v1h2V0h3v1h1v1h1v3h-1v1h-1v1H9v1H8v1H7v1H5V9H4V8H3V7H2V6H1V5H0V2h1V1h1V0z" fill="#220e1b"/>
    <path d="M2 1h3v1h2V1h3v1h1v3h-1v1H9v1H8v1H7v1H5V8H4V7H3V6H2V5H1V2h1V1z" fill="${i==="full"?"#ff3b5c":i==="empty"?"#3a2c3e":"url(#half-heart)"}"/>
    ${i!=="empty"?'<rect x="2" y="2" width="2" height="1" fill="#ff9fb0"/>':""}
  </svg>`}class Sg{constructor(){this.el=document.getElementById("hud"),this.portrait=document.getElementById("hud-portrait"),this.hearts=document.getElementById("hud-hearts"),this.name=document.getElementById("hud-name"),this.superRing=document.getElementById("super-ring"),this.superPct=document.getElementById("super-pct"),this.superHint=document.getElementById("super-hint"),this.petPortrait=document.getElementById("pet-portrait"),this.petName=document.getElementById("pet-name"),this.petStatus=document.getElementById("pet-status"),this.petBar=document.getElementById("pet-stamina-bar"),this.bossBar=document.getElementById("boss-bar"),this.bossTitle=this.bossBar.querySelector(".boss-title"),this.bossFill=document.getElementById("boss-fill"),this.islandName=document.querySelector(".island-name"),this.waveText=document.getElementById("wave-text"),this.enemyText=document.getElementById("enemy-text"),this.pcHint=document.getElementById("pc-hint"),this.banner=document.getElementById("banner"),this.bannerMain=this.banner.querySelector(".banner-main"),this.bannerSub=this.banner.querySelector(".banner-sub"),this.bannerT=0,this.oopsEl=document.getElementById("oops"),this.pauseEl=document.getElementById("pause"),this.victoryEl=document.getElementById("victory"),this.victoryTitle=this.victoryEl.querySelector(".victory-title"),this.victoryStats=document.getElementById("victory-stats"),this.nextIslandBtn=document.getElementById("next-island-btn"),this.confettiLayer=document.getElementById("confetti-layer"),this.qI1=document.getElementById("q-i1"),this.qI2=document.getElementById("q-i2"),this.lastHp=-1}setup(t,e,n,s=1){this.portrait.src=n["hero:"+t.id],this.name.textContent="P1 "+t.name.toUpperCase(),this.petPortrait.src=n["pet:"+e.id],this.petName.textContent=e.name,this.lastHp=-1,this.bossBar.classList.add("hidden"),this.oopsEl.classList.add("hidden"),this.victoryEl.classList.add("hidden"),this.qI1&&this.qI1.classList.toggle("active",s===1),this.qI2&&this.qI2.classList.toggle("active",s===2)}show(){this.el.classList.remove("hidden")}hide(){this.el.classList.add("hidden")}showBanner(t,e="",n="normal"){this.bannerMain.textContent=t,this.bannerSub.textContent=e,this.banner.className="banner show "+n,this.bannerT=2.4}showOops(t){this.oopsEl.classList.toggle("hidden",!t)}showPause(t){this.pauseEl.classList.toggle("hidden",!t)}showVictory(t,e,n,s,a=1){const r=Math.floor(s/60),o=Math.floor(s%60).toString().padStart(2,"0");this.victoryTitle&&(this.victoryTitle.textContent=`LEVEL ${a} CLEARED!`),this.nextIslandBtn&&this.nextIslandBtn.classList.toggle("hidden",a!==1),this.victoryStats.innerHTML=`
      <div><span>Hero &amp; Pet</span><strong>${t.name} &amp; ${e.name}</strong></div>
      <div><span>Monsters Popped</span><strong>${n.defeated}</strong></div>
      <div><span>Hearts Collected</span><strong>${n.heartsPicked}</strong></div>
      <div><span>Time</span><strong>${r}:${o}</strong></div>
    `,this.confettiLayer.innerHTML="";for(let c=0;c<48;c++){const l=document.createElement("i");l.className="confetti-piece",l.style.left=Math.random()*100+"%",l.style.background=Ds[c%Ds.length],l.style.animationDelay=(Math.random()*1.8).toFixed(2)+"s",l.style.animationDuration=(2.4+Math.random()*2).toFixed(2)+"s",this.confettiLayer.appendChild(l)}this.victoryEl.classList.remove("hidden")}hideVictory(){this.victoryEl.classList.add("hidden")}update(t,{player:e,pet:n,waves:s,touchVisible:a}){if(this.pcHint.classList.toggle("hidden",a),e.hp!==this.lastHp){this.lastHp=e.hp;let p="";for(let _=0;_<5;_++){const x=e.hp-_*20,m=x>=15?"full":x>=5?"half":"empty";p+=yg(m)}this.hearts.innerHTML=p}const r=Math.round(e.superCharge);this.superPct.textContent=r+"%";const o=r/100*360;this.superRing.style.setProperty("--deg",o+"deg");const c=r>=100;this.superRing.classList.toggle("ready",c),this.superHint.textContent=c?a?"TAP SUPER!":"PRESS E!":"",this.petStatus.textContent=n.stateLabel,this.petStatus.classList.toggle("nap",n.napping),this.petStatus.classList.toggle("boost",n.powerTimer>0);const l=n.napping?(3-n.napTimer)/3*100:n.stamina/n.maxStamina*100;this.petBar.style.width=Math.max(0,Math.min(100,l))+"%",this.islandName&&(s.islandId===2?this.islandName.textContent="ISLAND 2/6 - SUNKEN CRYPT":this.islandName.textContent=s.currentZone?`ISLAND 1/6 · ${s.currentZone.name.replace(/^ZONE \d+ · /,"")}`:"ISLAND 1/6 - MOSSY RUINS");const h=s.totalWaves||3,f=Math.max(1,Math.min(h,s.waveIndex+1));this.waveText.textContent=`WAVE ${s.waveIndex<0?1:f}/${h}`;const d=s.aliveCount();if(s.state==="chest"||s.state==="victory"?this.enemyText.textContent="ISLAND CLEARED!":s.state==="travel"?this.enemyText.textContent=s.travelHint:s.state==="intro"||s.state==="between"?this.enemyText.textContent="GET READY!":this.enemyText.textContent=`ENEMIES: ${d} LEFT`,s.boss&&s.boss.alive){const p=s.boss.spec;this.bossBar.className="boss-bar "+(p.tierClass||"mini");const _=s.boss.phase2?" ★ PHASE 2":"";this.bossTitle.textContent=`${p.tier||"BOSS"}: ${p.name}${_}`;const x=Math.max(0,s.boss.hp/s.boss.maxHp*100);this.bossFill.style.width=x+"%"}else this.bossBar.classList.add("hidden");this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&this.banner.classList.remove("show"))}}class bg{constructor(t){this.input=t,this.el=document.getElementById("touch"),this.zone=document.getElementById("touch-left"),this.base=document.getElementById("joy-base"),this.knob=document.getElementById("joy-knob"),this.btnAttack=document.getElementById("btn-attack"),this.btnDodge=document.getElementById("btn-dodge"),this.btnSuper=document.getElementById("btn-super"),this.visible=!1,this.joyId=null,this.origin={x:0,y:0},this.maxR=54,this._bindJoystick(),this._bindButtons(),window.addEventListener("touchstart",()=>{this.inPlay&&!this.visible&&this.setVisible(!0)},{passive:!0})}shouldShowByDefault(){if(new URLSearchParams(window.location.search).get("touch")==="1")return!0;const e=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,n="ontouchstart"in window&&navigator.maxTouchPoints>0,s=window.innerWidth<=900;return e||n||s}setPlayMode(t){this.inPlay=t,t?this.setVisible(this.shouldShowByDefault()):(this.setVisible(!1),this._resetJoy())}setVisible(t){this.visible=t,this.el.classList.toggle("hidden",!t),t&&this._placeDefaultJoy()}_placeDefaultJoy(){this.base.style.left="86px",this.base.style.bottom="84px",this.base.style.top="auto",this.base.classList.remove("active"),this.knob.style.transform="translate(-50%, -50%)"}_resetJoy(){this.joyId=null,this.input.touchMove.x=0,this.input.touchMove.y=0,this._placeDefaultJoy()}_bindJoystick(){this.zone.addEventListener("pointerdown",e=>{this.joyId===null&&(ft.unlock(),this.joyId=e.pointerId,this.zone.setPointerCapture(e.pointerId),this.origin.x=e.clientX,this.origin.y=e.clientY,this.base.style.left=e.clientX+"px",this.base.style.top=e.clientY+"px",this.base.style.bottom="auto",this.base.classList.add("active"),this._updateJoy(e.clientX,e.clientY))}),this.zone.addEventListener("pointermove",e=>{e.pointerId===this.joyId&&this._updateJoy(e.clientX,e.clientY)});const t=e=>{e.pointerId===this.joyId&&this._resetJoy()};this.zone.addEventListener("pointerup",t),this.zone.addEventListener("pointercancel",t)}_updateJoy(t,e){const n=t-this.origin.x,s=e-this.origin.y,a=Math.hypot(n,s),r=Math.min(this.maxR,a),o=a>.01?n/a*(r/this.maxR):0,c=a>.01?s/a*(r/this.maxR):0;this.input.touchMove.x=o,this.input.touchMove.y=-c,this.knob.style.transform=`translate(calc(-50% + ${(o*this.maxR).toFixed(1)}px), calc(-50% + ${(c*this.maxR).toFixed(1)}px))`}_bindButtons(){this.btnAttack.addEventListener("pointerdown",e=>{e.preventDefault(),ft.unlock(),this.btnAttack.classList.add("pressed"),this.input.press("attack"),this.input.touchHeld.attack=!0});const t=()=>{this.btnAttack.classList.remove("pressed"),this.input.touchHeld.attack=!1};this.btnAttack.addEventListener("pointerup",t),this.btnAttack.addEventListener("pointercancel",t),this.btnAttack.addEventListener("pointerleave",t),this.btnDodge.addEventListener("pointerdown",e=>{e.preventDefault(),ft.unlock(),this.btnDodge.classList.add("pressed"),this.input.press("dodge"),setTimeout(()=>this.btnDodge.classList.remove("pressed"),140)}),this.btnSuper.addEventListener("pointerdown",e=>{e.preventDefault(),ft.unlock(),this.btnSuper.classList.add("pressed"),this.input.press("super"),setTimeout(()=>this.btnSuper.classList.remove("pressed"),160)})}update(t){if(!this.visible)return;const e=t.superCharge>=100;this.btnSuper.classList.toggle("ready",e),this.btnDodge.classList.toggle("cooldown",t.dodgeCd>0)}}class Eg{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.w=t.width,this.h=t.height,this.minX=-28,this.maxX=28,this.minZ=-110,this.maxZ=26,this.bgCanvas=document.createElement("canvas"),this.bgCanvas.width=this.w,this.bgCanvas.height=this.h,this.built=!1}_toMap(t,e){const s=this.w-16,a=this.h-16,r=(t-this.minX)/(this.maxX-this.minX),o=(e-this.minZ)/(this.maxZ-this.minZ);return{x:8+r*s,y:8+o*a}}bakeTerrain(t){const e=t.bounds||{minX:-28,maxX:28,minZ:-110,maxZ:26};this.minX=e.minX,this.maxX=e.maxX,this.minZ=e.minZ,this.maxZ=e.maxZ;const n=this.maxX-this.minX,s=this.maxZ-this.minZ;this.w=128,this.h=Math.max(128,Math.min(220,Math.round(128*(s/n)))),this.canvas.width=this.w,this.canvas.height=this.h,this.canvas.style.aspectRatio=`${this.w} / ${this.h}`,this.bgCanvas.width=this.w,this.bgCanvas.height=this.h;const a=this.bgCanvas.getContext("2d");a.clearRect(0,0,this.w,this.h);const r=a.createLinearGradient(0,0,0,this.h);r.addColorStop(0,t.id===2?"#153a4d":"#1e3554"),r.addColorStop(1,t.id===2?"#1d566b":"#264973"),a.fillStyle=r,a.fillRect(0,0,this.w,this.h);const o=Math.ceil((this.w-16)/n)+1,c=Math.ceil((this.h-16)/s)+1;a.fillStyle="#112018";for(let l=Math.ceil(this.minX);l<=Math.floor(this.maxX);l++)for(let h=Math.ceil(this.minZ);h<=Math.floor(this.maxZ);h++){if(!t.isLand(l,h))continue;const f=this._toMap(l,h);a.fillRect(Math.round(f.x-o*.5)-1,Math.round(f.y-c*.5)-1,o+2,c+2)}for(let l=Math.ceil(this.minX);l<=Math.floor(this.maxX);l++)for(let h=Math.ceil(this.minZ);h<=Math.floor(this.maxZ);h++){if(!t.isLand(l,h))continue;const f=this._toMap(l,h);if(t.id===2)if(t.isWater&&t.isWater(l,h))a.fillStyle="#3ad4e6";else{const d=Math.hypot(l,h+4),p=Math.hypot(l,h+53),_=Math.hypot(l,h+103);Math.abs(d-6.4)<.9||Math.abs(p-6.6)<.9||Math.abs(_-8.2)<1?a.fillStyle="#6cf8ff":a.fillStyle=(l+h)%3===0?"#5c9658":"#7c9394"}else{const d=Math.hypot(l,h+3),p=Math.hypot(l,h+44),_=Math.hypot(l,h+86),x=Math.abs(l)<=4&&(h<=-18&&h>=-30||h<=-58&&h>=-71),m=Math.abs(l)<=2||d<9||p<9.5||_<11.2;_>8.8&&_<10.8?a.fillStyle="#f0c430":x||m?a.fillStyle="#bfb9a8":a.fillStyle="#62c444"}a.fillRect(Math.round(f.x-o*.5),Math.round(f.y-c*.5),o,c)}this.built=!0}update({player:t,pet:e,waves:n,level:s,time:a}){!this.built&&s&&this.bakeTerrain(s);const r=this.ctx;r.clearRect(0,0,this.w,this.h),r.drawImage(this.bgCanvas,0,0);const o=.5+.5*Math.sin(a*7);if(n.state==="travel"){const c=n.getObjectivePos(t.pos);if(c){const l=this._toMap(c.x,c.z);r.strokeStyle="#ffd93b",r.lineWidth=2,r.beginPath(),r.arc(l.x,l.y,5+o*4,0,Math.PI*2),r.stroke()}}else if(n.state==="chest"||n.state==="victory"){const c=this._toMap(s.chestPos.x,s.chestPos.z);r.fillStyle="#ffd93b",r.strokeStyle="#6a3800",r.lineWidth=2,r.fillRect(c.x-5,c.y-4,10,8),r.strokeRect(c.x-5,c.y-4,10,8)}for(const c of n.enemies){if(!c.alive)continue;const l=this._toMap(c.pos.x,c.pos.z);if(c.isBoss){const h=5.5+o*1.6;r.fillStyle=c.kind==="sunkenTitan"?"#4cf8ff":c.kind==="finalboss"?"#ff5ae0":c.kind==="midboss"||c.kind==="cryptCaller"?"#4fd8ff":"#ff6b35",r.strokeStyle="#ffd93b",r.lineWidth=2,r.beginPath(),r.moveTo(l.x,l.y-h),r.lineTo(l.x+h,l.y),r.lineTo(l.x,l.y+h),r.lineTo(l.x-h,l.y),r.closePath(),r.fill(),r.stroke()}else r.fillStyle=c.kind==="crystalSlime"||c.kind==="miniSlime"?"#6cf8ff":"#ff3b4f",r.strokeStyle="#220b14",r.lineWidth=1.5,r.beginPath(),r.arc(l.x,l.y,3.6,0,Math.PI*2),r.fill(),r.stroke()}if(e){const c=this._toMap(e.pos.x,e.pos.z);r.fillStyle=e.napping?"#b8c8d8":"#6be4ff",r.strokeStyle="#12283a",r.lineWidth=1.5,r.beginPath(),r.arc(c.x,c.y,3.2,0,Math.PI*2),r.fill(),r.stroke()}if(t){const c=this._toMap(t.pos.x,t.pos.z);r.save(),r.translate(c.x,c.y),r.rotate(-t.yaw),r.fillStyle="#ffd93b",r.strokeStyle="#1a1228",r.lineWidth=2,r.beginPath(),r.moveTo(0,6.5),r.lineTo(-4.8,-4.5),r.lineTo(0,-2.2),r.lineTo(4.8,-4.5),r.closePath(),r.fill(),r.stroke(),r.restore()}}}const wg=new URLSearchParams(window.location.search),Ql=wg.get("debug")==="1",Io=document.getElementById("game-canvas"),rs=window.innerWidth<=900||"ontouchstart"in window&&navigator.maxTouchPoints>0,yn=new cm({canvas:Io,antialias:!rs,powerPreference:"high-performance"});yn.setPixelRatio(Math.min(window.devicePixelRatio||1,rs?1.5:2));yn.setSize(window.innerWidth,window.innerHeight);yn.shadowMap.enabled=!0;yn.shadowMap.type=ml;yn.outputColorSpace=Le;yn.toneMapping=gl;yn.toneMappingExposure=1.08;const Pa=new pm(Io),ve=new Sg,ci=new bg(Pa),th=new Eg(document.getElementById("minimap")),eh=Wm(yn);let ue="SELECT",Ze=null,je=null,Is=1,_n=null,vn=null,ke=null,wn=null,Rs=null,ao=null,ae=null,tn=null,Se=null,Ps=0,vi=new b;const si=new Xm(Io,eh,(i,t,e)=>{Wn(i,t,e||1)});function Wn(i,t,e=1){Ze=i,je=t,Is=e,si.setIsland(e,!1),si.hide(),ve.hideVictory(),ve.showPause(!1),_n=new Mo,vn=new He(42,window.innerWidth/window.innerHeight,.5,190),ke=e===2?Qm(_n,{mobile:rs}):jm(_n,{mobile:rs}),th.bakeTerrain(ke),wn=new vm(_n),Rs=new ig(_n,wn),ao=new sg(_n,wn),ae=new tg(_n,i,wn,Rs),ae.reset(ke.entrance),ae.onOops=n=>ve.showOops(n),ae.onSuper=n=>ve.showBanner(n.toUpperCase()+"!",`${t.name} Powered Up!`,"victory"),tn=new eg(_n,t,wn,Rs),tn.reset(ke.entrance),Se=new Mg(_n,ke,wn,Rs,ao,{onBanner:(n,s,a)=>ve.showBanner(n,s,a),onEnemyDefeated:()=>{ae.stats.defeated++},onVictory:()=>{ue="VICTORY",ci.setPlayMode(!1),ve.showVictory(Ze,je,ae.stats,Ps,Is)}}),vi.copy(ae.pos).add(new b(0,0,4.5)),Ps=0,ue="PLAY",ve.setup(i,t,eh,e),ve.show(),ci.setPlayMode(!0),Pa.clear(),ft.startMusic(),ih()}function nh(){ue="SELECT",ve.hide(),ve.hideVictory(),ve.showPause(!1),ve.showOops(!1),ci.setPlayMode(!1),ft.stopMusic(),si.show()}const dl=document.getElementById("mute-btn");dl.addEventListener("click",()=>{ft.unlock(),ft.setMuted(!ft.muted),dl.textContent=ft.muted?"🔇":"🔊"});document.getElementById("pause-btn").addEventListener("click",()=>{ue==="PLAY"?(ue="PAUSE",ve.showPause(!0)):ue==="PAUSE"&&(ue="PLAY",ve.showPause(!1))});document.getElementById("resume-btn").addEventListener("click",()=>{ue==="PAUSE"&&(ue="PLAY",ve.showPause(!1))});document.getElementById("quit-btn").addEventListener("click",nh);document.getElementById("again-btn").addEventListener("click",()=>Wn(Ze,je,Is));document.getElementById("next-island-btn").addEventListener("click",()=>Wn(Ze,je,2));document.getElementById("new-btn").addEventListener("click",nh);document.getElementById("q-i1").addEventListener("click",()=>{Ze&&je&&Wn(Ze,je,1)});document.getElementById("q-i2").addEventListener("click",()=>{Ze&&je&&Wn(Ze,je,2)});for(const i of[1,2,3])document.getElementById("q-w"+i).addEventListener("click",()=>{Se&&(ue==="PLAY"||ue==="VICTORY")&&(ue="PLAY",ve.hideVictory(),ci.setPlayMode(!0),Se.jumpToWave(i,ae,tn))});Pa.onKey=i=>{if(i==="Escape"&&(ue==="PLAY"?(ue="PAUSE",ve.showPause(!0)):ue==="PAUSE"&&(ue="PLAY",ve.showPause(!1))),ue==="PLAY"&&Ze&&je){if(i==="Digit1"){Wn(Ze,je,1);return}if(i==="Digit2"){Wn(Ze,je,2);return}}!Ql||ue!=="PLAY"||(i==="Digit9"?Se.debugClearWave(ae,tn):i==="Digit8"?(ae.addSuper(100),ve.showBanner("DEBUG: SUPER 100%!","Press E to unleash!","victory")):i==="Digit7"&&ae.takeDamage(999))};Ql&&(window.__GAME__={get mode(){return ue},get island(){return Is},get level(){return ke},get player(){return ae},get pet(){return tn},get waves(){return Se},goIsland:i=>Ze&&je&&Wn(Ze,je,i),jumpWave:i=>Se&&Se.jumpToWave(i,ae,tn),clearWave:()=>Se&&Se.debugClearWave(ae,tn),fillSuper:()=>ae&&ae.addSuper(100),showTouch:(i=!0)=>ci.setVisible(i)});function ih(){const i=window.innerWidth,t=window.innerHeight;yn.setSize(i,t),si.resize(i,t),vn&&(vn.aspect=i/Math.max(1,t),vn.fov=i/Math.max(1,t)<.85?54:42,vn.updateProjectionMatrix()),ue==="PLAY"&&ci.setPlayMode(!0)}window.addEventListener("resize",ih);document.getElementById("loading").classList.add("hidden");si.show();let ul=performance.now();function sh(i){requestAnimationFrame(sh);const t=Math.min(.05,(i-ul)/1e3);if(ul=i,ue==="SELECT"){si.update(t),yn.render(si.scene,si.camera);return}if(ue==="PLAY"||ue==="VICTORY"){if(ue==="PLAY"&&(Ps+=t),ke.update(t,Ps,vi),ue==="PLAY"&&(ae.update(t,{input:Pa,camera:vn,level:ke,enemies:Se.enemies,pet:tn,checkpoint:Se.checkpoint,objectivePos:Se.getObjectivePos(ae.pos)}),tn.update(t,{player:ae,enemies:Se.enemies,level:ke}),Rs.update(t,{player:ae,pet:tn,enemies:Se.enemies,level:ke}),ao.update(t,ae),Se.update(t,{player:ae,pet:tn,level:ke,camera:vn}),Is===1&&ke.isOnNextPortal&&ke.isOnNextPortal(ae.pos))){Wn(Ze,je,2);return}wn.update(t);const e=Se.state==="chest"||Se.state==="victory"?ke.chestPos:ae.pos;vi.lerp(e,Math.min(1,t*6));const n=rs?16.5:14.8,s=rs?15:13.6;vn.position.set(vi.x+wn.shakeOffset.x,n+wn.shakeOffset.y,vi.z+s+wn.shakeOffset.z),vn.lookAt(vi.x,.6,vi.z-.6),ve.update(t,{player:ae,pet:tn,waves:Se,touchVisible:ci.visible}),th.update({player:ae,pet:tn,waves:Se,level:ke,time:Ps}),ci.update(ae)}_n&&vn&&yn.render(_n,vn)}requestAnimationFrame(sh);
