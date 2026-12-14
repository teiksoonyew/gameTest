(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sr="170",Lh=0,al=1,Dh=2,Ic=1,Uc=2,Yn=3,pi=0,Je=1,_e=2,fi=0,rs=1,Lo=2,ol=3,rl=4,Ih=5,Ai=100,Uh=101,kh=102,Nh=103,zh=104,Bh=200,Fh=201,Oh=202,Hh=203,Do=204,Io=205,Gh=206,Vh=207,Wh=208,Xh=209,qh=210,Yh=211,jh=212,Zh=213,$h=214,Uo=0,ko=1,No=2,fs=3,zo=4,Bo=5,Fo=6,Oo=7,wr=0,Kh=1,Jh=2,di=0,Qh=1,tf=2,ef=3,kc=4,nf=5,sf=6,af=7,Nc=300,ds=301,us=302,Ho=303,Go=304,Oa=306,Vo=1e3,Ci=1001,Wo=1002,Te=1003,of=1004,na=1005,kn=1006,Ya=1007,Pi=1008,Qn=1009,zc=1010,Bc=1011,Ys=1012,Er=1013,Ii=1014,Nn=1015,Zs=1016,Tr=1017,Ar=1018,ps=1020,Fc=35902,Oc=1021,Hc=1022,An=1023,Gc=1024,Vc=1025,ls=1026,ms=1027,Rr=1028,Cr=1029,Wc=1030,Pr=1031,Lr=1033,Pa=33776,La=33777,Da=33778,Ia=33779,Xo=35840,qo=35841,Yo=35842,jo=35843,Zo=36196,$o=37492,Ko=37496,Jo=37808,Qo=37809,tr=37810,er=37811,nr=37812,ir=37813,sr=37814,ar=37815,or=37816,rr=37817,lr=37818,cr=37819,hr=37820,fr=37821,Ua=36492,dr=36494,ur=36495,Xc=36283,pr=36284,mr=36285,gr=36286,rf=3200,lf=3201,qc=0,cf=1,hi="",Ne="srgb",Ss="srgb-linear",Ha="linear",le="srgb",zi=7680,ll=519,hf=512,ff=513,df=514,Yc=515,uf=516,pf=517,mf=518,gf=519,_r=35044,_f=35048,cl="300 es",$n=2e3,Na=2001;class ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ja=Math.PI/180,xr=180/Math.PI;function ui(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function $e(i,t,e){return Math.max(t,Math.min(e,i))}function xf(i,t){return(i%t+t)%t}function Za(i,t,e){return(1-e)*i+e*t}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*s+t.x,this.y=a*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,s,a,o,r,l,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c)}set(t,e,n,s,a,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],_=n[8],x=s[0],g=s[3],m=s[6],E=s[1],R=s[4],w=s[7],B=s[2],L=s[5],D=s[8];return a[0]=o*x+r*E+l*B,a[3]=o*g+r*R+l*L,a[6]=o*m+r*w+l*D,a[1]=c*x+h*E+f*B,a[4]=c*g+h*R+f*L,a[7]=c*m+h*w+f*D,a[2]=d*x+p*E+_*B,a[5]=d*g+p*R+_*L,a[8]=d*m+p*w+_*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-n*a*h+n*r*l+s*a*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],f=h*o-r*c,d=r*l-h*a,p=c*a-o*l,_=e*f+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(r*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*a-r*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+t,-s*c,s*l,-s*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply($a.makeScale(t,e)),this}rotate(t){return this.premultiply($a.makeRotation(-t)),this}translate(t,e){return this.premultiply($a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $a=new Ht;function jc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vf(){const i=za("canvas");return i.style.display="block",i}const hl={};function Hs(i){i in hl||(hl[i]=!0,console.warn(i))}function Mf(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function yf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?Ha:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const fl=[.64,.33,.3,.6,.15,.06],dl=[.2126,.7152,.0722],ul=[.3127,.329],pl=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ml=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Ss]:{primaries:fl,whitePoint:ul,transfer:Ha,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:dl,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:fl,whitePoint:ul,transfer:le,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:dl,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});let Bi;class Sf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=za("canvas")),Bi.width=t.width,Bi.height=t.height;const n=Bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=za("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Kn(a[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wf=0;class Zc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(Ka(s[o].image)):a.push(Ka(s[o]))}else a=Ka(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ef=0;class He extends ws{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=Ci,s=Ci,a=kn,o=Pi,r=An,l=Qn,c=He.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=ui(),this.name="",this.source=new Zc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vo:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vo:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Nc;He.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,s=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],_=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const R=(c+1)/2,w=(p+1)/2,B=(m+1)/2,L=(h+d)/4,D=(f+x)/4,k=(_+g)/4;return R>w&&R>B?R<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(R),s=L/n,a=D/n):w>B?w<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),n=L/s,a=k/s):B<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(B),n=D/a,s=k/a),this.set(n,s,a,e),this}let E=Math.sqrt((g-_)*(g-_)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(g-_)/E,this.y=(f-x)/E,this.z=(d-h)/E,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tf extends ws{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new He(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Zc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends Tf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $c extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Af extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Es{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,o,r){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const d=a[o+0],p=a[o+1],_=a[o+2],x=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(r===1){t[e+0]=d,t[e+1]=p,t[e+2]=_,t[e+3]=x;return}if(f!==x||l!==d||c!==p||h!==_){let g=1-r;const m=l*d+c*p+h*_+f*x,E=m>=0?1:-1,R=1-m*m;if(R>Number.EPSILON){const B=Math.sqrt(R),L=Math.atan2(B,m*E);g=Math.sin(g*L)/B,r=Math.sin(r*L)/B}const w=r*E;if(l=l*g+d*w,c=c*g+p*w,h=h*g+_*w,f=f*g+x*w,g===1-r){const B=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=B,c*=B,h*=B,f*=B}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,a,o){const r=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=a[o],d=a[o+1],p=a[o+2],_=a[o+3];return t[e]=r*_+h*f+l*p-c*d,t[e+1]=l*_+h*d+c*f-r*p,t[e+2]=c*_+h*p+r*d-l*f,t[e+3]=h*_-r*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(s/2),f=r(a/2),d=l(n/2),p=l(s/2),_=l(a/2);switch(o){case"XYZ":this._x=d*h*f+c*p*_,this._y=c*p*f-d*h*_,this._z=c*h*_+d*p*f,this._w=c*h*f-d*p*_;break;case"YXZ":this._x=d*h*f+c*p*_,this._y=c*p*f-d*h*_,this._z=c*h*_-d*p*f,this._w=c*h*f+d*p*_;break;case"ZXY":this._x=d*h*f-c*p*_,this._y=c*p*f+d*h*_,this._z=c*h*_+d*p*f,this._w=c*h*f-d*p*_;break;case"ZYX":this._x=d*h*f-c*p*_,this._y=c*p*f+d*h*_,this._z=c*h*_-d*p*f,this._w=c*h*f+d*p*_;break;case"YZX":this._x=d*h*f+c*p*_,this._y=c*p*f+d*h*_,this._z=c*h*_-d*p*f,this._w=c*h*f-d*p*_;break;case"XZY":this._x=d*h*f-c*p*_,this._y=c*p*f-d*h*_,this._z=c*h*_+d*p*f,this._w=c*h*f+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+r+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(o-s)*p}else if(n>r&&n>f){const p=2*Math.sqrt(1+n-r-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(a+c)/p}else if(r>f){const p=2*Math.sqrt(1+r-n-f);this._w=(a-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-n-r);this._w=(o-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*r+s*c-a*l,this._y=s*h+o*l+a*r-n*c,this._z=a*h+o*c+n*l-s*r,this._w=o*h-n*r-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,o=this._w;let r=o*t._w+n*t._x+s*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=s,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=a*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class M{constructor(t=0,e=0,n=0){M.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*s-r*n),h=2*(r*e-a*s),f=2*(a*n-o*e);return this.x=e+l*c+o*f-r*h,this.y=n+l*h+r*c-a*f,this.z=s+l*f+a*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=s*l-a*r,this.y=a*o-n*l,this.z=n*r-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ja=new M,gl=new Es;class Ui{constructor(t=new M(1/0,1/0,1/0),e=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(a,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}const s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),sa.subVectors(this.max,Ps),Fi.subVectors(t.a,Ps),Oi.subVectors(t.b,Ps),Hi.subVectors(t.c,Ps),ii.subVectors(Oi,Fi),si.subVectors(Hi,Oi),xi.subVectors(Fi,Hi);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-xi.z,xi.y,ii.z,0,-ii.x,si.z,0,-si.x,xi.z,0,-xi.x,-ii.y,ii.x,0,-si.y,si.x,0,-xi.y,xi.x,0];return!Qa(e,Fi,Oi,Hi,sa)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,Fi,Oi,Hi,sa))?!1:(aa.crossVectors(ii,si),e=[aa.x,aa.y,aa.z],Qa(e,Fi,Oi,Hi,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Hn=[new M,new M,new M,new M,new M,new M,new M,new M],Mn=new M,ia=new Ui,Fi=new M,Oi=new M,Hi=new M,ii=new M,si=new M,xi=new M,Ps=new M,sa=new M,aa=new M,vi=new M;function Qa(i,t,e,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){vi.fromArray(i,a);const r=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Rf=new Ui,Ls=new M,to=new M;class $s{constructor(t=new M,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Rf.setFromPoints(t).getCenter(n);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);const e=Ls.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(to.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(to)),this.expandByPoint(Ls.copy(t.center).sub(to))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gn=new M,eo=new M,oa=new M,ai=new M,no=new M,ra=new M,io=new M;class Kc{constructor(t=new M,e=new M(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){eo.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(eo);const a=t.distanceTo(e)*.5,o=-this.direction.dot(oa),r=ai.dot(this.direction),l=-ai.dot(oa),c=ai.lengthSq(),h=Math.abs(1-o*o);let f,d,p,_;if(h>0)if(f=o*l-r,d=o*r-l,_=a*h,f>=0)if(d>=-_)if(d<=_){const x=1/h;f*=x,d*=x,p=f*(f+o*d+2*r)+d*(o*f+d+2*l)+c}else d=a,f=Math.max(0,-(o*d+r)),p=-f*f+d*(d+2*l)+c;else d=-a,f=Math.max(0,-(o*d+r)),p=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-o*a+r)),d=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(f=Math.max(0,-(o*a+r)),d=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+d*(d+2*l)+c);else d=o>0?-a:a,f=Math.max(0,-(o*d+r)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(eo).addScaledVector(oa,d),p}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,a=t.radius*t.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),f>=0?(r=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(r=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,a){no.subVectors(e,t),ra.subVectors(n,t),io.crossVectors(no,ra);let o=this.direction.dot(io),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;ai.subVectors(this.origin,t);const l=r*this.direction.dot(ra.crossVectors(ai,ra));if(l<0)return null;const c=r*this.direction.dot(no.cross(ai));if(c<0||l+c>o)return null;const h=-r*ai.dot(io);return h<0?null:this.at(h/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,s,a,o,r,l,c,h,f,d,p,_,x,g){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c,h,f,d,p,_,x,g)}set(t,e,n,s,a,o,r,l,c,h,f,d,p,_,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=a,m[5]=o,m[9]=r,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=p,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),a=1/Gi.setFromMatrixColumn(t,1).length(),o=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const d=o*h,p=o*f,_=r*h,x=r*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+_*c,e[5]=d-x*c,e[9]=-r*l,e[2]=x-d*c,e[6]=_+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,p=l*f,_=c*h,x=c*f;e[0]=d+x*r,e[4]=_*r-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-r,e[2]=p*r-_,e[6]=x+d*r,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,p=l*f,_=c*h,x=c*f;e[0]=d-x*r,e[4]=-o*f,e[8]=_+p*r,e[1]=p+_*r,e[5]=o*h,e[9]=x-d*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,p=o*f,_=r*h,x=r*f;e[0]=l*h,e[4]=_*c-p,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=p*c-_,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,_=r*l,x=r*c;e[0]=l*h,e[4]=x-d*f,e[8]=_*f+p,e[1]=f,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=p*f+_,e[10]=d-x*f}else if(t.order==="XZY"){const d=o*l,p=o*c,_=r*l,x=r*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=r*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cf,t,Pf)}lookAt(t,e,n){const s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),oi.crossVectors(n,en),oi.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),oi.crossVectors(n,en)),oi.normalize(),la.crossVectors(en,oi),s[0]=oi.x,s[4]=la.x,s[8]=en.x,s[1]=oi.y,s[5]=la.y,s[9]=en.y,s[2]=oi.z,s[6]=la.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],_=n[2],x=n[6],g=n[10],m=n[14],E=n[3],R=n[7],w=n[11],B=n[15],L=s[0],D=s[4],k=s[8],S=s[12],y=s[1],P=s[5],q=s[9],C=s[13],I=s[2],V=s[6],G=s[10],Z=s[14],T=s[3],U=s[7],X=s[11],Q=s[15];return a[0]=o*L+r*y+l*I+c*T,a[4]=o*D+r*P+l*V+c*U,a[8]=o*k+r*q+l*G+c*X,a[12]=o*S+r*C+l*Z+c*Q,a[1]=h*L+f*y+d*I+p*T,a[5]=h*D+f*P+d*V+p*U,a[9]=h*k+f*q+d*G+p*X,a[13]=h*S+f*C+d*Z+p*Q,a[2]=_*L+x*y+g*I+m*T,a[6]=_*D+x*P+g*V+m*U,a[10]=_*k+x*q+g*G+m*X,a[14]=_*S+x*C+g*Z+m*Q,a[3]=E*L+R*y+w*I+B*T,a[7]=E*D+R*P+w*V+B*U,a[11]=E*k+R*q+w*G+B*X,a[15]=E*S+R*C+w*Z+B*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],_=t[3],x=t[7],g=t[11],m=t[15];return _*(+a*l*f-s*c*f-a*r*d+n*c*d+s*r*p-n*l*p)+x*(+e*l*p-e*c*d+a*o*d-s*o*p+s*c*h-a*l*h)+g*(+e*c*f-e*r*p-a*o*f+n*o*p+a*r*h-n*c*h)+m*(-s*r*h-e*l*f+e*r*d+s*o*f-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],_=t[12],x=t[13],g=t[14],m=t[15],E=f*g*c-x*d*c+x*l*p-r*g*p-f*l*m+r*d*m,R=_*d*c-h*g*c-_*l*p+o*g*p+h*l*m-o*d*m,w=h*x*c-_*f*c+_*r*p-o*x*p-h*r*m+o*f*m,B=_*f*l-h*x*l-_*r*d+o*x*d+h*r*g-o*f*g,L=e*E+n*R+s*w+a*B;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/L;return t[0]=E*D,t[1]=(x*d*a-f*g*a-x*s*p+n*g*p+f*s*m-n*d*m)*D,t[2]=(r*g*a-x*l*a+x*s*c-n*g*c-r*s*m+n*l*m)*D,t[3]=(f*l*a-r*d*a-f*s*c+n*d*c+r*s*p-n*l*p)*D,t[4]=R*D,t[5]=(h*g*a-_*d*a+_*s*p-e*g*p-h*s*m+e*d*m)*D,t[6]=(_*l*a-o*g*a-_*s*c+e*g*c+o*s*m-e*l*m)*D,t[7]=(o*d*a-h*l*a+h*s*c-e*d*c-o*s*p+e*l*p)*D,t[8]=w*D,t[9]=(_*f*a-h*x*a-_*n*p+e*x*p+h*n*m-e*f*m)*D,t[10]=(o*x*a-_*r*a+_*n*c-e*x*c-o*n*m+e*r*m)*D,t[11]=(h*r*a-o*f*a-h*n*c+e*f*c+o*n*p-e*r*p)*D,t[12]=B*D,t[13]=(h*x*s-_*f*s+_*n*d-e*x*d-h*n*g+e*f*g)*D,t[14]=(_*r*s-o*x*s-_*n*l+e*x*l+o*n*g-e*r*g)*D,t[15]=(o*f*s-h*r*s+h*n*l-e*f*l-o*n*d+e*r*d)*D,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,c=a*o,h=a*r;return this.set(c*o+n,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+n,h*l-s*o,0,c*l-s*r,h*l+s*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,o){return this.set(1,n,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,h=o+o,f=r+r,d=a*c,p=a*h,_=a*f,x=o*h,g=o*f,m=r*f,E=l*c,R=l*h,w=l*f,B=n.x,L=n.y,D=n.z;return s[0]=(1-(x+m))*B,s[1]=(p+w)*B,s[2]=(_-R)*B,s[3]=0,s[4]=(p-w)*L,s[5]=(1-(d+m))*L,s[6]=(g+E)*L,s[7]=0,s[8]=(_+R)*D,s[9]=(g-E)*D,s[10]=(1-(d+x))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=Gi.set(s[0],s[1],s[2]).length();const o=Gi.set(s[4],s[5],s[6]).length(),r=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);const c=1/a,h=1/o,f=1/r;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=f,yn.elements[9]*=f,yn.elements[10]*=f,e.setFromRotationMatrix(yn),n.x=a,n.y=o,n.z=r,this}makePerspective(t,e,n,s,a,o,r=$n){const l=this.elements,c=2*a/(e-t),h=2*a/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,_;if(r===$n)p=-(o+a)/(o-a),_=-2*o*a/(o-a);else if(r===Na)p=-o/(o-a),_=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,a,o,r=$n){const l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-a),d=(e+t)*c,p=(n+s)*h;let _,x;if(r===$n)_=(o+a)*f,x=-2*f;else if(r===Na)_=a*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new M,yn=new re,Cf=new M(0,0,0),Pf=new M(1,1,1),oi=new M,la=new M,en=new M,_l=new re,xl=new Es;class mn{constructor(t=0,e=0,n=0,s=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin($e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _l.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xl.setFromEuler(this),this.setFromQuaternion(xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Dr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lf=0;const vl=new M,Vi=new Es,Vn=new re,ca=new M,Ds=new M,Df=new M,If=new Es,Ml=new M(1,0,0),yl=new M(0,1,0),bl=new M(0,0,1),Sl={type:"added"},Uf={type:"removed"},Wi={type:"childadded",child:null},so={type:"childremoved",child:null};class Ae extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new M,e=new mn,n=new Es,s=new M(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Ht}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Ml,t)}rotateY(t){return this.rotateOnAxis(yl,t)}rotateZ(t){return this.rotateOnAxis(bl,t)}translateOnAxis(t,e){return vl.copy(t).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ml,t)}translateY(t){return this.translateOnAxis(yl,t)}translateZ(t){return this.translateOnAxis(bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Ds,ca,this.up):Vn.lookAt(ca,Ds,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uf),so.child=t,this.dispatchEvent(so),so.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,Df),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,If,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),_=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ae.DEFAULT_UP=new M(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new M,Wn=new M,ao=new M,Xn=new M,Xi=new M,qi=new M,wl=new M,oo=new M,ro=new M,lo=new M,co=new he,ho=new he,fo=new he;class dn{constructor(t=new M,e=new M,n=new M){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){bn.subVectors(s,e),Wn.subVectors(n,e),ao.subVectors(t,e);const o=bn.dot(bn),r=bn.dot(Wn),l=bn.dot(ao),c=Wn.dot(Wn),h=Wn.dot(ao),f=o*c-r*r;if(f===0)return a.set(0,0,0),null;const d=1/f,p=(c*l-r*h)*d,_=(o*h-r*l)*d;return a.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,a,o,r,l){return this.getBarycoord(t,e,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(r,Xn.z),l)}static getInterpolatedAttribute(t,e,n,s,a,o){return co.setScalar(0),ho.setScalar(0),fo.setScalar(0),co.fromBufferAttribute(t,e),ho.fromBufferAttribute(t,n),fo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(co,a.x),o.addScaledVector(ho,a.y),o.addScaledVector(fo,a.z),o}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Wn.subVectors(t,e),bn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),bn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let o,r;Xi.subVectors(s,n),qi.subVectors(a,n),oo.subVectors(t,n);const l=Xi.dot(oo),c=qi.dot(oo);if(l<=0&&c<=0)return e.copy(n);ro.subVectors(t,s);const h=Xi.dot(ro),f=qi.dot(ro);if(h>=0&&f<=h)return e.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Xi,o);lo.subVectors(t,a);const p=Xi.dot(lo),_=qi.dot(lo);if(_>=0&&p<=_)return e.copy(a);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return r=c/(c-_),e.copy(n).addScaledVector(qi,r);const g=h*_-p*f;if(g<=0&&f-h>=0&&p-_>=0)return wl.subVectors(a,s),r=(f-h)/(f-h+(p-_)),e.copy(s).addScaledVector(wl,r);const m=1/(g+x+d);return o=x*m,r=d*m,e.copy(n).addScaledVector(Xi,o).addScaledVector(qi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},ha={h:0,s:0,l:0};function uo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=xf(t,1),e=$e(e,0,1),n=$e(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=uo(o,a,t+1/3),this.g=uo(o,a,t),this.b=uo(o,a,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=Jc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Jt.fromWorkingColorSpace(Fe.copy(this),t),Math.round($e(Fe.r*255,0,255))*65536+Math.round($e(Fe.g*255,0,255))*256+Math.round($e(Fe.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,a=Fe.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const f=o-r;switch(c=h<=.5?f/(o+r):f/(2-o-r),o){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Ne){Jt.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(ha);const n=Za(ri.h,ha.h,e),s=Za(ri.s,ha.s,e),a=Za(ri.l,ha.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Nt;Nt.NAMES=Jc;let kf=0;class Ts extends ws{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=ui(),this.name="",this.blending=rs,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Io,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Do&&(n.blendSrc=this.blendSrc),this.blendDst!==Io&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=s(t.textures),o=s(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class se extends Ts{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=wr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new M,fa=new Bt;class un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_r,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),a=ce(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_r&&(t.usage=this.usage),t}}class Qc extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class th extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Re extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Nf=0;const cn=new re,po=new Ae,Yi=new M,nn=new Ui,Is=new Ui,Le=new M;class gn extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jc(t)?th:Qc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ht().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return po.lookAt(t),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{for(let n=0,s=e.count;n<s;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];nn.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];Is.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(nn.min,Is.min),nn.expandByPoint(Le),Le.addVectors(nn.max,Is.max),nn.expandByPoint(Le)):(nn.expandByPoint(Is.min),nn.expandByPoint(Is.max))}nn.getCenter(n);let s=0;for(let a=0,o=t.count;a<o;a++)Le.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Le.fromBufferAttribute(r,c),l&&(Yi.fromBufferAttribute(t,c),Le.add(Yi)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let k=0;k<n.count;k++)r[k]=new M,l[k]=new M;const c=new M,h=new M,f=new M,d=new Bt,p=new Bt,_=new Bt,x=new M,g=new M;function m(k,S,y){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,y),d.fromBufferAttribute(a,k),p.fromBufferAttribute(a,S),_.fromBufferAttribute(a,y),h.sub(c),f.sub(c),p.sub(d),_.sub(d);const P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(P),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(P),r[k].add(x),r[S].add(x),r[y].add(x),l[k].add(g),l[S].add(g),l[y].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let k=0,S=E.length;k<S;++k){const y=E[k],P=y.start,q=y.count;for(let C=P,I=P+q;C<I;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const R=new M,w=new M,B=new M,L=new M;function D(k){B.fromBufferAttribute(s,k),L.copy(B);const S=r[k];R.copy(S),R.sub(B.multiplyScalar(B.dot(S))).normalize(),w.crossVectors(L,S);const P=w.dot(l[k])<0?-1:1;o.setXYZW(k,R.x,R.y,R.z,P)}for(let k=0,S=E.length;k<S;++k){const y=E[k],P=y.start,q=y.count;for(let C=P,I=P+q;C<I;C+=3)D(t.getX(C+0)),D(t.getX(C+1)),D(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new M,a=new M,o=new M,r=new M,l=new M,c=new M,h=new M,f=new M;if(t)for(let d=0,p=t.count;d<p;d+=3){const _=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,a),f.subVectors(s,a),h.cross(f),r.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),r.add(h),l.add(h),c.add(h),n.setXYZ(_,r.x,r.y,r.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,a),f.subVectors(s,a),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,f=r.normalized,d=new c.constructor(l.length*h);let p=0,_=0;for(let x=0,g=l.length;x<g;x++){r.isInterleavedBufferAttribute?p=l[x]*r.data.stride+r.offset:p=l[x]*h;for(let m=0;m<h;m++)d[_++]=c[p++]}return new un(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new gn,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,n);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let h=0,f=c.length;h<f;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],f=a[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const El=new re,Mi=new Kc,da=new $s,Tl=new M,ua=new M,pa=new M,ma=new M,mo=new M,ga=new M,Al=new M,_a=new M;class zt extends Ae{constructor(t=new gn,e=new se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(a&&r){ga.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=r[l],f=a[l];h!==0&&(mo.fromBufferAttribute(f,t),o?ga.addScaledVector(mo,h):ga.addScaledVector(mo.sub(e),h))}e.add(ga)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(a),Mi.copy(t.ray).recast(t.near),!(da.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(da,Tl)===null||Mi.origin.distanceToSquared(Tl)>(t.far-t.near)**2))&&(El.copy(a).invert(),Mi.copy(t.ray).applyMatrix4(El),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,d=a.groups,p=a.drawRange;if(r!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const g=d[_],m=o[g.materialIndex],E=Math.max(g.start,p.start),R=Math.min(r.count,Math.min(g.start+g.count,p.start+p.count));for(let w=E,B=R;w<B;w+=3){const L=r.getX(w),D=r.getX(w+1),k=r.getX(w+2);s=xa(this,m,t,n,c,h,f,L,D,k),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(r.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const E=r.getX(g),R=r.getX(g+1),w=r.getX(g+2);s=xa(this,o,t,n,c,h,f,E,R,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const g=d[_],m=o[g.materialIndex],E=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let w=E,B=R;w<B;w+=3){const L=w,D=w+1,k=w+2;s=xa(this,m,t,n,c,h,f,L,D,k),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const E=g,R=g+1,w=g+2;s=xa(this,o,t,n,c,h,f,E,R,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function zf(i,t,e,n,s,a,o,r){let l;if(t.side===Je?l=n.intersectTriangle(o,a,s,!0,r):l=n.intersectTriangle(s,a,o,t.side===pi,r),l===null)return null;_a.copy(r),_a.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(_a);return c<e.near||c>e.far?null:{distance:c,point:_a.clone(),object:i}}function xa(i,t,e,n,s,a,o,r,l,c){i.getVertexPosition(r,ua),i.getVertexPosition(l,pa),i.getVertexPosition(c,ma);const h=zf(i,t,e,n,ua,pa,ma,Al);if(h){const f=new M;dn.getBarycoord(Al,ua,pa,ma,f),s&&(h.uv=dn.getInterpolatedAttribute(s,r,l,c,f,new Bt)),a&&(h.uv1=dn.getInterpolatedAttribute(a,r,l,c,f,new Bt)),o&&(h.normal=dn.getInterpolatedAttribute(o,r,l,c,f,new M),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new M,materialIndex:0};dn.getNormal(ua,pa,ma,d.normal),h.face=d,h.barycoord=f}return h}class Ue extends gn{constructor(t=1,e=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],h=[],f=[];let d=0,p=0;_("z","y","x",-1,-1,n,e,t,o,a,0),_("z","y","x",1,-1,n,e,-t,o,a,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,a,4),_("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(f,2));function _(x,g,m,E,R,w,B,L,D,k,S){const y=w/D,P=B/k,q=w/2,C=B/2,I=L/2,V=D+1,G=k+1;let Z=0,T=0;const U=new M;for(let X=0;X<G;X++){const Q=X*P-C;for(let ot=0;ot<V;ot++){const Lt=ot*y-q;U[x]=Lt*E,U[g]=Q*R,U[m]=I,c.push(U.x,U.y,U.z),U[x]=0,U[g]=0,U[m]=L>0?1:-1,h.push(U.x,U.y,U.z),f.push(ot/D),f.push(1-X/k),Z+=1}}for(let X=0;X<k;X++)for(let Q=0;Q<D;Q++){const ot=d+Q+V*X,Lt=d+Q+V*(X+1),K=d+(Q+1)+V*(X+1),et=d+(Q+1)+V*X;l.push(ot,Lt,et),l.push(Lt,K,et),T+=6}r.addGroup(p,T,S),p+=T,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=gs(i[e]);for(const s in n)t[s]=n[s]}return t}function Bf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function eh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Ff={clone:gs,merge:We};var Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends Ts{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=Bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nh extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new M,Rl=new Bt,Cl=new Bt;class Xe extends nh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,Rl,Cl),e.subVectors(Cl,Rl)}setViewOffset(t,e,n,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ja*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ji=-90,Zi=1;class Gf extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xe(ji,Zi,t,e);s.layers=this.layers,this.add(s);const a=new Xe(ji,Zi,t,e);a.layers=this.layers,this.add(a);const o=new Xe(ji,Zi,t,e);o.layers=this.layers,this.add(o);const r=new Xe(ji,Zi,t,e);r.layers=this.layers,this.add(r);const l=new Xe(ji,Zi,t,e);l.layers=this.layers,this.add(l);const c=new Xe(ji,Zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ih extends He{constructor(t,e,n,s,a,o,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,n,s,a,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vf extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ih(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),a=new gi({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:fi});a.uniforms.tEquirect.value=e;const o=new zt(s,a),r=e.minFilter;return e.minFilter===Pi&&(e.minFilter=kn),new Gf(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(a)}}const go=new M,Wf=new M,Xf=new Ht;class ci{constructor(t=new M(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=go.subVectors(n,e).cross(Wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(go),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Xf.getNormalMatrix(t),s=this.coplanarPoint(go).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new $s,va=new M;class Ir{constructor(t=new ci,e=new ci,n=new ci,s=new ci,a=new ci,o=new ci){this.planes=[t,e,n,s,a,o]}set(t,e,n,s,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){const n=this.planes,s=t.elements,a=s[0],o=s[1],r=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],p=s[8],_=s[9],x=s[10],g=s[11],m=s[12],E=s[13],R=s[14],w=s[15];if(n[0].setComponents(l-a,d-c,g-p,w-m).normalize(),n[1].setComponents(l+a,d+c,g+p,w+m).normalize(),n[2].setComponents(l+o,d+h,g+_,w+E).normalize(),n[3].setComponents(l-o,d-h,g-_,w-E).normalize(),n[4].setComponents(l-r,d-f,g-x,w-R).normalize(),e===$n)n[5].setComponents(l+r,d+f,g+x,w+R).normalize();else if(e===Na)n[5].setComponents(r,f,x,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sh(){let i=null,t=!1,e=null,n=null;function s(a,o){e(a,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function qf(i){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),r.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:f}}function n(r,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,r),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<f.length;p++){const _=f[d],x=f[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){const x=f[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:s,remove:a,update:o}}class Li extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,o=e/2,r=Math.floor(n),l=Math.floor(s),c=r+1,h=l+1,f=t/r,d=e/l,p=[],_=[],x=[],g=[];for(let m=0;m<h;m++){const E=m*d-o;for(let R=0;R<c;R++){const w=R*f-a;_.push(w,-E,0),x.push(0,0,1),g.push(R/r),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<r;E++){const R=E+c*m,w=E+c*(m+1),B=E+1+c*(m+1),L=E+1+c*m;p.push(R,w,L),p.push(w,B,L)}this.setIndex(p),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.width,t.height,t.widthSegments,t.heightSegments)}}var Yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jf=`#ifdef USE_ALPHAHASH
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
#endif`,Zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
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
#endif`,td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ed=`#ifdef USE_BATCHING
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
#endif`,nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ad=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,od=`#ifdef USE_IRIDESCENCE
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
#endif`,rd=`#ifdef USE_BUMPMAP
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
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gd=`#define PI 3.141592653589793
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
} // validated`,_d=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xd=`vec3 transformedNormal = objectNormal;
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
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Id=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ud=`#ifdef USE_GRADIENTMAP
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
}`,kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bd=`uniform bool receiveShadow;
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
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wd=`PhysicalMaterial material;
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
#endif`,Xd=`struct PhysicalMaterial {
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
}`,qd=`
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
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$d=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nu=`#if defined( USE_POINTS_UV )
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
#endif`,iu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,su=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,au=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ou=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ru=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lu=`#ifdef USE_MORPHTARGETS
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
#endif`,cu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,du=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mu=`#ifdef USE_NORMALMAP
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
#endif`,gu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_u=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Su=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Au=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ru=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lu=`float getShadowMask() {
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
}`,Du=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iu=`#ifdef USE_SKINNING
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
#endif`,Uu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ku=`#ifdef USE_SKINNING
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
#endif`,Nu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ou=`#ifdef USE_TRANSMISSION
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
#endif`,Hu=`#ifdef USE_TRANSMISSION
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
#endif`,Gu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yu=`uniform sampler2D t2D;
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
}`,ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ku=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ju=`#include <common>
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
}`,Qu=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,e0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,l0=`#define LAMBERT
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,_0=`#define STANDARD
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
}`,x0=`#define TOON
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
}`,v0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,y0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,S0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,E0=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Yf,alphahash_pars_fragment:jf,alphamap_fragment:Zf,alphamap_pars_fragment:$f,alphatest_fragment:Kf,alphatest_pars_fragment:Jf,aomap_fragment:Qf,aomap_pars_fragment:td,batching_pars_vertex:ed,batching_vertex:nd,begin_vertex:id,beginnormal_vertex:sd,bsdfs:ad,iridescence_fragment:od,bumpmap_pars_fragment:rd,clipping_planes_fragment:ld,clipping_planes_pars_fragment:cd,clipping_planes_pars_vertex:hd,clipping_planes_vertex:fd,color_fragment:dd,color_pars_fragment:ud,color_pars_vertex:pd,color_vertex:md,common:gd,cube_uv_reflection_fragment:_d,defaultnormal_vertex:xd,displacementmap_pars_vertex:vd,displacementmap_vertex:Md,emissivemap_fragment:yd,emissivemap_pars_fragment:bd,colorspace_fragment:Sd,colorspace_pars_fragment:wd,envmap_fragment:Ed,envmap_common_pars_fragment:Td,envmap_pars_fragment:Ad,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:Fd,envmap_vertex:Cd,fog_vertex:Pd,fog_pars_vertex:Ld,fog_fragment:Dd,fog_pars_fragment:Id,gradientmap_pars_fragment:Ud,lightmap_pars_fragment:kd,lights_lambert_fragment:Nd,lights_lambert_pars_fragment:zd,lights_pars_begin:Bd,lights_toon_fragment:Od,lights_toon_pars_fragment:Hd,lights_phong_fragment:Gd,lights_phong_pars_fragment:Vd,lights_physical_fragment:Wd,lights_physical_pars_fragment:Xd,lights_fragment_begin:qd,lights_fragment_maps:Yd,lights_fragment_end:jd,logdepthbuf_fragment:Zd,logdepthbuf_pars_fragment:$d,logdepthbuf_pars_vertex:Kd,logdepthbuf_vertex:Jd,map_fragment:Qd,map_pars_fragment:tu,map_particle_fragment:eu,map_particle_pars_fragment:nu,metalnessmap_fragment:iu,metalnessmap_pars_fragment:su,morphinstance_vertex:au,morphcolor_vertex:ou,morphnormal_vertex:ru,morphtarget_pars_vertex:lu,morphtarget_vertex:cu,normal_fragment_begin:hu,normal_fragment_maps:fu,normal_pars_fragment:du,normal_pars_vertex:uu,normal_vertex:pu,normalmap_pars_fragment:mu,clearcoat_normal_fragment_begin:gu,clearcoat_normal_fragment_maps:_u,clearcoat_pars_fragment:xu,iridescence_pars_fragment:vu,opaque_fragment:Mu,packing:yu,premultiplied_alpha_fragment:bu,project_vertex:Su,dithering_fragment:wu,dithering_pars_fragment:Eu,roughnessmap_fragment:Tu,roughnessmap_pars_fragment:Au,shadowmap_pars_fragment:Ru,shadowmap_pars_vertex:Cu,shadowmap_vertex:Pu,shadowmask_pars_fragment:Lu,skinbase_vertex:Du,skinning_pars_vertex:Iu,skinning_vertex:Uu,skinnormal_vertex:ku,specularmap_fragment:Nu,specularmap_pars_fragment:zu,tonemapping_fragment:Bu,tonemapping_pars_fragment:Fu,transmission_fragment:Ou,transmission_pars_fragment:Hu,uv_pars_fragment:Gu,uv_pars_vertex:Vu,uv_vertex:Wu,worldpos_vertex:Xu,background_vert:qu,background_frag:Yu,backgroundCube_vert:ju,backgroundCube_frag:Zu,cube_vert:$u,cube_frag:Ku,depth_vert:Ju,depth_frag:Qu,distanceRGBA_vert:t0,distanceRGBA_frag:e0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:s0,linedashed_frag:a0,meshbasic_vert:o0,meshbasic_frag:r0,meshlambert_vert:l0,meshlambert_frag:c0,meshmatcap_vert:h0,meshmatcap_frag:f0,meshnormal_vert:d0,meshnormal_frag:u0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:_0,meshtoon_vert:x0,meshtoon_frag:v0,points_vert:M0,points_frag:y0,shadow_vert:b0,shadow_frag:S0,sprite_vert:w0,sprite_frag:E0},dt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Dn={basic:{uniforms:We([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:We([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:We([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:We([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:We([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:We([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:We([dt.points,dt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:We([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:We([dt.common,dt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:We([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:We([dt.sprite,dt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:We([dt.common,dt.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:We([dt.lights,dt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Dn.physical={uniforms:We([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Ma={r:0,b:0,g:0},bi=new mn,T0=new re;function A0(i,t,e,n,s,a,o){const r=new Nt(0);let l=a===!0?0:1,c,h,f=null,d=0,p=null;function _(E){let R=E.isScene===!0?E.background:null;return R&&R.isTexture&&(R=(E.backgroundBlurriness>0?e:t).get(R)),R}function x(E){let R=!1;const w=_(E);w===null?m(r,l):w&&w.isColor&&(m(w,1),R=!0);const B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,R){const w=_(R);w&&(w.isCubeTexture||w.mapping===Oa)?(h===void 0&&(h=new zt(new Ue(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:gs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(B,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bi.copy(R.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(bi)),h.material.toneMapped=Jt.getTransfer(w.colorSpace)!==le,(f!==w||d!==w.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=w,d=w.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new zt(new Li(2,2),new gi({name:"BackgroundMaterial",uniforms:gs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(w.colorSpace)!==le,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||d!==w.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,d=w.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function m(E,R){E.getRGB(Ma,eh(i)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,R,o)}return{getClearColor:function(){return r},setClearColor:function(E,R=1){r.set(E),l=R,m(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,m(r,l)},render:x,addToRenderList:g}}function R0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,o=!1;function r(y,P,q,C,I){let V=!1;const G=f(C,q,P);a!==G&&(a=G,c(a.object)),V=p(y,C,q,I),V&&_(y,C,q,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,w(y,P,q,C),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,P,q){const C=q.wireframe===!0;let I=n[y.id];I===void 0&&(I={},n[y.id]=I);let V=I[P.id];V===void 0&&(V={},I[P.id]=V);let G=V[C];return G===void 0&&(G=d(l()),V[C]=G),G}function d(y){const P=[],q=[],C=[];for(let I=0;I<e;I++)P[I]=0,q[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:q,attributeDivisors:C,object:y,attributes:{},index:null}}function p(y,P,q,C){const I=a.attributes,V=P.attributes;let G=0;const Z=q.getAttributes();for(const T in Z)if(Z[T].location>=0){const X=I[T];let Q=V[T];if(Q===void 0&&(T==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),T==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;G++}return a.attributesNum!==G||a.index!==C}function _(y,P,q,C){const I={},V=P.attributes;let G=0;const Z=q.getAttributes();for(const T in Z)if(Z[T].location>=0){let X=V[T];X===void 0&&(T==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),T==="instanceColor"&&y.instanceColor&&(X=y.instanceColor));const Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),I[T]=Q,G++}a.attributes=I,a.attributesNum=G,a.index=C}function x(){const y=a.newAttributes;for(let P=0,q=y.length;P<q;P++)y[P]=0}function g(y){m(y,0)}function m(y,P){const q=a.newAttributes,C=a.enabledAttributes,I=a.attributeDivisors;q[y]=1,C[y]===0&&(i.enableVertexAttribArray(y),C[y]=1),I[y]!==P&&(i.vertexAttribDivisor(y,P),I[y]=P)}function E(){const y=a.newAttributes,P=a.enabledAttributes;for(let q=0,C=P.length;q<C;q++)P[q]!==y[q]&&(i.disableVertexAttribArray(q),P[q]=0)}function R(y,P,q,C,I,V,G){G===!0?i.vertexAttribIPointer(y,P,q,I,V):i.vertexAttribPointer(y,P,q,C,I,V)}function w(y,P,q,C){x();const I=C.attributes,V=q.getAttributes(),G=P.defaultAttributeValues;for(const Z in V){const T=V[Z];if(T.location>=0){let U=I[Z];if(U===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(U=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(U=y.instanceColor)),U!==void 0){const X=U.normalized,Q=U.itemSize,ot=t.get(U);if(ot===void 0)continue;const Lt=ot.buffer,K=ot.type,et=ot.bytesPerElement,ht=K===i.INT||K===i.UNSIGNED_INT||U.gpuType===Er;if(U.isInterleavedBufferAttribute){const ft=U.data,wt=ft.stride,Rt=U.offset;if(ft.isInstancedInterleavedBuffer){for(let Wt=0;Wt<T.locationSize;Wt++)m(T.location+Wt,ft.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Wt=0;Wt<T.locationSize;Wt++)g(T.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let Wt=0;Wt<T.locationSize;Wt++)R(T.location+Wt,Q/T.locationSize,K,X,wt*et,(Rt+Q/T.locationSize*Wt)*et,ht)}else{if(U.isInstancedBufferAttribute){for(let ft=0;ft<T.locationSize;ft++)m(T.location+ft,U.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ft=0;ft<T.locationSize;ft++)g(T.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let ft=0;ft<T.locationSize;ft++)R(T.location+ft,Q/T.locationSize,K,X,Q*et,Q/T.locationSize*ft*et,ht)}}else if(G!==void 0){const X=G[Z];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(T.location,X);break;case 3:i.vertexAttrib3fv(T.location,X);break;case 4:i.vertexAttrib4fv(T.location,X);break;default:i.vertexAttrib1fv(T.location,X)}}}}E()}function B(){k();for(const y in n){const P=n[y];for(const q in P){const C=P[q];for(const I in C)h(C[I].object),delete C[I];delete P[q]}delete n[y]}}function L(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const q in P){const C=P[q];for(const I in C)h(C[I].object),delete C[I];delete P[q]}delete n[y.id]}function D(y){for(const P in n){const q=n[P];if(q[y.id]===void 0)continue;const C=q[y.id];for(const I in C)h(C[I].object),delete C[I];delete q[y.id]}}function k(){S(),o=!0,a!==s&&(a=s,c(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:k,resetDefaultState:S,dispose:B,releaseStatesOfGeometry:L,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function C0(i,t,e){let n;function s(c){n=c}function a(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function r(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_];e.update(p,n,1)}function l(c,h,f,d){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let _=0;for(let x=0;x<f;x++)_+=h[x]*d[x];e.update(_,n,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function P0(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==An&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(D){const k=D===Zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Qn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Nn&&!k)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=_>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:w,vertexTextures:B,maxSamples:L}}function L0(i){const t=this;let e=null,n=0,s=!1,a=!1;const o=new ci,r=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){const _=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||_===null||_.length===0||a&&!g)a?h(null):c();else{const E=a?0:n,R=E*4;let w=m.clippingState||null;l.value=w,w=h(_,d,R,p);for(let B=0;B!==R;++B)w[B]=e[B];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,_){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const m=p+x*4,E=d.matrixWorldInverse;r.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,w=p;R!==x;++R,w+=4)o.copy(f[R]).applyMatrix4(E,r),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function D0(i){let t=new WeakMap;function e(o,r){return r===Ho?o.mapping=ds:r===Go&&(o.mapping=us),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===Ho||r===Go)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Vf(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class ah extends nh{constructor(t=-1,e=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const as=4,Pl=[.125,.215,.35,.446,.526,.582],Ri=20,_o=new ah,Ll=new Nt;let xo=null,vo=0,Mo=0,yo=!1;const wi=(1+Math.sqrt(5))/2,$i=1/wi,Dl=[new M(-wi,$i,0),new M(wi,$i,0),new M(-$i,0,wi),new M($i,0,wi),new M(0,wi,-$i),new M(0,wi,$i),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)];class Il{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){xo=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xo,vo,Mo),this._renderer.xr.enabled=yo,t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xo=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Zs,format:An,colorSpace:Ss,depthBuffer:!1},s=Ul(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ul(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I0(a)),this._blurMaterial=U0(a,t,e)}return s}_compileMaterial(t){const e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,_o)}_sceneToCubeUV(t,e,n,s){const r=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Ll),h.toneMapping=di,h.autoClear=!1;const p=new se({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),_=new zt(new Ue,p);let x=!1;const g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,x=!0):(p.color.copy(Ll),x=!0);for(let m=0;m<6;m++){const E=m%3;E===0?(r.up.set(0,l[m],0),r.lookAt(c[m],0,0)):E===1?(r.up.set(0,0,l[m]),r.lookAt(0,c[m],0)):(r.up.set(0,l[m],0),r.lookAt(0,0,c[m]));const R=this._cubeSize;ya(s,E*R,m>2?R:0,R,R),h.setRenderTarget(s),x&&h.render(_,r),h.render(t,r)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ds||t.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kl());const a=s?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const l=this._cubeSize;ya(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,_o)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=Dl[(s-a-1)%Dl.length];this._blur(t,a-1,a,o,r)}e.autoClear=n}_blur(t,e,n,s,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",a),this._halfBlur(o,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new zt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ri-1),x=a/_,g=isFinite(a)?1+Math.floor(h*x):Ri;g>Ri&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ri}`);const m=[];let E=0;for(let D=0;D<Ri;++D){const k=D/x,S=Math.exp(-k*k/2);m.push(S),D===0?E+=S:D<g&&(E+=2*S)}for(let D=0;D<m.length;D++)m[D]=m[D]/E;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:R}=this;d.dTheta.value=_,d.mipInt.value=R-n;const w=this._sizeLods[s],B=3*w*(s>R-as?s-R+as:0),L=4*(this._cubeSize-w);ya(e,B,L,3*w,2*w),l.setRenderTarget(e),l.render(f,_o)}}function I0(i){const t=[],e=[],n=[];let s=i;const a=i-as+1+Pl.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);e.push(r);let l=1/r;o>i-as?l=Pl[o-i+as-1]:o===0&&(l=0),n.push(l);const c=1/(r-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,_=6,x=3,g=2,m=1,E=new Float32Array(x*_*p),R=new Float32Array(g*_*p),w=new Float32Array(m*_*p);for(let L=0;L<p;L++){const D=L%3*2/3-1,k=L>2?0:-1,S=[D,k,0,D+2/3,k,0,D+2/3,k+1,0,D,k,0,D+2/3,k+1,0,D,k+1,0];E.set(S,x*_*L),R.set(d,g*_*L);const y=[L,L,L,L,L,L];w.set(y,m*_*L)}const B=new gn;B.setAttribute("position",new un(E,x)),B.setAttribute("uv",new un(R,g)),B.setAttribute("faceIndex",new un(w,m)),t.push(B),s>as&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ul(i,t,e){const n=new mi(i,t,e);return n.texture.mapping=Oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function U0(i,t,e){const n=new Float32Array(Ri),s=new M(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ur(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function kl(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ur(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Nl(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ur(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Ur(){return`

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
	`}function k0(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===Ho||l===Go,h=l===ds||l===us;if(c||h){let f=t.get(r);const d=f!==void 0?f.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return e===null&&(e=new Il(i)),f=c?e.fromEquirectangular(r,f):e.fromCubemap(r,f),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),f.texture;if(f!==void 0)return f.texture;{const p=r.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Il(i)),f=c?e.fromEquirectangular(r):e.fromCubemap(r),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),r.addEventListener("dispose",a),f.texture):null}}}return r}function s(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function N0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function z0(i,t,e,n){const s={},a=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);for(const _ in d.morphAttributes){const x=d.morphAttributes[_];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];const p=a.get(d);p&&(t.remove(p),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function r(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const _ in d)t.update(d[_],i.ARRAY_BUFFER);const p=f.morphAttributes;for(const _ in p){const x=p[_];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(f){const d=[],p=f.index,_=f.attributes.position;let x=0;if(p!==null){const E=p.array;x=p.version;for(let R=0,w=E.length;R<w;R+=3){const B=E[R+0],L=E[R+1],D=E[R+2];d.push(B,L,L,D,D,B)}}else if(_!==void 0){const E=_.array;x=_.version;for(let R=0,w=E.length/3-1;R<w;R+=3){const B=R+0,L=R+1,D=R+2;d.push(B,L,L,D,D,B)}}else return;const g=new(jc(d)?th:Qc)(d,1);g.version=x;const m=a.get(f);m&&t.remove(m),a.set(f,g)}function h(f){const d=a.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return a.get(f)}return{get:r,update:l,getWireframeAttribute:h}}function B0(i,t,e){let n;function s(d){n=d}let a,o;function r(d){a=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,a,d*o),e.update(p,n,1)}function c(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,a,d*o,_),e.update(p,n,_))}function h(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,d,0,_);let g=0;for(let m=0;m<_;m++)g+=p[m];e.update(g,n,1)}function f(d,p,_,x){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,p[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,a,d,0,x,0,_);let m=0;for(let E=0;E<_;E++)m+=p[E]*x[E];e.update(m,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function F0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=r*(a/3);break;case i.LINES:e.lines+=r*(a/2);break;case i.LINE_STRIP:e.lines+=r*(a-1);break;case i.LINE_LOOP:e.lines+=r*a;break;case i.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function O0(i,t,e){const n=new WeakMap,s=new he;function a(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(r);if(d===void 0||d.count!==f){let y=function(){k.dispose(),n.delete(r),r.removeEventListener("dispose",y)};var p=y;d!==void 0&&d.texture.dispose();const _=r.morphAttributes.position!==void 0,x=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],E=r.morphAttributes.normal||[],R=r.morphAttributes.color||[];let w=0;_===!0&&(w=1),x===!0&&(w=2),g===!0&&(w=3);let B=r.attributes.position.count*w,L=1;B>t.maxTextureSize&&(L=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);const D=new Float32Array(B*L*4*f),k=new $c(D,B,L,f);k.type=Nn,k.needsUpdate=!0;const S=w*4;for(let P=0;P<f;P++){const q=m[P],C=E[P],I=R[P],V=B*L*4*P;for(let G=0;G<q.count;G++){const Z=G*S;_===!0&&(s.fromBufferAttribute(q,G),D[V+Z+0]=s.x,D[V+Z+1]=s.y,D[V+Z+2]=s.z,D[V+Z+3]=0),x===!0&&(s.fromBufferAttribute(C,G),D[V+Z+4]=s.x,D[V+Z+5]=s.y,D[V+Z+6]=s.z,D[V+Z+7]=0),g===!0&&(s.fromBufferAttribute(I,G),D[V+Z+8]=s.x,D[V+Z+9]=s.y,D[V+Z+10]=s.z,D[V+Z+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:k,size:new Bt(B,L)},n.set(r,d),r.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const x=r.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function H0(i,t,e,n){let s=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}class oh extends He{constructor(t,e,n,s,a,o,r,l,c,h=ls){if(h!==ls&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ls&&(n=Ii),n===void 0&&h===ms&&(n=ps),super(null,s,a,o,r,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Te,this.minFilter=l!==void 0?l:Te,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const rh=new He,zl=new oh(1,1),lh=new $c,ch=new Af,hh=new ih,Bl=[],Fl=[],Ol=new Float32Array(16),Hl=new Float32Array(9),Gl=new Float32Array(4);function As(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Bl[s];if(a===void 0&&(a=new Float32Array(s),Bl[s]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,i[o].toArray(a,r)}return a}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ga(i,t){let e=Fl[t];e===void 0&&(e=new Int32Array(t),Fl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function G0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function W0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function X0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function q0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Gl.set(n),i.uniformMatrix2fv(this.addr,!1,Gl),Pe(e,n)}}function Y0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Hl.set(n),i.uniformMatrix3fv(this.addr,!1,Hl),Pe(e,n)}}function j0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Ol.set(n),i.uniformMatrix4fv(this.addr,!1,Ol),Pe(e,n)}}function Z0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function K0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function J0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function Q0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function ep(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function ip(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(zl.compareFunction=Yc,a=zl):a=rh,e.setTexture2D(t||a,s)}function sp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ch,s)}function ap(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hh,s)}function op(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lh,s)}function rp(i){switch(i){case 5126:return G0;case 35664:return V0;case 35665:return W0;case 35666:return X0;case 35674:return q0;case 35675:return Y0;case 35676:return j0;case 5124:case 35670:return Z0;case 35667:case 35671:return $0;case 35668:case 35672:return K0;case 35669:case 35673:return J0;case 5125:return Q0;case 36294:return tp;case 36295:return ep;case 36296:return np;case 35678:case 36198:case 36298:case 36306:case 35682:return ip;case 35679:case 36299:case 36307:return sp;case 35680:case 36300:case 36308:case 36293:return ap;case 36289:case 36303:case 36311:case 36292:return op}}function lp(i,t){i.uniform1fv(this.addr,t)}function cp(i,t){const e=As(t,this.size,2);i.uniform2fv(this.addr,e)}function hp(i,t){const e=As(t,this.size,3);i.uniform3fv(this.addr,e)}function fp(i,t){const e=As(t,this.size,4);i.uniform4fv(this.addr,e)}function dp(i,t){const e=As(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function up(i,t){const e=As(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pp(i,t){const e=As(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mp(i,t){i.uniform1iv(this.addr,t)}function gp(i,t){i.uniform2iv(this.addr,t)}function _p(i,t){i.uniform3iv(this.addr,t)}function xp(i,t){i.uniform4iv(this.addr,t)}function vp(i,t){i.uniform1uiv(this.addr,t)}function Mp(i,t){i.uniform2uiv(this.addr,t)}function yp(i,t){i.uniform3uiv(this.addr,t)}function bp(i,t){i.uniform4uiv(this.addr,t)}function Sp(i,t,e){const n=this.cache,s=t.length,a=Ga(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Pe(n,a));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||rh,a[o])}function wp(i,t,e){const n=this.cache,s=t.length,a=Ga(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Pe(n,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ch,a[o])}function Ep(i,t,e){const n=this.cache,s=t.length,a=Ga(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Pe(n,a));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hh,a[o])}function Tp(i,t,e){const n=this.cache,s=t.length,a=Ga(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Pe(n,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lh,a[o])}function Ap(i){switch(i){case 5126:return lp;case 35664:return cp;case 35665:return hp;case 35666:return fp;case 35674:return dp;case 35675:return up;case 35676:return pp;case 5124:case 35670:return mp;case 35667:case 35671:return gp;case 35668:case 35672:return _p;case 35669:case 35673:return xp;case 5125:return vp;case 36294:return Mp;case 36295:return yp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Sp;case 35679:case 36299:case 36307:return wp;case 35680:case 36300:case 36308:case 36293:return Ep;case 36289:case 36303:case 36311:case 36292:return Tp}}class Rp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rp(e.type)}}class Cp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ap(e.type)}}class Pp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],n)}}}const bo=/(\w+)(\])?(\[|\.)?/g;function Vl(i,t){i.seq.push(t),i.map[t.id]=t}function Lp(i,t,e){const n=i.name,s=n.length;for(bo.lastIndex=0;;){const a=bo.exec(n),o=bo.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){Vl(e,c===void 0?new Rp(r,i,t):new Cp(r,i,t));break}else{let f=e.map[r];f===void 0&&(f=new Pp(r),Vl(e,f)),e=f}}}class ka{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),o=t.getUniformLocation(e,a.name);Lp(a,o,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Wl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Dp=37297;let Ip=0;function Up(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const Xl=new Ht;function kp(i){Jt._getMatrix(Xl,Jt.workingColorSpace,i);const t=`mat3( ${Xl.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Ha:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ql(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Up(i.getShaderSource(t),o)}else return s}function Np(i,t){const e=kp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zp(i,t){let e;switch(t){case Qh:e="Linear";break;case tf:e="Reinhard";break;case ef:e="Cineon";break;case kc:e="ACESFilmic";break;case sf:e="AgX";break;case af:e="Neutral";break;case nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ba=new M;function Bp(){Jt.getLuminanceCoefficients(ba);const i=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Op(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:i.getAttribLocation(t,o),locationSize:r}}return e}function Gs(i){return i!==""}function Yl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gp=/^[ \t]*#include +<([\w\d./]+)>/gm;function vr(i){return i.replace(Gp,Wp)}const Vp=new Map;function Wp(i,t){let e=Vt[t];if(e===void 0){const n=Vp.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vr(e)}const Xp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zl(i){return i.replace(Xp,qp)}function qp(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function $l(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Yp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function jp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case us:t="ENVMAP_TYPE_CUBE";break;case Oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case us:t="ENVMAP_MODE_REFRACTION";break}return t}function $p(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wr:t="ENVMAP_BLENDING_MULTIPLY";break;case Kh:t="ENVMAP_BLENDING_MIX";break;case Jh:t="ENVMAP_BLENDING_ADD";break}return t}function Kp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Jp(i,t,e,n){const s=i.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=Yp(e),c=jp(e),h=Zp(e),f=$p(e),d=Kp(e),p=Fp(e),_=Op(a),x=s.createProgram();let g,m,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gs).join(`
`),m.length>0&&(m+=`
`)):(g=[$l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),m=[$l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Vt.tonemapping_pars_fragment:"",e.toneMapping!==di?zp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Np("linearToOutputTexel",e.outputColorSpace),Bp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),o=vr(o),o=Yl(o,e),o=jl(o,e),r=vr(r),r=Yl(r,e),r=jl(r,e),o=Zl(o),r=Zl(r),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const R=E+g+o,w=E+m+r,B=Wl(s,s.VERTEX_SHADER,R),L=Wl(s,s.FRAGMENT_SHADER,w);s.attachShader(x,B),s.attachShader(x,L),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(P){if(i.debug.checkShaderErrors){const q=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(B).trim(),I=s.getShaderInfoLog(L).trim();let V=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,B,L);else{const Z=ql(s,B,"vertex"),T=ql(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+Z+`
`+T)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(C===""||I==="")&&(G=!1);G&&(P.diagnostics={runnable:V,programLog:q,vertexShader:{log:C,prefix:g},fragmentShader:{log:I,prefix:m}})}s.deleteShader(B),s.deleteShader(L),k=new ka(s,x),S=Hp(s,x)}let k;this.getUniforms=function(){return k===void 0&&D(this),k};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Dp)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ip++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=B,this.fragmentShader=L,this}let Qp=0;class tm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new em(t),e.set(t,n)),n}}class em{constructor(t){this.id=Qp++,this.code=t,this.usedTimes=0}}function nm(i,t,e,n,s,a,o){const r=new Dr,l=new tm,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,y,P,q,C){const I=q.fog,V=C.geometry,G=S.isMeshStandardMaterial?q.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),T=Z&&Z.mapping===Oa?Z.image.height:null,U=_[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const X=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Q=X!==void 0?X.length:0;let ot=0;V.morphAttributes.position!==void 0&&(ot=1),V.morphAttributes.normal!==void 0&&(ot=2),V.morphAttributes.color!==void 0&&(ot=3);let Lt,K,et,ht;if(U){const ae=Dn[U];Lt=ae.vertexShader,K=ae.fragmentShader}else Lt=S.vertexShader,K=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),ht=l.getFragmentShaderID(S);const ft=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Rt=C.isInstancedMesh===!0,Wt=C.isBatchedMesh===!0,fe=!!S.map,qt=!!S.matcap,Xt=!!Z,z=!!S.aoMap,qe=!!S.lightMap,Yt=!!S.bumpMap,jt=!!S.normalMap,Ct=!!S.displacementMap,pe=!!S.emissiveMap,At=!!S.metalnessMap,A=!!S.roughnessMap,v=S.anisotropy>0,W=S.clearcoat>0,it=S.dispersion>0,at=S.iridescence>0,nt=S.sheen>0,Et=S.transmission>0,pt=v&&!!S.anisotropyMap,xt=W&&!!S.clearcoatMap,Kt=W&&!!S.clearcoatNormalMap,rt=W&&!!S.clearcoatRoughnessMap,vt=at&&!!S.iridescenceMap,Pt=at&&!!S.iridescenceThicknessMap,Dt=nt&&!!S.sheenColorMap,Mt=nt&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,Gt=!!S.specularColorMap,de=!!S.specularIntensityMap,N=Et&&!!S.transmissionMap,ut=Et&&!!S.thicknessMap,J=!!S.gradientMap,st=!!S.alphaMap,_t=S.alphaTest>0,mt=!!S.alphaHash,Ft=!!S.extensions;let ve=di;S.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(ve=i.toneMapping);const ze={shaderID:U,shaderType:S.type,shaderName:S.name,vertexShader:Lt,fragmentShader:K,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:ht,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Wt,batchingColor:Wt&&C._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&C.instanceColor!==null,instancingMorph:Rt&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Ss,alphaToCoverage:!!S.alphaToCoverage,map:fe,matcap:qt,envMap:Xt,envMapMode:Xt&&Z.mapping,envMapCubeUVHeight:T,aoMap:z,lightMap:qe,bumpMap:Yt,normalMap:jt,displacementMap:d&&Ct,emissiveMap:pe,normalMapObjectSpace:jt&&S.normalMapType===cf,normalMapTangentSpace:jt&&S.normalMapType===qc,metalnessMap:At,roughnessMap:A,anisotropy:v,anisotropyMap:pt,clearcoat:W,clearcoatMap:xt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:rt,dispersion:it,iridescence:at,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:nt,sheenColorMap:Dt,sheenRoughnessMap:Mt,specularMap:Zt,specularColorMap:Gt,specularIntensityMap:de,transmission:Et,transmissionMap:N,thicknessMap:ut,gradientMap:J,opaque:S.transparent===!1&&S.blending===rs&&S.alphaToCoverage===!1,alphaMap:st,alphaTest:_t,alphaHash:mt,combine:S.combine,mapUv:fe&&x(S.map.channel),aoMapUv:z&&x(S.aoMap.channel),lightMapUv:qe&&x(S.lightMap.channel),bumpMapUv:Yt&&x(S.bumpMap.channel),normalMapUv:jt&&x(S.normalMap.channel),displacementMapUv:Ct&&x(S.displacementMap.channel),emissiveMapUv:pe&&x(S.emissiveMap.channel),metalnessMapUv:At&&x(S.metalnessMap.channel),roughnessMapUv:A&&x(S.roughnessMap.channel),anisotropyMapUv:pt&&x(S.anisotropyMap.channel),clearcoatMapUv:xt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(S.sheenRoughnessMap.channel),specularMapUv:Zt&&x(S.specularMap.channel),specularColorMapUv:Gt&&x(S.specularColorMap.channel),specularIntensityMapUv:de&&x(S.specularIntensityMap.channel),transmissionMapUv:N&&x(S.transmissionMap.channel),thicknessMapUv:ut&&x(S.thicknessMap.channel),alphaMapUv:st&&x(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(jt||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!V.attributes.uv&&(fe||st),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:wt,skinning:C.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ot,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:fe&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:pe&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_e,flipSided:S.side===Je,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ft&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&S.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function m(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(E(y,S),R(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function E(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function R(S,y){r.disableAll(),y.supportsVertexTextures&&r.enable(0),y.instancing&&r.enable(1),y.instancingColor&&r.enable(2),y.instancingMorph&&r.enable(3),y.matcap&&r.enable(4),y.envMap&&r.enable(5),y.normalMapObjectSpace&&r.enable(6),y.normalMapTangentSpace&&r.enable(7),y.clearcoat&&r.enable(8),y.iridescence&&r.enable(9),y.alphaTest&&r.enable(10),y.vertexColors&&r.enable(11),y.vertexAlphas&&r.enable(12),y.vertexUv1s&&r.enable(13),y.vertexUv2s&&r.enable(14),y.vertexUv3s&&r.enable(15),y.vertexTangents&&r.enable(16),y.anisotropy&&r.enable(17),y.alphaHash&&r.enable(18),y.batching&&r.enable(19),y.dispersion&&r.enable(20),y.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reverseDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),S.push(r.mask)}function w(S){const y=_[S.type];let P;if(y){const q=Dn[y];P=Ff.clone(q.uniforms)}else P=S.uniforms;return P}function B(S,y){let P;for(let q=0,C=h.length;q<C;q++){const I=h[q];if(I.cacheKey===y){P=I,++P.usedTimes;break}}return P===void 0&&(P=new Jp(i,y,S,a),h.push(P)),P}function L(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function D(S){l.remove(S)}function k(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:w,acquireProgram:B,releaseProgram:L,releaseShaderCache:D,programs:h,dispose:k}}function im(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,l){i.get(o)[r]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function sm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jl(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,p,_,x,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:p,groupOrder:_,renderOrder:f.renderOrder,z:x,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=p,m.groupOrder=_,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function r(f,d,p,_,x,g){const m=o(f,d,p,_,x,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(f,d,p,_,x,g){const m=o(f,d,p,_,x,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,d){e.length>1&&e.sort(f||sm),n.length>1&&n.sort(d||Kl),s.length>1&&s.sort(d||Kl)}function h(){for(let f=t,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:r,unshift:l,finish:h,sort:c}}function am(){let i=new WeakMap;function t(n,s){const a=i.get(n);let o;return a===void 0?(o=new Jl,i.set(n,[o])):s>=a.length?(o=new Jl,a.push(o)):o=a[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function om(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new M,color:new Nt};break;case"SpotLight":e={position:new M,direction:new M,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new M,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new M,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new M,halfWidth:new M,halfHeight:new M};break}return i[t.id]=e,e}}}function rm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let lm=0;function cm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hm(i){const t=new om,e=rm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new M);const s=new M,a=new re,o=new re;function r(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,_=0,x=0,g=0,m=0,E=0,R=0,w=0,B=0,L=0,D=0;c.sort(cm);for(let S=0,y=c.length;S<y;S++){const P=c[S],q=P.color,C=P.intensity,I=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=q.r*C,f+=q.g*C,d+=q.b*C;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],C);D++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,T=e.get(P);T.shadowIntensity=Z.intensity,T.shadowBias=Z.bias,T.shadowNormalBias=Z.normalBias,T.shadowRadius=Z.radius,T.shadowMapSize=Z.mapSize,n.directionalShadow[p]=T,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=G,p++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(q).multiplyScalar(C),G.distance=I,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[x]=G;const Z=P.shadow;if(P.map&&(n.spotLightMap[B]=P.map,B++,Z.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[x]=Z.matrix,P.castShadow){const T=e.get(P);T.shadowIntensity=Z.intensity,T.shadowBias=Z.bias,T.shadowNormalBias=Z.normalBias,T.shadowRadius=Z.radius,T.shadowMapSize=Z.mapSize,n.spotShadow[x]=T,n.spotShadowMap[x]=V,w++}x++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(q).multiplyScalar(C),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=G,g++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const Z=P.shadow,T=e.get(P);T.shadowIntensity=Z.intensity,T.shadowBias=Z.bias,T.shadowNormalBias=Z.normalBias,T.shadowRadius=Z.radius,T.shadowMapSize=Z.mapSize,T.shadowCameraNear=Z.camera.near,T.shadowCameraFar=Z.camera.far,n.pointShadow[_]=T,n.pointShadowMap[_]=V,n.pointShadowMatrix[_]=P.shadow.matrix,R++}n.point[_]=G,_++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(C),G.groundColor.copy(P.groundColor).multiplyScalar(C),n.hemi[m]=G,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const k=n.hash;(k.directionalLength!==p||k.pointLength!==_||k.spotLength!==x||k.rectAreaLength!==g||k.hemiLength!==m||k.numDirectionalShadows!==E||k.numPointShadows!==R||k.numSpotShadows!==w||k.numSpotMaps!==B||k.numLightProbes!==D)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=w+B-L,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=D,k.directionalLength=p,k.pointLength=_,k.spotLength=x,k.rectAreaLength=g,k.hemiLength=m,k.numDirectionalShadows=E,k.numPointShadows=R,k.numSpotShadows=w,k.numSpotMaps=B,k.numLightProbes=D,n.version=lm++)}function l(c,h){let f=0,d=0,p=0,_=0,x=0;const g=h.matrixWorldInverse;for(let m=0,E=c.length;m<E;m++){const R=c[m];if(R.isDirectionalLight){const w=n.directional[f];w.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(R.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(R.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(g),o.identity(),a.copy(R.matrixWorld),a.premultiply(g),o.extractRotation(a),w.halfWidth.set(R.width*.5,0,0),w.halfHeight.set(0,R.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(R.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(g),d++}else if(R.isHemisphereLight){const w=n.hemi[x];w.direction.setFromMatrixPosition(R.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:r,setupView:l,state:n}}function Ql(i){const t=new hm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function fm(i){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new Ql(i),t.set(s,[r])):a>=o.length?(r=new Ql(i),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}class dm extends Ts{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class um extends Ts{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const pm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mm=`uniform sampler2D shadow_pass;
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
}`;function gm(i,t,e){let n=new Ir;const s=new Bt,a=new Bt,o=new he,r=new dm({depthPacking:lf}),l=new um,c={},h=e.maxTextureSize,f={[pi]:Je,[Je]:pi,[_e]:_e},d=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:pm,fragmentShader:mm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new gn;_.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new zt(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ic;let m=this.type;this.render=function(L,D,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),q=i.state;q.setBlending(fi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const C=m!==Yn&&this.type===Yn,I=m===Yn&&this.type!==Yn;for(let V=0,G=L.length;V<G;V++){const Z=L[V],T=Z.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);const U=T.getFrameExtents();if(s.multiply(U),a.copy(T.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/U.x),s.x=a.x*U.x,T.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/U.y),s.y=a.y*U.y,T.mapSize.y=a.y)),T.map===null||C===!0||I===!0){const Q=this.type!==Yn?{minFilter:Te,magFilter:Te}:{};T.map!==null&&T.map.dispose(),T.map=new mi(s.x,s.y,Q),T.map.texture.name=Z.name+".shadowMap",T.camera.updateProjectionMatrix()}i.setRenderTarget(T.map),i.clear();const X=T.getViewportCount();for(let Q=0;Q<X;Q++){const ot=T.getViewport(Q);o.set(a.x*ot.x,a.y*ot.y,a.x*ot.z,a.y*ot.w),q.viewport(o),T.updateMatrices(Z,Q),n=T.getFrustum(),w(D,k,T.camera,Z,this.type)}T.isPointLightShadow!==!0&&this.type===Yn&&E(T,k),T.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,y,P)};function E(L,D){const k=t.update(x);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new mi(s.x,s.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(D,null,k,d,x,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(D,null,k,p,x,null)}function R(L,D,k,S){let y=null;const P=k.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(P!==void 0)y=P;else if(y=k.isPointLight===!0?l:r,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const q=y.uuid,C=D.uuid;let I=c[q];I===void 0&&(I={},c[q]=I);let V=I[C];V===void 0&&(V=y.clone(),I[C]=V,D.addEventListener("dispose",B)),y=V}if(y.visible=D.visible,y.wireframe=D.wireframe,S===Yn?y.side=D.shadowSide!==null?D.shadowSide:D.side:y.side=D.shadowSide!==null?D.shadowSide:f[D.side],y.alphaMap=D.alphaMap,y.alphaTest=D.alphaTest,y.map=D.map,y.clipShadows=D.clipShadows,y.clippingPlanes=D.clippingPlanes,y.clipIntersection=D.clipIntersection,y.displacementMap=D.displacementMap,y.displacementScale=D.displacementScale,y.displacementBias=D.displacementBias,y.wireframeLinewidth=D.wireframeLinewidth,y.linewidth=D.linewidth,k.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const q=i.properties.get(y);q.light=k}return y}function w(L,D,k,S,y){if(L.visible===!1)return;if(L.layers.test(D.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&y===Yn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,L.matrixWorld);const C=t.update(L),I=L.material;if(Array.isArray(I)){const V=C.groups;for(let G=0,Z=V.length;G<Z;G++){const T=V[G],U=I[T.materialIndex];if(U&&U.visible){const X=R(L,U,S,y);L.onBeforeShadow(i,L,D,k,C,X,T),i.renderBufferDirect(k,null,C,X,L,T),L.onAfterShadow(i,L,D,k,C,X,T)}}}else if(I.visible){const V=R(L,I,S,y);L.onBeforeShadow(i,L,D,k,C,V,null),i.renderBufferDirect(k,null,C,V,L,null),L.onAfterShadow(i,L,D,k,C,V,null)}}const q=L.children;for(let C=0,I=q.length;C<I;C++)w(q[C],D,k,S,y)}function B(L){L.target.removeEventListener("dispose",B);for(const k in c){const S=c[k],y=L.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const _m={[Uo]:ko,[No]:Fo,[zo]:Oo,[fs]:Bo,[ko]:Uo,[Fo]:No,[Oo]:zo,[Bo]:fs};function xm(i,t){function e(){let N=!1;const ut=new he;let J=null;const st=new he(0,0,0,0);return{setMask:function(_t){J!==_t&&!N&&(i.colorMask(_t,_t,_t,_t),J=_t)},setLocked:function(_t){N=_t},setClear:function(_t,mt,Ft,ve,ze){ze===!0&&(_t*=ve,mt*=ve,Ft*=ve),ut.set(_t,mt,Ft,ve),st.equals(ut)===!1&&(i.clearColor(_t,mt,Ft,ve),st.copy(ut))},reset:function(){N=!1,J=null,st.set(-1,0,0,0)}}}function n(){let N=!1,ut=!1,J=null,st=null,_t=null;return{setReversed:function(mt){if(ut!==mt){const Ft=t.get("EXT_clip_control");ut?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const ve=_t;_t=null,this.setClear(ve)}ut=mt},getReversed:function(){return ut},setTest:function(mt){mt?ft(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(mt){J!==mt&&!N&&(i.depthMask(mt),J=mt)},setFunc:function(mt){if(ut&&(mt=_m[mt]),st!==mt){switch(mt){case Uo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=mt}},setLocked:function(mt){N=mt},setClear:function(mt){_t!==mt&&(ut&&(mt=1-mt),i.clearDepth(mt),_t=mt)},reset:function(){N=!1,J=null,st=null,_t=null,ut=!1}}}function s(){let N=!1,ut=null,J=null,st=null,_t=null,mt=null,Ft=null,ve=null,ze=null;return{setTest:function(ae){N||(ae?ft(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(ae){ut!==ae&&!N&&(i.stencilMask(ae),ut=ae)},setFunc:function(ae,xn,Fn){(J!==ae||st!==xn||_t!==Fn)&&(i.stencilFunc(ae,xn,Fn),J=ae,st=xn,_t=Fn)},setOp:function(ae,xn,Fn){(mt!==ae||Ft!==xn||ve!==Fn)&&(i.stencilOp(ae,xn,Fn),mt=ae,Ft=xn,ve=Fn)},setLocked:function(ae){N=ae},setClear:function(ae){ze!==ae&&(i.clearStencil(ae),ze=ae)},reset:function(){N=!1,ut=null,J=null,st=null,_t=null,mt=null,Ft=null,ve=null,ze=null}}}const a=new e,o=new n,r=new s,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,p=[],_=null,x=!1,g=null,m=null,E=null,R=null,w=null,B=null,L=null,D=new Nt(0,0,0),k=0,S=!1,y=null,P=null,q=null,C=null,I=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Z=0;const T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(T)[1]),G=Z>=1):T.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),G=Z>=2);let U=null,X={};const Q=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),Lt=new he().fromArray(Q),K=new he().fromArray(ot);function et(N,ut,J,st){const _t=new Uint8Array(4),mt=i.createTexture();i.bindTexture(N,mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<J;Ft++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(ut+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return mt}const ht={};ht[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),ft(i.DEPTH_TEST),o.setFunc(fs),Yt(!1),jt(al),ft(i.CULL_FACE),z(fi);function ft(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function wt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Rt(N,ut){return f[N]!==ut?(i.bindFramebuffer(N,ut),f[N]=ut,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ut),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Wt(N,ut){let J=p,st=!1;if(N){J=d.get(ut),J===void 0&&(J=[],d.set(ut,J));const _t=N.textures;if(J.length!==_t.length||J[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ft=_t.length;mt<Ft;mt++)J[mt]=i.COLOR_ATTACHMENT0+mt;J.length=_t.length,st=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,st=!0);st&&i.drawBuffers(J)}function fe(N){return _!==N?(i.useProgram(N),_=N,!0):!1}const qt={[Ai]:i.FUNC_ADD,[Uh]:i.FUNC_SUBTRACT,[kh]:i.FUNC_REVERSE_SUBTRACT};qt[Nh]=i.MIN,qt[zh]=i.MAX;const Xt={[Bh]:i.ZERO,[Fh]:i.ONE,[Oh]:i.SRC_COLOR,[Do]:i.SRC_ALPHA,[qh]:i.SRC_ALPHA_SATURATE,[Wh]:i.DST_COLOR,[Gh]:i.DST_ALPHA,[Hh]:i.ONE_MINUS_SRC_COLOR,[Io]:i.ONE_MINUS_SRC_ALPHA,[Xh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[Yh]:i.CONSTANT_COLOR,[jh]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function z(N,ut,J,st,_t,mt,Ft,ve,ze,ae){if(N===fi){x===!0&&(wt(i.BLEND),x=!1);return}if(x===!1&&(ft(i.BLEND),x=!0),N!==Ih){if(N!==g||ae!==S){if((m!==Ai||w!==Ai)&&(i.blendEquation(i.FUNC_ADD),m=Ai,w=Ai),ae)switch(N){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,R=null,B=null,L=null,D.set(0,0,0),k=0,g=N,S=ae}return}_t=_t||ut,mt=mt||J,Ft=Ft||st,(ut!==m||_t!==w)&&(i.blendEquationSeparate(qt[ut],qt[_t]),m=ut,w=_t),(J!==E||st!==R||mt!==B||Ft!==L)&&(i.blendFuncSeparate(Xt[J],Xt[st],Xt[mt],Xt[Ft]),E=J,R=st,B=mt,L=Ft),(ve.equals(D)===!1||ze!==k)&&(i.blendColor(ve.r,ve.g,ve.b,ze),D.copy(ve),k=ze),g=N,S=!1}function qe(N,ut){N.side===_e?wt(i.CULL_FACE):ft(i.CULL_FACE);let J=N.side===Je;ut&&(J=!J),Yt(J),N.blending===rs&&N.transparent===!1?z(fi):z(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),a.setMask(N.colorWrite);const st=N.stencilWrite;r.setTest(st),st&&(r.setMask(N.stencilWriteMask),r.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),r.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function jt(N){N!==Lh?(ft(i.CULL_FACE),N!==P&&(N===al?i.cullFace(i.BACK):N===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),P=N}function Ct(N){N!==q&&(G&&i.lineWidth(N),q=N)}function pe(N,ut,J){N?(ft(i.POLYGON_OFFSET_FILL),(C!==ut||I!==J)&&(i.polygonOffset(ut,J),C=ut,I=J)):wt(i.POLYGON_OFFSET_FILL)}function At(N){N?ft(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function A(N){N===void 0&&(N=i.TEXTURE0+V-1),U!==N&&(i.activeTexture(N),U=N)}function v(N,ut,J){J===void 0&&(U===null?J=i.TEXTURE0+V-1:J=U);let st=X[J];st===void 0&&(st={type:void 0,texture:void 0},X[J]=st),(st.type!==N||st.texture!==ut)&&(U!==J&&(i.activeTexture(J),U=J),i.bindTexture(N,ut||ht[N]),st.type=N,st.texture=ut)}function W(){const N=X[U];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(N){Lt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Lt.copy(N))}function Mt(N){K.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function Zt(N,ut){let J=c.get(ut);J===void 0&&(J=new WeakMap,c.set(ut,J));let st=J.get(N);st===void 0&&(st=i.getUniformBlockIndex(ut,N.name),J.set(N,st))}function Gt(N,ut){const st=c.get(ut).get(N);l.get(ut)!==st&&(i.uniformBlockBinding(ut,st,N.__bindingPointIndex),l.set(ut,st))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},U=null,X={},f={},d=new WeakMap,p=[],_=null,x=!1,g=null,m=null,E=null,R=null,w=null,B=null,L=null,D=new Nt(0,0,0),k=0,S=!1,y=null,P=null,q=null,C=null,I=null,Lt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:ft,disable:wt,bindFramebuffer:Rt,drawBuffers:Wt,useProgram:fe,setBlending:z,setMaterial:qe,setFlipSided:Yt,setCullFace:jt,setLineWidth:Ct,setPolygonOffset:pe,setScissorTest:At,activeTexture:A,bindTexture:v,unbindTexture:W,compressedTexImage2D:it,compressedTexImage3D:at,texImage2D:vt,texImage3D:Pt,updateUBOMapping:Zt,uniformBlockBinding:Gt,texStorage2D:Kt,texStorage3D:rt,texSubImage2D:nt,texSubImage3D:Et,compressedTexSubImage2D:pt,compressedTexSubImage3D:xt,scissor:Dt,viewport:Mt,reset:de}}function tc(i,t,e,n){const s=vm(n);switch(e){case Oc:return i*t;case Gc:return i*t;case Vc:return i*t*2;case Rr:return i*t/s.components*s.byteLength;case Cr:return i*t/s.components*s.byteLength;case Wc:return i*t*2/s.components*s.byteLength;case Pr:return i*t*2/s.components*s.byteLength;case Hc:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case Lr:return i*t*4/s.components*s.byteLength;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:case jo:return Math.max(i,16)*Math.max(t,8)/4;case Xo:case Yo:return Math.max(i,8)*Math.max(t,8)/2;case Zo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case er:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ir:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ar:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case or:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ua:case dr:case ur:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xc:case pr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mr:case gr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vm(i){switch(i){case Qn:case zc:return{byteLength:1,components:1};case Ys:case Bc:case Zs:return{byteLength:2,components:1};case Tr:case Ar:return{byteLength:2,components:4};case Ii:case Er:case Nn:return{byteLength:4,components:1};case Fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Mm(i,t,e,n,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,v){return p?new OffscreenCanvas(A,v):za("canvas")}function x(A,v,W){let it=1;const at=At(A);if((at.width>W||at.height>W)&&(it=W/Math.max(at.width,at.height)),it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const nt=Math.floor(it*at.width),Et=Math.floor(it*at.height);f===void 0&&(f=_(nt,Et));const pt=v?_(nt,Et):f;return pt.width=nt,pt.height=Et,pt.getContext("2d").drawImage(A,0,0,nt,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+Et+")."),pt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(A,v,W,it,at=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let nt=v;if(v===i.RED&&(W===i.FLOAT&&(nt=i.R32F),W===i.HALF_FLOAT&&(nt=i.R16F),W===i.UNSIGNED_BYTE&&(nt=i.R8)),v===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.R8UI),W===i.UNSIGNED_SHORT&&(nt=i.R16UI),W===i.UNSIGNED_INT&&(nt=i.R32UI),W===i.BYTE&&(nt=i.R8I),W===i.SHORT&&(nt=i.R16I),W===i.INT&&(nt=i.R32I)),v===i.RG&&(W===i.FLOAT&&(nt=i.RG32F),W===i.HALF_FLOAT&&(nt=i.RG16F),W===i.UNSIGNED_BYTE&&(nt=i.RG8)),v===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RG8UI),W===i.UNSIGNED_SHORT&&(nt=i.RG16UI),W===i.UNSIGNED_INT&&(nt=i.RG32UI),W===i.BYTE&&(nt=i.RG8I),W===i.SHORT&&(nt=i.RG16I),W===i.INT&&(nt=i.RG32I)),v===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),W===i.UNSIGNED_INT&&(nt=i.RGB32UI),W===i.BYTE&&(nt=i.RGB8I),W===i.SHORT&&(nt=i.RGB16I),W===i.INT&&(nt=i.RGB32I)),v===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),W===i.UNSIGNED_INT&&(nt=i.RGBA32UI),W===i.BYTE&&(nt=i.RGBA8I),W===i.SHORT&&(nt=i.RGBA16I),W===i.INT&&(nt=i.RGBA32I)),v===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),v===i.RGBA){const Et=at?Ha:Jt.getTransfer(it);W===i.FLOAT&&(nt=i.RGBA32F),W===i.HALF_FLOAT&&(nt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(nt=Et===le?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function w(A,v){let W;return A?v===null||v===Ii||v===ps?W=i.DEPTH24_STENCIL8:v===Nn?W=i.DEPTH32F_STENCIL8:v===Ys&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ii||v===ps?W=i.DEPTH_COMPONENT24:v===Nn?W=i.DEPTH_COMPONENT32F:v===Ys&&(W=i.DEPTH_COMPONENT16),W}function B(A,v){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Te&&A.minFilter!==kn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function L(A){const v=A.target;v.removeEventListener("dispose",L),k(v),v.isVideoTexture&&h.delete(v)}function D(A){const v=A.target;v.removeEventListener("dispose",D),y(v)}function k(A){const v=n.get(A);if(v.__webglInit===void 0)return;const W=A.source,it=d.get(W);if(it){const at=it[v.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(A),Object.keys(it).length===0&&d.delete(W)}n.remove(A)}function S(A){const v=n.get(A);i.deleteTexture(v.__webglTexture);const W=A.source,it=d.get(W);delete it[v.__cacheKey],o.memory.textures--}function y(A){const v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(v.__webglFramebuffer[it]))for(let at=0;at<v.__webglFramebuffer[it].length;at++)i.deleteFramebuffer(v.__webglFramebuffer[it][at]);else i.deleteFramebuffer(v.__webglFramebuffer[it]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[it])}else{if(Array.isArray(v.__webglFramebuffer))for(let it=0;it<v.__webglFramebuffer.length;it++)i.deleteFramebuffer(v.__webglFramebuffer[it]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let it=0;it<v.__webglColorRenderbuffer.length;it++)v.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[it]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const W=A.textures;for(let it=0,at=W.length;it<at;it++){const nt=n.get(W[it]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(W[it])}n.remove(A)}let P=0;function q(){P=0}function C(){const A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function I(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function V(A,v){const W=n.get(A);if(A.isVideoTexture&&Ct(A),A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){const it=A.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,A,v);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+v)}function G(A,v){const W=n.get(A);if(A.version>0&&W.__version!==A.version){K(W,A,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+v)}function Z(A,v){const W=n.get(A);if(A.version>0&&W.__version!==A.version){K(W,A,v);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+v)}function T(A,v){const W=n.get(A);if(A.version>0&&W.__version!==A.version){et(W,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+v)}const U={[Vo]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},X={[Te]:i.NEAREST,[of]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},Q={[hf]:i.NEVER,[gf]:i.ALWAYS,[ff]:i.LESS,[Yc]:i.LEQUAL,[df]:i.EQUAL,[mf]:i.GEQUAL,[uf]:i.GREATER,[pf]:i.NOTEQUAL};function ot(A,v){if(v.type===Nn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===kn||v.magFilter===Ya||v.magFilter===na||v.magFilter===Pi||v.minFilter===kn||v.minFilter===Ya||v.minFilter===na||v.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,U[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,U[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,U[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,X[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,X[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Q[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Te||v.minFilter!==na&&v.minFilter!==Pi||v.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Lt(A,v){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",L));const it=v.source;let at=d.get(it);at===void 0&&(at={},d.set(it,at));const nt=I(v);if(nt!==A.__cacheKey){at[nt]===void 0&&(at[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),at[nt].usedTimes++;const Et=at[A.__cacheKey];Et!==void 0&&(at[A.__cacheKey].usedTimes--,Et.usedTimes===0&&S(v)),A.__cacheKey=nt,A.__webglTexture=at[nt].texture}return W}function K(A,v,W){let it=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(it=i.TEXTURE_3D);const at=Lt(A,v),nt=v.source;e.bindTexture(it,A.__webglTexture,i.TEXTURE0+W);const Et=n.get(nt);if(nt.version!==Et.__version||at===!0){e.activeTexture(i.TEXTURE0+W);const pt=Jt.getPrimaries(Jt.workingColorSpace),xt=v.colorSpace===hi?null:Jt.getPrimaries(v.colorSpace),Kt=v.colorSpace===hi||pt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let rt=x(v.image,!1,s.maxTextureSize);rt=pe(v,rt);const vt=a.convert(v.format,v.colorSpace),Pt=a.convert(v.type);let Dt=R(v.internalFormat,vt,Pt,v.colorSpace,v.isVideoTexture);ot(it,v);let Mt;const Zt=v.mipmaps,Gt=v.isVideoTexture!==!0,de=Et.__version===void 0||at===!0,N=nt.dataReady,ut=B(v,rt);if(v.isDepthTexture)Dt=w(v.format===ms,v.type),de&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Dt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,rt.width,rt.height,0,vt,Pt,null));else if(v.isDataTexture)if(Zt.length>0){Gt&&de&&e.texStorage2D(i.TEXTURE_2D,ut,Dt,Zt[0].width,Zt[0].height);for(let J=0,st=Zt.length;J<st;J++)Mt=Zt[J],Gt?N&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Mt.width,Mt.height,vt,Pt,Mt.data):e.texImage2D(i.TEXTURE_2D,J,Dt,Mt.width,Mt.height,0,vt,Pt,Mt.data);v.generateMipmaps=!1}else Gt?(de&&e.texStorage2D(i.TEXTURE_2D,ut,Dt,rt.width,rt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,vt,Pt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,rt.width,rt.height,0,vt,Pt,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Gt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Dt,Zt[0].width,Zt[0].height,rt.depth);for(let J=0,st=Zt.length;J<st;J++)if(Mt=Zt[J],v.format!==An)if(vt!==null)if(Gt){if(N)if(v.layerUpdates.size>0){const _t=tc(Mt.width,Mt.height,v.format,v.type);for(const mt of v.layerUpdates){const Ft=Mt.data.subarray(mt*_t/Mt.data.BYTES_PER_ELEMENT,(mt+1)*_t/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,mt,Mt.width,Mt.height,1,vt,Ft)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Mt.width,Mt.height,rt.depth,vt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Dt,Mt.width,Mt.height,rt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Mt.width,Mt.height,rt.depth,vt,Pt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Dt,Mt.width,Mt.height,rt.depth,0,vt,Pt,Mt.data)}else{Gt&&de&&e.texStorage2D(i.TEXTURE_2D,ut,Dt,Zt[0].width,Zt[0].height);for(let J=0,st=Zt.length;J<st;J++)Mt=Zt[J],v.format!==An?vt!==null?Gt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Mt.width,Mt.height,vt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Dt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?N&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Mt.width,Mt.height,vt,Pt,Mt.data):e.texImage2D(i.TEXTURE_2D,J,Dt,Mt.width,Mt.height,0,vt,Pt,Mt.data)}else if(v.isDataArrayTexture)if(Gt){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Dt,rt.width,rt.height,rt.depth),N)if(v.layerUpdates.size>0){const J=tc(rt.width,rt.height,v.format,v.type);for(const st of v.layerUpdates){const _t=rt.data.subarray(st*J/rt.data.BYTES_PER_ELEMENT,(st+1)*J/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,rt.width,rt.height,1,vt,Pt,_t)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,vt,Pt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,rt.width,rt.height,rt.depth,0,vt,Pt,rt.data);else if(v.isData3DTexture)Gt?(de&&e.texStorage3D(i.TEXTURE_3D,ut,Dt,rt.width,rt.height,rt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,vt,Pt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,rt.width,rt.height,rt.depth,0,vt,Pt,rt.data);else if(v.isFramebufferTexture){if(de)if(Gt)e.texStorage2D(i.TEXTURE_2D,ut,Dt,rt.width,rt.height);else{let J=rt.width,st=rt.height;for(let _t=0;_t<ut;_t++)e.texImage2D(i.TEXTURE_2D,_t,Dt,J,st,0,vt,Pt,null),J>>=1,st>>=1}}else if(Zt.length>0){if(Gt&&de){const J=At(Zt[0]);e.texStorage2D(i.TEXTURE_2D,ut,Dt,J.width,J.height)}for(let J=0,st=Zt.length;J<st;J++)Mt=Zt[J],Gt?N&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,vt,Pt,Mt):e.texImage2D(i.TEXTURE_2D,J,Dt,vt,Pt,Mt);v.generateMipmaps=!1}else if(Gt){if(de){const J=At(rt);e.texStorage2D(i.TEXTURE_2D,ut,Dt,J.width,J.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Pt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,vt,Pt,rt);g(v)&&m(it),Et.__version=nt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function et(A,v,W){if(v.image.length!==6)return;const it=Lt(A,v),at=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);const nt=n.get(at);if(at.version!==nt.__version||it===!0){e.activeTexture(i.TEXTURE0+W);const Et=Jt.getPrimaries(Jt.workingColorSpace),pt=v.colorSpace===hi?null:Jt.getPrimaries(v.colorSpace),xt=v.colorSpace===hi||Et===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Kt=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,vt=[];for(let st=0;st<6;st++)!Kt&&!rt?vt[st]=x(v.image[st],!0,s.maxCubemapSize):vt[st]=rt?v.image[st].image:v.image[st],vt[st]=pe(v,vt[st]);const Pt=vt[0],Dt=a.convert(v.format,v.colorSpace),Mt=a.convert(v.type),Zt=R(v.internalFormat,Dt,Mt,v.colorSpace),Gt=v.isVideoTexture!==!0,de=nt.__version===void 0||it===!0,N=at.dataReady;let ut=B(v,Pt);ot(i.TEXTURE_CUBE_MAP,v);let J;if(Kt){Gt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Zt,Pt.width,Pt.height);for(let st=0;st<6;st++){J=vt[st].mipmaps;for(let _t=0;_t<J.length;_t++){const mt=J[_t];v.format!==An?Dt!==null?Gt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t,0,0,mt.width,mt.height,Dt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t,Zt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t,0,0,mt.width,mt.height,Dt,Mt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t,Zt,mt.width,mt.height,0,Dt,Mt,mt.data)}}}else{if(J=v.mipmaps,Gt&&de){J.length>0&&ut++;const st=At(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Zt,st.width,st.height)}for(let st=0;st<6;st++)if(rt){Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,vt[st].width,vt[st].height,Dt,Mt,vt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,vt[st].width,vt[st].height,0,Dt,Mt,vt[st].data);for(let _t=0;_t<J.length;_t++){const Ft=J[_t].image[st].image;Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t+1,0,0,Ft.width,Ft.height,Dt,Mt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t+1,Zt,Ft.width,Ft.height,0,Dt,Mt,Ft.data)}}else{Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Dt,Mt,vt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,Dt,Mt,vt[st]);for(let _t=0;_t<J.length;_t++){const mt=J[_t];Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t+1,0,0,Dt,Mt,mt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t+1,Zt,Dt,Mt,mt.image[st])}}}g(v)&&m(i.TEXTURE_CUBE_MAP),nt.__version=at.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ht(A,v,W,it,at,nt){const Et=a.convert(W.format,W.colorSpace),pt=a.convert(W.type),xt=R(W.internalFormat,Et,pt,W.colorSpace),Kt=n.get(v),rt=n.get(W);if(rt.__renderTarget=v,!Kt.__hasExternalTextures){const vt=Math.max(1,v.width>>nt),Pt=Math.max(1,v.height>>nt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,xt,vt,Pt,v.depth,0,Et,pt,null):e.texImage2D(at,nt,xt,vt,Pt,0,Et,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),jt(v)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,at,rt.__webglTexture,0,Yt(v)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,at,rt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(A,v,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){const it=v.depthTexture,at=it&&it.isDepthTexture?it.type:null,nt=w(v.stencilBuffer,at),Et=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=Yt(v);jt(v)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,nt,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,nt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,nt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,A)}else{const it=v.textures;for(let at=0;at<it.length;at++){const nt=it[at],Et=a.convert(nt.format,nt.colorSpace),pt=a.convert(nt.type),xt=R(nt.internalFormat,Et,pt,nt.colorSpace),Kt=Yt(v);W&&jt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,xt,v.width,v.height):jt(v)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,xt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,xt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(v.depthTexture);it.__renderTarget=v,(!it.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V(v.depthTexture,0);const at=it.__webglTexture,nt=Yt(v);if(v.depthTexture.format===ls)jt(v)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(v.depthTexture.format===ms)jt(v)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Rt(A){const v=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const it=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),it){const at=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,it.removeEventListener("dispose",at)};it.addEventListener("dispose",at),v.__depthDisposeCallback=at}v.__boundDepthTexture=it}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");wt(v.__webglFramebuffer,A)}else if(W){v.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[it]),v.__webglDepthbuffer[it]===void 0)v.__webglDepthbuffer[it]=i.createRenderbuffer(),ft(v.__webglDepthbuffer[it],A,!1);else{const at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ft(v.__webglDepthbuffer,A,!1);else{const it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(A,v,W){const it=n.get(A);v!==void 0&&ht(it.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Rt(A)}function fe(A){const v=A.texture,W=n.get(A),it=n.get(v);A.addEventListener("dispose",D);const at=A.textures,nt=A.isWebGLCubeRenderTarget===!0,Et=at.length>1;if(Et||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=v.version,o.memory.textures++),nt){W.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(v.mipmaps&&v.mipmaps.length>0){W.__webglFramebuffer[pt]=[];for(let xt=0;xt<v.mipmaps.length;xt++)W.__webglFramebuffer[pt][xt]=i.createFramebuffer()}else W.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){W.__webglFramebuffer=[];for(let pt=0;pt<v.mipmaps.length;pt++)W.__webglFramebuffer[pt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Et)for(let pt=0,xt=at.length;pt<xt;pt++){const Kt=n.get(at[pt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&jt(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pt=0;pt<at.length;pt++){const xt=at[pt];W.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[pt]);const Kt=a.convert(xt.format,xt.colorSpace),rt=a.convert(xt.type),vt=R(xt.internalFormat,Kt,rt,xt.colorSpace,A.isXRRenderTarget===!0),Pt=Yt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,vt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,W.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ot(i.TEXTURE_CUBE_MAP,v);for(let pt=0;pt<6;pt++)if(v.mipmaps&&v.mipmaps.length>0)for(let xt=0;xt<v.mipmaps.length;xt++)ht(W.__webglFramebuffer[pt][xt],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else ht(W.__webglFramebuffer[pt],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(v)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let pt=0,xt=at.length;pt<xt;pt++){const Kt=at[pt],rt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),ot(i.TEXTURE_2D,Kt),ht(W.__webglFramebuffer,A,Kt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),g(Kt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,it.__webglTexture),ot(pt,v),v.mipmaps&&v.mipmaps.length>0)for(let xt=0;xt<v.mipmaps.length;xt++)ht(W.__webglFramebuffer[xt],A,v,i.COLOR_ATTACHMENT0,pt,xt);else ht(W.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,pt,0);g(v)&&m(pt),e.unbindTexture()}A.depthBuffer&&Rt(A)}function qt(A){const v=A.textures;for(let W=0,it=v.length;W<it;W++){const at=v[W];if(g(at)){const nt=E(A),Et=n.get(at).__webglTexture;e.bindTexture(nt,Et),m(nt),e.unbindTexture()}}}const Xt=[],z=[];function qe(A){if(A.samples>0){if(jt(A)===!1){const v=A.textures,W=A.width,it=A.height;let at=i.COLOR_BUFFER_BIT;const nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(A),pt=v.length>1;if(pt)for(let xt=0;xt<v.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let xt=0;xt<v.length;xt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);const Kt=n.get(v[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,W,it,0,0,W,it,at,i.NEAREST),l===!0&&(Xt.length=0,z.length=0,Xt.push(i.COLOR_ATTACHMENT0+xt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Xt.push(nt),z.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let xt=0;xt<v.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);const Kt=n.get(v[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Yt(A){return Math.min(s.maxSamples,A.samples)}function jt(A){const v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ct(A){const v=o.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function pe(A,v){const W=A.colorSpace,it=A.format,at=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==Ss&&W!==hi&&(Jt.getTransfer(W)===le?(it!==An||at!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),v}function At(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=q,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=Z,this.setTextureCube=T,this.rebindTextures=Wt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=jt}function ym(i,t){function e(n,s=hi){let a;const o=Jt.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Tr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ar)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zc)return i.BYTE;if(n===Bc)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===Er)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Zs)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===Hc)return i.RGB;if(n===An)return i.RGBA;if(n===Gc)return i.LUMINANCE;if(n===Vc)return i.LUMINANCE_ALPHA;if(n===ls)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===Rr)return i.RED;if(n===Cr)return i.RED_INTEGER;if(n===Wc)return i.RG;if(n===Pr)return i.RG_INTEGER;if(n===Lr)return i.RGBA_INTEGER;if(n===Pa||n===La||n===Da||n===Ia)if(o===le)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Pa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Pa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===Yo||n===jo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Xo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===$o||n===Ko)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Zo||n===$o)return o===le?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ko)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jo||n===Qo||n===tr||n===er||n===nr||n===ir||n===sr||n===ar||n===or||n===rr||n===lr||n===cr||n===hr||n===fr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Jo)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===er)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ir)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ar)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===or)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fr)return o===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===dr||n===ur)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Ua)return o===le?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ur)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===pr||n===mr||n===gr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ua)return a.COMPRESSED_RED_RGTC1_EXT;if(n===pr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class bm extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class It extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sm={type:"move"};class So{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Em=`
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

}`;class Tm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new He,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new gi({vertexShader:wm,fragmentShader:Em,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Am extends ws{constructor(t,e){super();const n=this;let s=null,a=1,o=null,r="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,_=null;const x=new Tm,g=e.getContextAttributes();let m=null,E=null;const R=[],w=[],B=new Bt;let L=null;const D=new Xe;D.viewport=new he;const k=new Xe;k.viewport=new he;const S=[D,k],y=new bm;let P=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=R[K];return et===void 0&&(et=new So,R[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=R[K];return et===void 0&&(et=new So,R[K]=et),et.getGripSpace()},this.getHand=function(K){let et=R[K];return et===void 0&&(et=new So,R[K]=et),et.getHandSpace()};function C(K){const et=w.indexOf(K.inputSource);if(et===-1)return;const ht=R[et];ht!==void 0&&(ht.update(K.inputSource,K.frame,c||o),ht.dispatchEvent({type:K.type,data:K.inputSource}))}function I(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",V);for(let K=0;K<R.length;K++){const et=w[K];et!==null&&(w[K]=null,R[K].disconnect(et))}P=null,q=null,x.reset(),t.setRenderTarget(m),p=null,d=null,f=null,s=null,E=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",I),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(B),s.renderState.layers===void 0){const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new mi(p.framebufferWidth,p.framebufferHeight,{format:An,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,ht=null,ft=null;g.depth&&(ft=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?ms:ls,ht=g.stencil?ps:Ii);const wt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:a};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new mi(d.textureWidth,d.textureHeight,{format:An,type:Qn,depthTexture:new oh(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(K){for(let et=0;et<K.removed.length;et++){const ht=K.removed[et],ft=w.indexOf(ht);ft>=0&&(w[ft]=null,R[ft].disconnect(ht))}for(let et=0;et<K.added.length;et++){const ht=K.added[et];let ft=w.indexOf(ht);if(ft===-1){for(let Rt=0;Rt<R.length;Rt++)if(Rt>=w.length){w.push(ht),ft=Rt;break}else if(w[Rt]===null){w[Rt]=ht,ft=Rt;break}if(ft===-1)break}const wt=R[ft];wt&&wt.connect(ht)}}const G=new M,Z=new M;function T(K,et,ht){G.setFromMatrixPosition(et.matrixWorld),Z.setFromMatrixPosition(ht.matrixWorld);const ft=G.distanceTo(Z),wt=et.projectionMatrix.elements,Rt=ht.projectionMatrix.elements,Wt=wt[14]/(wt[10]-1),fe=wt[14]/(wt[10]+1),qt=(wt[9]+1)/wt[5],Xt=(wt[9]-1)/wt[5],z=(wt[8]-1)/wt[0],qe=(Rt[8]+1)/Rt[0],Yt=Wt*z,jt=Wt*qe,Ct=ft/(-z+qe),pe=Ct*-z;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(pe),K.translateZ(Ct),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),wt[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const At=Wt+Ct,A=fe+Ct,v=Yt-pe,W=jt+(ft-pe),it=qt*fe/A*At,at=Xt*fe/A*At;K.projectionMatrix.makePerspective(v,W,it,at,At,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function U(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let et=K.near,ht=K.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(ht=x.depthFar)),y.near=k.near=D.near=et,y.far=k.far=D.far=ht,(P!==y.near||q!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,q=y.far),D.layers.mask=K.layers.mask|2,k.layers.mask=K.layers.mask|4,y.layers.mask=D.layers.mask|k.layers.mask;const ft=K.parent,wt=y.cameras;U(y,ft);for(let Rt=0;Rt<wt.length;Rt++)U(wt[Rt],ft);wt.length===2?T(y,D,k):y.projectionMatrix.copy(D.projectionMatrix),X(K,y,ft)};function X(K,et,ht){ht===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(ht.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=xr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Q=null;function ot(K,et){if(h=et.getViewerPose(c||o),_=et,h!==null){const ht=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let ft=!1;ht.length!==y.cameras.length&&(y.cameras.length=0,ft=!0);for(let Rt=0;Rt<ht.length;Rt++){const Wt=ht[Rt];let fe=null;if(p!==null)fe=p.getViewport(Wt);else{const Xt=f.getViewSubImage(d,Wt);fe=Xt.viewport,Rt===0&&(t.setRenderTargetTextures(E,Xt.colorTexture,d.ignoreDepthValues?void 0:Xt.depthStencilTexture),t.setRenderTarget(E))}let qt=S[Rt];qt===void 0&&(qt=new Xe,qt.layers.enable(Rt),qt.viewport=new he,S[Rt]=qt),qt.matrix.fromArray(Wt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Wt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(fe.x,fe.y,fe.width,fe.height),Rt===0&&(y.matrix.copy(qt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ft===!0&&y.cameras.push(qt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Rt=f.getDepthInformation(ht[0]);Rt&&Rt.isValid&&Rt.texture&&x.init(t,Rt,s.renderState)}}for(let ht=0;ht<R.length;ht++){const ft=w[ht],wt=R[ht];ft!==null&&wt!==void 0&&wt.update(ft,et,c||o)}Q&&Q(K,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),_=null}const Lt=new sh;Lt.setAnimationLoop(ot),this.setAnimationLoop=function(K){Q=K},this.dispose=function(){}}}const Si=new mn,Rm=new re;function Cm(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,eh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,E,R,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(g,m):m.isMeshToonMaterial?(a(g,m),f(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,w)):m.isMeshMatcapMaterial?(a(g,m),_(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),x(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&r(g,m)):m.isPointsMaterial?l(g,m,E,R):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const E=t.get(m),R=E.envMap,w=E.envMapRotation;R&&(g.envMap.value=R,Si.copy(w),Si.x*=-1,Si.y*=-1,Si.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),g.envMapRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(Si)),g.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function r(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=R*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,E){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const E=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pm(i,t,e,n){let s={},a={},o=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,R){const w=R.program;n.uniformBlockBinding(E,w)}function c(E,R){let w=s[E.id];w===void 0&&(_(E),w=h(E),s[E.id]=w,E.addEventListener("dispose",g));const B=R.program;n.updateUBOMapping(E,B);const L=t.render.frame;a[E.id]!==L&&(d(E),a[E.id]=L)}function h(E){const R=f();E.__bindingPointIndex=R;const w=i.createBuffer(),B=E.__size,L=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,B,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,w),w}function f(){for(let E=0;E<r;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const R=s[E.id],w=E.uniforms,B=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let L=0,D=w.length;L<D;L++){const k=Array.isArray(w[L])?w[L]:[w[L]];for(let S=0,y=k.length;S<y;S++){const P=k[S];if(p(P,L,S,B)===!0){const q=P.__offset,C=Array.isArray(P.value)?P.value:[P.value];let I=0;for(let V=0;V<C.length;V++){const G=C[V],Z=x(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,q+I,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,R,w,B){const L=E.value,D=R+"_"+w;if(B[D]===void 0)return typeof L=="number"||typeof L=="boolean"?B[D]=L:B[D]=L.clone(),!0;{const k=B[D];if(typeof L=="number"||typeof L=="boolean"){if(k!==L)return B[D]=L,!0}else if(k.equals(L)===!1)return k.copy(L),!0}return!1}function _(E){const R=E.uniforms;let w=0;const B=16;for(let D=0,k=R.length;D<k;D++){const S=Array.isArray(R[D])?R[D]:[R[D]];for(let y=0,P=S.length;y<P;y++){const q=S[y],C=Array.isArray(q.value)?q.value:[q.value];for(let I=0,V=C.length;I<V;I++){const G=C[I],Z=x(G),T=w%B,U=T%Z.boundary,X=T+U;w+=U,X!==0&&B-X<Z.storage&&(w+=B-X),q.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=w,w+=Z.storage}}}const L=w%B;return L>0&&(w+=B-L),E.__size=w,E.__cache={},this}function x(E){const R={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(R.boundary=4,R.storage=4):E.isVector2?(R.boundary=8,R.storage=8):E.isVector3||E.isColor?(R.boundary=16,R.storage=12):E.isVector4?(R.boundary=16,R.storage=16):E.isMatrix3?(R.boundary=48,R.storage=48):E.isMatrix4?(R.boundary=64,R.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),R}function g(E){const R=E.target;R.removeEventListener("dispose",g);const w=o.indexOf(R.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete a[R.id]}function m(){for(const E in s)i.deleteBuffer(s[E]);o=[],s={},a={}}return{bind:l,update:c,dispose:m}}class Lm{constructor(t={}){const{canvas:e=vf(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const E=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=di,this.toneMappingExposure=1;const w=this;let B=!1,L=0,D=0,k=null,S=-1,y=null;const P=new he,q=new he;let C=null;const I=new Nt(0);let V=0,G=e.width,Z=e.height,T=1,U=null,X=null;const Q=new he(0,0,G,Z),ot=new he(0,0,G,Z);let Lt=!1;const K=new Ir;let et=!1,ht=!1;const ft=new re,wt=new re,Rt=new M,Wt=new he,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function Xt(){return k===null?T:1}let z=n;function qe(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sr}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",mt,!1),z===null){const F="webgl2";if(z=qe(F,b),z===null)throw qe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Yt,jt,Ct,pe,At,A,v,W,it,at,nt,Et,pt,xt,Kt,rt,vt,Pt,Dt,Mt,Zt,Gt,de,N;function ut(){Yt=new N0(z),Yt.init(),Gt=new ym(z,Yt),jt=new P0(z,Yt,t,Gt),Ct=new xm(z,Yt),jt.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),pe=new F0(z),At=new im,A=new Mm(z,Yt,Ct,At,jt,Gt,pe),v=new D0(w),W=new k0(w),it=new qf(z),de=new R0(z,it),at=new z0(z,it,pe,de),nt=new H0(z,at,it,pe),Dt=new O0(z,jt,A),rt=new L0(At),Et=new nm(w,v,W,Yt,jt,de,rt),pt=new Cm(w,At),xt=new am,Kt=new fm(Yt),Pt=new A0(w,v,W,Ct,nt,p,l),vt=new gm(w,nt,jt),N=new Pm(z,pe,jt,Ct),Mt=new C0(z,Yt,pe),Zt=new B0(z,Yt,pe),pe.programs=Et.programs,w.capabilities=jt,w.extensions=Yt,w.properties=At,w.renderLists=xt,w.shadowMap=vt,w.state=Ct,w.info=pe}ut();const J=new Am(w,z);this.xr=J,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const b=Yt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Yt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(b){b!==void 0&&(T=b,this.setSize(G,Z,!1))},this.getSize=function(b){return b.set(G,Z)},this.setSize=function(b,F,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,Z=F,e.width=Math.floor(b*T),e.height=Math.floor(F*T),Y===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(G*T,Z*T).floor()},this.setDrawingBufferSize=function(b,F,Y){G=b,Z=F,T=Y,e.width=Math.floor(b*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(Q)},this.setViewport=function(b,F,Y,j){b.isVector4?Q.set(b.x,b.y,b.z,b.w):Q.set(b,F,Y,j),Ct.viewport(P.copy(Q).multiplyScalar(T).round())},this.getScissor=function(b){return b.copy(ot)},this.setScissor=function(b,F,Y,j){b.isVector4?ot.set(b.x,b.y,b.z,b.w):ot.set(b,F,Y,j),Ct.scissor(q.copy(ot).multiplyScalar(T).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(b){Ct.setScissorTest(Lt=b)},this.setOpaqueSort=function(b){U=b},this.setTransparentSort=function(b){X=b},this.getClearColor=function(b){return b.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(b=!0,F=!0,Y=!0){let j=0;if(b){let O=!1;if(k!==null){const lt=k.texture.format;O=lt===Lr||lt===Pr||lt===Cr}if(O){const lt=k.texture.type,gt=lt===Qn||lt===Ii||lt===Ys||lt===ps||lt===Tr||lt===Ar,yt=Pt.getClearColor(),bt=Pt.getClearAlpha(),Ut=yt.r,Ot=yt.g,St=yt.b;gt?(_[0]=Ut,_[1]=Ot,_[2]=St,_[3]=bt,z.clearBufferuiv(z.COLOR,0,_)):(x[0]=Ut,x[1]=Ot,x[2]=St,x[3]=bt,z.clearBufferiv(z.COLOR,0,x))}else j|=z.COLOR_BUFFER_BIT}F&&(j|=z.DEPTH_BUFFER_BIT),Y&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),xt.dispose(),Kt.dispose(),At.dispose(),v.dispose(),W.dispose(),nt.dispose(),de.dispose(),N.dispose(),Et.dispose(),J.dispose(),J.removeEventListener("sessionstart",Kr),J.removeEventListener("sessionend",Jr),_i.stop()};function st(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const b=pe.autoReset,F=vt.enabled,Y=vt.autoUpdate,j=vt.needsUpdate,O=vt.type;ut(),pe.autoReset=b,vt.enabled=F,vt.autoUpdate=Y,vt.needsUpdate=j,vt.type=O}function mt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ft(b){const F=b.target;F.removeEventListener("dispose",Ft),ve(F)}function ve(b){ze(b),At.remove(b)}function ze(b){const F=At.get(b).programs;F!==void 0&&(F.forEach(function(Y){Et.releaseProgram(Y)}),b.isShaderMaterial&&Et.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,Y,j,O,lt){F===null&&(F=fe);const gt=O.isMesh&&O.matrixWorld.determinant()<0,yt=Rh(b,F,Y,j,O);Ct.setMaterial(j,gt);let bt=Y.index,Ut=1;if(j.wireframe===!0){if(bt=at.getWireframeAttribute(Y),bt===void 0)return;Ut=2}const Ot=Y.drawRange,St=Y.attributes.position;let te=Ot.start*Ut,ue=(Ot.start+Ot.count)*Ut;lt!==null&&(te=Math.max(te,lt.start*Ut),ue=Math.min(ue,(lt.start+lt.count)*Ut)),bt!==null?(te=Math.max(te,0),ue=Math.min(ue,bt.count)):St!=null&&(te=Math.max(te,0),ue=Math.min(ue,St.count));const me=ue-te;if(me<0||me===1/0)return;de.setup(O,j,yt,Y,bt);let Ye,ne=Mt;if(bt!==null&&(Ye=it.get(bt),ne=Zt,ne.setIndex(Ye)),O.isMesh)j.wireframe===!0?(Ct.setLineWidth(j.wireframeLinewidth*Xt()),ne.setMode(z.LINES)):ne.setMode(z.TRIANGLES);else if(O.isLine){let Tt=j.linewidth;Tt===void 0&&(Tt=1),Ct.setLineWidth(Tt*Xt()),O.isLineSegments?ne.setMode(z.LINES):O.isLineLoop?ne.setMode(z.LINE_LOOP):ne.setMode(z.LINE_STRIP)}else O.isPoints?ne.setMode(z.POINTS):O.isSprite&&ne.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ne.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))ne.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Tt=O._multiDrawStarts,On=O._multiDrawCounts,ie=O._multiDrawCount,vn=bt?it.get(bt).bytesPerElement:1,Ni=At.get(j).currentProgram.getUniforms();for(let tn=0;tn<ie;tn++)Ni.setValue(z,"_gl_DrawID",tn),ne.render(Tt[tn]/vn,On[tn])}else if(O.isInstancedMesh)ne.renderInstances(te,me,O.count);else if(Y.isInstancedBufferGeometry){const Tt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,On=Math.min(Y.instanceCount,Tt);ne.renderInstances(te,me,On)}else ne.render(te,me)};function ae(b,F,Y){b.transparent===!0&&b.side===_e&&b.forceSinglePass===!1?(b.side=Je,b.needsUpdate=!0,ea(b,F,Y),b.side=pi,b.needsUpdate=!0,ea(b,F,Y),b.side=_e):ea(b,F,Y)}this.compile=function(b,F,Y=null){Y===null&&(Y=b),m=Kt.get(Y),m.init(F),R.push(m),Y.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),b!==Y&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const j=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const lt=O.material;if(lt)if(Array.isArray(lt))for(let gt=0;gt<lt.length;gt++){const yt=lt[gt];ae(yt,Y,O),j.add(yt)}else ae(lt,Y,O),j.add(lt)}),R.pop(),m=null,j},this.compileAsync=function(b,F,Y=null){const j=this.compile(b,F,Y);return new Promise(O=>{function lt(){if(j.forEach(function(gt){At.get(gt).currentProgram.isReady()&&j.delete(gt)}),j.size===0){O(b);return}setTimeout(lt,10)}Yt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let xn=null;function Fn(b){xn&&xn(b)}function Kr(){_i.stop()}function Jr(){_i.start()}const _i=new sh;_i.setAnimationLoop(Fn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(b){xn=b,J.setAnimationLoop(b),b===null?_i.stop():_i.start()},J.addEventListener("sessionstart",Kr),J.addEventListener("sessionend",Jr),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(F),F=J.getCamera()),b.isScene===!0&&b.onBeforeRender(w,b,F,k),m=Kt.get(b,R.length),m.init(F),R.push(m),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K.setFromProjectionMatrix(wt),ht=this.localClippingEnabled,et=rt.init(this.clippingPlanes,ht),g=xt.get(b,E.length),g.init(),E.push(g),J.enabled===!0&&J.isPresenting===!0){const lt=w.xr.getDepthSensingMesh();lt!==null&&qa(lt,F,-1/0,w.sortObjects)}qa(b,F,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(U,X),qt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,qt&&Pt.addToRenderList(g,b),this.info.render.frame++,et===!0&&rt.beginShadows();const Y=m.state.shadowsArray;vt.render(Y,b,F),et===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,O=g.transmissive;if(m.setupLights(),F.isArrayCamera){const lt=F.cameras;if(O.length>0)for(let gt=0,yt=lt.length;gt<yt;gt++){const bt=lt[gt];tl(j,O,b,bt)}qt&&Pt.render(b);for(let gt=0,yt=lt.length;gt<yt;gt++){const bt=lt[gt];Qr(g,b,bt,bt.viewport)}}else O.length>0&&tl(j,O,b,F),qt&&Pt.render(b),Qr(g,b,F);k!==null&&(A.updateMultisampleRenderTarget(k),A.updateRenderTargetMipmap(k)),b.isScene===!0&&b.onAfterRender(w,b,F),de.resetDefaultState(),S=-1,y=null,R.pop(),R.length>0?(m=R[R.length-1],et===!0&&rt.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function qa(b,F,Y,j){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||K.intersectsSprite(b)){j&&Wt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(wt);const gt=nt.update(b),yt=b.material;yt.visible&&g.push(b,gt,yt,Y,Wt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||K.intersectsObject(b))){const gt=nt.update(b),yt=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Wt.copy(b.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Wt.copy(gt.boundingSphere.center)),Wt.applyMatrix4(b.matrixWorld).applyMatrix4(wt)),Array.isArray(yt)){const bt=gt.groups;for(let Ut=0,Ot=bt.length;Ut<Ot;Ut++){const St=bt[Ut],te=yt[St.materialIndex];te&&te.visible&&g.push(b,gt,te,Y,Wt.z,St)}}else yt.visible&&g.push(b,gt,yt,Y,Wt.z,null)}}const lt=b.children;for(let gt=0,yt=lt.length;gt<yt;gt++)qa(lt[gt],F,Y,j)}function Qr(b,F,Y,j){const O=b.opaque,lt=b.transmissive,gt=b.transparent;m.setupLightsView(Y),et===!0&&rt.setGlobalState(w.clippingPlanes,Y),j&&Ct.viewport(P.copy(j)),O.length>0&&ta(O,F,Y),lt.length>0&&ta(lt,F,Y),gt.length>0&&ta(gt,F,Y),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function tl(b,F,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new mi(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Zs:Qn,minFilter:Pi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const lt=m.state.transmissionRenderTarget[j.id],gt=j.viewport||P;lt.setSize(gt.z,gt.w);const yt=w.getRenderTarget();w.setRenderTarget(lt),w.getClearColor(I),V=w.getClearAlpha(),V<1&&w.setClearColor(16777215,.5),w.clear(),qt&&Pt.render(Y);const bt=w.toneMapping;w.toneMapping=di;const Ut=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),et===!0&&rt.setGlobalState(w.clippingPlanes,j),ta(b,Y,j),A.updateMultisampleRenderTarget(lt),A.updateRenderTargetMipmap(lt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let St=0,te=F.length;St<te;St++){const ue=F[St],me=ue.object,Ye=ue.geometry,ne=ue.material,Tt=ue.group;if(ne.side===_e&&me.layers.test(j.layers)){const On=ne.side;ne.side=Je,ne.needsUpdate=!0,el(me,Y,j,Ye,ne,Tt),ne.side=On,ne.needsUpdate=!0,Ot=!0}}Ot===!0&&(A.updateMultisampleRenderTarget(lt),A.updateRenderTargetMipmap(lt))}w.setRenderTarget(yt),w.setClearColor(I,V),Ut!==void 0&&(j.viewport=Ut),w.toneMapping=bt}function ta(b,F,Y){const j=F.isScene===!0?F.overrideMaterial:null;for(let O=0,lt=b.length;O<lt;O++){const gt=b[O],yt=gt.object,bt=gt.geometry,Ut=j===null?gt.material:j,Ot=gt.group;yt.layers.test(Y.layers)&&el(yt,F,Y,bt,Ut,Ot)}}function el(b,F,Y,j,O,lt){b.onBeforeRender(w,F,Y,j,O,lt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(w,F,Y,j,b,lt),O.transparent===!0&&O.side===_e&&O.forceSinglePass===!1?(O.side=Je,O.needsUpdate=!0,w.renderBufferDirect(Y,F,j,O,b,lt),O.side=pi,O.needsUpdate=!0,w.renderBufferDirect(Y,F,j,O,b,lt),O.side=_e):w.renderBufferDirect(Y,F,j,O,b,lt),b.onAfterRender(w,F,Y,j,O,lt)}function ea(b,F,Y){F.isScene!==!0&&(F=fe);const j=At.get(b),O=m.state.lights,lt=m.state.shadowsArray,gt=O.state.version,yt=Et.getParameters(b,O.state,lt,F,Y),bt=Et.getProgramCacheKey(yt);let Ut=j.programs;j.environment=b.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(b.isMeshStandardMaterial?W:v).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Ft),Ut=new Map,j.programs=Ut);let Ot=Ut.get(bt);if(Ot!==void 0){if(j.currentProgram===Ot&&j.lightsStateVersion===gt)return il(b,yt),Ot}else yt.uniforms=Et.getUniforms(b),b.onBeforeCompile(yt,w),Ot=Et.acquireProgram(yt,bt),Ut.set(bt,Ot),j.uniforms=yt.uniforms;const St=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(St.clippingPlanes=rt.uniform),il(b,yt),j.needsLights=Ph(b),j.lightsStateVersion=gt,j.needsLights&&(St.ambientLightColor.value=O.state.ambient,St.lightProbe.value=O.state.probe,St.directionalLights.value=O.state.directional,St.directionalLightShadows.value=O.state.directionalShadow,St.spotLights.value=O.state.spot,St.spotLightShadows.value=O.state.spotShadow,St.rectAreaLights.value=O.state.rectArea,St.ltc_1.value=O.state.rectAreaLTC1,St.ltc_2.value=O.state.rectAreaLTC2,St.pointLights.value=O.state.point,St.pointLightShadows.value=O.state.pointShadow,St.hemisphereLights.value=O.state.hemi,St.directionalShadowMap.value=O.state.directionalShadowMap,St.directionalShadowMatrix.value=O.state.directionalShadowMatrix,St.spotShadowMap.value=O.state.spotShadowMap,St.spotLightMatrix.value=O.state.spotLightMatrix,St.spotLightMap.value=O.state.spotLightMap,St.pointShadowMap.value=O.state.pointShadowMap,St.pointShadowMatrix.value=O.state.pointShadowMatrix),j.currentProgram=Ot,j.uniformsList=null,Ot}function nl(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=ka.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function il(b,F){const Y=At.get(b);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Rh(b,F,Y,j,O){F.isScene!==!0&&(F=fe),A.resetTextureUnits();const lt=F.fog,gt=j.isMeshStandardMaterial?F.environment:null,yt=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ss,bt=(j.isMeshStandardMaterial?W:v).get(j.envMap||gt),Ut=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ot=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),St=!!Y.morphAttributes.position,te=!!Y.morphAttributes.normal,ue=!!Y.morphAttributes.color;let me=di;j.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(me=w.toneMapping);const Ye=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ne=Ye!==void 0?Ye.length:0,Tt=At.get(j),On=m.state.lights;if(et===!0&&(ht===!0||b!==y)){const ln=b===y&&j.id===S;rt.setState(j,b,ln)}let ie=!1;j.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==On.state.version||Tt.outputColorSpace!==yt||O.isBatchedMesh&&Tt.batching===!1||!O.isBatchedMesh&&Tt.batching===!0||O.isBatchedMesh&&Tt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Tt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Tt.instancing===!1||!O.isInstancedMesh&&Tt.instancing===!0||O.isSkinnedMesh&&Tt.skinning===!1||!O.isSkinnedMesh&&Tt.skinning===!0||O.isInstancedMesh&&Tt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Tt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Tt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Tt.instancingMorph===!1&&O.morphTexture!==null||Tt.envMap!==bt||j.fog===!0&&Tt.fog!==lt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==rt.numPlanes||Tt.numIntersection!==rt.numIntersection)||Tt.vertexAlphas!==Ut||Tt.vertexTangents!==Ot||Tt.morphTargets!==St||Tt.morphNormals!==te||Tt.morphColors!==ue||Tt.toneMapping!==me||Tt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Tt.__version=j.version);let vn=Tt.currentProgram;ie===!0&&(vn=ea(j,F,O));let Ni=!1,tn=!1,Rs=!1;const ge=vn.getUniforms(),Pn=Tt.uniforms;if(Ct.useProgram(vn.program)&&(Ni=!0,tn=!0,Rs=!0),j.id!==S&&(S=j.id,tn=!0),Ni||y!==b){Ct.buffers.depth.getReversed()?(ft.copy(b.projectionMatrix),yf(ft),bf(ft),ge.setValue(z,"projectionMatrix",ft)):ge.setValue(z,"projectionMatrix",b.projectionMatrix),ge.setValue(z,"viewMatrix",b.matrixWorldInverse);const ei=ge.map.cameraPosition;ei!==void 0&&ei.setValue(z,Rt.setFromMatrixPosition(b.matrixWorld)),jt.logarithmicDepthBuffer&&ge.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ge.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,tn=!0,Rs=!0)}if(O.isSkinnedMesh){ge.setOptional(z,O,"bindMatrix"),ge.setOptional(z,O,"bindMatrixInverse");const ln=O.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ge.setValue(z,"boneTexture",ln.boneTexture,A))}O.isBatchedMesh&&(ge.setOptional(z,O,"batchingTexture"),ge.setValue(z,"batchingTexture",O._matricesTexture,A),ge.setOptional(z,O,"batchingIdTexture"),ge.setValue(z,"batchingIdTexture",O._indirectTexture,A),ge.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&ge.setValue(z,"batchingColorTexture",O._colorsTexture,A));const Cs=Y.morphAttributes;if((Cs.position!==void 0||Cs.normal!==void 0||Cs.color!==void 0)&&Dt.update(O,Y,vn),(tn||Tt.receiveShadow!==O.receiveShadow)&&(Tt.receiveShadow=O.receiveShadow,ge.setValue(z,"receiveShadow",O.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Pn.envMap.value=bt,Pn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(Pn.envMapIntensity.value=F.environmentIntensity),tn&&(ge.setValue(z,"toneMappingExposure",w.toneMappingExposure),Tt.needsLights&&Ch(Pn,Rs),lt&&j.fog===!0&&pt.refreshFogUniforms(Pn,lt),pt.refreshMaterialUniforms(Pn,j,T,Z,m.state.transmissionRenderTarget[b.id]),ka.upload(z,nl(Tt),Pn,A)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ka.upload(z,nl(Tt),Pn,A),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ge.setValue(z,"center",O.center),ge.setValue(z,"modelViewMatrix",O.modelViewMatrix),ge.setValue(z,"normalMatrix",O.normalMatrix),ge.setValue(z,"modelMatrix",O.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const ln=j.uniformsGroups;for(let ei=0,ni=ln.length;ei<ni;ei++){const sl=ln[ei];N.update(sl,vn),N.bind(sl,vn)}}return vn}function Ch(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Ph(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(b,F,Y){At.get(b.texture).__webglTexture=F,At.get(b.depthTexture).__webglTexture=Y;const j=At.get(b);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Y===void 0,j.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,F){const Y=At.get(b);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,Y=0){k=b,L=F,D=Y;let j=!0,O=null,lt=!1,gt=!1;if(b){const bt=At.get(b);if(bt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(z.FRAMEBUFFER,null),j=!1;else if(bt.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(bt.__hasExternalTextures)A.rebindTextures(b,At.get(b.texture).__webglTexture,At.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const St=b.depthTexture;if(bt.__boundDepthTexture!==St){if(St!==null&&At.has(St)&&(b.width!==St.image.width||b.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(gt=!0);const Ot=At.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ot[F])?O=Ot[F][Y]:O=Ot[F],lt=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?O=At.get(b).__webglMultisampledFramebuffer:Array.isArray(Ot)?O=Ot[Y]:O=Ot,P.copy(b.viewport),q.copy(b.scissor),C=b.scissorTest}else P.copy(Q).multiplyScalar(T).floor(),q.copy(ot).multiplyScalar(T).floor(),C=Lt;if(Ct.bindFramebuffer(z.FRAMEBUFFER,O)&&j&&Ct.drawBuffers(b,O),Ct.viewport(P),Ct.scissor(q),Ct.setScissorTest(C),lt){const bt=At.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,bt.__webglTexture,Y)}else if(gt){const bt=At.get(b.texture),Ut=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.__webglTexture,Y||0,Ut)}S=-1},this.readRenderTargetPixels=function(b,F,Y,j,O,lt,gt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){Ct.bindFramebuffer(z.FRAMEBUFFER,yt);try{const bt=b.texture,Ut=bt.format,Ot=bt.type;if(!jt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-j&&Y>=0&&Y<=b.height-O&&z.readPixels(F,Y,j,O,Gt.convert(Ut),Gt.convert(Ot),lt)}finally{const bt=k!==null?At.get(k).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(b,F,Y,j,O,lt,gt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){const bt=b.texture,Ut=bt.format,Ot=bt.type;if(!jt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=b.width-j&&Y>=0&&Y<=b.height-O){Ct.bindFramebuffer(z.FRAMEBUFFER,yt);const St=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.bufferData(z.PIXEL_PACK_BUFFER,lt.byteLength,z.STREAM_READ),z.readPixels(F,Y,j,O,Gt.convert(Ut),Gt.convert(Ot),0);const te=k!==null?At.get(k).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,te);const ue=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Mf(z,ue,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,lt),z.deleteBuffer(St),z.deleteSync(ue),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,F=null,Y=0){b.isTexture!==!0&&(Hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,b=arguments[1]);const j=Math.pow(2,-Y),O=Math.floor(b.image.width*j),lt=Math.floor(b.image.height*j),gt=F!==null?F.x:0,yt=F!==null?F.y:0;A.setTexture2D(b,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,gt,yt,O,lt),Ct.unbindTexture()},this.copyTextureToTexture=function(b,F,Y=null,j=null,O=0){b.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,b=arguments[1],F=arguments[2],O=arguments[3]||0,Y=null);let lt,gt,yt,bt,Ut,Ot,St,te,ue;const me=b.isCompressedTexture?b.mipmaps[O]:b.image;Y!==null?(lt=Y.max.x-Y.min.x,gt=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,bt=Y.min.x,Ut=Y.min.y,Ot=Y.isBox3?Y.min.z:0):(lt=me.width,gt=me.height,yt=me.depth||1,bt=0,Ut=0,Ot=0),j!==null?(St=j.x,te=j.y,ue=j.z):(St=0,te=0,ue=0);const Ye=Gt.convert(F.format),ne=Gt.convert(F.type);let Tt;F.isData3DTexture?(A.setTexture3D(F,0),Tt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),Tt=z.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),Tt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);const On=z.getParameter(z.UNPACK_ROW_LENGTH),ie=z.getParameter(z.UNPACK_IMAGE_HEIGHT),vn=z.getParameter(z.UNPACK_SKIP_PIXELS),Ni=z.getParameter(z.UNPACK_SKIP_ROWS),tn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,me.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,me.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,bt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ut),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ot);const Rs=b.isDataArrayTexture||b.isData3DTexture,ge=F.isDataArrayTexture||F.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const Pn=At.get(b),Cs=At.get(F),ln=At.get(Pn.__renderTarget),ei=At.get(Cs.__renderTarget);Ct.bindFramebuffer(z.READ_FRAMEBUFFER,ln.__webglFramebuffer),Ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let ni=0;ni<yt;ni++)Rs&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(b).__webglTexture,O,Ot+ni),b.isDepthTexture?(ge&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(F).__webglTexture,O,ue+ni),z.blitFramebuffer(bt,Ut,lt,gt,St,te,lt,gt,z.DEPTH_BUFFER_BIT,z.NEAREST)):ge?z.copyTexSubImage3D(Tt,O,St,te,ue+ni,bt,Ut,lt,gt):z.copyTexSubImage2D(Tt,O,St,te,ue+ni,bt,Ut,lt,gt);Ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ge?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Tt,O,St,te,ue,lt,gt,yt,Ye,ne,me.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Tt,O,St,te,ue,lt,gt,yt,Ye,me.data):z.texSubImage3D(Tt,O,St,te,ue,lt,gt,yt,Ye,ne,me):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,St,te,lt,gt,Ye,ne,me.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,St,te,me.width,me.height,Ye,me.data):z.texSubImage2D(z.TEXTURE_2D,O,St,te,lt,gt,Ye,ne,me);z.pixelStorei(z.UNPACK_ROW_LENGTH,On),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ie),z.pixelStorei(z.UNPACK_SKIP_PIXELS,vn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ni),z.pixelStorei(z.UNPACK_SKIP_IMAGES,tn),O===0&&F.generateMipmaps&&z.generateMipmap(Tt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(b,F,Y=null,j=null,O=0){return b.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,j=arguments[1]||null,b=arguments[2],F=arguments[3],O=arguments[4]||0),Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,F,Y,j,O)},this.initRenderTarget=function(b){At.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),Ct.unbindTexture()},this.resetState=function(){L=0,D=0,k=null,Ct.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class kr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new kr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Nr extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Dm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_r,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new M;class Ba{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),a=ce(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ba(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ks extends Ts{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ki;const Us=new M,Ji=new M,Qi=new M,ts=new Bt,ks=new Bt,fh=new re,Sa=new M,Ns=new M,wa=new M,ec=new Bt,wo=new Bt,nc=new Bt;class Va extends Ae{constructor(t=new Ks){if(super(),this.isSprite=!0,this.type="Sprite",Ki===void 0){Ki=new gn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dm(e,5);Ki.setIndex([0,1,2,0,2,3]),Ki.setAttribute("position",new Ba(n,3,0,!1)),Ki.setAttribute("uv",new Ba(n,2,3,!1))}this.geometry=Ki,this.material=t,this.center=new Bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),fh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-Qi.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const o=this.center;Ea(Sa.set(-.5,-.5,0),Qi,o,Ji,s,a),Ea(Ns.set(.5,-.5,0),Qi,o,Ji,s,a),Ea(wa.set(.5,.5,0),Qi,o,Ji,s,a),ec.set(0,0),wo.set(1,0),nc.set(1,1);let r=t.ray.intersectTriangle(Sa,Ns,wa,!1,Us);if(r===null&&(Ea(Ns.set(-.5,.5,0),Qi,o,Ji,s,a),wo.set(0,1),r=t.ray.intersectTriangle(Sa,wa,Ns,!1,Us),r===null))return;const l=t.ray.origin.distanceTo(Us);l<t.near||l>t.far||e.push({distance:l,point:Us.clone(),uv:dn.getInterpolation(Us,Sa,Ns,wa,ec,wo,nc,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ea(i,t,e,n,s,a){ts.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ks.x=a*ts.x-s*ts.y,ks.y=s*ts.x+a*ts.y):ks.copy(ts),i.copy(t),i.x+=ks.x,i.y+=ks.y,i.applyMatrix4(fh)}class Im extends He{constructor(t=null,e=1,n=1,s,a,o,r,l,c=Te,h=Te,f,d){super(null,o,r,l,c,h,s,a,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ic extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const es=new re,sc=new re,Ta=[],ac=new Ui,Um=new re,zs=new zt,Bs=new $s;class zr extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Um)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),ac.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(ac)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Bs.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,o=t*a+1;for(let r=0;r<n.length;r++)n[r]=s[o+r]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),t.ray.intersectsSphere(Bs)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,es),sc.multiplyMatrices(n,es),zs.matrixWorld=sc,zs.raycast(t,Ta);for(let o=0,r=Ta.length;o<r;o++){const l=Ta[o];l.instanceId=a,l.object=this,e.push(l)}Ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Im(new Float32Array(s*this.count),s,this.count,Rr,Nn));const a=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=s*t;a[l]=r,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Js extends He{constructor(t,e,n,s,a,o,r,l,c){super(t,e,n,s,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Br extends gn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],o=[],r=[],l=[],c=new M,h=new Bt;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fr extends gn{constructor(t=1,e=1,n=1,s=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],f=[],d=[],p=[];let _=0;const x=[],g=n/2;let m=0;E(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2));function E(){const w=new M,B=new M;let L=0;const D=(e-t)/n;for(let k=0;k<=a;k++){const S=[],y=k/a,P=y*(e-t)+t;for(let q=0;q<=s;q++){const C=q/s,I=C*l+r,V=Math.sin(I),G=Math.cos(I);B.x=P*V,B.y=-y*n+g,B.z=P*G,f.push(B.x,B.y,B.z),w.set(V,D,G).normalize(),d.push(w.x,w.y,w.z),p.push(C,1-y),S.push(_++)}x.push(S)}for(let k=0;k<s;k++)for(let S=0;S<a;S++){const y=x[S][k],P=x[S+1][k],q=x[S+1][k+1],C=x[S][k+1];(t>0||S!==0)&&(h.push(y,P,C),L+=3),(e>0||S!==a-1)&&(h.push(P,q,C),L+=3)}c.addGroup(m,L,0),m+=L}function R(w){const B=_,L=new Bt,D=new M;let k=0;const S=w===!0?t:e,y=w===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,g*y,0),d.push(0,y,0),p.push(.5,.5),_++;const P=_;for(let q=0;q<=s;q++){const I=q/s*l+r,V=Math.cos(I),G=Math.sin(I);D.x=S*G,D.y=g*y,D.z=S*V,f.push(D.x,D.y,D.z),d.push(0,y,0),L.x=V*.5+.5,L.y=G*.5*y+.5,p.push(L.x,L.y),_++}for(let q=0;q<s;q++){const C=B+q,I=P+q;w===!0?h.push(I,I+1,C):h.push(I+1,I,C),k+=3}c.addGroup(m,k,w===!0?1:2),m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Or extends Fr{constructor(t=1,e=1,n=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,n,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new Or(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class on extends gn{constructor(t=.5,e=1,n=32,s=1,a=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const r=[],l=[],c=[],h=[];let f=t;const d=(e-t)/s,p=new M,_=new Bt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const m=a+g/n*o;p.x=f*Math.cos(m),p.y=f*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}f+=d}for(let x=0;x<s;x++){const g=x*(n+1);for(let m=0;m<n;m++){const E=m+g,R=E,w=E+n+1,B=E+n+2,L=E+1;r.push(R,w,L),r.push(w,B,L)}}this.setIndex(r),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class _s extends gn{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+r,Math.PI);let c=0;const h=[],f=new M,d=new M,p=[],_=[],x=[],g=[];for(let m=0;m<=n;m++){const E=[],R=m/n;let w=0;m===0&&o===0?w=.5/e:m===n&&l===Math.PI&&(w=-.5/e);for(let B=0;B<=e;B++){const L=B/e;f.x=-t*Math.cos(s+L*a)*Math.sin(o+R*r),f.y=t*Math.cos(o+R*r),f.z=t*Math.sin(s+L*a)*Math.sin(o+R*r),_.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(L+w,1-R),E.push(c++)}h.push(E)}for(let m=0;m<n;m++)for(let E=0;E<e;E++){const R=h[m][E+1],w=h[m][E],B=h[m+1][E],L=h[m+1][E+1];(m!==0||o>0)&&p.push(R,w,L),(m!==n-1||l<Math.PI)&&p.push(w,B,L)}this.setIndex(p),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ki extends Ts{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=wr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hr extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wa extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Eo=new re,oc=new M,rc=new M;class dh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;oc.setFromMatrixPosition(t.matrixWorld),e.position.copy(oc),rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rc),e.updateMatrixWorld(),Eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Eo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const lc=new re,Fs=new M,To=new M;class km extends dh{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new M(1,0,0),new M(-1,0,0),new M(0,0,1),new M(0,0,-1),new M(0,1,0),new M(0,-1,0)],this._cubeUps=[new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,0,1),new M(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fs),To.copy(n.position),To.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(To),n.updateMatrixWorld(),s.makeTranslation(-Fs.x,-Fs.y,-Fs.z),lc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lc)}}class cc extends Hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new km}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Nm extends dh{constructor(){super(new ah(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xa extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Nm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const hc=new re;class uh{constructor(t,e,n=0,s=1/0){this.ray=new Kc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hc),this}intersectObject(t,e=!0,n=[]){return Mr(t,this,n,e),n.sort(fc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)Mr(t[s],this,n,e);return n.sort(fc),n}}function fc(i,t){return i.distance-t.distance}function Mr(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let o=0,r=a.length;o<r;o++)Mr(a[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sr);const Ao={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};class zm{constructor(t){this.canvas=t,this.keys=new Set,this.pressed={attack:!1,dodge:!1,super:!1},this.held={attack:!1},this.touchHeld={attack:!1},this.touchMove={x:0,y:0},this.mouseNdc=new Bt,this.mouseAim=!1,this.mouseDown=!1,this.enabled=!0,this.onKey=null,window.addEventListener("keydown",e=>{if(e.repeat){(Ao[e.code]||e.code==="Space")&&e.preventDefault();return}this.keys.add(e.code),e.code==="KeyJ"&&(this.pressed.attack=!0,this.mouseAim=!1),(e.code==="Space"||e.code==="KeyK")&&(this.pressed.dodge=!0,e.preventDefault()),(e.code==="KeyE"||e.code==="KeyL")&&(this.pressed.super=!0),Ao[e.code]&&e.preventDefault(),this.onKey&&this.onKey(e.code)}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseDown=!1}),t.addEventListener("mousemove",e=>this._setMouse(e)),t.addEventListener("mousedown",e=>{e.button===0&&(this._setMouse(e),this.mouseDown=!0,this.pressed.attack=!0,this.mouseAim=!0)}),window.addEventListener("mouseup",()=>this.mouseDown=!1),t.addEventListener("contextmenu",e=>e.preventDefault())}_setMouse(t){const e=this.canvas.getBoundingClientRect();this.mouseNdc.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1)}press(t){this.pressed[t]=!0,t==="attack"&&(this.mouseAim=!1)}consume(t){const e=this.pressed[t];return this.pressed[t]=!1,e}attackHeld(){return this.mouseDown||this.keys.has("KeyJ")||this.touchHeld.attack}getMove(){let t=0,e=0;for(const s of this.keys){const a=Ao[s];a&&(t+=a[0],e+=a[1])}t+=this.touchMove.x,e+=this.touchMove.y;const n=Math.hypot(t,e);return n>1&&(t/=n,e/=n),{x:t,y:e}}clear(){this.pressed.attack=this.pressed.dodge=this.pressed.super=!1}}const Bm={star:{rows:["....#....","...###...","...###...","#########",".#######.","..#####..","..##.##..",".##...##.",".#.....#."],color:"#ffd93b",edge:"#e09a10"},heart:{rows:[".##.##.","#######","#######",".#####.","..###..","...#..."],color:"#ff3b5c",edge:"#b0163a"},sparkle:{rows:["...#...","...#...","..###..","#######","..###..","...#...","...#..."],color:"#ffffff",edge:"#fff2a8"}};function Fm(i){const t=Bm[i],e=t.rows.length,n=t.rows[0].length,s=8,a=1,o=document.createElement("canvas");o.width=(n+a*2)*s,o.height=(e+a*2)*s;const r=o.getContext("2d"),l=(h,f)=>t.rows[f]&&t.rows[f][h]==="#";r.fillStyle=t.edge;for(let h=0;h<e;h++)for(let f=0;f<n;f++)if(l(f,h))for(const[d,p]of[[1,0],[-1,0],[0,1],[0,-1]])l(f+d,h+p)||r.fillRect((f+d+a)*s,(h+p+a)*s,s,s);r.fillStyle=t.color;for(let h=0;h<e;h++)for(let f=0;f<n;f++)l(f,h)&&r.fillRect((f+a)*s,(h+a)*s,s,s);r.fillStyle="rgba(255,255,255,0.7)";for(let h=0;h<e;h++)for(let f=0;f<n;f++)l(f,h)&&!l(f-1,h)&&!l(f,h-1)&&r.fillRect((f+a)*s,(h+a)*s,s,s);const c=new Js(o);return c.magFilter=Te,c.minFilter=Te,c.colorSpace=Ne,c}function Om(){const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d");t.fillStyle="#ffffff";const e=[[3,0,2],[1,1,6],[0,2,8],[0,3,8],[0,4,8],[0,5,8],[1,6,6],[3,7,2]];for(const[s,a,o]of e)t.fillRect(s*4,a*4,o*4,4);const n=new Js(i);return n.magFilter=Te,n.minFilter=Te,n}const Ro={};function Gr(i){return Ro[i]||(Ro[i]=i==="puff"?Om():Fm(i)),Ro[i]}const Os=new Map;function ph(i,t="#ffffff",e="#2a1838"){const n=i+"|"+t+"|"+e;if(Os.has(n))return Os.get(n);const s=document.createElement("canvas"),a=s.getContext("2d"),o='700 72px Oswald, "Arial Black", Impact, sans-serif';a.font=o;const r=Math.ceil(a.measureText(i).width)+28;s.width=r,s.height=100,a.font=o,a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.lineWidth=12,a.strokeStyle=e,a.strokeText(i,r/2,52),a.fillStyle=t,a.fillText(i,r/2,52);const l=new Js(s);return l.colorSpace=Ne,l.userData.aspect=r/100,Os.size>300&&Os.clear(),Os.set(n,l),l}const xs=["#ff4f7b","#ffd93b","#4fd8ff","#7cff6b","#b46bff","#ff9a3b","#ffffff"],Sn=new Ae,dc=new Map;class Hm{constructor(t){this.scene=t,this.maxP=700;const e=new Ue(1,1,1),n=new se({color:16777215});this.pmesh=new zr(e,n,this.maxP),this.pmesh.instanceMatrix.setUsage(_f),this.pmesh.frustumCulled=!1;const s=new Nt;this.parts=[];for(let a=0;a<this.maxP;a++)this.pmesh.setColorAt(a,s.set(16777215)),Sn.scale.setScalar(0),Sn.updateMatrix(),this.pmesh.setMatrixAt(a,Sn.matrix),this.parts.push({active:!1,p:new M,v:new M,r:new mn,rv:new M});t.add(this.pmesh),this.pNext=0,this.sprites=[],this.meshFx=[],this.shakeAmt=0,this.shakeOffset=new M}particle(t,e,{color:n="#ffffff",size:s=.15,life:a=.8,grav:o=-14,drag:r=.985,spin:l=8,flat:c=!1,floor:h=!0}){const f=this.pNext;this.pNext=(this.pNext+1)%this.maxP;const d=this.parts[f];d.active=!0,d.p.copy(t),d.v.copy(e),d.life=d.max=a,d.size=s,d.grav=o,d.drag=r,d.flat=c,d.floor=h,d.r.set(Math.random()*6,Math.random()*6,Math.random()*6),d.rv.set((Math.random()-.5)*l,(Math.random()-.5)*l,(Math.random()-.5)*l),this.pmesh.setColorAt(f,new Nt(n)),this.pmesh.instanceColor.needsUpdate=!0}burst(t,{count:e=12,colors:n=["#ffffff"],speed:s=5,up:a=4,size:o=.15,life:r=.8,grav:l=-14,flat:c=!1,spread:h=1}={}){for(let f=0;f<e;f++){const d=Math.random()*Math.PI*2,p=s*(.4+Math.random()*.6),_=new M(Math.cos(d)*p*h,a*(.5+Math.random()),Math.sin(d)*p*h);this.particle(t,_,{color:n[Math.floor(Math.random()*n.length)],size:o*(.6+Math.random()*.8),life:r*(.6+Math.random()*.6),grav:l,flat:c})}}confetti(t,e=40){for(let n=0;n<e;n++){const s=Math.random()*Math.PI*2,a=2+Math.random()*5;this.particle(t,new M(Math.cos(s)*a,5+Math.random()*6,Math.sin(s)*a),{color:xs[Math.floor(Math.random()*xs.length)],size:.18,life:1.4+Math.random()*.8,grav:-9,drag:.955,spin:14,flat:!0})}}pop(t,e=["#7cff6b"]){const n=t.clone();n.y+=.9,this.confetti(n,34),this.burst(n,{count:14,colors:e,speed:6,up:6,size:.22,life:.9});for(let s=0;s<5;s++){const a=s/5*Math.PI*2;this.sprite(n,"star",{vel:new M(Math.cos(a)*3,4+Math.random()*2,Math.sin(a)*3),life:.9,scale:.55,grav:-9,spin:6})}this.sprite(n,"puff",{life:.45,scale:1.2,grow:2.4,color:"#ffffff"})}sparkleRing(t,e=1.5,n=10,s="sparkle"){for(let a=0;a<n;a++){const o=a/n*Math.PI*2,r=t.clone().add(new M(Math.cos(o)*e,.5+Math.random(),Math.sin(o)*e));this.sprite(r,s,{vel:new M(0,1.5+Math.random()*2,0),life:.8,scale:.4+Math.random()*.3,grav:0})}}sprite(t,e,{vel:n=new M,life:s=1,scale:a=.5,grav:o=0,spin:r=0,grow:l=0,color:c="#ffffff",depthTest:h=!0,map:f=null,aspect:d=1,fadeIn:p=0}={}){const _=new Ks({map:f||Gr(e),color:c,transparent:!0,depthTest:h,depthWrite:!1}),x=new Va(_);return x.position.copy(t),x.scale.set(a*d,a,1),x.renderOrder=h?5:20,this.scene.add(x),this.sprites.push({s:x,v:n.clone(),life:s,max:s,scale:a,grav:o,spin:r,grow:l,aspect:d,fadeIn:p}),x}text(t,e,{color:n="#ffffff",size:s=.6,life:a=.9,vel:o=new M(0,2.4,0),stroke:r="#2a1838"}={}){const l=ph(e,n,r);return this.sprite(t,null,{map:l,vel:o,life:a,scale:s,aspect:l.userData.aspect,depthTest:!1,grav:-1.5})}damage(t,e,{crit:n=!1,color:s}={}){const a=t.clone();a.x+=(Math.random()-.5)*.6,a.y+=1.9+Math.random()*.3;const o=["#ffe14d","#ff8af0","#6be4ff","#9dff6b","#ffa64d"],r=s||(n?"#ffd700":o[Math.floor(Math.random()*o.length)]);this.text(a,(n?"★":"")+"-"+Math.round(e),{color:r,size:n?.95:.65,life:.85,vel:new M((Math.random()-.5)*1.5,3.2,0)})}bonk(t,e=null){const n=t.clone();n.y+=1.1;for(let s=0;s<3;s++){const a=Math.random()*Math.PI*2;this.sprite(n,"star",{vel:new M(Math.cos(a)*2.5,2+Math.random()*2,Math.sin(a)*2.5),life:.45,scale:.4,spin:10})}this.sprite(n,"sparkle",{life:.18,scale:1.1,grow:3}),this.burst(n,{count:5,colors:["#ffffff","#ffe14d"],speed:4,up:2,size:.1,life:.35}),e&&this.text(n.clone().add(new M(0,.7,0)),e,{color:"#ffffff",stroke:"#d65a1e",size:.55,life:.55})}puff(t,e=6,n="#ffffff"){for(let s=0;s<e;s++){const a=Math.random()*Math.PI*2,o=t.clone().add(new M(Math.cos(a)*.3,.2+Math.random()*.4,Math.sin(a)*.3));this.sprite(o,"puff",{vel:new M(Math.cos(a)*1.5,.8,Math.sin(a)*1.5),life:.5+Math.random()*.3,scale:.45,grow:1.2,color:n})}}arc(t,e,n,s,a="#ffffff",o=.18,r=.9){const l=n.toFixed(2)+"|"+s.toFixed(2);let c=dc.get(l);c||(c=new on(n*.45,n,28,1,-Math.PI/2-s/2,s),dc.set(l,c));const h=new se({color:a,transparent:!0,opacity:.8,side:_e,depthWrite:!1,blending:Lo}),f=new It,d=new zt(c,h);d.rotation.x=-Math.PI/2,f.add(d),f.position.set(t.x,r,t.z),f.rotation.y=e,this.scene.add(f),this.meshFx.push({obj:f,mat:h,life:o,max:o,kind:"arc",dispose:null})}ring(t,e,n="#ffffff",s=.5,a=.2){const o=new on(.85,1,40),r=new se({color:n,transparent:!0,opacity:.9,side:_e,depthWrite:!1}),l=new zt(o,r);l.rotation.x=-Math.PI/2,l.position.set(t.x,.08,t.z),l.scale.setScalar(e*a),this.scene.add(l),this.meshFx.push({obj:l,mat:r,life:s,max:s,kind:"ring",radius:e,startScale:a,dispose:o})}shake(t){this.shakeAmt=Math.min(1.2,Math.max(this.shakeAmt,t))}update(t){for(let n=0;n<this.maxP;n++){const s=this.parts[n];if(!s.active)continue;if(s.life-=t,s.life<=0){s.active=!1,Sn.scale.setScalar(0),Sn.updateMatrix(),this.pmesh.setMatrixAt(n,Sn.matrix);continue}s.v.y+=s.grav*t,s.v.multiplyScalar(Math.pow(s.drag,t*60)),s.p.addScaledVector(s.v,t),s.floor&&s.p.y<.05&&(s.p.y=.05,s.v.y*=-.35,s.v.x*=.7,s.v.z*=.7),s.r.x+=s.rv.x*t,s.r.y+=s.rv.y*t,s.r.z+=s.rv.z*t;const a=Math.min(1,s.life/(s.max*.4));Sn.position.copy(s.p),Sn.rotation.copy(s.r);const o=s.size*a;Sn.scale.set(o,s.flat?o*.25:o,o),Sn.updateMatrix(),this.pmesh.setMatrixAt(n,Sn.matrix)}this.pmesh.instanceMatrix.needsUpdate=!0;for(let n=this.sprites.length-1;n>=0;n--){const s=this.sprites[n];if(s.life-=t,s.life<=0){this.scene.remove(s.s),s.s.material.dispose(),this.sprites.splice(n,1);continue}s.v.y+=s.grav*t,s.s.position.addScaledVector(s.v,t);const a=s.life/s.max;s.s.material.opacity=Math.min(1,a*2.5),s.spin&&(s.s.material.rotation+=s.spin*t);const o=s.max-s.life,r=Math.min(1,o/.08),l=s.scale*(1+s.grow*(1-a))*(.5+.5*r);s.s.scale.set(l*s.aspect,l,1)}for(let n=this.meshFx.length-1;n>=0;n--){const s=this.meshFx[n];s.life-=t;const a=Math.max(0,s.life/s.max);if(s.kind==="ring"){const o=s.radius*(s.startScale+(1-s.startScale)*(1-a*a));s.obj.scale.setScalar(o),s.mat.opacity=a}else s.mat.opacity=a*.85,s.obj.scale.setScalar(1+(1-a)*.15);s.life<=0&&(this.scene.remove(s.obj),s.mat.dispose(),s.dispose&&s.dispose.dispose(),this.meshFx.splice(n,1))}this.shakeAmt=Math.max(0,this.shakeAmt-t*2.2);const e=this.shakeAmt*this.shakeAmt*.6;this.shakeOffset.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)}}class Gm{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.musicOn=!1,this.lastPlay={}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.5,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.16,this.musicGain.connect(this.master);const e=this.ctx.sampleRate;this.noiseBuf=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const n=this.noiseBuf.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.5)}tone(t,e,{type:n="square",vol:s=.2,slide:a=null,delay:o=0,out:r=null}={}){if(!this.ctx)return;const l=this.ctx.currentTime+o,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=n,c.frequency.setValueAtTime(t,l),a&&c.frequency.exponentialRampToValueAtTime(a,l+e),h.gain.setValueAtTime(s,l),h.gain.exponentialRampToValueAtTime(.001,l+e),c.connect(h),h.connect(r||this.master),c.start(l),c.stop(l+e+.02)}noise(t,{vol:e=.2,freq:n=1200,q:s=1,delay:a=0,type:o="bandpass"}={}){if(!this.ctx)return;const r=this.ctx.currentTime+a,l=this.ctx.createBufferSource();l.buffer=this.noiseBuf;const c=this.ctx.createBiquadFilter();c.type=o,c.frequency.value=n,c.Q.value=s;const h=this.ctx.createGain();h.gain.setValueAtTime(e,r),h.gain.exponentialRampToValueAtTime(.001,r+t),l.connect(c),c.connect(h),h.connect(this.master),l.start(r,Math.random()*.5),l.stop(r+t+.02)}play(t){if(!this.ctx||this.muted)return;const e=performance.now(),n={tink:40,bonk:45,pop:50,swing:60}[t]??0;if(!(n&&e-(this.lastPlay[t]||0)<n))switch(this.lastPlay[t]=e,t){case"swing":this.noise(.12,{vol:.12,freq:2200,q:.8});break;case"bonk":this.tone(520,.1,{type:"square",vol:.12,slide:180}),this.noise(.06,{vol:.1,freq:900});break;case"pop":this.tone(300,.18,{type:"triangle",vol:.22,slide:1200}),this.noise(.15,{vol:.12,freq:3e3,q:.5}),this.tone(1200,.08,{type:"sine",vol:.1,delay:.08});break;case"chime":this.tone(880,.12,{type:"sine",vol:.18}),this.tone(1320,.18,{type:"sine",vol:.15,delay:.07});break;case"tink":this.tone(1600+Math.random()*600,.07,{type:"sine",vol:.06});break;case"coin":this.tone(1175,.07,{type:"square",vol:.09}),this.tone(1568,.14,{type:"square",vol:.1,delay:.055});break;case"buy":[523,659,784,1047].forEach((s,a)=>this.tone(s,.15,{type:"triangle",vol:.14,delay:a*.055}));break;case"tick":this.tone(980,.035,{type:"triangle",vol:.14,slide:620});break;case"freeze":this.tone(1480,.22,{type:"sine",vol:.16,slide:880}),this.tone(1975,.28,{type:"sine",vol:.12,delay:.06,slide:1318});break;case"giant":[220,277,330,440].forEach((s,a)=>this.tone(s,.22,{type:"sawtooth",vol:.08,delay:a*.07}));break;case"whoosh":this.noise(.25,{vol:.18,freq:700,q:.6});break;case"hurt":this.tone(440,.18,{type:"triangle",vol:.2,slide:220});break;case"shoot":this.tone(900,.1,{type:"triangle",vol:.12,slide:400});break;case"magic":this.tone(600,.15,{type:"sine",vol:.12,slide:1400});break;case"slam":this.tone(120,.45,{type:"sine",vol:.45,slide:40}),this.noise(.4,{vol:.3,freq:300,q:.5,type:"lowpass"});break;case"warn":this.tone(660,.12,{type:"square",vol:.08}),this.tone(660,.12,{type:"square",vol:.08,delay:.2});break;case"super":[523,659,784,1047,1319].forEach((s,a)=>this.tone(s,.25,{type:"square",vol:.1,delay:a*.06})),this.noise(.6,{vol:.15,freq:4e3,q:.4});break;case"yawn":this.tone(500,.5,{type:"sine",vol:.12,slide:250});break;case"bark":this.tone(700,.08,{type:"square",vol:.1,slide:400});break;case"spawn":this.tone(200,.2,{type:"triangle",vol:.12,slide:500});break;case"wave":[392,523,659].forEach((s,a)=>this.tone(s,.2,{type:"square",vol:.1,delay:a*.1}));break;case"victory":[523,659,784,1047,784,1047,1319].forEach((s,a)=>this.tone(s,a===6?.6:.18,{type:"square",vol:.12,delay:a*.13}));break;case"click":this.tone(800,.05,{type:"square",vol:.08});break}}startMusic(){if(!this.ctx||this.musicOn)return;this.musicOn=!0;const e=60/128/2,n=[[261.6,329.6,392],[196,246.9,293.7],[220,261.6,329.6],[174.6,220,261.6]],s=[784,659,784,880,784,659,587,523,587,659,587,494,523,587,659,523];let a=0,o=this.ctx.currentTime+.1;const r=()=>{if(this.musicOn){for(;o<this.ctx.currentTime+.3;){const l=Math.floor(a/8)%4,c=n[l],h=a%8,f=o-this.ctx.currentTime;if(h%4===0&&this.tone(c[0]/2,e*1.8,{type:"triangle",vol:.35,delay:f,out:this.musicGain}),this.tone(c[h%3]*2,e*.9,{type:"triangle",vol:.12,delay:f,out:this.musicGain}),h%2===0){const d=s[Math.floor(a/2)%s.length];(a>>4)%2===1&&this.tone(d,e*1.6,{type:"square",vol:.05,delay:f,out:this.musicGain})}a++,o+=e}this.musicTimer=setTimeout(r,80)}};r()}stopMusic(){this.musicOn=!1,clearTimeout(this.musicTimer)}}const tt=new Gm,uc="voxel_dungeon_save_v1",Vm=()=>({coins:0,unlocked:{gadget:[0],knight:[0],ranger:[0],ninja:[0],mage:[0],paladin:[0]},equipped:{gadget:0,knight:0,ranger:0,ninja:0,mage:0,paladin:0},unlockedArmors:["explorer"],equippedArmor:"explorer",unlockedShopWeapons:[],equippedShopWeapon:null,petTreat:!1});class Wm{constructor(){this.state=this._load(),this.listeners=new Set}_load(){const t=Vm();try{const e=localStorage.getItem(uc);if(!e)return t;const n=JSON.parse(e);if(typeof n.coins=="number"&&Number.isFinite(n.coins)&&(t.coins=Math.max(0,Math.floor(n.coins))),n.unlocked&&typeof n.unlocked=="object"){for(const s of Object.keys(t.unlocked))if(Array.isArray(n.unlocked[s])){const a=new Set([0,...n.unlocked[s].filter(o=>o===0||o===1||o===2)]);t.unlocked[s]=Array.from(a).sort()}}if(n.equipped&&typeof n.equipped=="object")for(const s of Object.keys(t.equipped)){const a=n.equipped[s];t.unlocked[s].includes(a)&&(t.equipped[s]=a)}if(Array.isArray(n.unlockedArmors)){const s=new Set(["explorer",...n.unlockedArmors.filter(a=>typeof a=="string")]);t.unlockedArmors=Array.from(s)}(n.equippedArmor===null||typeof n.equippedArmor=="string"&&t.unlockedArmors.includes(n.equippedArmor))&&(t.equippedArmor=n.equippedArmor),Array.isArray(n.unlockedShopWeapons)&&(t.unlockedShopWeapons=Array.from(new Set(n.unlockedShopWeapons.filter(s=>typeof s=="string")))),(n.equippedShopWeapon===null||typeof n.equippedShopWeapon=="string"&&t.unlockedShopWeapons.includes(n.equippedShopWeapon))&&(t.equippedShopWeapon=n.equippedShopWeapon),typeof n.petTreat=="boolean"&&(t.petTreat=n.petTreat)}catch{}return t}_save(){try{localStorage.setItem(uc,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t(this.state)}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}getCoins(){return this.state.coins}addCoins(t){const e=Math.max(0,Math.round(t));e&&(this.state.coins+=e,this._save())}spendCoins(t){return this.state.coins<t?!1:(this.state.coins-=t,this._save(),!0)}hasWeapon(t,e){return(this.state.unlocked[t]||[0]).includes(e)}getWeaponTier(t){return this.state.equipped[t]??0}buyWeapon(t,e,n){return this.hasWeapon(t,e)?(this.equipWeapon(t,e),!0):this.spendCoins(n)?(this.state.unlocked[t]=Array.from(new Set([...this.state.unlocked[t]||[0],e])).sort(),this.state.equipped[t]=e,this._save(),!0):!1}equipWeapon(t,e){return this.hasWeapon(t,e)?(this.state.equipped[t]=e,this._save(),!0):!1}hasPetTreat(){return!!this.state.petTreat}buyPetTreat(t=150){return this.state.petTreat?!0:this.spendCoins(t)?(this.state.petTreat=!0,this._save(),!0):!1}hasArmor(t){return(this.state.unlockedArmors||["explorer"]).includes(t)}getEquippedArmor(){return this.state.equippedArmor??"explorer"}buyArmor(t,e){return this.hasArmor(t)?(this.equipArmor(t),!0):this.state.coins<e?!1:(this.state.coins-=e,this.state.unlockedArmors=Array.from(new Set([...this.state.unlockedArmors||["explorer"],t])),this.state.equippedArmor=t,this._save(),!0)}equipArmor(t){return t!==null&&!this.hasArmor(t)?!1:(this.state.equippedArmor=t,this._save(),!0)}hasShopWeapon(t){return(this.state.unlockedShopWeapons||[]).includes(t)}getEquippedShopWeapon(){return this.state.equippedShopWeapon??null}buyShopWeapon(t,e){return this.hasShopWeapon(t)?(this.equipShopWeapon(t),!0):this.state.coins<e?!1:(this.state.coins-=e,this.state.unlockedShopWeapons=Array.from(new Set([...this.state.unlockedShopWeapons||[],t])),this.state.equippedShopWeapon=t,this._save(),!0)}equipShopWeapon(t){return t!==null&&!this.hasShopWeapon(t)?!1:(this.state.equippedShopWeapon=t,this._save(),!0)}}const oe=new Wm;function Xm(i){let t=i%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function qm(i){let t=7;for(let e=0;e<i.length;e++)t=(t*31+i.charCodeAt(e))%1000003;return t+11}function Oe(i,t,e,n,s=0,a=0,o=e,r=e){for(let l=a;l<a+r;l++)for(let c=s;c<s+o;c++)i.fillStyle=n[Math.floor(t()*n.length)],i.fillRect(c,l,1,1)}const pc=["#5fbf3a","#6fcf44","#58b236","#7bd94e","#4fa82f","#6cc93f"],mc=["#8a5a36","#7a4e2e","#9a6840","#6e4428","#8f6040"],Ym=["#8d8d8d","#9a9a9a","#7f7f7f","#a5a5a5","#888888","#939393"];function Aa(i,t,e,n,s){Oe(i,t,e,n),i.fillStyle=s,i.fillRect(0,7,e,1),i.fillRect(0,15,e,1),i.fillRect(3,0,1,7),i.fillRect(11,0,1,7),i.fillRect(7,8,1,7),i.fillRect(15,8,1,7)}const jm={noise:(i,t,e)=>Oe(i,t,e,["#ffffff","#f4f4f4","#ebebeb","#f0f0f0","#e2e2e2"]),grass:(i,t,e)=>Oe(i,t,e,pc),dirt:(i,t,e)=>Oe(i,t,e,mc),grassSide:(i,t,e)=>{Oe(i,t,e,mc);for(let n=0;n<e;n++){const s=3+Math.floor(t()*3);Oe(i,t,e,pc,n,0,1,s)}},stone:(i,t,e)=>{Oe(i,t,e,Ym),i.fillStyle="#6f6f6f";for(let n=0;n<6;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),2,1)},stoneBrick:(i,t,e)=>Aa(i,t,e,["#9c9c98","#a8a8a3","#90908c","#b0b0aa"],"#6a6a66"),mossStone:(i,t,e)=>{Aa(i,t,e,["#9c9c98","#a8a8a3","#90908c","#b0b0aa"],"#6a6a66");for(let n=0;n<5;n++){const s=Math.floor(t()*e),a=Math.floor(t()*e);Oe(i,t,e,["#5a9a3a","#6fae44","#4d8a32"],s,a,Math.min(3,e-s),Math.min(3,e-a))}},path:(i,t,e)=>{Oe(i,t,e,["#b9b4a6","#aaa596","#c4bfb0","#a09b8c"]),i.fillStyle="#857f70",i.fillRect(0,0,e,1),i.fillRect(0,0,1,e),i.fillRect(8,0,1,8),i.fillRect(0,8,e,1)},wood:(i,t,e)=>{for(let n=0;n<e;n++){const s=["#7a5230","#6b4728","#86603a","#5e3e22"][n%4];for(let a=0;a<e;a++)i.fillStyle=t()<.15?"#4f331c":s,i.fillRect(n,a,1,1)}},plank:(i,t,e)=>{Oe(i,t,e,["#b8874f","#c39257","#ad7d47","#c99c62"]),i.fillStyle="#7d5a30";for(let n=3;n<e;n+=4)i.fillRect(0,n,e,1);i.fillRect(5,0,1,3),i.fillRect(12,4,1,3),i.fillRect(3,8,1,3),i.fillRect(10,12,1,3)},leaves:(i,t,e)=>{Oe(i,t,e,["#3f9a35","#4caf3f","#37882e","#58bf48","#2f7a28"]),i.fillStyle="#25601f";for(let n=0;n<12;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),1,1)},metal:(i,t,e)=>{Oe(i,t,e,["#a7b0ba","#b5bdc6","#9aa3ad","#c1c8cf"]),i.fillStyle="#6c7680",i.fillRect(0,0,e,1),i.fillRect(0,e-1,e,1),i.fillStyle="#e6ebef",[[2,2],[13,2],[2,13],[13,13]].forEach(([n,s])=>i.fillRect(n,s,1,1))},gold:(i,t,e)=>{Oe(i,t,e,["#f4c430","#ffd447","#e8b020","#ffe070"]),i.fillStyle="#fff6b0";for(let n=0;n<6;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),1,1);i.fillStyle="#b8860b",i.fillRect(0,e-1,e,1)},cryptStone:(i,t,e)=>Aa(i,t,e,["#6f8588","#7b9294","#63787b","#869c9e"],"#445759"),mossyCrypt:(i,t,e)=>{Aa(i,t,e,["#6f8588","#7b9294","#63787b","#869c9e"],"#445759");for(let n=0;n<6;n++){const s=Math.floor(t()*e),a=Math.floor(t()*e);Oe(i,t,e,["#4d9a48","#5fb054","#3f843b"],s,a,Math.min(3,e-s),Math.min(3,e-a))}},turquoiseWater:(i,t,e)=>{Oe(i,t,e,["#32c2d4","#40d2e2","#28b4c8","#52deec"]),i.fillStyle="#b6f8ff";for(let n=0;n<6;n++)i.fillRect(Math.floor(t()*12),Math.floor(t()*e),3,1)},cyanCrystal:(i,t,e)=>{Oe(i,t,e,["#4cf2ff","#7af8ff","#28d2ec","#a6fcff"]),i.fillStyle="#ffffff";for(let n=0;n<5;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),2,1)},barrelWood:(i,t,e)=>{for(let n=0;n<e;n++){const s=["#8c5a32","#7a4d28","#9b673a","#6d4322"][n%4];for(let a=0;a<e;a++)i.fillStyle=a===2||a===13?"#555c66":t()<.14?"#523218":s,i.fillRect(n,a,1,1)}}},Co={};function mh(i){if(Co[i])return Co[i];const t=document.createElement("canvas");t.width=t.height=16;const e=t.getContext("2d");jm[i](e,Xm(qm(i)),16);const n=new Js(t);return n.magFilter=Te,n.minFilter=Te,n.generateMipmaps=!1,n.colorSpace=Ne,Co[i]=n,n}const Jn={};function ct(i,t={}){const e="t:"+i+JSON.stringify(t);return Jn[e]||(Jn[e]=new ki({map:mh(i),...t})),Jn[e]}function H(i,t={}){const e="c:"+i+JSON.stringify(t);if(!Jn[e]){const{glow:n,flat:s,...a}=t,o=new ki({color:i,map:s?null:mh("noise"),...a});n&&(o.emissive=new Nt(i),o.emissiveIntensity=n),Jn[e]=o}return Jn[e]}function Zm(){if(!Jn.grassBlock){const i=ct("grassSide");Jn.grassBlock=[i,i,ct("grass"),ct("dirt"),i,i]}return Jn.grassBlock}const vs=new se({color:16777215});function Vr(i="#5fb4ff",t="#dff3ff"){const e=document.createElement("canvas");e.width=2,e.height=256;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,i),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,2,256);const a=new Js(e);return a.colorSpace=Ne,a}const gc=new Map;function Wr(i,t,e){const n=`${i}|${t}|${e}`;let s=gc.get(n);return s||(s=new Ue(i,t,e),gc.set(n,s)),s}function u(i,t,e,n,s=0,a=0,o=0,r=null){const l=typeof n=="string"||typeof n=="number"?H(n):n,c=new zt(Wr(i,t,e),l);return c.position.set(s,a,o),c.castShadow=!0,r&&r.add(c),c}function $(i=0,t=0,e=0,n=null){const s=new It;return s.position.set(i,t,e),n&&n.add(s),s}function rn(i,t,e={}){const n=t/2+.005,s=(e.eyeY??.52)*t,a=t*.21,o=t*.22,r=t*(e.eyeTall??.26),l=$(0,0,0,i);if(e.glowEyes)u(o,r*.8,.03,H(e.glowEyes,{glow:1.2,flat:!0}),-a,s,n,l),u(o,r*.8,.03,H(e.glowEyes,{glow:1.2,flat:!0}),a,s,n,l);else{const f=H(e.eye??"#ffffff",{flat:!0}),d=H(e.pupil??"#2a2238",{flat:!0});u(o,r,.03,f,-a,s,n,l),u(o,r,.03,f,a,s,n,l),u(o*.55,r*.62,.04,d,-a+o*.15,s-r*.12,n+.005,l),u(o*.55,r*.62,.04,d,a-o*.15,s-r*.12,n+.005,l),u(o*.22,r*.22,.045,H("#ffffff",{flat:!0}),-a+o*.25,s+r*.02,n+.01,l),u(o*.22,r*.22,.045,H("#ffffff",{flat:!0}),a-o*.05,s+r*.02,n+.01,l)}const c=H(e.mouthColor??"#7a2e2e",{flat:!0}),h=(e.mouthY??.24)*t;switch(e.mouth??"smile"){case"smile":u(t*.22,t*.06,.03,c,0,h,n,l),u(t*.06,t*.06,.03,c,-t*.14,h+t*.05,n,l),u(t*.06,t*.06,.03,c,t*.14,h+t*.05,n,l);break;case"grin":u(t*.42,t*.1,.03,c,0,h,n,l),u(t*.1,t*.1,.035,H("#ff7a9a",{flat:!0}),t*.08,h-t*.06,n+.004,l),u(t*.08,t*.06,.035,H("#ffffff",{flat:!0}),-t*.1,h+t*.03,n+.004,l);break;case"o":u(t*.12,t*.12,.03,c,0,h,n,l);break}if(e.blush!==!1&&!e.glowEyes){const f=H(e.blushColor??"#ff9aa8",{flat:!0});u(t*.12,t*.06,.025,f,-t*.34,h+t*.1,n,l),u(t*.12,t*.06,.025,f,t*.34,h+t*.1,n,l)}return l}function _n(i){const t=new It,e=$(0,0,0,t),n=i.headSize??.78,s=i.legH??.55,a=i.bodyH??.62,o=i.bodyW??.66,r=i.limbW??.26,l=$(-.16,s,0,e);u(r+.02,s,r+.04,i.pants,0,-s/2,0,l),u(r+.04,.14,r+.1,i.shoes,0,-s+.07,.03,l);const c=$(.16,s,0,e);u(r+.02,s,r+.04,i.pants,0,-s/2,0,c),u(r+.04,.14,r+.1,i.shoes,0,-s+.07,.03,c);const h=$(0,s,0,e);u(o,a,.4,i.shirt,0,a/2,0,h);const f=s+a,d=$(0,f,0,e);u(n,n,n,i.skin,0,n/2,0,d),i.face!==!1&&rn(d,n,i.face||{});const p=f-.06,_=o/2+r/2+.01,x=$(-_,p,0,e);u(r-.02,.5,r,i.sleeve??i.shirt,0,-.22,0,x),u(r-.04,.16,r-.02,i.hands??i.skin,0,-.53,0,x);const g=$(_,p,0,e);u(r-.02,.5,r,i.sleeve??i.shirt,0,-.22,0,g),u(r-.04,.16,r-.02,i.hands??i.skin,0,-.53,0,g);const m=$(0,-.55,.02,x),E=$(0,-.55,.02,g);return{root:t,rig:e,head:d,body:h,armL:x,armR:g,legL:l,legR:c,handL:m,handR:E,hs:n,neckY:f,height:f+n}}function Un(i,t,e,n={}){const s=e?Math.sin(t*11)*.7:0;if(i.legL.rotation.x=s,i.legR.rotation.x=-s,!n.lockArms){const a=n.armBase??0;i.armL.rotation.x=a-s*.7,i.armR.rotation.x=a+s*.7,i.armL.rotation.z=0,i.armR.rotation.z=0}i.rig.position.y=e?Math.abs(Math.sin(t*11))*.07:Math.sin(t*2.2)*.025,i.head.rotation.z=e?Math.sin(t*5.5)*.04:Math.sin(t*1.3)*.03}function Ms(i,t,e){i.traverse(n=>{!n.isMesh||n.userData.noFlash||(t?(n.userData.origMat||(n.userData.origMat=n.material),n.material=e):n.userData.origMat&&(n.material=n.userData.origMat,n.userData.origMat=null))})}const gh=[{id:"explorer",name:"Explorer Vest",cost:0,icon:"🧭",theme:"#c49b5a",perkShort:"+10% Speed & Faster Roll",perkDesc:"+10% movement speed and faster dodge roll cooldown!",speedMult:1.1,dodgeCdMult:.7},{id:"sprout",name:"Sprout Guard Armor",cost:100,icon:"🌱",theme:"#5cc448",perkShort:"+20 Max HP & Heart Magnet",perkDesc:"+20 Max HP (6 Hearts!) and wider Heart Orb magnet pull radius!",maxHpBonus:20,heartMagnetMult:2},{id:"crystal",name:"Crystal Shard Suit",cost:180,icon:"💎",theme:"#4cf2ff",perkShort:"Bubble & Slow Immunity",perkDesc:"Complete immunity to Bubble Diver bubble-traps and ice/slow effects!",bubbleImmune:!0,slowImmune:!0},{id:"clockwork",name:"Clockwork Gear Suit",cost:250,icon:"⚙️",theme:"#e09a3a",perkShort:"+25% Attack Speed",perkDesc:"+25% faster weapon swings, combos, and ranged shots!",attackSpeedMult:1.25},{id:"magma",name:"Magma Flame Suit",cost:320,icon:"🔥",theme:"#ff6a1a",perkShort:"Warm Spark Trail on Roll",perkDesc:"Dodge rolling leaves a warm spark trail that bonks enemies rolled past!",magmaRoll:!0},{id:"cosmic",name:"Cosmic Star Plate",cost:450,icon:"🌟",theme:"#9b58ff",perkShort:"Coin Magnet & +25% Hearts",perkDesc:"Strong wide-range Coin Magnet + 25% extra Heart Orb drops from foes!",coinMagnetRange:22,extraHeartChance:.25}];function _h(i){return gh.find(t=>t.id===i)||null}function $m(i,t){if(!t){i.armorAnim=null;return}const e=i.hs||.8,n={};if(t==="explorer"){const s="#b99c68",a="#d2ba88",o="#6e4724";u(.74,.56,.46,s,0,.34,0,i.body),u(.24,.52,.06,a,-.2,.34,.24,i.body),u(.24,.52,.06,a,.2,.34,.24,i.body),u(.76,.11,.48,o,0,.12,0,i.body),u(.14,.13,.06,"#ffd447",0,.12,.26,i.body),u(.14,.16,.12,"#e8c44a",.3,.1,.22,i.body),u(.76,.15,.48,"#d9363a",0,.6,.02,i.body),u(.32,.22,.08,"#e84448",0,.48,.25,i.body),u(.56,.46,.26,s,0,.34,-.34,i.body),u(.68,.18,.22,a,0,.62,-.34,i.body);for(const c of[-.2,.2])u(.08,.22,.24,o,c,.62,-.34,i.body);const r=e+.12;u(e+.54,.09,e+.54,"#9a7846",0,r,0,i.head),u(e+.14,.11,e+.14,o,0,r+.1,0,i.head),u(e+.08,.24,e+.08,"#87673b",0,r+.24,0,i.head);const l=u(.08,.34,.14,"#fff8ea",e*.48,r+.28,-.06,i.head);l.rotation.z=-.35}else if(t==="sprout"){const s=ct("wood"),a="#48b03e",o="#6ad852";u(.76,.6,.48,s,0,.34,0,i.body);const r=u(.72,.11,.52,o,0,.36,.01,i.body);r.rotation.z=.42;for(let d=-2;d<=2;d++)u(.18,.24,.1,d%2===0?a:o,d*.15,.04,.25,i.body),u(.18,.24,.1,d%2===0?o:a,d*.15,.04,-.25,i.body);for(const[d,p]of[[i.armL,-1],[i.armR,1]]){u(.42,.2,.44,a,p*.04,.06,0,d);const _=u(.24,.12,.26,o,p*.22,.12,0,d);_.rotation.z=-p*.4,u(.32,.12,.32,o,0,-.36,0,d)}const l=e+.1;u(e+.2,.16,e+.2,"#6b4220",0,l,0,i.head),u(e+.12,.26,e+.12,"#8c5a30",0,l+.18,0,i.head),u(e*.65,.14,e*.65,"#7a4d28",0,l+.34,0,i.head);const c=$(0,l+.42,0,i.head);u(.08,.22,.08,a,0,.08,0,c);const h=u(.26,.1,.14,o,-.14,.2,0,c);h.rotation.z=.45;const f=u(.26,.1,.14,o,.14,.2,0,c);f.rotation.z=-.45,n.sprout=c}else if(t==="crystal"){const s=ct("metal"),a=H("#48eeff",{glow:.95}),o=new ki({color:"#62f4ff",emissive:new Nt("#22b8cc"),emissiveIntensity:.55,transparent:!0,opacity:.78}),r=new zt(new Ue(.78,.62,.5),o);r.position.set(0,.34,0),i.body.add(r),u(.8,.1,.52,s,0,.1,0,i.body);const l=u(.24,.24,.1,H("#d8ffff",{glow:1.4}),0,.4,.27,i.body);l.rotation.z=Math.PI/4;for(const[f,d]of[[i.armL,-1],[i.armR,1]]){u(.4,.22,.42,s,d*.04,.05,0,f);const p=u(.18,.44,.18,a,d*.18,.26,0,f);p.rotation.z=-d*.45;const _=u(.14,.3,.14,H("#b8ffff",{glow:1.2}),d*.28,.12,.1,f);_.rotation.z=-d*.75,u(.32,.18,.34,a,0,-.34,0,f)}for(const f of[i.legL,i.legR])u(.32,.24,.34,a,0,-.32,.02,f);const c=e+.12;u(e+.18,.18,e+.18,s,0,c,0,i.head);const h=u(.22,.44,.22,a,0,c+.26,.18,i.head);h.rotation.y=Math.PI/4;for(const f of[-1,1]){const d=u(.14,.36,.14,H("#a8fcff",{glow:1.1}),f*(e*.54),c+.18,.04,i.head);d.rotation.z=-f*.35}}else if(t==="clockwork"){const s="#c88c38",a="#9c5e28",o=ct("gold");u(.78,.62,.5,s,0,.34,0,i.body),u(.8,.12,.52,a,0,.1,0,i.body),u(.16,.14,.06,o,0,.1,.27,i.body);const r=$(0,.42,.28,i.body);u(.34,.34,.06,o,0,0,0,r);const l=u(.34,.34,.06,o,0,0,0,r);l.rotation.z=Math.PI/4,u(.14,.14,.08,H("#ffe880",{glow:.7}),0,0,.02,r),n.gear=r,u(.52,.48,.28,a,0,.36,-.36,i.body),u(.16,.44,.16,o,.2,.68,-.36,i.body);const c=$(.2,.96,-.36,i.body);n.steamPipe=c;for(const[f,d]of[[i.armL,-1],[i.armR,1]])u(.42,.24,.44,a,d*.04,.06,0,f),u(.16,.16,.48,o,d*.04,.06,0,f),u(.32,.18,.34,s,0,-.34,0,f);for(const f of[i.legL,i.legR])u(.32,.2,.34,a,0,-.28,.02,f),u(.14,.14,.05,o,0,-.26,.2,f);const h=e+.1;u(e+.18,.22,e+.18,s,0,h,0,i.head),u(e+.22,.12,.1,a,0,h+.04,e/2+.1,i.head);for(const f of[-1,1])u(.28,.24,.12,o,f*.2,h+.06,e/2+.12,i.head),u(.18,.14,.06,H("#7ef8ff",{glow:.9}),f*.2,h+.06,e/2+.18,i.head)}else if(t==="magma"){const s="#28232e",a=H("#ff6a1a",{glow:1.35}),o=H("#ffd43b",{glow:1.5});u(.78,.62,.5,s,0,.34,0,i.body),u(.56,.08,.06,a,0,.44,.26,i.body);const r=u(.46,.07,.06,o,0,.28,.26,i.body);r.rotation.z=.55,u(.16,.26,.06,a,0,.36,.26,i.body),u(.76,.09,.52,a,0,.1,0,i.body);const l=[];for(const[h,f]of[[i.armL,-1],[i.armR,1]]){u(.44,.26,.46,s,f*.04,.06,0,h);const d=u(.24,.28,.24,a,f*.14,.26,0,h),p=u(.14,.24,.14,o,f*.14,.4,0,h);l.push(d,p),u(.32,.2,.34,s,0,-.34,0,h),u(.34,.07,.36,a,0,-.34,0,h)}n.embers=l;for(const h of[i.legL,i.legR])u(.34,.22,.36,s,0,-.38,.02,h),u(.36,.08,.38,a,0,-.44,.02,h);const c=e+.1;u(e+.2,.22,e+.2,s,0,c,0,i.head),u(e+.22,.08,e+.22,a,0,c-.06,0,i.head);for(const h of[-1,1]){u(.16,.24,.16,s,h*(e*.54),c+.16,.05,i.head);const f=u(.14,.34,.14,a,h*(e*.62),c+.38,.08,i.head);f.rotation.z=-h*.28}}else if(t==="cosmic"){const s="#562aa4",a=ct("gold"),o=H("#ffe854",{glow:1.4});u(.78,.62,.5,s,0,.34,0,i.body),u(.8,.1,.52,a,0,.1,0,i.body),u(.8,.08,.52,a,0,.58,0,i.body);const r=u(.24,.24,.08,o,0,.36,.27,i.body);r.rotation.z=Math.PI/4,u(.14,.14,.09,H("#ffffff",{glow:1.7}),0,.36,.28,i.body);for(const[f,d]of[[i.armL,-1],[i.armR,1]])u(.44,.24,.46,s,d*.05,.06,0,f),u(.46,.08,.48,a,d*.05,.18,0,f),u(.14,.14,.06,o,d*.06,.06,.24,f),u(.32,.18,.34,a,0,-.34,0,f);for(const f of[i.legL,i.legR]){u(.32,.24,.34,s,0,-.32,.02,f);const d=u(.14,.14,.06,o,0,-.26,.2,f);d.rotation.z=Math.PI/4}const l=e+.1;u(e+.18,.2,e+.18,s,0,l,0,i.head),u(e+.22,.12,e+.22,a,0,l+.1,0,i.head);const c=u(.22,.28,.1,o,0,l+.26,e/2+.1,i.head);c.rotation.z=Math.PI/4;for(const f of[-1,1]){const d=u(.1,.38,.28,a,f*(e*.58),l+.24,-.02,i.head);d.rotation.z=-f*.4}const h=$(0,i.neckY-.04,-.28,i.rig);u(.76,1.05,.06,"#431d84",0,-.52,0,h),u(.8,.1,.08,a,0,-1.02,0,h);for(const[f,d]of[[-.2,-.3],[.18,-.45],[-.1,-.72],[.22,-.82],[0,-.2]])u(.08,.08,.08,o,f,d,-.03,h);h.rotation.x=.16,n.cape=h}i.armorAnim=(s,a,o,r)=>{if(n.gear&&(n.gear.rotation.z+=s*(o?5.5:2.6)),n.sprout&&(n.sprout.rotation.z=Math.sin(a*4)*.12),n.embers)for(let l=0;l<n.embers.length;l++){const c=.9+Math.sin(a*14+l*2.1)*.2;n.embers[l].scale.set(1,c,1)}if(n.cape&&(n.cape.rotation.x=o?.42+Math.sin(a*11)*.14:.16+Math.sin(a*2.5)*.04),r&&n.steamPipe&&Math.random()<s*4.5){const l=new M;n.steamPipe.getWorldPosition(l),r.sprite(l,"puff",{vel:new M(0,1.6,0),life:.45,scale:.24,grow:1,color:"#ffffff"})}if(r&&t==="cosmic"&&Math.random()<s*5){const l=new M;i.root.getWorldPosition(l),l.add(new M((Math.random()-.5)*1.1,.4+Math.random()*1.3,(Math.random()-.5)*1.1)),r.sprite(l,"sparkle",{vel:new M(0,1,0),life:.45,scale:.26,color:"#ffe866"})}}}const Ie=(i,t,e)=>i+(t-i)*e,Rn=i=>1-Math.pow(1-Math.min(1,Math.max(0,i)),3);function Po(i,t,e,n){i.rig.rotation.y=0,i.armR.rotation.z=0,t===n-1?(i.armR.rotation.x=-1.5,i.armR.rotation.z=.35,i.rig.rotation.y=-Rn(e)*Math.PI*2):t%2===0?i.armR.rotation.x=e<.3?Ie(-.4,-2.9,e/.3):Ie(-2.9,-.5,Rn((e-.3)/.7)):(i.armR.rotation.x=-1.45,i.rig.rotation.y=Ie(1.15,-1.25,Rn(e)))}function Km(i,t,e){i.armR.rotation.x=-1.55,i.armR.rotation.z=.45,i.rig.rotation.y=Ie(1.6,-3.15,Rn(e))}function Jm(i,t,e){i.rig.rotation.y=0,i.armL.rotation.x=-1.5,i.armR.rotation.x=-1.5,i.armR.rotation.z=e<.5?Ie(0,-.5,e/.5):Ie(-.5,0,(e-.5)/.5)}function Qm(i,t,e,n){if(i.rig.rotation.y=0,i.armL.rotation.z=0,i.armR.rotation.z=0,t===n-1)i.armL.rotation.x=-1.4,i.armR.rotation.x=-1.4,i.armL.rotation.z=-.9,i.armR.rotation.z=.9,i.rig.rotation.y=-Rn(e)*Math.PI*2;else{const s=t%2===0?i.armR:i.armL,a=t%2===0?i.armL:i.armR;s.rotation.x=e<.3?Ie(-.4,-.15,e/.3):Ie(-.15,-1.75,Rn((e-.3)/.7)),a.rotation.x=-.6,i.rig.rotation.y=(t%2===0?-1:1)*.42*Math.sin(e*Math.PI)}}function _c(i,t,e){i.rig.rotation.y=0;const n=e<.4?e/.4:1-(e-.4)*.6;i.armR.rotation.x=Ie(-.2,-1.4,n),i.staff&&(i.staff.rotation.x=Ie(0,2.2,n)),i.armL.rotation.x=Ie(0,-.9,n)}function tg(i,t,e){i.rig.rotation.y=0,i.armL.rotation.x=e<.4?Ie(-.3,-2.6,e/.4):Ie(-2.6,-.4,Rn((e-.4)/.6)),i.armR.rotation.x=e<.4?Ie(-.3,-3,e/.4):Ie(-3,-.35,Rn((e-.4)/.6))}function eg(i,t,e){i.rig.rotation.y=Ie(-.6,.85,Rn(e)),i.armR.rotation.x=Ie(-2.4,-1.1,Rn(e)),i.armR.rotation.z=Ie(-.4,.6,Rn(e))}const xh=[{id:"gearWrench",name:"Turbo Gear-Wrench",cost:80,icon:"🔧",theme:"#65c448",perkShort:"Wide Spin Swing",perkDesc:"270° spinning wrench swing hits surrounding foes!",style:"melee",range:3.1,arc:4.72,knockback:4.5,lunge:2.6,dmg:[16,16,26],times:[.3,.3,.42],arcColor:"#ffe44d",pose:Km},{id:"crystalClaymore",name:"Crystal Claymore",cost:100,icon:"🗡️",theme:"#4cf2ff",perkShort:"Cyan Slash Wave",perkDesc:"Launches a cyan crystal slash wave on every 3rd swing!",style:"melee",range:3.05,arc:2.45,knockback:4,lunge:2.8,special:"cyanWave3",dmg:[18,18,30],times:[.3,.3,.44],arcColor:"#54f4ff",pose:Po},{id:"emeraldLongbow",name:"Emerald Longbow",cost:120,icon:"🏹",theme:"#3ee068",perkShort:"Piercing Arrows",perkDesc:"Fires emerald arrows that pierce lined-up enemies!",style:"ranged",proj:"emeraldArrow",range:16,knockback:2.6,pierce:!0,dmg:[17,17,22],times:[.27,.27,.38],pose:Jm},{id:"plasmaDaggers",name:"Neon Plasma Daggers",cost:140,icon:"⚔️",theme:"#c458ff",perkShort:"Super Fast Combo",perkDesc:"Super-fast 4-hit plasma flurry with quick dash steps!",style:"melee",range:2.6,arc:2.35,knockback:2.4,lunge:5.4,dmg:[12,12,14,24],times:[.15,.15,.15,.3],arcColor:"#d46bff",pose:Qm},{id:"sapphireStaff",name:"Sapphire Star Staff",cost:160,icon:"🔮",theme:"#48a8ff",perkShort:"Magic Splash Orb",perkDesc:"Shoots sapphire orbs that burst in a star AoE!",style:"ranged",proj:"sapphireOrb",range:16,knockback:3.5,aoe:2.9,dmg:[19,19,26],times:[.34,.34,.46],pose:_c},{id:"goldenHammer",name:"Golden War-Hammer",cost:200,icon:"🔨",theme:"#ffd93b",perkShort:"Heavy Knockback",perkDesc:"Heavy golden overhead bonks with huge knockback!",style:"melee",range:3.15,arc:2.6,knockback:9.2,lunge:2.4,special:"heavyBonk",dmg:[24,24,42],times:[.38,.38,.5],arcColor:"#ffe44d",pose:tg},{id:"frostWand",name:"Frost Bubble Wand",cost:240,icon:"❄️",theme:"#6ef6ff",perkShort:"Freezes & Slows",perkDesc:"Fires icy frost bubbles that chill & slow enemies!",style:"ranged",proj:"frostBubble",range:15,knockback:2.2,slow:3.8,aoe:2,dmg:[16,16,22],times:[.3,.3,.4],pose:_c},{id:"thunderBoomerang",name:"Thunder Boomerang",cost:280,icon:"⚡",theme:"#ffca3b",perkShort:"Hits Twice & Returns",perkDesc:"Curves through foes & zips back, hitting twice!",style:"boomerang",proj:"thunderBoomerang",range:14,knockback:3.5,dmg:[22,22,26],times:[.34,.34,.38],pose:eg},{id:"magmaAxe",name:"Magma Lava Axe",cost:340,icon:"🪓",theme:"#ff6a1a",perkShort:"Fiery Spark Burst",perkDesc:"Scatters warm kid-friendly spark bursts around foes!",style:"melee",range:3.15,arc:2.75,knockback:5.5,lunge:3,special:"magmaSparks",dmg:[25,25,42],times:[.34,.34,.46],arcColor:"#ff7a1a",pose:Po},{id:"rainbowBlade",name:"Rainbow Prism Blade",cost:450,icon:"🌈",theme:"#ff6be8",perkShort:"Homing Star Beams",perkDesc:"Every swing launches homing rainbow star beams!",style:"melee",range:3.2,arc:2.7,knockback:4.5,lunge:3.2,special:"rainbowHoming",dmg:[24,24,38],times:[.27,.27,.38],arcColor:"#ff8af0",pose:Po}];function ng(i){return xh.find(t=>t.id===i)||null}function ig(i,t){const e=[];if(t==="gearWrench"){const n=$(0,0,0,i.handR);n.rotation.x=-.5,u(.16,.16,1.28,ct("metal"),0,0,.56,n),u(.2,.2,.34,"#6e4724",0,0,.02,n),u(.84,.22,.28,ct("gold"),0,0,1.18,n),u(.22,.22,.44,ct("metal"),-.32,0,1.46,n),u(.22,.22,.44,ct("metal"),.32,0,1.46,n);for(const[s,a,o]of[[-.26,.72,.34],[.24,.96,.26]]){const r=$(s,.02,a,n);u(o,.14,o,ct("gold"),0,0,0,r);const l=u(o,.14,o,ct("gold"),0,0,0,r);l.rotation.y=Math.PI/4,e.push(c=>{r.rotation.y+=c*(s<0?5.5:-7)})}i.weapon=n}else if(t==="crystalClaymore"){const n=$(0,0,0,i.handR);n.rotation.x=-.5,u(.26,.09,1.64,H("#4ef4ff",{glow:1.05}),0,0,1.12,n),u(.1,.11,1.54,H("#e0ffff",{glow:1.4}),0,0,1.1,n),u(.68,.14,.16,H("#2a9ed8",{glow:.4}),0,0,.28,n),u(.11,.11,.34,"#244b7a",0,0,.06,n),u(.2,.2,.2,H("#5cf6ff",{glow:1.2}),0,0,-.12,n),i.weapon=n}else if(t==="emeraldLongbow"){const n=$(0,0,0,i.handL),s=ct("wood"),a=H("#38e868",{glow:1.15});for(let o=-3;o<=3;o++){const r=o/3,l=u(.1,.1,.28,Math.abs(o)===2||o===0?a:s,0,-.34*(1-r*r),o*.24,n);l.rotation.x=r*.7}u(.03,.03,1.48,H("#a8ffbc",{glow:1}),0,.02,0,n),u(.18,.18,.18,a,0,-.36,0,n),i.weapon=n}else if(t==="plasmaDaggers"){const n=H("#b84cff",{glow:1.15}),s=H("#4ef8ff",{glow:1.4}),a=[];for(const o of[i.handL,i.handR]){const r=$(0,0,0,o);r.rotation.x=-.32,u(.13,.06,.96,n,0,0,.62,r),u(.06,.08,.88,s,0,0,.64,r),u(.3,.09,.09,"#3a2260",0,0,.12,r),u(.09,.09,.24,"#5a3690",0,0,-.02,r),a.push(r)}i.weapon=a[1],i.daggers=a}else if(t==="sapphireStaff"){const n=$(0,0,0,i.handR);u(.11,1.92,.11,ct("wood"),0,.34,0,n),u(.22,.14,.22,ct("gold"),0,1.24,0,n);const s=$(0,1.56,0,n),a=u(.38,.48,.38,H("#3aa8ff",{glow:1.3}),0,0,0,s);a.rotation.y=Math.PI/4,u(.2,.26,.2,H("#d6f8ff",{glow:1.6}),0,0,0,s);for(const o of[-1,1])u(.08,.34,.08,ct("gold"),o*.24,1.44,0,n);e.push(o=>{s.rotation.y+=o*3}),i.weapon=n,i.staff=n}else if(t==="goldenHammer"){const n=$(0,0,0,i.handR);n.rotation.x=-.5,u(.13,.13,1.22,ct("wood"),0,0,.48,n),u(.76,.5,.5,ct("gold"),0,0,1.12,n),u(.8,.36,.36,H("#fff090",{glow:.55}),0,0,1.12,n);const s=u(.24,.24,.54,H("#ffe84d",{glow:1.1}),0,0,1.12,n);s.rotation.z=Math.PI/4,i.weapon=n}else if(t==="frostWand"){const n=$(0,0,0,i.handR);u(.1,1.75,.1,H("#68dcff",{glow:.6}),0,.28,0,n),u(.26,.14,.26,H("#c8f8ff",{glow:.8}),0,1.1,0,n);const s=$(0,1.46,0,n),a=new zt(new Ue(.5,.5,.5),new ki({color:"#7ef8ff",emissive:new Nt("#28b8d8"),emissiveIntensity:.65,transparent:!0,opacity:.62}));s.add(a);const o=u(.34,.08,.08,H("#ffffff",{glow:1.5}),0,0,0,s),r=u(.08,.34,.08,H("#ffffff",{glow:1.5}),0,0,0,s);o.rotation.z=Math.PI/4,r.rotation.z=Math.PI/4,e.push(l=>{s.rotation.y+=l*2.5}),i.weapon=n,i.staff=n}else if(t==="thunderBoomerang"){const n=$(0,0,0,i.handR);n.rotation.x=-.3;const s=H("#36a8ff",{glow:1}),a=H("#ffe44d",{glow:1.3}),o=u(.18,.08,.72,s,-.18,0,.36,n);o.rotation.y=-.45;const r=u(.18,.08,.72,s,.26,0,.74,n);r.rotation.y=.85,u(.22,.1,.22,a,.02,0,.58,n),u(.16,.09,.2,a,-.34,0,.06,n),u(.16,.09,.2,a,.52,0,.92,n),i.weapon=n}else if(t==="magmaAxe"){const n=$(0,0,0,i.handR);n.rotation.x=-.5;const s="#28232e",a=H("#ff6a1a",{glow:1.35}),o=H("#ffd43b",{glow:1.5});u(.12,.12,1.34,"#5a3220",0,0,.55,n),u(.22,.22,.44,s,0,0,1.15,n);for(const r of[-1,1])u(.46,.12,.62,s,r*.34,0,1.16,n),u(.12,.14,.68,a,r*.58,0,1.16,n),u(.24,.15,.1,o,r*.34,0,1.18,n);i.weapon=n}else if(t==="rainbowBlade"){const n=$(0,0,0,i.handR);n.rotation.x=-.5,["#ff4f7b","#ff9a3b","#ffe44d","#6ef068","#4cf8ff","#b85eff"].forEach((a,o)=>{u(.26-o*.015,.09,.26,H(a,{glow:1.25}),0,0,.44+o*.25,n)}),u(.1,.11,1.48,H("#ffffff",{glow:1.5}),0,0,1.06,n),u(.72,.14,.16,ct("gold"),0,0,.28,n),u(.2,.2,.2,H("#ff6be8",{glow:1.3}),0,0,.28,n),u(.11,.11,.34,"#6a38b8",0,0,.06,n),u(.18,.18,.18,ct("gold"),0,0,-.12,n),i.weapon=n}e.length>0&&(i.weaponAnim=n=>{for(const s of e)s(n)})}const zn=(i,t,e)=>i+(t-i)*e,Ws=i=>1-Math.pow(1-Math.min(1,Math.max(0,i)),3);function yr(i,t,e,n){i.rig.rotation.y=0,i.armR.rotation.z=0,t===n-1?(i.armR.rotation.x=-1.5,i.armR.rotation.z=.3,i.rig.rotation.y=-Ws(e)*Math.PI*2):t%2===0?i.armR.rotation.x=e<.3?zn(-.4,-2.9,e/.3):zn(-2.9,-.5,Ws((e-.3)/.7)):(i.armR.rotation.x=-1.4,i.rig.rotation.y=zn(1.1,-1.2,Ws(e)))}function sg(i=0){const t=_n({skin:"#f5c6a0",shirt:"#f3ead8",sleeve:"#f3ead8",pants:"#3e6fb8",shoes:"#7a4a2a",headSize:.82,face:{pupil:"#3a2414"}}),e=t.hs,n="#c8532b";u(e+.06,.18,e+.06,n,0,e+.02,0,t.head),u(e+.06,e*.75,.1,n,0,e*.6,-e/2-.03,t.head),u(.08,e*.45,e*.9,n,-(e/2+.03),e*.72,-.03,t.head),u(.08,e*.45,e*.9,n,e/2+.03,e*.72,-.03,t.head),u(e*.5,.1,.06,n,-.12,e*.94,e/2+.02,t.head);for(const a of[-1,1]){const o=$(a*(e/2+.08),e*.72,-.08,t.head);u(.14,.14,.14,"#ffd447",0,0,0,o);const r=u(.24,.46,.24,n,a*.14,-.2,0,o);r.rotation.z=a*.45,u(.18,.14,.18,"#d8643a",a*.26,-.44,0,o)}u(e+.08,.1,e+.08,"#5a3a22",0,e*.84,0,t.head);for(const a of[-1,1])u(.26,.22,.08,"#c99a3a",a*.17,e*.86,e/2+.06,t.head),u(.17,.14,.04,H("#8fe8ff",{glow:.5}),a*.17,e*.86,e/2+.11,t.head);u(.68,.2,.42,"#3e6fb8",0,.1,0,t.body),u(.44,.3,.05,"#3e6fb8",0,.32,.21,t.body);for(const a of[-1,1])u(.08,.34,.44,"#3e6fb8",a*.2,.46,0,t.body),u(.07,.07,.04,"#ffd447",a*.18,.44,.24,t.body);u(.44,.4,.18,"#8a5a32",0,.32,-.29,t.body),u(.18,.18,.04,"#c0c8d0",0,.36,-.39,t.body);const s=$(0,0,0,t.handR);if(s.rotation.x=-.5,i===0)u(.13,.13,1.05,ct("metal"),0,0,.45,s),u(.17,.17,.32,"#e04a3a",0,0,.02,s),u(.66,.18,.24,ct("metal"),0,0,1.02,s),u(.16,.18,.34,ct("metal"),-.25,0,1.24,s),u(.16,.18,.34,ct("metal"),.25,0,1.24,s);else if(i===1){u(.16,.16,1.22,ct("gold"),0,0,.52,s),u(.2,.2,.34,"#e04a3a",0,0,.02,s),u(.84,.22,.3,ct("metal"),0,0,1.18,s),u(.2,.22,.4,ct("gold"),-.32,0,1.44,s),u(.2,.22,.4,ct("gold"),.32,0,1.44,s);const a=u(.42,.26,.42,H("#ffb830",{glow:.4}),0,0,.85,s);a.rotation.y=Math.PI/4}else{const a=H("#4cf8ff",{glow:1.4});u(.18,.18,1.38,ct("gold"),0,0,.6,s),u(.22,.22,.36,"#3668c4",0,0,.02,s),u(.98,.24,.34,ct("gold"),0,0,1.32,s),u(.22,.24,.48,a,-.38,0,1.62,s),u(.22,.24,.48,a,.38,0,1.62,s),u(.56,.1,.1,H("#ffffff",{glow:1.6}),0,0,1.64,s),u(.32,.32,.32,a,0,0,1,s)}return t.weapon=s,t}function ns(i){return(t=null,e=null)=>{const n=i(0);if(t){if(n.weapon&&n.weapon.parent&&n.weapon.parent.remove(n.weapon),n.daggers){for(const s of n.daggers)s.parent&&s.parent.remove(s);n.daggers=null}n.staff&&n.staff.parent&&n.staff.parent.remove(n.staff),n.staff=null,n.weapon=null,ig(n,t)}return $m(n,e),n}}function ag(i=0){const t=_n({skin:"#f2c9a5",shirt:"#c9d2dc",sleeve:"#aeb8c4",pants:"#8a96a4",shoes:"#56606c",hands:"#8a96a4",headSize:.8,face:{pupil:"#1e3a6e"}}),e=t.hs,n=ct("metal");u(e+.1,.2,e+.1,n,0,e+.02,0,t.head),u(.08,e*.8,e+.1,n,-(e/2+.04),e*.55,0,t.head),u(.08,e*.8,e+.1,n,e/2+.04,e*.55,0,t.head),u(e+.1,e*.85,.08,n,0,e*.55,-(e/2+.04),t.head),u(e+.1,.1,.08,"#2f5fb8",0,e*.88,e/2+.04,t.head),u(.12,.12,.04,H("#ffd93b",{glow:.4}),0,e*.88,e/2+.1,t.head);for(const o of[-1,1]){const r=u(.06,.34,.26,"#ffffff",o*(e/2+.12),e*.9,-.05,t.head);r.rotation.z=-o*.35}u(.4,.5,.05,"#2f5fb8",0,.28,.21,t.body),u(.14,.14,.03,"#ffd93b",0,.36,.245,t.body),u(.7,.08,.44,"#6b4a2a",0,.06,0,t.body);for(const o of[t.armL,t.armR])u(.34,.16,.36,n,0,0,0,o);const s=$(0,t.neckY-.05,-.23,t.rig);u(.64,.95,.06,"#2f5fb8",0,-.46,0,s),s.rotation.x=.12,t.cape=s;const a=$(0,0,0,t.handR);return a.rotation.x=-.5,i===0?(u(.17,.06,1.3,H("#e6efff",{glow:.25}),0,0,.95,a),u(.05,.07,1.2,"#9fb6d8",0,0,.92,a),u(.52,.1,.12,"#e8b830",0,0,.28,a),u(.09,.09,.3,"#6b4a2a",0,0,.08,a),u(.14,.14,.14,"#e8b830",0,0,-.1,a)):i===1?(u(.24,.08,1.58,H("#54f2ff",{glow:1}),0,0,1.08,a),u(.08,.1,1.48,H("#d8ffff",{glow:1.3}),0,0,1.06,a),u(.66,.14,.16,ct("metal"),0,0,.28,a),u(.11,.11,.34,"#2f5fb8",0,0,.06,a),u(.18,.18,.18,H("#54f2ff",{glow:1.1}),0,0,-.12,a)):(u(.28,.09,1.75,H("#ffe44d",{glow:1.25}),0,0,1.16,a),u(.1,.11,1.65,H("#ffffff",{glow:1.5}),0,0,1.14,a),u(.76,.16,.18,ct("gold"),0,0,.28,a),u(.22,.22,.22,H("#ff7a1a",{glow:1.2}),0,0,.3,a),u(.11,.11,.34,"#b83232",0,0,.06,a),u(.2,.2,.2,ct("gold"),0,0,-.14,a)),t.weapon=a,t}function og(i=0){const t=_n({skin:"#f0c49c",shirt:"#3f8a3a",sleeve:"#3f8a3a",pants:"#6b4a2a",shoes:"#4a3220",hands:"#7a5a3a",headSize:.8,face:{pupil:"#2a5a1e"}}),e=t.hs,n="#2f7a2f";u(e+.1,.2,e+.1,n,0,e+.03,0,t.head),u(.1,e*.9,e+.1,n,-(e/2+.05),e*.5,0,t.head),u(.1,e*.9,e+.1,n,e/2+.05,e*.5,0,t.head),u(e+.1,e,.1,n,0,e*.5,-(e/2+.05),t.head),u(e+.1,.12,.08,n,0,e-.04,e/2+.03,t.head);const s=u(.32,.32,.32,n,0,e*.85,-e/2-.12,t.head);s.rotation.x=.6,u(e*.8,.08,.04,"#7a4a22",0,e*.85,e/2+.02,t.head),u(.68,.08,.42,"#7a4a22",0,.08,0,t.body),u(.1,.1,.04,"#e8b830",0,.08,.22,t.body);const a=$(.08,.35,-.3,t.body);a.rotation.z=.45,u(.22,.62,.22,"#8a5a2a",0,0,0,a);for(let h=-1;h<=1;h++)u(.04,.2,.04,"#d8c8a0",h*.06,.38,0,a),u(.08,.1,.02,h===0?"#ff5a4a":"#ffffff",h*.06,.46,0,a);const o=$(0,0,0,t.handL),r=i===0?"#9a6430":i===1?H("#2ed868",{glow:.65}):H("#ffd93b",{glow:1}),l=i===2?H("#6ef8ff",{glow:1.3}):"#f4f4f4",c=i===0?1:i===1?1.18:1.28;for(let h=-3;h<=3;h++){const f=h/3,d=u(.09,.09,.24*c,r,0,-.28*c*(1-f*f),h*.2*c,o);d.rotation.x=f*.7}return u(.025,.025,1.26*c,l,0,.02,0,o),u(.13,.13,.13,i===2?H("#6ef8ff",{glow:1.4}):"#ffd447",0,-.28*c,0,o),t.weapon=o,t}function rg(i=0){const t=_n({skin:"#f0c49c",shirt:"#5b3fa0",sleeve:"#4a3388",pants:"#4a3388",shoes:"#2a2040",hands:"#2a2040",headSize:.8,face:{mouth:"none",blush:!1,pupil:"#3a1a6a"}}),e=t.hs,n="#3a2a6a";u(e+.06,e*.34,e+.06,n,0,e*.86+.02,0,t.head),u(e+.06,e*.36,e+.06,n,0,e*.18-.01,0,t.head),u(.06,e*.4,e+.06,n,-(e/2+.02),e*.52,0,t.head),u(.06,e*.4,e+.06,n,e/2+.02,e*.52,0,t.head),u(e+.1,.1,e+.1,"#c0c8d0",0,e*.74,0,t.head),u(.22,.12,.04,ct("metal"),0,e*.74,e/2+.07,t.head);for(const r of[-1,1]){const l=u(.08,.08,.44,H("#4ff0ff",{glow:.5}),r*.1,e*.72,-e/2-.24,t.head);l.rotation.y=r*.3,l.rotation.x=-.3}u(.7,.1,.44,"#c09040",0,.12,0,t.body),u(.7,.14,.44,H("#4ff0ff",{glow:.3}),0,.56,0,t.body);const s=[],a=i===0?.6:i===1?.92:1.24,o=i===0?H("#5ff2ff",{glow:.9}):i===1?H("#ff5ae0",{glow:1.25}):H("#ffe854",{glow:1.4});for(const r of[t.handL,t.handR]){const l=$(0,0,0,r);l.rotation.x=-.3,u(.1,.055,a,o,0,0,.14+a*.5,l),i===2&&u(.04,.07,a*.92,H("#6ef8ff",{glow:1.5}),0,0,.14+a*.5,l),u(.28,.08,.08,i===2?ct("gold"):"#2a2040",0,0,.1,l),u(.08,.08,.22,"#6b4a8a",0,0,-.02,l),s.push(l)}return t.weapon=s[1],t.daggers=s,t}function lg(i,t,e,n){if(i.rig.rotation.y=0,i.armL.rotation.z=0,i.armR.rotation.z=0,t===n-1)i.armL.rotation.x=-1.4,i.armR.rotation.x=-1.4,i.armL.rotation.z=-.9,i.armR.rotation.z=.9,i.rig.rotation.y=-Ws(e)*Math.PI*2;else{const s=t%2===0?i.armR:i.armL,a=t%2===0?i.armL:i.armR;s.rotation.x=e<.35?zn(-.4,-.2,e/.35):zn(-.2,-1.7,Ws((e-.35)/.65)),a.rotation.x=-.6,i.rig.rotation.y=(t%2===0?-1:1)*.35*Math.sin(e*Math.PI)}}function cg(i=0){const t="#6b3fa8",e=_n({skin:"#f5cdab",shirt:t,sleeve:t,pants:t,shoes:"#4a2a1a",headSize:.8,face:{pupil:"#5a2a8a"}}),n=e.hs;u(.76,.46,.5,t,0,-.18,0,e.body),u(.78,.06,.52,"#e8b830",0,-.4,0,e.body),u(.7,.08,.44,"#d8442a",0,.12,0,e.body);for(const[l,c]of[[-.2,.35],[.18,.5],[.15,-.15],[-.2,-.25]])u(.08,.08,.03,H("#ffd93b",{glow:.4}),l,c,.255,e.body);const s="#d8d4f0";u(n+.06,n*.6,.1,s,0,n*.55,-n/2-.03,e.head),u(.08,n*.5,n*.8,s,-(n/2+.03),n*.55,-.05,e.head),u(.08,n*.5,n*.8,s,n/2+.03,n*.55,-.05,e.head),u(n*.9,.1,.06,s,0,n*.86,n/2+.02,e.head);const a="#5a2f9a";u(n+.4,.08,n+.4,a,0,n+.02,0,e.head),u(n*.82,.08,n*.82,"#e8b830",0,n+.1,0,e.head),u(n*.8,.32,n*.8,a,0,n+.26,0,e.head),u(n*.56,.32,n*.56,a,0,n+.54,-.06,e.head);const o=u(.28,.3,.28,a,0,n+.8,-.16,e.head);o.rotation.x=-.4,u(.12,.12,.04,H("#ffd93b",{glow:.6}),0,n+.28,n*.4+.02,e.head);const r=$(0,0,0,e.handR);if(i===0){u(.1,1.75,.1,ct("wood"),0,.28,0,r),u(.26,.36,.26,H("#ffb03a",{glow:1.1}),0,1.3,0,r),u(.14,.14,.14,H("#fff2a0",{glow:1.3}),0,1.3,.1,r);for(const l of[-1,1])u(.06,.3,.06,"#e8b830",l*.16,1.2,0,r)}else if(i===1){u(.11,1.9,.11,ct("metal"),0,.34,0,r);const l=u(.32,.46,.32,H("#3aa8ff",{glow:1.3}),0,1.48,0,r);l.rotation.y=Math.PI/4,u(.18,.26,.18,H("#d4f8ff",{glow:1.5}),0,1.48,0,r);for(const c of[-1,1])u(.07,.36,.07,ct("metal"),c*.2,1.34,0,r)}else u(.11,1.95,.11,ct("gold"),0,.36,0,r),u(.34,.34,.34,H("#ff5ae0",{glow:1.3}),0,1.54,0,r).rotation.set(Math.PI/4,Math.PI/4,0),u(.2,.2,.2,H("#4cf8ff",{glow:1.5}),-.22,1.48,0,r),u(.2,.2,.2,H("#ffe44d",{glow:1.5}),.22,1.48,0,r),u(.16,.16,.16,H("#7cff6b",{glow:1.5}),0,1.84,0,r);return e.weapon=r,e.staff=r,e}function hg(i,t,e){i.rig.rotation.y=0;const n=e<.4?e/.4:1-(e-.4)*.6;i.armR.rotation.x=zn(-.2,-1.3,n),i.staff.rotation.x=zn(0,2.3,n),i.armL.rotation.x=zn(0,-1,n)}function fg(i=0){const t=ct("gold"),e=_n({skin:"#e8b48a",shirt:"#e8b830",sleeve:"#d9a520",pants:"#c8961a",shoes:"#8a6a1a",hands:"#c8961a",headSize:.8,bodyW:.72,face:{pupil:"#5a3a10"}}),n=e.hs;u(n+.1,.2,n+.1,t,0,n+.02,0,e.head),u(.08,n*.9,n+.1,t,-(n/2+.04),n*.5,0,e.head),u(.08,n*.9,n+.1,t,n/2+.04,n*.5,0,e.head),u(n+.1,n,.08,t,0,n*.5,-(n/2+.04),e.head),u(n+.1,.12,.08,t,0,n*.86,n/2+.04,e.head),u(.12,.34,.6,"#ff5a4a",0,n+.24,-.05,e.head),u(.24,.24,.04,H("#ff8a1a",{glow:.5}),0,.36,.22,e.body),u(.76,.1,.44,"#8a5a2a",0,.06,0,e.body);for(const o of[e.armL,e.armR])u(.38,.18,.4,t,0,.02,0,o);const s=$(0,0,0,e.handR);s.rotation.x=-.5,i===0?(u(.11,.11,1,ct("wood"),0,0,.38,s),u(.52,.38,.38,"#b87a38",0,0,.94,s),u(.56,.26,.26,"#e0a85a",0,0,.94,s)):i===1?(u(.13,.13,1.18,ct("metal"),0,0,.48,s),u(.7,.46,.46,t,0,0,1.1,s),u(.74,.34,.34,H("#fff29a",{glow:.6}),0,0,1.1,s)):(u(.14,.14,1.32,t,0,0,.54,s),u(.84,.54,.54,H("#ff7a1a",{glow:1}),0,0,1.24,s),u(.88,.38,.38,H("#ffe854",{glow:1.3}),0,0,1.24,s),u(.42,.42,.64,H("#ffffff",{glow:1.5}),0,0,1.24,s)),e.weapon=s;const a=$(-.1,.05,.05,e.handL);u(.08,.82,.64,t,0,0,0,a),u(.04,.32,.32,H("#ff7a1a",{glow:.4}),-.05,0,0,a);for(const[o,r]of[[.28,0],[-.28,0],[0,.22],[0,-.22]])u(.04,.08,.08,"#ffd93b",-.05,o,r,a);return e.shield=a,e}function dg(i,t,e,n){yr(i,t,e,n),i.armL.rotation.x=-.6}function ug(i,t,e){i.rig.rotation.y=0,i.armL.rotation.x=-1.5,i.armR.rotation.x=-1.5,i.armR.rotation.z=e<.5?zn(0,-.5,e/.5):zn(-.5,0,(e-.5)/.5)}const jn=[{id:"knight",name:"Star Knight",weapon:"Iron Sword",desc:"Brave sword slashes that sparkle!",superName:"Star Blade Nova",superType:"nova",style:"melee",speed:6,range:2.5,arc:2.3,dmg:[13,13,24],times:[.32,.32,.46],color:"#3f7fe0",build:ns(ag),pose:yr,tiers:[{name:"Iron Sword",cost:0,dmgMult:1,rangeBonus:0,perk:"Starter broadsword"},{name:"Crystal Claymore",cost:100,dmgMult:1.28,rangeBonus:.45,perk:"+28% DMG · Longer blade"},{name:"Solar Excalibur",cost:250,dmgMult:1.6,rangeBonus:.7,special:"solarWave",perk:"+60% DMG · Golden slash wave!"}]},{id:"ranger",name:"Forest Ranger",weapon:"Shortbow",desc:"Zips arrows from far away!",superName:"Arrow Rain",superType:"rain",style:"ranged",proj:"arrow",speed:6.4,range:14,dmg:[11,11,9],times:[.28,.28,.42],color:"#3f9a3a",build:ns(og),pose:ug,tiers:[{name:"Shortbow",cost:0,dmgMult:1,rangeBonus:0,perk:"Starter bow"},{name:"Emerald Longbow",cost:100,dmgMult:1.28,rangeBonus:2,perk:"+28% DMG · Faster arrows"},{name:"Starlight Multi-Bow",cost:250,dmgMult:1.5,rangeBonus:3,special:"doubleArrow",perk:"+50% DMG · Double arrows!"}]},{id:"ninja",name:"Turbo Ninja",weapon:"Twin Daggers",desc:"Super-fast double dagger combos!",superName:"Shadow Dash Flurry",superType:"dash",style:"melee",speed:7,range:2.1,arc:2.2,dmg:[8,8,9,16],times:[.18,.18,.18,.36],color:"#7a4fd0",build:ns(rg),pose:lg,tiers:[{name:"Twin Daggers",cost:0,dmgMult:1,rangeBonus:0,perk:"Fast dual daggers"},{name:"Neon Plasma Blades",cost:100,dmgMult:1.28,rangeBonus:.4,perk:"+28% DMG · Wider plasma cuts"},{name:"Lightning Katanas",cost:250,dmgMult:1.6,rangeBonus:.65,special:"chainSpark",perk:"+60% DMG · Chain lightning sparks!"}]},{id:"gadget",name:"Gadget Girl",tag:"The Little Girl",weapon:"Starter Wrench",desc:"Bonks baddies with her giant wrench!",superName:"Whirlwind Wrench Spin",superType:"spin",style:"melee",speed:6.2,range:2.4,arc:2.5,dmg:[12,12,22],times:[.3,.3,.45],color:"#e07a3a",build:ns(sg),pose:yr,tiers:[{name:"Starter Wrench",cost:0,dmgMult:1,rangeBonus:0,perk:"Trusty mechanical wrench"},{name:"Turbo Gear-Wrench",cost:100,dmgMult:1.28,rangeBonus:.55,arcBonus:.55,perk:"+28% DMG · Wider swing!"},{name:"Mega Thunder-Spanner",cost:250,dmgMult:1.6,rangeBonus:.75,arcBonus:.65,special:"electricWave",perk:"+60% DMG · Electric spark wave on 3rd hit!"}]},{id:"mage",name:"Ember Mage",weapon:"Amber Staff",desc:"Casts bouncy fire bolts!",superName:"Meteor Sparkle",superType:"meteor",style:"ranged",proj:"firebolt",speed:5.8,range:14,dmg:[14,14,10],times:[.36,.36,.5],color:"#9a4fd0",build:ns(cg),pose:hg,tiers:[{name:"Amber Staff",cost:0,dmgMult:1,rangeBonus:0,perk:"Starter fire staff"},{name:"Sapphire Crystal Staff",cost:100,dmgMult:1.28,rangeBonus:2,perk:"+28% DMG · Bigger magic splash"},{name:"Rainbow Prism Wand",cost:250,dmgMult:1.58,rangeBonus:3,special:"homingStars",perk:"+58% DMG · Homing rainbow stars!"}]},{id:"paladin",name:"Sun Paladin",weapon:"Bronze Mallet",desc:"Tough golden tank. Big BONKS!",superName:"Sun Shield Slam",superType:"shield",style:"melee",speed:5.6,range:2.6,arc:2.5,armor:.7,dmg:[16,16,30],times:[.4,.4,.55],color:"#e8b830",build:ns(fg),pose:dg,tiers:[{name:"Bronze Mallet",cost:0,dmgMult:1,rangeBonus:0,perk:"Sturdy hammer & shield"},{name:"Golden War-Hammer",cost:100,dmgMult:1.28,rangeBonus:.45,perk:"+28% DMG · Heavy golden strikes"},{name:"Comet Smasher",cost:250,dmgMult:1.6,rangeBonus:.65,special:"cometRing",perk:"+60% DMG · Mini AoE shockwave ring!"}]}];function vh(i,t,e,n,s,a){const o=[];for(const[r,l]of[[-e,n],[e,n],[-e,-n],[e,-n]]){const c=$(r,t,l,i);u(.15,t,.15,s,0,-t/2,0,c),a&&u(.16,.06,.18,a,0,-t+.03,.01,c),o.push(c)}return o}function Mh(i,t,e){const n=e?Math.sin(t*14)*.7:0;i.legs[0].rotation.x=n,i.legs[3].rotation.x=n,i.legs[1].rotation.x=-n,i.legs[2].rotation.x=-n,i.rig.position.y=e?Math.abs(Math.sin(t*14))*.05:0,i.tail&&(i.tail.rotation.y=Math.sin(t*(e?16:7))*.5),i.head&&(i.head.rotation.x=Math.sin(t*2)*.05)}function pg(){const i=new It,t=$(0,0,0,i),e=.28,n="#d9a04a";u(.5,.42,.8,n,0,e+.2,0,t),u(.4,.06,.6,"#f0d090",0,e,.02,t);const s=vh(t,e,.16,.26,n,"#f0d090"),a=$(0,e+.32,.4,t),o=.5;u(o,o,o,n,0,o/2,.05,a);const r=$(0,0,.05,a);rn(r,o,{mouth:"none",eyeY:.62,pupil:"#2a1a0a"}),u(.26,.18,.16,"#f0d090",0,.15,o/2+.12,a),u(.12,.08,.06,"#2a1a1a",0,.22,o/2+.21,a),u(.1,.1,.04,"#ff7a9a",.02,.04,o/2+.17,a);for(const f of[-1,1]){const d=u(.12,.26,.14,"#9a6430",f*.3,o*.62,.02,a);d.rotation.z=f*.25}u(.52,.08,.3,"#e03a3a",0,.02,.05,a),u(.08,.08,.04,H("#ffd447",{glow:.3}),0,-.04,.22,a);const l=$(0,e+.36,-.38,t),c=u(.1,.1,.34,n,0,.1,-.12,l);c.rotation.x=.8;const h={root:i,rig:t,legs:s,head:a,tail:l};return h.anim=(f,d)=>Mh(h,f,d),h}function mg(){const i=new It,t=$(0,0,0,i),e=.26,n="#f0a040",s="#c8742a";u(.42,.36,.7,n,0,e+.18,0,t);for(const f of[-.2,0,.2])u(.44,.06,.08,s,0,e+.34,f,t);u(.34,.05,.5,"#fbe0b8",0,e,.02,t);const a=vh(t,e,.13,.22,n,"#fbe0b8"),o=$(0,e+.28,.34,t),r=.48;u(r,r,r,n,0,r/2,.04,o);const l=$(0,0,.04,o);rn(l,r,{mouth:"o",mouthY:.22,pupil:"#2a5a1a",eyeTall:.3}),u(.08,.06,.04,"#ff7a9a",0,r*.36,r/2+.06,o);for(const f of[-1,1])u(.14,.16,.1,n,f*.15,r+.06,.02,o),u(.07,.08,.04,"#ffb0c0",f*.15,r+.04,.08,o),u(.16,.02,.02,"#ffffff",f*.3,r*.32,r/2+.06,o);u(.46,.07,.3,"#3a7ae0",0,.02,.04,o),u(.12,.12,.04,H("#ffd93b",{glow:.6}),0,-.06,.2,o);const c=$(0,e+.3,-.34,t);u(.1,.1,.24,n,0,.05,-.1,c),u(.1,.32,.1,n,0,.26,-.2,c),u(.11,.12,.11,s,0,.44,-.2,c);const h={root:i,rig:t,legs:a,head:o,tail:c};return h.anim=(f,d)=>Mh(h,f,d),h}function gg(){const i=new It,t="#8d9289",e="#5aa03a",n=_n({skin:t,shirt:"#7d8279",pants:"#6f746b",shoes:"#5f645b",hands:"#9aa096",headSize:.62,legH:.38,bodyH:.58,bodyW:.86,limbW:.32,face:{glowEyes:"#5ff2d0",mouth:"none"}});u(.7,.12,.66,e,0,.62,0,n.head),u(.3,.2,.08,e,-.1,.3,.22,n.body),u(.36,.14,.38,e,0,.02,0,n.armL),u(.12,.16,.06,"#e85a8a",.12,.7,.2,n.head),n.root.scale.setScalar(.68),i.add(n.root);const s={root:i,rig:n.rig,h:n};return s.anim=(a,o)=>Un(n,a*.8,o,{lockArms:s.lockArms}),s}function _g(){const i=new It,t=$(0,.55,0,i),e=$(0,0,0,t);u(.62,.5,.62,H("#ff7a1a",{glow:.9}),0,.25,0,e),u(.46,.34,.46,H("#ffae2a",{glow:1}),0,.64,-.02,e),u(.28,.28,.28,H("#ffe060",{glow:1.1}),.04,.92,-.04,e);const n=u(.16,.22,.16,H("#ffe060",{glow:1.1}),-.18,.84,.05,e),s=u(.14,.2,.14,H("#ff9a2a",{glow:1}),.22,.74,-.1,e);u(.4,.14,.4,H("#ff4a1a",{glow:.8}),0,-.05,0,e);const a=$(0,0,0,e);rn(a,.62,{pupil:"#4a1400",blushColor:"#ff3a3a",eyeY:.48,mouthY:.2});const o={root:i,rig:t,core:e,tongues:[n,s],fly:!0};return o.anim=r=>{t.position.y=.55+Math.sin(r*3)*.12,e.scale.set(1+Math.sin(r*12)*.04,1+Math.sin(r*9)*.06,1+Math.sin(r*12)*.04),n.position.y=.84+Math.sin(r*10)*.06,s.position.y=.74+Math.sin(r*11+1)*.06},o}function xg(){const i=new It,t=$(0,0,0,i),e="#2a2d3e",n=$(0,.1,0,t);u(.56,.62,.5,e,0,.31,0,n),u(.42,.5,.05,"#f4f6fa",0,.28,.26,n);const s=$(0,.72,.02,t),a=.5;u(a,a,a,e,0,a/2,0,s),u(a*.8,a*.55,.03,"#f4f6fa",0,a*.45,a/2+.002,s),rn(s,a,{mouth:"none",eyeY:.55,pupil:"#1a2a4a"}),u(.18,.1,.16,"#ff9a1a",0,a*.3,a/2+.08,s),u(.6,.1,.54,H("#3ab0ff"),0,0,0,s),u(.12,.3,.06,"#3ab0ff",.18,-.14,.27,s);const o=[];for(const h of[-1,1]){const f=$(h*.3,.62,0,t);u(.08,.4,.24,e,h*.03,-.18,0,f),f.rotation.z=h*.2,o.push(f)}const r=[];for(const h of[-1,1])r.push(u(.18,.08,.22,"#ff9a1a",h*.14,.04,.08,t));const l=u(.18,.18,.18,"#ffffff",.04,-.4,.06,o[1]),c={root:i,rig:t,head:s,flippers:o,body:n,ball:l};return c.anim=(h,f)=>{const d=f?Math.sin(h*14):0;t.rotation.z=d*.12,t.position.y=f?Math.abs(d)*.04:0,o[0].rotation.z=-.2-(f?Math.abs(d)*.5:Math.sin(h*2)*.05),o[1].rotation.z=.2+(f?Math.abs(d)*.5:Math.sin(h*2)*.05)},c}function vg(){const i=new It,t=$(0,.45,0,i),e="#4fbf5a",n="#d4f08a";u(.48,.44,.66,e,0,.22,0,t),u(.36,.3,.05,n,0,.18,.33,t);for(const f of[-.2,.05])u(.1,.1,.12,"#ff9a3a",0,.48,f,t);const s=[];for(const[f,d]of[[-.16,.18],[.16,.18],[-.16,-.18],[.16,-.18]]){const p=$(f,.04,d,t);u(.14,.22,.14,e,0,-.1,0,p),s.push(p)}const a=$(0,.36,.34,t),o=.5;u(o,o,o,e,0,o/2,.02,a);const r=$(0,0,.02,a);rn(r,o,{mouth:"smile",eyeY:.6,mouthY:.18,pupil:"#2a4a0a"}),u(.3,.16,.14,e,0,.12,o/2+.08,a);for(const f of[-1,1]){u(.04,.04,.02,"#1a3a1a",f*.07,.16,o/2+.16,a);const d=u(.08,.2,.08,"#fff2c8",f*.14,o+.08,-.06,a);d.rotation.x=-.4}const l=[];for(const f of[-1,1]){const d=$(f*.22,.42,-.02,t);u(.5,.05,.36,"#3a9a4a",f*.25,0,0,d),u(.4,.04,.28,"#8ae07a",f*.3,-.03,-.04,d),l.push(d)}const c=$(0,.2,-.32,t);u(.2,.2,.3,e,0,0,-.12,c),u(.14,.14,.26,e,0,.06,-.36,c),u(.12,.12,.08,"#ff9a3a",0,.1,-.52,c);const h={root:i,rig:t,head:a,wings:l,tail:c,legs:s,fly:!0};return h.anim=f=>{t.position.y=.55+Math.sin(f*4)*.1,l[0].rotation.z=.3+Math.sin(f*16)*.6,l[1].rotation.z=-.3-Math.sin(f*16)*.6,c.rotation.y=Math.sin(f*5)*.4;for(const d of s)d.rotation.x=.3},h}const Zn=[{id:"dog",name:"Loyal Dog",desc:"Lunge bite with big knockback!",attack:"lunge",range:1.5,cd:1,dmg:10,speed:7.5,power:"Rapid lunges",colors:["#d9a04a","#f0d090"],build:pg},{id:"cat",name:"Star Cat",desc:"Pounces for lucky critical hits!",attack:"pounce",range:1.4,cd:.9,dmg:8,speed:8,power:"Every hit crits",colors:["#f0a040","#fbe0b8"],build:mg},{id:"golem",name:"Mini Golem",desc:"Ground THUMP hits everyone nearby!",attack:"thump",range:1.8,cd:1.6,dmg:9,speed:5.5,power:"Mega thump",colors:["#8d9289","#5aa03a"],build:gg},{id:"wisp",name:"Blaze Wisp",desc:"Throws flame orbs from range!",attack:"orb",range:7,cd:1.2,dmg:9,speed:6.5,power:"Triple orbs",colors:["#ff7a1a","#ffe060"],build:_g},{id:"penguin",name:"Frost Penguin",desc:"Snowballs slow enemies down!",attack:"snowball",range:7,cd:1.1,dmg:6,speed:6,power:"Freeze blast",colors:["#ffffff","#3ab0ff"],build:xg},{id:"dragon",name:"Baby Dragon",desc:"Short rainbow breath cone!",attack:"breath",range:3.2,cd:1.8,dmg:3,speed:7,power:"Mega rainbow",colors:["#4fbf5a","#d4f08a"],build:vg}];function De(i,t,e){const n=Math.sin(i*12.9898+t*78.233+e*37.719)*43758.5453;return n-Math.floor(n)}const Fa=new re,xc=new Es,vc=new M,Mc=new M;function os(i,{castShadow:t=!1,receiveShadow:e=!0}={}){var a;const n={};for(const o of i)(n[a=o.t]||(n[a]=[])).push(o);const s=new It;for(const[o,r]of Object.entries(n)){const l=o==="grass"?Zm():ct(o),c=new zr(Wr(1,1,1),l,r.length);r.forEach((h,f)=>{Fa.makeTranslation(h.x,h.y,h.z),c.setMatrixAt(f,Fa)}),c.castShadow=t,c.receiveShadow=e,s.add(c)}return s}function yh(i,{castShadow:t=!1}={}){const e=new ki({color:16777215}),n=new zr(Wr(1,1,1),e,Math.max(1,i.length)),s=new Nt;return i.forEach((a,o)=>{Mc.set(a.x,a.y,a.z),xc.setFromEuler(new mn(0,a.ry||0,0)),vc.set(a.sx,a.sy,a.sz),Fa.compose(Mc,xc,vc),n.setMatrixAt(o,Fa),n.setColorAt(o,s.set(a.c))}),n.castShadow=t,n.receiveShadow=!0,n}function Xr(i=!1){const t=new It;i?(u(.7,1.2,.7,ct("stoneBrick"),0,.6,0,t),u(.85,.2,.85,ct("mossStone"),0,1.3,0,t)):(u(.2,1.3,.2,ct("wood"),0,.65,0,t),u(.34,.2,.34,"#4a3a2a",0,1.35,0,t));const n=$(0,1.6,0,t),s=u(i?.4:.26,i?.4:.3,i?.4:.26,H("#ff8a1a",{glow:1.2,flat:!0}),0,0,0,n),a=u(i?.24:.14,i?.3:.2,i?.24:.14,H("#ffe060",{glow:1.3,flat:!0}),0,i?.22:.15,0,n);return s.castShadow=a.castShadow=!1,{group:t,flame:n}}function yc(i,t=1){const e=new It,n=2.6+Math.floor(i()*2)*.6;u(.7,n,.7,ct("wood"),0,n/2,0,e);const s=ct("leaves");u(2.8,1.6,2.8,s,0,n+.3,0,e),u(2,1,2,s,0,n+1.4,0,e),u(1,.7,1,s,.3,n+2.1,-.2,e);for(let a=0;a<4;a++){const o=i()*Math.PI*2;u(.8,.8,.8,s,Math.cos(o)*1.4,n+i()*.8,Math.sin(o)*1.4,e)}return i()<.5&&u(.25,.25,.25,"#ff4a5a",1.2,n-.2,.9,e),e.scale.setScalar(t),e}function qr(i){const t=new It,e=H("#ffffff",{flat:!0}),n=3+Math.floor(i()*4);for(let s=0;s<n;s++){const a=2+i()*3,o=1.5+i()*2.5,r=u(a,.8+i()*.8,o,e,(s-n/2)*1.6+i(),i()*.6,i()*1.5-.75,t);r.castShadow=!1}return t}function Mg(){const i=new It,t=ct("gold");u(2.4,1.2,1.5,t,0,.6,0,i);for(const s of[-.8,.8])u(.22,1.26,1.56,"#8a5a2a",s,.6,0,i);u(2.46,.14,1.56,"#8a5a2a",0,.1,0,i);const e=$(0,1.2,-.75,i);u(2.4,.55,1.5,t,0,.27,.75,e),u(2,.25,1.2,t,0,.62,.75,e);for(const s of[-.8,.8])u(.22,.86,1.56,"#8a5a2a",s,.4,.75,e);u(.4,.46,.14,"#e6ebef",0,-.05,1.52,e),u(.18,.18,.06,H("#ff3b5c",{glow:.8}),0,-.05,1.6,e);const n=u(2.2,.1,1.3,H("#fff2a0",{glow:2,flat:!0}),0,1.15,0,i);return n.visible=!1,{group:i,lid:e,glow:n}}function Yr(i,t,e="#cfeaff",n=45,s=110){i.background=t,i.fog=new kr(e,n,s)}function yg(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}function bg(i){const e=new mi(128,128),n=new Xe(34,1,.1,30),s=new Nr;s.add(new Wa("#ffffff","#8ab0d0",1.6));const a=new Xa("#fff4d8",2);a.position.set(3,5,6),s.add(a);const o=document.createElement("canvas");o.width=o.height=128;const r=o.getContext("2d"),l=new Uint8Array(16384*4),c={};function h(f,d,p,_,x){s.background=new Nt(p),s.add(d),n.position.set(..._),n.lookAt(...x),i.setRenderTarget(e),i.render(s,n),i.readRenderTargetPixels(e,0,0,128,128,l),i.setRenderTarget(null),s.remove(d);const g=r.createImageData(128,128);for(let m=0;m<128;m++){const E=(127-m)*128*4,R=m*128*4;g.data.set(l.subarray(E,E+512),R)}r.putImageData(g,0,0),c[f]=o.toDataURL("image/png")}for(const f of jn){const d=f.build();d.root.rotation.y=.25,h("hero:"+f.id,d.root,"#5eb8ff",[0,1.85,2.9],[0,1.48,0])}for(const f of Zn){const d=f.build();d.root.rotation.y=.35;const p=f.id==="wisp"||f.id==="dragon"?.9:.62;h("pet:"+f.id,d.root,"#ffd98a",[0,p+.55,2.35],[0,p,0])}return e.dispose(),c}class Sg{constructor(t,e,n){this.canvas=t,this.portraits=e,this.onStart=n,this.heroIdx=3,this.petIdx=0,this.islandId=1,this.time=0,this.active=!1,this.scene=new Nr,Yr(this.scene,Vr("#49a8ff","#dff4ff"),"#cfeaff",30,85),this.camera=new Xe(38,window.innerWidth/window.innerHeight,.5,120),this.camera.position.set(0,5.4,15.6),this.camera.lookAt(0,1.2,.3),this.scene.add(new Wa("#e4f5ff","#6a8a4a",1.45));const s=new Xa("#fff2d6",2.2);s.position.set(-8,16,12),s.castShadow=!0,s.shadow.mapSize.set(1024,1024);const a=s.shadow.camera;a.left=-14,a.right=14,a.top=12,a.bottom=-12,s.shadow.bias=-.001,this.scene.add(s),this.stage=new It,this.scene.add(this.stage),this._buildStage(),this._buildRoster(),this._bindUI(),this._updateSelection(!1)}_buildStage(){const t=yg(777),e=[];for(let s=-8;s<=8;s++)for(let a=-3;a<=0;a++){const o=Math.abs(s)===8;e.push({x:s,y:.5,z:a,t:o?"grass":a===0?"stoneBrick":"path"}),e.push({x:s,y:-.5,z:a,t:o?"dirt":"stoneBrick"}),Math.abs(s)<=7&&e.push({x:s,y:-1.5,z:a,t:"dirt"}),Math.abs(s)<=6&&a>=-2&&e.push({x:s,y:-2.5,z:a,t:"stone"}),Math.abs(s)<=4&&a===-1&&e.push({x:s,y:-3.5,z:a,t:"stone"})}for(let s=-7;s<=7;s++)for(let a=1;a<=4;a++){if(Math.abs(s)===7&&a===4)continue;const o=Math.abs(s)>=6||a===4;e.push({x:s,y:-.5,z:a,t:o?"grass":"mossStone"}),Math.abs(s)<=6&&a<=3&&e.push({x:s,y:-1.5,z:a,t:"dirt"}),Math.abs(s)<=5&&a<=2&&e.push({x:s,y:-2.5,z:a,t:"stone"})}this.stage.add(os(e,{castShadow:!1,receiveShadow:!0})),this.torches=[];for(const s of[-1,1]){const a=Xr(!0);a.group.position.set(s*7.8,1,.2),this.stage.add(a.group),this.torches.push({flame:a.flame,seed:s*3.1})}this.floaters=[];const n=[[-6.5,4.4,-1.5,"star"],[6.5,4.1,-1.2,"star"],[-7.2,2.8,.2,"heart"],[7.2,3,.4,"heart"],[-3.5,4.6,-2,"heart"],[4.2,4.8,-1.8,"star"]];for(const[s,a,o,r]of n){const l=new Ks({map:Gr(r),transparent:!0}),c=new Va(l);c.position.set(s,a,o),c.scale.setScalar(.55),this.stage.add(c),this.floaters.push({sp:c,baseY:a,phase:s+o})}this.clouds=[];for(let s=0;s<10;s++){const a=qr(t);a.position.set((t()-.5)*44,1+t()*8,-10-t()*18),a.userData.speed=.35+t()*.45,this.scene.add(a),this.clouds.push(a)}}_buildRoster(){this.heroSlots=[],this.petSlots=[],this.pickables=[];const t=2.4;jn.forEach((s,a)=>{const o=(a-(jn.length-1)/2)*t,r=-1.45,l=1,c=new It;c.position.set(o,l,r),u(1.5,.22,1.5,ct("stoneBrick"),0,.11,0,c);const h=new se({color:"#ffd93b",transparent:!0,opacity:0,side:_e}),f=new zt(new on(.85,1.06,28),h);f.rotation.x=-Math.PI/2,f.position.y=.24,c.add(f),this.stage.add(c);const d=s.build(oe.getEquippedShopWeapon(),oe.getEquippedArmor());d.root.position.set(o,l+.22,r),this.stage.add(d.root);const p=new zt(new Ue(1.7,2.7,1.7),new se({visible:!1}));p.position.set(o,l+1.35,r),p.userData={row:"hero",index:a},this.stage.add(p),this.pickables.push(p),this.heroSlots.push({def:s,model:d,ped:c,ring:f,ringMat:h,baseY:l+.22,x:o,z:r})});const e=2.15,n=["#e0c286","#f2a944","#9aa096","#ff8a3a","#bfe8ff","#7ac74f"];Zn.forEach((s,a)=>{const o=(a-(Zn.length-1)/2)*e,r=2.35,l=0,c=new It;c.position.set(o,l,r),u(1.4,.26,1.4,H(n[a]),0,.13,0,c);const h=new se({color:"#6be4ff",transparent:!0,opacity:0,side:_e}),f=new zt(new on(.76,.96,28),h);f.rotation.x=-Math.PI/2,f.position.y=.28,c.add(f),this.stage.add(c);const d=s.build();d.root.position.set(o,l+.26,r),this.stage.add(d.root);const p=new zt(new Ue(1.5,1.9,1.5),new se({visible:!1}));p.position.set(o,l+.95,r),p.userData={row:"pet",index:a},this.stage.add(p),this.pickables.push(p),this.petSlots.push({def:s,model:d,ped:c,ring:f,ringMat:h,baseY:l+.26,x:o,z:r})}),this.heroGlow=new cc("#ffe79a",10,6),this.stage.add(this.heroGlow),this.petGlow=new cc("#8ceaff",8,5),this.stage.add(this.petGlow)}_bindUI(){this.ui=document.getElementById("select-ui"),this.labelsEl=document.getElementById("select-labels"),this.heroCard=document.getElementById("hero-card"),this.petCard=document.getElementById("pet-card"),this.startBtn=document.getElementById("start-btn"),this.labelsEl.innerHTML="",this.labelEls=[];for(const[t,e]of[["hero",this.heroSlots],["pet",this.petSlots]])e.forEach((n,s)=>{const a=document.createElement("button");a.className="stage-tag",a.type="button",a.innerHTML=`<span>${n.def.name}</span>${n.def.tag?`<small>(${n.def.tag})</small>`:""}`,a.addEventListener("click",()=>{tt.unlock(),t==="hero"?this.heroIdx=s:this.petIdx=s,this._updateSelection(!0)}),this.labelsEl.appendChild(a),this.labelEls.push({el:a,row:t,idx:s,slot:n})});this.ui.querySelectorAll(".arrow").forEach(t=>{t.addEventListener("click",()=>{tt.unlock();const e=t.dataset.row,n=Number(t.dataset.dir);e==="hero"?this.heroIdx=(this.heroIdx+n+jn.length)%jn.length:this.petIdx=(this.petIdx+n+Zn.length)%Zn.length,this._updateSelection(!0)})}),this.islandPills=Array.from(document.querySelectorAll("#island-bar .island-pill")),this.islandPills.forEach(t=>{t.addEventListener("click",()=>{tt.unlock();const e=Number(t.dataset.island);if(t.classList.contains("locked")){tt.play("hurt"),t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake");return}this.setIsland(e,!0)})}),this.startBtn.addEventListener("click",()=>{tt.unlock(),tt.play("wave"),this.onStart(jn[this.heroIdx],Zn[this.petIdx],this.islandId)}),this.raycaster=new uh,this.pointer=new Bt,this._onPointerDown=t=>{if(!this.active)return;const e=this.canvas.getBoundingClientRect();this.pointer.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.raycaster.setFromCamera(this.pointer,this.camera);const n=this.raycaster.intersectObjects(this.pickables,!1);if(n.length>0){tt.unlock();const{row:s,index:a}=n[0].object.userData;s==="hero"?this.heroIdx=a:this.petIdx=a,this._updateSelection(!0)}},this.canvas.addEventListener("pointerdown",this._onPointerDown)}_updateSelection(t=!0){t&&tt.play("click");const e=jn[this.heroIdx],n=Zn[this.petIdx];this.heroCard.querySelector(".pick-portrait").src=this.portraits["hero:"+e.id],this.heroCard.querySelector(".pick-name").textContent=e.name+(e.tag?` (${e.tag})`:""),this.heroCard.querySelector(".pick-desc").textContent=e.desc,this.heroCard.querySelector(".pick-super").textContent=`★ Super: ${e.superName}`,this.petCard.querySelector(".pick-portrait").src=this.portraits["pet:"+n.id],this.petCard.querySelector(".pick-name").textContent=n.name,this.petCard.querySelector(".pick-desc").textContent=n.desc,this.petCard.querySelector(".pick-super").textContent=`⚡ Boost: ${n.power}`;const s=this.heroSlots[this.heroIdx],a=this.petSlots[this.petIdx];this.heroGlow.position.set(s.x,s.baseY+1.8,s.z+.8),this.petGlow.position.set(a.x,a.baseY+1.2,a.z+.8);for(const o of this.labelEls){const r=o.row==="hero"&&o.idx===this.heroIdx||o.row==="pet"&&o.idx===this.petIdx;o.el.classList.toggle("selected",r)}}refreshHeroGear(t){const e=this.heroSlots.find(a=>a.def.id===t);if(!e)return;const n=e.model.root.rotation.y,s=e.model.root.scale.clone();this.stage.remove(e.model.root),e.model=e.def.build(oe.getEquippedShopWeapon(),oe.getEquippedArmor()),e.model.root.position.set(e.x,e.baseY,e.z),e.model.root.rotation.y=n,e.model.root.scale.copy(s),this.stage.add(e.model.root),this._updateSelection(!1)}refreshAllGear(){for(const t of this.heroSlots)this.refreshHeroGear(t.def.id)}get selectedHeroId(){return jn[this.heroIdx].id}setIsland(t,e=!1){this.islandId=t,e&&tt.play("click"),this.islandPills&&this.islandPills.forEach(n=>n.classList.toggle("active",Number(n.dataset.island)===t))}show(){this.active=!0,this.ui.classList.remove("hidden"),this.resize(window.innerWidth,window.innerHeight)}hide(){this.active=!1,this.ui.classList.add("hidden")}resize(t,e){const n=t/Math.max(1,e);this.camera.aspect=n;const s=n<1.15?1.15/Math.max(.5,n):1;this.camera.fov=Math.min(58,36+(s-1)*14),this.camDist=14.8*Math.min(1.55,.88+s*.16),this.camera.updateProjectionMatrix()}update(t){this.time+=t;const e=this.time,n=Math.sin(e*.35)*.14,s=this.camDist||15.2,a=this.camera.aspect<1.15?(this.heroSlots[this.heroIdx].x+this.petSlots[this.petIdx].x)*.32:0;this.panX=(this.panX??0)+(a-(this.panX??0))*Math.min(1,t*6),this.camera.position.set(this.panX+Math.sin(n)*s,5.1+Math.sin(e*.5)*.2,Math.cos(n)*s),this.camera.lookAt(this.panX,1.1,.25),this.heroSlots.forEach((c,h)=>{const f=h===this.heroIdx;Un(c.model,e+h*.7,f),c.model.armorAnim&&c.model.armorAnim(t,e+h*.7,f,null),c.model.weaponAnim&&c.model.weaponAnim(t),f?(c.model.root.rotation.y+=t*1.15,c.model.root.scale.lerp(new M(1.16,1.16,1.16),Math.min(1,t*8)),c.ringMat.opacity=.85+Math.sin(e*6)*.15,c.ring.rotation.z=e*1.2):(c.model.root.rotation.y+=(0-c.model.root.rotation.y)*Math.min(1,t*6),c.model.root.scale.lerp(new M(.95,.95,.95),Math.min(1,t*8)),c.ringMat.opacity=0)}),this.petSlots.forEach((c,h)=>{const f=h===this.petIdx;c.model.anim(e+h*.9,f),f?(c.model.root.rotation.y+=t*1.3,c.model.root.scale.lerp(new M(1.18,1.18,1.18),Math.min(1,t*8)),c.ringMat.opacity=.85+Math.sin(e*6)*.15,c.ring.rotation.z=-e*1.4):(c.model.root.rotation.y+=(0-c.model.root.rotation.y)*Math.min(1,t*6),c.model.root.scale.lerp(new M(.94,.94,.94),Math.min(1,t*8)),c.ringMat.opacity=0)});for(const c of this.torches){const h=1+Math.sin(e*14+c.seed)*.14;c.flame.scale.set(h,1+(h-1)*2,h)}for(const c of this.floaters)c.sp.position.y=c.baseY+Math.sin(e*2.3+c.phase)*.22;for(const c of this.clouds)c.position.x+=c.userData.speed*t,c.position.x>26&&(c.position.x=-26);const o=window.innerWidth,r=window.innerHeight,l=new M;for(const c of this.labelEls){const h=c.slot;l.set(h.x,h.baseY-.12,h.z+.82),l.project(this.camera);const f=(l.x*.5+.5)*o,d=(-l.y*.5+.5)*r;c.el.style.transform=`translate(-50%, -50%) translate(${f.toFixed(1)}px, ${d.toFixed(1)}px)`}}}function wg(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}const je={x:0,z:-3},ke={x:0,z:-44},sn={x:0,z:-86};function qn(i,t,e,n,s,a=0,o=1){const r=(i-e)/1.15,l=t-n,c=Math.atan2(l,r),h=s+2.2*Math.sin(c*3+o)+1.2*Math.sin(c*5+o*2)-a;return Math.hypot(r,l)<h}function bc(i,t){return Math.abs(i)<=3&&t>=12&&t<=22}function Eg(i,t){return Math.abs(i)<=4&&t<=-18&&t>=-30}function Tg(i,t){return Math.abs(i)<=4&&t<=-58&&t>=-71}function Ag(i,{mobile:t=!1}={}){const e=wg(1337),n=new It;i.add(n),Yr(i,Vr("#4fa8ff","#dff4ff"),"#d6efff",75,195);const s=new Wa("#d8f0ff","#6a8a4a",1.45);i.add(s);const a=new Xa("#fff1d6",2.4);a.position.set(-14,30,12),a.target.position.set(0,0,-2),a.castShadow=!0,a.shadow.mapSize.set(t?1024:2048,t?1024:2048);const o=a.shadow.camera;o.left=-32,o.right=32,o.top=32,o.bottom=-32,o.near=1,o.far=90,a.shadow.bias=-8e-4,a.shadow.normalBias=.03,i.add(a,a.target);const r=new Set,l=new Set,c=[],h=[],f=(T,U)=>T+","+U;for(let T=-28;T<=28;T++)for(let U=-108;U<=24;U++){const X=qn(T,U,je.x,je.z,19,0,1),Q=qn(T,U,ke.x,ke.z,17.5,0,2.7),ot=qn(T,U,sn.x,sn.z,18.5,0,4.3),Lt=bc(T,U),K=Eg(T,U),et=Tg(T,U);if(!X&&!Q&&!ot&&!Lt&&!K&&!et)continue;r.add(f(T,U));const ht=Math.hypot(T-je.x,U-je.z),ft=Math.hypot(T-ke.x,U-ke.z),wt=Math.hypot(T-sn.x,U-sn.z);let Rt="grass";const Wt=K||et||Lt||ht<9||ft<9.5||wt<11.2||Math.abs(T)<=2&&U<=22&&U>=-98||Math.abs(U-je.z)<=1&&Math.abs(T)<16||Math.abs(U-ke.z)<=1&&Math.abs(T)<15||Math.abs(U-sn.z)<=1&&Math.abs(T)<16;K||et?(Rt=Math.abs(T)===4?"stoneBrick":De(T,2,U)<.25?"mossStone":"path",l.add(f(T,U))):Wt&&De(T,0,U)>.05&&(ot&&Math.abs(wt-9.8)<.95?Rt="gold":Q&&Math.abs(ft-8.2)<.85?Rt="metal":Rt=De(T,1,U)<.28?"mossStone":"path",l.add(f(T,U))),c.push({x:T,y:-.5,z:U,t:Rt});const fe=X||Q||ot,qt=fe?7:2;for(let Xt=1;Xt<=qt;Xt++){let z=!1;if(X?z=qn(T,U,je.x,je.z,19,Xt*2.5+De(T,Xt,U)*1.6,1):Q?z=qn(T,U,ke.x,ke.z,17.5,Xt*2.5+De(T,Xt,U)*1.6,2.7):ot?z=qn(T,U,sn.x,sn.z,18.5,Xt*2.5+De(T,Xt,U)*1.6,4.3):z=Xt<=(K||et?1:2),!z)break;const qe=K||et?"stoneBrick":Xt===1||Xt<4&&De(T,Xt,U)<.5?"dirt":"stone";c.push({x:T,y:-.5-Xt,z:U,t:qe})}if(fe&&De(T,5,U)<.14&&(X&&!qn(T,U,je.x,je.z,19,1.4,1)||Q&&!qn(T,U,ke.x,ke.z,17.5,1.4,2.7)||ot&&!qn(T,U,sn.x,sn.z,18.5,1.4,4.3))){const z=1.4+De(T,6,U)*3.2;h.push({x:T,y:-1-z/2,z:U,sx:.16,sy:z,sz:.16,c:"#3f8a2f"})}}n.add(os(c));const d=[],p=[];for(let T=0;T<8;T++){const U=T/8*Math.PI*2+.39,X=Math.round(je.x+Math.cos(U)*12.2),Q=Math.round(je.z+Math.sin(U)*12.2);if(Math.abs(X)<=4||Math.abs(Q-je.z)<=2)continue;const ot=1+Math.floor(De(T,2,3)*3);for(let Lt=0;Lt<ot;Lt++)p.push({x:X,y:.5+Lt,z:Q,t:Lt===ot-1?"mossStone":"stoneBrick"});d.push({x:X,z:Q,r:.72})}for(const T of[-3,3]){for(let U=0;U<4;U++)p.push({x:T,y:.5+U,z:17,t:U===1?"mossStone":"stoneBrick"});d.push({x:T,z:17,r:.7})}for(let T=-3;T<=3;T++)p.push({x:T,y:4.5,z:17,t:"stoneBrick"});u(2,1.1,.06,"#d65a1e",0,3.4,17.45,n).castShadow=!1,u(.6,.6,.07,"#f4b956",0,3.45,17.47,n).castShadow=!1;for(const T of[-20,-28,-60,-68])for(const U of[-4,4])p.push({x:U,y:.5,z:T,t:"stoneBrick"}),p.push({x:U,y:1.5,z:T,t:T<-50?"gold":"mossStone"}),d.push({x:U,z:T,r:.6});for(const[T,U]of[[-30,"#3668c4"],[-71,"#6a38b8"]]){for(const X of[-4,4]){for(let Q=0;Q<4;Q++)p.push({x:X,y:.5+Q,z:T,t:Q===3?"gold":"stoneBrick"});d.push({x:X,z:T,r:.7})}for(let X=-4;X<=4;X++)p.push({x:X,y:4.5,z:T,t:T<-50?"gold":"stoneBrick"});u(2.4,1.2,.08,U,0,3.4,T+.45,n).castShadow=!1,u(.7,.7,.1,"#ffd93b",0,3.45,T+.48,n).castShadow=!1}for(let T=0;T<8;T++){const U=T/8*Math.PI*2+.39,X=Math.round(ke.x+Math.cos(U)*12.2),Q=Math.round(ke.z+Math.sin(U)*12.2);if(!(Math.abs(X)<=4||Math.abs(Q-ke.z)<=2)){for(let ot=0;ot<2;ot++)p.push({x:X,y:.5+ot,z:Q,t:ot===1?"metal":"stoneBrick"});d.push({x:X,z:Q,r:.72})}}const _=[];for(const[T,U,X]of[[-6,ke.z-3.5,2],[6.2,ke.z+3.5,1.8],[0,ke.z,2.8]]){const Q=new It;Q.position.set(T,.03,U);for(let ot=0;ot<3;ot++){const Lt=u(X,.06,X,ot%2?"#b88830":"#d8a642",0,0,0,Q);Lt.rotation.y=ot*Math.PI/6,Lt.castShadow=!1}u(X*.4,.08,X*.4,"#4a4e5a",0,.01,0,Q).castShadow=!1,n.add(Q),_.push(Q)}for(let T=0;T<8;T++){const U=T/8*Math.PI*2+.39,X=Math.round(sn.x+Math.cos(U)*13.5),Q=Math.round(sn.z+Math.sin(U)*13.5);if(!(Math.abs(X)<=4)){for(let ot=0;ot<3;ot++)p.push({x:X,y:.5+ot,z:Q,t:ot===2?"gold":"stoneBrick"});d.push({x:X,z:Q,r:.72})}}n.add(os(p,{castShadow:!0}));const x=[[-16,-9],[16,-9],[-14,9],[15,8],[-19,-2],[19,-3],[-12,13],[12,13],[-15,-38],[15,-38],[-16,-50],[16,-50],[-13,-34],[13,-54],[-17,-80],[17,-80],[-17,-92],[17,-92],[-10,-99],[10,-99],[0,-101]];for(const[T,U]of x){if(!r.has(f(T,U))||l.has(f(T,U)))continue;const X=yc(e,1+e()*.25);X.position.set(T,0,U),X.rotation.y=Math.floor(e()*4)*(Math.PI/2),n.add(X),d.push({x:T,z:U,r:.8})}const g=[],m=[[-3.5,13,!1],[3.5,13,!1],[-8.5,-11,!1],[8.5,-11,!1],[-9,4,!1],[9,4,!1],[-3.6,-24,!1],[3.6,-24,!1],[-9,-37,!0],[9,-37,!0],[-9,-51,!0],[9,-51,!0],[-3.6,-64,!1],[3.6,-64,!1],[-10,-77,!0],[10,-77,!0],[-10,-95,!0],[10,-95,!0]];for(const[T,U,X]of m){const Q=Xr(X);Q.group.position.set(T,0,U),n.add(Q.group),d.push({x:T,z:U,r:X?.45:.32}),g.push({flame:Q.flame,seed:e()*10})}const E=["#ff4f6b","#ffd93b","#ff8af0","#6bbcff","#ffffff","#ff9a3b"],R=(T,U)=>d.some(X=>Math.hypot(X.x-T,X.z-U)<X.r+.5);for(let T=0;T<1100;T++){const U=Math.round((e()-.5)*52),X=Math.round(-106+e()*128);if(!r.has(f(U,X))||l.has(f(U,X))||bc(U,X))continue;const Q=U+(e()-.5)*.7,ot=X+(e()-.5)*.7;if(R(Q,ot))continue;const Lt=e();if(Lt<.34){const K=E[Math.floor(e()*E.length)];h.push({x:Q,y:.15,z:ot,sx:.06,sy:.3,sz:.06,c:"#3a8a2a"}),h.push({x:Q,y:.34,z:ot,sx:.18,sy:.12,sz:.18,c:K,ry:e()}),h.push({x:Q,y:.34,z:ot,sx:.08,sy:.13,sz:.08,c:"#ffe14d"})}else if(Lt<.9)for(let K=0;K<2;K++){const et=.18+e()*.22;h.push({x:Q+(e()-.5)*.28,y:et/2,z:ot+(e()-.5)*.28,sx:.08,sy:et,sz:.08,c:e()<.5?"#4caf3f":"#6fcf44"})}else h.push({x:Q,y:.12,z:ot,sx:.08,sy:.24,sz:.08,c:"#f4efe1"}),h.push({x:Q,y:.28,z:ot,sx:.28,sy:.12,sz:.28,c:"#e83a3a"})}n.add(yh(h));const w=[[-46,-6,-12],[48,-8,-42],[-45,-7,-76],[46,-5,-92],[0,-10,-128]];for(const[T,U,X]of w){const Q=[];for(let K=-4;K<=4;K++)for(let et=-4;et<=4;et++)if(!(Math.hypot(K,et)>4.2)){Q.push({x:K,y:-.5,z:et,t:"grass"});for(let ht=1;ht<5;ht++)Math.hypot(K,et)<4.2-ht&&Q.push({x:K,y:-.5-ht,z:et,t:ht===1?"dirt":"stone"})}const ot=os(Q,{receiveShadow:!1});ot.position.set(T,U,X);const Lt=yc(e,.95);Lt.position.set(1,0,-1),ot.add(Lt),n.add(ot)}const B=[];for(let T=0;T<24;T++){const U=qr(e);U.position.set((e()-.5)*110,-14+e()*8,-115+e()*140),U.userData.speed=.4+e()*.6,n.add(U),B.push(U)}const L=(T,U)=>r.has(f(Math.round(T),Math.round(U))),D=(T,U,X)=>{for(const Q of d)if(Math.hypot(Q.x-T,Q.z-U)<Q.r+X)return!0;return!1},k=(T,U,X=.4)=>L(T-X,U-X)&&L(T+X,U-X)&&L(T-X,U+X)&&L(T+X,U+X),S=T=>T.filter(([U,X])=>k(U,X,.7)&&!D(U,X,.7)).map(([U,X])=>new M(U,0,X)),y=[{name:"ZONE 1 · MOSSY RUINS",center:new M(je.x,0,je.z),checkpoint:new M(0,0,19),bossSpawn:new M(0,0,-6),spawns:S([[-9,-11],[9,-11],[-12,-3],[12,-3],[0,-13],[-10,4],[10,4],[-5,-9],[5,-9]])},{name:"ZONE 2 · CLOCKWORK COURTYARD",center:new M(ke.x,0,ke.z),checkpoint:new M(0,0,-25),bossSpawn:new M(0,0,-47),spawns:S([[-9,-39],[9,-39],[-11,-45],[11,-45],[-8,-51],[8,-51],[0,-52],[-6,-44],[6,-44]])},{name:"ZONE 3 · SUN CROWN ARENA",center:new M(sn.x,0,sn.z),checkpoint:new M(0,0,-65),bossSpawn:new M(0,0,-89),spawns:S([[-10,-81],[10,-81],[-12,-87],[12,-87],[-9,-93],[9,-93],[0,-94]])}],P=[{zMin:-31,zMax:-17,centerX:0},{zMin:-72,zMax:-57,centerX:0}];let q=!1;const C=new It;C.visible=!1;const I=[];for(let T=-104;T>=-118;T--)for(let U=-3;U<=3;U++)I.push({x:U,y:-.5,z:T,t:Math.abs(U)===3?"cyanCrystal":"mossyCrypt"});C.add(os(I));const V=new se({color:"#4cf8ff",transparent:!0,opacity:.78,side:_e}),G=new zt(new on(1.5,2.3,32),V);G.rotation.x=-Math.PI/2,G.position.set(0,.14,-115),C.add(G);for(const T of[-3,3])u(.9,3.6,.9,ct("mossyCrypt"),T,1.8,-116,C),u(.5,.8,.5,H("#4cf8ff",{glow:1.4}),T,4,-116,C);u(7.2,.9,.9,ct("mossyCrypt"),0,4,-116,C),n.add(C);const Z=()=>{if(!q){q=!0,C.visible=!0;for(let T=-104;T>=-118;T--)for(let U=-3;U<=3;U++)r.add(f(U,T))}};return{id:1,title:"ISLAND 1/6 - MOSSY RUINS",root:n,colliders:d,walkable:k,isLand:L,isWater:()=>!1,hitsCollider:D,entrance:y[0].checkpoint.clone(),zones:y,bridges:P,spawnPoints:y[0].spawns,bossSpawn:y[0].bossSpawn,chestPos:y[2].center.clone(),bounds:{minX:-28,maxX:28,minZ:-110,maxZ:26},unlockNextBridge:Z,isOnNextPortal:T=>q&&T.z<=-112&&Math.abs(T.x)<=3.5,update(T,U,X=null){q&&(G.rotation.z=U*1.4,G.scale.setScalar(1+Math.sin(U*5)*.12)),X&&(a.target.position.set(X.x,0,X.z),a.position.set(X.x-14,30,X.z+12),a.target.updateMatrixWorld());for(const Q of g){const ot=1+Math.sin(U*13+Q.seed)*.12+Math.sin(U*7.3+Q.seed*2)*.08;Q.flame.scale.set(ot,1+(ot-1)*2,ot)}for(let Q=0;Q<_.length;Q++)_[Q].rotation.y+=T*(Q%2===0?.55:-.75);for(const Q of B)Q.position.x+=Q.userData.speed*T,Q.position.x>65&&(Q.position.x=-65)}}}function Rg(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}const Se={x:0,z:-4,r:20,seed:.6},we={x:0,z:-53,r:19,seed:2.1},xe={x:0,z:-103,r:21,seed:4},Vs=[Se,we,xe];function Ve(i,t,e,n=0){const s=(i-e.x)/1.12,a=t-e.z,o=Math.atan2(a,s),r=e.r+1.6*Math.sin(o*4+e.seed)+1*Math.cos(o*6-e.seed)-n;return Math.hypot(s,a)<r}function Sc(i,t){return Math.abs(i)<=4&&t>=14&&t<=27}function Cg(i,t){return Math.abs(i)<=4&&t<=-22&&t>=-36}function Pg(i,t){return Math.abs(i)<=4&&t<=-70&&t>=-84}function wc(i,t){if(Math.abs(i)<=3)return!1;for(const e of Vs){if(!Ve(i,t,e,.8))continue;if(Math.hypot(i-e.x,t-e.z)<6.8)return!1;const s=t-e.z,a=Math.abs(s)<=2&&Math.abs(i)>=7,o=Math.abs(i+11)<=2&&Math.abs(s)<=13,r=Math.abs(i-11)<=2&&Math.abs(s)<=13;if(!a&&!o&&!r)continue;const l=Math.abs(i)%4===0&&Math.abs(s)<=1,c=Math.abs(s)%5===0&&(Math.abs(i+11)<=1||Math.abs(i-11)<=1);return!(l||c)}return!1}function Ec(i,t=1){const e=new It,n=H("#4cf2ff",{glow:1.1}),s=H("#a8fcff",{glow:1.4}),a=4+Math.floor(i()*3);for(let o=0;o<a;o++){const r=o/a*Math.PI*2+i()*.4,l=(.9+i()*1.4)*t,c=(.28+i()*.22)*t,h=u(c,l,c,o%2===0?n:s,Math.cos(r)*.32*t,l*.45,Math.sin(r)*.32*t,e);h.rotation.z=-Math.cos(r)*(.18+i()*.2),h.rotation.x=Math.sin(r)*(.18+i()*.2),h.rotation.y=i()*Math.PI}return e}function Tc(i=5,t=4,e=!1,n=!1){const s=new It,a=ct("cryptStone"),o=ct("mossyCrypt"),r=Math.floor(i/2);for(let l=0;l<t;l++)u(1,1,1,l%2===0?o:a,-r,.5+l,0,s),(!e||l<t-1)&&u(1,1,1,l%2===1?o:a,r,.5+l,0,s);for(let l=-r;l<=r;l++){if(e&&l>=r-1)continue;const c=n&&Math.abs(l)<=1?ct("cyanCrystal"):(l+r)%2===0?o:a;u(1,1,1,c,l,.5+t,0,s)}return u(.24,1.3,.16,"#4fa044",-r+.45,t-.5,.55,s),u(.22,.9,.16,"#5ab84c",-.4,t-.1,.55,s),s}function Lg(i,{mobile:t=!1}={}){const e=Rg(2026),n=new It;i.add(n),Yr(i,Vr("#3b8ed6","#a8ebff"),"#9ce2fa",80,215);const s=new Wa("#c8f6ff","#3a6c68",1.45);i.add(s);const a=new Xa("#e8f8ff",2.25);a.position.set(-14,30,14),a.target.position.set(0,0,Se.z),a.castShadow=!0,a.shadow.mapSize.set(t?1024:2048,t?1024:2048);const o=a.shadow.camera;o.left=-34,o.right=34,o.top=34,o.bottom=-34,o.near=1,o.far=95,a.shadow.bias=-8e-4,a.shadow.normalBias=.03,i.add(a,a.target);const r=new Set,l=new Set,c=[],h=[],f=(C,I)=>C+","+I;for(let C=-26;C<=26;C++)for(let I=-128;I<=28;I++){const V=Ve(C,I,Se),G=Ve(C,I,we),Z=Ve(C,I,xe),T=Sc(C,I),U=Cg(C,I),X=Pg(C,I);if(!V&&!G&&!Z&&!T&&!U&&!X)continue;r.add(f(C,I));const Q=T||U||X,ot=V||G||Z,Lt=ot&&!Q&&wc(C,I);if(Lt)l.add(f(C,I)),c.push({x:C,y:-.78,z:I,t:"turquoiseWater"}),c.push({x:C,y:-1.5,z:I,t:"cryptStone"});else{const et=Math.hypot(C-Se.x,I-Se.z),ht=Math.hypot(C-we.x,I-we.z),ft=Math.hypot(C-xe.x,I-xe.z);let wt="cryptStone";Q?wt=Math.abs(C)===4?"mossyCrypt":Math.abs(C)===0&&Math.abs(I)%3===0?"cyanCrystal":"cryptStone":V&&Math.abs(et-6.4)<.85||G&&Math.abs(ht-6.6)<.85||Z&&Math.abs(ft-8.2)<.95?wt=De(C,2,I)<.65?"cyanCrystal":"mossyCrypt":De(C,1,I)<.42?wt="mossyCrypt":(V&&!Ve(C,I,Se,2.2)||G&&!Ve(C,I,we,2.2)||Z&&!Ve(C,I,xe,2.2))&&De(C,3,I)<.55&&(wt="grass"),c.push({x:C,y:-.5,z:I,t:wt})}const K=ot?5:2;for(let et=Lt?2:1;et<=K;et++){let ht=!1;if(V?ht=Ve(C,I,Se,et*3.4+De(C,et,I)*1.4):G?ht=Ve(C,I,we,et*3.4+De(C,et,I)*1.4):Z?ht=Ve(C,I,xe,et*3.4+De(C,et,I)*1.4):ht=et<=1,!ht)break;c.push({x:C,y:-.5-et,z:I,t:et===1?"dirt":"cryptStone"})}if(ot&&De(C,5,I)<.13&&(V&&!Ve(C,I,Se,1.4)||G&&!Ve(C,I,we,1.4)||Z&&!Ve(C,I,xe,1.4))){const ht=1.4+De(C,6,I)*3.2;h.push({x:C,y:-1-ht/2,z:I,sx:.16,sy:ht,sz:.16,c:"#3f8a42"})}}n.add(os(c));const d=[],p=new se({color:"#54e8f8",transparent:!0,opacity:.78}),_=new se({color:"#e0ffff",transparent:!0,opacity:.88}),x=[[-21.8,Se.z,4.2,0],[21.8,Se.z,4.2,0],[-20.8,we.z,4.2,0],[20.8,we.z,4.2,0],[-22.8,xe.z,4.6,0],[22.8,xe.z,4.6,0],[-11,xe.z-19.5,4,Math.PI/2],[11,xe.z-19.5,4,Math.PI/2]];for(const[C,I,V,G]of x){const Z=$(C,-.4,I,n);Z.rotation.y=G;const T=new zt(new Ue(.42,13,V),p);T.position.y=-6.5,Z.add(T);const U=new zt(new Ue(.56,.35,V+.2),_);U.position.y=-.15,Z.add(U);const X=[];for(let Q=0;Q<4;Q++){const ot=new zt(new Ue(.5,1.4+e()*1.2,.45),_);ot.position.set(0,-e()*12,(e()-.5)*(V-.8)),Z.add(ot),X.push({m:ot,speed:5.5+e()*3.5})}d.push({strips:X})}const g=[];for(const[C,I]of[[16,!1],[-35,!0],[-83,!0]]){const V=Tc(9,4,!1,I);V.position.set(0,0,C),n.add(V),g.push({x:-4,z:C,r:.7},{x:4,z:C,r:.7})}for(const C of Vs)for(const[I,V,G,Z]of[[-15,-12,.5,!0],[15,-12,-.5,!1],[-15,9,-.4,!1],[15,9,.4,!0]]){const T=C.x+I,U=C.z+V;if(!Ve(T,U,C,2))continue;const X=Tc(5,4,Z,C===xe);X.position.set(T,0,U),X.rotation.y=G,n.add(X);const Q=Math.cos(G)*2,ot=-Math.sin(G)*2;g.push({x:T-Q,z:U-ot,r:.7},{x:T+Q,z:U+ot,r:.7})}for(const C of Vs){const I=[[-8,-11,1.2],[8,-11,1.2],[-8,8,1.15],[8,8,1.15],[-16,-4,1.35],[16,-4,1.35]];for(const[V,G,Z]of I){const T=C.x+V,U=C.z+G;if(!Ve(T,U,C,1.5)||wc(Math.round(T),Math.round(U)))continue;const X=Ec(e,Z*(C===xe?1.18:1));X.position.set(T,0,U),n.add(X),g.push({x:T,z:U,r:.75*Z})}}const m=[],E=[[-3.6,22,!1],[3.6,22,!1],[-3.6,-29,!1],[3.6,-29,!1],[-3.6,-77,!1],[3.6,-77,!1]];for(const C of Vs)E.push([-7,C.z+5,!0],[7,C.z+5,!0],[-7,C.z-5,!0],[7,C.z-5,!0]);for(const[C,I,V]of E){const G=Xr(V);G.group.position.set(C,0,I),n.add(G.group),g.push({x:C,z:I,r:V?.45:.32}),m.push({flame:G.flame,seed:e()*10})}const R=(C,I)=>g.some(V=>Math.hypot(V.x-C,V.z-I)<V.r+.5);for(let C=0;C<650;C++){const I=Math.round((e()-.5)*46),V=Math.round(-124+e()*144);if(!r.has(f(I,V))||l.has(f(I,V))||Sc(I,V))continue;const G=I+(e()-.5)*.65,Z=V+(e()-.5)*.65;if(!R(G,Z))if(e()<.76){const T=.16+e()*.22;h.push({x:G,y:T/2,z:Z,sx:.12,sy:T,sz:.12,c:e()<.5?"#4ca848":"#64bf58"})}else h.push({x:G,y:.14,z:Z,sx:.14,sy:.28,sz:.14,c:"#54f0ff",ry:e()*3})}n.add(yh(h));const w=[];for(const C of Vs)for(const[I,V,G]of[[-29,-1,5],[29,-2,-6],[-26,0,-14],[27,-1,10]]){const Z=new It;if(u(2.2,1.2,2.2,ct("mossyCrypt"),0,0,0,Z),u(1.5,1,1.5,ct("dirt"),0,-1,0,Z),e()<.55){const T=Ec(e,.65);T.position.y=.6,Z.add(T)}Z.position.set(C.x+I,V,C.z+G),n.add(Z),w.push({g:Z,baseY:V,phase:e()*6})}const B=[];for(let C=0;C<24;C++){const I=qr(e);I.position.set((e()-.5)*120,-14+e()*7.5,-135+e()*165),I.userData.speed=.35+e()*.55,n.add(I),B.push(I)}const L=(C,I)=>r.has(f(Math.round(C),Math.round(I))),D=(C,I)=>l.has(f(Math.round(C),Math.round(I))),k=(C,I,V)=>{for(const G of g)if(Math.hypot(G.x-C,G.z-I)<G.r+V)return!0;return!1},S=(C,I,V=.4)=>L(C-V,I-V)&&L(C+V,I-V)&&L(C-V,I+V)&&L(C+V,I+V),y=C=>C.filter(([I,V])=>S(I,V,.7)&&!k(I,V,.7)).map(([I,V])=>new M(I,0,V)),P=[{name:"SUNKEN CRYPT · TIDEPOOL COURTYARD",center:new M(Se.x,0,Se.z),checkpoint:new M(0,0,23),bossSpawn:new M(0,0,Se.z-4),spawns:y([[-10,Se.z-9],[10,Se.z-9],[-13,Se.z],[13,Se.z],[-9,Se.z+7],[9,Se.z+7],[0,Se.z-12]])},{name:"SUNKEN CRYPT · CRYSTAL SANCTUM",center:new M(we.x,0,we.z),checkpoint:new M(0,0,-29),bossSpawn:new M(0,0,we.z-4),spawns:y([[-10,we.z-9],[10,we.z-9],[-13,we.z],[13,we.z],[-9,we.z+7],[9,we.z+7],[0,we.z-12]])},{name:"SUNKEN CRYPT · TITAN'S ABYSS",center:new M(xe.x,0,xe.z),checkpoint:new M(0,0,-77),bossSpawn:new M(0,0,xe.z-5),spawns:y([[-11,xe.z-10],[11,xe.z-10],[-14,xe.z],[14,xe.z],[-10,xe.z+8],[10,xe.z+8],[0,xe.z-14]])}],q=[{zMin:13,zMax:27,centerX:0},{zMin:-37,zMax:-21,centerX:0},{zMin:-85,zMax:-69,centerX:0}];return{id:2,title:"ISLAND 2/6 - SUNKEN CRYPT",root:n,colliders:g,walkable:S,isLand:L,isWater:D,hitsCollider:k,entrance:P[0].checkpoint.clone(),zones:P,bridges:q,spawnPoints:P[0].spawns,bossSpawn:P[0].bossSpawn,chestPos:P[2].center.clone(),bounds:{minX:-26,maxX:26,minZ:-128,maxZ:28},update(C,I,V=null){V&&(a.target.position.set(V.x,0,V.z),a.position.set(V.x-14,30,V.z+14),a.target.updateMatrixWorld());for(const G of m){const Z=1+Math.sin(I*13+G.seed)*.12+Math.sin(I*7.3+G.seed*2)*.08;G.flame.scale.set(Z,1+(Z-1)*2,Z)}for(const G of d)for(const Z of G.strips)Z.m.position.y-=Z.speed*C,Z.m.position.y<-12.5&&(Z.m.position.y=-.5);for(const G of w)G.g.position.y=G.baseY+Math.sin(I*1.4+G.phase)*.45;for(const G of B)G.position.x+=G.userData.speed*C,G.position.x>65&&(G.position.x=-65)}}}function wn(i,t,e,n,s){const a=Math.min(.55,n*.65);let o=i.x+t,r=i.z+e;s.walkable(o,i.z,a)||(o=i.x),s.walkable(o,r,a)||(r=i.z);for(let l=0;l<3;l++){for(const c of s.colliders){const h=o-c.x,f=r-c.z,d=Math.hypot(h,f),p=c.r+n;if(d<p)if(d>1e-4){const _=p-d;o+=h/d*_,r+=f/d*_}else o+=p}s.walkable(o,r,a)||(s.walkable(o,i.z,a)?r=i.z:s.walkable(i.x,r,a)?o=i.x:(o=i.x,r=i.z))}i.x=o,i.z=r}function hn(i,t,e,n,s,a,o,r=null){const l=Math.min(.55,s*.65);let c=t.x,h=t.z;if(a.bridges)for(const k of a.bridges){const S=i.z>k.zMax&&t.z<k.zMin,y=i.z<k.zMin&&t.z>k.zMax;if(S||y){Math.abs(i.x-k.centerX)>2.4&&(c=k.centerX,h=S?k.zMax+1.2:k.zMin-1.2);break}}const f=c-i.x,d=h-i.z,p=Math.hypot(f,d);if(p<.05)return Math.atan2(t.x-i.x,t.z-i.z);const _=Math.atan2(f,d),x=Math.min(p,Math.max(1.25,s+.85)),g=(k,S)=>{const y=i.x+Math.sin(k)*S,P=i.z+Math.cos(k)*S;return a.walkable(y,P,l)&&!a.hitsCollider(y,P,s*.92)};let m=_;const E=o.avoidSide||1;if(!(g(_,x)&&g(_,x*.5))){const k=[E*.52,E*1,E*1.48,-E*.52,-E*1,-E*1.48,E*2.05,-E*2.05];let S=!1;for(const y of k){const P=_+y;if(g(P,x)&&g(P,x*.5)){m=P,o.avoidSide=y>=0?1:-1,S=!0;break}}S||(m=Math.atan2(-i.x,d))}let w=Math.sin(m)*e,B=Math.cos(m)*e;if(r)for(const k of r){if(!k.alive||k.pos===i)continue;const S=i.x-k.pos.x,y=i.z-k.pos.z,P=Math.hypot(S,y),q=s+k.radius+.25;if(P>.01&&P<q){const C=(q-P)/q*e*.7;w+=S/P*C,B+=y/P*C}}const L=i.x,D=i.z;if(wn(i,w*n,B*n,s,a),o.stuckCheckT=(o.stuckCheckT||0)+n,o.lastX===void 0&&(o.lastX=L,o.lastZ=D),o.stuckCheckT>=.65){const k=Math.hypot(i.x-o.lastX,i.z-o.lastZ);if(o.lastX=i.x,o.lastZ=i.z,o.stuckCheckT=0,k<e*.22){if(o.stuckStrikes=(o.stuckStrikes||0)+1,o.avoidSide=-(o.avoidSide||1),o.stuckStrikes>=2){const S=[_+1.2,_-1.2,_+.6,_-.6,Math.atan2(-i.x,0)];for(const y of S){const P=i.x+Math.sin(y)*(s+.8),q=i.z+Math.cos(y)*(s+.8);if(a.walkable(P,q,l)&&!a.hitsCollider(P,q,s*.85)){i.x=P,i.z=q;break}}o.stuckStrikes=0}}else o.stuckStrikes=0}return m}function Me(i,t){let e=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return e<-Math.PI&&(e+=Math.PI*2),e}const Ac=["BONK!","ZAP!","POW!","WHACK!","BOING!"];class Dg{constructor(t,e,n,s){var p;this.scene=t,this.def=e,this.fx=n,this.projectiles=s,this.shopWeaponId=oe.getEquippedShopWeapon(),this.armorId=oe.getEquippedArmor(),this.model=e.build(this.shopWeaponId,this.armorId),this.root=this.model.root,t.add(this.root),this.boomerangOut=!1;const a=new on(.55,.72,24);this.ringMat=new se({color:"#ffd93b",transparent:!0,opacity:.65,side:_e}),this.ring=new zt(a,this.ringMat),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.05,this.ring.userData.noFlash=!0,this.root.add(this.ring),this.compass=new It,this.compass.position.y=.07;const o=new se({color:"#ffd93b",side:_e}),r=new Or(.24,.48,3);r.rotateX(Math.PI/2);const l=new zt(r,o);l.position.z=1.05,l.userData.noFlash=!0,this.compass.add(l),this.compass.visible=!1,t.add(this.compass);const c=new _s(1.15,16,12),h=new se({color:"#7ef8ff",transparent:!0,opacity:.42,depthWrite:!1});this.bubbleMesh=new zt(c,h),this.bubbleMesh.position.y=1.1,this.bubbleMesh.visible=!1,this.bubbleMesh.userData.noFlash=!0,this.root.add(this.bubbleMesh);const f=new _s(1.32,18,14),d=new se({color:"#4cf8ff",transparent:!0,opacity:.34,depthWrite:!1,wireframe:!1});this.shieldMesh=new zt(f,d),this.shieldMesh.position.y=1.05,this.shieldMesh.visible=!1,this.shieldMesh.userData.noFlash=!0,this.root.add(this.shieldMesh),this.bubbleT=0,this.bubbleTaps=0,this.splashT=0,this.giantT=0,this.curScale=1,this.shieldHits=0,this.pos=new M(0,0,14),this.yaw=Math.PI,this.radius=.52,this.maxHp=100+(((p=this.armorSpec)==null?void 0:p.maxHpBonus)||0),this.hp=this.maxHp,this.superCharge=0,this.superTimer=0,this.superState=null,this.invuln=0,this.flashT=0,this.respawnT=0,this.animT=0,this.atkTimer=0,this.atkDur=0,this.atkIndex=0,this.atkHitDone=!1,this.comboWindow=0,this.queuedAttack=!1,this.dodgeTimer=0,this.dodgeCd=0,this.dodgeDir=new M(0,0,-1),this.rollHitSet=new Set,this.rollSparkT=0,this.raycaster=new uh,this.groundPlane=new ci(new M(0,1,0),0),this.aimPt=new M,this.stats={defeated:0,heartsPicked:0,supersUsed:0,respawns:0,coinsEarned:0},this.onOops=null,this.onSuper=null}applyGear(t=this.shopWeaponId,e=this.armorId){var s;const n=this.maxHp;this.shopWeaponId=t,this.armorId=e,this.boomerangOut=!1,this.atkTimer=0,this.atkIndex=0,this.maxHp=100+(((s=this.armorSpec)==null?void 0:s.maxHpBonus)||0),this.maxHp>n?this.hp=Math.min(this.maxHp,this.hp+(this.maxHp-n)):this.hp=Math.min(this.maxHp,this.hp),this.root.remove(this.ring),this.root.remove(this.bubbleMesh),this.root.remove(this.shieldMesh),this.scene.remove(this.root),this.model=this.def.build(this.shopWeaponId,this.armorId),this.root=this.model.root,this.root.add(this.ring),this.root.add(this.bubbleMesh),this.root.add(this.shieldMesh),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw,this.root.scale.setScalar(this.curScale),this.scene.add(this.root),this.fx.sparkleRing(this.pos,1.45,14,"star")}applyShopWeapon(t){t!==this.shopWeaponId&&this.applyGear(t,this.armorId)}applyArmor(t){t!==this.armorId&&this.applyGear(this.shopWeaponId,t)}get armorSpec(){return _h(this.armorId)}get combat(){return ng(this.shopWeaponId)||this.def}reset(t){this.pos.copy(t),this.yaw=Math.PI,this.hp=this.maxHp,this.invuln=1.5,this.bubbleT=0,this.bubbleMesh.visible=!1,this.giantT=0,this.curScale=1,this.root.scale.setScalar(1),this.shieldHits=0,this.shieldMesh.visible=!1,this.atkTimer=0,this.dodgeTimer=0,this.superTimer=0,this.superState=null,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}heal(t){this.hp=Math.min(this.maxHp,this.hp+t),this.stats.heartsPicked++}addSuper(t){this.superCharge=Math.min(100,this.superCharge+t)}bounce(t,e=9.5){this.dodgeTimer>0||this.respawnT>0||(t&&(this.knockVel=t.clone().setY(0).normalize().multiplyScalar(e)),tt.play("pop"),this.fx.text(this.pos.clone().add(new M(0,2.1,0)),"BOING!",{color:"#7ef8ff",stroke:"#1c4a6b",size:.65,life:.7}))}trapInBubble(){if(!(this.invuln>0||this.dodgeTimer>0||this.respawnT>0||this.bubbleT>0)&&!(this.superState&&this.superState.invuln)){if(this.armorSpec&&this.armorSpec.bubbleImmune){tt.play("tink"),this.fx.burst(this.pos.clone().add(new M(0,1.1,0)),{count:10,colors:["#4cf8ff","#ffffff"],speed:4,up:3,size:.12,life:.4}),this.fx.text(this.pos.clone().add(new M(0,2.3,0)),"IMMUNE!",{color:"#6cf8ff",stroke:"#12465c",size:.6,life:.8});return}this.bubbleT=2.8,this.bubbleTaps=1,this.atkTimer=0,this.bubbleMesh.visible=!0,tt.play("pop"),this.fx.text(this.pos.clone().add(new M(0,2.5,0)),"BUBBLED! TAP ATTACK!",{color:"#8ff8ff",stroke:"#12465c",size:.56,life:1.2})}}_popBubble(){this.bubbleT=0,this.bubbleMesh.visible=!1,this.model.rig.position.y=0,this.invuln=Math.max(this.invuln,.45),tt.play("pop"),this.fx.burst(this.pos.clone().add(new M(0,1.1,0)),{count:14,colors:["#8ff8ff","#ffffff","#ff9fe8"],speed:5,up:4,size:.14,life:.5}),this.fx.text(this.pos.clone().add(new M(0,2.1,0)),"POP!",{color:"#ffffff",stroke:"#1c6d8a",size:.65,life:.6})}fullHeal(){this.hp=this.maxHp,tt.play("chime"),this.fx.sparkleRing(this.pos,1.6,14,"heart"),this.fx.text(this.pos.clone().add(new M(0,2.5,0)),"FULL HEARTS!",{color:"#5cf278",stroke:"#104a1e",size:.72,life:1.2})}halveHearts(){this.hp=Math.max(20,Math.floor(this.hp/2)),tt.play("hurt"),this.fx.shake(.28),this.fx.text(this.pos.clone().add(new M(0,2.5,0)),"HALF HEARTS!",{color:"#ff9a3b",stroke:"#5a2400",size:.72,life:1.2})}activateGiantMode(t=8){this.giantT=t,tt.play("giant"),this.fx.shake(.55),this.fx.sparkleRing(this.pos,2.4,16,"star"),this.fx.text(this.pos.clone().add(new M(0,3.4,0)),"GIANT HERO MODE!",{color:"#d48aff",stroke:"#3a1060",size:.82,life:1.4})}grantStarShield(t=3){this.shieldHits=t,this.shieldMesh.visible=!0,tt.play("chime"),this.fx.sparkleRing(this.pos,1.7,12,"star")}triggerInstantSuper(t,e){this.superCharge=100,this.superState||this._triggerSuper(t,e)}takeDamage(t,e=null){if(this.invuln>0||this.dodgeTimer>0||this.respawnT>0||this.superState&&this.superState.invuln)return;if(this.shieldHits>0){this.shieldHits--,this.invuln=.55,this.shieldHits<=0&&(this.shieldMesh.visible=!1),tt.play("tink"),this.fx.burst(this.pos.clone().add(new M(0,1.1,0)),{count:14,colors:["#4cf8ff","#ffe866","#ffffff"],speed:5,up:3.5,size:.14,life:.45}),this.fx.text(this.pos.clone().add(new M(0,2.4,0)),`SHIELD! (${this.shieldHits})`,{color:"#6ef8ff",stroke:"#10445c",size:.65,life:.8});return}const n=Math.max(4,Math.round(t*(this.def.armor??1)));this.hp=Math.max(0,this.hp-n),this.invuln=.85,this.flashT=.16,Ms(this.root,!0,vs),tt.play("hurt"),this.fx.shake(.32),this.fx.damage(this.pos,n,{color:"#ff5a7a"}),this.fx.burst(this.pos.clone().add(new M(0,1,0)),{count:6,colors:["#ff9aa8","#ffffff"],speed:3.5,up:3,size:.12,life:.4}),e&&this.giantT<=0&&(this.knockVel=e.clone().setY(0).normalize().multiplyScalar(5.5)),this.hp<=0&&(this.respawnT=1.35,this.stats.respawns++,this.fx.puff(this.pos,10,"#ffffff"),this.fx.confetti(this.pos.clone().add(new M(0,1,0)),18),this.onOops&&this.onOops(!0))}update(t,{input:e,camera:n,level:s,enemies:a,pet:o,checkpoint:r,objectivePos:l}){var m,E,R,w;if(this.animT+=t,l&&this.respawnT<=0){const B=l.x-this.pos.x,L=l.z-this.pos.z;Math.hypot(B,L)>7.5?(this.compass.visible=!0,this.compass.position.set(this.pos.x,.08,this.pos.z),this.compass.rotation.y=Math.atan2(B,L)):this.compass.visible=!1}else this.compass.visible=!1;if(this.flashT>0&&(this.flashT-=t,this.flashT<=0&&Ms(this.root,!1,vs)),this.invuln>0?(this.invuln-=t,this.root.visible=this.invuln<=0||Math.floor(this.invuln*16)%2===0):this.root.visible=!0,this.respawnT>0){this.respawnT-=t,this.root.visible=!1,this.respawnT<=0&&(this.reset(r||s.entrance),this.root.visible=!0,this.fx.sparkleRing(this.pos,1.4,12,"star"),tt.play("chime"),this.onOops&&this.onOops(!1));return}this.knockVel&&this.knockVel.lengthSq()>.05&&(wn(this.pos,this.knockVel.x*t,this.knockVel.z*t,this.radius,s),this.knockVel.multiplyScalar(Math.pow(.08,t))),this.dodgeCd>0&&(this.dodgeCd-=t),this.comboWindow>0&&(this.comboWindow-=t),this.giantT>0&&(this.giantT=Math.max(0,this.giantT-t));const c=this.giantT>0?2:1;if(this.curScale+=(c-this.curScale)*Math.min(1,t*8),this.root.scale.setScalar(this.curScale),this.shieldHits>0){this.shieldMesh.visible=!0;const B=1+Math.sin(this.animT*8)*.05;this.shieldMesh.scale.setScalar(B),this.shieldMesh.rotation.y+=t*1.6}else this.shieldMesh.visible=!1;if(this.bubbleT>0){this.bubbleT-=t,this.model.rig.position.y=.38+Math.sin(this.animT*7)*.14;const B=1+Math.sin(this.animT*10)*.06;this.bubbleMesh.scale.setScalar(B),e.consume("attack")||e.consume("dodge")||e.consume("super")?(this.bubbleTaps--,this.bubbleTaps<=0&&this._popBubble()):this.bubbleT<=0&&this._popBubble(),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}const h=e.getMove(),f=Math.hypot(h.x,h.y)>.08;f&&s.isWater&&s.isWater(this.pos.x,this.pos.z)&&(this.splashT-=t,this.splashT<=0&&(this.splashT=.14,this.fx.burst(this.pos.clone().add(new M(0,.15,0)),{count:3,colors:["#8ff8ff","#ffffff","#38cde0"],speed:2.2,up:2.4,size:.1,life:.35})));const d=h.x,p=-h.y;if(e.consume("super")&&this.superCharge>=100&&!this.superState&&this._triggerSuper(a,o),this.superState){this._updateSuper(t,{moveWorldX:d,moveWorldZ:p,level:s,enemies:a}),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}if(e.consume("dodge")&&this.dodgeCd<=0&&this.dodgeTimer<=0&&(this.dodgeTimer=.28,this.dodgeCd=.72*(((m=this.armorSpec)==null?void 0:m.dodgeCdMult)||1),this.atkTimer=0,this.rollHitSet.clear(),this.rollSparkT=0,f?(this.dodgeDir.set(d,0,p).normalize(),this.yaw=Math.atan2(this.dodgeDir.x,this.dodgeDir.z)):this.dodgeDir.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),tt.play("whoosh"),this.fx.puff(this.pos,6,(E=this.armorSpec)!=null&&E.magmaRoll?"#ff942a":"#ffffff")),this.dodgeTimer>0){this.dodgeTimer-=t;const B=this.def.speed*(((R=this.armorSpec)==null?void 0:R.speedMult)||1)*2.55;wn(this.pos,this.dodgeDir.x*B*t,this.dodgeDir.z*B*t,this.radius,s);const L=1-this.dodgeTimer/.28;if(this.model.rig.rotation.x=L*Math.PI*2,this.model.rig.position.y=Math.sin(L*Math.PI)*.45,this.armorSpec&&this.armorSpec.magmaRoll){this.rollSparkT-=t,this.rollSparkT<=0&&(this.rollSparkT=.045,this.fx.burst(this.pos.clone().add(new M(0,.35,0)),{count:5,colors:["#ff6a1a","#ffd43b","#ffffff"],speed:2.8,up:3.2,size:.14,life:.45}),this.fx.sprite(this.pos.clone().add(new M(0,.45,0)),"star",{vel:new M(0,1.5,0),life:.4,scale:.38,color:"#ffae2a"}));for(const D of a)if(!(!D.alive||this.rollHitSet.has(D))&&Math.hypot(D.pos.x-this.pos.x,D.pos.z-this.pos.z)<2.25+D.radius){this.rollHitSet.add(D);const k=D.pos.clone().sub(this.pos).setY(0).normalize();D.takeDamage(20,{knockDir:k,knockback:4.5,bypassShield:!0,word:"SIZZLE!"})}}this.dodgeTimer<=0&&(this.model.rig.rotation.x=0,this.model.rig.position.y=0),this.model.armorAnim&&this.model.armorAnim(t,this.animT,!0,this.fx),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}(e.consume("attack")||e.attackHeld()&&this.atkTimer<=.04)&&(this.atkTimer<=0?this._startAttack(e,n,a,f,d,p):this.atkTimer<this.atkDur*.45&&(this.queuedAttack=!0));const x=(this.atkTimer>0?.4:1)*(((w=this.armorSpec)==null?void 0:w.speedMult)||1);if(f){const B=this.def.speed*x;if(wn(this.pos,d*B*t,p*B*t,this.radius,s),this.atkTimer<=0){const L=Math.atan2(d,p);this.yaw+=Me(this.yaw,L)*Math.min(1,t*16)}}const g=this.combat;if(this.atkTimer>0){this.atkTimer-=t;const B=1-Math.max(0,this.atkTimer/this.atkDur);if(g.pose(this.model,this.atkIndex,B,g.dmg.length),g.style==="melee"&&B>.14&&B<.56){const L=(g.lunge??2.6)*t;wn(this.pos,Math.sin(this.yaw)*L,Math.cos(this.yaw)*L,this.radius,s)}!this.atkHitDone&&B>=.35&&(this.atkHitDone=!0,this._executeAttackHit(a)),this.atkTimer<=0&&(this.model.rig.rotation.y=0,this.model.staff&&(this.model.staff.rotation.x=0),this.comboWindow=.55,this.queuedAttack&&(this.queuedAttack=!1,this._startAttack(e,n,a,f,d,p)))}else Un(this.model,this.animT,f),this.model.cape&&(this.model.cape.rotation.x=f?.35+Math.sin(this.animT*11)*.12:.12);this.superCharge>=100?(this.ringMat.color.set("#fff066"),this.ringMat.opacity=.75+Math.sin(this.animT*10)*.25,this.ring.scale.setScalar(1.12+Math.sin(this.animT*8)*.08)):(this.ringMat.color.set("#ffd93b"),this.ringMat.opacity=.5,this.ring.scale.setScalar(1)),this.model.armorAnim&&this.model.armorAnim(t,this.animT,f,this.fx),this.model.weaponAnim&&this.model.weaponAnim(t),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}_startAttack(t,e,n,s,a,o){var f;const r=this.combat;if(r.style==="boomerang"&&this.boomerangOut)return;this.comboWindow>0?this.atkIndex=(this.atkIndex+1)%r.dmg.length:this.atkIndex=0;const l=((f=this.armorSpec)==null?void 0:f.attackSpeedMult)||1;this.atkDur=r.times[this.atkIndex]/l,this.atkTimer=this.atkDur,this.atkHitDone=!1;let c=!1;if(t.mouseAim&&(this.raycaster.setFromCamera(t.mouseNdc,e),this.raycaster.ray.intersectPlane(this.groundPlane,this.aimPt))){const d=this.aimPt.x-this.pos.x,p=this.aimPt.z-this.pos.z;Math.hypot(d,p)>.25&&(this.yaw=Math.atan2(d,p),c=!0)}if(!c){const d=r.style!=="melee"?15:4.5;let p=null,_=d;for(const x of n){if(!x.alive)continue;const g=Math.hypot(x.pos.x-this.pos.x,x.pos.z-this.pos.z);g<_&&(_=g,p=x)}p?this.yaw=Math.atan2(p.pos.x-this.pos.x,p.pos.z-this.pos.z):s&&(this.yaw=Math.atan2(a,o))}const h=r.style==="boomerang"?"whoosh":r.style==="ranged"?r.proj==="arrow"||r.proj==="emeraldArrow"?"shoot":"magic":"swing";tt.play(h)}_executeAttackHit(t){const e=this.combat,n=this.giantT>0,s=Math.round(e.dmg[this.atkIndex]*(n?1.5:1)),a=this.atkIndex===e.dmg.length-1,o=new M(Math.sin(this.yaw),0,Math.cos(this.yaw));if(e.style==="boomerang"){const f=this.pos.clone().add(new M(0,1.05,0)).addScaledVector(o,.8),d=new M(o.z,0,-o.x);this.boomerangOut=!0,this.model.weapon&&(this.model.weapon.visible=!1),this.projectiles.spawn({kind:"thunderBoomerang",team:"player",pierce:!0,boomerang:!0,pos:f,vel:o.clone().multiplyScalar(22).addScaledVector(d,-4.5),curveDir:d,dmg:s,radius:.78,life:2,knockback:e.knockback||3.5,trailColor:"#ffe44d",onReturn:()=>{this.boomerangOut=!1,this.model.weapon&&(this.model.weapon.visible=!0),tt.play("tink")}});return}if(e.style==="ranged"){const f=this.pos.clone().add(new M(0,1.05,0)).addScaledVector(o,.7),d=e.proj||"arrow",p=d==="arrow"||d==="emeraldArrow",_=a&&d!=="sapphireOrb"&&d!=="frostBubble"?3:1;for(let x=0;x<_;x++){const g=_===1?0:(x-1)*.2,m=this.yaw+g,E=new M(Math.sin(m),0,Math.cos(m)),R=d==="emeraldArrow"?23:p?19:d==="frostBubble"?13.5:16,w=d==="emeraldArrow"?"#4cf878":d==="sapphireOrb"?"#48a8ff":d==="frostBubble"?"#9ff8ff":d==="firebolt"?"#ffae2a":"#7cff6b";this.projectiles.spawn({kind:d,team:"player",pos:f,vel:E.multiplyScalar(R),dmg:s,radius:p?.38:.5,knockback:e.knockback??(a?4:2.2),pierce:!!e.pierce,aoe:e.aoe??(d==="firebolt"?1.5:0),slow:e.slow??0,spin:p?0:8,trailColor:w})}return}const r=(e.range+(a?.5:0))*(n?1.5:1),l=a?Math.PI*2:e.arc;if(this.fx.arc(this.pos,this.yaw,r,Math.min(Math.PI*1.95,l),e.arcColor||(a?"#ffd93b":"#ffffff"),.2),(a||e.arc>=4.2)&&this.fx.ring(this.pos,r,e.theme||this.def.color,.26),e.special==="cyanWave3"&&a)this.projectiles.spawn({kind:"cyanSlashWave",team:"player",pierce:!0,pos:this.pos.clone().add(new M(0,.95,0)).addScaledVector(o,.9),vel:o.clone().multiplyScalar(16.5),dmg:Math.round(s*.85),radius:1.05,life:.55,knockback:4.5,trailColor:"#4cf8ff"}),tt.play("magic");else if(e.special==="rainbowHoming"){const f=a?2:1;for(let d=0;d<f;d++){const p=f===1?0:d===0?-.35:.35,_=this.yaw+p,x=new M(Math.sin(_),0,Math.cos(_));this.projectiles.spawn({kind:"homingStar",team:"player",homing:!0,pos:this.pos.clone().add(new M(0,1.05,0)).addScaledVector(x,.8),vel:x.multiplyScalar(15),dmg:Math.round(s*.72),radius:.48,life:1.6,knockback:2.5,spin:10,trailColor:"#ff6be8"})}tt.play("tink")}let c=!1;const h=e.knockback??(a?6.2:3.2);for(const f of t){if(!f.alive)continue;const d=f.pos.clone().sub(this.pos).setY(0),p=d.length();if(p>r+f.radius||!a&&l<Math.PI*1.9&&p>.2&&Math.abs(Me(this.yaw,Math.atan2(d.x,d.z)))>l*.55)continue;const _=p>.01?d.divideScalar(p):o;if(f.takeDamage(s,{knockDir:_,knockback:a?h*1.35:h,crit:a||e.special==="heavyBonk",attackerPos:this.pos,bypassShield:a||e.special==="heavyBonk"||e.arc>=4.2,word:e.special==="heavyBonk"?"MEGA BONK!":a?Ac[Math.floor(Math.random()*Ac.length)]:null}),e.special==="magmaSparks"){this.fx.burst(f.pos.clone().add(new M(0,1,0)),{count:14,colors:["#ff6a1a","#ffd43b","#ffffff"],speed:5.5,up:4.5,size:.14,life:.5}),this.fx.ring(f.pos,2.8,"#ff7a1a",.28);for(const x of t)!x.alive||x===f||Math.hypot(x.pos.x-f.pos.x,x.pos.z-f.pos.z)<=2.8+x.radius&&x.takeDamage(Math.round(s*.45),{knockDir:x.pos.clone().sub(f.pos).setY(0).normalize(),knockback:3.5,bypassShield:!0,word:"SPARK!"})}c=!0}c&&(this.fx.shake(e.special==="heavyBonk"?.45:a?.34:.16),this.addSuper(a?3:1.5))}_triggerSuper(t,e){this.superCharge=0,this.stats.supersUsed++,tt.play("super"),this.fx.shake(.65),this.fx.sparkleRing(this.pos,2.2,16,"star"),this.fx.confetti(this.pos.clone().add(new M(0,1.5,0)),32),this.fx.text(this.pos.clone().add(new M(0,2.6,0)),this.def.superName.toUpperCase()+"!",{color:"#ffd93b",stroke:"#7a2e00",size:.78,life:1.4}),e&&e.powerUp(6),this.onSuper&&this.onSuper(this.def.superName);const n=this.def.superType;n==="spin"?this.superState={type:n,timer:2.2,tick:0,invuln:!0}:n==="nova"?this.superState={type:n,timer:.7,done:!1,invuln:!0}:n==="rain"?this.superState={type:n,timer:1.5,tick:0,invuln:!1}:n==="dash"?this.superState={type:n,timer:1.1,dashes:3,tick:0,invuln:!0}:n==="meteor"?this.superState={type:n,timer:1.6,tick:0,invuln:!1}:n==="shield"&&(this.superState={type:n,timer:.7,done:!1,invuln:!0},this.invuln=4)}_updateSuper(t,{moveWorldX:e,moveWorldZ:n,level:s,enemies:a}){const o=this.superState;if(o.timer-=t,o.type==="spin"){if(wn(this.pos,e*this.def.speed*1.15*t,n*this.def.speed*1.15*t,this.radius,s),this.model.rig.rotation.y-=t*22,this.model.armR.rotation.x=-1.5,this.model.armR.rotation.z=.4,o.tick-=t,o.tick<=0){o.tick=.22,this.fx.ring(this.pos,3.8,"#ffd93b",.26),this.fx.sparkleRing(this.pos,2.8,6,"sparkle"),tt.play("swing");for(const r of a){if(!r.alive)continue;if(Math.hypot(r.pos.x-this.pos.x,r.pos.z-this.pos.z)<3.8+r.radius){const c=r.pos.clone().sub(this.pos).setY(0).normalize();r.takeDamage(14,{knockDir:c,knockback:6.5,crit:!0,bypassShield:!0,word:"SPIN!"})}}}}else if(o.type==="nova"||o.type==="shield"){if(this.model.armR.rotation.x=-2.6,this.model.armL.rotation.x=-2,!o.done&&o.timer<.42){o.done=!0;const r=o.type==="nova"?6.5:6,l=o.type==="nova"?"#6be4ff":"#ffd93b";this.fx.ring(this.pos,r,l,.55),this.fx.ring(this.pos,r*.7,"#ffffff",.4),this.fx.sparkleRing(this.pos,r*.6,16,"star"),this.fx.shake(.7),tt.play("slam");for(const c of a){if(!c.alive)continue;if(Math.hypot(c.pos.x-this.pos.x,c.pos.z-this.pos.z)<=r+c.radius){const f=c.pos.clone().sub(this.pos).setY(0).normalize();c.takeDamage(55,{knockDir:f,knockback:9,crit:!0,bypassShield:!0,word:o.type==="nova"?"NOVA!":"SUN SLAM!"})}}}}else if(o.type==="rain"||o.type==="meteor"){wn(this.pos,e*this.def.speed*t,n*this.def.speed*t,this.radius,s),Un(this.model,this.animT,Math.hypot(e,n)>.1),o.tick-=t;const r=o.type==="rain"?.08:.18;if(o.tick<=0){o.tick=r;const l=a.filter(_=>_.alive),c=l.length>0?l[Math.floor(Math.random()*l.length)].pos:this.pos,h=c.x+(Math.random()-.5)*4.5,f=c.z+(Math.random()-.5)*4.5,d=new M(h+(Math.random()-.5)*2,11,f+(Math.random()-.5)*2),p=o.type==="meteor";this.projectiles.spawn({kind:p?"meteor":"arrow",team:"player",pos:d,vel:new M((h-d.x)*1.4,-18,(f-d.z)*1.4),dmg:p?34:18,radius:p?.6:.4,aoe:p?2.6:1.6,gravity:-12,knockback:4.5,spin:p?9:0,trailColor:p?"#ff8a1a":"#7cff6b"}),tt.play(p?"magic":"shoot")}}else if(o.type==="dash"&&(o.tick-=t,o.tick<=0&&o.dashes>0)){o.dashes--,o.tick=.3;const r=a.filter(c=>c.alive);let l;r.length>0?l=r[Math.floor(Math.random()*r.length)].pos.clone().sub(this.pos).setY(0).normalize():l=new M(Math.sin(this.yaw),0,Math.cos(this.yaw)),this.yaw=Math.atan2(l.x,l.z),this.fx.puff(this.pos,8,"#5ff2ff");for(let c=0;c<8;c++){wn(this.pos,l.x*.55,l.z*.55,this.radius,s);for(const h of a)h.alive&&Math.hypot(h.pos.x-this.pos.x,h.pos.z-this.pos.z)<2.2+h.radius&&h.takeDamage(22,{knockDir:l,knockback:4.5,crit:!0,bypassShield:!0,word:"ZIP!"})}this.fx.arc(this.pos,this.yaw,2.8,Math.PI*1.8,"#5ff2ff",.25),tt.play("whoosh")}o.timer<=0&&(this.model.rig.rotation.y=0,this.model.armR.rotation.z=0,this.superState=null)}}class Ig{constructor(t,e,n,s){this.scene=t,this.def=e,this.fx=n,this.projectiles=s,this.model=e.build(),this.root=this.model.root,t.add(this.root);const a=new on(.45,.62,20);this.auraMat=new se({color:"#ffd93b",transparent:!0,opacity:0,side:_e}),this.aura=new zt(a,this.auraMat),this.aura.rotation.x=-Math.PI/2,this.aura.position.y=.05,this.aura.userData.noFlash=!0,this.root.add(this.aura),this.pos=new M(1.5,0,14.5),this.yaw=Math.PI,this.radius=.42,this.maxStamina=60,this.stamina=60,this.napping=!1,this.napTimer=0,this.zzzTick=0,this.cd=.5,this.lungeT=0,this.lungeDir=new M,this.powerTimer=0,this.flashT=0,this.animT=0,this.stateLabel="Ready!",this.nav={avoidSide:1}}reset(t){this.pos.set(t.x+1.4,0,t.z+.6),this.yaw=Math.PI,this.stamina=this.maxStamina,this.napping=!1,this.napTimer=0,this.powerTimer=0,this.cd=.4,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}powerUp(t=6){this.powerTimer=t,this.napping=!1,this.napTimer=0,this.stamina=this.maxStamina,this.fx.sparkleRing(this.pos,1,8,"star")}takeHit(t){this.napping||this.powerTimer>0||(this.stamina=Math.max(0,this.stamina-t),this.flashT=.14,Ms(this.root,!0,vs),this.stamina<=0&&(this.napping=!0,this.napTimer=3,this.zzzTick=0,this.stateLabel="Napping Zzz...",tt.play("yawn"),this.fx.text(this.pos.clone().add(new M(0,1.5,0)),"Zzz...",{color:"#bfeaff",size:.55,life:.9})))}update(t,{player:e,enemies:n,level:s}){this.animT+=t,this.flashT>0&&(this.flashT-=t,this.flashT<=0&&Ms(this.root,!1,vs));const a=oe.hasPetTreat();if(this.powerTimer>0?(this.powerTimer-=t,this.auraMat.color.set("#ffd93b"),this.auraMat.opacity=.65+Math.sin(this.animT*10)*.25,this.aura.scale.setScalar(1.15+Math.sin(this.animT*8)*.1)):a?(this.auraMat.color.set("#ffe866"),this.auraMat.opacity=.42+Math.sin(this.animT*6)*.14,this.aura.scale.setScalar(1.04+Math.sin(this.animT*5)*.05),Math.random()<t*4.5&&this.fx.sprite(this.pos.clone().add(new M((Math.random()-.5)*.9,.4+Math.random()*.7,(Math.random()-.5)*.9)),"sparkle",{vel:new M(0,1.1,0),life:.45,scale:.28,color:"#ffe44d"})):this.auraMat.opacity=0,Math.hypot(this.pos.x-e.pos.x,this.pos.z-e.pos.z)>14&&(this.fx.puff(this.pos,6,"#bfeaff"),this.pos.set(e.pos.x+1.2,0,e.pos.z+.8),s.walkable(this.pos.x,this.pos.z,.4)||this.pos.copy(e.pos),this.fx.puff(this.pos,6,"#ffd93b"),tt.play("tink")),this.napping){this.napTimer-=t,this.zzzTick-=t,this.model.rig.rotation.z=.45,this.model.rig.position.y=Math.sin(this.animT*3)*.03,this.zzzTick<=0&&(this.zzzTick=.7,this.fx.text(this.pos.clone().add(new M(.2,1.2,0)),"Zzz",{color:"#bfeaff",stroke:"#2c4a7a",size:.48,life:.85,vel:new M(.3,1.4,0)})),this.napTimer<=0&&(this.napping=!1,this.stamina=this.maxStamina,this.model.rig.rotation.z=0,this.fx.sparkleRing(this.pos,.8,6,"sparkle"),tt.play("chime")),this.root.position.copy(this.pos);return}if(this.model.rig.rotation.z=0,this.stamina<this.maxStamina&&(this.stamina=Math.min(this.maxStamina,this.stamina+t*4)),this.cd>0&&(this.cd-=t),this.lungeT>0){this.lungeT-=t,wn(this.pos,this.lungeDir.x*11*t,this.lungeDir.z*11*t,this.radius,s),this.model.rig.position.y=Math.sin(this.lungeT/.2*Math.PI)*.45,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}let r=null,l=15;for(const d of n){if(!d.alive)continue;const p=Math.hypot(d.pos.x-this.pos.x,d.pos.z-this.pos.z);p<l&&(l=p,r=d)}const c=this.powerTimer>0,h=this.def.speed*(c?1.3:1);let f=!1;if(r){this.stateLabel=c?"SUPER BOOST!":"Battling!";const d=r.pos.x-this.pos.x,p=r.pos.z-this.pos.z,_=Math.hypot(d,p),x=Math.atan2(d,p);this.yaw+=Me(this.yaw,x)*Math.min(1,t*14);const g=this.def.range+r.radius*.65;if(_>g){const m=hn(this.pos,r.pos,h,t,this.radius,s,this.nav);this.yaw+=Me(this.yaw,m)*Math.min(1,t*12),f=!0}else this.cd<=0&&this._attack(r,n,c)}else{this.stateLabel=c?"SUPER BOOST!":"Following";const d=new M(e.pos.x-Math.sin(e.yaw)*1.4+Math.cos(e.yaw)*1.2,0,e.pos.z-Math.cos(e.yaw)*1.4-Math.sin(e.yaw)*1.2),p=Math.hypot(d.x-this.pos.x,d.z-this.pos.z);if(p>.85){const _=Math.min(h*1.2,p*3.5),x=hn(this.pos,d,_,t,this.radius,s,this.nav);this.yaw+=Me(this.yaw,x)*Math.min(1,t*10),f=!0}}this.model.anim(this.animT,f),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}_attack(t,e,n){this.cd=this.def.cd*(n?.55:1);const s=t.pos.clone().sub(this.pos).setY(0).normalize(),a=oe.hasPetTreat()?1.3:1,o=Math.round(this.def.dmg*(n?1.5:1)*a),r=this.pos.clone().add(new M(0,.65,0));switch(this.def.attack){case"lunge":this.lungeT=.18,this.lungeDir.copy(s),tt.play("bark"),t.takeDamage(o,{knockDir:s,knockback:n?8.5:6,attackerPos:this.pos,word:"CHOMP!"}),this.fx.burst(t.pos.clone().add(new M(0,.8,0)),{count:6,colors:this.def.colors,speed:4,up:3,size:.12});break;case"pounce":{this.lungeT=.18,this.lungeDir.copy(s);const l=n||Math.random()<.45;tt.play("bonk"),t.takeDamage(l?o*2:o,{knockDir:s,knockback:3.5,crit:l,attackerPos:this.pos,word:l?"PURR CRIT!":"POUNCE!"}),l&&this.fx.sparkleRing(t.pos,1,6,"star");break}case"thump":{const l=n?3.8:2.6;tt.play("slam"),this.fx.ring(this.pos,l,"#7cff6b",.35),this.fx.shake(.24);for(const c of e){if(!c.alive)continue;if(Math.hypot(c.pos.x-this.pos.x,c.pos.z-this.pos.z)<=l+c.radius){const f=c.pos.clone().sub(this.pos).setY(0).normalize();c.takeDamage(o,{knockDir:f,knockback:5.5,bypassShield:!0,word:"THUMP!"})}}break}case"orb":{tt.play("magic");const l=n?[-.25,0,.25]:[0],c=Math.atan2(s.x,s.z);for(const h of l){const f=c+h;this.projectiles.spawn({kind:"orb",team:"player",pos:r,vel:new M(Math.sin(f)*14,0,Math.cos(f)*14),dmg:o,radius:.42,knockback:2.5,aoe:1.2,spin:8,trailColor:"#ffae2a"})}break}case"snowball":{tt.play("shoot"),this.projectiles.spawn({kind:"snowball",team:"player",pos:r,vel:s.clone().multiplyScalar(15),dmg:o,radius:.42,knockback:2,slow:n?3.5:2.2,aoe:n?2.4:.8,trailColor:"#8fe8ff"});break}case"breath":{tt.play("magic");const l=n?7:4,c=Math.atan2(s.x,s.z);for(let h=0;h<l;h++){const f=(h/(l-1)-.5)*(n?.9:.65),d=c+f;this.projectiles.spawn({kind:"rainbow",team:"player",pos:r,vel:new M(Math.sin(d)*(n?13:10),0,Math.cos(d)*(n?13:10)),dmg:o+2,radius:.4,life:n?.55:.36,knockback:2,pierce:!0})}break}}}}function Ug(i){const t=new It;switch(i){case"arrow":case"enemyArrow":{const e=i==="enemyArrow"?"#ff5a5a":"#ffd93b";u(.08,.08,.75,"#b8874f",0,0,0,t),u(.16,.16,.2,H(e,{glow:.5}),0,0,.42,t),u(.2,.04,.2,i==="enemyArrow"?"#e04a4a":"#ffffff",0,0,-.34,t);break}case"firebolt":{u(.32,.32,.32,H("#ff7a1a",{glow:1.1}),0,0,0,t),u(.18,.18,.18,H("#fff090",{glow:1.3}),0,0,.14,t);break}case"orb":{u(.3,.3,.3,H("#ff942a",{glow:1.2}),0,0,0,t),u(.16,.16,.16,H("#ffe880",{glow:1.4}),0,0,0,t);break}case"snowball":{u(.28,.28,.28,H("#dff6ff",{glow:.4}),0,0,0,t),u(.16,.16,.32,H("#7ae0ff",{glow:.6}),0,0,0,t);break}case"rainbow":{const e=xs[Math.floor(Math.random()*6)];u(.26,.26,.26,H(e,{glow:1.1}),0,0,0,t);break}case"meteor":{u(.55,.55,.55,H("#ff6a1a",{glow:1.2}),0,0,0,t),u(.34,.34,.34,H("#fff288",{glow:1.4}),0,0,0,t);break}case"acorn":{u(.32,.34,.32,"#9a6430",0,0,0,t),u(.38,.16,.38,"#5a3a18",0,.18,0,t);break}case"gear":{u(.52,.12,.52,H("#ffd93b",{glow:.7}),0,0,0,t);const e=u(.52,.12,.52,H("#f0a820",{glow:.6}),0,0,0,t);e.rotation.y=Math.PI/4,u(.2,.16,.2,H("#5ff2ff",{glow:1.2}),0,0,0,t);break}case"royalOrb":{u(.42,.42,.42,H("#ff5ae0",{glow:1.2}),0,0,0,t),u(.24,.24,.24,H("#ffd93b",{glow:1.4}),0,0,0,t);break}case"bubble":{const e=new zt(new _s(.42,12,10),new se({color:"#7ef8ff",transparent:!0,opacity:.65,depthWrite:!1})),n=new zt(new Ue(.14,.14,.14),new se({color:"#ffffff"}));n.position.set(-.14,.16,.28),t.add(e,n);break}case"crystalBolt":{const e=u(.26,.26,.65,H("#4cf6ff",{glow:1.3}),0,0,0,t);e.rotation.z=Math.PI/4,u(.16,.16,.35,H("#ffffff",{glow:1.6}),0,0,.2,t);break}case"bouncingOrb":{u(.54,.54,.54,H("#4cf8ff",{glow:1.4}),0,0,0,t).rotation.set(Math.PI/4,Math.PI/4,0),u(.3,.3,.3,H("#ffffff",{glow:1.7}),0,0,0,t);break}case"electricWave":{u(1.5,.14,.28,H("#4cf8ff",{glow:1.5}),0,0,0,t),u(1.2,.1,.16,H("#ffffff",{glow:1.7}),0,.04,.1,t);break}case"solarWave":{u(1.75,.16,.32,H("#ffe44d",{glow:1.4}),0,0,0,t),u(1.3,.12,.18,H("#ffffff",{glow:1.7}),0,.04,.12,t);break}case"homingStar":{const e=xs[Math.floor(Math.random()*6)];u(.38,.38,.38,H(e,{glow:1.4}),0,0,0,t).rotation.set(Math.PI/4,Math.PI/4,0),u(.2,.2,.2,H("#ffffff",{glow:1.7}),0,0,0,t);break}case"emeraldArrow":{u(.09,.09,.92,"#7a5230",0,0,0,t),u(.22,.22,.28,H("#38f068",{glow:1.3}),0,0,.5,t),u(.24,.06,.22,H("#a8ffbc",{glow:1}),0,0,-.4,t);break}case"sapphireOrb":{u(.46,.46,.46,H("#3aa8ff",{glow:1.35}),0,0,0,t).rotation.set(Math.PI/4,Math.PI/4,0),u(.24,.24,.24,H("#e0f8ff",{glow:1.6}),0,0,0,t);break}case"frostBubble":{const e=new zt(new _s(.44,12,10),new se({color:"#7ef8ff",transparent:!0,opacity:.65,depthWrite:!1}));u(.32,.08,.08,H("#ffffff",{glow:1.5}),0,0,0,t),u(.08,.32,.08,H("#ffffff",{glow:1.5}),0,0,0,t),t.add(e);break}case"thunderBoomerang":{const e=H("#36a8ff",{glow:1.15}),n=H("#ffe44d",{glow:1.4}),s=u(.2,.1,.72,e,-.18,0,.24,t);s.rotation.y=-.5;const a=u(.2,.1,.72,e,.24,0,-.16,t);a.rotation.y=.85,u(.24,.12,.24,n,0,0,0,t),u(.18,.11,.18,n,-.34,0,.52,t),u(.18,.11,.18,n,.5,0,-.34,t);break}case"cyanSlashWave":{u(1.9,.16,.34,H("#4cf8ff",{glow:1.5}),0,0,0,t),u(1.4,.12,.18,H("#ffffff",{glow:1.7}),0,.04,.12,t);break}default:u(.24,.24,.24,H("#ffffff",{glow:.8}),0,0,0,t)}return t}class kg{constructor(t,e){this.scene=t,this.fx=e,this.list=[],this.waveRings=[]}spawn({kind:t,team:e="player",pos:n,vel:s,dmg:a=10,radius:o=.4,life:r=2,knockback:l=2.5,slow:c=0,aoe:h=0,gravity:f=0,spin:d=0,trailColor:p=null,pierce:_=!1,trapBubble:x=!1,bounces:g=0,homing:m=!1,boomerang:E=!1,curveDir:R=null,onReturn:w=null}){const B=Ug(t);B.position.copy(n),Math.hypot(s.x,s.z)>.01&&(B.rotation.y=Math.atan2(s.x,s.z)),this.scene.add(B),this.list.push({kind:t,team:e,mesh:B,pos:n.clone(),vel:s.clone(),dmg:a,radius:o,life:r,maxLife:r,knockback:l,slow:c,aoe:h,gravity:f,spin:d,trailColor:p,pierce:_,trapBubble:x,bounces:g,homing:m,boomerang:E,returning:!1,curveDir:R?R.clone():null,onReturn:w,hitSet:new Set,trailT:0})}spawnWaveRing({pos:t,maxRadius:e=15,speed:n=7.2,dmg:s=18,color:a="#4cf4ff"}){const o=new on(.86,1,48),r=new se({color:a,transparent:!0,opacity:.88,side:_e,depthWrite:!1}),l=new zt(o,r);l.rotation.x=-Math.PI/2,l.position.set(t.x,.16,t.z),l.scale.setScalar(1.6),this.scene.add(l),this.waveRings.push({mesh:l,geo:o,mat:r,center:t.clone(),r:1.6,maxRadius:e,speed:n,dmg:s,hitPlayer:!1})}clear(){for(const t of this.list)this.scene.remove(t.mesh);this.list.length=0;for(const t of this.waveRings)this.scene.remove(t.mesh),t.geo.dispose(),t.mat.dispose();this.waveRings.length=0}update(t,{player:e,pet:n,enemies:s,level:a}){for(let o=this.waveRings.length-1;o>=0;o--){const r=this.waveRings[o];if(r.r+=r.speed*t,r.mesh.scale.setScalar(r.r),r.mat.opacity=Math.max(0,.92*(1-r.r/r.maxRadius)),!r.hitPlayer){const l=Math.hypot(e.pos.x-r.center.x,e.pos.z-r.center.z);if(Math.abs(l-r.r)<.72){r.hitPlayer=!0;const c=e.pos.clone().sub(r.center).setY(0).normalize();e.takeDamage(r.dmg,c)}}r.r>=r.maxRadius&&(this.scene.remove(r.mesh),r.geo.dispose(),r.mat.dispose(),this.waveRings.splice(o,1))}for(let o=this.list.length-1;o>=0;o--){const r=this.list[o];if(r.life-=t,r.gravity&&(r.vel.y+=r.gravity*t),r.boomerang){const h=r.maxLife-r.life;if(!r.returning)r.curveDir&&r.vel.addScaledVector(r.curveDir,18*t),r.vel.multiplyScalar(Math.pow(.28,t)),h>=.48&&(r.returning=!0,r.hitSet.clear());else{const f=e.pos.clone().add(new M(0,1,0)).sub(r.pos);f.length()<1.15?r.life=0:r.vel.copy(f.normalize().multiplyScalar(22))}}if(r.homing&&r.team==="player"){let h=null,f=14;for(const d of s){if(!d.alive||r.hitSet.has(d))continue;const p=Math.hypot(d.pos.x-r.pos.x,d.pos.z-r.pos.z);p<f&&(f=p,h=d)}if(h){const d=Math.max(10,r.vel.length()),p=new M(h.pos.x-r.pos.x,0,h.pos.z-r.pos.z).normalize().multiplyScalar(d);r.vel.lerp(p,Math.min(1,t*8))}}const l=r.pos.clone().addScaledVector(r.vel,t);r.bounces>0&&r.gravity===0&&(a.hitsCollider(l.x,l.z,r.radius*.65)||!a.isLand(l.x,l.z))&&(r.bounces--,a.isLand(r.pos.x-r.vel.x*t,r.pos.z+r.vel.z*t)&&!a.hitsCollider(r.pos.x-r.vel.x*t,r.pos.z+r.vel.z*t,r.radius*.65)?r.vel.x=-r.vel.x:r.vel.z=-r.vel.z,this.fx.burst(r.pos,{count:7,colors:["#4cf8ff","#ffffff"],speed:4,up:3,size:.12,life:.3}),l.copy(r.pos).addScaledVector(r.vel,t)),r.pos.copy(l),r.kind==="bubble"?r.mesh.position.set(r.pos.x,r.pos.y+Math.sin(r.life*8)*.14,r.pos.z):r.mesh.position.copy(r.pos),r.boomerang?r.mesh.rotation.y+=18*t:r.spin?(r.mesh.rotation.x+=r.spin*t,r.mesh.rotation.z+=r.spin*.7*t):r.vel.lengthSq()>.1&&r.mesh.lookAt(r.pos.clone().add(r.vel)),r.trailColor&&(r.trailT-=t,r.trailT<=0&&(r.trailT=.04,this.fx.particle(r.pos,new M((Math.random()-.5)*.8,.5,(Math.random()-.5)*.8),{color:r.trailColor,size:.12,life:.25,grav:0,floor:!1})));let c=r.life<=0;if(!c&&r.gravity<0&&r.pos.y<=.15&&(c=!0,r.aoe>0)){this.fx.ring(r.pos,r.aoe,r.kind==="meteor"?"#ff942a":"#7cff6b",.4),this.fx.burst(r.pos,{count:14,colors:["#ff942a","#ffd93b","#ffffff"],speed:5,up:4,size:.16}),this.fx.shake(.35);for(const h of s){if(!h.alive)continue;if(Math.hypot(h.pos.x-r.pos.x,h.pos.z-r.pos.z)<=r.aoe+h.radius){const d=h.pos.clone().sub(r.pos).setY(0).normalize();h.takeDamage(r.dmg,{knockDir:d,knockback:r.knockback,slow:r.slow,bypassShield:!0})}}}if(!c&&!r.boomerang&&r.bounces===0&&r.pos.y<1.6&&r.gravity===0&&a.hitsCollider(r.pos.x,r.pos.z,r.radius*.5)&&(c=!0,this.fx.burst(r.pos,{count:5,colors:["#ffffff","#ffd93b"],speed:3,up:2,size:.1,life:.3})),!c&&r.team==="player")for(const h of s){if(!h.alive||r.hitSet.has(h))continue;if(Math.hypot(h.pos.x-r.pos.x,h.pos.z-r.pos.z)<h.radius+r.radius){const d=r.vel.clone().setY(0).normalize();if(h.takeDamage(r.dmg,{knockDir:d,knockback:r.knockback,slow:r.slow,attackerPos:r.pos}),r.hitSet.add(h),r.aoe>0){const p=r.kind==="frostBubble"?"#7ef8ff":r.kind==="sapphireOrb"?"#48a8ff":"#ffae2a";this.fx.ring(r.pos,r.aoe,p,.35),r.kind==="sapphireOrb"&&this.fx.sparkleRing(r.pos,r.aoe*.55,7,"star"),r.kind==="frostBubble"&&this.fx.burst(r.pos,{count:12,colors:["#ffffff","#8ff8ff","#4ce0ff"],speed:4.5,up:3.5,size:.13,life:.5});for(const _ of s)!_.alive||_===h||Math.hypot(_.pos.x-r.pos.x,_.pos.z-r.pos.z)<=r.aoe+_.radius&&_.takeDamage(Math.round(r.dmg*.72),{knockDir:d,knockback:r.knockback*.6,slow:r.slow,bypassShield:!0})}if(!r.pierce){c=!0;break}}}else if(!c&&r.team==="enemy")if(Math.hypot(e.pos.x-r.pos.x,e.pos.z-r.pos.z)<e.radius+r.radius){const f=r.vel.clone().setY(0).normalize();r.trapBubble?(e.trapInBubble(),r.dmg>0&&e.takeDamage(r.dmg,f)):e.takeDamage(r.dmg,f),c=!0}else n&&!n.napping&&!r.trapBubble&&Math.hypot(n.pos.x-r.pos.x,n.pos.z-r.pos.z)<.65+r.radius&&(n.takeHit(r.dmg),c=!0);c&&(r.onReturn&&r.onReturn(),this.scene.remove(r.mesh),this.list.splice(o,1))}}}function Rc(){const i=new It,t=H("#ffd93b",{glow:.75}),e=H("#fff6a8",{glow:1.1,flat:!0});return u(.42,.42,.12,t,0,0,0,i),u(.24,.24,.15,e,0,0,0,i),i}function Ng(){const i=new It,t=["#4cf8ff","#ff5ae0","#ffd93b","#7cff6b"],e=H(t[Math.floor(Math.random()*t.length)],{glow:1.25}),n=H("#ffffff",{glow:1.5,flat:!0}),s=u(.36,.56,.36,e,0,.08,0,i);s.rotation.y=Math.PI/4;const a=u(.24,.38,.24,e,.2,-.02,.08,i);a.rotation.z=-.35;const o=u(.22,.34,.22,n,-.18,0,-.06,i);return o.rotation.z=.35,i}class zg{constructor(t,e){this.scene=t,this.fx=e,this.items=[],this.onCoinGain=null,this.doubleCoinsT=0}activateDoubleCoins(t=10){this.doubleCoinsT=Math.max(this.doubleCoinsT,t)}rainBonusCoins(t,e=50){const s=Math.floor(e/14);let a=e-s*14;for(let o=0;o<14;o++){const r=s+(a>0?1:0);a>0&&a--;const l=o/14*Math.PI*2+Math.random()*.3,c=1.4+Math.random()*3.8,h=new M(t.x+Math.cos(l)*c,5.5+Math.random()*3,t.z+Math.sin(l)*c),f=Rc();f.position.copy(h),this.scene.add(f),this.items.push({kind:"coin",is3D:!0,obj:f,pos:h,vel:new M((Math.random()-.5)*1.5,-1.5,(Math.random()-.5)*1.5),value:r,scale:1,magnetRange:14,age:0,life:22,spin:7+Math.random()*3})}tt.play("coin")}spawnHeart(t,e=15){const n=e>=20?.94:.82;this._spawnSprite("heart",t,{value:e,scale:n,magnetRange:6.2})}spawnStars(t,e=4,n=20){const s=n/e;for(let a=0;a<e;a++)this._spawnSprite("star",t,{value:s,scale:.56,magnetRange:8.5})}spawnCoins(t,e,n=!1){if(e<=0)return;this.doubleCoinsT>0&&(e*=2);const s=n?Math.min(10,Math.max(5,Math.round(e/14))):Math.min(6,Math.max(2,Math.round(e/2.2))),a=n?e>=120?4:e>=70?3:2:0,o=a>0?Math.round(e*.55):0,r=e-o,l=Math.floor(r/s);let c=r-l*s;for(let h=0;h<s;h++){const f=l+(c>0?1:0);c>0&&c--,!(f<=0)&&this._spawn3D("coin",t,{value:f,magnetRange:9.5})}if(a>0){const h=Math.floor(o/a);let f=o-h*a;for(let d=0;d<a;d++){const p=h+(f>0?1:0);f>0&&f--,this._spawn3D("gem",t,{value:p,magnetRange:10.5})}}}_spawnSprite(t,e,{value:n,scale:s,magnetRange:a}){const o=new Ks({map:Gr(t),transparent:!0,depthWrite:!1}),r=new Va(o);r.scale.setScalar(s);const l=Math.random()*Math.PI*2,c=2+Math.random()*2.5,h=e.clone();h.y=.85,r.position.copy(h),this.scene.add(r),this.items.push({kind:t,is3D:!1,obj:r,pos:h,vel:new M(Math.cos(l)*c,4.2+Math.random()*2.2,Math.sin(l)*c),value:n,scale:s,magnetRange:a,age:0,life:18})}_spawn3D(t,e,{value:n,magnetRange:s}){const a=t==="gem"?Ng():Rc(),o=Math.random()*Math.PI*2,r=2.4+Math.random()*3,l=e.clone();l.y=.9,a.position.copy(l),this.scene.add(a),this.items.push({kind:t,is3D:!0,obj:a,pos:l,vel:new M(Math.cos(o)*r,4.8+Math.random()*2.6,Math.sin(o)*r),value:n,scale:1,magnetRange:s,age:0,life:22,spin:5.5+Math.random()*3})}clear(){for(const t of this.items)this.scene.remove(t.obj),!t.is3D&&t.obj.material&&t.obj.material.dispose();this.items.length=0}update(t,e){this.doubleCoinsT>0&&(this.doubleCoinsT=Math.max(0,this.doubleCoinsT-t));const n=e.pos.clone();n.y=.9;for(let s=this.items.length-1;s>=0;s--){const a=this.items[s];if(a.age+=t,a.life-=t,a.life<=0){this._remove(s);continue}a.vel.y-=14*t,a.pos.addScaledVector(a.vel,t),a.pos.y<.45&&(a.pos.y=.45,Math.abs(a.vel.y)>1.2?(a.vel.y=-a.vel.y*.52,a.vel.x*=.65,a.vel.z*=.65):(a.vel.y=0,a.vel.x*=.82,a.vel.z*=.82));const o=a.pos.distanceTo(n),r=e.armorSpec;let l=a.magnetRange;if(a.kind==="heart"&&r&&r.heartMagnetMult&&(l*=r.heartMagnetMult),(a.kind==="coin"||a.kind==="gem")&&r&&r.coinMagnetRange&&(l=Math.max(l,r.coinMagnetRange)),a.age>.32&&o<l){const h=13+(l-o)*2.8,f=n.clone().sub(a.pos).normalize();a.pos.addScaledVector(f,h*t),a.vel.multiplyScalar(.84)}const c=Math.sin(a.age*7)*.1;if(a.obj.position.set(a.pos.x,a.pos.y+c,a.pos.z),a.is3D)a.obj.rotation.y+=a.spin*t;else{const h=1+Math.sin(a.age*9)*.08;a.obj.scale.setScalar(a.scale*h)}a.age>.25&&o<1.1&&(a.kind==="heart"?(e.heal(a.value),tt.play("chime"),this.fx.text(e.pos.clone().add(new M(0,2.2,0)),`+${a.value} HP`,{color:"#ff6b8a",size:.66,life:.95}),this.fx.sparkleRing(e.pos,.95,7,"heart")):a.kind==="star"?(e.addSuper(a.value),tt.play("tink"),this.fx.burst(n,{count:4,colors:["#ffd93b","#ffffff"],speed:3,up:2,size:.1,life:.35})):(a.kind==="coin"||a.kind==="gem")&&(oe.addCoins(a.value),e.stats&&(e.stats.coinsEarned=(e.stats.coinsEarned||0)+a.value),tt.play("coin"),this.fx.burst(n,{count:a.kind==="gem"?8:5,colors:a.kind==="gem"?["#4cf8ff","#ff5ae0","#ffd93b","#ffffff"]:["#ffd93b","#fff4a8","#ffffff"],speed:3.8,up:2.8,size:.11,life:.4}),this.fx.text(e.pos.clone().add(new M((Math.random()-.5)*.6,2.35,0)),`+${a.value}g`,{color:a.kind==="gem"?"#8ff8ff":"#ffe44d",stroke:"#5c3600",size:a.kind==="gem"?.62:.52,life:.8}),this.onCoinGain&&this.onCoinGain(a.value)),this._remove(s))}}_remove(t){const e=this.items[t];this.scene.remove(e.obj),!e.is3D&&e.obj.material&&e.obj.material.dispose(),this.items.splice(t,1)}}function Bg(){const i=_n({skin:"#7cc850",shirt:"#3aa6a6",sleeve:"#3aa6a6",pants:"#5a4aaa",shoes:"#3a3a4a",hands:"#7cc850",headSize:.8,face:{mouth:"grin",pupil:"#1a3a1a",blush:!1,eyeTall:.3}}),t=i.hs;return u(.3,.14,.3,"#3f7a2a",-.12,t+.05,.05,i.head),u(.2,.1,.2,"#3f7a2a",.18,t+.04,-.1,i.head),u(.2,.16,.03,"#5fd0d0",.15,.2,.205,i.body),u(.12,.12,.03,"#ffd447",-.18,.42,.205,i.body),i.colors=["#7cc850","#3aa6a6","#5a4aaa"],i}function Fg(){const i="#ecebe2",t=_n({skin:i,shirt:"#dddbd0",sleeve:i,pants:"#d2d0c5",shoes:"#b8b6aa",hands:i,headSize:.78,bodyW:.52,limbW:.18,face:{eye:"#2e2a3e",pupil:"#bfeaff",mouth:"smile",mouthColor:"#4a4458",blush:!1,eyeTall:.3}});for(const n of[.18,.32,.46])u(.54,.04,.42,"#b8b6aa",0,n,0,t.body);u(t.hs+.06,.16,t.hs+.06,"#e04a4a",0,t.hs*.92,0,t.head),u(.1,.1,.26,"#e04a4a",.1,t.hs*.85,-t.hs/2-.12,t.head);const e=$(0,0,0,t.handL);for(let n=-3;n<=3;n++){const s=n/3,a=u(.07,.07,.2,"#8a6a4a",0,-.22*(1-s*s),n*.17,e);a.rotation.x=s*.7}return u(.02,.02,1.04,"#f4f4f4",0,.02,0,e),t.bow=e,t.colors=[i,"#e04a4a","#bfeaff"],t}function Og(){const i=new It,t=$(0,0,0,i),e=ct("metal"),n="#c07a3e",s=$(-.45,1,0,t),a=$(.45,1,0,t);for(const x of[s,a])u(.55,1,.6,e,0,-.5,0,x),u(.68,.26,.82,"#6a4a2a",0,-.87,.08,x);const o=$(0,1,0,t);u(1.7,1.3,1.1,n,0,.65,0,o),u(1.76,.14,1.16,"#8a5a2a",0,.1,0,o),u(1,.72,.08,"#8a9098",0,.72,.56,o);const r=$(0,.72,.62,o);u(.5,.5,.06,"#e8b830",0,0,0,r);const l=u(.5,.5,.06,"#e8b830",0,0,0,r);l.rotation.z=Math.PI/4,u(.22,.22,.08,H("#7cff6b",{glow:1}),0,0,.02,r);for(const[x,g]of[[-.7,1.15],[.7,1.15],[-.7,.3],[.7,.3]])u(.1,.1,.06,"#e6ebef",x,g,.56,o);const c=$(0,.8,-.6,o);for(let x=0;x<3;x++){const g=u(.8,.8,.08,x%2?"#a8803a":"#e8b830",0,0,0,c);g.rotation.z=x*Math.PI/6}const h=$(0,2.28,.05,t),f=.95;u(1.05,.88,f,e,0,.44,0,h);const d=$(0,0,0,h);rn(d,f,{glowEyes:"#7cff6b",mouth:"none",eyeY:.6,eyeTall:.28});for(let x=-2;x<=2;x++)u(.08,.16,.04,"#3a3f48",x*.13,.2,f/2+.02,h);u(.44,.08,.05,"#4a4f58",-0,.34,f/2+.03,h),u(1.12,.26,1.02,"#2f4fa0",0,.98,0,h),u(1.14,.06,.42,"#1f2f70",0,.86,.6,h),u(.26,.2,.05,H("#ffd93b",{glow:.5}),0,1,.52,h);const p=$(-1.1,2,0,t),_=$(1.1,2,0,t);for(const[x,g]of[[p,-1],[_,1]])u(.68,.52,.76,"#8a9098",g*.05,.08,0,x),u(.46,.9,.5,n,0,-.5,0,x),u(.76,.68,.76,e,0,-1.2,.02,x),u(.78,.1,.78,"#e8b830",0,-.88,.02,x);return i.userData.parts={rig:t,legL:s,legR:a,body:o,head:h,armL:p,armR:_,gearB:c,gearF:r},{root:i,rig:t,legL:s,legR:a,body:o,head:h,armL:p,armR:_,gearB:c,gearF:r,colors:["#c07a3e","#8a9098","#e8b830","#7cff6b"]}}function Hg(){const i=new It,t=$(0,0,0,i),e=ct("wood"),n=ct("leaves"),s=$(-.46,.85,0,t),a=$(.46,.85,0,t);for(const d of[s,a])u(.56,.85,.62,e,0,-.42,0,d),u(.68,.24,.78,"#4a6b28",0,-.74,.08,d);const o=$(0,.85,0,t);u(1.75,1.35,1.35,e,0,.68,0,o),u(1.86,.36,1.44,n,0,1.24,0,o),u(.7,.45,.08,"#5aa03a",-.25,.55,.69,o),u(.45,.35,.08,"#72bf44",.4,.8,.69,o);const r=$(0,2.2,.08,t),l=1.05;u(1.18,.96,l,e,0,.48,0,r);const c=$(0,.04,0,r);rn(c,l,{eye:"#fff8d8",pupil:"#2b4a12",mouth:"grin",mouthColor:"#3a1f0d",blushColor:"#ff96a8",eyeY:.58,eyeTall:.3}),u(1.45,.42,1.35,n,0,1.08,0,r),u(.95,.32,.95,n,0,1.38,-.05,r);for(const[d,p,_,x]of[[-.48,1.28,.52,"#ff4f7b"],[.05,1.56,.28,"#ffd93b"],[.5,1.26,.45,"#ff8af0"],[-.35,1.48,-.35,"#6be4ff"]])u(.24,.22,.24,H(x,{glow:.35}),d,p,_,r);const h=$(-1.16,1.92,0,t),f=$(1.16,1.92,0,t);for(const[d,p]of[[h,-1],[f,1]])u(.68,.54,.72,n,p*.05,.08,0,d),u(.5,.95,.52,e,0,-.52,0,d),u(.76,.66,.76,e,0,-1.18,.04,d),u(.8,.16,.8,n,0,-.88,.04,d);return{root:i,rig:t,legL:s,legR:a,body:o,head:r,armL:h,armR:f,colors:["#5fbf3a","#8a5a36","#ffd93b","#ff6b8a"]}}function Gg(){const i=new It,t=$(0,0,0,i),e=ct("metal"),n=ct("gold"),s="#3668c4",a=$(-.56,1.2,0,t),o=$(.56,1.2,0,t);for(const _ of[a,o])u(.64,1.2,.7,s,0,-.6,0,_),u(.76,.3,.96,e,0,-1.05,.1,_),u(.68,.14,.74,n,0,-.45,0,_);const r=$(0,1.2,0,t);u(2.05,1.6,1.28,s,0,.8,0,r),u(2.12,.18,1.34,n,0,.14,0,r),u(1.3,.92,.1,"#26324d",0,.86,.65,r);const l=$(0,.86,.74,r);for(let _=0;_<3;_++){const x=u(.68,.68,.08,n,0,0,0,l);x.rotation.z=_*Math.PI/6}u(.32,.32,.12,H("#4ff0ff",{glow:1.3}),0,0,.03,l);const c=$(0,.95,-.72,r);for(let _=0;_<3;_++){const x=u(1.05,1.05,.1,n,0,0,0,c);x.rotation.z=_*Math.PI/6}const h=$(0,2.78,.06,t),f=1.1;u(1.24,1,f,e,0,.5,0,h),u(1.02,.34,.08,"#1b2438",0,.58,f/2+.02,h),u(.28,.22,.06,H("#5ff2ff",{glow:1.4,flat:!0}),-.24,.58,f/2+.06,h),u(.28,.22,.06,H("#5ff2ff",{glow:1.4,flat:!0}),.24,.58,f/2+.06,h),u(.56,.14,.05,"#2b3448",0,.24,f/2+.03,h),u(.42,.06,.05,H("#ffd93b",{glow:.7,flat:!0}),0,.24,f/2+.05,h),u(1.3,.24,1.16,s,0,1.08,0,h),u(.14,.55,.14,e,0,1.45,0,h),u(.28,.28,.28,H("#ff6b4a",{glow:1.2}),0,1.78,0,h);const d=$(-1.38,2.45,0,t),p=$(1.38,2.45,0,t);for(const[_,x]of[[d,-1],[p,1]])u(.82,.64,.88,n,x*.06,.1,0,_),u(.56,1.05,.6,s,0,-.58,0,_),u(.92,.82,.92,e,0,-1.36,.04,_),u(.45,.45,.1,H("#5ff2ff",{glow:1}),0,-1.36,.52,_);return{root:i,rig:t,legL:a,legR:o,body:r,head:h,armL:d,armR:p,gearB:c,gearF:l,colors:["#3668c4","#ffd93b","#5ff2ff","#a7b0ba"]}}function Vg(){const i=new It,t=$(0,0,0,i),e=ct("gold"),n=ct("metal"),s="#6a38b8",a="#d63a52",o=$(-.68,1.42,0,t),r=$(.68,1.42,0,t);for(const m of[o,r])u(.76,1.42,.82,s,0,-.71,0,m),u(.88,.36,1.1,e,0,-1.24,.12,m),u(.8,.18,.86,e,0,-.45,0,m);const l=$(0,1.42,0,t);u(2.45,1.92,1.5,s,0,.96,0,l),u(2.54,.24,1.58,e,0,.16,0,l),u(2.54,.24,1.58,e,0,1.82,0,l);const c=$(0,1.02,.82,l);for(let m=0;m<4;m++){const E=u(.86,.86,.1,e,0,0,0,c);E.rotation.z=m*Math.PI/8}u(.42,.42,.14,H("#ff5ae0",{glow:1.4}),0,0,.04,c);const h=u(2.2,2.35,.14,a,0,.55,-.84,l);h.rotation.x=.14,u(2.26,.22,.18,"#fff7e6",0,1.72,-.82,l);const f=$(0,1.25,-.96,l);for(let m=0;m<3;m++){const E=u(1.35,1.35,.1,e,0,0,0,f);E.rotation.z=m*Math.PI/6}const d=$(0,3.34,.08,t),p=1.26;u(1.42,1.18,p,n,0,.59,0,d);const _=$(0,.05,0,d);rn(_,p,{glowEyes:"#ffd93b",mouth:"none",eyeY:.62,eyeTall:.26}),u(.76,.16,.1,"#ffffff",0,.36,p/2+.06,d),u(.22,.22,.1,"#ffffff",-.42,.42,p/2+.06,d),u(.22,.22,.1,"#ffffff",.42,.42,p/2+.06,d),u(.44,.1,.05,"#2a1838",0,.2,p/2+.04,d),u(1.52,.32,1.38,e,0,1.3,0,d);for(const[m,E]of[[-.56,.56],[0,.58],[.56,.56],[-.56,-.56],[.56,-.56]])u(.24,.44,.24,e,m,1.66,E,d);u(.26,.26,.1,H("#ff3b5c",{glow:1.2}),0,1.36,.72,d),u(.2,.2,.1,H("#4fd8ff",{glow:1.2}),-.5,1.36,.72,d),u(.2,.2,.1,H("#7cff6b",{glow:1.2}),.5,1.36,.72,d);const x=$(-1.66,2.95,0,t),g=$(1.66,2.95,0,t);for(const[m,E]of[[x,-1],[g,1]])u(1,.82,1.05,e,E*.08,.14,0,m),u(.68,1.28,.72,s,0,-.68,0,m),u(1.12,1,1.12,e,0,-1.62,.05,m),u(.55,.55,.14,H("#ff5ae0",{glow:1.2}),0,-1.62,.62,m);return{root:i,rig:t,legL:o,legR:r,body:l,head:d,armL:x,armR:g,gearB:f,gearF:c,colors:["#6a38b8","#ffd93b","#ff5ae0","#d63a52","#4fd8ff"]}}function Wg(){const i=_n({skin:"#76c44e",shirt:"#3a868c",sleeve:"#3a868c",pants:"#3e4c68",shoes:"#5a3b22",hands:"#76c44e",headSize:.74,face:{mouth:"grin",pupil:"#1a3818",blush:!1,eyeTall:.28}}),t=i.hs;for(const o of[-.18,.18])u(.09,.56,.44,"#6e4526",o,.34,0,i.body);u(.7,.11,.44,"#5a3820",0,.1,0,i.body),u(.14,.12,.05,"#e8b830",0,.1,.23,i.body);const e=ct("barrelWood"),n="#68737d";u(.98,.14,.98,e,0,t+.12,0,i.head),u(.98,.92,.14,e,0,t*.54,-.44,i.head),u(.14,.92,.92,e,-.44,t*.54,0,i.head),u(.14,.92,.92,e,.44,t*.54,0,i.head),u(1.02,.12,1.02,n,0,.04,0,i.head),u(1.02,.1,1.02,n,0,t+.04,0,i.head);for(const o of[-1,1])u(.12,.28,.28,"#4a535c",o*.54,t*.54,0,i.head);u(.94,.12,.12,n,0,t*.94,.44,i.head),u(.94,.12,.12,n,0,t*.12,.44,i.head);const s=new zt(new Ue(.74,.68,.04),new se({color:"#9ff6ff",transparent:!0,opacity:.28,depthWrite:!1}));s.position.set(0,t*.53,.46),s.userData.noFlash=!0,i.head.add(s);for(const[o,r,l,c,h,f]of[[-.22,t+.22,.18,.22,.12,.45],[.18,t+.23,-.1,.28,.12,.36],[.36,t+.04,.32,.14,.42,.12],[-.38,t+.06,.28,.12,.34,.12]])u(c,h,f,"#4b9e3d",o,r,l,i.head);const a=$(0,0,0,i.handR);return a.rotation.x=-.55,u(.09,.09,1.25,ct("wood"),0,0,.45,a),u(.34,.07,.56,ct("plank"),0,0,1.24,a),i.weapon=a,i.colors=["#76c44e","#8c5a32","#52deec","#4b9e3d"],i}function Cc(i=!1){const t=new It,e=$(0,0,0,t),n=i?.52:1.08,s=new ki({color:"#5cf4eb",emissive:new Nt("#1ea8b8"),emissiveIntensity:.55,transparent:!0,opacity:.68}),a=new zt(new Ue(n,n,n),s);a.position.y=n/2,a.castShadow=!0,e.add(a),u(n*.58,n*.58,n*.58,H("#22bfd0",{glow:.7}),0,n*.48,0,e),u(n*.22,n*.12,n*.12,H("#ffffff",{glow:.9,flat:!0}),-n*.28,n*.82,n*.44,e);const o=$(0,0,0,e);return rn(o,n,{eye:"#102830",pupil:"#0b1c22",mouth:"smile",mouthColor:"#10303a",blushColor:"#88fff6",eyeY:.54,mouthY:.28,eyeTall:.22}),{root:t,rig:e,outer:a,size:n,colors:["#5cf4eb","#22bfd0","#b6ffff"]}}function Xg(){const i="#ecebe2",t=_n({skin:i,shirt:"#dddbd0",sleeve:i,pants:"#d2d0c5",shoes:"#b8b6aa",hands:i,headSize:.78,bodyW:.52,limbW:.18,face:{eye:"#2b283a",pupil:"#8be8ff",mouth:"smile",mouthColor:"#484356",blush:!1,eyeTall:.28}});for(const a of[.18,.32,.46])u(.54,.04,.42,"#a8a69a",0,a,0,t.body);const e=$(-.08,.08,.28,t.handL);u(.86,1.04,.14,ct("mossyCrypt"),0,0,0,e),u(.92,.1,.18,"#5a6b6c",0,.5,0,e),u(.92,.1,.18,"#5a6b6c",0,-.5,0,e);const n=H("#a2c8be",{glow:.35});u(.46,.08,.05,n,0,.2,.09,e),u(.08,.44,.05,n,.2,.02,.09,e),u(.42,.08,.05,n,.02,-.18,.09,e),u(.08,.26,.05,n,-.16,-.04,.09,e),u(.22,.08,.05,n,-.02,.05,.09,e),u(.32,.14,.18,"#4f9e44",-.22,.54,.02,e),t.shield=e;const s=$(0,0,0,t.handR);return s.rotation.x=-.5,u(.14,.06,.88,ct("metal"),0,0,.62,s),u(.36,.08,.09,"#7a5230",0,0,.18,s),u(.08,.08,.24,"#5a3a20",0,0,.02,s),t.weapon=s,t.colors=[i,"#6f8588","#4f9e44","#a7b0ba"],t}function qg(){const i=new It,t=$(0,.85,0,i),e="#3d80c8",n="#f4e09a",s="#e8c468";u(.95,.5,.95,e,0,.22,0,t),u(.95,.44,.95,n,0,-.22,0,t),u(.78,.16,.78,e,0,.52,0,t),u(.78,.14,.78,n,0,-.48,0,t);const a=$(0,-.35,0,t);rn(a,.96,{mouth:"o",mouthColor:"#c8723a",eyeY:.52,mouthY:.26,pupil:"#162844"});const o=[[0,.66,0],[.55,.26,.3],[-.55,.26,.3],[.55,.26,-.3],[-.55,.26,-.3],[.54,-.24,.28],[-.54,-.24,.28],[.3,.56,.32],[-.3,.56,.32],[.3,.56,-.32],[-.3,.56,-.32],[0,-.62,.2],[0,.2,-.58],[0,-.2,-.58]];for(const[h,f,d]of o)u(.14,.14,.14,f>0?"#68b4f4":s,h,f,d,t);const r=$(-.54,0,.05,t);u(.28,.14,.24,"#7ac6ff",-.14,0,0,r);const l=$(.54,0,.05,t);u(.28,.14,.24,"#7ac6ff",.14,0,0,l);const c=$(0,.04,-.52,t);return u(.1,.44,.34,"#5ba8ee",0,0,-.16,c),{root:i,rig:t,finL:r,finR:l,tail:c,colors:[e,n,"#7ac6ff","#ffd93b"]}}function Yg(){const i=new It,t=$(0,1.5,0,i),e="#6e42ad",n="#4a2a7d",s=H("#4ef6ff",{glow:1});u(.46,.52,.42,n,0,-.14,0,t);const a=$(0,.08,.1,t),o=.54;u(o,o,o,e,0,o/2,0,a),rn(a,o,{glowEyes:"#ff96e6",mouth:"smile",mouthColor:"#ffffff",eyeY:.52,mouthY:.22});for(const c of[-1,1])u(.14,.26,.12,e,c*.2,o+.1,0,a),u(.08,.16,.05,"#b67aff",c*.2,o+.08,.05,a);const r=$(-.22,.06,-.04,t);u(.75,.06,.48,e,-.38,0,0,r),u(.48,.06,.36,e,-.92,.05,.04,r),u(1.18,.08,.09,s,-.6,.02,.24,r),u(.95,.07,.08,s,-.58,.02,-.22,r);const l=$(.22,.06,-.04,t);return u(.75,.06,.48,e,.38,0,0,l),u(.48,.06,.36,e,.92,.05,.04,l),u(1.18,.08,.09,s,.6,.02,.24,l),u(.95,.07,.08,s,.58,.02,-.22,l),{root:i,rig:t,head:a,wingL:r,wingR:l,colors:[e,"#4ef6ff","#b67aff","#ff96e6"]}}function jg(){const i=new It,t=$(0,0,0,i),e="#e6722a",n="#f5923e",s="#b64a16",a=ct("mossyCrypt"),o=$(0,.72,0,t);u(1.9,.85,1.85,e,0,.32,0,o),u(1.65,.3,1.55,n,0,.8,0,o);for(const f of[-.42,.42])u(.16,.34,.16,e,f,.72,.88,o),u(.26,.26,.22,"#ffffff",f,.92,.92,o),u(.14,.14,.06,"#1e1828",f,.92,1.04,o);u(.56,.1,.06,"#5c1f0a",0,.28,.94,o);const r=$(0,.95,-.1,o);u(1.85,.36,1.55,a,0,.14,0,r);for(const f of[-.66,.66])u(.42,1.15,.48,a,f,.85,0,r);u(1.76,.42,.54,a,0,1.56,0,r),u(1.25,.24,.48,ct("cryptStone"),0,1.84,0,r),u(.45,.22,.58,"#4ea042",-.52,1.72,.04,r),u(.22,.58,.14,"#4ea042",-.78,1.24,.28,r),u(.32,.18,.56,"#5ab84c",.48,.36,.45,r);const l=[];for(const f of[-1,1])for(let d=0;d<3;d++){const p=.48-d*.48,_=$(f*.92,.55,p,t);u(.68,.22,.22,s,f*.34,.02,0,_);const x=u(.22,.68,.22,e,f*.68,-.26,0,_);x.rotation.z=f*.22,l.push({p:_,sx:f,i:d})}const c=$(-.98,.85,.72,t),h=$(.98,.85,.72,t);for(const[f,d]of[[c,-1],[h,1]])u(.42,.38,.65,s,d*.18,0,.28,f),u(.76,.64,.92,n,d*.26,.06,.95,f),u(.3,.22,.48,e,d*.04,.22,1.54,f),u(.3,.2,.46,s,d*.04,-.14,1.52,f);return{root:i,rig:t,body:o,legs:l,armL:c,armR:h,colors:[e,n,"#6f8588","#4ea042","#7ef6ff"]}}function Zg(){const i="#ecebe2",t="#225e66",e="#59328f",n=ct("gold"),s=_n({skin:i,shirt:t,sleeve:t,pants:e,shoes:"#2c1f44",hands:i,headSize:.92,legH:.78,bodyH:.98,bodyW:.88,limbW:.3,face:{eye:"#1a1e2e",pupil:"#5ff6ff",mouth:"smile",mouthColor:"#363244",blush:!1,eyeTall:.3}}),a=s.hs;u(1.06,.72,.66,e,0,-.34,0,s.body),u(1.1,.12,.7,n,0,-.66,0,s.body),u(.32,.92,.48,e,0,.42,.04,s.body),u(.92,.12,.48,n,0,.12,0,s.body),u(.24,.28,.08,H("#4ff4ff",{glow:1.2}),0,.68,.26,s.body);for(const c of[s.armL,s.armR])u(.46,.24,.48,e,0,.04,0,c),u(.48,.08,.5,n,0,.16,0,c);u(a+.18,.22,a+.18,t,0,a+.06,0,s.head),u(.14,a+.1,a+.18,t,-(a/2+.09),a*.52,0,s.head),u(.14,a+.1,a+.18,t,a/2+.09,a*.52,0,s.head),u(a+.18,a+.12,.16,t,0,a*.52,-(a/2+.08),s.head),u(a+.22,.24,a+.22,n,0,a+.24,0,s.head);for(const[c,h]of[[-.4,.44],[0,.46],[.4,.44],[-.4,-.44],[.4,-.44]])u(.18,.28,.18,n,c,a+.48,h,s.head);u(.18,.18,.06,H("#4ff4ff",{glow:1.3}),0,a+.26,a/2+.14,s.head);const o=$(0,0,0,s.handR);u(.12,2.35,.12,ct("metal"),0,.45,0,o),u(.32,.14,.32,n,0,1.56,0,o);const r=$(0,1.98,0,o),l=u(.38,.58,.38,H("#52ecff",{glow:1.3}),0,0,0,r);return l.rotation.y=Math.PI/4,u(.22,.72,.22,H("#d6ffff",{glow:1.5}),0,.04,0,r),s.root.scale.setScalar(1.28),s.staff=o,s.crystal=r,s.colors=[t,e,"#ffd93b","#52ecff",i],s}function $g(){const i=new It,t=$(0,0,0,i),e=ct("mossyCrypt"),n=ct("cryptStone"),s="#52a044",a=H("#4cf8ff",{glow:1.4,flat:!0}),o=$(-.74,1.5,0,t),r=$(.74,1.5,0,t);for(const[g,m]of[[o,-1],[r,1]])u(.84,1.5,.9,e,0,-.75,0,g),u(.96,.36,1.12,n,0,-1.32,.1,g),u(.46,.1,.06,a,0,-.58,.47,g),u(.1,.34,.06,a,m*.16,-.78,.47,g),u(.42,.18,.4,s,m*.2,-.15,.28,g);const l=$(0,1.5,0,t);u(2.65,2.05,1.58,e,0,1.02,0,l),u(2.74,.3,1.66,s,0,1.98,0,l),u(.92,.92,.16,"#26383e",0,1.08,.78,l);const c=$(0,1.08,.9,l);u(.56,.56,.56,H("#4cf8ff",{glow:1.5}),0,0,0,c).rotation.set(Math.PI/4,Math.PI/4,0),u(.28,.28,.28,H("#ffffff",{glow:1.8,flat:!0}),0,0,.1,c);for(const g of[-1,1])u(.42,.1,.06,a,g*.85,1.32,.81,l),u(.1,.44,.06,a,g*.98,1.12,.81,l),u(.34,.1,.06,a,g*.82,.92,.81,l);const f=$(0,3.55,.08,t),d=1.24;u(1.38,1.16,d,e,0,.58,0,f),u(1.44,.24,d+.08,s,0,1.18,0,f);const p=$(0,.06,0,f);rn(p,d,{glowEyes:"#62fbff",mouth:"none",eyeY:.58,eyeTall:.22}),u(.84,.14,.08,n,0,.92,d/2+.03,f),u(.54,.1,.06,"#28363a",0,.22,d/2+.03,f);const _=$(-1.76,3.12,0,t),x=$(1.76,3.12,0,t);for(const[g,m]of[[_,-1],[x,1]])u(1.08,.92,1.12,e,Ra(m)*.08,.16,0,g),u(1.12,.22,1.16,s,Ra(m)*.08,.62,0,g),u(.76,1.36,.82,n,0,-.72,0,g),u(1.16,1.06,1.16,e,0,-1.72,.06,g),u(.42,.1,.06,a,Ra(m)*.1,.18,.58,g),u(.1,.42,.06,a,Ra(m)*.25,.02,.58,g),u(.46,.1,.06,a,0,-1.62,.66,g),u(.1,.4,.06,a,0,-1.8,.66,g);return{root:i,rig:t,legL:o,legR:r,body:l,head:f,armL:_,armR:x,core:c,colors:["#6f8588","#52a044","#4cf8ff","#ffffff"]}}function Ra(i){return i<0?-1:1}const Kg={zombie:{name:"Goofy Zombie",hp:60,speed:2.55,radius:.55,dmg:14,range:1.48,cd:1.18,stars:16,coins:[5,8],heartChance:1,heartValue:15,build:Bg},skeleton:{name:"Skeleton Archer",hp:49,speed:2.8,radius:.52,dmg:12,range:8.8,cd:1.75,stars:20,coins:[5,8],heartChance:1,heartValue:15,build:Fg},boss:{name:"CAPTAIN CLANK JR.",tier:"MINI-BOSS",tierClass:"mini",hp:690,damageScale:.7,speed:2.45,radius:1.25,dmg:24,slamDmg:29,chargeDmg:22,punchDmg:19,slamRad:4.3,range:2.4,cd:1.35,stars:45,coins:[40,40],heartDrops:3,heartValue:20,build:Og,isBoss:!0},bramble:{name:"BRAMBLE CHOMPER",tier:"MINI-BOSS",tierClass:"mini",hp:648,damageScale:.7,speed:2.35,radius:1.3,dmg:22,slamDmg:26,punchDmg:18,slamRad:4.5,range:2.5,cd:1.4,stars:45,coins:[40,40],heartDrops:3,heartValue:20,build:Hg,isBoss:!0},midboss:{name:"GENERAL GEARBOT",tier:"MIDDLE BOSS",tierClass:"middle",hp:1044,damageScale:.7,speed:2.55,radius:1.45,dmg:26,slamDmg:32,chargeDmg:24,punchDmg:22,slamRad:4.9,range:2.8,cd:1.25,stars:65,coins:[75,75],heartDrops:4,heartValue:20,build:Gg,isBoss:!0},finalboss:{name:"EMPEROR CLANK-REX",tier:"FINAL BOSS",tierClass:"final",hp:1548,damageScale:.7,speed:2.65,radius:1.7,dmg:30,slamDmg:34,chargeDmg:26,punchDmg:24,slamRad:5.5,range:3.1,cd:1.15,stars:100,coins:[150,150],heartDrops:5,heartValue:20,build:Vg,isBoss:!0},bubbleDiver:{name:"Bubble Diver",hp:72,speed:2.65,radius:.58,dmg:17,range:1.6,cd:1.25,stars:18,coins:[5,8],heartChance:1,heartValue:15,build:Wg},crystalSlime:{name:"Crystal Slime",hp:66,speed:2.45,radius:.62,dmg:15,range:1.35,cd:1.2,stars:16,coins:[5,8],heartChance:.75,heartValue:15,splits:!0,build:()=>Cc(!1)},miniSlime:{name:"Mini Crystal Slime",hp:28,speed:3.1,radius:.36,dmg:10,range:1.05,cd:1.05,stars:12,coins:[2,3],heartChance:1,heartValue:15,build:()=>Cc(!0)},shieldSkeleton:{name:"Shield Skeleton",hp:78,speed:2.5,radius:.58,dmg:18,range:1.55,cd:1.25,stars:20,coins:[12,15],heartChance:1,heartValue:15,hasShield:!0,build:Xg},glowPuffer:{name:"Glow-Puffer",hp:58,speed:2.75,radius:.58,dmg:0,range:2.4,cd:2.6,stars:18,coins:[12,15],heartChance:1,heartValue:15,flying:!0,build:qg},crystalBat:{name:"Crystal Bat",hp:54,speed:3.55,radius:.5,dmg:16,range:7.5,cd:2.2,stars:18,coins:[2,3],heartChance:1,heartValue:15,flying:!0,build:Yg},snapperClaw:{name:"SNAPPER CLAW",tier:"MINI-BOSS",tierClass:"mini",hp:780,damageScale:.7,speed:2.8,radius:1.5,dmg:24,slamDmg:28,punchDmg:20,slamRad:4.6,range:2.7,cd:1.3,stars:55,coins:[40,40],heartDrops:3,heartValue:20,build:jg,isBoss:!0},cryptCaller:{name:"CRYPT CALLER",tier:"MIDDLE BOSS",tierClass:"middle",hp:1180,damageScale:.7,speed:2.65,radius:1.1,dmg:26,slamDmg:30,punchDmg:20,slamRad:5,range:7.5,cd:1.4,stars:75,coins:[75,75],heartDrops:4,heartValue:20,build:Zg,isBoss:!0},sunkenTitan:{name:"THE SUNKEN TITAN",tier:"BIG BOSS",tierClass:"titan",hp:1750,damageScale:.7,speed:2.5,radius:1.8,dmg:32,slamDmg:36,punchDmg:26,slamRad:5.6,range:3.3,cd:1.2,stars:100,coins:[150,150],heartDrops:5,heartValue:20,build:$g,isBoss:!0}};class Ca{constructor(t,e,n,s,a,o,r,l=null,c={}){this.scene=t,this.kind=e,this.spec=Kg[e],this.fx=s,this.projectiles=a,this.pickups=o,this.onDefeat=r,this.onSummon=l,this.miniParty=!!c.miniParty,this.model=this.spec.build(),this.root=this.model.root,this.pos=n.clone(),this.pos.y=0,this.yaw=0,this.baseScale=this.miniParty?.56:1,this.radius=this.spec.radius*(this.miniParty?.65:1),this.maxHp=this.miniParty?Math.max(10,Math.round(this.spec.hp*.3)):this.spec.hp,this.hp=this.maxHp,this.alive=!0,this.isBoss=!!this.spec.isBoss&&!this.miniParty,this.phase2=!1,this.animT=Math.random()*6,this.spawnPop=.4,this.flashT=0,this.slowT=0,this.frozenT=0,this.iceMesh=null,this.cd=.7+Math.random()*.45,this.knockVel=new M,this.nav={avoidSide:Math.random()<.5?1:-1},this.state="chase",this.stateT=0,this.slamCd=2.8,this.specialCd=4.6,this.summonCd=8.5,this.bubbleCd=3.2,this.beamTicks=0,this.beamAngle=0,this.strafeDir=Math.random()<.5?1:-1,this.strafeT=2.4,this.chargeDir=new M,this.leapStart=new M,this.leapTarget=new M,this.swoopDir=new M,this.telegraph=null,this.isBoss||this._buildMiniBar(),this.root.position.copy(this.pos),this.root.scale.setScalar(.01),t.add(this.root),this.fx.puff(this.pos,this.isBoss?14:7,"#ffffff"),tt.play("spawn")}_buildMiniBar(){const t=new It;t.position.y=this.kind==="crystalBat"?2.55:this.kind==="miniSlime"?1.15:2.35;const e=new zt(new Li(1.1,.16),new se({color:"#1b1d2a",side:_e})),n=new zt(new Li(1.02,.1),new se({color:"#ff5268",side:_e}));n.position.z=.01,e.userData.noFlash=n.userData.noFlash=!0,t.add(e,n),t.visible=!1,this.root.add(t),this.bar={g:t,fill:n}}takeDamage(t,{knockDir:e=null,knockback:n=2.5,crit:s=!1,slow:a=0,word:o=null,attackerPos:r=null,bypassShield:l=!1}={}){if(!this.alive)return;if(this.spec.hasShield&&!l&&r){const h=Math.atan2(r.x-this.pos.x,r.z-this.pos.z);if(Math.abs(Me(this.yaw,h))<1.12){tt.play("tink"),this.fx.burst(this.pos.clone().add(new M(Math.sin(this.yaw)*.6,1.1,Math.cos(this.yaw)*.6)),{count:10,colors:["#ffffff","#ffd93b","#bfeaff"],speed:5,up:3,size:.12,life:.35}),this.fx.text(this.pos.clone().add(new M(0,2.25,0)),"CLANG!",{color:"#e8f6ff",stroke:"#2c4654",size:.66,life:.7}),e&&this.knockVel.copy(e).setY(0).normalize().multiplyScalar(1.8);return}}const c=this.spec.damageScale?Math.max(1,Math.round(t*this.spec.damageScale)):t;if(this.hp=Math.max(0,this.hp-c),this.flashT=.12,Ms(this.root,!0,vs),a>0&&(this.slowT=Math.max(this.slowT,a)),this.bar){this.bar.g.visible=!0;const h=Math.max(.01,this.hp/this.maxHp);this.bar.fill.scale.x=h,this.bar.fill.position.x=-(1-h)*.51}if(tt.play("bonk"),this.fx.bonk(this.pos,o),this.fx.damage(this.pos,c,{crit:s}),e&&!this.isBoss?this.knockVel.copy(e).setY(0).normalize().multiplyScalar(n):e&&this.isBoss&&this.knockVel.copy(e).setY(0).normalize().multiplyScalar(n*.16),(this.kind==="finalboss"||this.kind==="sunkenTitan")&&!this.phase2&&this.hp>0&&this.hp<=this.maxHp*.5){this.phase2=!0,tt.play("super"),this.fx.shake(.75),this.fx.sparkleRing(this.pos,3.4,18,"star"),this.fx.confetti(this.pos.clone().add(new M(0,2.5,0)),45);const h=this.kind==="sunkenTitan"?"TIDAL OVERDRIVE!":"SUPER ROYAL MODE!";this.fx.text(this.pos.clone().add(new M(0,4.7,0)),h,{color:this.kind==="sunkenTitan"?"#5cf8ff":"#ffd93b",stroke:"#16384c",size:.85,life:1.6})}this.hp<=0&&this.die()}freeze(t=4){if(this.alive){if(this.frozenT=Math.max(this.frozenT,t),this._clearTelegraph(),!this.iceMesh){const e=this.isBoss?3.4:1.55,n=this.isBoss?4.2:2.15,s=new ki({color:"#7ef8ff",emissive:new Nt("#28b8d8"),emissiveIntensity:.45,transparent:!0,opacity:.56});this.iceMesh=new zt(new Ue(e,n,e),s),this.iceMesh.position.y=n/2,this.iceMesh.userData.noFlash=!0,this.root.add(this.iceMesh)}this.iceMesh.visible=!0}}_shatterIce(){!this.iceMesh||!this.iceMesh.visible||(this.iceMesh.visible=!1,this.fx.burst(this.pos.clone().add(new M(0,1.1,0)),{count:14,colors:["#8ff8ff","#ffffff","#38d2ec"],speed:5,up:4.5,size:.16,life:.55}))}die(){if(!this.alive)return;if(this.alive=!1,this._shatterIce(),this._clearTelegraph(),this.scene.remove(this.root),this.spec.splits&&this.onSummon&&(this.onSummon(this.pos,"miniSlime",2),this.fx.text(this.pos.clone().add(new M(0,1.8,0)),"SPLIT!",{color:"#6ef8ff",stroke:"#124658",size:.62,life:.8})),tt.play("pop"),this.fx.pop(this.pos,this.model.colors||["#7cff6b"]),this.isBoss){const e=this.kind==="finalboss"||this.kind==="sunkenTitan"?140:90;this.fx.confetti(this.pos.clone().add(new M(0,2,0)),e),this.fx.shake(.85);const n=this.spec.heartDrops||3,s=this.spec.heartValue||20;for(let a=0;a<n;a++){const o=a/n*Math.PI*2;this.pickups.spawnHeart(this.pos.clone().add(new M(Math.cos(o)*1,0,Math.sin(o)*1)),s)}}else Math.random()<this.spec.heartChance&&this.pickups.spawnHeart(this.pos,this.spec.heartValue||15);const t=_h(oe.getEquippedArmor());if(t&&t.extraHeartChance&&Math.random()<t.extraHeartChance&&this.pickups.spawnHeart(this.pos.clone().add(new M(.65,0,-.55)),this.spec.heartValue||15),this.pickups.spawnStars(this.pos,this.isBoss?10:4,this.spec.stars),this.spec.coins){const[e,n]=this.spec.coins,s=e+Math.floor(Math.random()*(n-e+1));this.pickups.spawnCoins(this.pos,s,this.isBoss)}this.onDefeat&&this.onDefeat(this)}_clearTelegraph(){if(this.telegraph){this.scene.remove(this.telegraph.group);for(const t of this.telegraph.geos)t.dispose();for(const t of this.telegraph.mats)t.dispose();this.telegraph=null}}_createRingTelegraph(t,e,{color:n="#ff3b4f",fillCol:s="#ff4f5e",label:a="DANGER!"}={}){this._clearTelegraph();const o=new It;o.position.set(t.x,.09,t.z);const r=new on(e-.22,e,44),l=new se({color:n,transparent:!0,opacity:.95,side:_e,depthWrite:!1}),c=new zt(r,l);c.rotation.x=-Math.PI/2;const h=new Br(e,44),f=new se({color:s,transparent:!0,opacity:.24,side:_e,depthWrite:!1}),d=new zt(h,f);d.rotation.x=-Math.PI/2,d.scale.setScalar(.08),o.add(c,d),this.scene.add(o),this.telegraph={group:o,outer:c,fill:d,outerMat:l,fillMat:f,radius:e,center:t.clone(),geos:[r,h],mats:[l,f]},a&&this.fx.text(t.clone().add(new M(0,this.isBoss?3.8:2.2,0)),a,{color:n,stroke:"#3a1420",size:this.isBoss?.74:.56,life:.95}),tt.play("warn")}_createLineTelegraph(t,e,n=8.5){this._clearTelegraph();const s=new It;s.position.set(t.x,.1,t.z),s.rotation.y=e;const a=new Li(1.1,n),o=new se({color:"#ff4f7b",transparent:!0,opacity:.35,side:_e,depthWrite:!1}),r=new zt(a,o);r.rotation.x=-Math.PI/2,r.position.z=n/2,s.add(r),this.scene.add(s),this.telegraph={group:s,fillMat:o,outerMat:o,geos:[a],mats:[o]},tt.play("warn")}cleanup(){this._clearTelegraph(),this.scene.remove(this.root)}update(t,{player:e,pet:n,level:s,camera:a,enemies:o,zoneSpawns:r}){if(!this.alive)return;if(this.animT+=t,this.spawnPop>0){this.spawnPop=Math.max(0,this.spawnPop-t);const d=1-this.spawnPop/.4,p=d<.7?d/.7*1.12:1.12-(d-.7)/.3*.12;this.root.scale.setScalar(Math.max(.01,p*this.baseScale))}else this.root.scale.setScalar(this.baseScale);if(this.flashT>0&&(this.flashT-=t,this.flashT<=0&&Ms(this.root,!1,vs)),this.frozenT>0){this.frozenT-=t,this.bar&&this.bar.g.visible&&this.bar.g.quaternion.copy(a.quaternion),this.frozenT<=0&&this._shatterIce();return}this.slowT>0&&(this.slowT-=t,Math.random()<t*8&&this.fx.particle(this.pos.clone().add(new M((Math.random()-.5)*.9,1,(Math.random()-.5)*.9)),new M(0,.8,0),{color:"#8fe8ff",size:.12,life:.35,grav:0,floor:!1})),this.bar&&this.bar.g.visible&&this.bar.g.quaternion.copy(a.quaternion),this.knockVel.lengthSq()>.05&&(this.spec.flying?(this.pos.x+=this.knockVel.x*t,this.pos.z+=this.knockVel.z*t):wn(this.pos,this.knockVel.x*t,this.knockVel.z*t,this.radius,s),this.knockVel.multiplyScalar(Math.pow(.06,t))),this.cd>0&&(this.cd-=t);const l=(this.slowT>0?.48:1)*(this.phase2?1.18:1)*(this.miniParty?1.35:1);let c=e;const h=Math.hypot(e.pos.x-this.pos.x,e.pos.z-this.pos.z);n&&!n.napping&&!this.isBoss&&Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z)<h*.55&&(c=n);const f={player:e,pet:n,target:c,level:s,speedMult:l,enemies:o,zoneSpawns:r};switch(this.kind){case"skeleton":this._updateSkeleton(t,f);break;case"bubbleDiver":this._updateBubbleDiver(t,f);break;case"crystalSlime":case"miniSlime":this._updateSlime(t,f);break;case"glowPuffer":this._updateGlowPuffer(t,f);break;case"crystalBat":this._updateCrystalBat(t,f);break;case"snapperClaw":this._updateSnapperClaw(t,f);break;case"cryptCaller":this._updateCryptCaller(t,f);break;case"sunkenTitan":this._updateSunkenTitan(t,f);break;default:this.isBoss?this._updateLevel1Boss(t,f):this._updateMeleeMob(t,f)}this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}_updateMeleeMob(t,{target:e,level:n,speedMult:s,enemies:a}){const o=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,l=Math.hypot(o,r);if(this.state==="windup"){if(this.stateT-=t,this.model.armR.rotation.x=-2.35,this.spec.hasShield||(this.model.armL.rotation.x=-2.35),this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd,this.model.armR.rotation.x=-1,l<=this.spec.range+.65)){const f=new M(o,0,r).normalize();e.takeDamage?e.takeDamage(this.spec.dmg,f):e.takeHit&&e.takeHit(this.spec.dmg)}return}let c=!1,h=Math.atan2(o,r);if(l>this.spec.range){const f=this.spec.speed*s;h=hn(this.pos,e.pos,f,t,this.radius,n,this.nav,a),c=!0}else this.cd<=0&&(this.state="windup",this.stateT=.34);this.yaw+=Me(this.yaw,h)*Math.min(1,t*10),Un(this.model,this.animT*.9,c,{armBase:this.spec.hasShield?-.55:-1.35}),this.spec.hasShield&&(this.model.armL.rotation.x=-.9)}_updateBubbleDiver(t,{player:e,target:n,level:s,speedMult:a,enemies:o}){const r=s.isWater&&s.isWater(this.pos.x,this.pos.z),l=r?1.4:1;this.bubbleCd-=t,r&&Math.random()<t*8&&this.fx.particle(this.pos.clone().add(new M(0,.2,0)),new M((Math.random()-.5)*2,2.2,(Math.random()-.5)*2),{color:"#8ff8ff",size:.1,life:.35});const c=n.pos.x-this.pos.x,h=n.pos.z-this.pos.z,f=Math.hypot(c,h);if(this.state==="bubble"){if(this.stateT-=t,this.yaw+=Me(this.yaw,Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z))*Math.min(1,t*10),this.stateT<=0){this.state="chase",this.bubbleCd=4.6;const d=new M(Math.sin(this.yaw),0,Math.cos(this.yaw));this.projectiles.spawn({kind:"bubble",team:"enemy",trapBubble:!0,pos:this.pos.clone().add(new M(0,1.35,0)).addScaledVector(d,.7),vel:d.multiplyScalar(7.4),dmg:0,radius:.55,life:3,trailColor:"#9ff8ff"}),tt.play("pop")}return}if(this.bubbleCd<=0&&f>3.2&&f<11.5&&e.bubbleT<=0){this.state="bubble",this.stateT=.45;return}this._updateMeleeMob(t,{target:n,level:s,speedMult:a*l,enemies:o})}_updateSlime(t,{target:e,level:n,speedMult:s,enemies:a}){const o=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,l=Math.hypot(o,r),c=this.kind==="miniSlime"?8.5:5.5,h=Math.abs(Math.sin(this.animT*c));this.model.rig.position.y=h*(this.kind==="miniSlime"?.55:.78);const f=1+(.5-h)*.24;this.model.rig.scale.set(f,1/f,f);let d=Math.atan2(o,r);if(l>this.spec.range){const p=this.spec.speed*s*(.45+h*.9);d=hn(this.pos,e.pos,p,t,this.radius,n,this.nav,a)}else if(this.cd<=0){this.cd=this.spec.cd;const p=new M(o,0,r).normalize();e.takeDamage?e.takeDamage(this.spec.dmg,p):e.takeHit&&e.takeHit(this.spec.dmg)}this.yaw+=Me(this.yaw,d)*Math.min(1,t*10)}_updateGlowPuffer(t,{player:e,level:n,speedMult:s}){this.model.finL.rotation.z=Math.sin(this.animT*14)*.45,this.model.finR.rotation.z=-Math.sin(this.animT*14)*.45,this.model.tail.rotation.y=Math.sin(this.animT*11)*.4,this.model.rig.position.y=.85+Math.sin(this.animT*3.5)*.14;const a=e.pos.x-this.pos.x,o=e.pos.z-this.pos.z,r=Math.hypot(a,o);if(this.yaw+=Me(this.yaw,Math.atan2(a,o))*Math.min(1,t*8),this.state==="puff"){this.stateT-=t;const l=1-Math.max(0,this.stateT/1),c=1+l*.62;if(this.model.rig.scale.setScalar(c),this.telegraph&&(this.telegraph.fill.scale.setScalar(.12+l*.88),this.telegraph.fillMat.opacity=.2+l*.35),this.stateT<=0&&(this._clearTelegraph(),this.model.rig.scale.setScalar(1),this.state="chase",this.cd=this.spec.cd,this.fx.ring(this.pos,3.6,"#ffd93b",.4),this.fx.burst(this.pos.clone().add(new M(0,.9,0)),{count:18,colors:["#ffd93b","#7ef8ff","#ffffff","#3d80c8"],speed:5.5,up:4,size:.15,life:.55}),tt.play("pop"),r<=3.6+e.radius)){const f=e.pos.clone().sub(this.pos).setY(0).normalize();e.bounce(f,11.5)}return}if(this.model.rig.scale.setScalar(1),r>this.spec.range){const l=this.spec.speed*s,c=this.pos.x+a/r*l*t,h=this.pos.z+o/r*l*t;n.isLand(c,h)&&(this.pos.x=c,this.pos.z=h)}else this.cd<=0&&(this.state="puff",this.stateT=1,this._createRingTelegraph(this.pos,3.6,{color:"#ffd93b",fillCol:"#ffe868",label:"PUFF!"}))}_updateCrystalBat(t,{player:e,level:n,speedMult:s}){this.model.wingL.rotation.z=Math.sin(this.animT*18)*.72,this.model.wingR.rotation.z=-Math.sin(this.animT*18)*.72,this.model.rig.position.y=(this.state==="swoop"?.95:1.55)+Math.sin(this.animT*5)*.15;const a=e.pos.x-this.pos.x,o=e.pos.z-this.pos.z,r=Math.hypot(a,o);if(this.state==="aimSwoop"){this.stateT-=t,this.stateT<=0&&(this._clearTelegraph(),this.state="swoop",this.stateT=.58,this.swoopHit=!1,tt.play("whoosh"));return}if(this.state==="swoop"){this.stateT-=t;const l=14.5*s,c=this.pos.x+this.swoopDir.x*l*t,h=this.pos.z+this.swoopDir.z*l*t;n.isLand(c,h)&&(this.pos.x=c,this.pos.z=h),!this.swoopHit&&r<e.radius+.75&&(this.swoopHit=!0,e.takeDamage(this.spec.dmg,this.swoopDir)),this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd);return}if(this.yaw+=Me(this.yaw,Math.atan2(a,o))*Math.min(1,t*10),r>this.spec.range){const l=this.spec.speed*s,c=this.pos.x+a/r*l*t,h=this.pos.z+o/r*l*t;n.isLand(c,h)&&(this.pos.x=c,this.pos.z=h)}else if(this.cd<=0&&r>1.8){this.state="aimSwoop",this.stateT=.78;const l=Math.atan2(a,o);this.yaw=l,this.swoopDir.set(Math.sin(l),0,Math.cos(l)),this._createLineTelegraph(this.pos,l,8.5)}}_updateSkeleton(t,{target:e,level:n,speedMult:s,enemies:a}){const o=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,l=Math.hypot(o,r);if(this.state==="shoot"){if(this.yaw+=Me(this.yaw,Math.atan2(o,r))*Math.min(1,t*9),this.stateT-=t,this.model.armL.rotation.x=-1.55,this.model.armR.rotation.x=-1.55,this.stateT<=0){this.state="chase",this.cd=this.spec.cd;const d=new M(Math.sin(this.yaw),0,Math.cos(this.yaw));this.projectiles.spawn({kind:"enemyArrow",team:"enemy",pos:this.pos.clone().add(new M(0,1.05,0)).addScaledVector(d,.7),vel:d.multiplyScalar(12.2),dmg:this.spec.dmg,radius:.36,life:2.3,trailColor:"#ff7a7a"}),tt.play("shoot")}return}let c=!1,h=Math.atan2(o,r);const f=this.spec.speed*s;if(l>this.spec.range)h=hn(this.pos,e.pos,f,t,this.radius,n,this.nav,a),c=!0;else if(l<4.5){const d=new M(this.pos.x-o/Math.max(.1,l)*3,0,this.pos.z-r/Math.max(.1,l)*3);hn(this.pos,d,f*.85,t,this.radius,n,this.nav,a),c=!0}else this.cd<=0&&(this.state="shoot",this.stateT=.44,this.fx.sprite(this.pos.clone().add(new M(0,1.5,0)),"sparkle",{life:.35,scale:.7,color:"#ff8888"}));this.yaw+=Me(this.yaw,h)*Math.min(1,t*9),Un(this.model,this.animT,c)}_updateSnapperClaw(t,{player:e,pet:n,level:s,speedMult:a,enemies:o}){const r=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,c=Math.hypot(r,l);this.slamCd-=t,this.specialCd-=t;for(const x of this.model.legs)x.p.rotation.z=Math.sin(this.animT*12+x.i*1.4)*.22*x.sx;if(this.model.armL.rotation.y=Math.sin(this.animT*6)*.16,this.model.armR.rotation.y=-Math.sin(this.animT*6)*.16,this.state==="slam"){this.stateT-=t;const x=1-Math.max(0,this.stateT/1.15);if(this.model.armL.rotation.x=-x*1.8,this.model.armR.rotation.x=-x*1.8,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+x*.9),this.telegraph.fillMat.opacity=.24+x*.36),this.stateT<=0){const g=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.model.armL.rotation.x=0,this.model.armR.rotation.x=0,this.state="chase",this.slamCd=4.4,this._slamImpact(this.pos,g,this.spec.slamDmg,e,n)}return}if(this.state==="beam"){this.stateT-=t;const x=1-Math.max(0,this.stateT/1.5),g=this.beamAngle-.85+x*1.7;if(this.yaw=g,this.beamTicks-=t,this.beamTicks<=0){this.beamTicks=.16;const m=new M(Math.sin(g),0,Math.cos(g));this.projectiles.spawn({kind:"bubble",team:"enemy",trapBubble:!0,pos:this.pos.clone().add(new M(0,1.15,0)).addScaledVector(m,1.5),vel:m.multiplyScalar(10.5),dmg:10,radius:.56,life:1.8,trailColor:"#7ef8ff"}),tt.play("pop")}this.stateT<=0&&(this.state="chase",this.specialCd=5.2);return}if(this.yaw+=Me(this.yaw,Math.atan2(r,l))*Math.min(1,t*8),this.slamCd<=0&&c<5.6){this.state="slam",this.stateT=1.15,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:"CLAW CRUSH!"});return}if(this.specialCd<=0&&c<13.5){this.state="beam",this.stateT=1.5,this.beamTicks=0,this.beamAngle=Math.atan2(r,l),this.fx.text(this.pos.clone().add(new M(0,3.6,0)),"BUBBLE BEAM!",{color:"#7ef8ff",stroke:"#10445a",size:.72,life:1}),tt.play("warn");return}this.strafeT-=t,this.strafeT<=0&&(this.strafeT=2+Math.random()*1.5,this.strafeDir*=-1);const h=Math.atan2(r,l),d=c>4.2?1:-.3,p=this.pos.x+(Math.sin(h)*d+Math.cos(h)*this.strafeDir*.9)*3.5,_=this.pos.z+(Math.cos(h)*d-Math.sin(h)*this.strafeDir*.9)*3.5;hn(this.pos,new M(p,0,_),this.spec.speed*a,t,this.radius,s,this.nav,o)}_updateCryptCaller(t,{player:e,pet:n,level:s,speedMult:a,enemies:o,zoneSpawns:r}){this.model.crystal&&(this.model.crystal.rotation.y+=t*3.5);const l=e.pos.x-this.pos.x,c=e.pos.z-this.pos.z,h=Math.hypot(l,c);if(this.slamCd-=t,this.specialCd-=t,this.summonCd-=t,this.state==="slam"){this.stateT-=t;const d=1-Math.max(0,this.stateT/1.15);if(this.model.armR.rotation.x=-2.4,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+d*.9),this.telegraph.fillMat.opacity=.24+d*.36),this.stateT<=0){const p=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.state="chase",this.slamCd=4.8,this._slamImpact(this.pos,p,this.spec.slamDmg,e,n)}return}if(this.state==="volley"){if(this.stateT-=t,this.model.armR.rotation.x=-1.9,this.stateT<=0){this.state="chase",this.cd=1.6;const d=Math.atan2(l,c),p=this.pos.clone().add(new M(0,1.8,0));for(const _ of[-.42,-.21,0,.21,.42]){const x=d+_;this.projectiles.spawn({kind:"crystalBolt",team:"enemy",pos:p,vel:new M(Math.sin(x)*11.8,0,Math.cos(x)*11.8),dmg:16,radius:.42,life:2.6,trailColor:"#52f4ff"})}tt.play("magic")}return}if(this.yaw+=Me(this.yaw,Math.atan2(l,c))*Math.min(1,t*9),this.specialCd<=0){this.specialCd=5.4;const d=r&&r.length>0?r:s.spawnPoints,p=d[Math.floor(Math.random()*d.length)];p&&(this.fx.puff(this.pos,10,"#8554c7"),this.fx.sparkleRing(this.pos,1.8,10,"sparkle"),this.pos.copy(p),this.fx.puff(this.pos,10,"#52f4ff"),this.fx.sparkleRing(this.pos,1.8,10,"star"),this.fx.text(this.pos.clone().add(new M(0,3.3,0)),"POOF!",{color:"#b67aff",stroke:"#221038",size:.65,life:.8}),tt.play("magic"));return}if(this.summonCd<=0&&this.onSummon){this.summonCd=9.5,this.onSummon(this.pos,"crystalSlime",2),this.fx.text(this.pos.clone().add(new M(0,3.5,0)),"RISE, SLIMES!",{color:"#5cf4eb",stroke:"#103844",size:.7,life:1.1}),tt.play("wave");return}if(this.slamCd<=0&&h<5.2){this.state="slam",this.stateT=1.15,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:"CRYPT NOVA!"});return}if(this.cd<=0&&h<14){this.state="volley",this.stateT=.5;return}let f=!1;h>8.5&&(hn(this.pos,e.pos,this.spec.speed*a,t,this.radius,s,this.nav,o),f=!0),Un(this.model,this.animT*.8,f)}_updateSunkenTitan(t,{player:e,pet:n,level:s,speedMult:a,enemies:o}){this.model.core&&(this.model.core.rotation.y+=t*(this.phase2?5.5:2.2),this.model.core.rotation.x+=t*(this.phase2?3.5:1.4));const r=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,c=Math.hypot(r,l);if(this.slamCd-=t,this.specialCd-=t,this.state==="slam"){this.stateT-=t;const f=this.phase2?1.05:1.25,d=1-Math.max(0,this.stateT/f);if(this.model.armL.rotation.x=-.5-d*2.5,this.model.armR.rotation.x=-.5-d*2.5,this.model.rig.position.y=Math.sin(d*Math.PI)*.5,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+d*.9),this.telegraph.fillMat.opacity=.24+d*.36),this.stateT<=0){const p=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.model.armL.rotation.x=-.3,this.model.armR.rotation.x=-.3,this.model.rig.position.y=0,this.state="chase",this.slamCd=this.phase2?3.2:4.2,this._slamImpact(this.pos,p,this.spec.slamDmg,e,n),this.projectiles.spawnWaveRing({pos:this.pos,maxRadius:17,speed:this.phase2?8.6:6.8,dmg:18,color:"#4cf8ff"})}return}if(this.state==="volley"){if(this.stateT-=t,this.model.armL.rotation.x=-2,this.model.armR.rotation.x=-2,this.stateT<=0){this.state="chase",this.specialCd=this.phase2?4.2:5.4;const f=this.pos.clone().add(new M(0,2.2,0));if(this.phase2){for(let p=0;p<6;p++){const _=p/6*Math.PI*2+this.animT*.6;this.projectiles.spawn({kind:"bouncingOrb",team:"enemy",pos:f,vel:new M(Math.sin(_)*10.5,0,Math.cos(_)*10.5),dmg:18,radius:.56,life:4.5,bounces:3,spin:8,trailColor:"#4cf8ff"})}this.fx.sparkleRing(this.pos,3.2,14,"star"),tt.play("magic")}else this.projectiles.spawnWaveRing({pos:this.pos,maxRadius:18,speed:7.4,dmg:18,color:"#52f4ff"}),this.fx.shake(.55),tt.play("slam")}return}if(this.state==="windup"){this.stateT-=t,this.model.armR.rotation.x=-2.4,this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd,this.model.armR.rotation.x=-.3,tt.play("bonk"),c<=this.spec.range+.9&&e.takeDamage(this.spec.punchDmg,new M(r,0,l).normalize()));return}if(this.yaw+=Me(this.yaw,Math.atan2(r,l))*Math.min(1,t*6),this.slamCd<=0&&c<8.5){this.state="slam",this.stateT=this.phase2?1.05:1.25,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:"TIDAL SLAM!"});return}if(this.specialCd<=0&&c<17){this.state="volley",this.stateT=.6;const f=this.phase2?"BOUNCING CRYSTALS!":"WATER WAVE!";this.fx.text(this.pos.clone().add(new M(0,4.4,0)),f,{color:"#5cf8ff",stroke:"#103a4c",size:.74,life:1}),tt.play("warn");return}let h=!1;if(c>this.spec.range){const f=hn(this.pos,e.pos,this.spec.speed*a,t,this.radius,s,this.nav,o);this.yaw+=Me(this.yaw,f)*Math.min(1,t*8),h=!0}else this.cd<=0&&(this.state="windup",this.stateT=.44);Un(this.model,this.animT*.65,h)}_updateLevel1Boss(t,{player:e,pet:n,level:s,speedMult:a,enemies:o}){this.model.gearF&&(this.model.gearF.rotation.z+=t*(this.state==="slam"||this.phase2?7:2.5)),this.model.gearB&&(this.model.gearB.rotation.z-=t*(this.state==="charge"||this.phase2?9:1.8));const r=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,c=Math.hypot(r,l);if(this.slamCd-=t,this.specialCd-=t,this.kind==="finalboss"&&(this.summonCd-=t),this.state==="slam"){this.stateT-=t;const f=this.phase2?1.05:1.22,d=1-Math.max(0,this.stateT/f);if(this.model.armL.rotation.x=-.5-d*2.4,this.model.armR.rotation.x=-.5-d*2.4,this.model.rig.position.y=Math.sin(d*Math.PI)*.42,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+d*.9),this.telegraph.fillMat.opacity=.22+d*.38),this.stateT<=0){const p=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.state="chase",this.slamCd=this.phase2?3.2:4.2,this.cd=1.1,this.model.armL.rotation.x=-.4,this.model.armR.rotation.x=-.4,this.model.rig.position.y=0,this._slamImpact(this.pos,p,this.spec.slamDmg,e,n)}return}if(this.state==="leap"){this.stateT-=t;const f=1-Math.max(0,this.stateT/1.1);if(this.pos.lerpVectors(this.leapStart,this.leapTarget,f),this.model.rig.position.y=Math.sin(f*Math.PI)*5.2,this.model.armL.rotation.x=-2.6,this.model.armR.rotation.x=-2.6,this.telegraph&&this.telegraph.fill.scale.setScalar(.1+f*.9),this.stateT<=0){const d=this.telegraph?this.telegraph.radius:4.6;this._clearTelegraph(),this.model.rig.position.y=0,this.model.armL.rotation.x=-.3,this.model.armR.rotation.x=-.3,this.state="chase",this.slamCd=3,this.cd=1.1,this._slamImpact(this.pos,d,this.spec.slamDmg,e,n)}return}if(this.state==="volley"){if(this.stateT-=t,this.model.armL.rotation.x=-2.1,this.model.armR.rotation.x=-2.1,this.stateT<=0){this.state="chase",this.cd=1.15;const f=this.pos.clone().add(new M(0,1.5,0));if(this.kind==="bramble"){const d=Math.atan2(r,l);for(const p of[-.32,0,.32]){const _=d+p;this.projectiles.spawn({kind:"acorn",team:"enemy",pos:f,vel:new M(Math.sin(_)*11,0,Math.cos(_)*11),dmg:14,radius:.42,life:2.4,spin:9,trailColor:"#7cff6b"})}tt.play("shoot")}else if(this.kind==="midboss"){for(let d=0;d<8;d++){const p=d/8*Math.PI*2+this.animT;this.projectiles.spawn({kind:"gear",team:"enemy",pos:f,vel:new M(Math.sin(p)*10.5,0,Math.cos(p)*10.5),dmg:16,radius:.48,life:2.6,spin:12,trailColor:"#ffd93b"})}this.fx.ring(this.pos,3.2,"#5ff2ff",.35),tt.play("magic")}else if(this.kind==="finalboss"){const d=this.phase2?12:8;for(let p=0;p<d;p++){const _=p/d*Math.PI*2+this.animT*.7;this.projectiles.spawn({kind:"royalOrb",team:"enemy",pos:f,vel:new M(Math.sin(_)*(this.phase2?11.5:9.8),0,Math.cos(_)*(this.phase2?11.5:9.8)),dmg:18,radius:.48,life:2.9,spin:10,trailColor:"#ff5ae0"})}this.fx.sparkleRing(this.pos,2.8,12,"star"),tt.play("magic")}}return}if(this.state==="charge"){this.stateT-=t;const f=(this.kind==="midboss"?6.4:5.6)*a;wn(this.pos,this.chargeDir.x*f*t,this.chargeDir.z*f*t,this.radius,s),this.model.armL.rotation.x=-1.6,this.model.armR.rotation.x=-1.6,this.model.legL.rotation.x=Math.sin(this.animT*14)*.7,this.model.legR.rotation.x=-Math.sin(this.animT*14)*.7,Math.random()<t*15&&this.fx.puff(this.pos,1,"#f4efe1"),c<this.radius+e.radius+.35&&(e.takeDamage(this.spec.chargeDmg||22,this.chargeDir),this.state="chase",this.cd=1.15),this.stateT<=0&&(this.state="chase",this.cd=1.05);return}if(this.state==="windup"){this.stateT-=t,this.model.armR.rotation.x=-2.4,this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd,this.model.armR.rotation.x=-.3,tt.play("bonk"),c<=this.spec.range+.85&&e.takeDamage(this.spec.punchDmg||19,new M(r,0,l).normalize()));return}if(this.yaw+=Me(this.yaw,Math.atan2(r,l))*Math.min(1,t*6),this.kind==="finalboss"&&this.summonCd<=0&&c<16&&(this.summonCd=11.5,this.onSummon&&(this.onSummon(this.pos,"zombie",2),this.fx.text(this.pos.clone().add(new M(0,4.4,0)),"MINIONS, ROLL OUT!",{color:"#7cff6b",stroke:"#1a4a1a",size:.68,life:1.1}))),this.slamCd<=0&&c<(this.phase2?11.5:6.2)){this.kind==="finalboss"&&this.phase2&&c>4.2&&s.walkable(e.pos.x,e.pos.z,1.4)?(this.state="leap",this.stateT=1.1,this.leapStart.copy(this.pos),this.leapTarget.copy(e.pos),this._createRingTelegraph(this.leapTarget,4.8,{label:"ROYAL LEAP!"})):(this.state="slam",this.stateT=this.phase2?1.05:1.22,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:this.kind==="bramble"?"VINE STOMP!":"DANGER!"}));return}if(this.specialCd<=0&&c<13.5){if(this.kind==="boss"&&c>4.5){this.state="charge",this.stateT=1.15,this.specialCd=6.5,this.chargeDir.set(r,0,l).normalize(),this.fx.text(this.pos.clone().add(new M(0,3.5,0)),"CHOO-CHOO!",{color:"#ffd93b",stroke:"#5a2a00",size:.65,life:.8}),tt.play("warn");return}else if(this.kind==="midboss"&&Math.random()<.45&&c>5){this.state="charge",this.stateT=1.15,this.specialCd=5.5,this.chargeDir.set(r,0,l).normalize(),this.fx.text(this.pos.clone().add(new M(0,3.8,0)),"TURBO CHARGE!",{color:"#5ff2ff",stroke:"#10305a",size:.68,life:.9}),tt.play("warn");return}else if(this.kind==="bramble"||this.kind==="midboss"||this.kind==="finalboss"){this.state="volley",this.stateT=.55,this.specialCd=this.phase2?4.2:5.4;const f=this.kind==="bramble"?"ACORN POP!":this.kind==="midboss"?"GEAR BARRAGE!":"CROWN STARS!";this.fx.text(this.pos.clone().add(new M(0,3.9,0)),f,{color:"#ffd93b",stroke:"#4a185a",size:.68,life:.9}),tt.play("warn");return}}let h=!1;if(c>this.spec.range){const f=hn(this.pos,e.pos,this.spec.speed*a,t,this.radius,s,this.nav,o);this.yaw+=Me(this.yaw,f)*Math.min(1,t*8),h=!0}else this.cd<=0&&(this.state="windup",this.stateT=.42);Un(this.model,this.animT*.72,h)}_slamImpact(t,e,n,s,a){if(tt.play("slam"),this.fx.shake(.8),this.fx.ring(t,e,"#ff5a5a",.48),this.fx.ring(t,e*.65,"#ffd93b",.34),this.fx.burst(t.clone().add(new M(0,.35,0)),{count:26,colors:this.model.colors||["#ffd93b","#ff6b4a","#ffffff"],speed:6.5,up:5.5,size:.22,life:.75}),Math.hypot(s.pos.x-t.x,s.pos.z-t.z)<=e+s.radius*.5){const r=s.pos.clone().sub(t).setY(0).normalize();s.takeDamage(n,r)}a&&!a.napping&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<=e&&a.takeHit(Math.round(n*.85))}}const Jg=new Set(["boss","bramble","midboss","finalboss","snapperClaw","cryptCaller","sunkenTitan"]),Pc={1:[{zone:0,title:"WAVE 1!",sub:"4 Goofy Green Zombies",mobs:["zombie","zombie","zombie","zombie"]},{zone:0,title:"WAVE 2!",sub:"4 Zombies + 2 Skeleton Archers",mobs:["zombie","zombie","zombie","zombie","skeleton","skeleton"]},{zone:0,title:"MINI-BOSS 1!",sub:"Captain Clank Jr. Approaches!",mobs:["boss"],isBoss:!0},{zone:1,triggerZ:-21,travelTitle:"HEAD NORTH!",travelSub:"Cross Bridge to Clockwork Courtyard",title:"MINI-BOSS 2!",sub:"Bramble Chomper + Forest Squad!",mobs:["bramble","zombie","zombie","skeleton","skeleton"],isBoss:!0},{zone:1,title:"MIDDLE BOSS!",sub:"General Gearbot Deploys!",mobs:["midboss","skeleton","skeleton"],isBoss:!0},{zone:2,triggerZ:-61,travelTitle:"ONWARD TO VICTORY!",travelSub:"Cross Grand Bridge to Sun Crown Arena!",title:"FINAL BOSS!",sub:"Emperor Clank-Rex Awakens!",mobs:["finalboss"],isBoss:!0}],2:[{zone:0,triggerZ:12,travelTitle:"SUNKEN CRYPT!",travelSub:"Enter Tidepool Courtyard!",travelHint:"ENTER COURTYARD ↑",title:"WAVE 1 · TIDEPOOL COURTYARD!",sub:"Defeat half the squad to draw out Snapper Claw!",mobs:["bubbleDiver","bubbleDiver","bubbleDiver","bubbleDiver","crystalSlime","crystalSlime"],delayedBoss:{kind:"snapperClaw",title:"MINI-BOSS: SNAPPER CLAW!",sub:"The Mossy Hermit Crab Awakens!"}},{zone:1,triggerZ:-31,travelTitle:"MINI-BOSS DEFEATED!",travelSub:"Head North to Crystal Sanctum (or visit Merchant Anvil!)",travelHint:"TO CRYSTAL SANCTUM ↑",title:"WAVE 2 · CRYSTAL SANCTUM!",sub:"Defeat half the squad to face Crypt Caller!",mobs:["shieldSkeleton","shieldSkeleton","shieldSkeleton","crystalBat","crystalBat","glowPuffer"],delayedBoss:{kind:"cryptCaller",title:"MIDDLE BOSS: CRYPT CALLER!",sub:"The Crowned Skeleton Mage Appears!"}},{zone:2,triggerZ:-80,travelTitle:"MIDDLE BOSS DEFEATED!",travelSub:"Cross Bridge to Titan's Abyss for Big Boss!",travelHint:"TO TITAN'S ABYSS ↑",title:"WAVE 3 · TITAN'S ABYSS!",sub:"Clear half the guardians to awaken The Sunken Titan!",mobs:["bubbleDiver","bubbleDiver","shieldSkeleton","shieldSkeleton","glowPuffer","glowPuffer","crystalBat","crystalBat"],delayedBoss:{kind:"sunkenTitan",title:"BIG BOSS: THE SUNKEN TITAN!",sub:"The Ancient Guardian Rises!"}}]};class Qg{constructor(t,e,n,s,a,o){this.scene=t,this.level=e,this.islandId=e.id||1,this.waveList=Pc[this.islandId]||Pc[1],this.fx=n,this.projectiles=s,this.pickups=a,this.cb=o,this.enemies=[],this.waveIndex=-1,this.zoneIndex=0,this.boss=null,this.pendingBoss=null,this.normalGoal=0,this.normalDefeated=0,this.midWaySpun=!1,this.pendingFreezeT=0,this.state="intro",this.timer=1.25,this.chest=null,this.chestT=0;const r=new on(1.1,1.65,32);this.beaconMat=new se({color:"#ffd93b",transparent:!0,opacity:.85,side:_e,depthWrite:!1}),this.beacon=new zt(r,this.beaconMat),this.beacon.rotation.x=-Math.PI/2,this.beacon.position.y=.12,this.beacon.visible=!1,t.add(this.beacon);const l=this.waveList[0];if(l&&l.triggerZ!==void 0){this.state="travel",this.zoneIndex=l.zone;const c=this.level.zones[l.zone].center;this.beacon.position.set(c.x,.14,c.z),this.beacon.visible=!0,this.cb.onBanner&&this.cb.onBanner(l.travelTitle,l.travelSub,"clear")}}get travelHint(){const t=this.waveList[this.waveIndex+1];return t&&t.travelHint||"CROSS BRIDGE NORTH ↑"}get totalWaves(){return this.waveList.length}get currentZone(){return this.level.zones[this.zoneIndex]||this.level.zones[0]}get checkpoint(){return this.currentZone.checkpoint}getObjectivePos(t){if(this.state==="travel"){const s=this.waveList[this.waveIndex+1];if(s)return this.level.zones[s.zone].center}let e=null,n=1/0;for(const s of this.enemies){if(!s.alive)continue;const a=Math.hypot(s.pos.x-t.x,s.pos.z-t.z);a<n&&(n=a,e=s.pos)}return e}aliveCount(){let t=0;for(const e of this.enemies)e.alive&&t++;return t}jumpToWave(t,e=null,n=null){let s=Math.max(0,Math.min(this.waveList.length-1,t-1));if(this.islandId===1){const o=[2,4,5];t>=1&&t<=3&&(s=o[t-1])}for(const o of this.enemies)o.cleanup();this.enemies.length=0,this.projectiles.clear(),this.chest&&(this.scene.remove(this.chest.group),this.chest=null),this.beacon.visible=!1;const a=this.waveList[s];if(this.zoneIndex=a.zone,e){const o=this.level.zones[a.zone].checkpoint;e.pos.set(o.x,0,o.z-2),n&&n.pos.set(o.x+1.5,0,o.z-1.5)}this.waveIndex=s-1,this.startNextWave()}_prepareNextWave(){const t=this.waveIndex+1;if(t>=this.waveList.length){this._spawnChest();return}if(this.waveIndex===0&&!this.midWaySpun&&this.cb.onMidWaySpin){this.midWaySpun=!0;const n=this.waveList[0].mobs.length;this.cb.onMidWaySpin(n)}const e=this.waveList[t];if(e.triggerZ!==void 0){this.state="travel",this.zoneIndex=e.zone;const n=this.level.zones[e.zone].center;this.beacon.position.set(n.x,.14,n.z),this.beacon.visible=!0,tt.play("chime"),this.cb.onBanner&&this.cb.onBanner(e.travelTitle,e.travelSub,"clear")}else this.state="between",this.timer=.6,this.cb.onBanner&&this.cb.onBanner(`WAVE ${this.waveIndex+1} CLEARED!`,"Next wave incoming...","clear"),tt.play("chime")}spawnMonsterParty(t,e=40){const n=this.islandId===2?["bubbleDiver","crystalSlime","crystalBat"]:["zombie","skeleton"],s=Math.min(45,Math.max(10,e));for(let a=0;a<s;a++){const o=a/s*Math.PI*2+Math.random()*.3,r=4+Math.random()*7.5,l=new M(t.x+Math.cos(o)*r,0,t.z+Math.sin(o)*r);if(!this.level.walkable(l.x,l.z,.4)||this.level.hitsCollider(l.x,l.z,.4)){const f=this.currentZone.spawns;l.copy(f[a%f.length])}const c=n[a%n.length],h=new Ca(this.scene,c,l,this.fx,this.projectiles,this.pickups,f=>{this.cb.onEnemyDefeated&&this.cb.onEnemyDefeated(f)},null,{miniParty:!0});this.enemies.push(h)}}freezeAll(t=4){let e=!1;for(const n of this.enemies)n.alive&&(n.freeze(t),e=!0);e||(this.pendingFreezeT=t),tt.play("freeze")}startNextWave(){if(this.waveIndex++,this.waveIndex>=this.waveList.length){this._spawnChest();return}const t=this.waveList[this.waveIndex];this.zoneIndex=t.zone,this.beacon.visible=!1,this.state="active",this.boss=null,this.pendingBoss=t.delayedBoss?{...t.delayedBoss}:null,this.normalGoal=t.delayedBoss?Math.ceil(t.mobs.length/2):0,this.normalDefeated=0,tt.play("wave"),this.cb.onBanner&&this.cb.onBanner(t.title,t.sub,t.isBoss?"boss":"normal");const e=this.level.zones[t.zone],n=e.spawns;t.mobs.forEach((s,a)=>{const r=Jg.has(s)?e.bossSpawn.clone():n[(a*2+this.waveIndex*3)%n.length].clone(),l=(h,f,d=2)=>this._summonHelpers(h,f,d,e),c=new Ca(this.scene,s,r,this.fx,this.projectiles,this.pickups,h=>{this.cb.onEnemyDefeated&&this.cb.onEnemyDefeated(h),this.pendingBoss&&!h.isBoss&&h.kind!=="miniSlime"&&(this.normalDefeated++,this.normalDefeated>=this.normalGoal&&this._spawnPendingBoss())},l);this.enemies.push(c),this.pendingFreezeT>0&&c.freeze(this.pendingFreezeT),c.isBoss&&(this.boss=c)}),this.pendingFreezeT>0&&(this.pendingFreezeT=0,tt.play("freeze"))}_spawnPendingBoss(){if(!this.pendingBoss)return;const t=this.pendingBoss;this.pendingBoss=null;const e=this.currentZone,n=e.bossSpawn.clone(),s=(o,r,l=2)=>this._summonHelpers(o,r,l,e),a=new Ca(this.scene,t.kind,n,this.fx,this.projectiles,this.pickups,o=>{this.cb.onEnemyDefeated&&this.cb.onEnemyDefeated(o)},s);this.enemies.push(a),this.boss=a,this.fx.shake(.65),this.fx.sparkleRing(n,3.4,16,"star"),tt.play("wave"),this.cb.onBanner&&this.cb.onBanner(t.title,t.sub,"boss")}_summonHelpers(t,e="zombie",n=2,s=this.currentZone){if(!(e!=="miniSlime"&&this.enemies.filter(o=>o.alive&&!o.isBoss).length>=4))for(let a=0;a<n;a++){const o=a/Math.max(1,n)*Math.PI*2+Math.random(),r=e==="miniSlime"?1.1:3,l=new M(t.x+Math.cos(o)*r,0,t.z+Math.sin(o)*r);this.level.walkable(l.x,l.z,.5)||l.copy(s.spawns[Math.floor(Math.random()*s.spawns.length)]);const c=e==="crystalSlime"?(f,d,p)=>this._summonHelpers(f,d,p,s):null,h=new Ca(this.scene,e,l,this.fx,this.projectiles,this.pickups,f=>{this.cb.onEnemyDefeated&&this.cb.onEnemyDefeated(f)},c);this.enemies.push(h)}}debugClearWave(t=null,e=null){if(this.state==="intro"||this.state==="between"){this.timer=.05;return}if(this.state==="travel"){const n=this.waveList[this.waveIndex+1];if(t&&n){const s=this.level.zones[n.zone].checkpoint;t.pos.set(s.x,0,s.z-4),e&&e.pos.set(s.x+1.5,0,s.z-3)}this.startNextWave();return}for(const n of[...this.enemies])n.alive&&n.die()}_spawnChest(){if(this.state="chest",this.chestT=0,this.beacon.visible=!1,this.chest=Mg(),this.chest.group.position.set(this.level.chestPos.x,12,this.level.chestPos.z),this.scene.add(this.chest.group),this.level.unlockNextBridge&&this.level.unlockNextBridge(),this.cb.onBanner){const t=this.islandId===1?"Bridge to Sunken Crypt Unlocked!":"Sunken Crypt Treasure!";this.cb.onBanner("ALL BOSSES DEFEATED!",t,"victory")}tt.play("victory")}update(t,e){const n={...e,enemies:this.enemies,zoneSpawns:this.currentZone.spawns};for(let s=this.enemies.length-1;s>=0;s--){const a=this.enemies[s];if(!a.alive){this.enemies.splice(s,1);continue}a.update(t,n)}if(this.state==="intro"||this.state==="between")this.timer-=t,this.timer<=0&&this.startNextWave();else if(this.state==="travel"){const s=performance.now()*.005;this.beacon.scale.setScalar(1+Math.sin(s)*.14),this.beacon.rotation.z=s*.5;const a=this.waveList[this.waveIndex+1];a&&e.player.pos.z<=a.triggerZ&&this.startNextWave()}else if(this.state==="active")this.pendingBoss&&this.aliveCount()===0?this._spawnPendingBoss():!this.pendingBoss&&this.aliveCount()===0&&this._prepareNextWave();else if(this.state==="chest"&&this.chest){this.chestT+=t;const s=this.chest.group;if(this.chestT<.75){const a=this.chestT/.75;s.position.y=12*(1-a*a),s.rotation.y=(1-a)*Math.PI*2}else{s.position.y>.01&&(s.position.y=0,s.rotation.y=0,this.fx.shake(.6),this.fx.ring(s.position,5,"#ffd93b",.65),this.fx.confetti(s.position.clone().add(new M(0,1.5,0)),90),tt.play("slam"));const a=Math.min(1,(this.chestT-.9)/.6);a>0&&(this.chest.lid.rotation.x=-a*1.65,this.chest.glow.visible=!0,Math.random()<t*16&&this.fx.sparkleRing(s.position,2,2,"star")),this.chestT>=2.2&&(this.state="victory",this.cb.onVictory&&this.cb.onVictory())}}}}class t1{constructor(t){this.scene=t,this.group=new It,this.pos=new M,this.visible=!1,this.nearPlayer=!1,this.time=0,u(1.5,.36,1.5,ct("stoneBrick"),0,.18,0,this.group),u(1.2,.24,1.2,ct("gold"),0,.48,0,this.group);const e=$(0,.6,0,this.group);u(.95,.24,.65,"#4c5460",0,.12,0,e),u(.55,.36,.45,"#3b424d",0,.42,0,e),u(1.28,.34,.72,ct("metal"),0,.74,0,e),u(.45,.22,.42,ct("metal"),.72,.76,0,e),this.anvil=e;const n=$(0,1.95,0,this.group);u(.1,.75,.1,ct("wood"),0,-.15,0,n),u(.56,.32,.32,H("#ffd93b",{glow:.9}),0,.26,0,n),n.rotation.z=.35,this.hammer=n;const s=new on(1.15,1.45,32);this.ringMat=new se({color:"#ffd93b",transparent:!0,opacity:.78,side:_e,depthWrite:!1}),this.ring=new zt(s,this.ringMat),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.08,this.group.add(this.ring);const a=ph("⚒ SHOP","#ffe866","#4a2800"),o=new Va(new Ks({map:a,transparent:!0,depthTest:!1}));o.position.set(0,2.95,0),o.scale.set(.75*a.userData.aspect,.75,1),this.group.add(o),this.group.visible=!1,t.add(this.group)}place(t){this.pos.copy(t),this.group.position.copy(t),this.visible=!0,this.group.visible=!0}hide(){this.visible=!1,this.nearPlayer=!1,this.group.visible=!1}update(t,e){if(!this.visible){this.nearPlayer=!1;return}this.time+=t,this.hammer.position.y=1.95+Math.sin(this.time*4)*.14,this.hammer.rotation.y+=t*2.2,this.ring.rotation.z-=t*1.1,this.ring.scale.setScalar(1+Math.sin(this.time*5)*.06);const n=Math.hypot(e.x-this.pos.x,e.z-this.pos.z);this.nearPlayer=n<=4.3}}class e1{constructor(t,e,n){this.scene=t,this.fx=e,this.projectiles=n,this.allies=[],this.timer=0}get active(){return this.timer>0}spawn({centerPos:t,excludeHeroId:e,level:n}){this.clear(!1),this.timer=5;const s=jn.filter(l=>l.id!==e),a=s.length+Zn.length;let o=0;const r=(l,c)=>{const h=new M(t.x+Math.cos(l)*c,0,t.z+Math.sin(l)*c);return n.walkable(h.x,h.z,.5)&&!n.hitsCollider(h.x,h.z,.5)?h:t.clone().add(new M((Math.random()-.5)*3,0,(Math.random()-.5)*3))};for(const l of s){const c=o++/a*Math.PI*2,h=r(c,3.6),f=l.build(null,null);f.root.position.copy(h),this.scene.add(f.root),this.fx.sparkleRing(h,1.2,8,"star"),this.allies.push({kind:"hero",def:l,model:f,pos:h,yaw:c,cd:.15+Math.random()*.25,animT:Math.random()*5,nav:{avoidSide:o%2?1:-1}})}for(const l of Zn){const c=o++/a*Math.PI*2,h=r(c,4.8),f=l.build();f.root.position.copy(h),this.scene.add(f.root),this.fx.sparkleRing(h,.9,6,"sparkle"),this.allies.push({kind:"pet",def:l,model:f,pos:h,yaw:c,cd:.12+Math.random()*.25,animT:Math.random()*5,nav:{avoidSide:o%2?-1:1}})}tt.play("super"),this.fx.confetti(t.clone().add(new M(0,2.2,0)),65),this.fx.shake(.5)}clear(t=!0){for(const e of this.allies)t&&(this.fx.sparkleRing(e.pos,1.1,6,"star"),this.fx.puff(e.pos,4,"#ffe866")),this.scene.remove(e.model.root);this.allies.length=0,this.timer=0}update(t,{player:e,enemies:n,level:s}){if(this.timer<=0)return;if(this.timer-=t,this.timer<=0){this.clear(!0),tt.play("chime");return}const a=n.filter(o=>o.alive);for(const o of this.allies){o.animT+=t,o.cd>0&&(o.cd-=t);let r=null,l=22;for(const h of a){const f=Math.hypot(h.pos.x-o.pos.x,h.pos.z-o.pos.z);f<l&&(l=f,r=h)}let c=!1;if(r){const h=r.pos.x-o.pos.x,f=r.pos.z-o.pos.z,d=Math.hypot(h,f),p=o.kind==="hero"?o.def.style==="ranged"?8.5:2.2:Math.min(7.5,o.def.range+.5);if(d>p+r.radius*.5){const _=(o.def.speed||6.5)*1.35,x=hn(o.pos,r.pos,_,t,.45,s,o.nav);o.yaw+=Me(o.yaw,x)*Math.min(1,t*14),c=!0}else o.yaw+=Me(o.yaw,Math.atan2(h,f))*Math.min(1,t*16),o.cd<=0&&this._attack(o,r)}else if(Math.hypot(e.pos.x-o.pos.x,e.pos.z-o.pos.z)>4.2){const f=hn(o.pos,e.pos,7.5,t,.45,s,o.nav);o.yaw+=Me(o.yaw,f)*Math.min(1,t*10),c=!0}o.kind==="hero"?Un(o.model,o.animT*1.25,c):o.model.anim(o.animT*1.25,c),o.model.root.position.copy(o.pos),o.model.root.rotation.y=o.yaw}}_attack(t,e){const n=e.pos.clone().sub(t.pos).setY(0).normalize(),s=t.pos.clone().add(new M(0,.9,0));if(t.kind==="hero")t.cd=.42,t.def.style==="ranged"?this.projectiles.spawn({kind:t.def.proj||"arrow",team:"player",pos:s,vel:n.clone().multiplyScalar(18),dmg:16,radius:.42,knockback:3,aoe:t.def.proj==="firebolt"?1.8:0,trailColor:t.def.proj==="firebolt"?"#ffae2a":"#7cff6b"}):(this.fx.arc(t.pos,t.yaw,2.4,2.2,"#ffe866",.16),e.takeDamage(18,{knockDir:n,knockback:4,bypassShield:!0,word:"SQUAD!"}));else if(t.cd=.52,t.def.attack==="orb"||t.def.attack==="snowball"||t.def.attack==="breath"){const a=t.def.attack==="orb"?"orb":t.def.attack==="snowball"?"snowball":"rainbow";this.projectiles.spawn({kind:a,team:"player",pos:s,vel:n.clone().multiplyScalar(14),dmg:12,radius:.42,knockback:2.5,slow:a==="snowball"?2.5:0,life:a==="rainbow"?.5:1.5})}else e.takeDamage(14,{knockDir:n,knockback:4.5,bypassShield:!0,word:t.def.attack==="lunge"?"CHOMP!":"POW!"})}}function n1(i){return`<svg class="heart-svg ${i}" viewBox="0 0 12 11" aria-hidden="true">
    <defs>
      <linearGradient id="half-heart" x1="0" x2="1" y1="0" y2="0">
        <stop offset="50%" stop-color="#ff3b5c"/>
        <stop offset="50%" stop-color="#3a2c3e"/>
      </linearGradient>
    </defs>
    <path d="M2 0h3v1h2V0h3v1h1v1h1v3h-1v1h-1v1H9v1H8v1H7v1H5V9H4V8H3V7H2V6H1V5H0V2h1V1h1V0z" fill="#220e1b"/>
    <path d="M2 1h3v1h2V1h3v1h1v3h-1v1H9v1H8v1H7v1H5V8H4V7H3V6H2V5H1V2h1V1z" fill="${i==="full"?"#ff3b5c":i==="empty"?"#3a2c3e":"url(#half-heart)"}"/>
    ${i!=="empty"?'<rect x="2" y="2" width="2" height="1" fill="#ff9fb0"/>':""}
  </svg>`}class i1{constructor(){this.el=document.getElementById("hud"),this.portrait=document.getElementById("hud-portrait"),this.hearts=document.getElementById("hud-hearts"),this.name=document.getElementById("hud-name"),this.superRing=document.getElementById("super-ring"),this.superPct=document.getElementById("super-pct"),this.superHint=document.getElementById("super-hint"),this.petPortrait=document.getElementById("pet-portrait"),this.petName=document.getElementById("pet-name"),this.petStatus=document.getElementById("pet-status"),this.petBar=document.getElementById("pet-stamina-bar"),this.coinBadge=document.getElementById("coin-badge"),this.hudCoins=document.getElementById("hud-coins"),this.selectCoins=document.getElementById("select-coins"),this.anvilPrompt=document.getElementById("anvil-prompt"),this.lastCoins=-1,oe.onChange(()=>this.syncCoins(!0)),this.syncCoins(!1),this.bossBar=document.getElementById("boss-bar"),this.bossTitle=this.bossBar.querySelector(".boss-title"),this.bossFill=document.getElementById("boss-fill"),this.buffPills=document.getElementById("buff-pills"),this.islandName=document.querySelector(".island-name"),this.waveText=document.getElementById("wave-text"),this.enemyText=document.getElementById("enemy-text"),this.pcHint=document.getElementById("pc-hint"),this.banner=document.getElementById("banner"),this.bannerMain=this.banner.querySelector(".banner-main"),this.bannerSub=this.banner.querySelector(".banner-sub"),this.bannerT=0,this.oopsEl=document.getElementById("oops"),this.pauseEl=document.getElementById("pause"),this.victoryEl=document.getElementById("victory"),this.victoryTitle=this.victoryEl.querySelector(".victory-title"),this.victoryStats=document.getElementById("victory-stats"),this.nextIslandBtn=document.getElementById("next-island-btn"),this.confettiLayer=document.getElementById("confetti-layer"),this.qI1=document.getElementById("q-i1"),this.qI2=document.getElementById("q-i2"),this.lastHp=-1,this.lastMaxHp=-1}setup(t,e,n,s=1){this.portrait.src=n["hero:"+t.id],this.name.textContent="P1 "+t.name.toUpperCase(),this.petPortrait.src=n["pet:"+e.id],this.petName.textContent=e.name,this.lastHp=-1,this.lastMaxHp=-1,this.bossBar.classList.add("hidden"),this.oopsEl.classList.add("hidden"),this.victoryEl.classList.add("hidden"),this.qI1&&this.qI1.classList.toggle("active",s===1),this.qI2&&this.qI2.classList.toggle("active",s===2)}syncCoins(t=!1){const e=oe.getCoins(),n=e.toLocaleString();this.hudCoins&&(this.hudCoins.textContent=n),this.selectCoins&&(this.selectCoins.textContent=n),t&&e!==this.lastCoins&&this.coinBadge&&(this.coinBadge.classList.remove("pop"),this.coinBadge.offsetWidth,this.coinBadge.classList.add("pop")),this.lastCoins=e}setAnvilPrompt(t){this.anvilPrompt&&this.anvilPrompt.classList.toggle("hidden",!t)}show(){this.el.classList.remove("hidden"),this.syncCoins(!1)}hide(){this.el.classList.add("hidden")}showBanner(t,e="",n="normal"){this.bannerMain.textContent=t,this.bannerSub.textContent=e,this.banner.className="banner show "+n,this.bannerT=2.4}showOops(t){this.oopsEl.classList.toggle("hidden",!t)}showPause(t){this.pauseEl.classList.toggle("hidden",!t)}showVictory(t,e,n,s,a=1){const o=Math.floor(s/60),r=Math.floor(s%60).toString().padStart(2,"0");this.victoryTitle&&(this.victoryTitle.textContent=`LEVEL ${a} CLEARED!`),this.nextIslandBtn&&this.nextIslandBtn.classList.toggle("hidden",a!==1),this.victoryStats.innerHTML=`
      <div><span>Hero &amp; Pet</span><strong>${t.name} &amp; ${e.name}</strong></div>
      <div><span>Monsters Popped</span><strong>${n.defeated}</strong></div>
      <div><span>Gold Earned</span><strong>🪙 ${n.coinsEarned||0}</strong></div>
      <div><span>Time</span><strong>${o}:${r}</strong></div>
    `,this.confettiLayer.innerHTML="";for(let l=0;l<48;l++){const c=document.createElement("i");c.className="confetti-piece",c.style.left=Math.random()*100+"%",c.style.background=xs[l%xs.length],c.style.animationDelay=(Math.random()*1.8).toFixed(2)+"s",c.style.animationDuration=(2.4+Math.random()*2).toFixed(2)+"s",this.confettiLayer.appendChild(c)}this.victoryEl.classList.remove("hidden")}hideVictory(){this.victoryEl.classList.add("hidden")}update(t,{player:e,pet:n,waves:s,squad:a,pickups:o,touchVisible:r}){if(this.pcHint.classList.toggle("hidden",r),this.buffPills){const x=[];a&&a.timer>0&&x.push(`<span class="buff-pill rainbow">🌟 ${Math.ceil(a.timer)}s SQUAD TIME!</span>`),e.giantT>0&&x.push(`<span class="buff-pill purple">👑 GIANT HERO · ${Math.ceil(e.giantT)}s</span>`),o&&o.doubleCoinsT>0&&x.push(`<span class="buff-pill gold">💰 2X COINS · ${Math.ceil(o.doubleCoinsT)}s</span>`),e.shieldHits>0&&x.push(`<span class="buff-pill cyan">🛡️ STAR SHIELD ×${e.shieldHits}</span>`),this.buffPills.innerHTML=x.join("")}if(e.hp!==this.lastHp||e.maxHp!==this.lastMaxHp){this.lastHp=e.hp,this.lastMaxHp=e.maxHp;const x=Math.ceil(e.maxHp/20);let g="";for(let m=0;m<x;m++){const E=e.hp-m*20,R=E>=15?"full":E>=5?"half":"empty";g+=n1(R)}this.hearts.innerHTML=g}const l=Math.round(e.superCharge);this.superPct.textContent=l+"%";const c=l/100*360;this.superRing.style.setProperty("--deg",c+"deg");const h=l>=100;this.superRing.classList.toggle("ready",h),this.superHint.textContent=h?r?"TAP SUPER!":"PRESS E!":"",this.petStatus.textContent=n.stateLabel,this.petStatus.classList.toggle("nap",n.napping),this.petStatus.classList.toggle("boost",n.powerTimer>0);const f=n.napping?(3-n.napTimer)/3*100:n.stamina/n.maxStamina*100;this.petBar.style.width=Math.max(0,Math.min(100,f))+"%",this.islandName&&(s.islandId===2?this.islandName.textContent="ISLAND 2/6 - SUNKEN CRYPT":this.islandName.textContent=s.currentZone?`ISLAND 1/6 · ${s.currentZone.name.replace(/^ZONE \d+ · /,"")}`:"ISLAND 1/6 - MOSSY RUINS");const d=s.totalWaves||3,p=Math.max(1,Math.min(d,s.waveIndex+1));this.waveText.textContent=`WAVE ${s.waveIndex<0?1:p}/${d}`;const _=s.aliveCount();if(s.state==="chest"||s.state==="victory")this.enemyText.textContent="ISLAND CLEARED!";else if(s.state==="travel")this.enemyText.textContent=s.travelHint;else if(s.state==="intro"||s.state==="between")this.enemyText.textContent="GET READY!";else if(s.pendingBoss){const x=Math.max(0,s.normalGoal-s.normalDefeated);this.enemyText.textContent=`ENEMIES: ${_} · BOSS IN ${x}`}else this.enemyText.textContent=`ENEMIES: ${_} LEFT`;if(s.boss&&s.boss.alive){const x=s.boss.spec;this.bossBar.className="boss-bar "+(x.tierClass||"mini");const g=s.boss.phase2?" ★ PHASE 2":"";this.bossTitle.textContent=`${x.tier||"BOSS"}: ${x.name}${g}`;const m=Math.max(0,s.boss.hp/s.boss.maxHp*100);this.bossFill.style.width=m+"%"}else this.bossBar.classList.add("hidden");this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&this.banner.classList.remove("show"))}}class s1{constructor(t){this.input=t,this.el=document.getElementById("touch"),this.zone=document.getElementById("touch-left"),this.base=document.getElementById("joy-base"),this.knob=document.getElementById("joy-knob"),this.btnAttack=document.getElementById("btn-attack"),this.btnDodge=document.getElementById("btn-dodge"),this.btnSuper=document.getElementById("btn-super"),this.visible=!1,this.joyId=null,this.origin={x:0,y:0},this.maxR=54,this._bindJoystick(),this._bindButtons(),window.addEventListener("touchstart",()=>{this.inPlay&&!this.visible&&this.setVisible(!0)},{passive:!0})}shouldShowByDefault(){if(new URLSearchParams(window.location.search).get("touch")==="1")return!0;const e=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,n="ontouchstart"in window&&navigator.maxTouchPoints>0,s=window.innerWidth<=900;return e||n||s}setPlayMode(t){this.inPlay=t,t?this.setVisible(this.shouldShowByDefault()):(this.setVisible(!1),this._resetJoy())}setVisible(t){this.visible=t,this.el.classList.toggle("hidden",!t),t&&this._placeDefaultJoy()}_placeDefaultJoy(){this.base.style.left="86px",this.base.style.bottom="84px",this.base.style.top="auto",this.base.classList.remove("active"),this.knob.style.transform="translate(-50%, -50%)"}_resetJoy(){this.joyId=null,this.input.touchMove.x=0,this.input.touchMove.y=0,this._placeDefaultJoy()}_bindJoystick(){this.zone.addEventListener("pointerdown",e=>{this.joyId===null&&(tt.unlock(),this.joyId=e.pointerId,this.zone.setPointerCapture(e.pointerId),this.origin.x=e.clientX,this.origin.y=e.clientY,this.base.style.left=e.clientX+"px",this.base.style.top=e.clientY+"px",this.base.style.bottom="auto",this.base.classList.add("active"),this._updateJoy(e.clientX,e.clientY))}),this.zone.addEventListener("pointermove",e=>{e.pointerId===this.joyId&&this._updateJoy(e.clientX,e.clientY)});const t=e=>{e.pointerId===this.joyId&&this._resetJoy()};this.zone.addEventListener("pointerup",t),this.zone.addEventListener("pointercancel",t)}_updateJoy(t,e){const n=t-this.origin.x,s=e-this.origin.y,a=Math.hypot(n,s),o=Math.min(this.maxR,a),r=a>.01?n/a*(o/this.maxR):0,l=a>.01?s/a*(o/this.maxR):0;this.input.touchMove.x=r,this.input.touchMove.y=-l,this.knob.style.transform=`translate(calc(-50% + ${(r*this.maxR).toFixed(1)}px), calc(-50% + ${(l*this.maxR).toFixed(1)}px))`}_bindButtons(){this.btnAttack.addEventListener("pointerdown",e=>{e.preventDefault(),tt.unlock(),this.btnAttack.classList.add("pressed"),this.input.press("attack"),this.input.touchHeld.attack=!0});const t=()=>{this.btnAttack.classList.remove("pressed"),this.input.touchHeld.attack=!1};this.btnAttack.addEventListener("pointerup",t),this.btnAttack.addEventListener("pointercancel",t),this.btnAttack.addEventListener("pointerleave",t),this.btnDodge.addEventListener("pointerdown",e=>{e.preventDefault(),tt.unlock(),this.btnDodge.classList.add("pressed"),this.input.press("dodge"),setTimeout(()=>this.btnDodge.classList.remove("pressed"),140)}),this.btnSuper.addEventListener("pointerdown",e=>{e.preventDefault(),tt.unlock(),this.btnSuper.classList.add("pressed"),this.input.press("super"),setTimeout(()=>this.btnSuper.classList.remove("pressed"),160)})}update(t){if(!this.visible)return;const e=t.superCharge>=100;this.btnSuper.classList.toggle("ready",e),this.btnDodge.classList.toggle("cooldown",t.dodgeCd>0)}}class a1{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.w=t.width,this.h=t.height,this.minX=-28,this.maxX=28,this.minZ=-110,this.maxZ=26,this.bgCanvas=document.createElement("canvas"),this.bgCanvas.width=this.w,this.bgCanvas.height=this.h,this.built=!1}_toMap(t,e){const s=this.w-16,a=this.h-16,o=(t-this.minX)/(this.maxX-this.minX),r=(e-this.minZ)/(this.maxZ-this.minZ);return{x:8+o*s,y:8+r*a}}bakeTerrain(t){const e=t.bounds||{minX:-28,maxX:28,minZ:-110,maxZ:26};this.minX=e.minX,this.maxX=e.maxX,this.minZ=e.minZ,this.maxZ=e.maxZ;const n=this.maxX-this.minX,s=this.maxZ-this.minZ;this.w=128,this.h=Math.max(128,Math.min(220,Math.round(128*(s/n)))),this.canvas.width=this.w,this.canvas.height=this.h,this.canvas.style.aspectRatio=`${this.w} / ${this.h}`,this.bgCanvas.width=this.w,this.bgCanvas.height=this.h;const a=this.bgCanvas.getContext("2d");a.clearRect(0,0,this.w,this.h);const o=a.createLinearGradient(0,0,0,this.h);o.addColorStop(0,t.id===2?"#153a4d":"#1e3554"),o.addColorStop(1,t.id===2?"#1d566b":"#264973"),a.fillStyle=o,a.fillRect(0,0,this.w,this.h);const r=Math.ceil((this.w-16)/n)+1,l=Math.ceil((this.h-16)/s)+1;a.fillStyle="#112018";for(let c=Math.ceil(this.minX);c<=Math.floor(this.maxX);c++)for(let h=Math.ceil(this.minZ);h<=Math.floor(this.maxZ);h++){if(!t.isLand(c,h))continue;const f=this._toMap(c,h);a.fillRect(Math.round(f.x-r*.5)-1,Math.round(f.y-l*.5)-1,r+2,l+2)}for(let c=Math.ceil(this.minX);c<=Math.floor(this.maxX);c++)for(let h=Math.ceil(this.minZ);h<=Math.floor(this.maxZ);h++){if(!t.isLand(c,h))continue;const f=this._toMap(c,h);if(t.id===2)if(t.isWater&&t.isWater(c,h))a.fillStyle="#3ad4e6";else{const d=Math.hypot(c,h+4),p=Math.hypot(c,h+53),_=Math.hypot(c,h+103);Math.abs(d-6.4)<.9||Math.abs(p-6.6)<.9||Math.abs(_-8.2)<1?a.fillStyle="#6cf8ff":a.fillStyle=(c+h)%3===0?"#5c9658":"#7c9394"}else{const d=Math.hypot(c,h+3),p=Math.hypot(c,h+44),_=Math.hypot(c,h+86),x=Math.abs(c)<=4&&(h<=-18&&h>=-30||h<=-58&&h>=-71),g=Math.abs(c)<=2||d<9||p<9.5||_<11.2;_>8.8&&_<10.8?a.fillStyle="#f0c430":x||g?a.fillStyle="#bfb9a8":a.fillStyle="#62c444"}a.fillRect(Math.round(f.x-r*.5),Math.round(f.y-l*.5),r,l)}this.built=!0}update({player:t,pet:e,waves:n,level:s,time:a}){!this.built&&s&&this.bakeTerrain(s);const o=this.ctx;o.clearRect(0,0,this.w,this.h),o.drawImage(this.bgCanvas,0,0);const r=.5+.5*Math.sin(a*7);if(n.state==="travel"){const l=n.getObjectivePos(t.pos);if(l){const c=this._toMap(l.x,l.z);o.strokeStyle="#ffd93b",o.lineWidth=2,o.beginPath(),o.arc(c.x,c.y,5+r*4,0,Math.PI*2),o.stroke()}}else if(n.state==="chest"||n.state==="victory"){const l=this._toMap(s.chestPos.x,s.chestPos.z);o.fillStyle="#ffd93b",o.strokeStyle="#6a3800",o.lineWidth=2,o.fillRect(l.x-5,l.y-4,10,8),o.strokeRect(l.x-5,l.y-4,10,8)}for(const l of n.enemies){if(!l.alive)continue;const c=this._toMap(l.pos.x,l.pos.z);if(l.isBoss){const h=5.5+r*1.6;o.fillStyle=l.kind==="sunkenTitan"?"#4cf8ff":l.kind==="finalboss"?"#ff5ae0":l.kind==="midboss"||l.kind==="cryptCaller"?"#4fd8ff":"#ff6b35",o.strokeStyle="#ffd93b",o.lineWidth=2,o.beginPath(),o.moveTo(c.x,c.y-h),o.lineTo(c.x+h,c.y),o.lineTo(c.x,c.y+h),o.lineTo(c.x-h,c.y),o.closePath(),o.fill(),o.stroke()}else o.fillStyle=l.kind==="crystalSlime"||l.kind==="miniSlime"?"#6cf8ff":"#ff3b4f",o.strokeStyle="#220b14",o.lineWidth=1.5,o.beginPath(),o.arc(c.x,c.y,3.6,0,Math.PI*2),o.fill(),o.stroke()}if(e){const l=this._toMap(e.pos.x,e.pos.z);o.fillStyle=e.napping?"#b8c8d8":"#6be4ff",o.strokeStyle="#12283a",o.lineWidth=1.5,o.beginPath(),o.arc(l.x,l.y,3.2,0,Math.PI*2),o.fill(),o.stroke()}if(t){const l=this._toMap(t.pos.x,t.pos.z);o.save(),o.translate(l.x,l.y),o.rotate(-t.yaw),o.fillStyle="#ffd93b",o.strokeStyle="#1a1228",o.lineWidth=2,o.beginPath(),o.moveTo(0,6.5),o.lineTo(-4.8,-4.5),o.lineTo(0,-2.2),o.lineTo(4.8,-4.5),o.closePath(),o.fill(),o.stroke(),o.restore()}}}class o1{constructor(t,{onChange:e,onClose:n}={}){this.portraits=t,this.onChange=e,this.onClose=n,this.el=document.getElementById("shop-modal"),this.coinsEl=document.getElementById("shop-coins"),this.gridEl=document.getElementById("shop-grid"),this.treatEl=document.getElementById("shop-treat"),this.starterBtn=document.getElementById("weapon-starter-btn"),this.weaponsPane=document.getElementById("shop-weapons-pane"),this.armorsPane=document.getElementById("shop-armors-pane"),this.armorGrid=document.getElementById("armor-grid"),this.armorNoneBtn=document.getElementById("armor-none-btn"),this.modeBtns=Array.from(this.el.querySelectorAll(".shop-mode-btn")),this.closeBtn=document.getElementById("shop-close"),this.activeMode="weapons",this.isOpen=!1,this.closeBtn.addEventListener("click",()=>this.close()),this.el.addEventListener("click",s=>{s.target===this.el&&this.close()}),this.modeBtns.forEach(s=>{s.addEventListener("click",()=>{tt.unlock(),tt.play("click"),this.activeMode=s.dataset.mode,this.render()})}),this.starterBtn.addEventListener("click",()=>{tt.unlock(),oe.equipShopWeapon(null),tt.play("click"),this.onChange&&this.onChange("weapon",null),this.render()}),this.armorNoneBtn.addEventListener("click",()=>{tt.unlock(),oe.equipArmor(null),tt.play("click"),this.onChange&&this.onChange("armor",null),this.render()}),oe.onChange(()=>{this.isOpen&&this.render()})}open(t=null,e=null){tt.unlock(),tt.play("click"),e&&(this.activeMode=e),this.isOpen=!0,this.el.classList.remove("hidden"),this.render()}close(){this.isOpen&&(tt.play("click"),this.isOpen=!1,this.el.classList.add("hidden"),this.onClose&&this.onClose())}render(){const t=oe.getCoins();this.coinsEl.textContent=t.toLocaleString(),this.modeBtns.forEach(e=>e.classList.toggle("active",e.dataset.mode===this.activeMode)),this.weaponsPane.classList.toggle("hidden",this.activeMode!=="weapons"),this.armorsPane.classList.toggle("hidden",this.activeMode!=="armors"),this.activeMode==="armors"?this._renderArmors(t):this._renderWeapons(t)}_renderWeapons(t){const e=oe.getEquippedShopWeapon();this.gridEl.innerHTML="";for(const o of xh){const r=oe.hasShopWeapon(o.id),l=e===o.id,c=t>=o.cost,h=document.createElement("div");h.className=`wshop-card${l?" equipped":""}`,h.style.setProperty("--suit-color",o.theme),h.innerHTML=`
        <div class="armor-price-tag">${o.cost} COINS</div>
        <div class="wshop-icon">${o.icon}</div>
        <div class="wshop-name">${o.name}</div>
        <div class="armor-perk-pill">${o.perkShort}</div>
        <button type="button" class="shop-buy-btn ${l?"is-eq":r?"is-own":c?"can-buy":"no-coins"}">
          ${l?"✓ EQUIPPED":r?"EQUIP":`<i class="gcoin"></i>${o.cost}`}
        </button>
      `;const f=h.querySelector(".shop-buy-btn");f.addEventListener("click",()=>{tt.unlock(),!l&&(r?(oe.equipShopWeapon(o.id),tt.play("chime"),this.onChange&&this.onChange("weapon",o.id),this.render()):oe.buyShopWeapon(o.id,o.cost)?(tt.play("buy"),this.onChange&&this.onChange("weapon",o.id),this.render()):(tt.play("hurt"),f.classList.remove("shake"),f.offsetWidth,f.classList.add("shake")))}),this.gridEl.appendChild(h)}this.starterBtn.classList.toggle("active",e===null),this.starterBtn.textContent=e===null?"✓ Using Hero's Free Starter Weapon":"Use Hero's Free Starter Weapon";const n=oe.hasPetTreat(),s=t>=150;this.treatEl.className=`shop-treat${n?" owned":""}`,this.treatEl.innerHTML=`
      <div class="treat-ico">🦴✨</div>
      <div class="treat-info">
        <div class="treat-title">GOLDEN PET TREAT</div>
        <div class="treat-desc">Boosts your active Combat Pet's damage by <strong>+30%</strong> and adds a permanent sparkling golden aura!</div>
      </div>
      <button type="button" class="shop-buy-btn ${n?"is-eq":s?"can-buy":"no-coins"}">
        ${n?"★ ACTIVE!":'<i class="gcoin"></i>150'}
      </button>
    `;const a=this.treatEl.querySelector(".shop-buy-btn");a.addEventListener("click",()=>{tt.unlock(),!n&&(oe.buyPetTreat(150)?(tt.play("buy"),this.onChange&&this.onChange("petTreat",1),this.render()):(tt.play("hurt"),a.classList.remove("shake"),a.offsetWidth,a.classList.add("shake")))})}_renderArmors(t){const e=oe.getEquippedArmor();this.armorGrid.innerHTML="";for(const n of gh){const s=oe.hasArmor(n.id),a=e===n.id,o=t>=n.cost,r=n.cost===0?"FREE / Starter":`${n.cost} COINS`,l=document.createElement("div");l.className=`armor-card${a?" equipped":""}`,l.style.setProperty("--suit-color",n.theme),l.innerHTML=`
        <div class="armor-price-tag">${r}</div>
        <div class="armor-icon">${n.icon}</div>
        <div class="armor-name">${n.name}</div>
        <div class="armor-perk-pill">${n.perkShort}</div>
        <div class="armor-desc">${n.perkDesc}</div>
        <button type="button" class="shop-buy-btn ${a?"is-eq":s?"is-own":o?"can-buy":"no-coins"}">
          ${a?"✓ EQUIPPED":s?"EQUIP":`<i class="gcoin"></i>${n.cost}`}
        </button>
      `;const c=l.querySelector(".shop-buy-btn");c.addEventListener("click",()=>{tt.unlock(),!a&&(s?(oe.equipArmor(n.id),tt.play("chime"),this.onChange&&this.onChange("armor",n.id),this.render()):oe.buyArmor(n.id,n.cost)?(tt.play("buy"),this.onChange&&this.onChange("armor",n.id),this.render()):(tt.play("hurt"),c.classList.remove("shake"),c.offsetWidth,c.classList.add("shake")))}),this.armorGrid.appendChild(l)}this.armorNoneBtn.classList.toggle("active",e===null),this.armorNoneBtn.textContent=e===null?"✓ Wearing Classic Look (No Suit)":"Remove Suit (Classic Look)"}}const Ei=[{id:"fullHearts",label:`FULL
HEARTS!`,banner:"FULL HEARTS!",sub:"100% Max HP Restored!",icon:"❤️",color:"#34c759",textColor:"#ffffff"},{id:"halfHearts",label:`HALF
HEARTS!`,banner:"WHOA! HALF HEARTS!",sub:"Hang tight — you still have heart power!",icon:"💔",color:"#ff8a24",textColor:"#ffffff"},{id:"monsterParty",label:`10X MONSTER
PARTY!`,banner:"10X MONSTER PARTY!",sub:"Pop the tiny fast mini-monster swarm for loot!",icon:"👾",color:"#e63950",textColor:"#ffffff"},{id:"allStarSquad",label:`ALL-STAR
SQUAD (5s)!`,banner:"ALL-STAR SQUAD ACTIVATED!",sub:"All 6 Heroes & 6 Pets join the battle for 5s!",icon:"🌟",color:"rainbow",textColor:"#ffffff"},{id:"instantSuper",label:`INSTANT 100%
SUPER!`,banner:"INSTANT 100% SUPER!",sub:"Unleashing Super Power right now!",icon:"⚡",color:"#f5c211",textColor:"#ffffff"},{id:"doubleCoins",label:`DOUBLE COIN
RAIN (10s)!`,banner:"DOUBLE COIN RAIN!",sub:"+50 Bonus Gold & 2X Coin Drops for 10s!",icon:"💰",color:"#e8a814",textColor:"#ffffff"},{id:"giantHero",label:`GIANT HERO
MODE (8s)!`,banner:"GIANT HERO MODE!",sub:"2X Size, +50% Damage & Knockback Immunity!",icon:"👑",color:"#8a3ee6",textColor:"#ffffff"},{id:"shieldFreeze",label:`STAR SHIELD
& FREEZE!`,banner:"STAR SHIELD & FREEZE!",sub:"3-Hit Star Shield + Freeze Foes in Ice (4s)!",icon:"🛡️",color:"#24c8e8",textColor:"#ffffff"}],Ze=Math.PI*2,Ln=Ze/Ei.length;class r1{constructor({onResult:t}={}){this.onResult=t,this.el=document.getElementById("spin-modal"),this.canvas=document.getElementById("spin-canvas"),this.ctx=this.canvas.getContext("2d"),this.pointerEl=document.getElementById("spin-pointer"),this.spinBtn=document.getElementById("spin-btn"),this.resultEl=document.getElementById("spin-result"),this.resultTitle=this.resultEl.querySelector(".spin-res-title"),this.resultSub=this.resultEl.querySelector(".spin-res-sub"),this.isOpen=!1,this.state="idle",this.angle=0,this.startAngle=0,this.targetAngle=0,this.spinT=0,this.spinDur=3.1,this.chosenIdx=0,this.lastPeg=-1,this.pointerKick=0,this.resultTimer=null,this.raf=null,this.forcedSlice=null,this.spinBtn.addEventListener("click",()=>this.spin()),this._onKeyDown=e=>{this.isOpen&&(e.code==="Space"||e.code==="Enter")&&(e.preventDefault(),this.state==="idle"&&this.spin())},window.addEventListener("keydown",this._onKeyDown),this._draw(0)}open(t=null){this.isOpen||(clearTimeout(this.resultTimer),this.isOpen=!0,this.state="idle",this.forcedSlice=typeof t=="number"?t:null,this.resultEl.classList.add("hidden"),this.spinBtn.disabled=!1,this.spinBtn.classList.remove("hidden"),this.el.classList.remove("hidden"),tt.play("wave"),this._startLoop())}close(){clearTimeout(this.resultTimer),this.isOpen=!1,this.state="idle",this.el.classList.add("hidden"),this.raf&&(cancelAnimationFrame(this.raf),this.raf=null)}spin(t=null){if(!this.isOpen||this.state!=="idle")return;tt.unlock(),tt.play("click");const e=typeof t=="number"?(t%Ei.length+Ei.length)%Ei.length:this.forcedSlice!==null?this.forcedSlice:Math.floor(Math.random()*Ei.length);this.chosenIdx=e,this.state="spinning",this.spinBtn.disabled=!0,this.spinT=0,this.spinDur=3,this.startAngle=this.angle;const n=(Math.random()-.5)*Ln*.52,s=-e*Ln+n,a=(this.startAngle%Ze+Ze)%Ze,r=((s%Ze+Ze)%Ze-a+Ze)%Ze+Ze*(5+Math.floor(Math.random()*2));this.targetAngle=this.startAngle+r,this.lastPeg=Math.floor((this.angle+Ln/2)/Ln)}_startLoop(){let t=performance.now();const e=n=>{if(!this.isOpen)return;const s=Math.min(.05,(n-t)/1e3);t=n,this._update(s,n*.001),this._draw(n*.001),this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}_update(t){if(this.state==="spinning"){this.spinT+=t;const e=Math.min(1,this.spinT/this.spinDur),n=1-Math.pow(1-e,4);this.angle=this.startAngle+(this.targetAngle-this.startAngle)*n;const s=Math.floor((this.angle+Ln/2)/Ln);s!==this.lastPeg&&(this.lastPeg=s,this.pointerKick=1,tt.play("tick")),e>=1&&(this.angle=this.targetAngle,this._finishSpin())}this.pointerKick>0?(this.pointerKick=Math.max(0,this.pointerKick-t*9),this.pointerEl.style.transform=`translateX(-50%) rotate(${(-this.pointerKick*24).toFixed(1)}deg)`):this.pointerEl.style.transform="translateX(-50%) rotate(0deg)"}_finishSpin(){this.state="result";const t=Ei[this.chosenIdx];tt.play(t.id==="halfHearts"?"hurt":"victory"),this.spinBtn.classList.add("hidden"),this.resultTitle.textContent=`${t.icon} ${t.banner}`,this.resultSub.textContent=t.sub,this.resultEl.style.setProperty("--res-color",t.color==="rainbow"?"#ff6be8":t.color),this.resultEl.classList.remove("hidden"),this.resultTimer=setTimeout(()=>{this.close(),this.onResult&&this.onResult(t)},2e3)}_draw(t){const e=this.ctx,n=this.canvas.width,s=this.canvas.height,a=n/2,o=s/2,r=Math.min(n,s)*.47,l=20,c=r-l;e.clearRect(0,0,n,s),e.save(),e.beginPath(),e.arc(a,o,r,0,Ze);const h=e.createRadialGradient(a,o,c-4,a,o,r);h.addColorStop(0,"#ffe878"),h.addColorStop(.55,"#e69c18"),h.addColorStop(1,"#8c4e08"),e.fillStyle=h,e.fill(),e.lineWidth=5,e.strokeStyle="#fff5be",e.stroke(),e.save(),e.translate(a,o),e.rotate(this.angle-Math.PI/2),Ei.forEach((d,p)=>{const _=p*Ln-Ln/2,x=_+Ln,g=p*Ln;if(e.beginPath(),e.moveTo(0,0),e.arc(0,0,c,_,x),e.closePath(),d.color==="rainbow"){const E=e.createLinearGradient(Math.cos(_)*c,Math.sin(_)*c,Math.cos(x)*c,Math.sin(x)*c);E.addColorStop(0,"#ff4f7b"),E.addColorStop(.28,"#ffd93b"),E.addColorStop(.55,"#5cf278"),E.addColorStop(.8,"#4ce4ff"),E.addColorStop(1,"#b66bff"),e.fillStyle=E}else e.fillStyle=d.color;e.fill(),e.lineWidth=4,e.strokeStyle="#fff3c4",e.stroke(),this.state==="result"&&p===this.chosenIdx&&(e.fillStyle=`rgba(255,255,255,${.18+Math.sin(t*14)*.14})`,e.fill()),e.save(),e.rotate(g),e.textAlign="center",e.textBaseline="middle",e.font="32px sans-serif",e.fillText(d.icon,c*.42,0),e.font='700 17px Oswald, "Arial Black", sans-serif';const m=d.label.split(`
`);m.forEach((E,R)=>{const w=(R-(m.length-1)/2)*19;e.save(),e.translate(c*.74,0),e.rotate(Math.PI/2),e.lineWidth=5,e.strokeStyle="rgba(22, 12, 34, 0.78)",e.strokeText(E,0,w),e.fillStyle=d.textColor,e.fillText(E,0,w),e.restore()}),e.restore()}),e.restore();const f=16;for(let d=0;d<f;d++){const p=d/f*Ze+this.angle*.2,_=a+Math.cos(p)*(r-l*.48),x=o+Math.sin(p)*(r-l*.48),g=(Math.floor(t*6)+d)%2===0;e.beginPath(),e.arc(_,x,5.5,0,Ze),e.fillStyle=g?"#fffbe0":"#ffb830",e.fill(),e.lineWidth=1.5,e.strokeStyle="#6a3800",e.stroke()}e.beginPath(),e.arc(a,o,34,0,Ze),e.fillStyle="#ffd93b",e.fill(),e.lineWidth=5,e.strokeStyle="#fff8cf",e.stroke(),e.fillStyle="#7a3e00",e.font="700 30px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("★",a,o+2),e.restore()}}const l1=new URLSearchParams(window.location.search),br=l1.get("debug")==="1",jr=document.getElementById("game-canvas"),ys=window.innerWidth<=900||"ontouchstart"in window&&navigator.maxTouchPoints>0,Cn=new Lm({canvas:jr,antialias:!ys,powerPreference:"high-performance"});Cn.setPixelRatio(Math.min(window.devicePixelRatio||1,ys?1.5:2));Cn.setSize(window.innerWidth,window.innerHeight);Cn.shadowMap.enabled=!0;Cn.shadowMap.type=Uc;Cn.outputColorSpace=Ne;Cn.toneMapping=kc;Cn.toneMappingExposure=1.08;const Qs=new zm(jr),Qt=new i1,Bn=new s1(Qs),bh=new a1(document.getElementById("minimap")),Zr=bg(Cn);let $t="SELECT",Ee=null,Qe=null,bs=1,an=null,Tn=null,ye=null,En=null,is=null,Di=null,kt=null,Ke=null,ee=null,fn=null,hs=null,Sh=4,Xs=null,qs=0,Ti=new M;const pn=new Sg(jr,Zr,(i,t,e)=>{ti(i,t,e||1)}),$r=new r1({onResult:i=>{$t==="SPIN"&&($t="PLAY"),Bn.setPlayMode(!0),Qs.clear(),c1(i)}});function ss(i=4,t=null){$t==="PLAY"&&(Sh=i||4,$t="SPIN",Bn.setPlayMode(!1),Qt.setAnvilPrompt(!1),$r.open(t))}function c1(i){if(!(!kt||!ee||!Di))switch(bs===1&&ee.state==="between"&&ee.startNextWave(),i.id){case"fullHearts":kt.fullHeal();break;case"halfHearts":kt.halveHearts();break;case"monsterParty":ee.spawnMonsterParty(kt.pos,Sh*10),Qt.showBanner("10X MONSTER PARTY!","Pop the tiny fast mini-monsters for loot!","boss");break;case"allStarSquad":ee.aliveCount()===0&&ee.spawnMonsterParty(kt.pos,10),hs&&hs.spawn({centerPos:kt.pos,excludeHeroId:Ee.id,level:ye}),Qt.showBanner("ALL-STAR SQUAD (5s)!","All 6 Heroes & 6 Pets Attack Together!","victory");break;case"instantSuper":kt.triggerInstantSuper(ee.enemies,Ke);break;case"doubleCoins":Di.rainBonusCoins(kt.pos,50),Di.activateDoubleCoins(10),Qt.showBanner("DOUBLE COIN RAIN!","+50 Bonus Gold & 2X Drops for 10s!","victory");break;case"giantHero":kt.activateGiantMode(8),Qt.showBanner("GIANT HERO MODE!","2X Size, +50% Damage & Unstoppable!","victory");break;case"shieldFreeze":kt.grantStarShield(3),ee.freezeAll(4),Qt.showBanner("STAR SHIELD & FREEZE!","3-Hit Shield + Frozen Ice Cube Foes!","clear");break}}const js=new o1(Zr,{onChange:(i,t)=>{i==="armor"?(pn.refreshAllGear(),kt&&kt.applyArmor(t)):i==="weapon"&&(pn.refreshAllGear(),kt&&kt.applyShopWeapon(t)),Qt.syncCoins(!0)},onClose:()=>{Xs&&($t=Xs,Xs=null)}});function wh(){$t==="PLAY"&&(Xs="PLAY",$t="PAUSE",Qt.setAnvilPrompt(!1),js.open(Ee?Ee.id:"gadget"))}document.getElementById("select-shop-btn").addEventListener("click",()=>{Xs=null,js.open(pn.selectedHeroId)});document.getElementById("anvil-prompt").addEventListener("click",wh);function ti(i,t,e=1){Ee=i,Qe=t,bs=e,$r.close(),pn.setIsland(e,!1),pn.hide(),Qt.hideVictory(),Qt.showPause(!1),an=new Nr,Tn=new Xe(42,window.innerWidth/window.innerHeight,.5,190),ye=e===2?Lg(an,{mobile:ys}):Ag(an,{mobile:ys}),bh.bakeTerrain(ye),En=new Hm(an),is=new kg(an,En),Di=new zg(an,En),kt=new Dg(an,i,En,is),kt.reset(ye.entrance),kt.onOops=n=>Qt.showOops(n),kt.onSuper=n=>Qt.showBanner(n.toUpperCase()+"!",`${t.name} Powered Up!`,"victory"),Ke=new Ig(an,t,En,is),Ke.reset(ye.entrance),ee=new Qg(an,ye,En,is,Di,{onBanner:(n,s,a)=>Qt.showBanner(n,s,a),onMidWaySpin:n=>ss(n),onEnemyDefeated:()=>{kt.stats.defeated++},onVictory:()=>{$t="VICTORY",Bn.setPlayMode(!1),Qt.setAnvilPrompt(!1),Qt.showVictory(Ee,Qe,kt.stats,qs,bs)}}),hs=new e1(an,En,is),fn=new t1(an),fn.place(new M(ye.entrance.x-2.6,0,ye.entrance.z-2.2)),Ti.copy(kt.pos).add(new M(0,0,4.5)),qs=0,$t="PLAY",Qt.setup(i,t,Zr,e),Qt.show(),Bn.setPlayMode(!0),Qs.clear(),tt.startMusic(),Th()}function Eh(){$t="SELECT",$r.close(),Qt.hide(),Qt.hideVictory(),Qt.showPause(!1),Qt.showOops(!1),Qt.setAnvilPrompt(!1),Bn.setPlayMode(!1),tt.stopMusic(),pn.show()}const Lc=document.getElementById("mute-btn");Lc.addEventListener("click",()=>{tt.unlock(),tt.setMuted(!tt.muted),Lc.textContent=tt.muted?"🔇":"🔊"});document.getElementById("pause-btn").addEventListener("click",()=>{$t==="PLAY"?($t="PAUSE",Qt.showPause(!0)):$t==="PAUSE"&&($t="PLAY",Qt.showPause(!1))});document.getElementById("resume-btn").addEventListener("click",()=>{$t==="PAUSE"&&($t="PLAY",Qt.showPause(!1))});document.getElementById("quit-btn").addEventListener("click",Eh);document.getElementById("again-btn").addEventListener("click",()=>ti(Ee,Qe,bs));document.getElementById("next-island-btn").addEventListener("click",()=>ti(Ee,Qe,2));document.getElementById("new-btn").addEventListener("click",Eh);document.getElementById("q-i1").addEventListener("click",()=>{Ee&&Qe&&ti(Ee,Qe,1)});document.getElementById("q-i2").addEventListener("click",()=>{Ee&&Qe&&ti(Ee,Qe,2)});for(const i of[1,2,3])document.getElementById("q-w"+i).addEventListener("click",()=>{ee&&($t==="PLAY"||$t==="VICTORY")&&($t="PLAY",Qt.hideVictory(),Bn.setPlayMode(!0),ee.jumpToWave(i,kt,Ke))});Qs.onKey=i=>{if(i==="Escape"){if(js.isOpen){js.close();return}$t==="PLAY"?($t="PAUSE",Qt.showPause(!0)):$t==="PAUSE"&&($t="PLAY",Qt.showPause(!1))}if(i==="KeyF"&&$t==="PLAY"&&fn&&fn.nearPlayer){wh();return}if($t==="PLAY"&&Ee&&Qe){if(i==="Digit1"){ti(Ee,Qe,1);return}if(i==="Digit2"){ti(Ee,Qe,2);return}}if(br&&i==="Digit6"){oe.addCoins(250),$t==="PLAY"&&Qt.showBanner("DEBUG: +250 GOLD!","Visit the Gear & Armor Shop!","victory");return}!br||$t!=="PLAY"||(i==="Digit5"?ss(4):i==="KeyU"?ss(4,3):i==="KeyI"?ss(4,6):i==="KeyO"?ss(4,7):i==="KeyP"?ss(4,2):i==="Digit9"?ee.debugClearWave(kt,Ke):i==="Digit8"?(kt.addSuper(100),Qt.showBanner("DEBUG: SUPER 100%!","Press E to unleash!","victory")):i==="Digit7"&&kt.takeDamage(999))};br&&(window.__GAME__={get mode(){return $t},get island(){return bs},get level(){return ye},get player(){return kt},get pet(){return Ke},get waves(){return ee},get save(){return oe},get anvil(){return fn},addCoins:i=>oe.addCoins(i),openShop:()=>js.open(Ee?Ee.id:pn.selectedHeroId),goIsland:i=>Ee&&Qe&&ti(Ee,Qe,i),jumpWave:i=>ee&&ee.jumpToWave(i,kt,Ke),clearWave:()=>ee&&ee.debugClearWave(kt,Ke),fillSuper:()=>kt&&kt.addSuper(100),showTouch:(i=!0)=>Bn.setVisible(i)});function Th(){const i=window.innerWidth,t=window.innerHeight;Cn.setSize(i,t),pn.resize(i,t),Tn&&(Tn.aspect=i/Math.max(1,t),Tn.fov=i/Math.max(1,t)<.85?54:42,Tn.updateProjectionMatrix()),$t==="PLAY"&&Bn.setPlayMode(!0)}window.addEventListener("resize",Th);document.getElementById("loading").classList.add("hidden");pn.show();let Dc=performance.now();function Ah(i){requestAnimationFrame(Ah);const t=Math.min(.05,(i-Dc)/1e3);if(Dc=i,$t==="SELECT"){pn.update(t),Cn.render(pn.scene,pn.camera);return}if($t==="PLAY"||$t==="VICTORY"){if($t==="PLAY"&&(qs+=t),ye.update(t,qs,Ti),$t==="PLAY"){if(kt.update(t,{input:Qs,camera:Tn,level:ye,enemies:ee.enemies,pet:Ke,checkpoint:ee.checkpoint,objectivePos:ee.getObjectivePos(kt.pos)}),Ke.update(t,{player:kt,enemies:ee.enemies,level:ye}),hs&&hs.update(t,{player:kt,enemies:ee.enemies,level:ye}),is.update(t,{player:kt,pet:Ke,enemies:ee.enemies,level:ye}),Di.update(t,kt),ee.update(t,{player:kt,pet:Ke,level:ye,camera:Tn}),fn)if(ee.state==="travel"||ee.state==="between"||ee.state==="intro"){if(!fn.visible){const o=ee.checkpoint,r=o.x-2.4,l=o.z-1.5;fn.place(new M(ye.walkable(r,l,.5)?r:o.x,0,ye.walkable(r,l,.5)?l:o.z))}fn.update(t,kt.pos),Qt.setAnvilPrompt(fn.nearPlayer)}else fn.visible&&fn.hide(),Qt.setAnvilPrompt(!1);if(bs===1&&ye.isOnNextPortal&&ye.isOnNextPortal(kt.pos)){ti(Ee,Qe,2);return}}En.update(t);const e=ee.state==="chest"||ee.state==="victory"?ye.chestPos:kt.pos;Ti.lerp(e,Math.min(1,t*6));const n=ys?16.5:14.8,s=ys?15:13.6;Tn.position.set(Ti.x+En.shakeOffset.x,n+En.shakeOffset.y,Ti.z+s+En.shakeOffset.z),Tn.lookAt(Ti.x,.6,Ti.z-.6),Qt.update(t,{player:kt,pet:Ke,waves:ee,squad:hs,pickups:Di,touchVisible:Bn.visible}),bh.update({player:kt,pet:Ke,waves:ee,level:ye,time:qs}),Bn.update(kt)}an&&Tn&&Cn.render(an,Tn)}requestAnimationFrame(Ah);
