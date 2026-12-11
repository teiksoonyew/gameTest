(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uo="170",mh=0,Zo=1,gh=2,Mc=1,yc=2,Vn=3,li=0,je=1,me=2,ai=0,Ki=1,Mr=2,jo=3,$o=4,_h=5,Si=100,xh=101,vh=102,Mh=103,yh=104,Sh=200,bh=201,wh=202,Eh=203,yr=204,Sr=205,Th=206,Ah=207,Rh=208,Ch=209,Ph=210,Lh=211,Dh=212,Ih=213,Uh=214,br=0,wr=1,Er=2,ts=3,Tr=4,Ar=5,Rr=6,Cr=7,po=0,Nh=1,zh=2,ri=0,kh=1,Fh=2,Bh=3,Sc=4,Oh=5,Hh=6,Vh=7,bc=300,es=301,ns=302,Pr=303,Lr=304,Aa=306,Dr=1e3,wi=1001,Ir=1002,Te=1003,Gh=1004,Ws=1005,Ln=1006,ka=1007,Ei=1008,qn=1009,wc=1010,Ec=1011,Ns=1012,mo=1013,Ai=1014,Dn=1015,Fs=1016,go=1017,_o=1018,is=1020,Tc=35902,Ac=1021,Rc=1022,bn=1023,Cc=1024,Pc=1025,Ji=1026,ss=1027,xo=1028,vo=1029,Lc=1030,Mo=1031,yo=1033,_a=33776,xa=33777,va=33778,Ma=33779,Ur=35840,Nr=35841,zr=35842,kr=35843,Fr=36196,Br=37492,Or=37496,Hr=37808,Vr=37809,Gr=37810,Wr=37811,Xr=37812,Yr=37813,qr=37814,Zr=37815,jr=37816,$r=37817,Kr=37818,Jr=37819,Qr=37820,to=37821,ya=36492,eo=36494,no=36495,Dc=36283,io=36284,so=36285,ao=36286,Wh=3200,Xh=3201,Ic=0,Yh=1,si="",Ue="srgb",hs="srgb-linear",Ra="linear",se="srgb",Pi=7680,Ko=519,qh=512,Zh=513,jh=514,Uc=515,$h=516,Kh=517,Jh=518,Qh=519,ro=35044,tf=35048,Jo="300 es",Wn=2e3,ba=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fa=Math.PI/180,oo=180/Math.PI;function oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function ef(i,t){return(i%t+t)%t}function Ba(i,t,e){return(1-e)*i+e*t}function Pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*s+t.x,this.y=a*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,s,a,o,r,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c)}set(t,e,n,s,a,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],_=n[8],x=s[0],g=s[3],p=s[6],A=s[1],C=s[4],w=s[7],V=s[2],L=s[5],D=s[8];return a[0]=o*x+r*A+l*V,a[3]=o*g+r*C+l*L,a[6]=o*p+r*w+l*D,a[1]=c*x+h*A+f*V,a[4]=c*g+h*C+f*L,a[7]=c*p+h*w+f*D,a[2]=d*x+u*A+_*V,a[5]=d*g+u*C+_*L,a[8]=d*p+u*w+_*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-n*a*h+n*r*l+s*a*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],f=h*o-r*c,d=r*l-h*a,u=c*a-o*l,_=e*f+n*d+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(r*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*a-r*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+t,-s*c,s*l,-s*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Oa.makeScale(t,e)),this}rotate(t){return this.premultiply(Oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Oa=new Ft;function Nc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){const i=wa("canvas");return i.style.display="block",i}const Qo={};function Rs(i){i in Qo||(Qo[i]=!0,console.warn(i))}function sf(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function af(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $t={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?Ra:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const tl=[.64,.33,.3,.6,.15,.06],el=[.2126,.7152,.0722],nl=[.3127,.329],il=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sl=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[hs]:{primaries:tl,whitePoint:nl,transfer:Ra,toXYZ:il,fromXYZ:sl,luminanceCoefficients:el,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:tl,whitePoint:nl,transfer:se,toXYZ:il,fromXYZ:sl,luminanceCoefficients:el,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}});let Li;class of{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=wa("canvas")),Li.width=t.width,Li.height=t.height;const n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Xn(a[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lf=0;class zc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(Ha(s[o].image)):a.push(Ha(s[o]))}else a=Ha(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?of.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cf=0;class Be extends fs{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=wi,s=wi,a=Ln,o=Ei,r=bn,l=qn,c=Be.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=oi(),this.name="",this.source=new zc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dr:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Ir:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dr:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Ir:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=bc;Be.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,s=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],_=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(c+1)/2,w=(u+1)/2,V=(p+1)/2,L=(h+d)/4,D=(f+x)/4,N=(_+g)/4;return C>w&&C>V?C<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(C),s=L/n,a=D/n):w>V?w<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),n=L/s,a=N/s):V<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(V),n=D/a,s=N/a),this.set(n,s,a,e),this}let A=Math.sqrt((g-_)*(g-_)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(g-_)/A,this.y=(f-x)/A,this.z=(d-h)/A,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hf extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new zc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends hf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class kc extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ff extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ds{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,o,r){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const d=a[o+0],u=a[o+1],_=a[o+2],x=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(r===1){t[e+0]=d,t[e+1]=u,t[e+2]=_,t[e+3]=x;return}if(f!==x||l!==d||c!==u||h!==_){let g=1-r;const p=l*d+c*u+h*_+f*x,A=p>=0?1:-1,C=1-p*p;if(C>Number.EPSILON){const V=Math.sqrt(C),L=Math.atan2(V,p*A);g=Math.sin(g*L)/V,r=Math.sin(r*L)/V}const w=r*A;if(l=l*g+d*w,c=c*g+u*w,h=h*g+_*w,f=f*g+x*w,g===1-r){const V=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=V,c*=V,h*=V,f*=V}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,a,o){const r=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=a[o],d=a[o+1],u=a[o+2],_=a[o+3];return t[e]=r*_+h*f+l*u-c*d,t[e+1]=l*_+h*d+c*f-r*u,t[e+2]=c*_+h*u+r*d-l*f,t[e+3]=h*_-r*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(s/2),f=r(a/2),d=l(n/2),u=l(s/2),_=l(a/2);switch(o){case"XYZ":this._x=d*h*f+c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f-d*u*_;break;case"YXZ":this._x=d*h*f+c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f+d*u*_;break;case"ZXY":this._x=d*h*f-c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f-d*u*_;break;case"ZYX":this._x=d*h*f-c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f+d*u*_;break;case"YZX":this._x=d*h*f+c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f-d*u*_;break;case"XZY":this._x=d*h*f-c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f+d*u*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+r+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(a-c)*u,this._z=(o-s)*u}else if(n>r&&n>f){const u=2*Math.sqrt(1+n-r-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(a+c)/u}else if(r>f){const u=2*Math.sqrt(1+r-n-f);this._w=(a-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+f-n-r);this._w=(o-s)/u,this._x=(a+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*r+s*c-a*l,this._y=s*h+o*l+a*r-n*c,this._z=a*h+o*c+n*l-s*r,this._w=o*h-n*r-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,o=this._w;let r=o*t._w+n*t._x+s*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=s,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=a*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(t=0,e=0,n=0){S.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(al.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*s-r*n),h=2*(r*e-a*s),f=2*(a*n-o*e);return this.x=e+l*c+o*f-r*h,this.y=n+l*h+r*c-a*f,this.z=s+l*f+a*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=s*l-a*r,this.y=a*o-n*l,this.z=n*r-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Va=new S,al=new ds;class Ri{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(a,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(t.matrixWorld),this.union(Xs)}const s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),Ys.subVectors(this.max,_s),Di.subVectors(t.a,_s),Ii.subVectors(t.b,_s),Ui.subVectors(t.c,_s),Kn.subVectors(Ii,Di),Jn.subVectors(Ui,Ii),ui.subVectors(Di,Ui);let e=[0,-Kn.z,Kn.y,0,-Jn.z,Jn.y,0,-ui.z,ui.y,Kn.z,0,-Kn.x,Jn.z,0,-Jn.x,ui.z,0,-ui.x,-Kn.y,Kn.x,0,-Jn.y,Jn.x,0,-ui.y,ui.x,0];return!Ga(e,Di,Ii,Ui,Ys)||(e=[1,0,0,0,1,0,0,0,1],!Ga(e,Di,Ii,Ui,Ys))?!1:(qs.crossVectors(Kn,Jn),e=[qs.x,qs.y,qs.z],Ga(e,Di,Ii,Ui,Ys))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new S,new S,new S,new S,new S,new S,new S,new S],gn=new S,Xs=new Ri,Di=new S,Ii=new S,Ui=new S,Kn=new S,Jn=new S,ui=new S,_s=new S,Ys=new S,qs=new S,pi=new S;function Ga(i,t,e,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){pi.fromArray(i,a);const r=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const df=new Ri,xs=new S,Wa=new S;class Bs{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):df.setFromPoints(t).getCenter(n);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);const e=xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(Wa)),this.expandByPoint(xs.copy(t.center).sub(Wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kn=new S,Xa=new S,Zs=new S,Qn=new S,Ya=new S,js=new S,qa=new S;class Fc{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xa.copy(t).add(e).multiplyScalar(.5),Zs.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(Xa);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Zs),r=Qn.dot(this.direction),l=-Qn.dot(Zs),c=Qn.lengthSq(),h=Math.abs(1-o*o);let f,d,u,_;if(h>0)if(f=o*l-r,d=o*r-l,_=a*h,f>=0)if(d>=-_)if(d<=_){const x=1/h;f*=x,d*=x,u=f*(f+o*d+2*r)+d*(o*f+d+2*l)+c}else d=a,f=Math.max(0,-(o*d+r)),u=-f*f+d*(d+2*l)+c;else d=-a,f=Math.max(0,-(o*d+r)),u=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-o*a+r)),d=f>0?-a:Math.min(Math.max(-a,-l),a),u=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-a,-l),a),u=d*(d+2*l)+c):(f=Math.max(0,-(o*a+r)),d=f>0?a:Math.min(Math.max(-a,-l),a),u=-f*f+d*(d+2*l)+c);else d=o>0?-a:a,f=Math.max(0,-(o*d+r)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Xa).addScaledVector(Zs,d),u}intersectSphere(t,e){kn.subVectors(t.center,this.origin);const n=kn.dot(this.direction),s=kn.dot(kn)-n*n,a=t.radius*t.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),f>=0?(r=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(r=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,s,a){Ya.subVectors(e,t),js.subVectors(n,t),qa.crossVectors(Ya,js);let o=this.direction.dot(qa),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Qn.subVectors(this.origin,t);const l=r*this.direction.dot(js.crossVectors(Qn,js));if(l<0)return null;const c=r*this.direction.dot(Ya.cross(Qn));if(c<0||l+c>o)return null;const h=-r*Qn.dot(qa);return h<0?null:this.at(h/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,s,a,o,r,l,c,h,f,d,u,_,x,g){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c,h,f,d,u,_,x,g)}set(t,e,n,s,a,o,r,l,c,h,f,d,u,_,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=a,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=_,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ni.setFromMatrixColumn(t,0).length(),a=1/Ni.setFromMatrixColumn(t,1).length(),o=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const d=o*h,u=o*f,_=r*h,x=r*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+_*c,e[5]=d-x*c,e[9]=-r*l,e[2]=x-d*c,e[6]=_+u*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,u=l*f,_=c*h,x=c*f;e[0]=d+x*r,e[4]=_*r-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-r,e[2]=u*r-_,e[6]=x+d*r,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,u=l*f,_=c*h,x=c*f;e[0]=d-x*r,e[4]=-o*f,e[8]=_+u*r,e[1]=u+_*r,e[5]=o*h,e[9]=x-d*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,u=o*f,_=r*h,x=r*f;e[0]=l*h,e[4]=_*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-_,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,u=o*c,_=r*l,x=r*c;e[0]=l*h,e[4]=x-d*f,e[8]=_*f+u,e[1]=f,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=u*f+_,e[10]=d-x*f}else if(t.order==="XZY"){const d=o*l,u=o*c,_=r*l,x=r*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-_,e[2]=_*f-u,e[6]=r*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uf,t,pf)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ti.crossVectors(n,Je),ti.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ti.crossVectors(n,Je)),ti.normalize(),$s.crossVectors(Je,ti),s[0]=ti.x,s[4]=$s.x,s[8]=Je.x,s[1]=ti.y,s[5]=$s.y,s[9]=Je.y,s[2]=ti.z,s[6]=$s.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],_=n[2],x=n[6],g=n[10],p=n[14],A=n[3],C=n[7],w=n[11],V=n[15],L=s[0],D=s[4],N=s[8],b=s[12],M=s[1],P=s[5],X=s[9],R=s[13],I=s[2],H=s[6],O=s[10],Z=s[14],E=s[3],U=s[7],W=s[11],K=s[15];return a[0]=o*L+r*M+l*I+c*E,a[4]=o*D+r*P+l*H+c*U,a[8]=o*N+r*X+l*O+c*W,a[12]=o*b+r*R+l*Z+c*K,a[1]=h*L+f*M+d*I+u*E,a[5]=h*D+f*P+d*H+u*U,a[9]=h*N+f*X+d*O+u*W,a[13]=h*b+f*R+d*Z+u*K,a[2]=_*L+x*M+g*I+p*E,a[6]=_*D+x*P+g*H+p*U,a[10]=_*N+x*X+g*O+p*W,a[14]=_*b+x*R+g*Z+p*K,a[3]=A*L+C*M+w*I+V*E,a[7]=A*D+C*P+w*H+V*U,a[11]=A*N+C*X+w*O+V*W,a[15]=A*b+C*R+w*Z+V*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],_=t[3],x=t[7],g=t[11],p=t[15];return _*(+a*l*f-s*c*f-a*r*d+n*c*d+s*r*u-n*l*u)+x*(+e*l*u-e*c*d+a*o*d-s*o*u+s*c*h-a*l*h)+g*(+e*c*f-e*r*u-a*o*f+n*o*u+a*r*h-n*c*h)+p*(-s*r*h-e*l*f+e*r*d+s*o*f-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],_=t[12],x=t[13],g=t[14],p=t[15],A=f*g*c-x*d*c+x*l*u-r*g*u-f*l*p+r*d*p,C=_*d*c-h*g*c-_*l*u+o*g*u+h*l*p-o*d*p,w=h*x*c-_*f*c+_*r*u-o*x*u-h*r*p+o*f*p,V=_*f*l-h*x*l-_*r*d+o*x*d+h*r*g-o*f*g,L=e*A+n*C+s*w+a*V;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/L;return t[0]=A*D,t[1]=(x*d*a-f*g*a-x*s*u+n*g*u+f*s*p-n*d*p)*D,t[2]=(r*g*a-x*l*a+x*s*c-n*g*c-r*s*p+n*l*p)*D,t[3]=(f*l*a-r*d*a-f*s*c+n*d*c+r*s*u-n*l*u)*D,t[4]=C*D,t[5]=(h*g*a-_*d*a+_*s*u-e*g*u-h*s*p+e*d*p)*D,t[6]=(_*l*a-o*g*a-_*s*c+e*g*c+o*s*p-e*l*p)*D,t[7]=(o*d*a-h*l*a+h*s*c-e*d*c-o*s*u+e*l*u)*D,t[8]=w*D,t[9]=(_*f*a-h*x*a-_*n*u+e*x*u+h*n*p-e*f*p)*D,t[10]=(o*x*a-_*r*a+_*n*c-e*x*c-o*n*p+e*r*p)*D,t[11]=(h*r*a-o*f*a-h*n*c+e*f*c+o*n*u-e*r*u)*D,t[12]=V*D,t[13]=(h*x*s-_*f*s+_*n*d-e*x*d-h*n*g+e*f*g)*D,t[14]=(_*r*s-o*x*s-_*n*l+e*x*l+o*n*g-e*r*g)*D,t[15]=(o*f*s-h*r*s+h*n*l-e*f*l-o*n*d+e*r*d)*D,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,c=a*o,h=a*r;return this.set(c*o+n,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+n,h*l-s*o,0,c*l-s*r,h*l+s*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,o){return this.set(1,n,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,h=o+o,f=r+r,d=a*c,u=a*h,_=a*f,x=o*h,g=o*f,p=r*f,A=l*c,C=l*h,w=l*f,V=n.x,L=n.y,D=n.z;return s[0]=(1-(x+p))*V,s[1]=(u+w)*V,s[2]=(_-C)*V,s[3]=0,s[4]=(u-w)*L,s[5]=(1-(d+p))*L,s[6]=(g+A)*L,s[7]=0,s[8]=(_+C)*D,s[9]=(g-A)*D,s[10]=(1-(d+x))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=Ni.set(s[0],s[1],s[2]).length();const o=Ni.set(s[4],s[5],s[6]).length(),r=Ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);const c=1/a,h=1/o,f=1/r;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=f,_n.elements[9]*=f,_n.elements[10]*=f,e.setFromRotationMatrix(_n),n.x=a,n.y=o,n.z=r,this}makePerspective(t,e,n,s,a,o,r=Wn){const l=this.elements,c=2*a/(e-t),h=2*a/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let u,_;if(r===Wn)u=-(o+a)/(o-a),_=-2*o*a/(o-a);else if(r===ba)u=-o/(o-a),_=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,a,o,r=Wn){const l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-a),d=(e+t)*c,u=(n+s)*h;let _,x;if(r===Wn)_=(o+a)*f,x=-2*f;else if(r===ba)_=a*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ni=new S,_n=new ie,uf=new S(0,0,0),pf=new S(1,1,1),ti=new S,$s=new S,Je=new S,rl=new ie,ol=new ds;class fn{constructor(t=0,e=0,n=0,s=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(r,u));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ol.setFromEuler(this),this.setFromQuaternion(ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class So{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mf=0;const ll=new S,zi=new ds,Fn=new ie,Ks=new S,vs=new S,gf=new S,_f=new ds,cl=new S(1,0,0),hl=new S(0,1,0),fl=new S(0,0,1),dl={type:"added"},xf={type:"removed"},ki={type:"childadded",child:null},Za={type:"childremoved",child:null};class Ae extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new S,e=new fn,n=new ds,s=new S(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Ft}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(cl,t)}rotateY(t){return this.rotateOnAxis(hl,t)}rotateZ(t){return this.rotateOnAxis(fl,t)}translateOnAxis(t,e){return ll.copy(t).applyQuaternion(this.quaternion),this.position.add(ll.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cl,t)}translateY(t){return this.translateOnAxis(hl,t)}translateZ(t){return this.translateOnAxis(fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(vs,Ks,this.up):Fn.lookAt(Ks,vs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Fn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dl),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xf),Za.child=t,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dl),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,gf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,_f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),_=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ae.DEFAULT_UP=new S(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new S,Bn=new S,ja=new S,On=new S,Fi=new S,Bi=new S,ul=new S,$a=new S,Ka=new S,Ja=new S,Qa=new re,tr=new re,er=new re;class cn{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){xn.subVectors(s,e),Bn.subVectors(n,e),ja.subVectors(t,e);const o=xn.dot(xn),r=xn.dot(Bn),l=xn.dot(ja),c=Bn.dot(Bn),h=Bn.dot(ja),f=o*c-r*r;if(f===0)return a.set(0,0,0),null;const d=1/f,u=(c*l-r*h)*d,_=(o*h-r*l)*d;return a.set(1-u-_,_,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,a,o,r,l){return this.getBarycoord(t,e,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,On.x),l.addScaledVector(o,On.y),l.addScaledVector(r,On.z),l)}static getInterpolatedAttribute(t,e,n,s,a,o){return Qa.setScalar(0),tr.setScalar(0),er.setScalar(0),Qa.fromBufferAttribute(t,e),tr.fromBufferAttribute(t,n),er.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qa,a.x),o.addScaledVector(tr,a.y),o.addScaledVector(er,a.z),o}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Bn.subVectors(t,e),xn.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),xn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let o,r;Fi.subVectors(s,n),Bi.subVectors(a,n),$a.subVectors(t,n);const l=Fi.dot($a),c=Bi.dot($a);if(l<=0&&c<=0)return e.copy(n);Ka.subVectors(t,s);const h=Fi.dot(Ka),f=Bi.dot(Ka);if(h>=0&&f<=h)return e.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Fi,o);Ja.subVectors(t,a);const u=Fi.dot(Ja),_=Bi.dot(Ja);if(_>=0&&u<=_)return e.copy(a);const x=u*c-l*_;if(x<=0&&c>=0&&_<=0)return r=c/(c-_),e.copy(n).addScaledVector(Bi,r);const g=h*_-u*f;if(g<=0&&f-h>=0&&u-_>=0)return ul.subVectors(a,s),r=(f-h)/(f-h+(u-_)),e.copy(s).addScaledVector(ul,r);const p=1/(g+x+d);return o=x*p,r=d*p,e.copy(n).addScaledVector(Fi,o).addScaledVector(Bi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Js={h:0,s:0,l:0};function nr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=ef(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=nr(o,a,t+1/3),this.g=nr(o,a,t),this.b=nr(o,a,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=Ue){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){const n=Bc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return $t.fromWorkingColorSpace(ke.copy(this),t),Math.round(Ze(ke.r*255,0,255))*65536+Math.round(Ze(ke.g*255,0,255))*256+Math.round(Ze(ke.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(ke.copy(this),e);const n=ke.r,s=ke.g,a=ke.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const f=o-r;switch(c=h<=.5?f/(o+r):f/(2-o-r),o){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Ue){$t.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,s=ke.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(Js);const n=Ba(ei.h,Js.h,e),s=Ba(ei.s,Js.s,e),a=Ba(ei.l,Js.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Ht;Ht.NAMES=Bc;let vf=0;class us extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=oi(),this.name="",this.blending=Ki,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yr,this.blendDst=Sr,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ko,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yr&&(n.blendSrc=this.blendSrc),this.blendDst!==Sr&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ko&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=s(t.textures),o=s(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class oe extends us{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new S,Qs=new Nt;class hn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ro,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qs.fromBufferAttribute(this,e),Qs.applyMatrix3(t),this.setXY(e,Qs.x,Qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),a=ae(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ro&&(t.usage=this.usage),t}}class Oc extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hc extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Re extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Mf=0;const rn=new ie,ir=new Ae,Oi=new S,Qe=new Ri,Ms=new Ri,Le=new S;class dn extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nc(t)?Hc:Oc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ft().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return ir.lookAt(t),ir.updateMatrix(),this.applyMatrix4(ir.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{for(let n=0,s=e.count;n<s;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];Qe.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];Ms.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(Qe.min,Ms.min),Qe.expandByPoint(Le),Le.addVectors(Qe.max,Ms.max),Qe.expandByPoint(Le)):(Qe.expandByPoint(Ms.min),Qe.expandByPoint(Ms.max))}Qe.getCenter(n);let s=0;for(let a=0,o=t.count;a<o;a++)Le.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Le.fromBufferAttribute(r,c),l&&(Oi.fromBufferAttribute(t,c),Le.add(Oi)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let N=0;N<n.count;N++)r[N]=new S,l[N]=new S;const c=new S,h=new S,f=new S,d=new Nt,u=new Nt,_=new Nt,x=new S,g=new S;function p(N,b,M){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),d.fromBufferAttribute(a,N),u.fromBufferAttribute(a,b),_.fromBufferAttribute(a,M),h.sub(c),f.sub(c),u.sub(d),_.sub(d);const P=1/(u.x*_.y-_.x*u.y);isFinite(P)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(f,-u.y).multiplyScalar(P),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-_.x).multiplyScalar(P),r[N].add(x),r[b].add(x),r[M].add(x),l[N].add(g),l[b].add(g),l[M].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let N=0,b=A.length;N<b;++N){const M=A[N],P=M.start,X=M.count;for(let R=P,I=P+X;R<I;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const C=new S,w=new S,V=new S,L=new S;function D(N){V.fromBufferAttribute(s,N),L.copy(V);const b=r[N];C.copy(b),C.sub(V.multiplyScalar(V.dot(b))).normalize(),w.crossVectors(L,b);const P=w.dot(l[N])<0?-1:1;o.setXYZW(N,C.x,C.y,C.z,P)}for(let N=0,b=A.length;N<b;++N){const M=A[N],P=M.start,X=M.count;for(let R=P,I=P+X;R<I;R+=3)D(t.getX(R+0)),D(t.getX(R+1)),D(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const s=new S,a=new S,o=new S,r=new S,l=new S,c=new S,h=new S,f=new S;if(t)for(let d=0,u=t.count;d<u;d+=3){const _=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,a),f.subVectors(s,a),h.cross(f),r.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),r.add(h),l.add(h),c.add(h),n.setXYZ(_,r.x,r.y,r.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,a),f.subVectors(s,a),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,f=r.normalized,d=new c.constructor(l.length*h);let u=0,_=0;for(let x=0,g=l.length;x<g;x++){r.isInterleavedBufferAttribute?u=l[x]*r.data.stride+r.offset:u=l[x]*h;for(let p=0;p<h;p++)d[_++]=c[u++]}return new hn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new dn,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,n);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let h=0,f=c.length;h<f;h++){const d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],f=a[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pl=new ie,mi=new Fc,ta=new Bs,ml=new S,ea=new S,na=new S,ia=new S,sr=new S,sa=new S,gl=new S,aa=new S;class Gt extends Ae{constructor(t=new dn,e=new oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(a&&r){sa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=r[l],f=a[l];h!==0&&(sr.fromBufferAttribute(f,t),o?sa.addScaledVector(sr,h):sa.addScaledVector(sr.sub(e),h))}e.add(sa)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(a),mi.copy(t.ray).recast(t.near),!(ta.containsPoint(mi.origin)===!1&&(mi.intersectSphere(ta,ml)===null||mi.origin.distanceToSquared(ml)>(t.far-t.near)**2))&&(pl.copy(a).invert(),mi.copy(t.ray).applyMatrix4(pl),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,d=a.groups,u=a.drawRange;if(r!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const g=d[_],p=o[g.materialIndex],A=Math.max(g.start,u.start),C=Math.min(r.count,Math.min(g.start+g.count,u.start+u.count));for(let w=A,V=C;w<V;w+=3){const L=r.getX(w),D=r.getX(w+1),N=r.getX(w+2);s=ra(this,p,t,n,c,h,f,L,D,N),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,u.start),x=Math.min(r.count,u.start+u.count);for(let g=_,p=x;g<p;g+=3){const A=r.getX(g),C=r.getX(g+1),w=r.getX(g+2);s=ra(this,o,t,n,c,h,f,A,C,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const g=d[_],p=o[g.materialIndex],A=Math.max(g.start,u.start),C=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let w=A,V=C;w<V;w+=3){const L=w,D=w+1,N=w+2;s=ra(this,p,t,n,c,h,f,L,D,N),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=_,p=x;g<p;g+=3){const A=g,C=g+1,w=g+2;s=ra(this,o,t,n,c,h,f,A,C,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function yf(i,t,e,n,s,a,o,r){let l;if(t.side===je?l=n.intersectTriangle(o,a,s,!0,r):l=n.intersectTriangle(s,a,o,t.side===li,r),l===null)return null;aa.copy(r),aa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:i}}function ra(i,t,e,n,s,a,o,r,l,c){i.getVertexPosition(r,ea),i.getVertexPosition(l,na),i.getVertexPosition(c,ia);const h=yf(i,t,e,n,ea,na,ia,gl);if(h){const f=new S;cn.getBarycoord(gl,ea,na,ia,f),s&&(h.uv=cn.getInterpolatedAttribute(s,r,l,c,f,new Nt)),a&&(h.uv1=cn.getInterpolatedAttribute(a,r,l,c,f,new Nt)),o&&(h.normal=cn.getInterpolatedAttribute(o,r,l,c,f,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new S,materialIndex:0};cn.getNormal(ea,na,ia,d.normal),h.face=d,h.barycoord=f}return h}class We extends dn{constructor(t=1,e=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],h=[],f=[];let d=0,u=0;_("z","y","x",-1,-1,n,e,t,o,a,0),_("z","y","x",1,-1,n,e,-t,o,a,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,a,4),_("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(f,2));function _(x,g,p,A,C,w,V,L,D,N,b){const M=w/D,P=V/N,X=w/2,R=V/2,I=L/2,H=D+1,O=N+1;let Z=0,E=0;const U=new S;for(let W=0;W<O;W++){const K=W*P-R;for(let rt=0;rt<H;rt++){const Lt=rt*M-X;U[x]=Lt*A,U[g]=K*C,U[p]=I,c.push(U.x,U.y,U.z),U[x]=0,U[g]=0,U[p]=L>0?1:-1,h.push(U.x,U.y,U.z),f.push(rt/D),f.push(1-W/N),Z+=1}}for(let W=0;W<N;W++)for(let K=0;K<D;K++){const rt=d+K+H*W,Lt=d+K+H*(W+1),j=d+(K+1)+H*(W+1),tt=d+(K+1)+H*W;l.push(rt,Lt,tt),l.push(Lt,j,tt),E+=6}r.addGroup(u,E,b),u+=E,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function as(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=as(i[e]);for(const s in n)t[s]=n[s]}return t}function Sf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const bf={clone:as,merge:Ve};var wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends us{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Gc extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new S,_l=new Nt,xl=new Nt;class Ge extends Gc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,_l,xl),e.subVectors(xl,_l)}setViewOffset(t,e,n,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hi=-90,Vi=1;class Tf extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ge(Hi,Vi,t,e);s.layers=this.layers,this.add(s);const a=new Ge(Hi,Vi,t,e);a.layers=this.layers,this.add(a);const o=new Ge(Hi,Vi,t,e);o.layers=this.layers,this.add(o);const r=new Ge(Hi,Vi,t,e);r.layers=this.layers,this.add(r);const l=new Ge(Hi,Vi,t,e);l.layers=this.layers,this.add(l);const c=new Ge(Hi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Wc extends Be{constructor(t,e,n,s,a,o,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,n,s,a,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Af extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),a=new hi({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:ai});a.uniforms.tEquirect.value=e;const o=new Gt(s,a),r=e.minFilter;return e.minFilter===Ei&&(e.minFilter=Ln),new Tf(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(a)}}const ar=new S,Rf=new S,Cf=new Ft;class ii{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ar.subVectors(n,e).cross(Rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ar),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Cf.getNormalMatrix(t),s=this.coplanarPoint(ar).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new Bs,oa=new S;class bo{constructor(t=new ii,e=new ii,n=new ii,s=new ii,a=new ii,o=new ii){this.planes=[t,e,n,s,a,o]}set(t,e,n,s,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){const n=this.planes,s=t.elements,a=s[0],o=s[1],r=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],u=s[8],_=s[9],x=s[10],g=s[11],p=s[12],A=s[13],C=s[14],w=s[15];if(n[0].setComponents(l-a,d-c,g-u,w-p).normalize(),n[1].setComponents(l+a,d+c,g+u,w+p).normalize(),n[2].setComponents(l+o,d+h,g+_,w+A).normalize(),n[3].setComponents(l-o,d-h,g-_,w-A).normalize(),n[4].setComponents(l-r,d-f,g-x,w-C).normalize(),e===Wn)n[5].setComponents(l+r,d+f,g+x,w+C).normalize();else if(e===ba)n[5].setComponents(r,f,x,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xc(){let i=null,t=!1,e=null,n=null;function s(a,o){e(a,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Pf(i){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),r.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:f}}function n(r,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,r),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,_)=>u.start-_.start);let d=0;for(let u=1;u<f.length;u++){const _=f[d],x=f[u];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,_=f.length;u<_;u++){const x=f[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:s,remove:a,update:o}}class Ti extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,o=e/2,r=Math.floor(n),l=Math.floor(s),c=r+1,h=l+1,f=t/r,d=e/l,u=[],_=[],x=[],g=[];for(let p=0;p<h;p++){const A=p*d-o;for(let C=0;C<c;C++){const w=C*f-a;_.push(w,-A,0),x.push(0,0,1),g.push(C/r),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<r;A++){const C=A+c*p,w=A+c*(p+1),V=A+1+c*(p+1),L=A+1+c*p;u.push(C,w,L),u.push(w,V,L)}this.setIndex(u),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.width,t.height,t.widthSegments,t.heightSegments)}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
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
#endif`,Ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Xf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,td=`#define PI 3.141592653589793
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
} // validated`,ed=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nd=`vec3 transformedNormal = objectNormal;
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
#endif`,id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,od="gl_FragColor = linearToOutputTexel( gl_FragColor );",ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ud=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xd=`#ifdef USE_GRADIENTMAP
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
}`,vd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sd=`uniform bool receiveShadow;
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
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,wd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Td=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rd=`PhysicalMaterial material;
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
#endif`,Cd=`struct PhysicalMaterial {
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
}`,Pd=`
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
#endif`,Ld=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Id=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Od=`#if defined( USE_POINTS_UV )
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
#endif`,Hd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yd=`#ifdef USE_MORPHTARGETS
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
#endif`,qd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qd=`#ifdef USE_NORMALMAP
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
#endif`,tu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,su=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,au=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ru=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ou=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,du=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mu=`float getShadowMask() {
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
}`,gu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_u=`#ifdef USE_SKINNING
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
#endif`,xu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vu=`#ifdef USE_SKINNING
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
#endif`,Mu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Su=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wu=`#ifdef USE_TRANSMISSION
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
#endif`,Eu=`#ifdef USE_TRANSMISSION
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
#endif`,Tu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Au=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ru=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lu=`uniform sampler2D t2D;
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
}`,Du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zu=`#include <common>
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
}`,ku=`#if DEPTH_PACKING == 3200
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
}`,Fu=`#define DISTANCE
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
}`,Bu=`#define DISTANCE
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
}`,Ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vu=`uniform float scale;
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
}`,Gu=`uniform vec3 diffuse;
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
}`,Wu=`#include <common>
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
}`,Xu=`uniform vec3 diffuse;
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
}`,Yu=`#define LAMBERT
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
}`,qu=`#define LAMBERT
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
}`,Zu=`#define MATCAP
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
}`,ju=`#define MATCAP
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
}`,$u=`#define NORMAL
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
}`,Ku=`#define NORMAL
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
}`,Ju=`#define PHONG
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
}`,Qu=`#define PHONG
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
}`,tp=`#define STANDARD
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
}`,ep=`#define STANDARD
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
}`,np=`#define TOON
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
}`,ip=`#define TOON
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
}`,sp=`uniform float size;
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
}`,ap=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,op=`uniform vec3 color;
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
}`,lp=`uniform float rotation;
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
}`,cp=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:If,alphamap_pars_fragment:Uf,alphatest_fragment:Nf,alphatest_pars_fragment:zf,aomap_fragment:kf,aomap_pars_fragment:Ff,batching_pars_vertex:Bf,batching_vertex:Of,begin_vertex:Hf,beginnormal_vertex:Vf,bsdfs:Gf,iridescence_fragment:Wf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:jf,color_fragment:$f,color_pars_fragment:Kf,color_pars_vertex:Jf,color_vertex:Qf,common:td,cube_uv_reflection_fragment:ed,defaultnormal_vertex:nd,displacementmap_pars_vertex:id,displacementmap_vertex:sd,emissivemap_fragment:ad,emissivemap_pars_fragment:rd,colorspace_fragment:od,colorspace_pars_fragment:ld,envmap_fragment:cd,envmap_common_pars_fragment:hd,envmap_pars_fragment:fd,envmap_pars_vertex:dd,envmap_physical_pars_fragment:bd,envmap_vertex:ud,fog_vertex:pd,fog_pars_vertex:md,fog_fragment:gd,fog_pars_fragment:_d,gradientmap_pars_fragment:xd,lightmap_pars_fragment:vd,lights_lambert_fragment:Md,lights_lambert_pars_fragment:yd,lights_pars_begin:Sd,lights_toon_fragment:wd,lights_toon_pars_fragment:Ed,lights_phong_fragment:Td,lights_phong_pars_fragment:Ad,lights_physical_fragment:Rd,lights_physical_pars_fragment:Cd,lights_fragment_begin:Pd,lights_fragment_maps:Ld,lights_fragment_end:Dd,logdepthbuf_fragment:Id,logdepthbuf_pars_fragment:Ud,logdepthbuf_pars_vertex:Nd,logdepthbuf_vertex:zd,map_fragment:kd,map_pars_fragment:Fd,map_particle_fragment:Bd,map_particle_pars_fragment:Od,metalnessmap_fragment:Hd,metalnessmap_pars_fragment:Vd,morphinstance_vertex:Gd,morphcolor_vertex:Wd,morphnormal_vertex:Xd,morphtarget_pars_vertex:Yd,morphtarget_vertex:qd,normal_fragment_begin:Zd,normal_fragment_maps:jd,normal_pars_fragment:$d,normal_pars_vertex:Kd,normal_vertex:Jd,normalmap_pars_fragment:Qd,clearcoat_normal_fragment_begin:tu,clearcoat_normal_fragment_maps:eu,clearcoat_pars_fragment:nu,iridescence_pars_fragment:iu,opaque_fragment:su,packing:au,premultiplied_alpha_fragment:ru,project_vertex:ou,dithering_fragment:lu,dithering_pars_fragment:cu,roughnessmap_fragment:hu,roughnessmap_pars_fragment:fu,shadowmap_pars_fragment:du,shadowmap_pars_vertex:uu,shadowmap_vertex:pu,shadowmask_pars_fragment:mu,skinbase_vertex:gu,skinning_pars_vertex:_u,skinning_vertex:xu,skinnormal_vertex:vu,specularmap_fragment:Mu,specularmap_pars_fragment:yu,tonemapping_fragment:Su,tonemapping_pars_fragment:bu,transmission_fragment:wu,transmission_pars_fragment:Eu,uv_pars_fragment:Tu,uv_pars_vertex:Au,uv_vertex:Ru,worldpos_vertex:Cu,background_vert:Pu,background_frag:Lu,backgroundCube_vert:Du,backgroundCube_frag:Iu,cube_vert:Uu,cube_frag:Nu,depth_vert:zu,depth_frag:ku,distanceRGBA_vert:Fu,distanceRGBA_frag:Bu,equirect_vert:Ou,equirect_frag:Hu,linedashed_vert:Vu,linedashed_frag:Gu,meshbasic_vert:Wu,meshbasic_frag:Xu,meshlambert_vert:Yu,meshlambert_frag:qu,meshmatcap_vert:Zu,meshmatcap_frag:ju,meshnormal_vert:$u,meshnormal_frag:Ku,meshphong_vert:Ju,meshphong_frag:Qu,meshphysical_vert:tp,meshphysical_frag:ep,meshtoon_vert:np,meshtoon_frag:ip,points_vert:sp,points_frag:ap,shadow_vert:rp,shadow_frag:op,sprite_vert:lp,sprite_frag:cp},ft={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Rn={basic:{uniforms:Ve([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Ve([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Ve([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Ve([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Ve([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Ve([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Ve([ft.points,ft.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Ve([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Ve([ft.common,ft.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Ve([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Ve([ft.sprite,ft.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Ve([ft.common,ft.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Ve([ft.lights,ft.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Rn.physical={uniforms:Ve([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const la={r:0,b:0,g:0},_i=new fn,hp=new ie;function fp(i,t,e,n,s,a,o){const r=new Ht(0);let l=a===!0?0:1,c,h,f=null,d=0,u=null;function _(A){let C=A.isScene===!0?A.background:null;return C&&C.isTexture&&(C=(A.backgroundBlurriness>0?e:t).get(C)),C}function x(A){let C=!1;const w=_(A);w===null?p(r,l):w&&w.isColor&&(p(w,1),C=!0);const V=i.xr.getEnvironmentBlendMode();V==="additive"?n.buffers.color.setClear(0,0,0,1,o):V==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,C){const w=_(C);w&&(w.isCubeTexture||w.mapping===Aa)?(h===void 0&&(h=new Gt(new We(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:as(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(V,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_i.copy(C.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hp.makeRotationFromEuler(_i)),h.material.toneMapped=$t.getTransfer(w.colorSpace)!==se,(f!==w||d!==w.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=w,d=w.version,u=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Gt(new Ti(2,2),new hi({name:"BackgroundMaterial",uniforms:as(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=$t.getTransfer(w.colorSpace)!==se,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||d!==w.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,d=w.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,C){A.getRGB(la,Vc(i)),n.buffers.color.setClear(la.r,la.g,la.b,C,o)}return{getClearColor:function(){return r},setClearColor:function(A,C=1){r.set(A),l=C,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(r,l)},render:x,addToRenderList:g}}function dp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,o=!1;function r(M,P,X,R,I){let H=!1;const O=f(R,X,P);a!==O&&(a=O,c(a.object)),H=u(M,R,X,I),H&&_(M,R,X,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,w(M,P,X,R),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,P,X){const R=X.wireframe===!0;let I=n[M.id];I===void 0&&(I={},n[M.id]=I);let H=I[P.id];H===void 0&&(H={},I[P.id]=H);let O=H[R];return O===void 0&&(O=d(l()),H[R]=O),O}function d(M){const P=[],X=[],R=[];for(let I=0;I<e;I++)P[I]=0,X[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:X,attributeDivisors:R,object:M,attributes:{},index:null}}function u(M,P,X,R){const I=a.attributes,H=P.attributes;let O=0;const Z=X.getAttributes();for(const E in Z)if(Z[E].location>=0){const W=I[E];let K=H[E];if(K===void 0&&(E==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),E==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),W===void 0||W.attribute!==K||K&&W.data!==K.data)return!0;O++}return a.attributesNum!==O||a.index!==R}function _(M,P,X,R){const I={},H=P.attributes;let O=0;const Z=X.getAttributes();for(const E in Z)if(Z[E].location>=0){let W=H[E];W===void 0&&(E==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),E==="instanceColor"&&M.instanceColor&&(W=M.instanceColor));const K={};K.attribute=W,W&&W.data&&(K.data=W.data),I[E]=K,O++}a.attributes=I,a.attributesNum=O,a.index=R}function x(){const M=a.newAttributes;for(let P=0,X=M.length;P<X;P++)M[P]=0}function g(M){p(M,0)}function p(M,P){const X=a.newAttributes,R=a.enabledAttributes,I=a.attributeDivisors;X[M]=1,R[M]===0&&(i.enableVertexAttribArray(M),R[M]=1),I[M]!==P&&(i.vertexAttribDivisor(M,P),I[M]=P)}function A(){const M=a.newAttributes,P=a.enabledAttributes;for(let X=0,R=P.length;X<R;X++)P[X]!==M[X]&&(i.disableVertexAttribArray(X),P[X]=0)}function C(M,P,X,R,I,H,O){O===!0?i.vertexAttribIPointer(M,P,X,I,H):i.vertexAttribPointer(M,P,X,R,I,H)}function w(M,P,X,R){x();const I=R.attributes,H=X.getAttributes(),O=P.defaultAttributeValues;for(const Z in H){const E=H[Z];if(E.location>=0){let U=I[Z];if(U===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(U=M.instanceColor)),U!==void 0){const W=U.normalized,K=U.itemSize,rt=t.get(U);if(rt===void 0)continue;const Lt=rt.buffer,j=rt.type,tt=rt.bytesPerElement,ct=j===i.INT||j===i.UNSIGNED_INT||U.gpuType===mo;if(U.isInterleavedBufferAttribute){const ht=U.data,wt=ht.stride,Rt=U.offset;if(ht.isInstancedInterleavedBuffer){for(let Vt=0;Vt<E.locationSize;Vt++)p(E.location+Vt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Vt=0;Vt<E.locationSize;Vt++)g(E.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let Vt=0;Vt<E.locationSize;Vt++)C(E.location+Vt,K/E.locationSize,j,W,wt*tt,(Rt+K/E.locationSize*Vt)*tt,ct)}else{if(U.isInstancedBufferAttribute){for(let ht=0;ht<E.locationSize;ht++)p(E.location+ht,U.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ht=0;ht<E.locationSize;ht++)g(E.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let ht=0;ht<E.locationSize;ht++)C(E.location+ht,K/E.locationSize,j,W,K*tt,K/E.locationSize*ht*tt,ct)}}else if(O!==void 0){const W=O[Z];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(E.location,W);break;case 3:i.vertexAttrib3fv(E.location,W);break;case 4:i.vertexAttrib4fv(E.location,W);break;default:i.vertexAttrib1fv(E.location,W)}}}}A()}function V(){N();for(const M in n){const P=n[M];for(const X in P){const R=P[X];for(const I in R)h(R[I].object),delete R[I];delete P[X]}delete n[M]}}function L(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const X in P){const R=P[X];for(const I in R)h(R[I].object),delete R[I];delete P[X]}delete n[M.id]}function D(M){for(const P in n){const X=n[P];if(X[M.id]===void 0)continue;const R=X[M.id];for(const I in R)h(R[I].object),delete R[I];delete X[M.id]}}function N(){b(),o=!0,a!==s&&(a=s,c(a.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:N,resetDefaultState:b,dispose:V,releaseStatesOfGeometry:L,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:g,disableUnusedAttributes:A}}function up(i,t,e){let n;function s(c){n=c}function a(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function r(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let _=0;_<f;_++)u+=h[_];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let _=0;for(let x=0;x<f;x++)_+=h[x]*d[x];e.update(_,n,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function pp(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==bn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(D){const N=D===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==qn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Dn&&!N)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),V=_>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:w,vertexTextures:V,maxSamples:L}}function mp(i){const t=this;let e=null,n=0,s=!1,a=!1;const o=new ii,r=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const _=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||a&&!g)a?h(null):c();else{const A=a?0:n,C=A*4;let w=p.clippingState||null;l.value=w,w=h(_,d,C,u);for(let V=0;V!==C;++V)w[V]=e[V];p.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,_){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const p=u+x*4,A=d.matrixWorldInverse;r.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let C=0,w=u;C!==x;++C,w+=4)o.copy(f[C]).applyMatrix4(A,r),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function gp(i){let t=new WeakMap;function e(o,r){return r===Pr?o.mapping=es:r===Lr&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===Pr||r===Lr)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Af(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class Yc extends Gc{constructor(t=-1,e=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ji=4,vl=[.125,.215,.35,.446,.526,.582],bi=20,rr=new Yc,Ml=new Ht;let or=null,lr=0,cr=0,hr=!1;const vi=(1+Math.sqrt(5))/2,Gi=1/vi,yl=[new S(-vi,Gi,0),new S(vi,Gi,0),new S(-Gi,0,vi),new S(Gi,0,vi),new S(0,vi,-Gi),new S(0,vi,Gi),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)];class Sl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){or=this._renderer.getRenderTarget(),lr=this._renderer.getActiveCubeFace(),cr=this._renderer.getActiveMipmapLevel(),hr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=El(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(or,lr,cr),this._renderer.xr.enabled=hr,t.scissorTest=!1,ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),or=this._renderer.getRenderTarget(),lr=this._renderer.getActiveCubeFace(),cr=this._renderer.getActiveMipmapLevel(),hr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Fs,format:bn,colorSpace:hs,depthBuffer:!1},s=bl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bl(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_p(a)),this._blurMaterial=xp(a,t,e)}return s}_compileMaterial(t){const e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,rr)}_sceneToCubeUV(t,e,n,s){const r=new Ge(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Ml),h.toneMapping=ri,h.autoClear=!1;const u=new oe({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),_=new Gt(new We,u);let x=!1;const g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,x=!0):(u.color.copy(Ml),x=!0);for(let p=0;p<6;p++){const A=p%3;A===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):A===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const C=this._cubeSize;ca(s,A*C,p>2?C:0,C,C),h.setRenderTarget(s),x&&h.render(_,r),h.render(t,r)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===es||t.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=El()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wl());const a=s?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const l=this._cubeSize;ca(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,rr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=yl[(s-a-1)%yl.length];this._blur(t,a-1,a,o,r)}e.autoClear=n}_blur(t,e,n,s,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",a),this._halfBlur(o,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Gt(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,_=isFinite(a)?Math.PI/(2*u):2*Math.PI/(2*bi-1),x=a/_,g=isFinite(a)?1+Math.floor(h*x):bi;g>bi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bi}`);const p=[];let A=0;for(let D=0;D<bi;++D){const N=D/x,b=Math.exp(-N*N/2);p.push(b),D===0?A+=b:D<g&&(A+=2*b)}for(let D=0;D<p.length;D++)p[D]=p[D]/A;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:C}=this;d.dTheta.value=_,d.mipInt.value=C-n;const w=this._sizeLods[s],V=3*w*(s>C-ji?s-C+ji:0),L=4*(this._cubeSize-w);ca(e,V,L,3*w,2*w),l.setRenderTarget(e),l.render(f,rr)}}function _p(i){const t=[],e=[],n=[];let s=i;const a=i-ji+1+vl.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);e.push(r);let l=1/r;o>i-ji?l=vl[o-i+ji-1]:o===0&&(l=0),n.push(l);const c=1/(r-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,_=6,x=3,g=2,p=1,A=new Float32Array(x*_*u),C=new Float32Array(g*_*u),w=new Float32Array(p*_*u);for(let L=0;L<u;L++){const D=L%3*2/3-1,N=L>2?0:-1,b=[D,N,0,D+2/3,N,0,D+2/3,N+1,0,D,N,0,D+2/3,N+1,0,D,N+1,0];A.set(b,x*_*L),C.set(d,g*_*L);const M=[L,L,L,L,L,L];w.set(M,p*_*L)}const V=new dn;V.setAttribute("position",new hn(A,x)),V.setAttribute("uv",new hn(C,g)),V.setAttribute("faceIndex",new hn(w,p)),t.push(V),s>ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bl(i,t,e){const n=new ci(i,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ca(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xp(i,t,e){const n=new Float32Array(bi),s=new S(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wo(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function wl(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wo(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function El(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function wo(){return`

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
	`}function vp(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===Pr||l===Lr,h=l===es||l===ns;if(c||h){let f=t.get(r);const d=f!==void 0?f.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return e===null&&(e=new Sl(i)),f=c?e.fromEquirectangular(r,f):e.fromCubemap(r,f),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),f.texture;if(f!==void 0)return f.texture;{const u=r.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Sl(i)),f=c?e.fromEquirectangular(r):e.fromCubemap(r),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),r.addEventListener("dispose",a),f.texture):null}}}return r}function s(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Mp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yp(i,t,e,n){const s={},a=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);for(const _ in d.morphAttributes){const x=d.morphAttributes[_];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];const u=a.get(d);u&&(t.remove(u),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function r(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const _ in d)t.update(d[_],i.ARRAY_BUFFER);const u=f.morphAttributes;for(const _ in u){const x=u[_];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(f){const d=[],u=f.index,_=f.attributes.position;let x=0;if(u!==null){const A=u.array;x=u.version;for(let C=0,w=A.length;C<w;C+=3){const V=A[C+0],L=A[C+1],D=A[C+2];d.push(V,L,L,D,D,V)}}else if(_!==void 0){const A=_.array;x=_.version;for(let C=0,w=A.length/3-1;C<w;C+=3){const V=C+0,L=C+1,D=C+2;d.push(V,L,L,D,D,V)}}else return;const g=new(Nc(d)?Hc:Oc)(d,1);g.version=x;const p=a.get(f);p&&t.remove(p),a.set(f,g)}function h(f){const d=a.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return a.get(f)}return{get:r,update:l,getWireframeAttribute:h}}function Sp(i,t,e){let n;function s(d){n=d}let a,o;function r(d){a=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,a,d*o),e.update(u,n,1)}function c(d,u,_){_!==0&&(i.drawElementsInstanced(n,u,a,d*o,_),e.update(u,n,_))}function h(d,u,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,d,0,_);let g=0;for(let p=0;p<_;p++)g+=u[p];e.update(g,n,1)}function f(d,u,_,x){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,a,d,0,x,0,_);let p=0;for(let A=0;A<_;A++)p+=u[A]*x[A];e.update(p,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function bp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=r*(a/3);break;case i.LINES:e.lines+=r*(a/2);break;case i.LINE_STRIP:e.lines+=r*(a-1);break;case i.LINE_LOOP:e.lines+=r*a;break;case i.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wp(i,t,e){const n=new WeakMap,s=new re;function a(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(r);if(d===void 0||d.count!==f){let M=function(){N.dispose(),n.delete(r),r.removeEventListener("dispose",M)};var u=M;d!==void 0&&d.texture.dispose();const _=r.morphAttributes.position!==void 0,x=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],A=r.morphAttributes.normal||[],C=r.morphAttributes.color||[];let w=0;_===!0&&(w=1),x===!0&&(w=2),g===!0&&(w=3);let V=r.attributes.position.count*w,L=1;V>t.maxTextureSize&&(L=Math.ceil(V/t.maxTextureSize),V=t.maxTextureSize);const D=new Float32Array(V*L*4*f),N=new kc(D,V,L,f);N.type=Dn,N.needsUpdate=!0;const b=w*4;for(let P=0;P<f;P++){const X=p[P],R=A[P],I=C[P],H=V*L*4*P;for(let O=0;O<X.count;O++){const Z=O*b;_===!0&&(s.fromBufferAttribute(X,O),D[H+Z+0]=s.x,D[H+Z+1]=s.y,D[H+Z+2]=s.z,D[H+Z+3]=0),x===!0&&(s.fromBufferAttribute(R,O),D[H+Z+4]=s.x,D[H+Z+5]=s.y,D[H+Z+6]=s.z,D[H+Z+7]=0),g===!0&&(s.fromBufferAttribute(I,O),D[H+Z+8]=s.x,D[H+Z+9]=s.y,D[H+Z+10]=s.z,D[H+Z+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:N,size:new Nt(V,L)},n.set(r,d),r.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const x=r.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Ep(i,t,e,n){let s=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}class qc extends Be{constructor(t,e,n,s,a,o,r,l,c,h=Ji){if(h!==Ji&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ji&&(n=Ai),n===void 0&&h===ss&&(n=is),super(null,s,a,o,r,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Te,this.minFilter=l!==void 0?l:Te,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Zc=new Be,Tl=new qc(1,1),jc=new kc,$c=new ff,Kc=new Wc,Al=[],Rl=[],Cl=new Float32Array(16),Pl=new Float32Array(9),Ll=new Float32Array(4);function ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Al[s];if(a===void 0&&(a=new Float32Array(s),Al[s]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,i[o].toArray(a,r)}return a}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ca(i,t){let e=Rl[t];e===void 0&&(e=new Int32Array(t),Rl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ap(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Cp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function Pp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Ll.set(n),i.uniformMatrix2fv(this.addr,!1,Ll),Pe(e,n)}}function Lp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Pl.set(n),i.uniformMatrix3fv(this.addr,!1,Pl),Pe(e,n)}}function Dp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Cl.set(n),i.uniformMatrix4fv(this.addr,!1,Cl),Pe(e,n)}}function Ip(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Up(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function kp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function Bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function Hp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Tl.compareFunction=Uc,a=Tl):a=Zc,e.setTexture2D(t||a,s)}function Vp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$c,s)}function Gp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kc,s)}function Wp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jc,s)}function Xp(i){switch(i){case 5126:return Tp;case 35664:return Ap;case 35665:return Rp;case 35666:return Cp;case 35674:return Pp;case 35675:return Lp;case 35676:return Dp;case 5124:case 35670:return Ip;case 35667:case 35671:return Up;case 35668:case 35672:return Np;case 35669:case 35673:return zp;case 5125:return kp;case 36294:return Fp;case 36295:return Bp;case 36296:return Op;case 35678:case 36198:case 36298:case 36306:case 35682:return Hp;case 35679:case 36299:case 36307:return Vp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Wp}}function Yp(i,t){i.uniform1fv(this.addr,t)}function qp(i,t){const e=ps(t,this.size,2);i.uniform2fv(this.addr,e)}function Zp(i,t){const e=ps(t,this.size,3);i.uniform3fv(this.addr,e)}function jp(i,t){const e=ps(t,this.size,4);i.uniform4fv(this.addr,e)}function $p(i,t){const e=ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kp(i,t){const e=ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jp(i,t){const e=ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qp(i,t){i.uniform1iv(this.addr,t)}function t0(i,t){i.uniform2iv(this.addr,t)}function e0(i,t){i.uniform3iv(this.addr,t)}function n0(i,t){i.uniform4iv(this.addr,t)}function i0(i,t){i.uniform1uiv(this.addr,t)}function s0(i,t){i.uniform2uiv(this.addr,t)}function a0(i,t){i.uniform3uiv(this.addr,t)}function r0(i,t){i.uniform4uiv(this.addr,t)}function o0(i,t,e){const n=this.cache,s=t.length,a=Ca(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Pe(n,a));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Zc,a[o])}function l0(i,t,e){const n=this.cache,s=t.length,a=Ca(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Pe(n,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$c,a[o])}function c0(i,t,e){const n=this.cache,s=t.length,a=Ca(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Pe(n,a));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Kc,a[o])}function h0(i,t,e){const n=this.cache,s=t.length,a=Ca(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Pe(n,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jc,a[o])}function f0(i){switch(i){case 5126:return Yp;case 35664:return qp;case 35665:return Zp;case 35666:return jp;case 35674:return $p;case 35675:return Kp;case 35676:return Jp;case 5124:case 35670:return Qp;case 35667:case 35671:return t0;case 35668:case 35672:return e0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return a0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return h0}}class d0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xp(e.type)}}class u0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f0(e.type)}}class p0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],n)}}}const fr=/(\w+)(\])?(\[|\.)?/g;function Dl(i,t){i.seq.push(t),i.map[t.id]=t}function m0(i,t,e){const n=i.name,s=n.length;for(fr.lastIndex=0;;){const a=fr.exec(n),o=fr.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){Dl(e,c===void 0?new d0(r,i,t):new u0(r,i,t));break}else{let f=e.map[r];f===void 0&&(f=new p0(r),Dl(e,f)),e=f}}}class Sa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),o=t.getUniformLocation(e,a.name);m0(a,o,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Il(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const g0=37297;let _0=0;function x0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const Ul=new Ft;function v0(i){$t._getMatrix(Ul,$t.workingColorSpace,i);const t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Ra:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+x0(i.getShaderSource(t),o)}else return s}function M0(i,t){const e=v0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function y0(i,t){let e;switch(t){case kh:e="Linear";break;case Fh:e="Reinhard";break;case Bh:e="Cineon";break;case Sc:e="ACESFilmic";break;case Hh:e="AgX";break;case Vh:e="Neutral";break;case Oh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ha=new S;function S0(){$t.getLuminanceCoefficients(ha);const i=ha.x.toFixed(4),t=ha.y.toFixed(4),e=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function w0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:i.getAttribLocation(t,o),locationSize:r}}return e}function Cs(i){return i!==""}function zl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const T0=/^[ \t]*#include +<([\w\d./]+)>/gm;function lo(i){return i.replace(T0,R0)}const A0=new Map;function R0(i,t){let e=Ot[t];if(e===void 0){const n=A0.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lo(e)}const C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fl(i){return i.replace(C0,P0)}function P0(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Bl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function L0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function D0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ns:t="ENVMAP_MODE_REFRACTION";break}return t}function U0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case po:t="ENVMAP_BLENDING_MULTIPLY";break;case Nh:t="ENVMAP_BLENDING_MIX";break;case zh:t="ENVMAP_BLENDING_ADD";break}return t}function N0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function z0(i,t,e,n){const s=i.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=L0(e),c=D0(e),h=I0(e),f=U0(e),d=N0(e),u=b0(e),_=w0(a),x=s.createProgram();let g,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Cs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Cs).join(`
`),p.length>0&&(p+=`
`)):(g=[Bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),p=[Bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Ot.tonemapping_pars_fragment:"",e.toneMapping!==ri?y0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,M0("linearToOutputTexel",e.outputColorSpace),S0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cs).join(`
`)),o=lo(o),o=zl(o,e),o=kl(o,e),r=lo(r),r=zl(r,e),r=kl(r,e),o=Fl(o),r=Fl(r),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const C=A+g+o,w=A+p+r,V=Il(s,s.VERTEX_SHADER,C),L=Il(s,s.FRAGMENT_SHADER,w);s.attachShader(x,V),s.attachShader(x,L),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(P){if(i.debug.checkShaderErrors){const X=s.getProgramInfoLog(x).trim(),R=s.getShaderInfoLog(V).trim(),I=s.getShaderInfoLog(L).trim();let H=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,V,L);else{const Z=Nl(s,V,"vertex"),E=Nl(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+Z+`
`+E)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(R===""||I==="")&&(O=!1);O&&(P.diagnostics={runnable:H,programLog:X,vertexShader:{log:R,prefix:g},fragmentShader:{log:I,prefix:p}})}s.deleteShader(V),s.deleteShader(L),N=new Sa(s,x),b=E0(s,x)}let N;this.getUniforms=function(){return N===void 0&&D(this),N};let b;this.getAttributes=function(){return b===void 0&&D(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,g0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=V,this.fragmentShader=L,this}let k0=0;class F0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new B0(t),e.set(t,n)),n}}class B0{constructor(t){this.id=k0++,this.code=t,this.usedTimes=0}}function O0(i,t,e,n,s,a,o){const r=new So,l=new F0,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,P,X,R){const I=X.fog,H=R.geometry,O=b.isMeshStandardMaterial?X.environment:null,Z=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),E=Z&&Z.mapping===Aa?Z.image.height:null,U=_[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const W=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,K=W!==void 0?W.length:0;let rt=0;H.morphAttributes.position!==void 0&&(rt=1),H.morphAttributes.normal!==void 0&&(rt=2),H.morphAttributes.color!==void 0&&(rt=3);let Lt,j,tt,ct;if(U){const ee=Rn[U];Lt=ee.vertexShader,j=ee.fragmentShader}else Lt=b.vertexShader,j=b.fragmentShader,l.update(b),tt=l.getVertexShaderID(b),ct=l.getFragmentShaderID(b);const ht=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Rt=R.isInstancedMesh===!0,Vt=R.isBatchedMesh===!0,ce=!!b.map,Xt=!!b.matcap,Wt=!!Z,k=!!b.aoMap,Xe=!!b.lightMap,Yt=!!b.bumpMap,qt=!!b.normalMap,Ct=!!b.displacementMap,de=!!b.emissiveMap,At=!!b.metalnessMap,T=!!b.roughnessMap,v=b.anisotropy>0,G=b.clearcoat>0,nt=b.dispersion>0,st=b.iridescence>0,et=b.sheen>0,Et=b.transmission>0,ut=v&&!!b.anisotropyMap,_t=G&&!!b.clearcoatMap,jt=G&&!!b.clearcoatNormalMap,ot=G&&!!b.clearcoatRoughnessMap,vt=st&&!!b.iridescenceMap,Pt=st&&!!b.iridescenceThicknessMap,Dt=et&&!!b.sheenColorMap,Mt=et&&!!b.sheenRoughnessMap,Zt=!!b.specularMap,Bt=!!b.specularColorMap,he=!!b.specularIntensityMap,z=Et&&!!b.transmissionMap,dt=Et&&!!b.thicknessMap,$=!!b.gradientMap,it=!!b.alphaMap,gt=b.alphaTest>0,pt=!!b.alphaHash,zt=!!b.extensions;let xe=ri;b.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(xe=i.toneMapping);const Ne={shaderID:U,shaderType:b.type,shaderName:b.name,vertexShader:Lt,fragmentShader:j,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:ct,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Vt,batchingColor:Vt&&R._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&R.instanceColor!==null,instancingMorph:Rt&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:hs,alphaToCoverage:!!b.alphaToCoverage,map:ce,matcap:Xt,envMap:Wt,envMapMode:Wt&&Z.mapping,envMapCubeUVHeight:E,aoMap:k,lightMap:Xe,bumpMap:Yt,normalMap:qt,displacementMap:d&&Ct,emissiveMap:de,normalMapObjectSpace:qt&&b.normalMapType===Yh,normalMapTangentSpace:qt&&b.normalMapType===Ic,metalnessMap:At,roughnessMap:T,anisotropy:v,anisotropyMap:ut,clearcoat:G,clearcoatMap:_t,clearcoatNormalMap:jt,clearcoatRoughnessMap:ot,dispersion:nt,iridescence:st,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:et,sheenColorMap:Dt,sheenRoughnessMap:Mt,specularMap:Zt,specularColorMap:Bt,specularIntensityMap:he,transmission:Et,transmissionMap:z,thicknessMap:dt,gradientMap:$,opaque:b.transparent===!1&&b.blending===Ki&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:gt,alphaHash:pt,combine:b.combine,mapUv:ce&&x(b.map.channel),aoMapUv:k&&x(b.aoMap.channel),lightMapUv:Xe&&x(b.lightMap.channel),bumpMapUv:Yt&&x(b.bumpMap.channel),normalMapUv:qt&&x(b.normalMap.channel),displacementMapUv:Ct&&x(b.displacementMap.channel),emissiveMapUv:de&&x(b.emissiveMap.channel),metalnessMapUv:At&&x(b.metalnessMap.channel),roughnessMapUv:T&&x(b.roughnessMap.channel),anisotropyMapUv:ut&&x(b.anisotropyMap.channel),clearcoatMapUv:_t&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(b.sheenRoughnessMap.channel),specularMapUv:Zt&&x(b.specularMap.channel),specularColorMapUv:Bt&&x(b.specularColorMap.channel),specularIntensityMapUv:he&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:dt&&x(b.thicknessMap.channel),alphaMapUv:it&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(qt||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!H.attributes.uv&&(ce||it),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:wt,skinning:R.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:ce&&b.map.isVideoTexture===!0&&$t.getTransfer(b.map.colorSpace)===se,decodeVideoTextureEmissive:de&&b.emissiveMap.isVideoTexture===!0&&$t.getTransfer(b.emissiveMap.colorSpace)===se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===me,flipSided:b.side===je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:zt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&b.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(A(M,b),C(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function A(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function C(b,M){r.disableAll(),M.supportsVertexTextures&&r.enable(0),M.instancing&&r.enable(1),M.instancingColor&&r.enable(2),M.instancingMorph&&r.enable(3),M.matcap&&r.enable(4),M.envMap&&r.enable(5),M.normalMapObjectSpace&&r.enable(6),M.normalMapTangentSpace&&r.enable(7),M.clearcoat&&r.enable(8),M.iridescence&&r.enable(9),M.alphaTest&&r.enable(10),M.vertexColors&&r.enable(11),M.vertexAlphas&&r.enable(12),M.vertexUv1s&&r.enable(13),M.vertexUv2s&&r.enable(14),M.vertexUv3s&&r.enable(15),M.vertexTangents&&r.enable(16),M.anisotropy&&r.enable(17),M.alphaHash&&r.enable(18),M.batching&&r.enable(19),M.dispersion&&r.enable(20),M.batchingColor&&r.enable(21),b.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reverseDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),b.push(r.mask)}function w(b){const M=_[b.type];let P;if(M){const X=Rn[M];P=bf.clone(X.uniforms)}else P=b.uniforms;return P}function V(b,M){let P;for(let X=0,R=h.length;X<R;X++){const I=h[X];if(I.cacheKey===M){P=I,++P.usedTimes;break}}return P===void 0&&(P=new z0(i,M,b,a),h.push(P)),P}function L(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function D(b){l.remove(b)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:w,acquireProgram:V,releaseProgram:L,releaseShaderCache:D,programs:h,dispose:N}}function H0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,l){i.get(o)[r]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function V0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ol(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hl(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,u,_,x,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:_,renderOrder:f.renderOrder,z:x,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=_,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function r(f,d,u,_,x,g){const p=o(f,d,u,_,x,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,_,x,g){const p=o(f,d,u,_,x,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||V0),n.length>1&&n.sort(d||Ol),s.length>1&&s.sort(d||Ol)}function h(){for(let f=t,d=i.length;f<d;f++){const u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:r,unshift:l,finish:h,sort:c}}function G0(){let i=new WeakMap;function t(n,s){const a=i.get(n);let o;return a===void 0?(o=new Hl,i.set(n,[o])):s>=a.length?(o=new Hl,a.push(o)):o=a[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function W0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new Ht};break;case"SpotLight":e={position:new S,direction:new S,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new S,halfWidth:new S,halfHeight:new S};break}return i[t.id]=e,e}}}function X0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Y0=0;function q0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Z0(i){const t=new W0,e=X0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new S);const s=new S,a=new ie,o=new ie;function r(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,_=0,x=0,g=0,p=0,A=0,C=0,w=0,V=0,L=0,D=0;c.sort(q0);for(let b=0,M=c.length;b<M;b++){const P=c[b],X=P.color,R=P.intensity,I=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=X.r*R,f+=X.g*R,d+=X.b*R;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],R);D++}else if(P.isDirectionalLight){const O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,E=e.get(P);E.shadowIntensity=Z.intensity,E.shadowBias=Z.bias,E.shadowNormalBias=Z.normalBias,E.shadowRadius=Z.radius,E.shadowMapSize=Z.mapSize,n.directionalShadow[u]=E,n.directionalShadowMap[u]=H,n.directionalShadowMatrix[u]=P.shadow.matrix,A++}n.directional[u]=O,u++}else if(P.isSpotLight){const O=t.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(X).multiplyScalar(R),O.distance=I,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[x]=O;const Z=P.shadow;if(P.map&&(n.spotLightMap[V]=P.map,V++,Z.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[x]=Z.matrix,P.castShadow){const E=e.get(P);E.shadowIntensity=Z.intensity,E.shadowBias=Z.bias,E.shadowNormalBias=Z.normalBias,E.shadowRadius=Z.radius,E.shadowMapSize=Z.mapSize,n.spotShadow[x]=E,n.spotShadowMap[x]=H,w++}x++}else if(P.isRectAreaLight){const O=t.get(P);O.color.copy(X).multiplyScalar(R),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=O,g++}else if(P.isPointLight){const O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){const Z=P.shadow,E=e.get(P);E.shadowIntensity=Z.intensity,E.shadowBias=Z.bias,E.shadowNormalBias=Z.normalBias,E.shadowRadius=Z.radius,E.shadowMapSize=Z.mapSize,E.shadowCameraNear=Z.camera.near,E.shadowCameraFar=Z.camera.far,n.pointShadow[_]=E,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=P.shadow.matrix,C++}n.point[_]=O,_++}else if(P.isHemisphereLight){const O=t.get(P);O.skyColor.copy(P.color).multiplyScalar(R),O.groundColor.copy(P.groundColor).multiplyScalar(R),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const N=n.hash;(N.directionalLength!==u||N.pointLength!==_||N.spotLength!==x||N.rectAreaLength!==g||N.hemiLength!==p||N.numDirectionalShadows!==A||N.numPointShadows!==C||N.numSpotShadows!==w||N.numSpotMaps!==V||N.numLightProbes!==D)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=w+V-L,n.spotLightMap.length=V,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=D,N.directionalLength=u,N.pointLength=_,N.spotLength=x,N.rectAreaLength=g,N.hemiLength=p,N.numDirectionalShadows=A,N.numPointShadows=C,N.numSpotShadows=w,N.numSpotMaps=V,N.numLightProbes=D,n.version=Y0++)}function l(c,h){let f=0,d=0,u=0,_=0,x=0;const g=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){const C=c[p];if(C.isDirectionalLight){const w=n.directional[f];w.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(C.isSpotLight){const w=n.spot[u];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(C.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(g),o.identity(),a.copy(C.matrixWorld),a.premultiply(g),o.extractRotation(a),w.halfWidth.set(C.width*.5,0,0),w.halfHeight.set(0,C.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(C.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(g),d++}else if(C.isHemisphereLight){const w=n.hemi[x];w.direction.setFromMatrixPosition(C.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:r,setupView:l,state:n}}function Vl(i){const t=new Z0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function j0(i){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new Vl(i),t.set(s,[r])):a>=o.length?(r=new Vl(i),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}class $0 extends us{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class K0 extends us{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const J0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`;function tm(i,t,e){let n=new bo;const s=new Nt,a=new Nt,o=new re,r=new $0({depthPacking:Xh}),l=new K0,c={},h=e.maxTextureSize,f={[li]:je,[je]:li,[me]:me},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:J0,fragmentShader:Q0}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const _=new dn;_.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Gt(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let p=this.type;this.render=function(L,D,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ai),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const R=p!==Vn&&this.type===Vn,I=p===Vn&&this.type!==Vn;for(let H=0,O=L.length;H<O;H++){const Z=L[H],E=Z.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);const U=E.getFrameExtents();if(s.multiply(U),a.copy(E.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/U.x),s.x=a.x*U.x,E.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/U.y),s.y=a.y*U.y,E.mapSize.y=a.y)),E.map===null||R===!0||I===!0){const K=this.type!==Vn?{minFilter:Te,magFilter:Te}:{};E.map!==null&&E.map.dispose(),E.map=new ci(s.x,s.y,K),E.map.texture.name=Z.name+".shadowMap",E.camera.updateProjectionMatrix()}i.setRenderTarget(E.map),i.clear();const W=E.getViewportCount();for(let K=0;K<W;K++){const rt=E.getViewport(K);o.set(a.x*rt.x,a.y*rt.y,a.x*rt.z,a.y*rt.w),X.viewport(o),E.updateMatrices(Z,K),n=E.getFrustum(),w(D,N,E.camera,Z,this.type)}E.isPointLightShadow!==!0&&this.type===Vn&&A(E,N),E.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,P)};function A(L,D){const N=t.update(x);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,u.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ci(s.x,s.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(D,null,N,d,x,null),u.uniforms.shadow_pass.value=L.mapPass.texture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(D,null,N,u,x,null)}function C(L,D,N,b){let M=null;const P=N.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(P!==void 0)M=P;else if(M=N.isPointLight===!0?l:r,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const X=M.uuid,R=D.uuid;let I=c[X];I===void 0&&(I={},c[X]=I);let H=I[R];H===void 0&&(H=M.clone(),I[R]=H,D.addEventListener("dispose",V)),M=H}if(M.visible=D.visible,M.wireframe=D.wireframe,b===Vn?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:f[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const X=i.properties.get(M);X.light=N}return M}function w(L,D,N,b,M){if(L.visible===!1)return;if(L.layers.test(D.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===Vn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,L.matrixWorld);const R=t.update(L),I=L.material;if(Array.isArray(I)){const H=R.groups;for(let O=0,Z=H.length;O<Z;O++){const E=H[O],U=I[E.materialIndex];if(U&&U.visible){const W=C(L,U,b,M);L.onBeforeShadow(i,L,D,N,R,W,E),i.renderBufferDirect(N,null,R,W,L,E),L.onAfterShadow(i,L,D,N,R,W,E)}}}else if(I.visible){const H=C(L,I,b,M);L.onBeforeShadow(i,L,D,N,R,H,null),i.renderBufferDirect(N,null,R,H,L,null),L.onAfterShadow(i,L,D,N,R,H,null)}}const X=L.children;for(let R=0,I=X.length;R<I;R++)w(X[R],D,N,b,M)}function V(L){L.target.removeEventListener("dispose",V);for(const N in c){const b=c[N],M=L.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const em={[br]:wr,[Er]:Rr,[Tr]:Cr,[ts]:Ar,[wr]:br,[Rr]:Er,[Cr]:Tr,[Ar]:ts};function nm(i,t){function e(){let z=!1;const dt=new re;let $=null;const it=new re(0,0,0,0);return{setMask:function(gt){$!==gt&&!z&&(i.colorMask(gt,gt,gt,gt),$=gt)},setLocked:function(gt){z=gt},setClear:function(gt,pt,zt,xe,Ne){Ne===!0&&(gt*=xe,pt*=xe,zt*=xe),dt.set(gt,pt,zt,xe),it.equals(dt)===!1&&(i.clearColor(gt,pt,zt,xe),it.copy(dt))},reset:function(){z=!1,$=null,it.set(-1,0,0,0)}}}function n(){let z=!1,dt=!1,$=null,it=null,gt=null;return{setReversed:function(pt){if(dt!==pt){const zt=t.get("EXT_clip_control");dt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const xe=gt;gt=null,this.setClear(xe)}dt=pt},getReversed:function(){return dt},setTest:function(pt){pt?ht(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(pt){$!==pt&&!z&&(i.depthMask(pt),$=pt)},setFunc:function(pt){if(dt&&(pt=em[pt]),it!==pt){switch(pt){case br:i.depthFunc(i.NEVER);break;case wr:i.depthFunc(i.ALWAYS);break;case Er:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case Tr:i.depthFunc(i.EQUAL);break;case Ar:i.depthFunc(i.GEQUAL);break;case Rr:i.depthFunc(i.GREATER);break;case Cr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=pt}},setLocked:function(pt){z=pt},setClear:function(pt){gt!==pt&&(dt&&(pt=1-pt),i.clearDepth(pt),gt=pt)},reset:function(){z=!1,$=null,it=null,gt=null,dt=!1}}}function s(){let z=!1,dt=null,$=null,it=null,gt=null,pt=null,zt=null,xe=null,Ne=null;return{setTest:function(ee){z||(ee?ht(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(ee){dt!==ee&&!z&&(i.stencilMask(ee),dt=ee)},setFunc:function(ee,pn,Un){($!==ee||it!==pn||gt!==Un)&&(i.stencilFunc(ee,pn,Un),$=ee,it=pn,gt=Un)},setOp:function(ee,pn,Un){(pt!==ee||zt!==pn||xe!==Un)&&(i.stencilOp(ee,pn,Un),pt=ee,zt=pn,xe=Un)},setLocked:function(ee){z=ee},setClear:function(ee){Ne!==ee&&(i.clearStencil(ee),Ne=ee)},reset:function(){z=!1,dt=null,$=null,it=null,gt=null,pt=null,zt=null,xe=null,Ne=null}}}const a=new e,o=new n,r=new s,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,u=[],_=null,x=!1,g=null,p=null,A=null,C=null,w=null,V=null,L=null,D=new Ht(0,0,0),N=0,b=!1,M=null,P=null,X=null,R=null,I=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Z=0;const E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(E)[1]),O=Z>=1):E.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),O=Z>=2);let U=null,W={};const K=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),Lt=new re().fromArray(K),j=new re().fromArray(rt);function tt(z,dt,$,it){const gt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(z,pt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<$;zt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(dt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return pt}const ct={};ct[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),ht(i.DEPTH_TEST),o.setFunc(ts),Yt(!1),qt(Zo),ht(i.CULL_FACE),k(ai);function ht(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function wt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Rt(z,dt){return f[z]!==dt?(i.bindFramebuffer(z,dt),f[z]=dt,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=dt),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Vt(z,dt){let $=u,it=!1;if(z){$=d.get(dt),$===void 0&&($=[],d.set(dt,$));const gt=z.textures;if($.length!==gt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,zt=gt.length;pt<zt;pt++)$[pt]=i.COLOR_ATTACHMENT0+pt;$.length=gt.length,it=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,it=!0);it&&i.drawBuffers($)}function ce(z){return _!==z?(i.useProgram(z),_=z,!0):!1}const Xt={[Si]:i.FUNC_ADD,[xh]:i.FUNC_SUBTRACT,[vh]:i.FUNC_REVERSE_SUBTRACT};Xt[Mh]=i.MIN,Xt[yh]=i.MAX;const Wt={[Sh]:i.ZERO,[bh]:i.ONE,[wh]:i.SRC_COLOR,[yr]:i.SRC_ALPHA,[Ph]:i.SRC_ALPHA_SATURATE,[Rh]:i.DST_COLOR,[Th]:i.DST_ALPHA,[Eh]:i.ONE_MINUS_SRC_COLOR,[Sr]:i.ONE_MINUS_SRC_ALPHA,[Ch]:i.ONE_MINUS_DST_COLOR,[Ah]:i.ONE_MINUS_DST_ALPHA,[Lh]:i.CONSTANT_COLOR,[Dh]:i.ONE_MINUS_CONSTANT_COLOR,[Ih]:i.CONSTANT_ALPHA,[Uh]:i.ONE_MINUS_CONSTANT_ALPHA};function k(z,dt,$,it,gt,pt,zt,xe,Ne,ee){if(z===ai){x===!0&&(wt(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),z!==_h){if(z!==g||ee!==b){if((p!==Si||w!==Si)&&(i.blendEquation(i.FUNC_ADD),p=Si,w=Si),ee)switch(z){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFunc(i.ONE,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $o:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $o:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}A=null,C=null,V=null,L=null,D.set(0,0,0),N=0,g=z,b=ee}return}gt=gt||dt,pt=pt||$,zt=zt||it,(dt!==p||gt!==w)&&(i.blendEquationSeparate(Xt[dt],Xt[gt]),p=dt,w=gt),($!==A||it!==C||pt!==V||zt!==L)&&(i.blendFuncSeparate(Wt[$],Wt[it],Wt[pt],Wt[zt]),A=$,C=it,V=pt,L=zt),(xe.equals(D)===!1||Ne!==N)&&(i.blendColor(xe.r,xe.g,xe.b,Ne),D.copy(xe),N=Ne),g=z,b=!1}function Xe(z,dt){z.side===me?wt(i.CULL_FACE):ht(i.CULL_FACE);let $=z.side===je;dt&&($=!$),Yt($),z.blending===Ki&&z.transparent===!1?k(ai):k(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),a.setMask(z.colorWrite);const it=z.stencilWrite;r.setTest(it),it&&(r.setMask(z.stencilWriteMask),r.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),r.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),de(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function qt(z){z!==mh?(ht(i.CULL_FACE),z!==P&&(z===Zo?i.cullFace(i.BACK):z===gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),P=z}function Ct(z){z!==X&&(O&&i.lineWidth(z),X=z)}function de(z,dt,$){z?(ht(i.POLYGON_OFFSET_FILL),(R!==dt||I!==$)&&(i.polygonOffset(dt,$),R=dt,I=$)):wt(i.POLYGON_OFFSET_FILL)}function At(z){z?ht(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function T(z){z===void 0&&(z=i.TEXTURE0+H-1),U!==z&&(i.activeTexture(z),U=z)}function v(z,dt,$){$===void 0&&(U===null?$=i.TEXTURE0+H-1:$=U);let it=W[$];it===void 0&&(it={type:void 0,texture:void 0},W[$]=it),(it.type!==z||it.texture!==dt)&&(U!==$&&(i.activeTexture($),U=$),i.bindTexture(z,dt||ct[z]),it.type=z,it.texture=dt)}function G(){const z=W[U];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(z){Lt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Lt.copy(z))}function Mt(z){j.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function Zt(z,dt){let $=c.get(dt);$===void 0&&($=new WeakMap,c.set(dt,$));let it=$.get(z);it===void 0&&(it=i.getUniformBlockIndex(dt,z.name),$.set(z,it))}function Bt(z,dt){const it=c.get(dt).get(z);l.get(dt)!==it&&(i.uniformBlockBinding(dt,it,z.__bindingPointIndex),l.set(dt,it))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},U=null,W={},f={},d=new WeakMap,u=[],_=null,x=!1,g=null,p=null,A=null,C=null,w=null,V=null,L=null,D=new Ht(0,0,0),N=0,b=!1,M=null,P=null,X=null,R=null,I=null,Lt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:ht,disable:wt,bindFramebuffer:Rt,drawBuffers:Vt,useProgram:ce,setBlending:k,setMaterial:Xe,setFlipSided:Yt,setCullFace:qt,setLineWidth:Ct,setPolygonOffset:de,setScissorTest:At,activeTexture:T,bindTexture:v,unbindTexture:G,compressedTexImage2D:nt,compressedTexImage3D:st,texImage2D:vt,texImage3D:Pt,updateUBOMapping:Zt,uniformBlockBinding:Bt,texStorage2D:jt,texStorage3D:ot,texSubImage2D:et,texSubImage3D:Et,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:Dt,viewport:Mt,reset:he}}function Gl(i,t,e,n){const s=im(n);switch(e){case Ac:return i*t;case Cc:return i*t;case Pc:return i*t*2;case xo:return i*t/s.components*s.byteLength;case vo:return i*t/s.components*s.byteLength;case Lc:return i*t*2/s.components*s.byteLength;case Mo:return i*t*2/s.components*s.byteLength;case Rc:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case yo:return i*t*4/s.components*s.byteLength;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nr:case kr:return Math.max(i,16)*Math.max(t,8)/4;case Ur:case zr:return Math.max(i,8)*Math.max(t,8)/2;case Fr:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $r:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ya:case eo:case no:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dc:case io:return Math.ceil(i/4)*Math.ceil(t/4)*8;case so:case ao:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function im(i){switch(i){case qn:case wc:return{byteLength:1,components:1};case Ns:case Ec:case Fs:return{byteLength:2,components:1};case go:case _o:return{byteLength:2,components:4};case Ai:case mo:case Dn:return{byteLength:4,components:1};case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function sm(i,t,e,n,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,v){return u?new OffscreenCanvas(T,v):wa("canvas")}function x(T,v,G){let nt=1;const st=At(T);if((st.width>G||st.height>G)&&(nt=G/Math.max(st.width,st.height)),nt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const et=Math.floor(nt*st.width),Et=Math.floor(nt*st.height);f===void 0&&(f=_(et,Et));const ut=v?_(et,Et):f;return ut.width=et,ut.height=Et,ut.getContext("2d").drawImage(T,0,0,et,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+et+"x"+Et+")."),ut}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(T,v,G,nt,st=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let et=v;if(v===i.RED&&(G===i.FLOAT&&(et=i.R32F),G===i.HALF_FLOAT&&(et=i.R16F),G===i.UNSIGNED_BYTE&&(et=i.R8)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.R8UI),G===i.UNSIGNED_SHORT&&(et=i.R16UI),G===i.UNSIGNED_INT&&(et=i.R32UI),G===i.BYTE&&(et=i.R8I),G===i.SHORT&&(et=i.R16I),G===i.INT&&(et=i.R32I)),v===i.RG&&(G===i.FLOAT&&(et=i.RG32F),G===i.HALF_FLOAT&&(et=i.RG16F),G===i.UNSIGNED_BYTE&&(et=i.RG8)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RG8UI),G===i.UNSIGNED_SHORT&&(et=i.RG16UI),G===i.UNSIGNED_INT&&(et=i.RG32UI),G===i.BYTE&&(et=i.RG8I),G===i.SHORT&&(et=i.RG16I),G===i.INT&&(et=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RGB8UI),G===i.UNSIGNED_SHORT&&(et=i.RGB16UI),G===i.UNSIGNED_INT&&(et=i.RGB32UI),G===i.BYTE&&(et=i.RGB8I),G===i.SHORT&&(et=i.RGB16I),G===i.INT&&(et=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),G===i.UNSIGNED_INT&&(et=i.RGBA32UI),G===i.BYTE&&(et=i.RGBA8I),G===i.SHORT&&(et=i.RGBA16I),G===i.INT&&(et=i.RGBA32I)),v===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),v===i.RGBA){const Et=st?Ra:$t.getTransfer(nt);G===i.FLOAT&&(et=i.RGBA32F),G===i.HALF_FLOAT&&(et=i.RGBA16F),G===i.UNSIGNED_BYTE&&(et=Et===se?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function w(T,v){let G;return T?v===null||v===Ai||v===is?G=i.DEPTH24_STENCIL8:v===Dn?G=i.DEPTH32F_STENCIL8:v===Ns&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ai||v===is?G=i.DEPTH_COMPONENT24:v===Dn?G=i.DEPTH_COMPONENT32F:v===Ns&&(G=i.DEPTH_COMPONENT16),G}function V(T,v){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Te&&T.minFilter!==Ln?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function L(T){const v=T.target;v.removeEventListener("dispose",L),N(v),v.isVideoTexture&&h.delete(v)}function D(T){const v=T.target;v.removeEventListener("dispose",D),M(v)}function N(T){const v=n.get(T);if(v.__webglInit===void 0)return;const G=T.source,nt=d.get(G);if(nt){const st=nt[v.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(T),Object.keys(nt).length===0&&d.delete(G)}n.remove(T)}function b(T){const v=n.get(T);i.deleteTexture(v.__webglTexture);const G=T.source,nt=d.get(G);delete nt[v.__cacheKey],o.memory.textures--}function M(T){const v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(v.__webglFramebuffer[nt]))for(let st=0;st<v.__webglFramebuffer[nt].length;st++)i.deleteFramebuffer(v.__webglFramebuffer[nt][st]);else i.deleteFramebuffer(v.__webglFramebuffer[nt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[nt])}else{if(Array.isArray(v.__webglFramebuffer))for(let nt=0;nt<v.__webglFramebuffer.length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[nt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let nt=0;nt<v.__webglColorRenderbuffer.length;nt++)v.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[nt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const G=T.textures;for(let nt=0,st=G.length;nt<st;nt++){const et=n.get(G[nt]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(G[nt])}n.remove(T)}let P=0;function X(){P=0}function R(){const T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function I(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function H(T,v){const G=n.get(T);if(T.isVideoTexture&&Ct(T),T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){const nt=T.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,T,v);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function O(T,v){const G=n.get(T);if(T.version>0&&G.__version!==T.version){j(G,T,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function Z(T,v){const G=n.get(T);if(T.version>0&&G.__version!==T.version){j(G,T,v);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function E(T,v){const G=n.get(T);if(T.version>0&&G.__version!==T.version){tt(G,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}const U={[Dr]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Ir]:i.MIRRORED_REPEAT},W={[Te]:i.NEAREST,[Gh]:i.NEAREST_MIPMAP_NEAREST,[Ws]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},K={[qh]:i.NEVER,[Qh]:i.ALWAYS,[Zh]:i.LESS,[Uc]:i.LEQUAL,[jh]:i.EQUAL,[Jh]:i.GEQUAL,[$h]:i.GREATER,[Kh]:i.NOTEQUAL};function rt(T,v){if(v.type===Dn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Ln||v.magFilter===ka||v.magFilter===Ws||v.magFilter===Ei||v.minFilter===Ln||v.minFilter===ka||v.minFilter===Ws||v.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,U[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,U[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,U[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,W[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,W[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,K[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Te||v.minFilter!==Ws&&v.minFilter!==Ei||v.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Lt(T,v){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",L));const nt=v.source;let st=d.get(nt);st===void 0&&(st={},d.set(nt,st));const et=I(v);if(et!==T.__cacheKey){st[et]===void 0&&(st[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),st[et].usedTimes++;const Et=st[T.__cacheKey];Et!==void 0&&(st[T.__cacheKey].usedTimes--,Et.usedTimes===0&&b(v)),T.__cacheKey=et,T.__webglTexture=st[et].texture}return G}function j(T,v,G){let nt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(nt=i.TEXTURE_3D);const st=Lt(T,v),et=v.source;e.bindTexture(nt,T.__webglTexture,i.TEXTURE0+G);const Et=n.get(et);if(et.version!==Et.__version||st===!0){e.activeTexture(i.TEXTURE0+G);const ut=$t.getPrimaries($t.workingColorSpace),_t=v.colorSpace===si?null:$t.getPrimaries(v.colorSpace),jt=v.colorSpace===si||ut===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let ot=x(v.image,!1,s.maxTextureSize);ot=de(v,ot);const vt=a.convert(v.format,v.colorSpace),Pt=a.convert(v.type);let Dt=C(v.internalFormat,vt,Pt,v.colorSpace,v.isVideoTexture);rt(nt,v);let Mt;const Zt=v.mipmaps,Bt=v.isVideoTexture!==!0,he=Et.__version===void 0||st===!0,z=et.dataReady,dt=V(v,ot);if(v.isDepthTexture)Dt=w(v.format===ss,v.type),he&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Dt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Dt,ot.width,ot.height,0,vt,Pt,null));else if(v.isDataTexture)if(Zt.length>0){Bt&&he&&e.texStorage2D(i.TEXTURE_2D,dt,Dt,Zt[0].width,Zt[0].height);for(let $=0,it=Zt.length;$<it;$++)Mt=Zt[$],Bt?z&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Mt.width,Mt.height,vt,Pt,Mt.data):e.texImage2D(i.TEXTURE_2D,$,Dt,Mt.width,Mt.height,0,vt,Pt,Mt.data);v.generateMipmaps=!1}else Bt?(he&&e.texStorage2D(i.TEXTURE_2D,dt,Dt,ot.width,ot.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,vt,Pt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,ot.width,ot.height,0,vt,Pt,ot.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Bt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Dt,Zt[0].width,Zt[0].height,ot.depth);for(let $=0,it=Zt.length;$<it;$++)if(Mt=Zt[$],v.format!==bn)if(vt!==null)if(Bt){if(z)if(v.layerUpdates.size>0){const gt=Gl(Mt.width,Mt.height,v.format,v.type);for(const pt of v.layerUpdates){const zt=Mt.data.subarray(pt*gt/Mt.data.BYTES_PER_ELEMENT,(pt+1)*gt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,pt,Mt.width,Mt.height,1,vt,zt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Mt.width,Mt.height,ot.depth,vt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Dt,Mt.width,Mt.height,ot.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Mt.width,Mt.height,ot.depth,vt,Pt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Dt,Mt.width,Mt.height,ot.depth,0,vt,Pt,Mt.data)}else{Bt&&he&&e.texStorage2D(i.TEXTURE_2D,dt,Dt,Zt[0].width,Zt[0].height);for(let $=0,it=Zt.length;$<it;$++)Mt=Zt[$],v.format!==bn?vt!==null?Bt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Mt.width,Mt.height,vt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Dt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?z&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Mt.width,Mt.height,vt,Pt,Mt.data):e.texImage2D(i.TEXTURE_2D,$,Dt,Mt.width,Mt.height,0,vt,Pt,Mt.data)}else if(v.isDataArrayTexture)if(Bt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Dt,ot.width,ot.height,ot.depth),z)if(v.layerUpdates.size>0){const $=Gl(ot.width,ot.height,v.format,v.type);for(const it of v.layerUpdates){const gt=ot.data.subarray(it*$/ot.data.BYTES_PER_ELEMENT,(it+1)*$/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ot.width,ot.height,1,vt,Pt,gt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,vt,Pt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,ot.width,ot.height,ot.depth,0,vt,Pt,ot.data);else if(v.isData3DTexture)Bt?(he&&e.texStorage3D(i.TEXTURE_3D,dt,Dt,ot.width,ot.height,ot.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,vt,Pt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,ot.width,ot.height,ot.depth,0,vt,Pt,ot.data);else if(v.isFramebufferTexture){if(he)if(Bt)e.texStorage2D(i.TEXTURE_2D,dt,Dt,ot.width,ot.height);else{let $=ot.width,it=ot.height;for(let gt=0;gt<dt;gt++)e.texImage2D(i.TEXTURE_2D,gt,Dt,$,it,0,vt,Pt,null),$>>=1,it>>=1}}else if(Zt.length>0){if(Bt&&he){const $=At(Zt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Dt,$.width,$.height)}for(let $=0,it=Zt.length;$<it;$++)Mt=Zt[$],Bt?z&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,vt,Pt,Mt):e.texImage2D(i.TEXTURE_2D,$,Dt,vt,Pt,Mt);v.generateMipmaps=!1}else if(Bt){if(he){const $=At(ot);e.texStorage2D(i.TEXTURE_2D,dt,Dt,$.width,$.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Pt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Dt,vt,Pt,ot);g(v)&&p(nt),Et.__version=et.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function tt(T,v,G){if(v.image.length!==6)return;const nt=Lt(T,v),st=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+G);const et=n.get(st);if(st.version!==et.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);const Et=$t.getPrimaries($t.workingColorSpace),ut=v.colorSpace===si?null:$t.getPrimaries(v.colorSpace),_t=v.colorSpace===si||Et===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const jt=v.isCompressedTexture||v.image[0].isCompressedTexture,ot=v.image[0]&&v.image[0].isDataTexture,vt=[];for(let it=0;it<6;it++)!jt&&!ot?vt[it]=x(v.image[it],!0,s.maxCubemapSize):vt[it]=ot?v.image[it].image:v.image[it],vt[it]=de(v,vt[it]);const Pt=vt[0],Dt=a.convert(v.format,v.colorSpace),Mt=a.convert(v.type),Zt=C(v.internalFormat,Dt,Mt,v.colorSpace),Bt=v.isVideoTexture!==!0,he=et.__version===void 0||nt===!0,z=st.dataReady;let dt=V(v,Pt);rt(i.TEXTURE_CUBE_MAP,v);let $;if(jt){Bt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Zt,Pt.width,Pt.height);for(let it=0;it<6;it++){$=vt[it].mipmaps;for(let gt=0;gt<$.length;gt++){const pt=$[gt];v.format!==bn?Dt!==null?Bt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt,0,0,pt.width,pt.height,Dt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt,Zt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt,0,0,pt.width,pt.height,Dt,Mt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt,Zt,pt.width,pt.height,0,Dt,Mt,pt.data)}}}else{if($=v.mipmaps,Bt&&he){$.length>0&&dt++;const it=At(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Zt,it.width,it.height)}for(let it=0;it<6;it++)if(ot){Bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,vt[it].width,vt[it].height,Dt,Mt,vt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Zt,vt[it].width,vt[it].height,0,Dt,Mt,vt[it].data);for(let gt=0;gt<$.length;gt++){const zt=$[gt].image[it].image;Bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt+1,0,0,zt.width,zt.height,Dt,Mt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt+1,Zt,zt.width,zt.height,0,Dt,Mt,zt.data)}}else{Bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Dt,Mt,vt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Zt,Dt,Mt,vt[it]);for(let gt=0;gt<$.length;gt++){const pt=$[gt];Bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt+1,0,0,Dt,Mt,pt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt+1,Zt,Dt,Mt,pt.image[it])}}}g(v)&&p(i.TEXTURE_CUBE_MAP),et.__version=st.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ct(T,v,G,nt,st,et){const Et=a.convert(G.format,G.colorSpace),ut=a.convert(G.type),_t=C(G.internalFormat,Et,ut,G.colorSpace),jt=n.get(v),ot=n.get(G);if(ot.__renderTarget=v,!jt.__hasExternalTextures){const vt=Math.max(1,v.width>>et),Pt=Math.max(1,v.height>>et);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,et,_t,vt,Pt,v.depth,0,Et,ut,null):e.texImage2D(st,et,_t,vt,Pt,0,Et,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),qt(v)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,st,ot.__webglTexture,0,Yt(v)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,st,ot.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(T,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){const nt=v.depthTexture,st=nt&&nt.isDepthTexture?nt.type:null,et=w(v.stencilBuffer,st),Et=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Yt(v);qt(v)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,et,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,et,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,et,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,T)}else{const nt=v.textures;for(let st=0;st<nt.length;st++){const et=nt[st],Et=a.convert(et.format,et.colorSpace),ut=a.convert(et.type),_t=C(et.internalFormat,Et,ut,et.colorSpace),jt=Yt(v);G&&qt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,_t,v.width,v.height):qt(v)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,_t,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,_t,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(v.depthTexture);nt.__renderTarget=v,(!nt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);const st=nt.__webglTexture,et=Yt(v);if(v.depthTexture.format===Ji)qt(v)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(v.depthTexture.format===ss)qt(v)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Rt(T){const v=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const nt=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),nt){const st=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",st)};nt.addEventListener("dispose",st),v.__depthDisposeCallback=st}v.__boundDepthTexture=nt}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");wt(v.__webglFramebuffer,T)}else if(G){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=i.createRenderbuffer(),ht(v.__webglDepthbuffer[nt],T,!1);else{const st=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=v.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ht(v.__webglDepthbuffer,T,!1);else{const nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(T,v,G){const nt=n.get(T);v!==void 0&&ct(nt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Rt(T)}function ce(T){const v=T.texture,G=n.get(T),nt=n.get(v);T.addEventListener("dispose",D);const st=T.textures,et=T.isWebGLCubeRenderTarget===!0,Et=st.length>1;if(Et||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=v.version,o.memory.textures++),et){G.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[ut]=[];for(let _t=0;_t<v.mipmaps.length;_t++)G.__webglFramebuffer[ut][_t]=i.createFramebuffer()}else G.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let ut=0;ut<v.mipmaps.length;ut++)G.__webglFramebuffer[ut]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ut=0,_t=st.length;ut<_t;ut++){const jt=n.get(st[ut]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&qt(T)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ut=0;ut<st.length;ut++){const _t=st[ut];G.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ut]);const jt=a.convert(_t.format,_t.colorSpace),ot=a.convert(_t.type),vt=C(_t.internalFormat,jt,ot,_t.colorSpace,T.isXRRenderTarget===!0),Pt=Yt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,vt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,G.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(G.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),rt(i.TEXTURE_CUBE_MAP,v);for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0)for(let _t=0;_t<v.mipmaps.length;_t++)ct(G.__webglFramebuffer[ut][_t],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else ct(G.__webglFramebuffer[ut],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ut=0,_t=st.length;ut<_t;ut++){const jt=st[ut],ot=n.get(jt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),rt(i.TEXTURE_2D,jt),ct(G.__webglFramebuffer,T,jt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),g(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ut=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,nt.__webglTexture),rt(ut,v),v.mipmaps&&v.mipmaps.length>0)for(let _t=0;_t<v.mipmaps.length;_t++)ct(G.__webglFramebuffer[_t],T,v,i.COLOR_ATTACHMENT0,ut,_t);else ct(G.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,ut,0);g(v)&&p(ut),e.unbindTexture()}T.depthBuffer&&Rt(T)}function Xt(T){const v=T.textures;for(let G=0,nt=v.length;G<nt;G++){const st=v[G];if(g(st)){const et=A(T),Et=n.get(st).__webglTexture;e.bindTexture(et,Et),p(et),e.unbindTexture()}}}const Wt=[],k=[];function Xe(T){if(T.samples>0){if(qt(T)===!1){const v=T.textures,G=T.width,nt=T.height;let st=i.COLOR_BUFFER_BIT;const et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(T),ut=v.length>1;if(ut)for(let _t=0;_t<v.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let _t=0;_t<v.length;_t++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[_t]);const jt=n.get(v[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,G,nt,0,0,G,nt,st,i.NEAREST),l===!0&&(Wt.length=0,k.length=0,Wt.push(i.COLOR_ATTACHMENT0+_t),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Wt.push(et),k.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<v.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Et.__webglColorRenderbuffer[_t]);const jt=n.get(v[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Yt(T){return Math.min(s.maxSamples,T.samples)}function qt(T){const v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ct(T){const v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function de(T,v){const G=T.colorSpace,nt=T.format,st=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==hs&&G!==si&&($t.getTransfer(G)===se?(nt!==bn||st!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function At(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=X,this.setTexture2D=H,this.setTexture2DArray=O,this.setTexture3D=Z,this.setTextureCube=E,this.rebindTextures=Vt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=qt}function am(i,t){function e(n,s=si){let a;const o=$t.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wc)return i.BYTE;if(n===Ec)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===mo)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Fs)return i.HALF_FLOAT;if(n===Ac)return i.ALPHA;if(n===Rc)return i.RGB;if(n===bn)return i.RGBA;if(n===Cc)return i.LUMINANCE;if(n===Pc)return i.LUMINANCE_ALPHA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===xo)return i.RED;if(n===vo)return i.RED_INTEGER;if(n===Lc)return i.RG;if(n===Mo)return i.RG_INTEGER;if(n===yo)return i.RGBA_INTEGER;if(n===_a||n===xa||n===va||n===Ma)if(o===se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===_a)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===_a)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ur||n===Nr||n===zr||n===kr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ur)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fr||n===Br||n===Or)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Fr||n===Br)return o===se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Or)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hr||n===Vr||n===Gr||n===Wr||n===Xr||n===Yr||n===qr||n===Zr||n===jr||n===$r||n===Kr||n===Jr||n===Qr||n===to)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Hr)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vr)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gr)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wr)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xr)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yr)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qr)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zr)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jr)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$r)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kr)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jr)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qr)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===to)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ya||n===eo||n===no)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===ya)return o===se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===io||n===so||n===ao)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===ya)return a.COMPRESSED_RED_RGTC1_EXT;if(n===io)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ao)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class rm extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class It extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const om={type:"move"};class dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,_=.005;c.inputState.pinching&&d>u+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(om)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const lm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cm=`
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

}`;class hm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Be,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new hi({vertexShader:lm,fragmentShader:cm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fm extends fs{constructor(t,e){super();const n=this;let s=null,a=1,o=null,r="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,_=null;const x=new hm,g=e.getContextAttributes();let p=null,A=null;const C=[],w=[],V=new Nt;let L=null;const D=new Ge;D.viewport=new re;const N=new Ge;N.viewport=new re;const b=[D,N],M=new rm;let P=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let tt=C[j];return tt===void 0&&(tt=new dr,C[j]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(j){let tt=C[j];return tt===void 0&&(tt=new dr,C[j]=tt),tt.getGripSpace()},this.getHand=function(j){let tt=C[j];return tt===void 0&&(tt=new dr,C[j]=tt),tt.getHandSpace()};function R(j){const tt=w.indexOf(j.inputSource);if(tt===-1)return;const ct=C[tt];ct!==void 0&&(ct.update(j.inputSource,j.frame,c||o),ct.dispatchEvent({type:j.type,data:j.inputSource}))}function I(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",H);for(let j=0;j<C.length;j++){const tt=w[j];tt!==null&&(w[j]=null,C[j].disconnect(tt))}P=null,X=null,x.reset(),t.setRenderTarget(p),u=null,d=null,f=null,s=null,A=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(V.width,V.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",I),s.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(V),s.renderState.layers===void 0){const tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new ci(u.framebufferWidth,u.framebufferHeight,{format:bn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let tt=null,ct=null,ht=null;g.depth&&(ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?ss:Ji,ct=g.stencil?is:Ai);const wt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:a};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new ci(d.textureWidth,d.textureHeight,{format:bn,type:qn,depthTexture:new qc(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(j){for(let tt=0;tt<j.removed.length;tt++){const ct=j.removed[tt],ht=w.indexOf(ct);ht>=0&&(w[ht]=null,C[ht].disconnect(ct))}for(let tt=0;tt<j.added.length;tt++){const ct=j.added[tt];let ht=w.indexOf(ct);if(ht===-1){for(let Rt=0;Rt<C.length;Rt++)if(Rt>=w.length){w.push(ct),ht=Rt;break}else if(w[Rt]===null){w[Rt]=ct,ht=Rt;break}if(ht===-1)break}const wt=C[ht];wt&&wt.connect(ct)}}const O=new S,Z=new S;function E(j,tt,ct){O.setFromMatrixPosition(tt.matrixWorld),Z.setFromMatrixPosition(ct.matrixWorld);const ht=O.distanceTo(Z),wt=tt.projectionMatrix.elements,Rt=ct.projectionMatrix.elements,Vt=wt[14]/(wt[10]-1),ce=wt[14]/(wt[10]+1),Xt=(wt[9]+1)/wt[5],Wt=(wt[9]-1)/wt[5],k=(wt[8]-1)/wt[0],Xe=(Rt[8]+1)/Rt[0],Yt=Vt*k,qt=Vt*Xe,Ct=ht/(-k+Xe),de=Ct*-k;if(tt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(de),j.translateZ(Ct),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),wt[10]===-1)j.projectionMatrix.copy(tt.projectionMatrix),j.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const At=Vt+Ct,T=ce+Ct,v=Yt-de,G=qt+(ht-de),nt=Xt*ce/T*At,st=Wt*ce/T*At;j.projectionMatrix.makePerspective(v,G,nt,st,At,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function U(j,tt){tt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(tt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let tt=j.near,ct=j.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(ct=x.depthFar)),M.near=N.near=D.near=tt,M.far=N.far=D.far=ct,(P!==M.near||X!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,X=M.far),D.layers.mask=j.layers.mask|2,N.layers.mask=j.layers.mask|4,M.layers.mask=D.layers.mask|N.layers.mask;const ht=j.parent,wt=M.cameras;U(M,ht);for(let Rt=0;Rt<wt.length;Rt++)U(wt[Rt],ht);wt.length===2?E(M,D,N):M.projectionMatrix.copy(D.projectionMatrix),W(j,M,ht)};function W(j,tt,ct){ct===null?j.matrix.copy(tt.matrixWorld):(j.matrix.copy(ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(tt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(tt.projectionMatrix),j.projectionMatrixInverse.copy(tt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=oo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let K=null;function rt(j,tt){if(h=tt.getViewerPose(c||o),_=tt,h!==null){const ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(A,u.framebuffer),t.setRenderTarget(A));let ht=!1;ct.length!==M.cameras.length&&(M.cameras.length=0,ht=!0);for(let Rt=0;Rt<ct.length;Rt++){const Vt=ct[Rt];let ce=null;if(u!==null)ce=u.getViewport(Vt);else{const Wt=f.getViewSubImage(d,Vt);ce=Wt.viewport,Rt===0&&(t.setRenderTargetTextures(A,Wt.colorTexture,d.ignoreDepthValues?void 0:Wt.depthStencilTexture),t.setRenderTarget(A))}let Xt=b[Rt];Xt===void 0&&(Xt=new Ge,Xt.layers.enable(Rt),Xt.viewport=new re,b[Rt]=Xt),Xt.matrix.fromArray(Vt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Vt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ce.x,ce.y,ce.width,ce.height),Rt===0&&(M.matrix.copy(Xt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ht===!0&&M.cameras.push(Xt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Rt=f.getDepthInformation(ct[0]);Rt&&Rt.isValid&&Rt.texture&&x.init(t,Rt,s.renderState)}}for(let ct=0;ct<C.length;ct++){const ht=w[ct],wt=C[ct];ht!==null&&wt!==void 0&&wt.update(ht,tt,c||o)}K&&K(j,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),_=null}const Lt=new Xc;Lt.setAnimationLoop(rt),this.setAnimationLoop=function(j){K=j},this.dispose=function(){}}}const xi=new fn,dm=new ie;function um(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Vc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,C,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(g,p):p.isMeshToonMaterial?(a(g,p),f(g,p)):p.isMeshPhongMaterial?(a(g,p),h(g,p)):p.isMeshStandardMaterial?(a(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,w)):p.isMeshMatcapMaterial?(a(g,p),_(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),x(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&r(g,p)):p.isPointsMaterial?l(g,p,A,C):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const A=t.get(p),C=A.envMap,w=A.envMapRotation;C&&(g.envMap.value=C,xi.copy(w),xi.x*=-1,xi.y*=-1,xi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),g.envMapRotation.value.setFromMatrix4(dm.makeRotationFromEuler(xi)),g.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function r(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,A,C){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=C*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const A=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pm(i,t,e,n){let s={},a={},o=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,C){const w=C.program;n.uniformBlockBinding(A,w)}function c(A,C){let w=s[A.id];w===void 0&&(_(A),w=h(A),s[A.id]=w,A.addEventListener("dispose",g));const V=C.program;n.updateUBOMapping(A,V);const L=t.render.frame;a[A.id]!==L&&(d(A),a[A.id]=L)}function h(A){const C=f();A.__bindingPointIndex=C;const w=i.createBuffer(),V=A.__size,L=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,V,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,w),w}function f(){for(let A=0;A<r;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const C=s[A.id],w=A.uniforms,V=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let L=0,D=w.length;L<D;L++){const N=Array.isArray(w[L])?w[L]:[w[L]];for(let b=0,M=N.length;b<M;b++){const P=N[b];if(u(P,L,b,V)===!0){const X=P.__offset,R=Array.isArray(P.value)?P.value:[P.value];let I=0;for(let H=0;H<R.length;H++){const O=R[H],Z=x(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,X+I,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(A,C,w,V){const L=A.value,D=C+"_"+w;if(V[D]===void 0)return typeof L=="number"||typeof L=="boolean"?V[D]=L:V[D]=L.clone(),!0;{const N=V[D];if(typeof L=="number"||typeof L=="boolean"){if(N!==L)return V[D]=L,!0}else if(N.equals(L)===!1)return N.copy(L),!0}return!1}function _(A){const C=A.uniforms;let w=0;const V=16;for(let D=0,N=C.length;D<N;D++){const b=Array.isArray(C[D])?C[D]:[C[D]];for(let M=0,P=b.length;M<P;M++){const X=b[M],R=Array.isArray(X.value)?X.value:[X.value];for(let I=0,H=R.length;I<H;I++){const O=R[I],Z=x(O),E=w%V,U=E%Z.boundary,W=E+U;w+=U,W!==0&&V-W<Z.storage&&(w+=V-W),X.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=w,w+=Z.storage}}}const L=w%V;return L>0&&(w+=V-L),A.__size=w,A.__cache={},this}function x(A){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=48,C.storage=48):A.isMatrix4?(C.boundary=64,C.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),C}function g(A){const C=A.target;C.removeEventListener("dispose",g);const w=o.indexOf(C.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete a[C.id]}function p(){for(const A in s)i.deleteBuffer(s[A]);o=[],s={},a={}}return{bind:l,update:c,dispose:p}}class mm{constructor(t={}){const{canvas:e=nf(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const A=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=ri,this.toneMappingExposure=1;const w=this;let V=!1,L=0,D=0,N=null,b=-1,M=null;const P=new re,X=new re;let R=null;const I=new Ht(0);let H=0,O=e.width,Z=e.height,E=1,U=null,W=null;const K=new re(0,0,O,Z),rt=new re(0,0,O,Z);let Lt=!1;const j=new bo;let tt=!1,ct=!1;const ht=new ie,wt=new ie,Rt=new S,Vt=new re,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Wt(){return N===null?E:1}let k=n;function Xe(y,F){return e.getContext(y,F)}try{const y={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${uo}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),k===null){const F="webgl2";if(k=Xe(F,y),k===null)throw Xe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Yt,qt,Ct,de,At,T,v,G,nt,st,et,Et,ut,_t,jt,ot,vt,Pt,Dt,Mt,Zt,Bt,he,z;function dt(){Yt=new Mp(k),Yt.init(),Bt=new am(k,Yt),qt=new pp(k,Yt,t,Bt),Ct=new nm(k,Yt),qt.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),de=new bp(k),At=new H0,T=new sm(k,Yt,Ct,At,qt,Bt,de),v=new gp(w),G=new vp(w),nt=new Pf(k),he=new dp(k,nt),st=new yp(k,nt,de,he),et=new Ep(k,st,nt,de),Dt=new wp(k,qt,T),ot=new mp(At),Et=new O0(w,v,G,Yt,qt,he,ot),ut=new um(w,At),_t=new G0,jt=new j0(Yt),Pt=new fp(w,v,G,Ct,et,u,l),vt=new tm(w,et,qt),z=new pm(k,de,qt,Ct),Mt=new up(k,Yt,de),Zt=new Sp(k,Yt,de),de.programs=Et.programs,w.capabilities=qt,w.extensions=Yt,w.properties=At,w.renderLists=_t,w.shadowMap=vt,w.state=Ct,w.info=de}dt();const $=new fm(w,k);this.xr=$,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const y=Yt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Yt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(y){y!==void 0&&(E=y,this.setSize(O,Z,!1))},this.getSize=function(y){return y.set(O,Z)},this.setSize=function(y,F,Y=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=y,Z=F,e.width=Math.floor(y*E),e.height=Math.floor(F*E),Y===!0&&(e.style.width=y+"px",e.style.height=F+"px"),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(O*E,Z*E).floor()},this.setDrawingBufferSize=function(y,F,Y){O=y,Z=F,E=Y,e.width=Math.floor(y*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,y,F)},this.getCurrentViewport=function(y){return y.copy(P)},this.getViewport=function(y){return y.copy(K)},this.setViewport=function(y,F,Y,q){y.isVector4?K.set(y.x,y.y,y.z,y.w):K.set(y,F,Y,q),Ct.viewport(P.copy(K).multiplyScalar(E).round())},this.getScissor=function(y){return y.copy(rt)},this.setScissor=function(y,F,Y,q){y.isVector4?rt.set(y.x,y.y,y.z,y.w):rt.set(y,F,Y,q),Ct.scissor(X.copy(rt).multiplyScalar(E).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(y){Ct.setScissorTest(Lt=y)},this.setOpaqueSort=function(y){U=y},this.setTransparentSort=function(y){W=y},this.getClearColor=function(y){return y.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(y=!0,F=!0,Y=!0){let q=0;if(y){let B=!1;if(N!==null){const lt=N.texture.format;B=lt===yo||lt===Mo||lt===vo}if(B){const lt=N.texture.type,mt=lt===qn||lt===Ai||lt===Ns||lt===is||lt===go||lt===_o,yt=Pt.getClearColor(),St=Pt.getClearAlpha(),Ut=yt.r,kt=yt.g,bt=yt.b;mt?(_[0]=Ut,_[1]=kt,_[2]=bt,_[3]=St,k.clearBufferuiv(k.COLOR,0,_)):(x[0]=Ut,x[1]=kt,x[2]=bt,x[3]=St,k.clearBufferiv(k.COLOR,0,x))}else q|=k.COLOR_BUFFER_BIT}F&&(q|=k.DEPTH_BUFFER_BIT),Y&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),_t.dispose(),jt.dispose(),At.dispose(),v.dispose(),G.dispose(),et.dispose(),he.dispose(),z.dispose(),Et.dispose(),$.dispose(),$.removeEventListener("sessionstart",Oo),$.removeEventListener("sessionend",Ho),di.stop()};function it(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const y=de.autoReset,F=vt.enabled,Y=vt.autoUpdate,q=vt.needsUpdate,B=vt.type;dt(),de.autoReset=y,vt.enabled=F,vt.autoUpdate=Y,vt.needsUpdate=q,vt.type=B}function pt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function zt(y){const F=y.target;F.removeEventListener("dispose",zt),xe(F)}function xe(y){Ne(y),At.remove(y)}function Ne(y){const F=At.get(y).programs;F!==void 0&&(F.forEach(function(Y){Et.releaseProgram(Y)}),y.isShaderMaterial&&Et.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,Y,q,B,lt){F===null&&(F=ce);const mt=B.isMesh&&B.matrixWorld.determinant()<0,yt=dh(y,F,Y,q,B);Ct.setMaterial(q,mt);let St=Y.index,Ut=1;if(q.wireframe===!0){if(St=st.getWireframeAttribute(Y),St===void 0)return;Ut=2}const kt=Y.drawRange,bt=Y.attributes.position;let Kt=kt.start*Ut,fe=(kt.start+kt.count)*Ut;lt!==null&&(Kt=Math.max(Kt,lt.start*Ut),fe=Math.min(fe,(lt.start+lt.count)*Ut)),St!==null?(Kt=Math.max(Kt,0),fe=Math.min(fe,St.count)):bt!=null&&(Kt=Math.max(Kt,0),fe=Math.min(fe,bt.count));const ue=fe-Kt;if(ue<0||ue===1/0)return;he.setup(B,q,yt,Y,St);let Ye,Jt=Mt;if(St!==null&&(Ye=nt.get(St),Jt=Zt,Jt.setIndex(Ye)),B.isMesh)q.wireframe===!0?(Ct.setLineWidth(q.wireframeLinewidth*Wt()),Jt.setMode(k.LINES)):Jt.setMode(k.TRIANGLES);else if(B.isLine){let Tt=q.linewidth;Tt===void 0&&(Tt=1),Ct.setLineWidth(Tt*Wt()),B.isLineSegments?Jt.setMode(k.LINES):B.isLineLoop?Jt.setMode(k.LINE_LOOP):Jt.setMode(k.LINE_STRIP)}else B.isPoints?Jt.setMode(k.POINTS):B.isSprite&&Jt.setMode(k.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Jt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Tt=B._multiDrawStarts,Nn=B._multiDrawCounts,Qt=B._multiDrawCount,mn=St?nt.get(St).bytesPerElement:1,Ci=At.get(q).currentProgram.getUniforms();for(let Ke=0;Ke<Qt;Ke++)Ci.setValue(k,"_gl_DrawID",Ke),Jt.render(Tt[Ke]/mn,Nn[Ke])}else if(B.isInstancedMesh)Jt.renderInstances(Kt,ue,B.count);else if(Y.isInstancedBufferGeometry){const Tt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Nn=Math.min(Y.instanceCount,Tt);Jt.renderInstances(Kt,ue,Nn)}else Jt.render(Kt,ue)};function ee(y,F,Y){y.transparent===!0&&y.side===me&&y.forceSinglePass===!1?(y.side=je,y.needsUpdate=!0,Gs(y,F,Y),y.side=li,y.needsUpdate=!0,Gs(y,F,Y),y.side=me):Gs(y,F,Y)}this.compile=function(y,F,Y=null){Y===null&&(Y=y),p=jt.get(Y),p.init(F),C.push(p),Y.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),y!==Y&&y.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const q=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const lt=B.material;if(lt)if(Array.isArray(lt))for(let mt=0;mt<lt.length;mt++){const yt=lt[mt];ee(yt,Y,B),q.add(yt)}else ee(lt,Y,B),q.add(lt)}),C.pop(),p=null,q},this.compileAsync=function(y,F,Y=null){const q=this.compile(y,F,Y);return new Promise(B=>{function lt(){if(q.forEach(function(mt){At.get(mt).currentProgram.isReady()&&q.delete(mt)}),q.size===0){B(y);return}setTimeout(lt,10)}Yt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let pn=null;function Un(y){pn&&pn(y)}function Oo(){di.stop()}function Ho(){di.start()}const di=new Xc;di.setAnimationLoop(Un),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(y){pn=y,$.setAnimationLoop(y),y===null?di.stop():di.start()},$.addEventListener("sessionstart",Oo),$.addEventListener("sessionend",Ho),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),y.isScene===!0&&y.onBeforeRender(w,y,F,N),p=jt.get(y,C.length),p.init(F),C.push(p),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(wt),ct=this.localClippingEnabled,tt=ot.init(this.clippingPlanes,ct),g=_t.get(y,A.length),g.init(),A.push(g),$.enabled===!0&&$.isPresenting===!0){const lt=w.xr.getDepthSensingMesh();lt!==null&&za(lt,F,-1/0,w.sortObjects)}za(y,F,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(U,W),Xt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Xt&&Pt.addToRenderList(g,y),this.info.render.frame++,tt===!0&&ot.beginShadows();const Y=p.state.shadowsArray;vt.render(Y,y,F),tt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,B=g.transmissive;if(p.setupLights(),F.isArrayCamera){const lt=F.cameras;if(B.length>0)for(let mt=0,yt=lt.length;mt<yt;mt++){const St=lt[mt];Go(q,B,y,St)}Xt&&Pt.render(y);for(let mt=0,yt=lt.length;mt<yt;mt++){const St=lt[mt];Vo(g,y,St,St.viewport)}}else B.length>0&&Go(q,B,y,F),Xt&&Pt.render(y),Vo(g,y,F);N!==null&&(T.updateMultisampleRenderTarget(N),T.updateRenderTargetMipmap(N)),y.isScene===!0&&y.onAfterRender(w,y,F),he.resetDefaultState(),b=-1,M=null,C.pop(),C.length>0?(p=C[C.length-1],tt===!0&&ot.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function za(y,F,Y,q){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||j.intersectsSprite(y)){q&&Vt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(wt);const mt=et.update(y),yt=y.material;yt.visible&&g.push(y,mt,yt,Y,Vt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||j.intersectsObject(y))){const mt=et.update(y),yt=y.material;if(q&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Vt.copy(y.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Vt.copy(mt.boundingSphere.center)),Vt.applyMatrix4(y.matrixWorld).applyMatrix4(wt)),Array.isArray(yt)){const St=mt.groups;for(let Ut=0,kt=St.length;Ut<kt;Ut++){const bt=St[Ut],Kt=yt[bt.materialIndex];Kt&&Kt.visible&&g.push(y,mt,Kt,Y,Vt.z,bt)}}else yt.visible&&g.push(y,mt,yt,Y,Vt.z,null)}}const lt=y.children;for(let mt=0,yt=lt.length;mt<yt;mt++)za(lt[mt],F,Y,q)}function Vo(y,F,Y,q){const B=y.opaque,lt=y.transmissive,mt=y.transparent;p.setupLightsView(Y),tt===!0&&ot.setGlobalState(w.clippingPlanes,Y),q&&Ct.viewport(P.copy(q)),B.length>0&&Vs(B,F,Y),lt.length>0&&Vs(lt,F,Y),mt.length>0&&Vs(mt,F,Y),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Go(y,F,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ci(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Fs:qn,minFilter:Ei,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const lt=p.state.transmissionRenderTarget[q.id],mt=q.viewport||P;lt.setSize(mt.z,mt.w);const yt=w.getRenderTarget();w.setRenderTarget(lt),w.getClearColor(I),H=w.getClearAlpha(),H<1&&w.setClearColor(16777215,.5),w.clear(),Xt&&Pt.render(Y);const St=w.toneMapping;w.toneMapping=ri;const Ut=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),tt===!0&&ot.setGlobalState(w.clippingPlanes,q),Vs(y,Y,q),T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let bt=0,Kt=F.length;bt<Kt;bt++){const fe=F[bt],ue=fe.object,Ye=fe.geometry,Jt=fe.material,Tt=fe.group;if(Jt.side===me&&ue.layers.test(q.layers)){const Nn=Jt.side;Jt.side=je,Jt.needsUpdate=!0,Wo(ue,Y,q,Ye,Jt,Tt),Jt.side=Nn,Jt.needsUpdate=!0,kt=!0}}kt===!0&&(T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt))}w.setRenderTarget(yt),w.setClearColor(I,H),Ut!==void 0&&(q.viewport=Ut),w.toneMapping=St}function Vs(y,F,Y){const q=F.isScene===!0?F.overrideMaterial:null;for(let B=0,lt=y.length;B<lt;B++){const mt=y[B],yt=mt.object,St=mt.geometry,Ut=q===null?mt.material:q,kt=mt.group;yt.layers.test(Y.layers)&&Wo(yt,F,Y,St,Ut,kt)}}function Wo(y,F,Y,q,B,lt){y.onBeforeRender(w,F,Y,q,B,lt),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(w,F,Y,q,y,lt),B.transparent===!0&&B.side===me&&B.forceSinglePass===!1?(B.side=je,B.needsUpdate=!0,w.renderBufferDirect(Y,F,q,B,y,lt),B.side=li,B.needsUpdate=!0,w.renderBufferDirect(Y,F,q,B,y,lt),B.side=me):w.renderBufferDirect(Y,F,q,B,y,lt),y.onAfterRender(w,F,Y,q,B,lt)}function Gs(y,F,Y){F.isScene!==!0&&(F=ce);const q=At.get(y),B=p.state.lights,lt=p.state.shadowsArray,mt=B.state.version,yt=Et.getParameters(y,B.state,lt,F,Y),St=Et.getProgramCacheKey(yt);let Ut=q.programs;q.environment=y.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(y.isMeshStandardMaterial?G:v).get(y.envMap||q.environment),q.envMapRotation=q.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Ut===void 0&&(y.addEventListener("dispose",zt),Ut=new Map,q.programs=Ut);let kt=Ut.get(St);if(kt!==void 0){if(q.currentProgram===kt&&q.lightsStateVersion===mt)return Yo(y,yt),kt}else yt.uniforms=Et.getUniforms(y),y.onBeforeCompile(yt,w),kt=Et.acquireProgram(yt,St),Ut.set(St,kt),q.uniforms=yt.uniforms;const bt=q.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(bt.clippingPlanes=ot.uniform),Yo(y,yt),q.needsLights=ph(y),q.lightsStateVersion=mt,q.needsLights&&(bt.ambientLightColor.value=B.state.ambient,bt.lightProbe.value=B.state.probe,bt.directionalLights.value=B.state.directional,bt.directionalLightShadows.value=B.state.directionalShadow,bt.spotLights.value=B.state.spot,bt.spotLightShadows.value=B.state.spotShadow,bt.rectAreaLights.value=B.state.rectArea,bt.ltc_1.value=B.state.rectAreaLTC1,bt.ltc_2.value=B.state.rectAreaLTC2,bt.pointLights.value=B.state.point,bt.pointLightShadows.value=B.state.pointShadow,bt.hemisphereLights.value=B.state.hemi,bt.directionalShadowMap.value=B.state.directionalShadowMap,bt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,bt.spotShadowMap.value=B.state.spotShadowMap,bt.spotLightMatrix.value=B.state.spotLightMatrix,bt.spotLightMap.value=B.state.spotLightMap,bt.pointShadowMap.value=B.state.pointShadowMap,bt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=kt,q.uniformsList=null,kt}function Xo(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=Sa.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function Yo(y,F){const Y=At.get(y);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function dh(y,F,Y,q,B){F.isScene!==!0&&(F=ce),T.resetTextureUnits();const lt=F.fog,mt=q.isMeshStandardMaterial?F.environment:null,yt=N===null?w.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:hs,St=(q.isMeshStandardMaterial?G:v).get(q.envMap||mt),Ut=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,kt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),bt=!!Y.morphAttributes.position,Kt=!!Y.morphAttributes.normal,fe=!!Y.morphAttributes.color;let ue=ri;q.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ue=w.toneMapping);const Ye=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Jt=Ye!==void 0?Ye.length:0,Tt=At.get(q),Nn=p.state.lights;if(tt===!0&&(ct===!0||y!==M)){const an=y===M&&q.id===b;ot.setState(q,y,an)}let Qt=!1;q.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Nn.state.version||Tt.outputColorSpace!==yt||B.isBatchedMesh&&Tt.batching===!1||!B.isBatchedMesh&&Tt.batching===!0||B.isBatchedMesh&&Tt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Tt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Tt.instancing===!1||!B.isInstancedMesh&&Tt.instancing===!0||B.isSkinnedMesh&&Tt.skinning===!1||!B.isSkinnedMesh&&Tt.skinning===!0||B.isInstancedMesh&&Tt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Tt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Tt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Tt.instancingMorph===!1&&B.morphTexture!==null||Tt.envMap!==St||q.fog===!0&&Tt.fog!==lt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==ot.numPlanes||Tt.numIntersection!==ot.numIntersection)||Tt.vertexAlphas!==Ut||Tt.vertexTangents!==kt||Tt.morphTargets!==bt||Tt.morphNormals!==Kt||Tt.morphColors!==fe||Tt.toneMapping!==ue||Tt.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,Tt.__version=q.version);let mn=Tt.currentProgram;Qt===!0&&(mn=Gs(q,F,B));let Ci=!1,Ke=!1,ms=!1;const pe=mn.getUniforms(),Tn=Tt.uniforms;if(Ct.useProgram(mn.program)&&(Ci=!0,Ke=!0,ms=!0),q.id!==b&&(b=q.id,Ke=!0),Ci||M!==y){Ct.buffers.depth.getReversed()?(ht.copy(y.projectionMatrix),af(ht),rf(ht),pe.setValue(k,"projectionMatrix",ht)):pe.setValue(k,"projectionMatrix",y.projectionMatrix),pe.setValue(k,"viewMatrix",y.matrixWorldInverse);const jn=pe.map.cameraPosition;jn!==void 0&&jn.setValue(k,Rt.setFromMatrixPosition(y.matrixWorld)),qt.logarithmicDepthBuffer&&pe.setValue(k,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pe.setValue(k,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,Ke=!0,ms=!0)}if(B.isSkinnedMesh){pe.setOptional(k,B,"bindMatrix"),pe.setOptional(k,B,"bindMatrixInverse");const an=B.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),pe.setValue(k,"boneTexture",an.boneTexture,T))}B.isBatchedMesh&&(pe.setOptional(k,B,"batchingTexture"),pe.setValue(k,"batchingTexture",B._matricesTexture,T),pe.setOptional(k,B,"batchingIdTexture"),pe.setValue(k,"batchingIdTexture",B._indirectTexture,T),pe.setOptional(k,B,"batchingColorTexture"),B._colorsTexture!==null&&pe.setValue(k,"batchingColorTexture",B._colorsTexture,T));const gs=Y.morphAttributes;if((gs.position!==void 0||gs.normal!==void 0||gs.color!==void 0)&&Dt.update(B,Y,mn),(Ke||Tt.receiveShadow!==B.receiveShadow)&&(Tt.receiveShadow=B.receiveShadow,pe.setValue(k,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Tn.envMap.value=St,Tn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(Tn.envMapIntensity.value=F.environmentIntensity),Ke&&(pe.setValue(k,"toneMappingExposure",w.toneMappingExposure),Tt.needsLights&&uh(Tn,ms),lt&&q.fog===!0&&ut.refreshFogUniforms(Tn,lt),ut.refreshMaterialUniforms(Tn,q,E,Z,p.state.transmissionRenderTarget[y.id]),Sa.upload(k,Xo(Tt),Tn,T)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Sa.upload(k,Xo(Tt),Tn,T),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pe.setValue(k,"center",B.center),pe.setValue(k,"modelViewMatrix",B.modelViewMatrix),pe.setValue(k,"normalMatrix",B.normalMatrix),pe.setValue(k,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const an=q.uniformsGroups;for(let jn=0,$n=an.length;jn<$n;jn++){const qo=an[jn];z.update(qo,mn),z.bind(qo,mn)}}return mn}function uh(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function ph(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(y,F,Y){At.get(y.texture).__webglTexture=F,At.get(y.depthTexture).__webglTexture=Y;const q=At.get(y);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,F){const Y=At.get(y);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,Y=0){N=y,L=F,D=Y;let q=!0,B=null,lt=!1,mt=!1;if(y){const St=At.get(y);if(St.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(k.FRAMEBUFFER,null),q=!1;else if(St.__webglFramebuffer===void 0)T.setupRenderTarget(y);else if(St.__hasExternalTextures)T.rebindTextures(y,At.get(y.texture).__webglTexture,At.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const bt=y.depthTexture;if(St.__boundDepthTexture!==bt){if(bt!==null&&At.has(bt)&&(y.width!==bt.image.width||y.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(y)}}const Ut=y.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(mt=!0);const kt=At.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(kt[F])?B=kt[F][Y]:B=kt[F],lt=!0):y.samples>0&&T.useMultisampledRTT(y)===!1?B=At.get(y).__webglMultisampledFramebuffer:Array.isArray(kt)?B=kt[Y]:B=kt,P.copy(y.viewport),X.copy(y.scissor),R=y.scissorTest}else P.copy(K).multiplyScalar(E).floor(),X.copy(rt).multiplyScalar(E).floor(),R=Lt;if(Ct.bindFramebuffer(k.FRAMEBUFFER,B)&&q&&Ct.drawBuffers(y,B),Ct.viewport(P),Ct.scissor(X),Ct.setScissorTest(R),lt){const St=At.get(y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,Y)}else if(mt){const St=At.get(y.texture),Ut=F||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,St.__webglTexture,Y||0,Ut)}b=-1},this.readRenderTargetPixels=function(y,F,Y,q,B,lt,mt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=At.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){Ct.bindFramebuffer(k.FRAMEBUFFER,yt);try{const St=y.texture,Ut=St.format,kt=St.type;if(!qt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-q&&Y>=0&&Y<=y.height-B&&k.readPixels(F,Y,q,B,Bt.convert(Ut),Bt.convert(kt),lt)}finally{const St=N!==null?At.get(N).__webglFramebuffer:null;Ct.bindFramebuffer(k.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(y,F,Y,q,B,lt,mt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=At.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){const St=y.texture,Ut=St.format,kt=St.type;if(!qt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=y.width-q&&Y>=0&&Y<=y.height-B){Ct.bindFramebuffer(k.FRAMEBUFFER,yt);const bt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,bt),k.bufferData(k.PIXEL_PACK_BUFFER,lt.byteLength,k.STREAM_READ),k.readPixels(F,Y,q,B,Bt.convert(Ut),Bt.convert(kt),0);const Kt=N!==null?At.get(N).__webglFramebuffer:null;Ct.bindFramebuffer(k.FRAMEBUFFER,Kt);const fe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await sf(k,fe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,bt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,lt),k.deleteBuffer(bt),k.deleteSync(fe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,F=null,Y=0){y.isTexture!==!0&&(Rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,y=arguments[1]);const q=Math.pow(2,-Y),B=Math.floor(y.image.width*q),lt=Math.floor(y.image.height*q),mt=F!==null?F.x:0,yt=F!==null?F.y:0;T.setTexture2D(y,0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,mt,yt,B,lt),Ct.unbindTexture()},this.copyTextureToTexture=function(y,F,Y=null,q=null,B=0){y.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,y=arguments[1],F=arguments[2],B=arguments[3]||0,Y=null);let lt,mt,yt,St,Ut,kt,bt,Kt,fe;const ue=y.isCompressedTexture?y.mipmaps[B]:y.image;Y!==null?(lt=Y.max.x-Y.min.x,mt=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,St=Y.min.x,Ut=Y.min.y,kt=Y.isBox3?Y.min.z:0):(lt=ue.width,mt=ue.height,yt=ue.depth||1,St=0,Ut=0,kt=0),q!==null?(bt=q.x,Kt=q.y,fe=q.z):(bt=0,Kt=0,fe=0);const Ye=Bt.convert(F.format),Jt=Bt.convert(F.type);let Tt;F.isData3DTexture?(T.setTexture3D(F,0),Tt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(T.setTexture2DArray(F,0),Tt=k.TEXTURE_2D_ARRAY):(T.setTexture2D(F,0),Tt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const Nn=k.getParameter(k.UNPACK_ROW_LENGTH),Qt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),mn=k.getParameter(k.UNPACK_SKIP_PIXELS),Ci=k.getParameter(k.UNPACK_SKIP_ROWS),Ke=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ue.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ue.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,St),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ut),k.pixelStorei(k.UNPACK_SKIP_IMAGES,kt);const ms=y.isDataArrayTexture||y.isData3DTexture,pe=F.isDataArrayTexture||F.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){const Tn=At.get(y),gs=At.get(F),an=At.get(Tn.__renderTarget),jn=At.get(gs.__renderTarget);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,an.__webglFramebuffer),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let $n=0;$n<yt;$n++)ms&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.get(y).__webglTexture,B,kt+$n),y.isDepthTexture?(pe&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.get(F).__webglTexture,B,fe+$n),k.blitFramebuffer(St,Ut,lt,mt,bt,Kt,lt,mt,k.DEPTH_BUFFER_BIT,k.NEAREST)):pe?k.copyTexSubImage3D(Tt,B,bt,Kt,fe+$n,St,Ut,lt,mt):k.copyTexSubImage2D(Tt,B,bt,Kt,fe+$n,St,Ut,lt,mt);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else pe?y.isDataTexture||y.isData3DTexture?k.texSubImage3D(Tt,B,bt,Kt,fe,lt,mt,yt,Ye,Jt,ue.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Tt,B,bt,Kt,fe,lt,mt,yt,Ye,ue.data):k.texSubImage3D(Tt,B,bt,Kt,fe,lt,mt,yt,Ye,Jt,ue):y.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,B,bt,Kt,lt,mt,Ye,Jt,ue.data):y.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,B,bt,Kt,ue.width,ue.height,Ye,ue.data):k.texSubImage2D(k.TEXTURE_2D,B,bt,Kt,lt,mt,Ye,Jt,ue);k.pixelStorei(k.UNPACK_ROW_LENGTH,Nn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Qt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,mn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ci),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ke),B===0&&F.generateMipmaps&&k.generateMipmap(Tt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(y,F,Y=null,q=null,B=0){return y.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,y=arguments[2],F=arguments[3],B=arguments[4]||0),Rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,F,Y,q,B)},this.initRenderTarget=function(y){At.get(y).__webglFramebuffer===void 0&&T.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?T.setTextureCube(y,0):y.isData3DTexture?T.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?T.setTexture2DArray(y,0):T.setTexture2D(y,0),Ct.unbindTexture()},this.resetState=function(){L=0,D=0,N=null,Ct.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}class Eo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new Eo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class To extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class gm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ro,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new S;class Ea{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),a=ae(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ea(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Os extends us{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Wi;const ys=new S,Xi=new S,Yi=new S,qi=new Nt,Ss=new Nt,Jc=new ie,fa=new S,bs=new S,da=new S,Wl=new Nt,ur=new Nt,Xl=new Nt;class Pa extends Ae{constructor(t=new Os){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new dn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gm(e,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new Ea(n,3,0,!1)),Wi.setAttribute("uv",new Ea(n,2,3,!1))}this.geometry=Wi,this.material=t,this.center=new Nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),Jc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-Yi.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const o=this.center;ua(fa.set(-.5,-.5,0),Yi,o,Xi,s,a),ua(bs.set(.5,-.5,0),Yi,o,Xi,s,a),ua(da.set(.5,.5,0),Yi,o,Xi,s,a),Wl.set(0,0),ur.set(1,0),Xl.set(1,1);let r=t.ray.intersectTriangle(fa,bs,da,!1,ys);if(r===null&&(ua(bs.set(-.5,.5,0),Yi,o,Xi,s,a),ur.set(0,1),r=t.ray.intersectTriangle(fa,da,bs,!1,ys),r===null))return;const l=t.ray.origin.distanceTo(ys);l<t.near||l>t.far||e.push({distance:l,point:ys.clone(),uv:cn.getInterpolation(ys,fa,bs,da,Wl,ur,Xl,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ua(i,t,e,n,s,a){qi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ss.x=a*qi.x-s*qi.y,Ss.y=s*qi.x+a*qi.y):Ss.copy(qi),i.copy(t),i.x+=Ss.x,i.y+=Ss.y,i.applyMatrix4(Jc)}class _m extends Be{constructor(t=null,e=1,n=1,s,a,o,r,l,c=Te,h=Te,f,d){super(null,o,r,l,c,h,s,a,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yl extends hn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zi=new ie,ql=new ie,pa=[],Zl=new Ri,xm=new ie,ws=new Gt,Es=new Bs;class Ao extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Zl.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(Zl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Es.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,o=t*a+1;for(let r=0;r<n.length;r++)n[r]=s[o+r]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Zi),ql.multiplyMatrices(n,Zi),ws.matrixWorld=ql,ws.raycast(t,pa);for(let o=0,r=pa.length;o<r;o++){const l=pa[o];l.instanceId=a,l.object=this,e.push(l)}pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _m(new Float32Array(s*this.count),s,this.count,xo,Dn));const a=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=s*t;a[l]=r,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Hs extends Be{constructor(t,e,n,s,a,o,r,l,c){super(t,e,n,s,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ro extends dn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],o=[],r=[],l=[],c=new S,h=new Nt;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Co extends dn{constructor(t=1,e=1,n=1,s=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],f=[],d=[],u=[];let _=0;const x=[],g=n/2;let p=0;A(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(u,2));function A(){const w=new S,V=new S;let L=0;const D=(e-t)/n;for(let N=0;N<=a;N++){const b=[],M=N/a,P=M*(e-t)+t;for(let X=0;X<=s;X++){const R=X/s,I=R*l+r,H=Math.sin(I),O=Math.cos(I);V.x=P*H,V.y=-M*n+g,V.z=P*O,f.push(V.x,V.y,V.z),w.set(H,D,O).normalize(),d.push(w.x,w.y,w.z),u.push(R,1-M),b.push(_++)}x.push(b)}for(let N=0;N<s;N++)for(let b=0;b<a;b++){const M=x[b][N],P=x[b+1][N],X=x[b+1][N+1],R=x[b][N+1];(t>0||b!==0)&&(h.push(M,P,R),L+=3),(e>0||b!==a-1)&&(h.push(P,X,R),L+=3)}c.addGroup(p,L,0),p+=L}function C(w){const V=_,L=new Nt,D=new S;let N=0;const b=w===!0?t:e,M=w===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),_++;const P=_;for(let X=0;X<=s;X++){const I=X/s*l+r,H=Math.cos(I),O=Math.sin(I);D.x=b*O,D.y=g*M,D.z=b*H,f.push(D.x,D.y,D.z),d.push(0,M,0),L.x=H*.5+.5,L.y=O*.5*M+.5,u.push(L.x,L.y),_++}for(let X=0;X<s;X++){const R=V+X,I=P+X;w===!0?h.push(I,I+1,R):h.push(I+1,I,R),N+=3}c.addGroup(p,N,w===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Po extends Co{constructor(t=1,e=1,n=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,n,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new Po(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nn extends dn{constructor(t=.5,e=1,n=32,s=1,a=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const r=[],l=[],c=[],h=[];let f=t;const d=(e-t)/s,u=new S,_=new Nt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const p=a+g/n*o;u.x=f*Math.cos(p),u.y=f*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),_.x=(u.x/e+1)/2,_.y=(u.y/e+1)/2,h.push(_.x,_.y)}f+=d}for(let x=0;x<s;x++){const g=x*(n+1);for(let p=0;p<n;p++){const A=p+g,C=A,w=A+n+1,V=A+n+2,L=A+1;r.push(C,w,L),r.push(w,V,L)}}this.setIndex(r),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class La extends dn{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+r,Math.PI);let c=0;const h=[],f=new S,d=new S,u=[],_=[],x=[],g=[];for(let p=0;p<=n;p++){const A=[],C=p/n;let w=0;p===0&&o===0?w=.5/e:p===n&&l===Math.PI&&(w=-.5/e);for(let V=0;V<=e;V++){const L=V/e;f.x=-t*Math.cos(s+L*a)*Math.sin(o+C*r),f.y=t*Math.cos(o+C*r),f.z=t*Math.sin(s+L*a)*Math.sin(o+C*r),_.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(L+w,1-C),A.push(c++)}h.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){const C=h[p][A+1],w=h[p][A],V=h[p+1][A],L=h[p+1][A+1];(p!==0||o>0)&&u.push(C,w,L),(p!==n-1||l<Math.PI)&&u.push(w,V,L)}this.setIndex(u),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new La(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Da extends us{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lo extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ia extends Lo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const pr=new ie,jl=new S,$l=new S;class Qc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bo,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(jl),$l.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($l),e.updateMatrixWorld(),pr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Kl=new ie,Ts=new S,mr=new S;class vm extends Qc{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Ts.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ts),mr.copy(n.position),mr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mr),n.updateMatrixWorld(),s.makeTranslation(-Ts.x,-Ts.y,-Ts.z),Kl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl)}}class Jl extends Lo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Mm extends Qc{constructor(){super(new Yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ua extends Lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Mm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ql=new ie;class th{constructor(t,e,n=0,s=1/0){this.ray=new Fc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new So,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ql.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ql),this}intersectObject(t,e=!0,n=[]){return co(t,this,n,e),n.sort(tc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)co(t[s],this,n,e);return n.sort(tc),n}}function tc(i,t){return i.distance-t.distance}function co(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let o=0,r=a.length;o<r;o++)co(a[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uo);const gr={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};class ym{constructor(t){this.canvas=t,this.keys=new Set,this.pressed={attack:!1,dodge:!1,super:!1},this.held={attack:!1},this.touchHeld={attack:!1},this.touchMove={x:0,y:0},this.mouseNdc=new Nt,this.mouseAim=!1,this.mouseDown=!1,this.enabled=!0,this.onKey=null,window.addEventListener("keydown",e=>{if(e.repeat){(gr[e.code]||e.code==="Space")&&e.preventDefault();return}this.keys.add(e.code),e.code==="KeyJ"&&(this.pressed.attack=!0,this.mouseAim=!1),(e.code==="Space"||e.code==="KeyK")&&(this.pressed.dodge=!0,e.preventDefault()),(e.code==="KeyE"||e.code==="KeyL")&&(this.pressed.super=!0),gr[e.code]&&e.preventDefault(),this.onKey&&this.onKey(e.code)}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseDown=!1}),t.addEventListener("mousemove",e=>this._setMouse(e)),t.addEventListener("mousedown",e=>{e.button===0&&(this._setMouse(e),this.mouseDown=!0,this.pressed.attack=!0,this.mouseAim=!0)}),window.addEventListener("mouseup",()=>this.mouseDown=!1),t.addEventListener("contextmenu",e=>e.preventDefault())}_setMouse(t){const e=this.canvas.getBoundingClientRect();this.mouseNdc.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1)}press(t){this.pressed[t]=!0,t==="attack"&&(this.mouseAim=!1)}consume(t){const e=this.pressed[t];return this.pressed[t]=!1,e}attackHeld(){return this.mouseDown||this.keys.has("KeyJ")||this.touchHeld.attack}getMove(){let t=0,e=0;for(const s of this.keys){const a=gr[s];a&&(t+=a[0],e+=a[1])}t+=this.touchMove.x,e+=this.touchMove.y;const n=Math.hypot(t,e);return n>1&&(t/=n,e/=n),{x:t,y:e}}clear(){this.pressed.attack=this.pressed.dodge=this.pressed.super=!1}}const Sm={star:{rows:["....#....","...###...","...###...","#########",".#######.","..#####..","..##.##..",".##...##.",".#.....#."],color:"#ffd93b",edge:"#e09a10"},heart:{rows:[".##.##.","#######","#######",".#####.","..###..","...#..."],color:"#ff3b5c",edge:"#b0163a"},sparkle:{rows:["...#...","...#...","..###..","#######","..###..","...#...","...#..."],color:"#ffffff",edge:"#fff2a8"}};function bm(i){const t=Sm[i],e=t.rows.length,n=t.rows[0].length,s=8,a=1,o=document.createElement("canvas");o.width=(n+a*2)*s,o.height=(e+a*2)*s;const r=o.getContext("2d"),l=(h,f)=>t.rows[f]&&t.rows[f][h]==="#";r.fillStyle=t.edge;for(let h=0;h<e;h++)for(let f=0;f<n;f++)if(l(f,h))for(const[d,u]of[[1,0],[-1,0],[0,1],[0,-1]])l(f+d,h+u)||r.fillRect((f+d+a)*s,(h+u+a)*s,s,s);r.fillStyle=t.color;for(let h=0;h<e;h++)for(let f=0;f<n;f++)l(f,h)&&r.fillRect((f+a)*s,(h+a)*s,s,s);r.fillStyle="rgba(255,255,255,0.7)";for(let h=0;h<e;h++)for(let f=0;f<n;f++)l(f,h)&&!l(f-1,h)&&!l(f,h-1)&&r.fillRect((f+a)*s,(h+a)*s,s,s);const c=new Hs(o);return c.magFilter=Te,c.minFilter=Te,c.colorSpace=Ue,c}function wm(){const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d");t.fillStyle="#ffffff";const e=[[3,0,2],[1,1,6],[0,2,8],[0,3,8],[0,4,8],[0,5,8],[1,6,6],[3,7,2]];for(const[s,a,o]of e)t.fillRect(s*4,a*4,o*4,4);const n=new Hs(i);return n.magFilter=Te,n.minFilter=Te,n}const _r={};function Do(i){return _r[i]||(_r[i]=i==="puff"?wm():bm(i)),_r[i]}const As=new Map;function eh(i,t="#ffffff",e="#2a1838"){const n=i+"|"+t+"|"+e;if(As.has(n))return As.get(n);const s=document.createElement("canvas"),a=s.getContext("2d"),o='700 72px Oswald, "Arial Black", Impact, sans-serif';a.font=o;const r=Math.ceil(a.measureText(i).width)+28;s.width=r,s.height=100,a.font=o,a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.lineWidth=12,a.strokeStyle=e,a.strokeText(i,r/2,52),a.fillStyle=t,a.fillText(i,r/2,52);const l=new Hs(s);return l.colorSpace=Ue,l.userData.aspect=r/100,As.size>300&&As.clear(),As.set(n,l),l}const rs=["#ff4f7b","#ffd93b","#4fd8ff","#7cff6b","#b46bff","#ff9a3b","#ffffff"],vn=new Ae,ec=new Map;class Em{constructor(t){this.scene=t,this.maxP=700;const e=new We(1,1,1),n=new oe({color:16777215});this.pmesh=new Ao(e,n,this.maxP),this.pmesh.instanceMatrix.setUsage(tf),this.pmesh.frustumCulled=!1;const s=new Ht;this.parts=[];for(let a=0;a<this.maxP;a++)this.pmesh.setColorAt(a,s.set(16777215)),vn.scale.setScalar(0),vn.updateMatrix(),this.pmesh.setMatrixAt(a,vn.matrix),this.parts.push({active:!1,p:new S,v:new S,r:new fn,rv:new S});t.add(this.pmesh),this.pNext=0,this.sprites=[],this.meshFx=[],this.shakeAmt=0,this.shakeOffset=new S}particle(t,e,{color:n="#ffffff",size:s=.15,life:a=.8,grav:o=-14,drag:r=.985,spin:l=8,flat:c=!1,floor:h=!0}){const f=this.pNext;this.pNext=(this.pNext+1)%this.maxP;const d=this.parts[f];d.active=!0,d.p.copy(t),d.v.copy(e),d.life=d.max=a,d.size=s,d.grav=o,d.drag=r,d.flat=c,d.floor=h,d.r.set(Math.random()*6,Math.random()*6,Math.random()*6),d.rv.set((Math.random()-.5)*l,(Math.random()-.5)*l,(Math.random()-.5)*l),this.pmesh.setColorAt(f,new Ht(n)),this.pmesh.instanceColor.needsUpdate=!0}burst(t,{count:e=12,colors:n=["#ffffff"],speed:s=5,up:a=4,size:o=.15,life:r=.8,grav:l=-14,flat:c=!1,spread:h=1}={}){for(let f=0;f<e;f++){const d=Math.random()*Math.PI*2,u=s*(.4+Math.random()*.6),_=new S(Math.cos(d)*u*h,a*(.5+Math.random()),Math.sin(d)*u*h);this.particle(t,_,{color:n[Math.floor(Math.random()*n.length)],size:o*(.6+Math.random()*.8),life:r*(.6+Math.random()*.6),grav:l,flat:c})}}confetti(t,e=40){for(let n=0;n<e;n++){const s=Math.random()*Math.PI*2,a=2+Math.random()*5;this.particle(t,new S(Math.cos(s)*a,5+Math.random()*6,Math.sin(s)*a),{color:rs[Math.floor(Math.random()*rs.length)],size:.18,life:1.4+Math.random()*.8,grav:-9,drag:.955,spin:14,flat:!0})}}pop(t,e=["#7cff6b"]){const n=t.clone();n.y+=.9,this.confetti(n,34),this.burst(n,{count:14,colors:e,speed:6,up:6,size:.22,life:.9});for(let s=0;s<5;s++){const a=s/5*Math.PI*2;this.sprite(n,"star",{vel:new S(Math.cos(a)*3,4+Math.random()*2,Math.sin(a)*3),life:.9,scale:.55,grav:-9,spin:6})}this.sprite(n,"puff",{life:.45,scale:1.2,grow:2.4,color:"#ffffff"})}sparkleRing(t,e=1.5,n=10,s="sparkle"){for(let a=0;a<n;a++){const o=a/n*Math.PI*2,r=t.clone().add(new S(Math.cos(o)*e,.5+Math.random(),Math.sin(o)*e));this.sprite(r,s,{vel:new S(0,1.5+Math.random()*2,0),life:.8,scale:.4+Math.random()*.3,grav:0})}}sprite(t,e,{vel:n=new S,life:s=1,scale:a=.5,grav:o=0,spin:r=0,grow:l=0,color:c="#ffffff",depthTest:h=!0,map:f=null,aspect:d=1,fadeIn:u=0}={}){const _=new Os({map:f||Do(e),color:c,transparent:!0,depthTest:h,depthWrite:!1}),x=new Pa(_);return x.position.copy(t),x.scale.set(a*d,a,1),x.renderOrder=h?5:20,this.scene.add(x),this.sprites.push({s:x,v:n.clone(),life:s,max:s,scale:a,grav:o,spin:r,grow:l,aspect:d,fadeIn:u}),x}text(t,e,{color:n="#ffffff",size:s=.6,life:a=.9,vel:o=new S(0,2.4,0),stroke:r="#2a1838"}={}){const l=eh(e,n,r);return this.sprite(t,null,{map:l,vel:o,life:a,scale:s,aspect:l.userData.aspect,depthTest:!1,grav:-1.5})}damage(t,e,{crit:n=!1,color:s}={}){const a=t.clone();a.x+=(Math.random()-.5)*.6,a.y+=1.9+Math.random()*.3;const o=["#ffe14d","#ff8af0","#6be4ff","#9dff6b","#ffa64d"],r=s||(n?"#ffd700":o[Math.floor(Math.random()*o.length)]);this.text(a,(n?"★":"")+"-"+Math.round(e),{color:r,size:n?.95:.65,life:.85,vel:new S((Math.random()-.5)*1.5,3.2,0)})}bonk(t,e=null){const n=t.clone();n.y+=1.1;for(let s=0;s<3;s++){const a=Math.random()*Math.PI*2;this.sprite(n,"star",{vel:new S(Math.cos(a)*2.5,2+Math.random()*2,Math.sin(a)*2.5),life:.45,scale:.4,spin:10})}this.sprite(n,"sparkle",{life:.18,scale:1.1,grow:3}),this.burst(n,{count:5,colors:["#ffffff","#ffe14d"],speed:4,up:2,size:.1,life:.35}),e&&this.text(n.clone().add(new S(0,.7,0)),e,{color:"#ffffff",stroke:"#d65a1e",size:.55,life:.55})}puff(t,e=6,n="#ffffff"){for(let s=0;s<e;s++){const a=Math.random()*Math.PI*2,o=t.clone().add(new S(Math.cos(a)*.3,.2+Math.random()*.4,Math.sin(a)*.3));this.sprite(o,"puff",{vel:new S(Math.cos(a)*1.5,.8,Math.sin(a)*1.5),life:.5+Math.random()*.3,scale:.45,grow:1.2,color:n})}}arc(t,e,n,s,a="#ffffff",o=.18,r=.9){const l=n.toFixed(2)+"|"+s.toFixed(2);let c=ec.get(l);c||(c=new nn(n*.45,n,28,1,-Math.PI/2-s/2,s),ec.set(l,c));const h=new oe({color:a,transparent:!0,opacity:.8,side:me,depthWrite:!1,blending:Mr}),f=new It,d=new Gt(c,h);d.rotation.x=-Math.PI/2,f.add(d),f.position.set(t.x,r,t.z),f.rotation.y=e,this.scene.add(f),this.meshFx.push({obj:f,mat:h,life:o,max:o,kind:"arc",dispose:null})}ring(t,e,n="#ffffff",s=.5,a=.2){const o=new nn(.85,1,40),r=new oe({color:n,transparent:!0,opacity:.9,side:me,depthWrite:!1}),l=new Gt(o,r);l.rotation.x=-Math.PI/2,l.position.set(t.x,.08,t.z),l.scale.setScalar(e*a),this.scene.add(l),this.meshFx.push({obj:l,mat:r,life:s,max:s,kind:"ring",radius:e,startScale:a,dispose:o})}shake(t){this.shakeAmt=Math.min(1.2,Math.max(this.shakeAmt,t))}update(t){for(let n=0;n<this.maxP;n++){const s=this.parts[n];if(!s.active)continue;if(s.life-=t,s.life<=0){s.active=!1,vn.scale.setScalar(0),vn.updateMatrix(),this.pmesh.setMatrixAt(n,vn.matrix);continue}s.v.y+=s.grav*t,s.v.multiplyScalar(Math.pow(s.drag,t*60)),s.p.addScaledVector(s.v,t),s.floor&&s.p.y<.05&&(s.p.y=.05,s.v.y*=-.35,s.v.x*=.7,s.v.z*=.7),s.r.x+=s.rv.x*t,s.r.y+=s.rv.y*t,s.r.z+=s.rv.z*t;const a=Math.min(1,s.life/(s.max*.4));vn.position.copy(s.p),vn.rotation.copy(s.r);const o=s.size*a;vn.scale.set(o,s.flat?o*.25:o,o),vn.updateMatrix(),this.pmesh.setMatrixAt(n,vn.matrix)}this.pmesh.instanceMatrix.needsUpdate=!0;for(let n=this.sprites.length-1;n>=0;n--){const s=this.sprites[n];if(s.life-=t,s.life<=0){this.scene.remove(s.s),s.s.material.dispose(),this.sprites.splice(n,1);continue}s.v.y+=s.grav*t,s.s.position.addScaledVector(s.v,t);const a=s.life/s.max;s.s.material.opacity=Math.min(1,a*2.5),s.spin&&(s.s.material.rotation+=s.spin*t);const o=s.max-s.life,r=Math.min(1,o/.08),l=s.scale*(1+s.grow*(1-a))*(.5+.5*r);s.s.scale.set(l*s.aspect,l,1)}for(let n=this.meshFx.length-1;n>=0;n--){const s=this.meshFx[n];s.life-=t;const a=Math.max(0,s.life/s.max);if(s.kind==="ring"){const o=s.radius*(s.startScale+(1-s.startScale)*(1-a*a));s.obj.scale.setScalar(o),s.mat.opacity=a}else s.mat.opacity=a*.85,s.obj.scale.setScalar(1+(1-a)*.15);s.life<=0&&(this.scene.remove(s.obj),s.mat.dispose(),s.dispose&&s.dispose.dispose(),this.meshFx.splice(n,1))}this.shakeAmt=Math.max(0,this.shakeAmt-t*2.2);const e=this.shakeAmt*this.shakeAmt*.6;this.shakeOffset.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)}}class Tm{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.musicOn=!1,this.lastPlay={}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.5,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.16,this.musicGain.connect(this.master);const e=this.ctx.sampleRate;this.noiseBuf=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const n=this.noiseBuf.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.5)}tone(t,e,{type:n="square",vol:s=.2,slide:a=null,delay:o=0,out:r=null}={}){if(!this.ctx)return;const l=this.ctx.currentTime+o,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=n,c.frequency.setValueAtTime(t,l),a&&c.frequency.exponentialRampToValueAtTime(a,l+e),h.gain.setValueAtTime(s,l),h.gain.exponentialRampToValueAtTime(.001,l+e),c.connect(h),h.connect(r||this.master),c.start(l),c.stop(l+e+.02)}noise(t,{vol:e=.2,freq:n=1200,q:s=1,delay:a=0,type:o="bandpass"}={}){if(!this.ctx)return;const r=this.ctx.currentTime+a,l=this.ctx.createBufferSource();l.buffer=this.noiseBuf;const c=this.ctx.createBiquadFilter();c.type=o,c.frequency.value=n,c.Q.value=s;const h=this.ctx.createGain();h.gain.setValueAtTime(e,r),h.gain.exponentialRampToValueAtTime(.001,r+t),l.connect(c),c.connect(h),h.connect(this.master),l.start(r,Math.random()*.5),l.stop(r+t+.02)}play(t){if(!this.ctx||this.muted)return;const e=performance.now(),n={tink:40,bonk:45,pop:50,swing:60}[t]??0;if(!(n&&e-(this.lastPlay[t]||0)<n))switch(this.lastPlay[t]=e,t){case"swing":this.noise(.12,{vol:.12,freq:2200,q:.8});break;case"bonk":this.tone(520,.1,{type:"square",vol:.12,slide:180}),this.noise(.06,{vol:.1,freq:900});break;case"pop":this.tone(300,.18,{type:"triangle",vol:.22,slide:1200}),this.noise(.15,{vol:.12,freq:3e3,q:.5}),this.tone(1200,.08,{type:"sine",vol:.1,delay:.08});break;case"chime":this.tone(880,.12,{type:"sine",vol:.18}),this.tone(1320,.18,{type:"sine",vol:.15,delay:.07});break;case"tink":this.tone(1600+Math.random()*600,.07,{type:"sine",vol:.06});break;case"coin":this.tone(1175,.07,{type:"square",vol:.09}),this.tone(1568,.14,{type:"square",vol:.1,delay:.055});break;case"buy":[523,659,784,1047].forEach((s,a)=>this.tone(s,.15,{type:"triangle",vol:.14,delay:a*.055}));break;case"whoosh":this.noise(.25,{vol:.18,freq:700,q:.6});break;case"hurt":this.tone(440,.18,{type:"triangle",vol:.2,slide:220});break;case"shoot":this.tone(900,.1,{type:"triangle",vol:.12,slide:400});break;case"magic":this.tone(600,.15,{type:"sine",vol:.12,slide:1400});break;case"slam":this.tone(120,.45,{type:"sine",vol:.45,slide:40}),this.noise(.4,{vol:.3,freq:300,q:.5,type:"lowpass"});break;case"warn":this.tone(660,.12,{type:"square",vol:.08}),this.tone(660,.12,{type:"square",vol:.08,delay:.2});break;case"super":[523,659,784,1047,1319].forEach((s,a)=>this.tone(s,.25,{type:"square",vol:.1,delay:a*.06})),this.noise(.6,{vol:.15,freq:4e3,q:.4});break;case"yawn":this.tone(500,.5,{type:"sine",vol:.12,slide:250});break;case"bark":this.tone(700,.08,{type:"square",vol:.1,slide:400});break;case"spawn":this.tone(200,.2,{type:"triangle",vol:.12,slide:500});break;case"wave":[392,523,659].forEach((s,a)=>this.tone(s,.2,{type:"square",vol:.1,delay:a*.1}));break;case"victory":[523,659,784,1047,784,1047,1319].forEach((s,a)=>this.tone(s,a===6?.6:.18,{type:"square",vol:.12,delay:a*.13}));break;case"click":this.tone(800,.05,{type:"square",vol:.08});break}}startMusic(){if(!this.ctx||this.musicOn)return;this.musicOn=!0;const e=60/128/2,n=[[261.6,329.6,392],[196,246.9,293.7],[220,261.6,329.6],[174.6,220,261.6]],s=[784,659,784,880,784,659,587,523,587,659,587,494,523,587,659,523];let a=0,o=this.ctx.currentTime+.1;const r=()=>{if(this.musicOn){for(;o<this.ctx.currentTime+.3;){const l=Math.floor(a/8)%4,c=n[l],h=a%8,f=o-this.ctx.currentTime;if(h%4===0&&this.tone(c[0]/2,e*1.8,{type:"triangle",vol:.35,delay:f,out:this.musicGain}),this.tone(c[h%3]*2,e*.9,{type:"triangle",vol:.12,delay:f,out:this.musicGain}),h%2===0){const d=s[Math.floor(a/2)%s.length];(a>>4)%2===1&&this.tone(d,e*1.6,{type:"square",vol:.05,delay:f,out:this.musicGain})}a++,o+=e}this.musicTimer=setTimeout(r,80)}};r()}stopMusic(){this.musicOn=!1,clearTimeout(this.musicTimer)}}const at=new Tm,nc="voxel_dungeon_save_v1",Am=()=>({coins:0,unlocked:{gadget:[0],knight:[0],ranger:[0],ninja:[0],mage:[0],paladin:[0]},equipped:{gadget:0,knight:0,ranger:0,ninja:0,mage:0,paladin:0},petTreat:!1});class Rm{constructor(){this.state=this._load(),this.listeners=new Set}_load(){const t=Am();try{const e=localStorage.getItem(nc);if(!e)return t;const n=JSON.parse(e);if(typeof n.coins=="number"&&Number.isFinite(n.coins)&&(t.coins=Math.max(0,Math.floor(n.coins))),n.unlocked&&typeof n.unlocked=="object"){for(const s of Object.keys(t.unlocked))if(Array.isArray(n.unlocked[s])){const a=new Set([0,...n.unlocked[s].filter(o=>o===0||o===1||o===2)]);t.unlocked[s]=Array.from(a).sort()}}if(n.equipped&&typeof n.equipped=="object")for(const s of Object.keys(t.equipped)){const a=n.equipped[s];t.unlocked[s].includes(a)&&(t.equipped[s]=a)}typeof n.petTreat=="boolean"&&(t.petTreat=n.petTreat)}catch{}return t}_save(){try{localStorage.setItem(nc,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t(this.state)}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}getCoins(){return this.state.coins}addCoins(t){const e=Math.max(0,Math.round(t));e&&(this.state.coins+=e,this._save())}spendCoins(t){return this.state.coins<t?!1:(this.state.coins-=t,this._save(),!0)}hasWeapon(t,e){return(this.state.unlocked[t]||[0]).includes(e)}getWeaponTier(t){return this.state.equipped[t]??0}buyWeapon(t,e,n){return this.hasWeapon(t,e)?(this.equipWeapon(t,e),!0):this.spendCoins(n)?(this.state.unlocked[t]=Array.from(new Set([...this.state.unlocked[t]||[0],e])).sort(),this.state.equipped[t]=e,this._save(),!0):!1}equipWeapon(t,e){return this.hasWeapon(t,e)?(this.state.equipped[t]=e,this._save(),!0):!1}hasPetTreat(){return!!this.state.petTreat}buyPetTreat(t=150){return this.state.petTreat?!0:this.spendCoins(t)?(this.state.petTreat=!0,this._save(),!0):!1}}const Ee=new Rm;function Cm(i){let t=i%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function Pm(i){let t=7;for(let e=0;e<i.length;e++)t=(t*31+i.charCodeAt(e))%1000003;return t+11}function Fe(i,t,e,n,s=0,a=0,o=e,r=e){for(let l=a;l<a+r;l++)for(let c=s;c<s+o;c++)i.fillStyle=n[Math.floor(t()*n.length)],i.fillRect(c,l,1,1)}const ic=["#5fbf3a","#6fcf44","#58b236","#7bd94e","#4fa82f","#6cc93f"],sc=["#8a5a36","#7a4e2e","#9a6840","#6e4428","#8f6040"],Lm=["#8d8d8d","#9a9a9a","#7f7f7f","#a5a5a5","#888888","#939393"];function ma(i,t,e,n,s){Fe(i,t,e,n),i.fillStyle=s,i.fillRect(0,7,e,1),i.fillRect(0,15,e,1),i.fillRect(3,0,1,7),i.fillRect(11,0,1,7),i.fillRect(7,8,1,7),i.fillRect(15,8,1,7)}const Dm={noise:(i,t,e)=>Fe(i,t,e,["#ffffff","#f4f4f4","#ebebeb","#f0f0f0","#e2e2e2"]),grass:(i,t,e)=>Fe(i,t,e,ic),dirt:(i,t,e)=>Fe(i,t,e,sc),grassSide:(i,t,e)=>{Fe(i,t,e,sc);for(let n=0;n<e;n++){const s=3+Math.floor(t()*3);Fe(i,t,e,ic,n,0,1,s)}},stone:(i,t,e)=>{Fe(i,t,e,Lm),i.fillStyle="#6f6f6f";for(let n=0;n<6;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),2,1)},stoneBrick:(i,t,e)=>ma(i,t,e,["#9c9c98","#a8a8a3","#90908c","#b0b0aa"],"#6a6a66"),mossStone:(i,t,e)=>{ma(i,t,e,["#9c9c98","#a8a8a3","#90908c","#b0b0aa"],"#6a6a66");for(let n=0;n<5;n++){const s=Math.floor(t()*e),a=Math.floor(t()*e);Fe(i,t,e,["#5a9a3a","#6fae44","#4d8a32"],s,a,Math.min(3,e-s),Math.min(3,e-a))}},path:(i,t,e)=>{Fe(i,t,e,["#b9b4a6","#aaa596","#c4bfb0","#a09b8c"]),i.fillStyle="#857f70",i.fillRect(0,0,e,1),i.fillRect(0,0,1,e),i.fillRect(8,0,1,8),i.fillRect(0,8,e,1)},wood:(i,t,e)=>{for(let n=0;n<e;n++){const s=["#7a5230","#6b4728","#86603a","#5e3e22"][n%4];for(let a=0;a<e;a++)i.fillStyle=t()<.15?"#4f331c":s,i.fillRect(n,a,1,1)}},plank:(i,t,e)=>{Fe(i,t,e,["#b8874f","#c39257","#ad7d47","#c99c62"]),i.fillStyle="#7d5a30";for(let n=3;n<e;n+=4)i.fillRect(0,n,e,1);i.fillRect(5,0,1,3),i.fillRect(12,4,1,3),i.fillRect(3,8,1,3),i.fillRect(10,12,1,3)},leaves:(i,t,e)=>{Fe(i,t,e,["#3f9a35","#4caf3f","#37882e","#58bf48","#2f7a28"]),i.fillStyle="#25601f";for(let n=0;n<12;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),1,1)},metal:(i,t,e)=>{Fe(i,t,e,["#a7b0ba","#b5bdc6","#9aa3ad","#c1c8cf"]),i.fillStyle="#6c7680",i.fillRect(0,0,e,1),i.fillRect(0,e-1,e,1),i.fillStyle="#e6ebef",[[2,2],[13,2],[2,13],[13,13]].forEach(([n,s])=>i.fillRect(n,s,1,1))},gold:(i,t,e)=>{Fe(i,t,e,["#f4c430","#ffd447","#e8b020","#ffe070"]),i.fillStyle="#fff6b0";for(let n=0;n<6;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),1,1);i.fillStyle="#b8860b",i.fillRect(0,e-1,e,1)},cryptStone:(i,t,e)=>ma(i,t,e,["#6f8588","#7b9294","#63787b","#869c9e"],"#445759"),mossyCrypt:(i,t,e)=>{ma(i,t,e,["#6f8588","#7b9294","#63787b","#869c9e"],"#445759");for(let n=0;n<6;n++){const s=Math.floor(t()*e),a=Math.floor(t()*e);Fe(i,t,e,["#4d9a48","#5fb054","#3f843b"],s,a,Math.min(3,e-s),Math.min(3,e-a))}},turquoiseWater:(i,t,e)=>{Fe(i,t,e,["#32c2d4","#40d2e2","#28b4c8","#52deec"]),i.fillStyle="#b6f8ff";for(let n=0;n<6;n++)i.fillRect(Math.floor(t()*12),Math.floor(t()*e),3,1)},cyanCrystal:(i,t,e)=>{Fe(i,t,e,["#4cf2ff","#7af8ff","#28d2ec","#a6fcff"]),i.fillStyle="#ffffff";for(let n=0;n<5;n++)i.fillRect(Math.floor(t()*e),Math.floor(t()*e),2,1)},barrelWood:(i,t,e)=>{for(let n=0;n<e;n++){const s=["#8c5a32","#7a4d28","#9b673a","#6d4322"][n%4];for(let a=0;a<e;a++)i.fillStyle=a===2||a===13?"#555c66":t()<.14?"#523218":s,i.fillRect(n,a,1,1)}}},xr={};function nh(i){if(xr[i])return xr[i];const t=document.createElement("canvas");t.width=t.height=16;const e=t.getContext("2d");Dm[i](e,Cm(Pm(i)),16);const n=new Hs(t);return n.magFilter=Te,n.minFilter=Te,n.generateMipmaps=!1,n.colorSpace=Ue,xr[i]=n,n}const Yn={};function xt(i,t={}){const e="t:"+i+JSON.stringify(t);return Yn[e]||(Yn[e]=new Da({map:nh(i),...t})),Yn[e]}function J(i,t={}){const e="c:"+i+JSON.stringify(t);if(!Yn[e]){const{glow:n,flat:s,...a}=t,o=new Da({color:i,map:s?null:nh("noise"),...a});n&&(o.emissive=new Ht(i),o.emissiveIntensity=n),Yn[e]=o}return Yn[e]}function Im(){if(!Yn.grassBlock){const i=xt("grassSide");Yn.grassBlock=[i,i,xt("grass"),xt("dirt"),i,i]}return Yn.grassBlock}const os=new oe({color:16777215});function Io(i="#5fb4ff",t="#dff3ff"){const e=document.createElement("canvas");e.width=2,e.height=256;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,i),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,2,256);const a=new Hs(e);return a.colorSpace=Ue,a}const ac=new Map;function Uo(i,t,e){const n=`${i}|${t}|${e}`;let s=ac.get(n);return s||(s=new We(i,t,e),ac.set(n,s)),s}function m(i,t,e,n,s=0,a=0,o=0,r=null){const l=typeof n=="string"||typeof n=="number"?J(n):n,c=new Gt(Uo(i,t,e),l);return c.position.set(s,a,o),c.castShadow=!0,r&&r.add(c),c}function Q(i=0,t=0,e=0,n=null){const s=new It;return s.position.set(i,t,e),n&&n.add(s),s}function sn(i,t,e={}){const n=t/2+.005,s=(e.eyeY??.52)*t,a=t*.21,o=t*.22,r=t*(e.eyeTall??.26),l=Q(0,0,0,i);if(e.glowEyes)m(o,r*.8,.03,J(e.glowEyes,{glow:1.2,flat:!0}),-a,s,n,l),m(o,r*.8,.03,J(e.glowEyes,{glow:1.2,flat:!0}),a,s,n,l);else{const f=J(e.eye??"#ffffff",{flat:!0}),d=J(e.pupil??"#2a2238",{flat:!0});m(o,r,.03,f,-a,s,n,l),m(o,r,.03,f,a,s,n,l),m(o*.55,r*.62,.04,d,-a+o*.15,s-r*.12,n+.005,l),m(o*.55,r*.62,.04,d,a-o*.15,s-r*.12,n+.005,l),m(o*.22,r*.22,.045,J("#ffffff",{flat:!0}),-a+o*.25,s+r*.02,n+.01,l),m(o*.22,r*.22,.045,J("#ffffff",{flat:!0}),a-o*.05,s+r*.02,n+.01,l)}const c=J(e.mouthColor??"#7a2e2e",{flat:!0}),h=(e.mouthY??.24)*t;switch(e.mouth??"smile"){case"smile":m(t*.22,t*.06,.03,c,0,h,n,l),m(t*.06,t*.06,.03,c,-t*.14,h+t*.05,n,l),m(t*.06,t*.06,.03,c,t*.14,h+t*.05,n,l);break;case"grin":m(t*.42,t*.1,.03,c,0,h,n,l),m(t*.1,t*.1,.035,J("#ff7a9a",{flat:!0}),t*.08,h-t*.06,n+.004,l),m(t*.08,t*.06,.035,J("#ffffff",{flat:!0}),-t*.1,h+t*.03,n+.004,l);break;case"o":m(t*.12,t*.12,.03,c,0,h,n,l);break}if(e.blush!==!1&&!e.glowEyes){const f=J(e.blushColor??"#ff9aa8",{flat:!0});m(t*.12,t*.06,.025,f,-t*.34,h+t*.1,n,l),m(t*.12,t*.06,.025,f,t*.34,h+t*.1,n,l)}return l}function un(i){const t=new It,e=Q(0,0,0,t),n=i.headSize??.78,s=i.legH??.55,a=i.bodyH??.62,o=i.bodyW??.66,r=i.limbW??.26,l=Q(-.16,s,0,e);m(r+.02,s,r+.04,i.pants,0,-s/2,0,l),m(r+.04,.14,r+.1,i.shoes,0,-s+.07,.03,l);const c=Q(.16,s,0,e);m(r+.02,s,r+.04,i.pants,0,-s/2,0,c),m(r+.04,.14,r+.1,i.shoes,0,-s+.07,.03,c);const h=Q(0,s,0,e);m(o,a,.4,i.shirt,0,a/2,0,h);const f=s+a,d=Q(0,f,0,e);m(n,n,n,i.skin,0,n/2,0,d),i.face!==!1&&sn(d,n,i.face||{});const u=f-.06,_=o/2+r/2+.01,x=Q(-_,u,0,e);m(r-.02,.5,r,i.sleeve??i.shirt,0,-.22,0,x),m(r-.04,.16,r-.02,i.hands??i.skin,0,-.53,0,x);const g=Q(_,u,0,e);m(r-.02,.5,r,i.sleeve??i.shirt,0,-.22,0,g),m(r-.04,.16,r-.02,i.hands??i.skin,0,-.53,0,g);const p=Q(0,-.55,.02,x),A=Q(0,-.55,.02,g);return{root:t,rig:e,head:d,body:h,armL:x,armR:g,legL:l,legR:c,handL:p,handR:A,hs:n,neckY:f,height:f+n}}function Gn(i,t,e,n={}){const s=e?Math.sin(t*11)*.7:0;if(i.legL.rotation.x=s,i.legR.rotation.x=-s,!n.lockArms){const a=n.armBase??0;i.armL.rotation.x=a-s*.7,i.armR.rotation.x=a+s*.7,i.armL.rotation.z=0,i.armR.rotation.z=0}i.rig.position.y=e?Math.abs(Math.sin(t*11))*.07:Math.sin(t*2.2)*.025,i.head.rotation.z=e?Math.sin(t*5.5)*.04:Math.sin(t*1.3)*.03}function ls(i,t,e){i.traverse(n=>{!n.isMesh||n.userData.noFlash||(t?(n.userData.origMat||(n.userData.origMat=n.material),n.material=e):n.userData.origMat&&(n.material=n.userData.origMat,n.userData.origMat=null))})}const In=(i,t,e)=>i+(t-i)*e,Ds=i=>1-Math.pow(1-Math.min(1,Math.max(0,i)),3);function ho(i,t,e,n){i.rig.rotation.y=0,i.armR.rotation.z=0,t===n-1?(i.armR.rotation.x=-1.5,i.armR.rotation.z=.3,i.rig.rotation.y=-Ds(e)*Math.PI*2):t%2===0?i.armR.rotation.x=e<.3?In(-.4,-2.9,e/.3):In(-2.9,-.5,Ds((e-.3)/.7)):(i.armR.rotation.x=-1.4,i.rig.rotation.y=In(1.1,-1.2,Ds(e)))}function Um(i=0){const t=un({skin:"#f5c6a0",shirt:"#f3ead8",sleeve:"#f3ead8",pants:"#3e6fb8",shoes:"#7a4a2a",headSize:.82,face:{pupil:"#3a2414"}}),e=t.hs,n="#c8532b";m(e+.06,.18,e+.06,n,0,e+.02,0,t.head),m(e+.06,e*.75,.1,n,0,e*.6,-e/2-.03,t.head),m(.08,e*.45,e*.9,n,-(e/2+.03),e*.72,-.03,t.head),m(.08,e*.45,e*.9,n,e/2+.03,e*.72,-.03,t.head),m(e*.5,.1,.06,n,-.12,e*.94,e/2+.02,t.head);for(const a of[-1,1]){const o=Q(a*(e/2+.08),e*.72,-.08,t.head);m(.14,.14,.14,"#ffd447",0,0,0,o);const r=m(.24,.46,.24,n,a*.14,-.2,0,o);r.rotation.z=a*.45,m(.18,.14,.18,"#d8643a",a*.26,-.44,0,o)}m(e+.08,.1,e+.08,"#5a3a22",0,e*.84,0,t.head);for(const a of[-1,1])m(.26,.22,.08,"#c99a3a",a*.17,e*.86,e/2+.06,t.head),m(.17,.14,.04,J("#8fe8ff",{glow:.5}),a*.17,e*.86,e/2+.11,t.head);m(.68,.2,.42,"#3e6fb8",0,.1,0,t.body),m(.44,.3,.05,"#3e6fb8",0,.32,.21,t.body);for(const a of[-1,1])m(.08,.34,.44,"#3e6fb8",a*.2,.46,0,t.body),m(.07,.07,.04,"#ffd447",a*.18,.44,.24,t.body);m(.44,.4,.18,"#8a5a32",0,.32,-.29,t.body),m(.18,.18,.04,"#c0c8d0",0,.36,-.39,t.body);const s=Q(0,0,0,t.handR);if(s.rotation.x=-.5,i===0)m(.13,.13,1.05,xt("metal"),0,0,.45,s),m(.17,.17,.32,"#e04a3a",0,0,.02,s),m(.66,.18,.24,xt("metal"),0,0,1.02,s),m(.16,.18,.34,xt("metal"),-.25,0,1.24,s),m(.16,.18,.34,xt("metal"),.25,0,1.24,s);else if(i===1){m(.16,.16,1.22,xt("gold"),0,0,.52,s),m(.2,.2,.34,"#e04a3a",0,0,.02,s),m(.84,.22,.3,xt("metal"),0,0,1.18,s),m(.2,.22,.4,xt("gold"),-.32,0,1.44,s),m(.2,.22,.4,xt("gold"),.32,0,1.44,s);const a=m(.42,.26,.42,J("#ffb830",{glow:.4}),0,0,.85,s);a.rotation.y=Math.PI/4}else{const a=J("#4cf8ff",{glow:1.4});m(.18,.18,1.38,xt("gold"),0,0,.6,s),m(.22,.22,.36,"#3668c4",0,0,.02,s),m(.98,.24,.34,xt("gold"),0,0,1.32,s),m(.22,.24,.48,a,-.38,0,1.62,s),m(.22,.24,.48,a,.38,0,1.62,s),m(.56,.1,.1,J("#ffffff",{glow:1.6}),0,0,1.64,s),m(.32,.32,.32,a,0,0,1,s)}return t.weapon=s,t}function Nm(i=0){const t=un({skin:"#f2c9a5",shirt:"#c9d2dc",sleeve:"#aeb8c4",pants:"#8a96a4",shoes:"#56606c",hands:"#8a96a4",headSize:.8,face:{pupil:"#1e3a6e"}}),e=t.hs,n=xt("metal");m(e+.1,.2,e+.1,n,0,e+.02,0,t.head),m(.08,e*.8,e+.1,n,-(e/2+.04),e*.55,0,t.head),m(.08,e*.8,e+.1,n,e/2+.04,e*.55,0,t.head),m(e+.1,e*.85,.08,n,0,e*.55,-(e/2+.04),t.head),m(e+.1,.1,.08,"#2f5fb8",0,e*.88,e/2+.04,t.head),m(.12,.12,.04,J("#ffd93b",{glow:.4}),0,e*.88,e/2+.1,t.head);for(const o of[-1,1]){const r=m(.06,.34,.26,"#ffffff",o*(e/2+.12),e*.9,-.05,t.head);r.rotation.z=-o*.35}m(.4,.5,.05,"#2f5fb8",0,.28,.21,t.body),m(.14,.14,.03,"#ffd93b",0,.36,.245,t.body),m(.7,.08,.44,"#6b4a2a",0,.06,0,t.body);for(const o of[t.armL,t.armR])m(.34,.16,.36,n,0,0,0,o);const s=Q(0,t.neckY-.05,-.23,t.rig);m(.64,.95,.06,"#2f5fb8",0,-.46,0,s),s.rotation.x=.12,t.cape=s;const a=Q(0,0,0,t.handR);return a.rotation.x=-.5,i===0?(m(.17,.06,1.3,J("#e6efff",{glow:.25}),0,0,.95,a),m(.05,.07,1.2,"#9fb6d8",0,0,.92,a),m(.52,.1,.12,"#e8b830",0,0,.28,a),m(.09,.09,.3,"#6b4a2a",0,0,.08,a),m(.14,.14,.14,"#e8b830",0,0,-.1,a)):i===1?(m(.24,.08,1.58,J("#54f2ff",{glow:1}),0,0,1.08,a),m(.08,.1,1.48,J("#d8ffff",{glow:1.3}),0,0,1.06,a),m(.66,.14,.16,xt("metal"),0,0,.28,a),m(.11,.11,.34,"#2f5fb8",0,0,.06,a),m(.18,.18,.18,J("#54f2ff",{glow:1.1}),0,0,-.12,a)):(m(.28,.09,1.75,J("#ffe44d",{glow:1.25}),0,0,1.16,a),m(.1,.11,1.65,J("#ffffff",{glow:1.5}),0,0,1.14,a),m(.76,.16,.18,xt("gold"),0,0,.28,a),m(.22,.22,.22,J("#ff7a1a",{glow:1.2}),0,0,.3,a),m(.11,.11,.34,"#b83232",0,0,.06,a),m(.2,.2,.2,xt("gold"),0,0,-.14,a)),t.weapon=a,t}function zm(i=0){const t=un({skin:"#f0c49c",shirt:"#3f8a3a",sleeve:"#3f8a3a",pants:"#6b4a2a",shoes:"#4a3220",hands:"#7a5a3a",headSize:.8,face:{pupil:"#2a5a1e"}}),e=t.hs,n="#2f7a2f";m(e+.1,.2,e+.1,n,0,e+.03,0,t.head),m(.1,e*.9,e+.1,n,-(e/2+.05),e*.5,0,t.head),m(.1,e*.9,e+.1,n,e/2+.05,e*.5,0,t.head),m(e+.1,e,.1,n,0,e*.5,-(e/2+.05),t.head),m(e+.1,.12,.08,n,0,e-.04,e/2+.03,t.head);const s=m(.32,.32,.32,n,0,e*.85,-e/2-.12,t.head);s.rotation.x=.6,m(e*.8,.08,.04,"#7a4a22",0,e*.85,e/2+.02,t.head),m(.68,.08,.42,"#7a4a22",0,.08,0,t.body),m(.1,.1,.04,"#e8b830",0,.08,.22,t.body);const a=Q(.08,.35,-.3,t.body);a.rotation.z=.45,m(.22,.62,.22,"#8a5a2a",0,0,0,a);for(let h=-1;h<=1;h++)m(.04,.2,.04,"#d8c8a0",h*.06,.38,0,a),m(.08,.1,.02,h===0?"#ff5a4a":"#ffffff",h*.06,.46,0,a);const o=Q(0,0,0,t.handL),r=i===0?"#9a6430":i===1?J("#2ed868",{glow:.65}):J("#ffd93b",{glow:1}),l=i===2?J("#6ef8ff",{glow:1.3}):"#f4f4f4",c=i===0?1:i===1?1.18:1.28;for(let h=-3;h<=3;h++){const f=h/3,d=m(.09,.09,.24*c,r,0,-.28*c*(1-f*f),h*.2*c,o);d.rotation.x=f*.7}return m(.025,.025,1.26*c,l,0,.02,0,o),m(.13,.13,.13,i===2?J("#6ef8ff",{glow:1.4}):"#ffd447",0,-.28*c,0,o),t.weapon=o,t}function km(i=0){const t=un({skin:"#f0c49c",shirt:"#5b3fa0",sleeve:"#4a3388",pants:"#4a3388",shoes:"#2a2040",hands:"#2a2040",headSize:.8,face:{mouth:"none",blush:!1,pupil:"#3a1a6a"}}),e=t.hs,n="#3a2a6a";m(e+.06,e*.34,e+.06,n,0,e*.86+.02,0,t.head),m(e+.06,e*.36,e+.06,n,0,e*.18-.01,0,t.head),m(.06,e*.4,e+.06,n,-(e/2+.02),e*.52,0,t.head),m(.06,e*.4,e+.06,n,e/2+.02,e*.52,0,t.head),m(e+.1,.1,e+.1,"#c0c8d0",0,e*.74,0,t.head),m(.22,.12,.04,xt("metal"),0,e*.74,e/2+.07,t.head);for(const r of[-1,1]){const l=m(.08,.08,.44,J("#4ff0ff",{glow:.5}),r*.1,e*.72,-e/2-.24,t.head);l.rotation.y=r*.3,l.rotation.x=-.3}m(.7,.1,.44,"#c09040",0,.12,0,t.body),m(.7,.14,.44,J("#4ff0ff",{glow:.3}),0,.56,0,t.body);const s=[],a=i===0?.6:i===1?.92:1.24,o=i===0?J("#5ff2ff",{glow:.9}):i===1?J("#ff5ae0",{glow:1.25}):J("#ffe854",{glow:1.4});for(const r of[t.handL,t.handR]){const l=Q(0,0,0,r);l.rotation.x=-.3,m(.1,.055,a,o,0,0,.14+a*.5,l),i===2&&m(.04,.07,a*.92,J("#6ef8ff",{glow:1.5}),0,0,.14+a*.5,l),m(.28,.08,.08,i===2?xt("gold"):"#2a2040",0,0,.1,l),m(.08,.08,.22,"#6b4a8a",0,0,-.02,l),s.push(l)}return t.weapon=s[1],t.daggers=s,t}function Fm(i,t,e,n){if(i.rig.rotation.y=0,i.armL.rotation.z=0,i.armR.rotation.z=0,t===n-1)i.armL.rotation.x=-1.4,i.armR.rotation.x=-1.4,i.armL.rotation.z=-.9,i.armR.rotation.z=.9,i.rig.rotation.y=-Ds(e)*Math.PI*2;else{const s=t%2===0?i.armR:i.armL,a=t%2===0?i.armL:i.armR;s.rotation.x=e<.35?In(-.4,-.2,e/.35):In(-.2,-1.7,Ds((e-.35)/.65)),a.rotation.x=-.6,i.rig.rotation.y=(t%2===0?-1:1)*.35*Math.sin(e*Math.PI)}}function Bm(i=0){const t="#6b3fa8",e=un({skin:"#f5cdab",shirt:t,sleeve:t,pants:t,shoes:"#4a2a1a",headSize:.8,face:{pupil:"#5a2a8a"}}),n=e.hs;m(.76,.46,.5,t,0,-.18,0,e.body),m(.78,.06,.52,"#e8b830",0,-.4,0,e.body),m(.7,.08,.44,"#d8442a",0,.12,0,e.body);for(const[l,c]of[[-.2,.35],[.18,.5],[.15,-.15],[-.2,-.25]])m(.08,.08,.03,J("#ffd93b",{glow:.4}),l,c,.255,e.body);const s="#d8d4f0";m(n+.06,n*.6,.1,s,0,n*.55,-n/2-.03,e.head),m(.08,n*.5,n*.8,s,-(n/2+.03),n*.55,-.05,e.head),m(.08,n*.5,n*.8,s,n/2+.03,n*.55,-.05,e.head),m(n*.9,.1,.06,s,0,n*.86,n/2+.02,e.head);const a="#5a2f9a";m(n+.4,.08,n+.4,a,0,n+.02,0,e.head),m(n*.82,.08,n*.82,"#e8b830",0,n+.1,0,e.head),m(n*.8,.32,n*.8,a,0,n+.26,0,e.head),m(n*.56,.32,n*.56,a,0,n+.54,-.06,e.head);const o=m(.28,.3,.28,a,0,n+.8,-.16,e.head);o.rotation.x=-.4,m(.12,.12,.04,J("#ffd93b",{glow:.6}),0,n+.28,n*.4+.02,e.head);const r=Q(0,0,0,e.handR);if(i===0){m(.1,1.75,.1,xt("wood"),0,.28,0,r),m(.26,.36,.26,J("#ffb03a",{glow:1.1}),0,1.3,0,r),m(.14,.14,.14,J("#fff2a0",{glow:1.3}),0,1.3,.1,r);for(const l of[-1,1])m(.06,.3,.06,"#e8b830",l*.16,1.2,0,r)}else if(i===1){m(.11,1.9,.11,xt("metal"),0,.34,0,r);const l=m(.32,.46,.32,J("#3aa8ff",{glow:1.3}),0,1.48,0,r);l.rotation.y=Math.PI/4,m(.18,.26,.18,J("#d4f8ff",{glow:1.5}),0,1.48,0,r);for(const c of[-1,1])m(.07,.36,.07,xt("metal"),c*.2,1.34,0,r)}else m(.11,1.95,.11,xt("gold"),0,.36,0,r),m(.34,.34,.34,J("#ff5ae0",{glow:1.3}),0,1.54,0,r).rotation.set(Math.PI/4,Math.PI/4,0),m(.2,.2,.2,J("#4cf8ff",{glow:1.5}),-.22,1.48,0,r),m(.2,.2,.2,J("#ffe44d",{glow:1.5}),.22,1.48,0,r),m(.16,.16,.16,J("#7cff6b",{glow:1.5}),0,1.84,0,r);return e.weapon=r,e.staff=r,e}function Om(i,t,e){i.rig.rotation.y=0;const n=e<.4?e/.4:1-(e-.4)*.6;i.armR.rotation.x=In(-.2,-1.3,n),i.staff.rotation.x=In(0,2.3,n),i.armL.rotation.x=In(0,-1,n)}function Hm(i=0){const t=xt("gold"),e=un({skin:"#e8b48a",shirt:"#e8b830",sleeve:"#d9a520",pants:"#c8961a",shoes:"#8a6a1a",hands:"#c8961a",headSize:.8,bodyW:.72,face:{pupil:"#5a3a10"}}),n=e.hs;m(n+.1,.2,n+.1,t,0,n+.02,0,e.head),m(.08,n*.9,n+.1,t,-(n/2+.04),n*.5,0,e.head),m(.08,n*.9,n+.1,t,n/2+.04,n*.5,0,e.head),m(n+.1,n,.08,t,0,n*.5,-(n/2+.04),e.head),m(n+.1,.12,.08,t,0,n*.86,n/2+.04,e.head),m(.12,.34,.6,"#ff5a4a",0,n+.24,-.05,e.head),m(.24,.24,.04,J("#ff8a1a",{glow:.5}),0,.36,.22,e.body),m(.76,.1,.44,"#8a5a2a",0,.06,0,e.body);for(const o of[e.armL,e.armR])m(.38,.18,.4,t,0,.02,0,o);const s=Q(0,0,0,e.handR);s.rotation.x=-.5,i===0?(m(.11,.11,1,xt("wood"),0,0,.38,s),m(.52,.38,.38,"#b87a38",0,0,.94,s),m(.56,.26,.26,"#e0a85a",0,0,.94,s)):i===1?(m(.13,.13,1.18,xt("metal"),0,0,.48,s),m(.7,.46,.46,t,0,0,1.1,s),m(.74,.34,.34,J("#fff29a",{glow:.6}),0,0,1.1,s)):(m(.14,.14,1.32,t,0,0,.54,s),m(.84,.54,.54,J("#ff7a1a",{glow:1}),0,0,1.24,s),m(.88,.38,.38,J("#ffe854",{glow:1.3}),0,0,1.24,s),m(.42,.42,.64,J("#ffffff",{glow:1.5}),0,0,1.24,s)),e.weapon=s;const a=Q(-.1,.05,.05,e.handL);m(.08,.82,.64,t,0,0,0,a),m(.04,.32,.32,J("#ff7a1a",{glow:.4}),-.05,0,0,a);for(const[o,r]of[[.28,0],[-.28,0],[0,.22],[0,-.22]])m(.04,.08,.08,"#ffd93b",-.05,o,r,a);return e.shield=a,e}function Vm(i,t,e,n){ho(i,t,e,n),i.armL.rotation.x=-.6}function Gm(i,t,e){i.rig.rotation.y=0,i.armL.rotation.x=-1.5,i.armR.rotation.x=-1.5,i.armR.rotation.z=e<.5?In(0,-.5,e/.5):In(-.5,0,(e-.5)/.5)}const Mn=[{id:"knight",name:"Star Knight",weapon:"Iron Sword",desc:"Brave sword slashes that sparkle!",superName:"Star Blade Nova",superType:"nova",style:"melee",speed:6,range:2.5,arc:2.3,dmg:[13,13,24],times:[.32,.32,.46],color:"#3f7fe0",build:Nm,pose:ho,tiers:[{name:"Iron Sword",cost:0,dmgMult:1,rangeBonus:0,perk:"Starter broadsword"},{name:"Crystal Claymore",cost:100,dmgMult:1.28,rangeBonus:.45,perk:"+28% DMG · Longer blade"},{name:"Solar Excalibur",cost:250,dmgMult:1.6,rangeBonus:.7,special:"solarWave",perk:"+60% DMG · Golden slash wave!"}]},{id:"ranger",name:"Forest Ranger",weapon:"Shortbow",desc:"Zips arrows from far away!",superName:"Arrow Rain",superType:"rain",style:"ranged",proj:"arrow",speed:6.4,range:14,dmg:[11,11,9],times:[.28,.28,.42],color:"#3f9a3a",build:zm,pose:Gm,tiers:[{name:"Shortbow",cost:0,dmgMult:1,rangeBonus:0,perk:"Starter bow"},{name:"Emerald Longbow",cost:100,dmgMult:1.28,rangeBonus:2,perk:"+28% DMG · Faster arrows"},{name:"Starlight Multi-Bow",cost:250,dmgMult:1.5,rangeBonus:3,special:"doubleArrow",perk:"+50% DMG · Double arrows!"}]},{id:"ninja",name:"Turbo Ninja",weapon:"Twin Daggers",desc:"Super-fast double dagger combos!",superName:"Shadow Dash Flurry",superType:"dash",style:"melee",speed:7,range:2.1,arc:2.2,dmg:[8,8,9,16],times:[.18,.18,.18,.36],color:"#7a4fd0",build:km,pose:Fm,tiers:[{name:"Twin Daggers",cost:0,dmgMult:1,rangeBonus:0,perk:"Fast dual daggers"},{name:"Neon Plasma Blades",cost:100,dmgMult:1.28,rangeBonus:.4,perk:"+28% DMG · Wider plasma cuts"},{name:"Lightning Katanas",cost:250,dmgMult:1.6,rangeBonus:.65,special:"chainSpark",perk:"+60% DMG · Chain lightning sparks!"}]},{id:"gadget",name:"Gadget Girl",tag:"The Little Girl",weapon:"Starter Wrench",desc:"Bonks baddies with her giant wrench!",superName:"Whirlwind Wrench Spin",superType:"spin",style:"melee",speed:6.2,range:2.4,arc:2.5,dmg:[12,12,22],times:[.3,.3,.45],color:"#e07a3a",build:Um,pose:ho,tiers:[{name:"Starter Wrench",cost:0,dmgMult:1,rangeBonus:0,perk:"Trusty mechanical wrench"},{name:"Turbo Gear-Wrench",cost:100,dmgMult:1.28,rangeBonus:.55,arcBonus:.55,perk:"+28% DMG · Wider swing!"},{name:"Mega Thunder-Spanner",cost:250,dmgMult:1.6,rangeBonus:.75,arcBonus:.65,special:"electricWave",perk:"+60% DMG · Electric spark wave on 3rd hit!"}]},{id:"mage",name:"Ember Mage",weapon:"Amber Staff",desc:"Casts bouncy fire bolts!",superName:"Meteor Sparkle",superType:"meteor",style:"ranged",proj:"firebolt",speed:5.8,range:14,dmg:[14,14,10],times:[.36,.36,.5],color:"#9a4fd0",build:Bm,pose:Om,tiers:[{name:"Amber Staff",cost:0,dmgMult:1,rangeBonus:0,perk:"Starter fire staff"},{name:"Sapphire Crystal Staff",cost:100,dmgMult:1.28,rangeBonus:2,perk:"+28% DMG · Bigger magic splash"},{name:"Rainbow Prism Wand",cost:250,dmgMult:1.58,rangeBonus:3,special:"homingStars",perk:"+58% DMG · Homing rainbow stars!"}]},{id:"paladin",name:"Sun Paladin",weapon:"Bronze Mallet",desc:"Tough golden tank. Big BONKS!",superName:"Sun Shield Slam",superType:"shield",style:"melee",speed:5.6,range:2.6,arc:2.5,armor:.7,dmg:[16,16,30],times:[.4,.4,.55],color:"#e8b830",build:Hm,pose:Vm,tiers:[{name:"Bronze Mallet",cost:0,dmgMult:1,rangeBonus:0,perk:"Sturdy hammer & shield"},{name:"Golden War-Hammer",cost:100,dmgMult:1.28,rangeBonus:.45,perk:"+28% DMG · Heavy golden strikes"},{name:"Comet Smasher",cost:250,dmgMult:1.6,rangeBonus:.65,special:"cometRing",perk:"+60% DMG · Mini AoE shockwave ring!"}]}];function ih(i,t,e,n,s,a){const o=[];for(const[r,l]of[[-e,n],[e,n],[-e,-n],[e,-n]]){const c=Q(r,t,l,i);m(.15,t,.15,s,0,-t/2,0,c),a&&m(.16,.06,.18,a,0,-t+.03,.01,c),o.push(c)}return o}function sh(i,t,e){const n=e?Math.sin(t*14)*.7:0;i.legs[0].rotation.x=n,i.legs[3].rotation.x=n,i.legs[1].rotation.x=-n,i.legs[2].rotation.x=-n,i.rig.position.y=e?Math.abs(Math.sin(t*14))*.05:0,i.tail&&(i.tail.rotation.y=Math.sin(t*(e?16:7))*.5),i.head&&(i.head.rotation.x=Math.sin(t*2)*.05)}function Wm(){const i=new It,t=Q(0,0,0,i),e=.28,n="#d9a04a";m(.5,.42,.8,n,0,e+.2,0,t),m(.4,.06,.6,"#f0d090",0,e,.02,t);const s=ih(t,e,.16,.26,n,"#f0d090"),a=Q(0,e+.32,.4,t),o=.5;m(o,o,o,n,0,o/2,.05,a);const r=Q(0,0,.05,a);sn(r,o,{mouth:"none",eyeY:.62,pupil:"#2a1a0a"}),m(.26,.18,.16,"#f0d090",0,.15,o/2+.12,a),m(.12,.08,.06,"#2a1a1a",0,.22,o/2+.21,a),m(.1,.1,.04,"#ff7a9a",.02,.04,o/2+.17,a);for(const f of[-1,1]){const d=m(.12,.26,.14,"#9a6430",f*.3,o*.62,.02,a);d.rotation.z=f*.25}m(.52,.08,.3,"#e03a3a",0,.02,.05,a),m(.08,.08,.04,J("#ffd447",{glow:.3}),0,-.04,.22,a);const l=Q(0,e+.36,-.38,t),c=m(.1,.1,.34,n,0,.1,-.12,l);c.rotation.x=.8;const h={root:i,rig:t,legs:s,head:a,tail:l};return h.anim=(f,d)=>sh(h,f,d),h}function Xm(){const i=new It,t=Q(0,0,0,i),e=.26,n="#f0a040",s="#c8742a";m(.42,.36,.7,n,0,e+.18,0,t);for(const f of[-.2,0,.2])m(.44,.06,.08,s,0,e+.34,f,t);m(.34,.05,.5,"#fbe0b8",0,e,.02,t);const a=ih(t,e,.13,.22,n,"#fbe0b8"),o=Q(0,e+.28,.34,t),r=.48;m(r,r,r,n,0,r/2,.04,o);const l=Q(0,0,.04,o);sn(l,r,{mouth:"o",mouthY:.22,pupil:"#2a5a1a",eyeTall:.3}),m(.08,.06,.04,"#ff7a9a",0,r*.36,r/2+.06,o);for(const f of[-1,1])m(.14,.16,.1,n,f*.15,r+.06,.02,o),m(.07,.08,.04,"#ffb0c0",f*.15,r+.04,.08,o),m(.16,.02,.02,"#ffffff",f*.3,r*.32,r/2+.06,o);m(.46,.07,.3,"#3a7ae0",0,.02,.04,o),m(.12,.12,.04,J("#ffd93b",{glow:.6}),0,-.06,.2,o);const c=Q(0,e+.3,-.34,t);m(.1,.1,.24,n,0,.05,-.1,c),m(.1,.32,.1,n,0,.26,-.2,c),m(.11,.12,.11,s,0,.44,-.2,c);const h={root:i,rig:t,legs:a,head:o,tail:c};return h.anim=(f,d)=>sh(h,f,d),h}function Ym(){const i=new It,t="#8d9289",e="#5aa03a",n=un({skin:t,shirt:"#7d8279",pants:"#6f746b",shoes:"#5f645b",hands:"#9aa096",headSize:.62,legH:.38,bodyH:.58,bodyW:.86,limbW:.32,face:{glowEyes:"#5ff2d0",mouth:"none"}});m(.7,.12,.66,e,0,.62,0,n.head),m(.3,.2,.08,e,-.1,.3,.22,n.body),m(.36,.14,.38,e,0,.02,0,n.armL),m(.12,.16,.06,"#e85a8a",.12,.7,.2,n.head),n.root.scale.setScalar(.68),i.add(n.root);const s={root:i,rig:n.rig,h:n};return s.anim=(a,o)=>Gn(n,a*.8,o,{lockArms:s.lockArms}),s}function qm(){const i=new It,t=Q(0,.55,0,i),e=Q(0,0,0,t);m(.62,.5,.62,J("#ff7a1a",{glow:.9}),0,.25,0,e),m(.46,.34,.46,J("#ffae2a",{glow:1}),0,.64,-.02,e),m(.28,.28,.28,J("#ffe060",{glow:1.1}),.04,.92,-.04,e);const n=m(.16,.22,.16,J("#ffe060",{glow:1.1}),-.18,.84,.05,e),s=m(.14,.2,.14,J("#ff9a2a",{glow:1}),.22,.74,-.1,e);m(.4,.14,.4,J("#ff4a1a",{glow:.8}),0,-.05,0,e);const a=Q(0,0,0,e);sn(a,.62,{pupil:"#4a1400",blushColor:"#ff3a3a",eyeY:.48,mouthY:.2});const o={root:i,rig:t,core:e,tongues:[n,s],fly:!0};return o.anim=r=>{t.position.y=.55+Math.sin(r*3)*.12,e.scale.set(1+Math.sin(r*12)*.04,1+Math.sin(r*9)*.06,1+Math.sin(r*12)*.04),n.position.y=.84+Math.sin(r*10)*.06,s.position.y=.74+Math.sin(r*11+1)*.06},o}function Zm(){const i=new It,t=Q(0,0,0,i),e="#2a2d3e",n=Q(0,.1,0,t);m(.56,.62,.5,e,0,.31,0,n),m(.42,.5,.05,"#f4f6fa",0,.28,.26,n);const s=Q(0,.72,.02,t),a=.5;m(a,a,a,e,0,a/2,0,s),m(a*.8,a*.55,.03,"#f4f6fa",0,a*.45,a/2+.002,s),sn(s,a,{mouth:"none",eyeY:.55,pupil:"#1a2a4a"}),m(.18,.1,.16,"#ff9a1a",0,a*.3,a/2+.08,s),m(.6,.1,.54,J("#3ab0ff"),0,0,0,s),m(.12,.3,.06,"#3ab0ff",.18,-.14,.27,s);const o=[];for(const h of[-1,1]){const f=Q(h*.3,.62,0,t);m(.08,.4,.24,e,h*.03,-.18,0,f),f.rotation.z=h*.2,o.push(f)}const r=[];for(const h of[-1,1])r.push(m(.18,.08,.22,"#ff9a1a",h*.14,.04,.08,t));const l=m(.18,.18,.18,"#ffffff",.04,-.4,.06,o[1]),c={root:i,rig:t,head:s,flippers:o,body:n,ball:l};return c.anim=(h,f)=>{const d=f?Math.sin(h*14):0;t.rotation.z=d*.12,t.position.y=f?Math.abs(d)*.04:0,o[0].rotation.z=-.2-(f?Math.abs(d)*.5:Math.sin(h*2)*.05),o[1].rotation.z=.2+(f?Math.abs(d)*.5:Math.sin(h*2)*.05)},c}function jm(){const i=new It,t=Q(0,.45,0,i),e="#4fbf5a",n="#d4f08a";m(.48,.44,.66,e,0,.22,0,t),m(.36,.3,.05,n,0,.18,.33,t);for(const f of[-.2,.05])m(.1,.1,.12,"#ff9a3a",0,.48,f,t);const s=[];for(const[f,d]of[[-.16,.18],[.16,.18],[-.16,-.18],[.16,-.18]]){const u=Q(f,.04,d,t);m(.14,.22,.14,e,0,-.1,0,u),s.push(u)}const a=Q(0,.36,.34,t),o=.5;m(o,o,o,e,0,o/2,.02,a);const r=Q(0,0,.02,a);sn(r,o,{mouth:"smile",eyeY:.6,mouthY:.18,pupil:"#2a4a0a"}),m(.3,.16,.14,e,0,.12,o/2+.08,a);for(const f of[-1,1]){m(.04,.04,.02,"#1a3a1a",f*.07,.16,o/2+.16,a);const d=m(.08,.2,.08,"#fff2c8",f*.14,o+.08,-.06,a);d.rotation.x=-.4}const l=[];for(const f of[-1,1]){const d=Q(f*.22,.42,-.02,t);m(.5,.05,.36,"#3a9a4a",f*.25,0,0,d),m(.4,.04,.28,"#8ae07a",f*.3,-.03,-.04,d),l.push(d)}const c=Q(0,.2,-.32,t);m(.2,.2,.3,e,0,0,-.12,c),m(.14,.14,.26,e,0,.06,-.36,c),m(.12,.12,.08,"#ff9a3a",0,.1,-.52,c);const h={root:i,rig:t,head:a,wings:l,tail:c,legs:s,fly:!0};return h.anim=f=>{t.position.y=.55+Math.sin(f*4)*.1,l[0].rotation.z=.3+Math.sin(f*16)*.6,l[1].rotation.z=-.3-Math.sin(f*16)*.6,c.rotation.y=Math.sin(f*5)*.4;for(const d of s)d.rotation.x=.3},h}const Mi=[{id:"dog",name:"Loyal Dog",desc:"Lunge bite with big knockback!",attack:"lunge",range:1.5,cd:1,dmg:10,speed:7.5,power:"Rapid lunges",colors:["#d9a04a","#f0d090"],build:Wm},{id:"cat",name:"Star Cat",desc:"Pounces for lucky critical hits!",attack:"pounce",range:1.4,cd:.9,dmg:8,speed:8,power:"Every hit crits",colors:["#f0a040","#fbe0b8"],build:Xm},{id:"golem",name:"Mini Golem",desc:"Ground THUMP hits everyone nearby!",attack:"thump",range:1.8,cd:1.6,dmg:9,speed:5.5,power:"Mega thump",colors:["#8d9289","#5aa03a"],build:Ym},{id:"wisp",name:"Blaze Wisp",desc:"Throws flame orbs from range!",attack:"orb",range:7,cd:1.2,dmg:9,speed:6.5,power:"Triple orbs",colors:["#ff7a1a","#ffe060"],build:qm},{id:"penguin",name:"Frost Penguin",desc:"Snowballs slow enemies down!",attack:"snowball",range:7,cd:1.1,dmg:6,speed:6,power:"Freeze blast",colors:["#ffffff","#3ab0ff"],build:Zm},{id:"dragon",name:"Baby Dragon",desc:"Short rainbow breath cone!",attack:"breath",range:3.2,cd:1.8,dmg:3,speed:7,power:"Mega rainbow",colors:["#4fbf5a","#d4f08a"],build:jm}];function De(i,t,e){const n=Math.sin(i*12.9898+t*78.233+e*37.719)*43758.5453;return n-Math.floor(n)}const Ta=new ie,rc=new ds,oc=new S,lc=new S;function $i(i,{castShadow:t=!1,receiveShadow:e=!0}={}){var a;const n={};for(const o of i)(n[a=o.t]||(n[a]=[])).push(o);const s=new It;for(const[o,r]of Object.entries(n)){const l=o==="grass"?Im():xt(o),c=new Ao(Uo(1,1,1),l,r.length);r.forEach((h,f)=>{Ta.makeTranslation(h.x,h.y,h.z),c.setMatrixAt(f,Ta)}),c.castShadow=t,c.receiveShadow=e,s.add(c)}return s}function ah(i,{castShadow:t=!1}={}){const e=new Da({color:16777215}),n=new Ao(Uo(1,1,1),e,Math.max(1,i.length)),s=new Ht;return i.forEach((a,o)=>{lc.set(a.x,a.y,a.z),rc.setFromEuler(new fn(0,a.ry||0,0)),oc.set(a.sx,a.sy,a.sz),Ta.compose(lc,rc,oc),n.setMatrixAt(o,Ta),n.setColorAt(o,s.set(a.c))}),n.castShadow=t,n.receiveShadow=!0,n}function No(i=!1){const t=new It;i?(m(.7,1.2,.7,xt("stoneBrick"),0,.6,0,t),m(.85,.2,.85,xt("mossStone"),0,1.3,0,t)):(m(.2,1.3,.2,xt("wood"),0,.65,0,t),m(.34,.2,.34,"#4a3a2a",0,1.35,0,t));const n=Q(0,1.6,0,t),s=m(i?.4:.26,i?.4:.3,i?.4:.26,J("#ff8a1a",{glow:1.2,flat:!0}),0,0,0,n),a=m(i?.24:.14,i?.3:.2,i?.24:.14,J("#ffe060",{glow:1.3,flat:!0}),0,i?.22:.15,0,n);return s.castShadow=a.castShadow=!1,{group:t,flame:n}}function cc(i,t=1){const e=new It,n=2.6+Math.floor(i()*2)*.6;m(.7,n,.7,xt("wood"),0,n/2,0,e);const s=xt("leaves");m(2.8,1.6,2.8,s,0,n+.3,0,e),m(2,1,2,s,0,n+1.4,0,e),m(1,.7,1,s,.3,n+2.1,-.2,e);for(let a=0;a<4;a++){const o=i()*Math.PI*2;m(.8,.8,.8,s,Math.cos(o)*1.4,n+i()*.8,Math.sin(o)*1.4,e)}return i()<.5&&m(.25,.25,.25,"#ff4a5a",1.2,n-.2,.9,e),e.scale.setScalar(t),e}function zo(i){const t=new It,e=J("#ffffff",{flat:!0}),n=3+Math.floor(i()*4);for(let s=0;s<n;s++){const a=2+i()*3,o=1.5+i()*2.5,r=m(a,.8+i()*.8,o,e,(s-n/2)*1.6+i(),i()*.6,i()*1.5-.75,t);r.castShadow=!1}return t}function $m(){const i=new It,t=xt("gold");m(2.4,1.2,1.5,t,0,.6,0,i);for(const s of[-.8,.8])m(.22,1.26,1.56,"#8a5a2a",s,.6,0,i);m(2.46,.14,1.56,"#8a5a2a",0,.1,0,i);const e=Q(0,1.2,-.75,i);m(2.4,.55,1.5,t,0,.27,.75,e),m(2,.25,1.2,t,0,.62,.75,e);for(const s of[-.8,.8])m(.22,.86,1.56,"#8a5a2a",s,.4,.75,e);m(.4,.46,.14,"#e6ebef",0,-.05,1.52,e),m(.18,.18,.06,J("#ff3b5c",{glow:.8}),0,-.05,1.6,e);const n=m(2.2,.1,1.3,J("#fff2a0",{glow:2,flat:!0}),0,1.15,0,i);return n.visible=!1,{group:i,lid:e,glow:n}}function ko(i,t,e="#cfeaff",n=45,s=110){i.background=t,i.fog=new Eo(e,n,s)}function Km(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}function Jm(i){const e=new ci(128,128),n=new Ge(34,1,.1,30),s=new To;s.add(new Ia("#ffffff","#8ab0d0",1.6));const a=new Ua("#fff4d8",2);a.position.set(3,5,6),s.add(a);const o=document.createElement("canvas");o.width=o.height=128;const r=o.getContext("2d"),l=new Uint8Array(16384*4),c={};function h(f,d,u,_,x){s.background=new Ht(u),s.add(d),n.position.set(..._),n.lookAt(...x),i.setRenderTarget(e),i.render(s,n),i.readRenderTargetPixels(e,0,0,128,128,l),i.setRenderTarget(null),s.remove(d);const g=r.createImageData(128,128);for(let p=0;p<128;p++){const A=(127-p)*128*4,C=p*128*4;g.data.set(l.subarray(A,A+512),C)}r.putImageData(g,0,0),c[f]=o.toDataURL("image/png")}for(const f of Mn){const d=f.build();d.root.rotation.y=.25,h("hero:"+f.id,d.root,"#5eb8ff",[0,1.85,2.9],[0,1.48,0])}for(const f of Mi){const d=f.build();d.root.rotation.y=.35;const u=f.id==="wisp"||f.id==="dragon"?.9:.62;h("pet:"+f.id,d.root,"#ffd98a",[0,u+.55,2.35],[0,u,0])}return e.dispose(),c}class Qm{constructor(t,e,n){this.canvas=t,this.portraits=e,this.onStart=n,this.heroIdx=3,this.petIdx=0,this.islandId=1,this.time=0,this.active=!1,this.scene=new To,ko(this.scene,Io("#49a8ff","#dff4ff"),"#cfeaff",30,85),this.camera=new Ge(38,window.innerWidth/window.innerHeight,.5,120),this.camera.position.set(0,5.4,15.6),this.camera.lookAt(0,1.2,.3),this.scene.add(new Ia("#e4f5ff","#6a8a4a",1.45));const s=new Ua("#fff2d6",2.2);s.position.set(-8,16,12),s.castShadow=!0,s.shadow.mapSize.set(1024,1024);const a=s.shadow.camera;a.left=-14,a.right=14,a.top=12,a.bottom=-12,s.shadow.bias=-.001,this.scene.add(s),this.stage=new It,this.scene.add(this.stage),this._buildStage(),this._buildRoster(),this._bindUI(),this._updateSelection(!1)}_buildStage(){const t=Km(777),e=[];for(let s=-8;s<=8;s++)for(let a=-3;a<=0;a++){const o=Math.abs(s)===8;e.push({x:s,y:.5,z:a,t:o?"grass":a===0?"stoneBrick":"path"}),e.push({x:s,y:-.5,z:a,t:o?"dirt":"stoneBrick"}),Math.abs(s)<=7&&e.push({x:s,y:-1.5,z:a,t:"dirt"}),Math.abs(s)<=6&&a>=-2&&e.push({x:s,y:-2.5,z:a,t:"stone"}),Math.abs(s)<=4&&a===-1&&e.push({x:s,y:-3.5,z:a,t:"stone"})}for(let s=-7;s<=7;s++)for(let a=1;a<=4;a++){if(Math.abs(s)===7&&a===4)continue;const o=Math.abs(s)>=6||a===4;e.push({x:s,y:-.5,z:a,t:o?"grass":"mossStone"}),Math.abs(s)<=6&&a<=3&&e.push({x:s,y:-1.5,z:a,t:"dirt"}),Math.abs(s)<=5&&a<=2&&e.push({x:s,y:-2.5,z:a,t:"stone"})}this.stage.add($i(e,{castShadow:!1,receiveShadow:!0})),this.torches=[];for(const s of[-1,1]){const a=No(!0);a.group.position.set(s*7.8,1,.2),this.stage.add(a.group),this.torches.push({flame:a.flame,seed:s*3.1})}this.floaters=[];const n=[[-6.5,4.4,-1.5,"star"],[6.5,4.1,-1.2,"star"],[-7.2,2.8,.2,"heart"],[7.2,3,.4,"heart"],[-3.5,4.6,-2,"heart"],[4.2,4.8,-1.8,"star"]];for(const[s,a,o,r]of n){const l=new Os({map:Do(r),transparent:!0}),c=new Pa(l);c.position.set(s,a,o),c.scale.setScalar(.55),this.stage.add(c),this.floaters.push({sp:c,baseY:a,phase:s+o})}this.clouds=[];for(let s=0;s<10;s++){const a=zo(t);a.position.set((t()-.5)*44,1+t()*8,-10-t()*18),a.userData.speed=.35+t()*.45,this.scene.add(a),this.clouds.push(a)}}_buildRoster(){this.heroSlots=[],this.petSlots=[],this.pickables=[];const t=2.4;Mn.forEach((s,a)=>{const o=(a-(Mn.length-1)/2)*t,r=-1.45,l=1,c=new It;c.position.set(o,l,r),m(1.5,.22,1.5,xt("stoneBrick"),0,.11,0,c);const h=new oe({color:"#ffd93b",transparent:!0,opacity:0,side:me}),f=new Gt(new nn(.85,1.06,28),h);f.rotation.x=-Math.PI/2,f.position.y=.24,c.add(f),this.stage.add(c);const d=s.build(Ee.getWeaponTier(s.id));d.root.position.set(o,l+.22,r),this.stage.add(d.root);const u=new Gt(new We(1.7,2.7,1.7),new oe({visible:!1}));u.position.set(o,l+1.35,r),u.userData={row:"hero",index:a},this.stage.add(u),this.pickables.push(u),this.heroSlots.push({def:s,model:d,ped:c,ring:f,ringMat:h,baseY:l+.22,x:o,z:r})});const e=2.15,n=["#e0c286","#f2a944","#9aa096","#ff8a3a","#bfe8ff","#7ac74f"];Mi.forEach((s,a)=>{const o=(a-(Mi.length-1)/2)*e,r=2.35,l=0,c=new It;c.position.set(o,l,r),m(1.4,.26,1.4,J(n[a]),0,.13,0,c);const h=new oe({color:"#6be4ff",transparent:!0,opacity:0,side:me}),f=new Gt(new nn(.76,.96,28),h);f.rotation.x=-Math.PI/2,f.position.y=.28,c.add(f),this.stage.add(c);const d=s.build();d.root.position.set(o,l+.26,r),this.stage.add(d.root);const u=new Gt(new We(1.5,1.9,1.5),new oe({visible:!1}));u.position.set(o,l+.95,r),u.userData={row:"pet",index:a},this.stage.add(u),this.pickables.push(u),this.petSlots.push({def:s,model:d,ped:c,ring:f,ringMat:h,baseY:l+.26,x:o,z:r})}),this.heroGlow=new Jl("#ffe79a",10,6),this.stage.add(this.heroGlow),this.petGlow=new Jl("#8ceaff",8,5),this.stage.add(this.petGlow)}_bindUI(){this.ui=document.getElementById("select-ui"),this.labelsEl=document.getElementById("select-labels"),this.heroCard=document.getElementById("hero-card"),this.petCard=document.getElementById("pet-card"),this.startBtn=document.getElementById("start-btn"),this.labelsEl.innerHTML="",this.labelEls=[];for(const[t,e]of[["hero",this.heroSlots],["pet",this.petSlots]])e.forEach((n,s)=>{const a=document.createElement("button");a.className="stage-tag",a.type="button",a.innerHTML=`<span>${n.def.name}</span>${n.def.tag?`<small>(${n.def.tag})</small>`:""}`,a.addEventListener("click",()=>{at.unlock(),t==="hero"?this.heroIdx=s:this.petIdx=s,this._updateSelection(!0)}),this.labelsEl.appendChild(a),this.labelEls.push({el:a,row:t,idx:s,slot:n})});this.ui.querySelectorAll(".arrow").forEach(t=>{t.addEventListener("click",()=>{at.unlock();const e=t.dataset.row,n=Number(t.dataset.dir);e==="hero"?this.heroIdx=(this.heroIdx+n+Mn.length)%Mn.length:this.petIdx=(this.petIdx+n+Mi.length)%Mi.length,this._updateSelection(!0)})}),this.islandPills=Array.from(document.querySelectorAll("#island-bar .island-pill")),this.islandPills.forEach(t=>{t.addEventListener("click",()=>{at.unlock();const e=Number(t.dataset.island);if(t.classList.contains("locked")){at.play("hurt"),t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake");return}this.setIsland(e,!0)})}),this.startBtn.addEventListener("click",()=>{at.unlock(),at.play("wave"),this.onStart(Mn[this.heroIdx],Mi[this.petIdx],this.islandId)}),this.raycaster=new th,this.pointer=new Nt,this._onPointerDown=t=>{if(!this.active)return;const e=this.canvas.getBoundingClientRect();this.pointer.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.raycaster.setFromCamera(this.pointer,this.camera);const n=this.raycaster.intersectObjects(this.pickables,!1);if(n.length>0){at.unlock();const{row:s,index:a}=n[0].object.userData;s==="hero"?this.heroIdx=a:this.petIdx=a,this._updateSelection(!0)}},this.canvas.addEventListener("pointerdown",this._onPointerDown)}_updateSelection(t=!0){t&&at.play("click");const e=Mn[this.heroIdx],n=Mi[this.petIdx];this.heroCard.querySelector(".pick-portrait").src=this.portraits["hero:"+e.id],this.heroCard.querySelector(".pick-name").textContent=e.name+(e.tag?` (${e.tag})`:""),this.heroCard.querySelector(".pick-desc").textContent=e.desc,this.heroCard.querySelector(".pick-super").textContent=`★ Super: ${e.superName}`,this.petCard.querySelector(".pick-portrait").src=this.portraits["pet:"+n.id],this.petCard.querySelector(".pick-name").textContent=n.name,this.petCard.querySelector(".pick-desc").textContent=n.desc,this.petCard.querySelector(".pick-super").textContent=`⚡ Boost: ${n.power}`;const s=this.heroSlots[this.heroIdx],a=this.petSlots[this.petIdx];this.heroGlow.position.set(s.x,s.baseY+1.8,s.z+.8),this.petGlow.position.set(a.x,a.baseY+1.2,a.z+.8);for(const o of this.labelEls){const r=o.row==="hero"&&o.idx===this.heroIdx||o.row==="pet"&&o.idx===this.petIdx;o.el.classList.toggle("selected",r)}}refreshHeroWeapon(t){const e=this.heroSlots.find(a=>a.def.id===t);if(!e)return;const n=e.model.root.rotation.y,s=e.model.root.scale.clone();this.stage.remove(e.model.root),e.model=e.def.build(Ee.getWeaponTier(t)),e.model.root.position.set(e.x,e.baseY,e.z),e.model.root.rotation.y=n,e.model.root.scale.copy(s),this.stage.add(e.model.root),this._updateSelection(!1)}get selectedHeroId(){return Mn[this.heroIdx].id}setIsland(t,e=!1){this.islandId=t,e&&at.play("click"),this.islandPills&&this.islandPills.forEach(n=>n.classList.toggle("active",Number(n.dataset.island)===t))}show(){this.active=!0,this.ui.classList.remove("hidden"),this.resize(window.innerWidth,window.innerHeight)}hide(){this.active=!1,this.ui.classList.add("hidden")}resize(t,e){const n=t/Math.max(1,e);this.camera.aspect=n;const s=n<1.15?1.15/Math.max(.5,n):1;this.camera.fov=Math.min(58,36+(s-1)*14),this.camDist=14.8*Math.min(1.55,.88+s*.16),this.camera.updateProjectionMatrix()}update(t){this.time+=t;const e=this.time,n=Math.sin(e*.35)*.14,s=this.camDist||15.2,a=this.camera.aspect<1.15?(this.heroSlots[this.heroIdx].x+this.petSlots[this.petIdx].x)*.32:0;this.panX=(this.panX??0)+(a-(this.panX??0))*Math.min(1,t*6),this.camera.position.set(this.panX+Math.sin(n)*s,5.1+Math.sin(e*.5)*.2,Math.cos(n)*s),this.camera.lookAt(this.panX,1.1,.25),this.heroSlots.forEach((c,h)=>{const f=h===this.heroIdx;Gn(c.model,e+h*.7,f),f?(c.model.root.rotation.y+=t*1.15,c.model.root.scale.lerp(new S(1.16,1.16,1.16),Math.min(1,t*8)),c.ringMat.opacity=.85+Math.sin(e*6)*.15,c.ring.rotation.z=e*1.2):(c.model.root.rotation.y+=(0-c.model.root.rotation.y)*Math.min(1,t*6),c.model.root.scale.lerp(new S(.95,.95,.95),Math.min(1,t*8)),c.ringMat.opacity=0)}),this.petSlots.forEach((c,h)=>{const f=h===this.petIdx;c.model.anim(e+h*.9,f),f?(c.model.root.rotation.y+=t*1.3,c.model.root.scale.lerp(new S(1.18,1.18,1.18),Math.min(1,t*8)),c.ringMat.opacity=.85+Math.sin(e*6)*.15,c.ring.rotation.z=-e*1.4):(c.model.root.rotation.y+=(0-c.model.root.rotation.y)*Math.min(1,t*6),c.model.root.scale.lerp(new S(.94,.94,.94),Math.min(1,t*8)),c.ringMat.opacity=0)});for(const c of this.torches){const h=1+Math.sin(e*14+c.seed)*.14;c.flame.scale.set(h,1+(h-1)*2,h)}for(const c of this.floaters)c.sp.position.y=c.baseY+Math.sin(e*2.3+c.phase)*.22;for(const c of this.clouds)c.position.x+=c.userData.speed*t,c.position.x>26&&(c.position.x=-26);const o=window.innerWidth,r=window.innerHeight,l=new S;for(const c of this.labelEls){const h=c.slot;l.set(h.x,h.baseY-.12,h.z+.82),l.project(this.camera);const f=(l.x*.5+.5)*o,d=(-l.y*.5+.5)*r;c.el.style.transform=`translate(-50%, -50%) translate(${f.toFixed(1)}px, ${d.toFixed(1)}px)`}}}function tg(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}const qe={x:0,z:-3},Ie={x:0,z:-44},tn={x:0,z:-86};function Hn(i,t,e,n,s,a=0,o=1){const r=(i-e)/1.15,l=t-n,c=Math.atan2(l,r),h=s+2.2*Math.sin(c*3+o)+1.2*Math.sin(c*5+o*2)-a;return Math.hypot(r,l)<h}function hc(i,t){return Math.abs(i)<=3&&t>=12&&t<=22}function eg(i,t){return Math.abs(i)<=4&&t<=-18&&t>=-30}function ng(i,t){return Math.abs(i)<=4&&t<=-58&&t>=-71}function ig(i,{mobile:t=!1}={}){const e=tg(1337),n=new It;i.add(n),ko(i,Io("#4fa8ff","#dff4ff"),"#d6efff",75,195);const s=new Ia("#d8f0ff","#6a8a4a",1.45);i.add(s);const a=new Ua("#fff1d6",2.4);a.position.set(-14,30,12),a.target.position.set(0,0,-2),a.castShadow=!0,a.shadow.mapSize.set(t?1024:2048,t?1024:2048);const o=a.shadow.camera;o.left=-32,o.right=32,o.top=32,o.bottom=-32,o.near=1,o.far=90,a.shadow.bias=-8e-4,a.shadow.normalBias=.03,i.add(a,a.target);const r=new Set,l=new Set,c=[],h=[],f=(E,U)=>E+","+U;for(let E=-28;E<=28;E++)for(let U=-108;U<=24;U++){const W=Hn(E,U,qe.x,qe.z,19,0,1),K=Hn(E,U,Ie.x,Ie.z,17.5,0,2.7),rt=Hn(E,U,tn.x,tn.z,18.5,0,4.3),Lt=hc(E,U),j=eg(E,U),tt=ng(E,U);if(!W&&!K&&!rt&&!Lt&&!j&&!tt)continue;r.add(f(E,U));const ct=Math.hypot(E-qe.x,U-qe.z),ht=Math.hypot(E-Ie.x,U-Ie.z),wt=Math.hypot(E-tn.x,U-tn.z);let Rt="grass";const Vt=j||tt||Lt||ct<9||ht<9.5||wt<11.2||Math.abs(E)<=2&&U<=22&&U>=-98||Math.abs(U-qe.z)<=1&&Math.abs(E)<16||Math.abs(U-Ie.z)<=1&&Math.abs(E)<15||Math.abs(U-tn.z)<=1&&Math.abs(E)<16;j||tt?(Rt=Math.abs(E)===4?"stoneBrick":De(E,2,U)<.25?"mossStone":"path",l.add(f(E,U))):Vt&&De(E,0,U)>.05&&(rt&&Math.abs(wt-9.8)<.95?Rt="gold":K&&Math.abs(ht-8.2)<.85?Rt="metal":Rt=De(E,1,U)<.28?"mossStone":"path",l.add(f(E,U))),c.push({x:E,y:-.5,z:U,t:Rt});const ce=W||K||rt,Xt=ce?7:2;for(let Wt=1;Wt<=Xt;Wt++){let k=!1;if(W?k=Hn(E,U,qe.x,qe.z,19,Wt*2.5+De(E,Wt,U)*1.6,1):K?k=Hn(E,U,Ie.x,Ie.z,17.5,Wt*2.5+De(E,Wt,U)*1.6,2.7):rt?k=Hn(E,U,tn.x,tn.z,18.5,Wt*2.5+De(E,Wt,U)*1.6,4.3):k=Wt<=(j||tt?1:2),!k)break;const Xe=j||tt?"stoneBrick":Wt===1||Wt<4&&De(E,Wt,U)<.5?"dirt":"stone";c.push({x:E,y:-.5-Wt,z:U,t:Xe})}if(ce&&De(E,5,U)<.14&&(W&&!Hn(E,U,qe.x,qe.z,19,1.4,1)||K&&!Hn(E,U,Ie.x,Ie.z,17.5,1.4,2.7)||rt&&!Hn(E,U,tn.x,tn.z,18.5,1.4,4.3))){const k=1.4+De(E,6,U)*3.2;h.push({x:E,y:-1-k/2,z:U,sx:.16,sy:k,sz:.16,c:"#3f8a2f"})}}n.add($i(c));const d=[],u=[];for(let E=0;E<8;E++){const U=E/8*Math.PI*2+.39,W=Math.round(qe.x+Math.cos(U)*12.2),K=Math.round(qe.z+Math.sin(U)*12.2);if(Math.abs(W)<=4||Math.abs(K-qe.z)<=2)continue;const rt=1+Math.floor(De(E,2,3)*3);for(let Lt=0;Lt<rt;Lt++)u.push({x:W,y:.5+Lt,z:K,t:Lt===rt-1?"mossStone":"stoneBrick"});d.push({x:W,z:K,r:.72})}for(const E of[-3,3]){for(let U=0;U<4;U++)u.push({x:E,y:.5+U,z:17,t:U===1?"mossStone":"stoneBrick"});d.push({x:E,z:17,r:.7})}for(let E=-3;E<=3;E++)u.push({x:E,y:4.5,z:17,t:"stoneBrick"});m(2,1.1,.06,"#d65a1e",0,3.4,17.45,n).castShadow=!1,m(.6,.6,.07,"#f4b956",0,3.45,17.47,n).castShadow=!1;for(const E of[-20,-28,-60,-68])for(const U of[-4,4])u.push({x:U,y:.5,z:E,t:"stoneBrick"}),u.push({x:U,y:1.5,z:E,t:E<-50?"gold":"mossStone"}),d.push({x:U,z:E,r:.6});for(const[E,U]of[[-30,"#3668c4"],[-71,"#6a38b8"]]){for(const W of[-4,4]){for(let K=0;K<4;K++)u.push({x:W,y:.5+K,z:E,t:K===3?"gold":"stoneBrick"});d.push({x:W,z:E,r:.7})}for(let W=-4;W<=4;W++)u.push({x:W,y:4.5,z:E,t:E<-50?"gold":"stoneBrick"});m(2.4,1.2,.08,U,0,3.4,E+.45,n).castShadow=!1,m(.7,.7,.1,"#ffd93b",0,3.45,E+.48,n).castShadow=!1}for(let E=0;E<8;E++){const U=E/8*Math.PI*2+.39,W=Math.round(Ie.x+Math.cos(U)*12.2),K=Math.round(Ie.z+Math.sin(U)*12.2);if(!(Math.abs(W)<=4||Math.abs(K-Ie.z)<=2)){for(let rt=0;rt<2;rt++)u.push({x:W,y:.5+rt,z:K,t:rt===1?"metal":"stoneBrick"});d.push({x:W,z:K,r:.72})}}const _=[];for(const[E,U,W]of[[-6,Ie.z-3.5,2],[6.2,Ie.z+3.5,1.8],[0,Ie.z,2.8]]){const K=new It;K.position.set(E,.03,U);for(let rt=0;rt<3;rt++){const Lt=m(W,.06,W,rt%2?"#b88830":"#d8a642",0,0,0,K);Lt.rotation.y=rt*Math.PI/6,Lt.castShadow=!1}m(W*.4,.08,W*.4,"#4a4e5a",0,.01,0,K).castShadow=!1,n.add(K),_.push(K)}for(let E=0;E<8;E++){const U=E/8*Math.PI*2+.39,W=Math.round(tn.x+Math.cos(U)*13.5),K=Math.round(tn.z+Math.sin(U)*13.5);if(!(Math.abs(W)<=4)){for(let rt=0;rt<3;rt++)u.push({x:W,y:.5+rt,z:K,t:rt===2?"gold":"stoneBrick"});d.push({x:W,z:K,r:.72})}}n.add($i(u,{castShadow:!0}));const x=[[-16,-9],[16,-9],[-14,9],[15,8],[-19,-2],[19,-3],[-12,13],[12,13],[-15,-38],[15,-38],[-16,-50],[16,-50],[-13,-34],[13,-54],[-17,-80],[17,-80],[-17,-92],[17,-92],[-10,-99],[10,-99],[0,-101]];for(const[E,U]of x){if(!r.has(f(E,U))||l.has(f(E,U)))continue;const W=cc(e,1+e()*.25);W.position.set(E,0,U),W.rotation.y=Math.floor(e()*4)*(Math.PI/2),n.add(W),d.push({x:E,z:U,r:.8})}const g=[],p=[[-3.5,13,!1],[3.5,13,!1],[-8.5,-11,!1],[8.5,-11,!1],[-9,4,!1],[9,4,!1],[-3.6,-24,!1],[3.6,-24,!1],[-9,-37,!0],[9,-37,!0],[-9,-51,!0],[9,-51,!0],[-3.6,-64,!1],[3.6,-64,!1],[-10,-77,!0],[10,-77,!0],[-10,-95,!0],[10,-95,!0]];for(const[E,U,W]of p){const K=No(W);K.group.position.set(E,0,U),n.add(K.group),d.push({x:E,z:U,r:W?.45:.32}),g.push({flame:K.flame,seed:e()*10})}const A=["#ff4f6b","#ffd93b","#ff8af0","#6bbcff","#ffffff","#ff9a3b"],C=(E,U)=>d.some(W=>Math.hypot(W.x-E,W.z-U)<W.r+.5);for(let E=0;E<1100;E++){const U=Math.round((e()-.5)*52),W=Math.round(-106+e()*128);if(!r.has(f(U,W))||l.has(f(U,W))||hc(U,W))continue;const K=U+(e()-.5)*.7,rt=W+(e()-.5)*.7;if(C(K,rt))continue;const Lt=e();if(Lt<.34){const j=A[Math.floor(e()*A.length)];h.push({x:K,y:.15,z:rt,sx:.06,sy:.3,sz:.06,c:"#3a8a2a"}),h.push({x:K,y:.34,z:rt,sx:.18,sy:.12,sz:.18,c:j,ry:e()}),h.push({x:K,y:.34,z:rt,sx:.08,sy:.13,sz:.08,c:"#ffe14d"})}else if(Lt<.9)for(let j=0;j<2;j++){const tt=.18+e()*.22;h.push({x:K+(e()-.5)*.28,y:tt/2,z:rt+(e()-.5)*.28,sx:.08,sy:tt,sz:.08,c:e()<.5?"#4caf3f":"#6fcf44"})}else h.push({x:K,y:.12,z:rt,sx:.08,sy:.24,sz:.08,c:"#f4efe1"}),h.push({x:K,y:.28,z:rt,sx:.28,sy:.12,sz:.28,c:"#e83a3a"})}n.add(ah(h));const w=[[-46,-6,-12],[48,-8,-42],[-45,-7,-76],[46,-5,-92],[0,-10,-128]];for(const[E,U,W]of w){const K=[];for(let j=-4;j<=4;j++)for(let tt=-4;tt<=4;tt++)if(!(Math.hypot(j,tt)>4.2)){K.push({x:j,y:-.5,z:tt,t:"grass"});for(let ct=1;ct<5;ct++)Math.hypot(j,tt)<4.2-ct&&K.push({x:j,y:-.5-ct,z:tt,t:ct===1?"dirt":"stone"})}const rt=$i(K,{receiveShadow:!1});rt.position.set(E,U,W);const Lt=cc(e,.95);Lt.position.set(1,0,-1),rt.add(Lt),n.add(rt)}const V=[];for(let E=0;E<24;E++){const U=zo(e);U.position.set((e()-.5)*110,-14+e()*8,-115+e()*140),U.userData.speed=.4+e()*.6,n.add(U),V.push(U)}const L=(E,U)=>r.has(f(Math.round(E),Math.round(U))),D=(E,U,W)=>{for(const K of d)if(Math.hypot(K.x-E,K.z-U)<K.r+W)return!0;return!1},N=(E,U,W=.4)=>L(E-W,U-W)&&L(E+W,U-W)&&L(E-W,U+W)&&L(E+W,U+W),b=E=>E.filter(([U,W])=>N(U,W,.7)&&!D(U,W,.7)).map(([U,W])=>new S(U,0,W)),M=[{name:"ZONE 1 · MOSSY RUINS",center:new S(qe.x,0,qe.z),checkpoint:new S(0,0,19),bossSpawn:new S(0,0,-6),spawns:b([[-9,-11],[9,-11],[-12,-3],[12,-3],[0,-13],[-10,4],[10,4],[-5,-9],[5,-9]])},{name:"ZONE 2 · CLOCKWORK COURTYARD",center:new S(Ie.x,0,Ie.z),checkpoint:new S(0,0,-25),bossSpawn:new S(0,0,-47),spawns:b([[-9,-39],[9,-39],[-11,-45],[11,-45],[-8,-51],[8,-51],[0,-52],[-6,-44],[6,-44]])},{name:"ZONE 3 · SUN CROWN ARENA",center:new S(tn.x,0,tn.z),checkpoint:new S(0,0,-65),bossSpawn:new S(0,0,-89),spawns:b([[-10,-81],[10,-81],[-12,-87],[12,-87],[-9,-93],[9,-93],[0,-94]])}],P=[{zMin:-31,zMax:-17,centerX:0},{zMin:-72,zMax:-57,centerX:0}];let X=!1;const R=new It;R.visible=!1;const I=[];for(let E=-104;E>=-118;E--)for(let U=-3;U<=3;U++)I.push({x:U,y:-.5,z:E,t:Math.abs(U)===3?"cyanCrystal":"mossyCrypt"});R.add($i(I));const H=new oe({color:"#4cf8ff",transparent:!0,opacity:.78,side:me}),O=new Gt(new nn(1.5,2.3,32),H);O.rotation.x=-Math.PI/2,O.position.set(0,.14,-115),R.add(O);for(const E of[-3,3])m(.9,3.6,.9,xt("mossyCrypt"),E,1.8,-116,R),m(.5,.8,.5,J("#4cf8ff",{glow:1.4}),E,4,-116,R);m(7.2,.9,.9,xt("mossyCrypt"),0,4,-116,R),n.add(R);const Z=()=>{if(!X){X=!0,R.visible=!0;for(let E=-104;E>=-118;E--)for(let U=-3;U<=3;U++)r.add(f(U,E))}};return{id:1,title:"ISLAND 1/6 - MOSSY RUINS",root:n,colliders:d,walkable:N,isLand:L,isWater:()=>!1,hitsCollider:D,entrance:M[0].checkpoint.clone(),zones:M,bridges:P,spawnPoints:M[0].spawns,bossSpawn:M[0].bossSpawn,chestPos:M[2].center.clone(),bounds:{minX:-28,maxX:28,minZ:-110,maxZ:26},unlockNextBridge:Z,isOnNextPortal:E=>X&&E.z<=-112&&Math.abs(E.x)<=3.5,update(E,U,W=null){X&&(O.rotation.z=U*1.4,O.scale.setScalar(1+Math.sin(U*5)*.12)),W&&(a.target.position.set(W.x,0,W.z),a.position.set(W.x-14,30,W.z+12),a.target.updateMatrixWorld());for(const K of g){const rt=1+Math.sin(U*13+K.seed)*.12+Math.sin(U*7.3+K.seed*2)*.08;K.flame.scale.set(rt,1+(rt-1)*2,rt)}for(let K=0;K<_.length;K++)_[K].rotation.y+=E*(K%2===0?.55:-.75);for(const K of V)K.position.x+=K.userData.speed*E,K.position.x>65&&(K.position.x=-65)}}}function sg(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}const Me={x:0,z:-4,r:20,seed:.6},Se={x:0,z:-53,r:19,seed:2.1},ge={x:0,z:-103,r:21,seed:4},Ps=[Me,Se,ge];function He(i,t,e,n=0){const s=(i-e.x)/1.12,a=t-e.z,o=Math.atan2(a,s),r=e.r+1.6*Math.sin(o*4+e.seed)+1*Math.cos(o*6-e.seed)-n;return Math.hypot(s,a)<r}function fc(i,t){return Math.abs(i)<=4&&t>=14&&t<=27}function ag(i,t){return Math.abs(i)<=4&&t<=-22&&t>=-36}function rg(i,t){return Math.abs(i)<=4&&t<=-70&&t>=-84}function dc(i,t){if(Math.abs(i)<=3)return!1;for(const e of Ps){if(!He(i,t,e,.8))continue;if(Math.hypot(i-e.x,t-e.z)<6.8)return!1;const s=t-e.z,a=Math.abs(s)<=2&&Math.abs(i)>=7,o=Math.abs(i+11)<=2&&Math.abs(s)<=13,r=Math.abs(i-11)<=2&&Math.abs(s)<=13;if(!a&&!o&&!r)continue;const l=Math.abs(i)%4===0&&Math.abs(s)<=1,c=Math.abs(s)%5===0&&(Math.abs(i+11)<=1||Math.abs(i-11)<=1);return!(l||c)}return!1}function uc(i,t=1){const e=new It,n=J("#4cf2ff",{glow:1.1}),s=J("#a8fcff",{glow:1.4}),a=4+Math.floor(i()*3);for(let o=0;o<a;o++){const r=o/a*Math.PI*2+i()*.4,l=(.9+i()*1.4)*t,c=(.28+i()*.22)*t,h=m(c,l,c,o%2===0?n:s,Math.cos(r)*.32*t,l*.45,Math.sin(r)*.32*t,e);h.rotation.z=-Math.cos(r)*(.18+i()*.2),h.rotation.x=Math.sin(r)*(.18+i()*.2),h.rotation.y=i()*Math.PI}return e}function pc(i=5,t=4,e=!1,n=!1){const s=new It,a=xt("cryptStone"),o=xt("mossyCrypt"),r=Math.floor(i/2);for(let l=0;l<t;l++)m(1,1,1,l%2===0?o:a,-r,.5+l,0,s),(!e||l<t-1)&&m(1,1,1,l%2===1?o:a,r,.5+l,0,s);for(let l=-r;l<=r;l++){if(e&&l>=r-1)continue;const c=n&&Math.abs(l)<=1?xt("cyanCrystal"):(l+r)%2===0?o:a;m(1,1,1,c,l,.5+t,0,s)}return m(.24,1.3,.16,"#4fa044",-r+.45,t-.5,.55,s),m(.22,.9,.16,"#5ab84c",-.4,t-.1,.55,s),s}function og(i,{mobile:t=!1}={}){const e=sg(2026),n=new It;i.add(n),ko(i,Io("#3b8ed6","#a8ebff"),"#9ce2fa",80,215);const s=new Ia("#c8f6ff","#3a6c68",1.45);i.add(s);const a=new Ua("#e8f8ff",2.25);a.position.set(-14,30,14),a.target.position.set(0,0,Me.z),a.castShadow=!0,a.shadow.mapSize.set(t?1024:2048,t?1024:2048);const o=a.shadow.camera;o.left=-34,o.right=34,o.top=34,o.bottom=-34,o.near=1,o.far=95,a.shadow.bias=-8e-4,a.shadow.normalBias=.03,i.add(a,a.target);const r=new Set,l=new Set,c=[],h=[],f=(R,I)=>R+","+I;for(let R=-26;R<=26;R++)for(let I=-128;I<=28;I++){const H=He(R,I,Me),O=He(R,I,Se),Z=He(R,I,ge),E=fc(R,I),U=ag(R,I),W=rg(R,I);if(!H&&!O&&!Z&&!E&&!U&&!W)continue;r.add(f(R,I));const K=E||U||W,rt=H||O||Z,Lt=rt&&!K&&dc(R,I);if(Lt)l.add(f(R,I)),c.push({x:R,y:-.78,z:I,t:"turquoiseWater"}),c.push({x:R,y:-1.5,z:I,t:"cryptStone"});else{const tt=Math.hypot(R-Me.x,I-Me.z),ct=Math.hypot(R-Se.x,I-Se.z),ht=Math.hypot(R-ge.x,I-ge.z);let wt="cryptStone";K?wt=Math.abs(R)===4?"mossyCrypt":Math.abs(R)===0&&Math.abs(I)%3===0?"cyanCrystal":"cryptStone":H&&Math.abs(tt-6.4)<.85||O&&Math.abs(ct-6.6)<.85||Z&&Math.abs(ht-8.2)<.95?wt=De(R,2,I)<.65?"cyanCrystal":"mossyCrypt":De(R,1,I)<.42?wt="mossyCrypt":(H&&!He(R,I,Me,2.2)||O&&!He(R,I,Se,2.2)||Z&&!He(R,I,ge,2.2))&&De(R,3,I)<.55&&(wt="grass"),c.push({x:R,y:-.5,z:I,t:wt})}const j=rt?5:2;for(let tt=Lt?2:1;tt<=j;tt++){let ct=!1;if(H?ct=He(R,I,Me,tt*3.4+De(R,tt,I)*1.4):O?ct=He(R,I,Se,tt*3.4+De(R,tt,I)*1.4):Z?ct=He(R,I,ge,tt*3.4+De(R,tt,I)*1.4):ct=tt<=1,!ct)break;c.push({x:R,y:-.5-tt,z:I,t:tt===1?"dirt":"cryptStone"})}if(rt&&De(R,5,I)<.13&&(H&&!He(R,I,Me,1.4)||O&&!He(R,I,Se,1.4)||Z&&!He(R,I,ge,1.4))){const ct=1.4+De(R,6,I)*3.2;h.push({x:R,y:-1-ct/2,z:I,sx:.16,sy:ct,sz:.16,c:"#3f8a42"})}}n.add($i(c));const d=[],u=new oe({color:"#54e8f8",transparent:!0,opacity:.78}),_=new oe({color:"#e0ffff",transparent:!0,opacity:.88}),x=[[-21.8,Me.z,4.2,0],[21.8,Me.z,4.2,0],[-20.8,Se.z,4.2,0],[20.8,Se.z,4.2,0],[-22.8,ge.z,4.6,0],[22.8,ge.z,4.6,0],[-11,ge.z-19.5,4,Math.PI/2],[11,ge.z-19.5,4,Math.PI/2]];for(const[R,I,H,O]of x){const Z=Q(R,-.4,I,n);Z.rotation.y=O;const E=new Gt(new We(.42,13,H),u);E.position.y=-6.5,Z.add(E);const U=new Gt(new We(.56,.35,H+.2),_);U.position.y=-.15,Z.add(U);const W=[];for(let K=0;K<4;K++){const rt=new Gt(new We(.5,1.4+e()*1.2,.45),_);rt.position.set(0,-e()*12,(e()-.5)*(H-.8)),Z.add(rt),W.push({m:rt,speed:5.5+e()*3.5})}d.push({strips:W})}const g=[];for(const[R,I]of[[16,!1],[-35,!0],[-83,!0]]){const H=pc(9,4,!1,I);H.position.set(0,0,R),n.add(H),g.push({x:-4,z:R,r:.7},{x:4,z:R,r:.7})}for(const R of Ps)for(const[I,H,O,Z]of[[-15,-12,.5,!0],[15,-12,-.5,!1],[-15,9,-.4,!1],[15,9,.4,!0]]){const E=R.x+I,U=R.z+H;if(!He(E,U,R,2))continue;const W=pc(5,4,Z,R===ge);W.position.set(E,0,U),W.rotation.y=O,n.add(W);const K=Math.cos(O)*2,rt=-Math.sin(O)*2;g.push({x:E-K,z:U-rt,r:.7},{x:E+K,z:U+rt,r:.7})}for(const R of Ps){const I=[[-8,-11,1.2],[8,-11,1.2],[-8,8,1.15],[8,8,1.15],[-16,-4,1.35],[16,-4,1.35]];for(const[H,O,Z]of I){const E=R.x+H,U=R.z+O;if(!He(E,U,R,1.5)||dc(Math.round(E),Math.round(U)))continue;const W=uc(e,Z*(R===ge?1.18:1));W.position.set(E,0,U),n.add(W),g.push({x:E,z:U,r:.75*Z})}}const p=[],A=[[-3.6,22,!1],[3.6,22,!1],[-3.6,-29,!1],[3.6,-29,!1],[-3.6,-77,!1],[3.6,-77,!1]];for(const R of Ps)A.push([-7,R.z+5,!0],[7,R.z+5,!0],[-7,R.z-5,!0],[7,R.z-5,!0]);for(const[R,I,H]of A){const O=No(H);O.group.position.set(R,0,I),n.add(O.group),g.push({x:R,z:I,r:H?.45:.32}),p.push({flame:O.flame,seed:e()*10})}const C=(R,I)=>g.some(H=>Math.hypot(H.x-R,H.z-I)<H.r+.5);for(let R=0;R<650;R++){const I=Math.round((e()-.5)*46),H=Math.round(-124+e()*144);if(!r.has(f(I,H))||l.has(f(I,H))||fc(I,H))continue;const O=I+(e()-.5)*.65,Z=H+(e()-.5)*.65;if(!C(O,Z))if(e()<.76){const E=.16+e()*.22;h.push({x:O,y:E/2,z:Z,sx:.12,sy:E,sz:.12,c:e()<.5?"#4ca848":"#64bf58"})}else h.push({x:O,y:.14,z:Z,sx:.14,sy:.28,sz:.14,c:"#54f0ff",ry:e()*3})}n.add(ah(h));const w=[];for(const R of Ps)for(const[I,H,O]of[[-29,-1,5],[29,-2,-6],[-26,0,-14],[27,-1,10]]){const Z=new It;if(m(2.2,1.2,2.2,xt("mossyCrypt"),0,0,0,Z),m(1.5,1,1.5,xt("dirt"),0,-1,0,Z),e()<.55){const E=uc(e,.65);E.position.y=.6,Z.add(E)}Z.position.set(R.x+I,H,R.z+O),n.add(Z),w.push({g:Z,baseY:H,phase:e()*6})}const V=[];for(let R=0;R<24;R++){const I=zo(e);I.position.set((e()-.5)*120,-14+e()*7.5,-135+e()*165),I.userData.speed=.35+e()*.55,n.add(I),V.push(I)}const L=(R,I)=>r.has(f(Math.round(R),Math.round(I))),D=(R,I)=>l.has(f(Math.round(R),Math.round(I))),N=(R,I,H)=>{for(const O of g)if(Math.hypot(O.x-R,O.z-I)<O.r+H)return!0;return!1},b=(R,I,H=.4)=>L(R-H,I-H)&&L(R+H,I-H)&&L(R-H,I+H)&&L(R+H,I+H),M=R=>R.filter(([I,H])=>b(I,H,.7)&&!N(I,H,.7)).map(([I,H])=>new S(I,0,H)),P=[{name:"SUNKEN CRYPT · TIDEPOOL COURTYARD",center:new S(Me.x,0,Me.z),checkpoint:new S(0,0,23),bossSpawn:new S(0,0,Me.z-4),spawns:M([[-10,Me.z-9],[10,Me.z-9],[-13,Me.z],[13,Me.z],[-9,Me.z+7],[9,Me.z+7],[0,Me.z-12]])},{name:"SUNKEN CRYPT · CRYSTAL SANCTUM",center:new S(Se.x,0,Se.z),checkpoint:new S(0,0,-29),bossSpawn:new S(0,0,Se.z-4),spawns:M([[-10,Se.z-9],[10,Se.z-9],[-13,Se.z],[13,Se.z],[-9,Se.z+7],[9,Se.z+7],[0,Se.z-12]])},{name:"SUNKEN CRYPT · TITAN'S ABYSS",center:new S(ge.x,0,ge.z),checkpoint:new S(0,0,-77),bossSpawn:new S(0,0,ge.z-5),spawns:M([[-11,ge.z-10],[11,ge.z-10],[-14,ge.z],[14,ge.z],[-10,ge.z+8],[10,ge.z+8],[0,ge.z-14]])}],X=[{zMin:13,zMax:27,centerX:0},{zMin:-37,zMax:-21,centerX:0},{zMin:-85,zMax:-69,centerX:0}];return{id:2,title:"ISLAND 2/6 - SUNKEN CRYPT",root:n,colliders:g,walkable:b,isLand:L,isWater:D,hitsCollider:N,entrance:P[0].checkpoint.clone(),zones:P,bridges:X,spawnPoints:P[0].spawns,bossSpawn:P[0].bossSpawn,chestPos:P[2].center.clone(),bounds:{minX:-26,maxX:26,minZ:-128,maxZ:28},update(R,I,H=null){H&&(a.target.position.set(H.x,0,H.z),a.position.set(H.x-14,30,H.z+14),a.target.updateMatrixWorld());for(const O of p){const Z=1+Math.sin(I*13+O.seed)*.12+Math.sin(I*7.3+O.seed*2)*.08;O.flame.scale.set(Z,1+(Z-1)*2,Z)}for(const O of d)for(const Z of O.strips)Z.m.position.y-=Z.speed*R,Z.m.position.y<-12.5&&(Z.m.position.y=-.5);for(const O of w)O.g.position.y=O.baseY+Math.sin(I*1.4+O.phase)*.45;for(const O of V)O.position.x+=O.userData.speed*R,O.position.x>65&&(O.position.x=-65)}}}function yn(i,t,e,n,s){const a=Math.min(.55,n*.65);let o=i.x+t,r=i.z+e;s.walkable(o,i.z,a)||(o=i.x),s.walkable(o,r,a)||(r=i.z);for(let l=0;l<3;l++){for(const c of s.colliders){const h=o-c.x,f=r-c.z,d=Math.hypot(h,f),u=c.r+n;if(d<u)if(d>1e-4){const _=u-d;o+=h/d*_,r+=f/d*_}else o+=u}s.walkable(o,r,a)||(s.walkable(o,i.z,a)?r=i.z:s.walkable(i.x,r,a)?o=i.x:(o=i.x,r=i.z))}i.x=o,i.z=r}function An(i,t,e,n,s,a,o,r=null){const l=Math.min(.55,s*.65);let c=t.x,h=t.z;if(a.bridges)for(const N of a.bridges){const b=i.z>N.zMax&&t.z<N.zMin,M=i.z<N.zMin&&t.z>N.zMax;if(b||M){Math.abs(i.x-N.centerX)>2.4&&(c=N.centerX,h=b?N.zMax+1.2:N.zMin-1.2);break}}const f=c-i.x,d=h-i.z,u=Math.hypot(f,d);if(u<.05)return Math.atan2(t.x-i.x,t.z-i.z);const _=Math.atan2(f,d),x=Math.min(u,Math.max(1.25,s+.85)),g=(N,b)=>{const M=i.x+Math.sin(N)*b,P=i.z+Math.cos(N)*b;return a.walkable(M,P,l)&&!a.hitsCollider(M,P,s*.92)};let p=_;const A=o.avoidSide||1;if(!(g(_,x)&&g(_,x*.5))){const N=[A*.52,A*1,A*1.48,-A*.52,-A*1,-A*1.48,A*2.05,-A*2.05];let b=!1;for(const M of N){const P=_+M;if(g(P,x)&&g(P,x*.5)){p=P,o.avoidSide=M>=0?1:-1,b=!0;break}}b||(p=Math.atan2(-i.x,d))}let w=Math.sin(p)*e,V=Math.cos(p)*e;if(r)for(const N of r){if(!N.alive||N.pos===i)continue;const b=i.x-N.pos.x,M=i.z-N.pos.z,P=Math.hypot(b,M),X=s+N.radius+.25;if(P>.01&&P<X){const R=(X-P)/X*e*.7;w+=b/P*R,V+=M/P*R}}const L=i.x,D=i.z;if(yn(i,w*n,V*n,s,a),o.stuckCheckT=(o.stuckCheckT||0)+n,o.lastX===void 0&&(o.lastX=L,o.lastZ=D),o.stuckCheckT>=.65){const N=Math.hypot(i.x-o.lastX,i.z-o.lastZ);if(o.lastX=i.x,o.lastZ=i.z,o.stuckCheckT=0,N<e*.22){if(o.stuckStrikes=(o.stuckStrikes||0)+1,o.avoidSide=-(o.avoidSide||1),o.stuckStrikes>=2){const b=[_+1.2,_-1.2,_+.6,_-.6,Math.atan2(-i.x,0)];for(const M of b){const P=i.x+Math.sin(M)*(s+.8),X=i.z+Math.cos(M)*(s+.8);if(a.walkable(P,X,l)&&!a.hitsCollider(P,X,s*.85)){i.x=P,i.z=X;break}}o.stuckStrikes=0}}else o.stuckStrikes=0}return p}function be(i,t){let e=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return e<-Math.PI&&(e+=Math.PI*2),e}const mc=["BONK!","ZAP!","POW!","WHACK!","BOING!"];class lg{constructor(t,e,n,s){this.scene=t,this.def=e,this.fx=n,this.projectiles=s,this.weaponTier=Ee.getWeaponTier(e.id),this.model=e.build(this.weaponTier),this.root=this.model.root,t.add(this.root);const a=new nn(.55,.72,24);this.ringMat=new oe({color:"#ffd93b",transparent:!0,opacity:.65,side:me}),this.ring=new Gt(a,this.ringMat),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.05,this.ring.userData.noFlash=!0,this.root.add(this.ring),this.compass=new It,this.compass.position.y=.07;const o=new oe({color:"#ffd93b",side:me}),r=new Po(.24,.48,3);r.rotateX(Math.PI/2);const l=new Gt(r,o);l.position.z=1.05,l.userData.noFlash=!0,this.compass.add(l),this.compass.visible=!1,t.add(this.compass);const c=new La(1.15,16,12),h=new oe({color:"#7ef8ff",transparent:!0,opacity:.42,depthWrite:!1});this.bubbleMesh=new Gt(c,h),this.bubbleMesh.position.y=1.1,this.bubbleMesh.visible=!1,this.bubbleMesh.userData.noFlash=!0,this.root.add(this.bubbleMesh),this.bubbleT=0,this.bubbleTaps=0,this.splashT=0,this.pos=new S(0,0,14),this.yaw=Math.PI,this.radius=.52,this.maxHp=100,this.hp=100,this.superCharge=0,this.superTimer=0,this.superState=null,this.invuln=0,this.flashT=0,this.respawnT=0,this.animT=0,this.atkTimer=0,this.atkDur=0,this.atkIndex=0,this.atkHitDone=!1,this.comboWindow=0,this.queuedAttack=!1,this.dodgeTimer=0,this.dodgeCd=0,this.dodgeDir=new S(0,0,-1),this.raycaster=new th,this.groundPlane=new ii(new S(0,1,0),0),this.aimPt=new S,this.stats={defeated:0,heartsPicked:0,supersUsed:0,respawns:0,coinsEarned:0},this.onOops=null,this.onSuper=null}applyWeaponTier(t){t!==this.weaponTier&&(this.weaponTier=t,this.root.remove(this.ring),this.root.remove(this.bubbleMesh),this.scene.remove(this.root),this.model=this.def.build(t),this.root=this.model.root,this.root.add(this.ring),this.root.add(this.bubbleMesh),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw,this.scene.add(this.root),this.fx.sparkleRing(this.pos,1.4,12,"star"))}get weaponSpec(){return this.def.tiers&&this.def.tiers[this.weaponTier]||{dmgMult:1,rangeBonus:0,arcBonus:0}}reset(t){this.pos.copy(t),this.yaw=Math.PI,this.hp=this.maxHp,this.invuln=1.5,this.bubbleT=0,this.bubbleMesh.visible=!1,this.atkTimer=0,this.dodgeTimer=0,this.superTimer=0,this.superState=null,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}heal(t){this.hp=Math.min(this.maxHp,this.hp+t),this.stats.heartsPicked++}addSuper(t){this.superCharge=Math.min(100,this.superCharge+t)}bounce(t,e=9.5){this.dodgeTimer>0||this.respawnT>0||(t&&(this.knockVel=t.clone().setY(0).normalize().multiplyScalar(e)),at.play("pop"),this.fx.text(this.pos.clone().add(new S(0,2.1,0)),"BOING!",{color:"#7ef8ff",stroke:"#1c4a6b",size:.65,life:.7}))}trapInBubble(){this.invuln>0||this.dodgeTimer>0||this.respawnT>0||this.bubbleT>0||this.superState&&this.superState.invuln||(this.bubbleT=2.8,this.bubbleTaps=1,this.atkTimer=0,this.bubbleMesh.visible=!0,at.play("pop"),this.fx.text(this.pos.clone().add(new S(0,2.5,0)),"BUBBLED! TAP ATTACK!",{color:"#8ff8ff",stroke:"#12465c",size:.56,life:1.2}))}_popBubble(){this.bubbleT=0,this.bubbleMesh.visible=!1,this.model.rig.position.y=0,this.invuln=Math.max(this.invuln,.45),at.play("pop"),this.fx.burst(this.pos.clone().add(new S(0,1.1,0)),{count:14,colors:["#8ff8ff","#ffffff","#ff9fe8"],speed:5,up:4,size:.14,life:.5}),this.fx.text(this.pos.clone().add(new S(0,2.1,0)),"POP!",{color:"#ffffff",stroke:"#1c6d8a",size:.65,life:.6})}takeDamage(t,e=null){if(this.invuln>0||this.dodgeTimer>0||this.respawnT>0||this.superState&&this.superState.invuln)return;const n=Math.max(4,Math.round(t*(this.def.armor??1)));this.hp=Math.max(0,this.hp-n),this.invuln=.85,this.flashT=.16,ls(this.root,!0,os),at.play("hurt"),this.fx.shake(.32),this.fx.damage(this.pos,n,{color:"#ff5a7a"}),this.fx.burst(this.pos.clone().add(new S(0,1,0)),{count:6,colors:["#ff9aa8","#ffffff"],speed:3.5,up:3,size:.12,life:.4}),e&&(this.knockVel=e.clone().setY(0).normalize().multiplyScalar(5.5)),this.hp<=0&&(this.respawnT=1.35,this.stats.respawns++,this.fx.puff(this.pos,10,"#ffffff"),this.fx.confetti(this.pos.clone().add(new S(0,1,0)),18),this.onOops&&this.onOops(!0))}update(t,{input:e,camera:n,level:s,enemies:a,pet:o,checkpoint:r,objectivePos:l}){if(this.animT+=t,l&&this.respawnT<=0){const x=l.x-this.pos.x,g=l.z-this.pos.z;Math.hypot(x,g)>7.5?(this.compass.visible=!0,this.compass.position.set(this.pos.x,.08,this.pos.z),this.compass.rotation.y=Math.atan2(x,g)):this.compass.visible=!1}else this.compass.visible=!1;if(this.flashT>0&&(this.flashT-=t,this.flashT<=0&&ls(this.root,!1,os)),this.invuln>0?(this.invuln-=t,this.root.visible=this.invuln<=0||Math.floor(this.invuln*16)%2===0):this.root.visible=!0,this.respawnT>0){this.respawnT-=t,this.root.visible=!1,this.respawnT<=0&&(this.reset(r||s.entrance),this.root.visible=!0,this.fx.sparkleRing(this.pos,1.4,12,"star"),at.play("chime"),this.onOops&&this.onOops(!1));return}if(this.knockVel&&this.knockVel.lengthSq()>.05&&(yn(this.pos,this.knockVel.x*t,this.knockVel.z*t,this.radius,s),this.knockVel.multiplyScalar(Math.pow(.08,t))),this.dodgeCd>0&&(this.dodgeCd-=t),this.comboWindow>0&&(this.comboWindow-=t),this.bubbleT>0){this.bubbleT-=t,this.model.rig.position.y=.38+Math.sin(this.animT*7)*.14;const x=1+Math.sin(this.animT*10)*.06;this.bubbleMesh.scale.setScalar(x),e.consume("attack")||e.consume("dodge")||e.consume("super")?(this.bubbleTaps--,this.bubbleTaps<=0&&this._popBubble()):this.bubbleT<=0&&this._popBubble(),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}const c=e.getMove(),h=Math.hypot(c.x,c.y)>.08;h&&s.isWater&&s.isWater(this.pos.x,this.pos.z)&&(this.splashT-=t,this.splashT<=0&&(this.splashT=.14,this.fx.burst(this.pos.clone().add(new S(0,.15,0)),{count:3,colors:["#8ff8ff","#ffffff","#38cde0"],speed:2.2,up:2.4,size:.1,life:.35})));const f=c.x,d=-c.y;if(e.consume("super")&&this.superCharge>=100&&!this.superState&&this._triggerSuper(a,o),this.superState){this._updateSuper(t,{moveWorldX:f,moveWorldZ:d,level:s,enemies:a}),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}if(e.consume("dodge")&&this.dodgeCd<=0&&this.dodgeTimer<=0&&(this.dodgeTimer=.28,this.dodgeCd=.72,this.atkTimer=0,h?(this.dodgeDir.set(f,0,d).normalize(),this.yaw=Math.atan2(this.dodgeDir.x,this.dodgeDir.z)):this.dodgeDir.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),at.play("whoosh"),this.fx.puff(this.pos,6,"#ffffff")),this.dodgeTimer>0){this.dodgeTimer-=t;const x=this.def.speed*2.55;yn(this.pos,this.dodgeDir.x*x*t,this.dodgeDir.z*x*t,this.radius,s);const g=1-this.dodgeTimer/.28;this.model.rig.rotation.x=g*Math.PI*2,this.model.rig.position.y=Math.sin(g*Math.PI)*.45,this.dodgeTimer<=0&&(this.model.rig.rotation.x=0,this.model.rig.position.y=0),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}(e.consume("attack")||e.attackHeld()&&this.atkTimer<=.04)&&(this.atkTimer<=0?this._startAttack(e,n,a,h,f,d):this.atkTimer<this.atkDur*.45&&(this.queuedAttack=!0));const _=this.atkTimer>0?.4:1;if(h){const x=this.def.speed*_;if(yn(this.pos,f*x*t,d*x*t,this.radius,s),this.atkTimer<=0){const g=Math.atan2(f,d);this.yaw+=be(this.yaw,g)*Math.min(1,t*16)}}if(this.atkTimer>0){this.atkTimer-=t;const x=1-Math.max(0,this.atkTimer/this.atkDur);if(this.def.pose(this.model,this.atkIndex,x,this.def.dmg.length),this.def.style==="melee"&&x>.15&&x<.55){const g=2.6*t;yn(this.pos,Math.sin(this.yaw)*g,Math.cos(this.yaw)*g,this.radius,s)}!this.atkHitDone&&x>=.35&&(this.atkHitDone=!0,this._executeAttackHit(a)),this.atkTimer<=0&&(this.model.rig.rotation.y=0,this.model.staff&&(this.model.staff.rotation.x=0),this.comboWindow=.55,this.queuedAttack&&(this.queuedAttack=!1,this._startAttack(e,n,a,h,f,d)))}else Gn(this.model,this.animT,h),this.model.cape&&(this.model.cape.rotation.x=h?.35+Math.sin(this.animT*11)*.12:.12);this.superCharge>=100?(this.ringMat.color.set("#fff066"),this.ringMat.opacity=.75+Math.sin(this.animT*10)*.25,this.ring.scale.setScalar(1.12+Math.sin(this.animT*8)*.08)):(this.ringMat.color.set("#ffd93b"),this.ringMat.opacity=.5,this.ring.scale.setScalar(1)),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}_startAttack(t,e,n,s,a,o){this.comboWindow>0?this.atkIndex=(this.atkIndex+1)%this.def.dmg.length:this.atkIndex=0,this.atkDur=this.def.times[this.atkIndex],this.atkTimer=this.atkDur,this.atkHitDone=!1;let r=!1;if(t.mouseAim&&(this.raycaster.setFromCamera(t.mouseNdc,e),this.raycaster.ray.intersectPlane(this.groundPlane,this.aimPt))){const l=this.aimPt.x-this.pos.x,c=this.aimPt.z-this.pos.z;Math.hypot(l,c)>.25&&(this.yaw=Math.atan2(l,c),r=!0)}if(!r){const l=this.def.style==="ranged"?14:4.2;let c=null,h=l;for(const f of n){if(!f.alive)continue;const d=Math.hypot(f.pos.x-this.pos.x,f.pos.z-this.pos.z);d<h&&(h=d,c=f)}c?this.yaw=Math.atan2(c.pos.x-this.pos.x,c.pos.z-this.pos.z):s&&(this.yaw=Math.atan2(a,o))}at.play(this.def.style==="ranged"?this.def.proj==="firebolt"?"magic":"shoot":"swing")}_executeAttackHit(t){const e=this.weaponSpec,n=Math.round(this.def.dmg[this.atkIndex]*(e.dmgMult??1)),s=this.atkIndex===this.def.dmg.length-1,a=new S(Math.sin(this.yaw),0,Math.cos(this.yaw));if(this.def.style==="ranged"){const f=this.pos.clone().add(new S(0,1.05,0)).addScaledVector(a,.7),d=this.def.proj==="firebolt",u=e.special==="doubleArrow",_=e.special==="homingStars";let x;u?x=s?[-.28,-.09,.09,.28]:[-.09,.09]:x=s?[-.2,0,.2]:[0];for(const g of x){const p=this.yaw+g,A=new S(Math.sin(p),0,Math.cos(p)),C=_?"homingStar":this.def.proj,w=_?14.5:d?15.5:this.weaponTier>=1?22:19;this.projectiles.spawn({kind:C,team:"player",pos:f,vel:A.multiplyScalar(w),dmg:n,radius:d||_?.48:.36,knockback:s?4:2.2,aoe:d?this.weaponTier>=1?2.2:1.5:0,spin:d||_?9:0,homing:_,trailColor:_?"#ff5ae0":d?this.weaponTier===1?"#4cf8ff":"#ffae2a":this.weaponTier===2?"#ffe44d":"#7cff6b"})}return}const o=this.def.range+(e.rangeBonus||0)+(s?.55:0),r=s?Math.PI*2:this.def.arc+(e.arcBonus||0),l=this.weaponTier===2?"#4cf8ff":this.weaponTier===1?"#ffe44d":s?"#ffd93b":"#ffffff";if(this.fx.arc(this.pos,this.yaw,o,Math.min(Math.PI*1.9,r),l,.2),s&&this.fx.ring(this.pos,o,this.def.color,.28),e.special==="electricWave"&&s)this.projectiles.spawn({kind:"electricWave",team:"player",pierce:!0,pos:this.pos.clone().add(new S(0,.9,0)).addScaledVector(a,.9),vel:a.clone().multiplyScalar(16),dmg:Math.round(n*.95),radius:.95,life:.95,knockback:5.5,trailColor:"#4cf8ff"}),at.play("magic");else if(e.special==="solarWave")this.projectiles.spawn({kind:"solarWave",team:"player",pierce:!0,pos:this.pos.clone().add(new S(0,.95,0)).addScaledVector(a,.9),vel:a.clone().multiplyScalar(17),dmg:Math.round(n*.72),radius:1,life:.78,knockback:4,trailColor:"#ffe44d"});else if(e.special==="cometRing"){const f=this.pos.clone().addScaledVector(a,1.3);this.fx.ring(f,3,"#ffae2a",.3);for(const d of t)d.alive&&Math.hypot(d.pos.x-f.x,d.pos.z-f.z)<=3+d.radius&&d.takeDamage(Math.round(n*.45),{knockDir:a,knockback:4.5,bypassShield:!0})}let c=!1,h=null;for(const f of t){if(!f.alive)continue;const d=f.pos.clone().sub(this.pos).setY(0),u=d.length();if(u>o+f.radius||!s&&u>.2&&Math.abs(be(this.yaw,Math.atan2(d.x,d.z)))>r*.55)continue;const _=u>.01?d.divideScalar(u):a;f.takeDamage(n,{knockDir:_,knockback:s?6.2:3.2,crit:s,attackerPos:this.pos,bypassShield:s||e.special==="cometRing",word:s?mc[Math.floor(Math.random()*mc.length)]:null}),h||(h=f),c=!0}if(e.special==="chainSpark"&&h){for(const f of t)if(!(!f.alive||f===h)&&Math.hypot(f.pos.x-h.pos.x,f.pos.z-h.pos.z)<=4.2){f.takeDamage(Math.round(n*.65),{bypassShield:!0,word:"ZAP!"}),this.fx.burst(f.pos.clone().add(new S(0,1.1,0)),{count:8,colors:["#4cf8ff","#ffe854"],speed:4,up:3,size:.12});break}}c&&(this.fx.shake(s?.34:.16),this.addSuper(s?3:1.5))}_triggerSuper(t,e){this.superCharge=0,this.stats.supersUsed++,at.play("super"),this.fx.shake(.65),this.fx.sparkleRing(this.pos,2.2,16,"star"),this.fx.confetti(this.pos.clone().add(new S(0,1.5,0)),32),this.fx.text(this.pos.clone().add(new S(0,2.6,0)),this.def.superName.toUpperCase()+"!",{color:"#ffd93b",stroke:"#7a2e00",size:.78,life:1.4}),e&&e.powerUp(6),this.onSuper&&this.onSuper(this.def.superName);const n=this.def.superType;n==="spin"?this.superState={type:n,timer:2.2,tick:0,invuln:!0}:n==="nova"?this.superState={type:n,timer:.7,done:!1,invuln:!0}:n==="rain"?this.superState={type:n,timer:1.5,tick:0,invuln:!1}:n==="dash"?this.superState={type:n,timer:1.1,dashes:3,tick:0,invuln:!0}:n==="meteor"?this.superState={type:n,timer:1.6,tick:0,invuln:!1}:n==="shield"&&(this.superState={type:n,timer:.7,done:!1,invuln:!0},this.invuln=4)}_updateSuper(t,{moveWorldX:e,moveWorldZ:n,level:s,enemies:a}){const o=this.superState;if(o.timer-=t,o.type==="spin"){if(yn(this.pos,e*this.def.speed*1.15*t,n*this.def.speed*1.15*t,this.radius,s),this.model.rig.rotation.y-=t*22,this.model.armR.rotation.x=-1.5,this.model.armR.rotation.z=.4,o.tick-=t,o.tick<=0){o.tick=.22,this.fx.ring(this.pos,3.8,"#ffd93b",.26),this.fx.sparkleRing(this.pos,2.8,6,"sparkle"),at.play("swing");for(const r of a){if(!r.alive)continue;if(Math.hypot(r.pos.x-this.pos.x,r.pos.z-this.pos.z)<3.8+r.radius){const c=r.pos.clone().sub(this.pos).setY(0).normalize();r.takeDamage(14,{knockDir:c,knockback:6.5,crit:!0,bypassShield:!0,word:"SPIN!"})}}}}else if(o.type==="nova"||o.type==="shield"){if(this.model.armR.rotation.x=-2.6,this.model.armL.rotation.x=-2,!o.done&&o.timer<.42){o.done=!0;const r=o.type==="nova"?6.5:6,l=o.type==="nova"?"#6be4ff":"#ffd93b";this.fx.ring(this.pos,r,l,.55),this.fx.ring(this.pos,r*.7,"#ffffff",.4),this.fx.sparkleRing(this.pos,r*.6,16,"star"),this.fx.shake(.7),at.play("slam");for(const c of a){if(!c.alive)continue;if(Math.hypot(c.pos.x-this.pos.x,c.pos.z-this.pos.z)<=r+c.radius){const f=c.pos.clone().sub(this.pos).setY(0).normalize();c.takeDamage(55,{knockDir:f,knockback:9,crit:!0,bypassShield:!0,word:o.type==="nova"?"NOVA!":"SUN SLAM!"})}}}}else if(o.type==="rain"||o.type==="meteor"){yn(this.pos,e*this.def.speed*t,n*this.def.speed*t,this.radius,s),Gn(this.model,this.animT,Math.hypot(e,n)>.1),o.tick-=t;const r=o.type==="rain"?.08:.18;if(o.tick<=0){o.tick=r;const l=a.filter(_=>_.alive),c=l.length>0?l[Math.floor(Math.random()*l.length)].pos:this.pos,h=c.x+(Math.random()-.5)*4.5,f=c.z+(Math.random()-.5)*4.5,d=new S(h+(Math.random()-.5)*2,11,f+(Math.random()-.5)*2),u=o.type==="meteor";this.projectiles.spawn({kind:u?"meteor":"arrow",team:"player",pos:d,vel:new S((h-d.x)*1.4,-18,(f-d.z)*1.4),dmg:u?34:18,radius:u?.6:.4,aoe:u?2.6:1.6,gravity:-12,knockback:4.5,spin:u?9:0,trailColor:u?"#ff8a1a":"#7cff6b"}),at.play(u?"magic":"shoot")}}else if(o.type==="dash"&&(o.tick-=t,o.tick<=0&&o.dashes>0)){o.dashes--,o.tick=.3;const r=a.filter(c=>c.alive);let l;r.length>0?l=r[Math.floor(Math.random()*r.length)].pos.clone().sub(this.pos).setY(0).normalize():l=new S(Math.sin(this.yaw),0,Math.cos(this.yaw)),this.yaw=Math.atan2(l.x,l.z),this.fx.puff(this.pos,8,"#5ff2ff");for(let c=0;c<8;c++){yn(this.pos,l.x*.55,l.z*.55,this.radius,s);for(const h of a)h.alive&&Math.hypot(h.pos.x-this.pos.x,h.pos.z-this.pos.z)<2.2+h.radius&&h.takeDamage(22,{knockDir:l,knockback:4.5,crit:!0,bypassShield:!0,word:"ZIP!"})}this.fx.arc(this.pos,this.yaw,2.8,Math.PI*1.8,"#5ff2ff",.25),at.play("whoosh")}o.timer<=0&&(this.model.rig.rotation.y=0,this.model.armR.rotation.z=0,this.superState=null)}}class cg{constructor(t,e,n,s){this.scene=t,this.def=e,this.fx=n,this.projectiles=s,this.model=e.build(),this.root=this.model.root,t.add(this.root);const a=new nn(.45,.62,20);this.auraMat=new oe({color:"#ffd93b",transparent:!0,opacity:0,side:me}),this.aura=new Gt(a,this.auraMat),this.aura.rotation.x=-Math.PI/2,this.aura.position.y=.05,this.aura.userData.noFlash=!0,this.root.add(this.aura),this.pos=new S(1.5,0,14.5),this.yaw=Math.PI,this.radius=.42,this.maxStamina=60,this.stamina=60,this.napping=!1,this.napTimer=0,this.zzzTick=0,this.cd=.5,this.lungeT=0,this.lungeDir=new S,this.powerTimer=0,this.flashT=0,this.animT=0,this.stateLabel="Ready!",this.nav={avoidSide:1}}reset(t){this.pos.set(t.x+1.4,0,t.z+.6),this.yaw=Math.PI,this.stamina=this.maxStamina,this.napping=!1,this.napTimer=0,this.powerTimer=0,this.cd=.4,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}powerUp(t=6){this.powerTimer=t,this.napping=!1,this.napTimer=0,this.stamina=this.maxStamina,this.fx.sparkleRing(this.pos,1,8,"star")}takeHit(t){this.napping||this.powerTimer>0||(this.stamina=Math.max(0,this.stamina-t),this.flashT=.14,ls(this.root,!0,os),this.stamina<=0&&(this.napping=!0,this.napTimer=3,this.zzzTick=0,this.stateLabel="Napping Zzz...",at.play("yawn"),this.fx.text(this.pos.clone().add(new S(0,1.5,0)),"Zzz...",{color:"#bfeaff",size:.55,life:.9})))}update(t,{player:e,enemies:n,level:s}){this.animT+=t,this.flashT>0&&(this.flashT-=t,this.flashT<=0&&ls(this.root,!1,os));const a=Ee.hasPetTreat();if(this.powerTimer>0?(this.powerTimer-=t,this.auraMat.color.set("#ffd93b"),this.auraMat.opacity=.65+Math.sin(this.animT*10)*.25,this.aura.scale.setScalar(1.15+Math.sin(this.animT*8)*.1)):a?(this.auraMat.color.set("#ffe866"),this.auraMat.opacity=.42+Math.sin(this.animT*6)*.14,this.aura.scale.setScalar(1.04+Math.sin(this.animT*5)*.05),Math.random()<t*4.5&&this.fx.sprite(this.pos.clone().add(new S((Math.random()-.5)*.9,.4+Math.random()*.7,(Math.random()-.5)*.9)),"sparkle",{vel:new S(0,1.1,0),life:.45,scale:.28,color:"#ffe44d"})):this.auraMat.opacity=0,Math.hypot(this.pos.x-e.pos.x,this.pos.z-e.pos.z)>14&&(this.fx.puff(this.pos,6,"#bfeaff"),this.pos.set(e.pos.x+1.2,0,e.pos.z+.8),s.walkable(this.pos.x,this.pos.z,.4)||this.pos.copy(e.pos),this.fx.puff(this.pos,6,"#ffd93b"),at.play("tink")),this.napping){this.napTimer-=t,this.zzzTick-=t,this.model.rig.rotation.z=.45,this.model.rig.position.y=Math.sin(this.animT*3)*.03,this.zzzTick<=0&&(this.zzzTick=.7,this.fx.text(this.pos.clone().add(new S(.2,1.2,0)),"Zzz",{color:"#bfeaff",stroke:"#2c4a7a",size:.48,life:.85,vel:new S(.3,1.4,0)})),this.napTimer<=0&&(this.napping=!1,this.stamina=this.maxStamina,this.model.rig.rotation.z=0,this.fx.sparkleRing(this.pos,.8,6,"sparkle"),at.play("chime")),this.root.position.copy(this.pos);return}if(this.model.rig.rotation.z=0,this.stamina<this.maxStamina&&(this.stamina=Math.min(this.maxStamina,this.stamina+t*4)),this.cd>0&&(this.cd-=t),this.lungeT>0){this.lungeT-=t,yn(this.pos,this.lungeDir.x*11*t,this.lungeDir.z*11*t,this.radius,s),this.model.rig.position.y=Math.sin(this.lungeT/.2*Math.PI)*.45,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;return}let r=null,l=15;for(const d of n){if(!d.alive)continue;const u=Math.hypot(d.pos.x-this.pos.x,d.pos.z-this.pos.z);u<l&&(l=u,r=d)}const c=this.powerTimer>0,h=this.def.speed*(c?1.3:1);let f=!1;if(r){this.stateLabel=c?"SUPER BOOST!":"Battling!";const d=r.pos.x-this.pos.x,u=r.pos.z-this.pos.z,_=Math.hypot(d,u),x=Math.atan2(d,u);this.yaw+=be(this.yaw,x)*Math.min(1,t*14);const g=this.def.range+r.radius*.65;if(_>g){const p=An(this.pos,r.pos,h,t,this.radius,s,this.nav);this.yaw+=be(this.yaw,p)*Math.min(1,t*12),f=!0}else this.cd<=0&&this._attack(r,n,c)}else{this.stateLabel=c?"SUPER BOOST!":"Following";const d=new S(e.pos.x-Math.sin(e.yaw)*1.4+Math.cos(e.yaw)*1.2,0,e.pos.z-Math.cos(e.yaw)*1.4-Math.sin(e.yaw)*1.2),u=Math.hypot(d.x-this.pos.x,d.z-this.pos.z);if(u>.85){const _=Math.min(h*1.2,u*3.5),x=An(this.pos,d,_,t,this.radius,s,this.nav);this.yaw+=be(this.yaw,x)*Math.min(1,t*10),f=!0}}this.model.anim(this.animT,f),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}_attack(t,e,n){this.cd=this.def.cd*(n?.55:1);const s=t.pos.clone().sub(this.pos).setY(0).normalize(),a=Ee.hasPetTreat()?1.3:1,o=Math.round(this.def.dmg*(n?1.5:1)*a),r=this.pos.clone().add(new S(0,.65,0));switch(this.def.attack){case"lunge":this.lungeT=.18,this.lungeDir.copy(s),at.play("bark"),t.takeDamage(o,{knockDir:s,knockback:n?8.5:6,attackerPos:this.pos,word:"CHOMP!"}),this.fx.burst(t.pos.clone().add(new S(0,.8,0)),{count:6,colors:this.def.colors,speed:4,up:3,size:.12});break;case"pounce":{this.lungeT=.18,this.lungeDir.copy(s);const l=n||Math.random()<.45;at.play("bonk"),t.takeDamage(l?o*2:o,{knockDir:s,knockback:3.5,crit:l,attackerPos:this.pos,word:l?"PURR CRIT!":"POUNCE!"}),l&&this.fx.sparkleRing(t.pos,1,6,"star");break}case"thump":{const l=n?3.8:2.6;at.play("slam"),this.fx.ring(this.pos,l,"#7cff6b",.35),this.fx.shake(.24);for(const c of e){if(!c.alive)continue;if(Math.hypot(c.pos.x-this.pos.x,c.pos.z-this.pos.z)<=l+c.radius){const f=c.pos.clone().sub(this.pos).setY(0).normalize();c.takeDamage(o,{knockDir:f,knockback:5.5,bypassShield:!0,word:"THUMP!"})}}break}case"orb":{at.play("magic");const l=n?[-.25,0,.25]:[0],c=Math.atan2(s.x,s.z);for(const h of l){const f=c+h;this.projectiles.spawn({kind:"orb",team:"player",pos:r,vel:new S(Math.sin(f)*14,0,Math.cos(f)*14),dmg:o,radius:.42,knockback:2.5,aoe:1.2,spin:8,trailColor:"#ffae2a"})}break}case"snowball":{at.play("shoot"),this.projectiles.spawn({kind:"snowball",team:"player",pos:r,vel:s.clone().multiplyScalar(15),dmg:o,radius:.42,knockback:2,slow:n?3.5:2.2,aoe:n?2.4:.8,trailColor:"#8fe8ff"});break}case"breath":{at.play("magic");const l=n?7:4,c=Math.atan2(s.x,s.z);for(let h=0;h<l;h++){const f=(h/(l-1)-.5)*(n?.9:.65),d=c+f;this.projectiles.spawn({kind:"rainbow",team:"player",pos:r,vel:new S(Math.sin(d)*(n?13:10),0,Math.cos(d)*(n?13:10)),dmg:o+2,radius:.4,life:n?.55:.36,knockback:2,pierce:!0})}break}}}}function hg(i){const t=new It;switch(i){case"arrow":case"enemyArrow":{const e=i==="enemyArrow"?"#ff5a5a":"#ffd93b";m(.08,.08,.75,"#b8874f",0,0,0,t),m(.16,.16,.2,J(e,{glow:.5}),0,0,.42,t),m(.2,.04,.2,i==="enemyArrow"?"#e04a4a":"#ffffff",0,0,-.34,t);break}case"firebolt":{m(.32,.32,.32,J("#ff7a1a",{glow:1.1}),0,0,0,t),m(.18,.18,.18,J("#fff090",{glow:1.3}),0,0,.14,t);break}case"orb":{m(.3,.3,.3,J("#ff942a",{glow:1.2}),0,0,0,t),m(.16,.16,.16,J("#ffe880",{glow:1.4}),0,0,0,t);break}case"snowball":{m(.28,.28,.28,J("#dff6ff",{glow:.4}),0,0,0,t),m(.16,.16,.32,J("#7ae0ff",{glow:.6}),0,0,0,t);break}case"rainbow":{const e=rs[Math.floor(Math.random()*6)];m(.26,.26,.26,J(e,{glow:1.1}),0,0,0,t);break}case"meteor":{m(.55,.55,.55,J("#ff6a1a",{glow:1.2}),0,0,0,t),m(.34,.34,.34,J("#fff288",{glow:1.4}),0,0,0,t);break}case"acorn":{m(.32,.34,.32,"#9a6430",0,0,0,t),m(.38,.16,.38,"#5a3a18",0,.18,0,t);break}case"gear":{m(.52,.12,.52,J("#ffd93b",{glow:.7}),0,0,0,t);const e=m(.52,.12,.52,J("#f0a820",{glow:.6}),0,0,0,t);e.rotation.y=Math.PI/4,m(.2,.16,.2,J("#5ff2ff",{glow:1.2}),0,0,0,t);break}case"royalOrb":{m(.42,.42,.42,J("#ff5ae0",{glow:1.2}),0,0,0,t),m(.24,.24,.24,J("#ffd93b",{glow:1.4}),0,0,0,t);break}case"bubble":{const e=new Gt(new La(.42,12,10),new oe({color:"#7ef8ff",transparent:!0,opacity:.65,depthWrite:!1})),n=new Gt(new We(.14,.14,.14),new oe({color:"#ffffff"}));n.position.set(-.14,.16,.28),t.add(e,n);break}case"crystalBolt":{const e=m(.26,.26,.65,J("#4cf6ff",{glow:1.3}),0,0,0,t);e.rotation.z=Math.PI/4,m(.16,.16,.35,J("#ffffff",{glow:1.6}),0,0,.2,t);break}case"bouncingOrb":{m(.54,.54,.54,J("#4cf8ff",{glow:1.4}),0,0,0,t).rotation.set(Math.PI/4,Math.PI/4,0),m(.3,.3,.3,J("#ffffff",{glow:1.7}),0,0,0,t);break}case"electricWave":{m(1.5,.14,.28,J("#4cf8ff",{glow:1.5}),0,0,0,t),m(1.2,.1,.16,J("#ffffff",{glow:1.7}),0,.04,.1,t);break}case"solarWave":{m(1.75,.16,.32,J("#ffe44d",{glow:1.4}),0,0,0,t),m(1.3,.12,.18,J("#ffffff",{glow:1.7}),0,.04,.12,t);break}case"homingStar":{const e=rs[Math.floor(Math.random()*6)];m(.38,.38,.38,J(e,{glow:1.4}),0,0,0,t).rotation.set(Math.PI/4,Math.PI/4,0),m(.2,.2,.2,J("#ffffff",{glow:1.7}),0,0,0,t);break}default:m(.24,.24,.24,J("#ffffff",{glow:.8}),0,0,0,t)}return t}class fg{constructor(t,e){this.scene=t,this.fx=e,this.list=[],this.waveRings=[]}spawn({kind:t,team:e="player",pos:n,vel:s,dmg:a=10,radius:o=.4,life:r=2,knockback:l=2.5,slow:c=0,aoe:h=0,gravity:f=0,spin:d=0,trailColor:u=null,pierce:_=!1,trapBubble:x=!1,bounces:g=0,homing:p=!1}){const A=hg(t);A.position.copy(n),Math.hypot(s.x,s.z)>.01&&(A.rotation.y=Math.atan2(s.x,s.z)),this.scene.add(A),this.list.push({kind:t,team:e,mesh:A,pos:n.clone(),vel:s.clone(),dmg:a,radius:o,life:r,knockback:l,slow:c,aoe:h,gravity:f,spin:d,trailColor:u,pierce:_,trapBubble:x,bounces:g,homing:p,hitSet:new Set,trailT:0})}spawnWaveRing({pos:t,maxRadius:e=15,speed:n=7.2,dmg:s=18,color:a="#4cf4ff"}){const o=new nn(.86,1,48),r=new oe({color:a,transparent:!0,opacity:.88,side:me,depthWrite:!1}),l=new Gt(o,r);l.rotation.x=-Math.PI/2,l.position.set(t.x,.16,t.z),l.scale.setScalar(1.6),this.scene.add(l),this.waveRings.push({mesh:l,geo:o,mat:r,center:t.clone(),r:1.6,maxRadius:e,speed:n,dmg:s,hitPlayer:!1})}clear(){for(const t of this.list)this.scene.remove(t.mesh);this.list.length=0;for(const t of this.waveRings)this.scene.remove(t.mesh),t.geo.dispose(),t.mat.dispose();this.waveRings.length=0}update(t,{player:e,pet:n,enemies:s,level:a}){for(let o=this.waveRings.length-1;o>=0;o--){const r=this.waveRings[o];if(r.r+=r.speed*t,r.mesh.scale.setScalar(r.r),r.mat.opacity=Math.max(0,.92*(1-r.r/r.maxRadius)),!r.hitPlayer){const l=Math.hypot(e.pos.x-r.center.x,e.pos.z-r.center.z);if(Math.abs(l-r.r)<.72){r.hitPlayer=!0;const c=e.pos.clone().sub(r.center).setY(0).normalize();e.takeDamage(r.dmg,c)}}r.r>=r.maxRadius&&(this.scene.remove(r.mesh),r.geo.dispose(),r.mat.dispose(),this.waveRings.splice(o,1))}for(let o=this.list.length-1;o>=0;o--){const r=this.list[o];if(r.life-=t,r.gravity&&(r.vel.y+=r.gravity*t),r.homing&&r.team==="player"){let h=null,f=14;for(const d of s){if(!d.alive||r.hitSet.has(d))continue;const u=Math.hypot(d.pos.x-r.pos.x,d.pos.z-r.pos.z);u<f&&(f=u,h=d)}if(h){const d=Math.max(10,r.vel.length()),u=new S(h.pos.x-r.pos.x,0,h.pos.z-r.pos.z).normalize().multiplyScalar(d);r.vel.lerp(u,Math.min(1,t*8))}}const l=r.pos.clone().addScaledVector(r.vel,t);r.bounces>0&&r.gravity===0&&(a.hitsCollider(l.x,l.z,r.radius*.65)||!a.isLand(l.x,l.z))&&(r.bounces--,a.isLand(r.pos.x-r.vel.x*t,r.pos.z+r.vel.z*t)&&!a.hitsCollider(r.pos.x-r.vel.x*t,r.pos.z+r.vel.z*t,r.radius*.65)?r.vel.x=-r.vel.x:r.vel.z=-r.vel.z,this.fx.burst(r.pos,{count:7,colors:["#4cf8ff","#ffffff"],speed:4,up:3,size:.12,life:.3}),l.copy(r.pos).addScaledVector(r.vel,t)),r.pos.copy(l),r.kind==="bubble"?r.mesh.position.set(r.pos.x,r.pos.y+Math.sin(r.life*8)*.14,r.pos.z):r.mesh.position.copy(r.pos),r.spin?(r.mesh.rotation.x+=r.spin*t,r.mesh.rotation.z+=r.spin*.7*t):r.vel.lengthSq()>.1&&r.mesh.lookAt(r.pos.clone().add(r.vel)),r.trailColor&&(r.trailT-=t,r.trailT<=0&&(r.trailT=.04,this.fx.particle(r.pos,new S((Math.random()-.5)*.8,.5,(Math.random()-.5)*.8),{color:r.trailColor,size:.12,life:.25,grav:0,floor:!1})));let c=r.life<=0;if(!c&&r.gravity<0&&r.pos.y<=.15&&(c=!0,r.aoe>0)){this.fx.ring(r.pos,r.aoe,r.kind==="meteor"?"#ff942a":"#7cff6b",.4),this.fx.burst(r.pos,{count:14,colors:["#ff942a","#ffd93b","#ffffff"],speed:5,up:4,size:.16}),this.fx.shake(.35);for(const h of s){if(!h.alive)continue;if(Math.hypot(h.pos.x-r.pos.x,h.pos.z-r.pos.z)<=r.aoe+h.radius){const d=h.pos.clone().sub(r.pos).setY(0).normalize();h.takeDamage(r.dmg,{knockDir:d,knockback:r.knockback,slow:r.slow,bypassShield:!0})}}}if(!c&&r.bounces===0&&r.pos.y<1.6&&r.gravity===0&&a.hitsCollider(r.pos.x,r.pos.z,r.radius*.5)&&(c=!0,this.fx.burst(r.pos,{count:5,colors:["#ffffff","#ffd93b"],speed:3,up:2,size:.1,life:.3})),!c&&r.team==="player")for(const h of s){if(!h.alive||r.hitSet.has(h))continue;if(Math.hypot(h.pos.x-r.pos.x,h.pos.z-r.pos.z)<h.radius+r.radius){const d=r.vel.clone().setY(0).normalize();if(h.takeDamage(r.dmg,{knockDir:d,knockback:r.knockback,slow:r.slow,attackerPos:r.pos}),r.hitSet.add(h),r.aoe>0){this.fx.ring(r.pos,r.aoe,"#ffae2a",.35);for(const u of s)!u.alive||u===h||Math.hypot(u.pos.x-r.pos.x,u.pos.z-r.pos.z)<=r.aoe+u.radius&&u.takeDamage(Math.round(r.dmg*.7),{knockDir:d,knockback:r.knockback*.6,slow:r.slow,bypassShield:!0})}if(!r.pierce){c=!0;break}}}else if(!c&&r.team==="enemy")if(Math.hypot(e.pos.x-r.pos.x,e.pos.z-r.pos.z)<e.radius+r.radius){const f=r.vel.clone().setY(0).normalize();r.trapBubble?(e.trapInBubble(),r.dmg>0&&e.takeDamage(r.dmg,f)):e.takeDamage(r.dmg,f),c=!0}else n&&!n.napping&&!r.trapBubble&&Math.hypot(n.pos.x-r.pos.x,n.pos.z-r.pos.z)<.65+r.radius&&(n.takeHit(r.dmg),c=!0);c&&(this.scene.remove(r.mesh),this.list.splice(o,1))}}}function dg(){const i=new It,t=J("#ffd93b",{glow:.75}),e=J("#fff6a8",{glow:1.1,flat:!0});return m(.42,.42,.12,t,0,0,0,i),m(.24,.24,.15,e,0,0,0,i),i}function ug(){const i=new It,t=["#4cf8ff","#ff5ae0","#ffd93b","#7cff6b"],e=J(t[Math.floor(Math.random()*t.length)],{glow:1.25}),n=J("#ffffff",{glow:1.5,flat:!0}),s=m(.36,.56,.36,e,0,.08,0,i);s.rotation.y=Math.PI/4;const a=m(.24,.38,.24,e,.2,-.02,.08,i);a.rotation.z=-.35;const o=m(.22,.34,.22,n,-.18,0,-.06,i);return o.rotation.z=.35,i}class pg{constructor(t,e){this.scene=t,this.fx=e,this.items=[],this.onCoinGain=null}spawnHeart(t,e=15){const n=e>=20?.94:.82;this._spawnSprite("heart",t,{value:e,scale:n,magnetRange:6.2})}spawnStars(t,e=4,n=20){const s=n/e;for(let a=0;a<e;a++)this._spawnSprite("star",t,{value:s,scale:.56,magnetRange:8.5})}spawnCoins(t,e,n=!1){if(e<=0)return;const s=n?Math.min(10,Math.max(5,Math.round(e/14))):Math.min(6,Math.max(2,Math.round(e/2.2))),a=n?e>=120?4:e>=70?3:2:0,o=a>0?Math.round(e*.55):0,r=e-o,l=Math.floor(r/s);let c=r-l*s;for(let h=0;h<s;h++){const f=l+(c>0?1:0);c>0&&c--,!(f<=0)&&this._spawn3D("coin",t,{value:f,magnetRange:9.5})}if(a>0){const h=Math.floor(o/a);let f=o-h*a;for(let d=0;d<a;d++){const u=h+(f>0?1:0);f>0&&f--,this._spawn3D("gem",t,{value:u,magnetRange:10.5})}}}_spawnSprite(t,e,{value:n,scale:s,magnetRange:a}){const o=new Os({map:Do(t),transparent:!0,depthWrite:!1}),r=new Pa(o);r.scale.setScalar(s);const l=Math.random()*Math.PI*2,c=2+Math.random()*2.5,h=e.clone();h.y=.85,r.position.copy(h),this.scene.add(r),this.items.push({kind:t,is3D:!1,obj:r,pos:h,vel:new S(Math.cos(l)*c,4.2+Math.random()*2.2,Math.sin(l)*c),value:n,scale:s,magnetRange:a,age:0,life:18})}_spawn3D(t,e,{value:n,magnetRange:s}){const a=t==="gem"?ug():dg(),o=Math.random()*Math.PI*2,r=2.4+Math.random()*3,l=e.clone();l.y=.9,a.position.copy(l),this.scene.add(a),this.items.push({kind:t,is3D:!0,obj:a,pos:l,vel:new S(Math.cos(o)*r,4.8+Math.random()*2.6,Math.sin(o)*r),value:n,scale:1,magnetRange:s,age:0,life:22,spin:5.5+Math.random()*3})}clear(){for(const t of this.items)this.scene.remove(t.obj),!t.is3D&&t.obj.material&&t.obj.material.dispose();this.items.length=0}update(t,e){const n=e.pos.clone();n.y=.9;for(let s=this.items.length-1;s>=0;s--){const a=this.items[s];if(a.age+=t,a.life-=t,a.life<=0){this._remove(s);continue}a.vel.y-=14*t,a.pos.addScaledVector(a.vel,t),a.pos.y<.45&&(a.pos.y=.45,Math.abs(a.vel.y)>1.2?(a.vel.y=-a.vel.y*.52,a.vel.x*=.65,a.vel.z*=.65):(a.vel.y=0,a.vel.x*=.82,a.vel.z*=.82));const o=a.pos.distanceTo(n);if(a.age>.32&&o<a.magnetRange){const l=13+(a.magnetRange-o)*2.8,c=n.clone().sub(a.pos).normalize();a.pos.addScaledVector(c,l*t),a.vel.multiplyScalar(.84)}const r=Math.sin(a.age*7)*.1;if(a.obj.position.set(a.pos.x,a.pos.y+r,a.pos.z),a.is3D)a.obj.rotation.y+=a.spin*t;else{const l=1+Math.sin(a.age*9)*.08;a.obj.scale.setScalar(a.scale*l)}a.age>.25&&o<1.1&&(a.kind==="heart"?(e.heal(a.value),at.play("chime"),this.fx.text(e.pos.clone().add(new S(0,2.2,0)),`+${a.value} HP`,{color:"#ff6b8a",size:.66,life:.95}),this.fx.sparkleRing(e.pos,.95,7,"heart")):a.kind==="star"?(e.addSuper(a.value),at.play("tink"),this.fx.burst(n,{count:4,colors:["#ffd93b","#ffffff"],speed:3,up:2,size:.1,life:.35})):(a.kind==="coin"||a.kind==="gem")&&(Ee.addCoins(a.value),e.stats&&(e.stats.coinsEarned=(e.stats.coinsEarned||0)+a.value),at.play("coin"),this.fx.burst(n,{count:a.kind==="gem"?8:5,colors:a.kind==="gem"?["#4cf8ff","#ff5ae0","#ffd93b","#ffffff"]:["#ffd93b","#fff4a8","#ffffff"],speed:3.8,up:2.8,size:.11,life:.4}),this.fx.text(e.pos.clone().add(new S((Math.random()-.5)*.6,2.35,0)),`+${a.value}g`,{color:a.kind==="gem"?"#8ff8ff":"#ffe44d",stroke:"#5c3600",size:a.kind==="gem"?.62:.52,life:.8}),this.onCoinGain&&this.onCoinGain(a.value)),this._remove(s))}}_remove(t){const e=this.items[t];this.scene.remove(e.obj),!e.is3D&&e.obj.material&&e.obj.material.dispose(),this.items.splice(t,1)}}function mg(){const i=un({skin:"#7cc850",shirt:"#3aa6a6",sleeve:"#3aa6a6",pants:"#5a4aaa",shoes:"#3a3a4a",hands:"#7cc850",headSize:.8,face:{mouth:"grin",pupil:"#1a3a1a",blush:!1,eyeTall:.3}}),t=i.hs;return m(.3,.14,.3,"#3f7a2a",-.12,t+.05,.05,i.head),m(.2,.1,.2,"#3f7a2a",.18,t+.04,-.1,i.head),m(.2,.16,.03,"#5fd0d0",.15,.2,.205,i.body),m(.12,.12,.03,"#ffd447",-.18,.42,.205,i.body),i.colors=["#7cc850","#3aa6a6","#5a4aaa"],i}function gg(){const i="#ecebe2",t=un({skin:i,shirt:"#dddbd0",sleeve:i,pants:"#d2d0c5",shoes:"#b8b6aa",hands:i,headSize:.78,bodyW:.52,limbW:.18,face:{eye:"#2e2a3e",pupil:"#bfeaff",mouth:"smile",mouthColor:"#4a4458",blush:!1,eyeTall:.3}});for(const n of[.18,.32,.46])m(.54,.04,.42,"#b8b6aa",0,n,0,t.body);m(t.hs+.06,.16,t.hs+.06,"#e04a4a",0,t.hs*.92,0,t.head),m(.1,.1,.26,"#e04a4a",.1,t.hs*.85,-t.hs/2-.12,t.head);const e=Q(0,0,0,t.handL);for(let n=-3;n<=3;n++){const s=n/3,a=m(.07,.07,.2,"#8a6a4a",0,-.22*(1-s*s),n*.17,e);a.rotation.x=s*.7}return m(.02,.02,1.04,"#f4f4f4",0,.02,0,e),t.bow=e,t.colors=[i,"#e04a4a","#bfeaff"],t}function _g(){const i=new It,t=Q(0,0,0,i),e=xt("metal"),n="#c07a3e",s=Q(-.45,1,0,t),a=Q(.45,1,0,t);for(const x of[s,a])m(.55,1,.6,e,0,-.5,0,x),m(.68,.26,.82,"#6a4a2a",0,-.87,.08,x);const o=Q(0,1,0,t);m(1.7,1.3,1.1,n,0,.65,0,o),m(1.76,.14,1.16,"#8a5a2a",0,.1,0,o),m(1,.72,.08,"#8a9098",0,.72,.56,o);const r=Q(0,.72,.62,o);m(.5,.5,.06,"#e8b830",0,0,0,r);const l=m(.5,.5,.06,"#e8b830",0,0,0,r);l.rotation.z=Math.PI/4,m(.22,.22,.08,J("#7cff6b",{glow:1}),0,0,.02,r);for(const[x,g]of[[-.7,1.15],[.7,1.15],[-.7,.3],[.7,.3]])m(.1,.1,.06,"#e6ebef",x,g,.56,o);const c=Q(0,.8,-.6,o);for(let x=0;x<3;x++){const g=m(.8,.8,.08,x%2?"#a8803a":"#e8b830",0,0,0,c);g.rotation.z=x*Math.PI/6}const h=Q(0,2.28,.05,t),f=.95;m(1.05,.88,f,e,0,.44,0,h);const d=Q(0,0,0,h);sn(d,f,{glowEyes:"#7cff6b",mouth:"none",eyeY:.6,eyeTall:.28});for(let x=-2;x<=2;x++)m(.08,.16,.04,"#3a3f48",x*.13,.2,f/2+.02,h);m(.44,.08,.05,"#4a4f58",-0,.34,f/2+.03,h),m(1.12,.26,1.02,"#2f4fa0",0,.98,0,h),m(1.14,.06,.42,"#1f2f70",0,.86,.6,h),m(.26,.2,.05,J("#ffd93b",{glow:.5}),0,1,.52,h);const u=Q(-1.1,2,0,t),_=Q(1.1,2,0,t);for(const[x,g]of[[u,-1],[_,1]])m(.68,.52,.76,"#8a9098",g*.05,.08,0,x),m(.46,.9,.5,n,0,-.5,0,x),m(.76,.68,.76,e,0,-1.2,.02,x),m(.78,.1,.78,"#e8b830",0,-.88,.02,x);return i.userData.parts={rig:t,legL:s,legR:a,body:o,head:h,armL:u,armR:_,gearB:c,gearF:r},{root:i,rig:t,legL:s,legR:a,body:o,head:h,armL:u,armR:_,gearB:c,gearF:r,colors:["#c07a3e","#8a9098","#e8b830","#7cff6b"]}}function xg(){const i=new It,t=Q(0,0,0,i),e=xt("wood"),n=xt("leaves"),s=Q(-.46,.85,0,t),a=Q(.46,.85,0,t);for(const d of[s,a])m(.56,.85,.62,e,0,-.42,0,d),m(.68,.24,.78,"#4a6b28",0,-.74,.08,d);const o=Q(0,.85,0,t);m(1.75,1.35,1.35,e,0,.68,0,o),m(1.86,.36,1.44,n,0,1.24,0,o),m(.7,.45,.08,"#5aa03a",-.25,.55,.69,o),m(.45,.35,.08,"#72bf44",.4,.8,.69,o);const r=Q(0,2.2,.08,t),l=1.05;m(1.18,.96,l,e,0,.48,0,r);const c=Q(0,.04,0,r);sn(c,l,{eye:"#fff8d8",pupil:"#2b4a12",mouth:"grin",mouthColor:"#3a1f0d",blushColor:"#ff96a8",eyeY:.58,eyeTall:.3}),m(1.45,.42,1.35,n,0,1.08,0,r),m(.95,.32,.95,n,0,1.38,-.05,r);for(const[d,u,_,x]of[[-.48,1.28,.52,"#ff4f7b"],[.05,1.56,.28,"#ffd93b"],[.5,1.26,.45,"#ff8af0"],[-.35,1.48,-.35,"#6be4ff"]])m(.24,.22,.24,J(x,{glow:.35}),d,u,_,r);const h=Q(-1.16,1.92,0,t),f=Q(1.16,1.92,0,t);for(const[d,u]of[[h,-1],[f,1]])m(.68,.54,.72,n,u*.05,.08,0,d),m(.5,.95,.52,e,0,-.52,0,d),m(.76,.66,.76,e,0,-1.18,.04,d),m(.8,.16,.8,n,0,-.88,.04,d);return{root:i,rig:t,legL:s,legR:a,body:o,head:r,armL:h,armR:f,colors:["#5fbf3a","#8a5a36","#ffd93b","#ff6b8a"]}}function vg(){const i=new It,t=Q(0,0,0,i),e=xt("metal"),n=xt("gold"),s="#3668c4",a=Q(-.56,1.2,0,t),o=Q(.56,1.2,0,t);for(const _ of[a,o])m(.64,1.2,.7,s,0,-.6,0,_),m(.76,.3,.96,e,0,-1.05,.1,_),m(.68,.14,.74,n,0,-.45,0,_);const r=Q(0,1.2,0,t);m(2.05,1.6,1.28,s,0,.8,0,r),m(2.12,.18,1.34,n,0,.14,0,r),m(1.3,.92,.1,"#26324d",0,.86,.65,r);const l=Q(0,.86,.74,r);for(let _=0;_<3;_++){const x=m(.68,.68,.08,n,0,0,0,l);x.rotation.z=_*Math.PI/6}m(.32,.32,.12,J("#4ff0ff",{glow:1.3}),0,0,.03,l);const c=Q(0,.95,-.72,r);for(let _=0;_<3;_++){const x=m(1.05,1.05,.1,n,0,0,0,c);x.rotation.z=_*Math.PI/6}const h=Q(0,2.78,.06,t),f=1.1;m(1.24,1,f,e,0,.5,0,h),m(1.02,.34,.08,"#1b2438",0,.58,f/2+.02,h),m(.28,.22,.06,J("#5ff2ff",{glow:1.4,flat:!0}),-.24,.58,f/2+.06,h),m(.28,.22,.06,J("#5ff2ff",{glow:1.4,flat:!0}),.24,.58,f/2+.06,h),m(.56,.14,.05,"#2b3448",0,.24,f/2+.03,h),m(.42,.06,.05,J("#ffd93b",{glow:.7,flat:!0}),0,.24,f/2+.05,h),m(1.3,.24,1.16,s,0,1.08,0,h),m(.14,.55,.14,e,0,1.45,0,h),m(.28,.28,.28,J("#ff6b4a",{glow:1.2}),0,1.78,0,h);const d=Q(-1.38,2.45,0,t),u=Q(1.38,2.45,0,t);for(const[_,x]of[[d,-1],[u,1]])m(.82,.64,.88,n,x*.06,.1,0,_),m(.56,1.05,.6,s,0,-.58,0,_),m(.92,.82,.92,e,0,-1.36,.04,_),m(.45,.45,.1,J("#5ff2ff",{glow:1}),0,-1.36,.52,_);return{root:i,rig:t,legL:a,legR:o,body:r,head:h,armL:d,armR:u,gearB:c,gearF:l,colors:["#3668c4","#ffd93b","#5ff2ff","#a7b0ba"]}}function Mg(){const i=new It,t=Q(0,0,0,i),e=xt("gold"),n=xt("metal"),s="#6a38b8",a="#d63a52",o=Q(-.68,1.42,0,t),r=Q(.68,1.42,0,t);for(const p of[o,r])m(.76,1.42,.82,s,0,-.71,0,p),m(.88,.36,1.1,e,0,-1.24,.12,p),m(.8,.18,.86,e,0,-.45,0,p);const l=Q(0,1.42,0,t);m(2.45,1.92,1.5,s,0,.96,0,l),m(2.54,.24,1.58,e,0,.16,0,l),m(2.54,.24,1.58,e,0,1.82,0,l);const c=Q(0,1.02,.82,l);for(let p=0;p<4;p++){const A=m(.86,.86,.1,e,0,0,0,c);A.rotation.z=p*Math.PI/8}m(.42,.42,.14,J("#ff5ae0",{glow:1.4}),0,0,.04,c);const h=m(2.2,2.35,.14,a,0,.55,-.84,l);h.rotation.x=.14,m(2.26,.22,.18,"#fff7e6",0,1.72,-.82,l);const f=Q(0,1.25,-.96,l);for(let p=0;p<3;p++){const A=m(1.35,1.35,.1,e,0,0,0,f);A.rotation.z=p*Math.PI/6}const d=Q(0,3.34,.08,t),u=1.26;m(1.42,1.18,u,n,0,.59,0,d);const _=Q(0,.05,0,d);sn(_,u,{glowEyes:"#ffd93b",mouth:"none",eyeY:.62,eyeTall:.26}),m(.76,.16,.1,"#ffffff",0,.36,u/2+.06,d),m(.22,.22,.1,"#ffffff",-.42,.42,u/2+.06,d),m(.22,.22,.1,"#ffffff",.42,.42,u/2+.06,d),m(.44,.1,.05,"#2a1838",0,.2,u/2+.04,d),m(1.52,.32,1.38,e,0,1.3,0,d);for(const[p,A]of[[-.56,.56],[0,.58],[.56,.56],[-.56,-.56],[.56,-.56]])m(.24,.44,.24,e,p,1.66,A,d);m(.26,.26,.1,J("#ff3b5c",{glow:1.2}),0,1.36,.72,d),m(.2,.2,.1,J("#4fd8ff",{glow:1.2}),-.5,1.36,.72,d),m(.2,.2,.1,J("#7cff6b",{glow:1.2}),.5,1.36,.72,d);const x=Q(-1.66,2.95,0,t),g=Q(1.66,2.95,0,t);for(const[p,A]of[[x,-1],[g,1]])m(1,.82,1.05,e,A*.08,.14,0,p),m(.68,1.28,.72,s,0,-.68,0,p),m(1.12,1,1.12,e,0,-1.62,.05,p),m(.55,.55,.14,J("#ff5ae0",{glow:1.2}),0,-1.62,.62,p);return{root:i,rig:t,legL:o,legR:r,body:l,head:d,armL:x,armR:g,gearB:f,gearF:c,colors:["#6a38b8","#ffd93b","#ff5ae0","#d63a52","#4fd8ff"]}}function yg(){const i=un({skin:"#76c44e",shirt:"#3a868c",sleeve:"#3a868c",pants:"#3e4c68",shoes:"#5a3b22",hands:"#76c44e",headSize:.74,face:{mouth:"grin",pupil:"#1a3818",blush:!1,eyeTall:.28}}),t=i.hs;for(const o of[-.18,.18])m(.09,.56,.44,"#6e4526",o,.34,0,i.body);m(.7,.11,.44,"#5a3820",0,.1,0,i.body),m(.14,.12,.05,"#e8b830",0,.1,.23,i.body);const e=xt("barrelWood"),n="#68737d";m(.98,.14,.98,e,0,t+.12,0,i.head),m(.98,.92,.14,e,0,t*.54,-.44,i.head),m(.14,.92,.92,e,-.44,t*.54,0,i.head),m(.14,.92,.92,e,.44,t*.54,0,i.head),m(1.02,.12,1.02,n,0,.04,0,i.head),m(1.02,.1,1.02,n,0,t+.04,0,i.head);for(const o of[-1,1])m(.12,.28,.28,"#4a535c",o*.54,t*.54,0,i.head);m(.94,.12,.12,n,0,t*.94,.44,i.head),m(.94,.12,.12,n,0,t*.12,.44,i.head);const s=new Gt(new We(.74,.68,.04),new oe({color:"#9ff6ff",transparent:!0,opacity:.28,depthWrite:!1}));s.position.set(0,t*.53,.46),s.userData.noFlash=!0,i.head.add(s);for(const[o,r,l,c,h,f]of[[-.22,t+.22,.18,.22,.12,.45],[.18,t+.23,-.1,.28,.12,.36],[.36,t+.04,.32,.14,.42,.12],[-.38,t+.06,.28,.12,.34,.12]])m(c,h,f,"#4b9e3d",o,r,l,i.head);const a=Q(0,0,0,i.handR);return a.rotation.x=-.55,m(.09,.09,1.25,xt("wood"),0,0,.45,a),m(.34,.07,.56,xt("plank"),0,0,1.24,a),i.weapon=a,i.colors=["#76c44e","#8c5a32","#52deec","#4b9e3d"],i}function gc(i=!1){const t=new It,e=Q(0,0,0,t),n=i?.52:1.08,s=new Da({color:"#5cf4eb",emissive:new Ht("#1ea8b8"),emissiveIntensity:.55,transparent:!0,opacity:.68}),a=new Gt(new We(n,n,n),s);a.position.y=n/2,a.castShadow=!0,e.add(a),m(n*.58,n*.58,n*.58,J("#22bfd0",{glow:.7}),0,n*.48,0,e),m(n*.22,n*.12,n*.12,J("#ffffff",{glow:.9,flat:!0}),-n*.28,n*.82,n*.44,e);const o=Q(0,0,0,e);return sn(o,n,{eye:"#102830",pupil:"#0b1c22",mouth:"smile",mouthColor:"#10303a",blushColor:"#88fff6",eyeY:.54,mouthY:.28,eyeTall:.22}),{root:t,rig:e,outer:a,size:n,colors:["#5cf4eb","#22bfd0","#b6ffff"]}}function Sg(){const i="#ecebe2",t=un({skin:i,shirt:"#dddbd0",sleeve:i,pants:"#d2d0c5",shoes:"#b8b6aa",hands:i,headSize:.78,bodyW:.52,limbW:.18,face:{eye:"#2b283a",pupil:"#8be8ff",mouth:"smile",mouthColor:"#484356",blush:!1,eyeTall:.28}});for(const a of[.18,.32,.46])m(.54,.04,.42,"#a8a69a",0,a,0,t.body);const e=Q(-.08,.08,.28,t.handL);m(.86,1.04,.14,xt("mossyCrypt"),0,0,0,e),m(.92,.1,.18,"#5a6b6c",0,.5,0,e),m(.92,.1,.18,"#5a6b6c",0,-.5,0,e);const n=J("#a2c8be",{glow:.35});m(.46,.08,.05,n,0,.2,.09,e),m(.08,.44,.05,n,.2,.02,.09,e),m(.42,.08,.05,n,.02,-.18,.09,e),m(.08,.26,.05,n,-.16,-.04,.09,e),m(.22,.08,.05,n,-.02,.05,.09,e),m(.32,.14,.18,"#4f9e44",-.22,.54,.02,e),t.shield=e;const s=Q(0,0,0,t.handR);return s.rotation.x=-.5,m(.14,.06,.88,xt("metal"),0,0,.62,s),m(.36,.08,.09,"#7a5230",0,0,.18,s),m(.08,.08,.24,"#5a3a20",0,0,.02,s),t.weapon=s,t.colors=[i,"#6f8588","#4f9e44","#a7b0ba"],t}function bg(){const i=new It,t=Q(0,.85,0,i),e="#3d80c8",n="#f4e09a",s="#e8c468";m(.95,.5,.95,e,0,.22,0,t),m(.95,.44,.95,n,0,-.22,0,t),m(.78,.16,.78,e,0,.52,0,t),m(.78,.14,.78,n,0,-.48,0,t);const a=Q(0,-.35,0,t);sn(a,.96,{mouth:"o",mouthColor:"#c8723a",eyeY:.52,mouthY:.26,pupil:"#162844"});const o=[[0,.66,0],[.55,.26,.3],[-.55,.26,.3],[.55,.26,-.3],[-.55,.26,-.3],[.54,-.24,.28],[-.54,-.24,.28],[.3,.56,.32],[-.3,.56,.32],[.3,.56,-.32],[-.3,.56,-.32],[0,-.62,.2],[0,.2,-.58],[0,-.2,-.58]];for(const[h,f,d]of o)m(.14,.14,.14,f>0?"#68b4f4":s,h,f,d,t);const r=Q(-.54,0,.05,t);m(.28,.14,.24,"#7ac6ff",-.14,0,0,r);const l=Q(.54,0,.05,t);m(.28,.14,.24,"#7ac6ff",.14,0,0,l);const c=Q(0,.04,-.52,t);return m(.1,.44,.34,"#5ba8ee",0,0,-.16,c),{root:i,rig:t,finL:r,finR:l,tail:c,colors:[e,n,"#7ac6ff","#ffd93b"]}}function wg(){const i=new It,t=Q(0,1.5,0,i),e="#6e42ad",n="#4a2a7d",s=J("#4ef6ff",{glow:1});m(.46,.52,.42,n,0,-.14,0,t);const a=Q(0,.08,.1,t),o=.54;m(o,o,o,e,0,o/2,0,a),sn(a,o,{glowEyes:"#ff96e6",mouth:"smile",mouthColor:"#ffffff",eyeY:.52,mouthY:.22});for(const c of[-1,1])m(.14,.26,.12,e,c*.2,o+.1,0,a),m(.08,.16,.05,"#b67aff",c*.2,o+.08,.05,a);const r=Q(-.22,.06,-.04,t);m(.75,.06,.48,e,-.38,0,0,r),m(.48,.06,.36,e,-.92,.05,.04,r),m(1.18,.08,.09,s,-.6,.02,.24,r),m(.95,.07,.08,s,-.58,.02,-.22,r);const l=Q(.22,.06,-.04,t);return m(.75,.06,.48,e,.38,0,0,l),m(.48,.06,.36,e,.92,.05,.04,l),m(1.18,.08,.09,s,.6,.02,.24,l),m(.95,.07,.08,s,.58,.02,-.22,l),{root:i,rig:t,head:a,wingL:r,wingR:l,colors:[e,"#4ef6ff","#b67aff","#ff96e6"]}}function Eg(){const i=new It,t=Q(0,0,0,i),e="#e6722a",n="#f5923e",s="#b64a16",a=xt("mossyCrypt"),o=Q(0,.72,0,t);m(1.9,.85,1.85,e,0,.32,0,o),m(1.65,.3,1.55,n,0,.8,0,o);for(const f of[-.42,.42])m(.16,.34,.16,e,f,.72,.88,o),m(.26,.26,.22,"#ffffff",f,.92,.92,o),m(.14,.14,.06,"#1e1828",f,.92,1.04,o);m(.56,.1,.06,"#5c1f0a",0,.28,.94,o);const r=Q(0,.95,-.1,o);m(1.85,.36,1.55,a,0,.14,0,r);for(const f of[-.66,.66])m(.42,1.15,.48,a,f,.85,0,r);m(1.76,.42,.54,a,0,1.56,0,r),m(1.25,.24,.48,xt("cryptStone"),0,1.84,0,r),m(.45,.22,.58,"#4ea042",-.52,1.72,.04,r),m(.22,.58,.14,"#4ea042",-.78,1.24,.28,r),m(.32,.18,.56,"#5ab84c",.48,.36,.45,r);const l=[];for(const f of[-1,1])for(let d=0;d<3;d++){const u=.48-d*.48,_=Q(f*.92,.55,u,t);m(.68,.22,.22,s,f*.34,.02,0,_);const x=m(.22,.68,.22,e,f*.68,-.26,0,_);x.rotation.z=f*.22,l.push({p:_,sx:f,i:d})}const c=Q(-.98,.85,.72,t),h=Q(.98,.85,.72,t);for(const[f,d]of[[c,-1],[h,1]])m(.42,.38,.65,s,d*.18,0,.28,f),m(.76,.64,.92,n,d*.26,.06,.95,f),m(.3,.22,.48,e,d*.04,.22,1.54,f),m(.3,.2,.46,s,d*.04,-.14,1.52,f);return{root:i,rig:t,body:o,legs:l,armL:c,armR:h,colors:[e,n,"#6f8588","#4ea042","#7ef6ff"]}}function Tg(){const i="#ecebe2",t="#225e66",e="#59328f",n=xt("gold"),s=un({skin:i,shirt:t,sleeve:t,pants:e,shoes:"#2c1f44",hands:i,headSize:.92,legH:.78,bodyH:.98,bodyW:.88,limbW:.3,face:{eye:"#1a1e2e",pupil:"#5ff6ff",mouth:"smile",mouthColor:"#363244",blush:!1,eyeTall:.3}}),a=s.hs;m(1.06,.72,.66,e,0,-.34,0,s.body),m(1.1,.12,.7,n,0,-.66,0,s.body),m(.32,.92,.48,e,0,.42,.04,s.body),m(.92,.12,.48,n,0,.12,0,s.body),m(.24,.28,.08,J("#4ff4ff",{glow:1.2}),0,.68,.26,s.body);for(const c of[s.armL,s.armR])m(.46,.24,.48,e,0,.04,0,c),m(.48,.08,.5,n,0,.16,0,c);m(a+.18,.22,a+.18,t,0,a+.06,0,s.head),m(.14,a+.1,a+.18,t,-(a/2+.09),a*.52,0,s.head),m(.14,a+.1,a+.18,t,a/2+.09,a*.52,0,s.head),m(a+.18,a+.12,.16,t,0,a*.52,-(a/2+.08),s.head),m(a+.22,.24,a+.22,n,0,a+.24,0,s.head);for(const[c,h]of[[-.4,.44],[0,.46],[.4,.44],[-.4,-.44],[.4,-.44]])m(.18,.28,.18,n,c,a+.48,h,s.head);m(.18,.18,.06,J("#4ff4ff",{glow:1.3}),0,a+.26,a/2+.14,s.head);const o=Q(0,0,0,s.handR);m(.12,2.35,.12,xt("metal"),0,.45,0,o),m(.32,.14,.32,n,0,1.56,0,o);const r=Q(0,1.98,0,o),l=m(.38,.58,.38,J("#52ecff",{glow:1.3}),0,0,0,r);return l.rotation.y=Math.PI/4,m(.22,.72,.22,J("#d6ffff",{glow:1.5}),0,.04,0,r),s.root.scale.setScalar(1.28),s.staff=o,s.crystal=r,s.colors=[t,e,"#ffd93b","#52ecff",i],s}function Ag(){const i=new It,t=Q(0,0,0,i),e=xt("mossyCrypt"),n=xt("cryptStone"),s="#52a044",a=J("#4cf8ff",{glow:1.4,flat:!0}),o=Q(-.74,1.5,0,t),r=Q(.74,1.5,0,t);for(const[g,p]of[[o,-1],[r,1]])m(.84,1.5,.9,e,0,-.75,0,g),m(.96,.36,1.12,n,0,-1.32,.1,g),m(.46,.1,.06,a,0,-.58,.47,g),m(.1,.34,.06,a,p*.16,-.78,.47,g),m(.42,.18,.4,s,p*.2,-.15,.28,g);const l=Q(0,1.5,0,t);m(2.65,2.05,1.58,e,0,1.02,0,l),m(2.74,.3,1.66,s,0,1.98,0,l),m(.92,.92,.16,"#26383e",0,1.08,.78,l);const c=Q(0,1.08,.9,l);m(.56,.56,.56,J("#4cf8ff",{glow:1.5}),0,0,0,c).rotation.set(Math.PI/4,Math.PI/4,0),m(.28,.28,.28,J("#ffffff",{glow:1.8,flat:!0}),0,0,.1,c);for(const g of[-1,1])m(.42,.1,.06,a,g*.85,1.32,.81,l),m(.1,.44,.06,a,g*.98,1.12,.81,l),m(.34,.1,.06,a,g*.82,.92,.81,l);const f=Q(0,3.55,.08,t),d=1.24;m(1.38,1.16,d,e,0,.58,0,f),m(1.44,.24,d+.08,s,0,1.18,0,f);const u=Q(0,.06,0,f);sn(u,d,{glowEyes:"#62fbff",mouth:"none",eyeY:.58,eyeTall:.22}),m(.84,.14,.08,n,0,.92,d/2+.03,f),m(.54,.1,.06,"#28363a",0,.22,d/2+.03,f);const _=Q(-1.76,3.12,0,t),x=Q(1.76,3.12,0,t);for(const[g,p]of[[_,-1],[x,1]])m(1.08,.92,1.12,e,ga(p)*.08,.16,0,g),m(1.12,.22,1.16,s,ga(p)*.08,.62,0,g),m(.76,1.36,.82,n,0,-.72,0,g),m(1.16,1.06,1.16,e,0,-1.72,.06,g),m(.42,.1,.06,a,ga(p)*.1,.18,.58,g),m(.1,.42,.06,a,ga(p)*.25,.02,.58,g),m(.46,.1,.06,a,0,-1.62,.66,g),m(.1,.4,.06,a,0,-1.8,.66,g);return{root:i,rig:t,legL:o,legR:r,body:l,head:f,armL:_,armR:x,core:c,colors:["#6f8588","#52a044","#4cf8ff","#ffffff"]}}function ga(i){return i<0?-1:1}const Rg={zombie:{name:"Goofy Zombie",hp:60,speed:2.55,radius:.55,dmg:14,range:1.48,cd:1.18,stars:16,coins:[5,8],heartChance:1,heartValue:15,build:mg},skeleton:{name:"Skeleton Archer",hp:49,speed:2.8,radius:.52,dmg:12,range:8.8,cd:1.75,stars:20,coins:[5,8],heartChance:1,heartValue:15,build:gg},boss:{name:"CAPTAIN CLANK JR.",tier:"MINI-BOSS",tierClass:"mini",hp:690,damageScale:.7,speed:2.45,radius:1.25,dmg:24,slamDmg:29,chargeDmg:22,punchDmg:19,slamRad:4.3,range:2.4,cd:1.35,stars:45,coins:[40,40],heartDrops:3,heartValue:20,build:_g,isBoss:!0},bramble:{name:"BRAMBLE CHOMPER",tier:"MINI-BOSS",tierClass:"mini",hp:648,damageScale:.7,speed:2.35,radius:1.3,dmg:22,slamDmg:26,punchDmg:18,slamRad:4.5,range:2.5,cd:1.4,stars:45,coins:[40,40],heartDrops:3,heartValue:20,build:xg,isBoss:!0},midboss:{name:"GENERAL GEARBOT",tier:"MIDDLE BOSS",tierClass:"middle",hp:1044,damageScale:.7,speed:2.55,radius:1.45,dmg:26,slamDmg:32,chargeDmg:24,punchDmg:22,slamRad:4.9,range:2.8,cd:1.25,stars:65,coins:[75,75],heartDrops:4,heartValue:20,build:vg,isBoss:!0},finalboss:{name:"EMPEROR CLANK-REX",tier:"FINAL BOSS",tierClass:"final",hp:1548,damageScale:.7,speed:2.65,radius:1.7,dmg:30,slamDmg:34,chargeDmg:26,punchDmg:24,slamRad:5.5,range:3.1,cd:1.15,stars:100,coins:[150,150],heartDrops:5,heartValue:20,build:Mg,isBoss:!0},bubbleDiver:{name:"Bubble Diver",hp:72,speed:2.65,radius:.58,dmg:17,range:1.6,cd:1.25,stars:18,coins:[5,8],heartChance:1,heartValue:15,build:yg},crystalSlime:{name:"Crystal Slime",hp:66,speed:2.45,radius:.62,dmg:15,range:1.35,cd:1.2,stars:16,coins:[5,8],heartChance:.75,heartValue:15,splits:!0,build:()=>gc(!1)},miniSlime:{name:"Mini Crystal Slime",hp:28,speed:3.1,radius:.36,dmg:10,range:1.05,cd:1.05,stars:12,coins:[2,3],heartChance:1,heartValue:15,build:()=>gc(!0)},shieldSkeleton:{name:"Shield Skeleton",hp:78,speed:2.5,radius:.58,dmg:18,range:1.55,cd:1.25,stars:20,coins:[12,15],heartChance:1,heartValue:15,hasShield:!0,build:Sg},glowPuffer:{name:"Glow-Puffer",hp:58,speed:2.75,radius:.58,dmg:0,range:2.4,cd:2.6,stars:18,coins:[12,15],heartChance:1,heartValue:15,flying:!0,build:bg},crystalBat:{name:"Crystal Bat",hp:54,speed:3.55,radius:.5,dmg:16,range:7.5,cd:2.2,stars:18,coins:[2,3],heartChance:1,heartValue:15,flying:!0,build:wg},snapperClaw:{name:"SNAPPER CLAW",tier:"MINI-BOSS",tierClass:"mini",hp:780,damageScale:.7,speed:2.8,radius:1.5,dmg:24,slamDmg:28,punchDmg:20,slamRad:4.6,range:2.7,cd:1.3,stars:55,coins:[40,40],heartDrops:3,heartValue:20,build:Eg,isBoss:!0},cryptCaller:{name:"CRYPT CALLER",tier:"MIDDLE BOSS",tierClass:"middle",hp:1180,damageScale:.7,speed:2.65,radius:1.1,dmg:26,slamDmg:30,punchDmg:20,slamRad:5,range:7.5,cd:1.4,stars:75,coins:[75,75],heartDrops:4,heartValue:20,build:Tg,isBoss:!0},sunkenTitan:{name:"THE SUNKEN TITAN",tier:"BIG BOSS",tierClass:"titan",hp:1750,damageScale:.7,speed:2.5,radius:1.8,dmg:32,slamDmg:36,punchDmg:26,slamRad:5.6,range:3.3,cd:1.2,stars:100,coins:[150,150],heartDrops:5,heartValue:20,build:Ag,isBoss:!0}};class vr{constructor(t,e,n,s,a,o,r,l=null){this.scene=t,this.kind=e,this.spec=Rg[e],this.fx=s,this.projectiles=a,this.pickups=o,this.onDefeat=r,this.onSummon=l,this.model=this.spec.build(),this.root=this.model.root,this.pos=n.clone(),this.pos.y=0,this.yaw=0,this.radius=this.spec.radius,this.maxHp=this.spec.hp,this.hp=this.maxHp,this.alive=!0,this.isBoss=!!this.spec.isBoss,this.phase2=!1,this.animT=Math.random()*6,this.spawnPop=.4,this.flashT=0,this.slowT=0,this.cd=.7+Math.random()*.45,this.knockVel=new S,this.nav={avoidSide:Math.random()<.5?1:-1},this.state="chase",this.stateT=0,this.slamCd=2.8,this.specialCd=4.6,this.summonCd=8.5,this.bubbleCd=3.2,this.beamTicks=0,this.beamAngle=0,this.strafeDir=Math.random()<.5?1:-1,this.strafeT=2.4,this.chargeDir=new S,this.leapStart=new S,this.leapTarget=new S,this.swoopDir=new S,this.telegraph=null,this.isBoss||this._buildMiniBar(),this.root.position.copy(this.pos),this.root.scale.setScalar(.01),t.add(this.root),this.fx.puff(this.pos,this.isBoss?14:7,"#ffffff"),at.play("spawn")}_buildMiniBar(){const t=new It;t.position.y=this.kind==="crystalBat"?2.55:this.kind==="miniSlime"?1.15:2.35;const e=new Gt(new Ti(1.1,.16),new oe({color:"#1b1d2a",side:me})),n=new Gt(new Ti(1.02,.1),new oe({color:"#ff5268",side:me}));n.position.z=.01,e.userData.noFlash=n.userData.noFlash=!0,t.add(e,n),t.visible=!1,this.root.add(t),this.bar={g:t,fill:n}}takeDamage(t,{knockDir:e=null,knockback:n=2.5,crit:s=!1,slow:a=0,word:o=null,attackerPos:r=null,bypassShield:l=!1}={}){if(!this.alive)return;if(this.spec.hasShield&&!l&&r){const h=Math.atan2(r.x-this.pos.x,r.z-this.pos.z);if(Math.abs(be(this.yaw,h))<1.12){at.play("tink"),this.fx.burst(this.pos.clone().add(new S(Math.sin(this.yaw)*.6,1.1,Math.cos(this.yaw)*.6)),{count:10,colors:["#ffffff","#ffd93b","#bfeaff"],speed:5,up:3,size:.12,life:.35}),this.fx.text(this.pos.clone().add(new S(0,2.25,0)),"CLANG!",{color:"#e8f6ff",stroke:"#2c4654",size:.66,life:.7}),e&&this.knockVel.copy(e).setY(0).normalize().multiplyScalar(1.8);return}}const c=this.spec.damageScale?Math.max(1,Math.round(t*this.spec.damageScale)):t;if(this.hp=Math.max(0,this.hp-c),this.flashT=.12,ls(this.root,!0,os),a>0&&(this.slowT=Math.max(this.slowT,a)),this.bar){this.bar.g.visible=!0;const h=Math.max(.01,this.hp/this.maxHp);this.bar.fill.scale.x=h,this.bar.fill.position.x=-(1-h)*.51}if(at.play("bonk"),this.fx.bonk(this.pos,o),this.fx.damage(this.pos,c,{crit:s}),e&&!this.isBoss?this.knockVel.copy(e).setY(0).normalize().multiplyScalar(n):e&&this.isBoss&&this.knockVel.copy(e).setY(0).normalize().multiplyScalar(n*.16),(this.kind==="finalboss"||this.kind==="sunkenTitan")&&!this.phase2&&this.hp>0&&this.hp<=this.maxHp*.5){this.phase2=!0,at.play("super"),this.fx.shake(.75),this.fx.sparkleRing(this.pos,3.4,18,"star"),this.fx.confetti(this.pos.clone().add(new S(0,2.5,0)),45);const h=this.kind==="sunkenTitan"?"TIDAL OVERDRIVE!":"SUPER ROYAL MODE!";this.fx.text(this.pos.clone().add(new S(0,4.7,0)),h,{color:this.kind==="sunkenTitan"?"#5cf8ff":"#ffd93b",stroke:"#16384c",size:.85,life:1.6})}this.hp<=0&&this.die()}die(){if(this.alive){if(this.alive=!1,this._clearTelegraph(),this.scene.remove(this.root),this.spec.splits&&this.onSummon&&(this.onSummon(this.pos,"miniSlime",2),this.fx.text(this.pos.clone().add(new S(0,1.8,0)),"SPLIT!",{color:"#6ef8ff",stroke:"#124658",size:.62,life:.8})),at.play("pop"),this.fx.pop(this.pos,this.model.colors||["#7cff6b"]),this.isBoss){const t=this.kind==="finalboss"||this.kind==="sunkenTitan"?140:90;this.fx.confetti(this.pos.clone().add(new S(0,2,0)),t),this.fx.shake(.85);const e=this.spec.heartDrops||3,n=this.spec.heartValue||20;for(let s=0;s<e;s++){const a=s/e*Math.PI*2;this.pickups.spawnHeart(this.pos.clone().add(new S(Math.cos(a)*1,0,Math.sin(a)*1)),n)}}else Math.random()<this.spec.heartChance&&this.pickups.spawnHeart(this.pos,this.spec.heartValue||15);if(this.pickups.spawnStars(this.pos,this.isBoss?10:4,this.spec.stars),this.spec.coins){const[t,e]=this.spec.coins,n=t+Math.floor(Math.random()*(e-t+1));this.pickups.spawnCoins(this.pos,n,this.isBoss)}this.onDefeat&&this.onDefeat(this)}}_clearTelegraph(){if(this.telegraph){this.scene.remove(this.telegraph.group);for(const t of this.telegraph.geos)t.dispose();for(const t of this.telegraph.mats)t.dispose();this.telegraph=null}}_createRingTelegraph(t,e,{color:n="#ff3b4f",fillCol:s="#ff4f5e",label:a="DANGER!"}={}){this._clearTelegraph();const o=new It;o.position.set(t.x,.09,t.z);const r=new nn(e-.22,e,44),l=new oe({color:n,transparent:!0,opacity:.95,side:me,depthWrite:!1}),c=new Gt(r,l);c.rotation.x=-Math.PI/2;const h=new Ro(e,44),f=new oe({color:s,transparent:!0,opacity:.24,side:me,depthWrite:!1}),d=new Gt(h,f);d.rotation.x=-Math.PI/2,d.scale.setScalar(.08),o.add(c,d),this.scene.add(o),this.telegraph={group:o,outer:c,fill:d,outerMat:l,fillMat:f,radius:e,center:t.clone(),geos:[r,h],mats:[l,f]},a&&this.fx.text(t.clone().add(new S(0,this.isBoss?3.8:2.2,0)),a,{color:n,stroke:"#3a1420",size:this.isBoss?.74:.56,life:.95}),at.play("warn")}_createLineTelegraph(t,e,n=8.5){this._clearTelegraph();const s=new It;s.position.set(t.x,.1,t.z),s.rotation.y=e;const a=new Ti(1.1,n),o=new oe({color:"#ff4f7b",transparent:!0,opacity:.35,side:me,depthWrite:!1}),r=new Gt(a,o);r.rotation.x=-Math.PI/2,r.position.z=n/2,s.add(r),this.scene.add(s),this.telegraph={group:s,fillMat:o,outerMat:o,geos:[a],mats:[o]},at.play("warn")}cleanup(){this._clearTelegraph(),this.scene.remove(this.root)}update(t,{player:e,pet:n,level:s,camera:a,enemies:o,zoneSpawns:r}){if(!this.alive)return;if(this.animT+=t,this.spawnPop>0){this.spawnPop=Math.max(0,this.spawnPop-t);const d=1-this.spawnPop/.4,u=d<.7?d/.7*1.12:1.12-(d-.7)/.3*.12;this.root.scale.setScalar(Math.max(.01,u))}else this.root.scale.setScalar(1);this.flashT>0&&(this.flashT-=t,this.flashT<=0&&ls(this.root,!1,os)),this.slowT>0&&(this.slowT-=t,Math.random()<t*8&&this.fx.particle(this.pos.clone().add(new S((Math.random()-.5)*.9,1,(Math.random()-.5)*.9)),new S(0,.8,0),{color:"#8fe8ff",size:.12,life:.35,grav:0,floor:!1})),this.bar&&this.bar.g.visible&&this.bar.g.quaternion.copy(a.quaternion),this.knockVel.lengthSq()>.05&&(this.spec.flying?(this.pos.x+=this.knockVel.x*t,this.pos.z+=this.knockVel.z*t):yn(this.pos,this.knockVel.x*t,this.knockVel.z*t,this.radius,s),this.knockVel.multiplyScalar(Math.pow(.06,t))),this.cd>0&&(this.cd-=t);const l=(this.slowT>0?.48:1)*(this.phase2?1.18:1);let c=e;const h=Math.hypot(e.pos.x-this.pos.x,e.pos.z-this.pos.z);n&&!n.napping&&!this.isBoss&&Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z)<h*.55&&(c=n);const f={player:e,pet:n,target:c,level:s,speedMult:l,enemies:o,zoneSpawns:r};switch(this.kind){case"skeleton":this._updateSkeleton(t,f);break;case"bubbleDiver":this._updateBubbleDiver(t,f);break;case"crystalSlime":case"miniSlime":this._updateSlime(t,f);break;case"glowPuffer":this._updateGlowPuffer(t,f);break;case"crystalBat":this._updateCrystalBat(t,f);break;case"snapperClaw":this._updateSnapperClaw(t,f);break;case"cryptCaller":this._updateCryptCaller(t,f);break;case"sunkenTitan":this._updateSunkenTitan(t,f);break;default:this.isBoss?this._updateLevel1Boss(t,f):this._updateMeleeMob(t,f)}this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}_updateMeleeMob(t,{target:e,level:n,speedMult:s,enemies:a}){const o=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,l=Math.hypot(o,r);if(this.state==="windup"){if(this.stateT-=t,this.model.armR.rotation.x=-2.35,this.spec.hasShield||(this.model.armL.rotation.x=-2.35),this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd,this.model.armR.rotation.x=-1,l<=this.spec.range+.65)){const f=new S(o,0,r).normalize();e.takeDamage?e.takeDamage(this.spec.dmg,f):e.takeHit&&e.takeHit(this.spec.dmg)}return}let c=!1,h=Math.atan2(o,r);if(l>this.spec.range){const f=this.spec.speed*s;h=An(this.pos,e.pos,f,t,this.radius,n,this.nav,a),c=!0}else this.cd<=0&&(this.state="windup",this.stateT=.34);this.yaw+=be(this.yaw,h)*Math.min(1,t*10),Gn(this.model,this.animT*.9,c,{armBase:this.spec.hasShield?-.55:-1.35}),this.spec.hasShield&&(this.model.armL.rotation.x=-.9)}_updateBubbleDiver(t,{player:e,target:n,level:s,speedMult:a,enemies:o}){const r=s.isWater&&s.isWater(this.pos.x,this.pos.z),l=r?1.4:1;this.bubbleCd-=t,r&&Math.random()<t*8&&this.fx.particle(this.pos.clone().add(new S(0,.2,0)),new S((Math.random()-.5)*2,2.2,(Math.random()-.5)*2),{color:"#8ff8ff",size:.1,life:.35});const c=n.pos.x-this.pos.x,h=n.pos.z-this.pos.z,f=Math.hypot(c,h);if(this.state==="bubble"){if(this.stateT-=t,this.yaw+=be(this.yaw,Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z))*Math.min(1,t*10),this.stateT<=0){this.state="chase",this.bubbleCd=4.6;const d=new S(Math.sin(this.yaw),0,Math.cos(this.yaw));this.projectiles.spawn({kind:"bubble",team:"enemy",trapBubble:!0,pos:this.pos.clone().add(new S(0,1.35,0)).addScaledVector(d,.7),vel:d.multiplyScalar(7.4),dmg:0,radius:.55,life:3,trailColor:"#9ff8ff"}),at.play("pop")}return}if(this.bubbleCd<=0&&f>3.2&&f<11.5&&e.bubbleT<=0){this.state="bubble",this.stateT=.45;return}this._updateMeleeMob(t,{target:n,level:s,speedMult:a*l,enemies:o})}_updateSlime(t,{target:e,level:n,speedMult:s,enemies:a}){const o=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,l=Math.hypot(o,r),c=this.kind==="miniSlime"?8.5:5.5,h=Math.abs(Math.sin(this.animT*c));this.model.rig.position.y=h*(this.kind==="miniSlime"?.55:.78);const f=1+(.5-h)*.24;this.model.rig.scale.set(f,1/f,f);let d=Math.atan2(o,r);if(l>this.spec.range){const u=this.spec.speed*s*(.45+h*.9);d=An(this.pos,e.pos,u,t,this.radius,n,this.nav,a)}else if(this.cd<=0){this.cd=this.spec.cd;const u=new S(o,0,r).normalize();e.takeDamage?e.takeDamage(this.spec.dmg,u):e.takeHit&&e.takeHit(this.spec.dmg)}this.yaw+=be(this.yaw,d)*Math.min(1,t*10)}_updateGlowPuffer(t,{player:e,level:n,speedMult:s}){this.model.finL.rotation.z=Math.sin(this.animT*14)*.45,this.model.finR.rotation.z=-Math.sin(this.animT*14)*.45,this.model.tail.rotation.y=Math.sin(this.animT*11)*.4,this.model.rig.position.y=.85+Math.sin(this.animT*3.5)*.14;const a=e.pos.x-this.pos.x,o=e.pos.z-this.pos.z,r=Math.hypot(a,o);if(this.yaw+=be(this.yaw,Math.atan2(a,o))*Math.min(1,t*8),this.state==="puff"){this.stateT-=t;const l=1-Math.max(0,this.stateT/1),c=1+l*.62;if(this.model.rig.scale.setScalar(c),this.telegraph&&(this.telegraph.fill.scale.setScalar(.12+l*.88),this.telegraph.fillMat.opacity=.2+l*.35),this.stateT<=0&&(this._clearTelegraph(),this.model.rig.scale.setScalar(1),this.state="chase",this.cd=this.spec.cd,this.fx.ring(this.pos,3.6,"#ffd93b",.4),this.fx.burst(this.pos.clone().add(new S(0,.9,0)),{count:18,colors:["#ffd93b","#7ef8ff","#ffffff","#3d80c8"],speed:5.5,up:4,size:.15,life:.55}),at.play("pop"),r<=3.6+e.radius)){const f=e.pos.clone().sub(this.pos).setY(0).normalize();e.bounce(f,11.5)}return}if(this.model.rig.scale.setScalar(1),r>this.spec.range){const l=this.spec.speed*s,c=this.pos.x+a/r*l*t,h=this.pos.z+o/r*l*t;n.isLand(c,h)&&(this.pos.x=c,this.pos.z=h)}else this.cd<=0&&(this.state="puff",this.stateT=1,this._createRingTelegraph(this.pos,3.6,{color:"#ffd93b",fillCol:"#ffe868",label:"PUFF!"}))}_updateCrystalBat(t,{player:e,level:n,speedMult:s}){this.model.wingL.rotation.z=Math.sin(this.animT*18)*.72,this.model.wingR.rotation.z=-Math.sin(this.animT*18)*.72,this.model.rig.position.y=(this.state==="swoop"?.95:1.55)+Math.sin(this.animT*5)*.15;const a=e.pos.x-this.pos.x,o=e.pos.z-this.pos.z,r=Math.hypot(a,o);if(this.state==="aimSwoop"){this.stateT-=t,this.stateT<=0&&(this._clearTelegraph(),this.state="swoop",this.stateT=.58,this.swoopHit=!1,at.play("whoosh"));return}if(this.state==="swoop"){this.stateT-=t;const l=14.5*s,c=this.pos.x+this.swoopDir.x*l*t,h=this.pos.z+this.swoopDir.z*l*t;n.isLand(c,h)&&(this.pos.x=c,this.pos.z=h),!this.swoopHit&&r<e.radius+.75&&(this.swoopHit=!0,e.takeDamage(this.spec.dmg,this.swoopDir)),this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd);return}if(this.yaw+=be(this.yaw,Math.atan2(a,o))*Math.min(1,t*10),r>this.spec.range){const l=this.spec.speed*s,c=this.pos.x+a/r*l*t,h=this.pos.z+o/r*l*t;n.isLand(c,h)&&(this.pos.x=c,this.pos.z=h)}else if(this.cd<=0&&r>1.8){this.state="aimSwoop",this.stateT=.78;const l=Math.atan2(a,o);this.yaw=l,this.swoopDir.set(Math.sin(l),0,Math.cos(l)),this._createLineTelegraph(this.pos,l,8.5)}}_updateSkeleton(t,{target:e,level:n,speedMult:s,enemies:a}){const o=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,l=Math.hypot(o,r);if(this.state==="shoot"){if(this.yaw+=be(this.yaw,Math.atan2(o,r))*Math.min(1,t*9),this.stateT-=t,this.model.armL.rotation.x=-1.55,this.model.armR.rotation.x=-1.55,this.stateT<=0){this.state="chase",this.cd=this.spec.cd;const d=new S(Math.sin(this.yaw),0,Math.cos(this.yaw));this.projectiles.spawn({kind:"enemyArrow",team:"enemy",pos:this.pos.clone().add(new S(0,1.05,0)).addScaledVector(d,.7),vel:d.multiplyScalar(12.2),dmg:this.spec.dmg,radius:.36,life:2.3,trailColor:"#ff7a7a"}),at.play("shoot")}return}let c=!1,h=Math.atan2(o,r);const f=this.spec.speed*s;if(l>this.spec.range)h=An(this.pos,e.pos,f,t,this.radius,n,this.nav,a),c=!0;else if(l<4.5){const d=new S(this.pos.x-o/Math.max(.1,l)*3,0,this.pos.z-r/Math.max(.1,l)*3);An(this.pos,d,f*.85,t,this.radius,n,this.nav,a),c=!0}else this.cd<=0&&(this.state="shoot",this.stateT=.44,this.fx.sprite(this.pos.clone().add(new S(0,1.5,0)),"sparkle",{life:.35,scale:.7,color:"#ff8888"}));this.yaw+=be(this.yaw,h)*Math.min(1,t*9),Gn(this.model,this.animT,c)}_updateSnapperClaw(t,{player:e,pet:n,level:s,speedMult:a,enemies:o}){const r=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,c=Math.hypot(r,l);this.slamCd-=t,this.specialCd-=t;for(const x of this.model.legs)x.p.rotation.z=Math.sin(this.animT*12+x.i*1.4)*.22*x.sx;if(this.model.armL.rotation.y=Math.sin(this.animT*6)*.16,this.model.armR.rotation.y=-Math.sin(this.animT*6)*.16,this.state==="slam"){this.stateT-=t;const x=1-Math.max(0,this.stateT/1.15);if(this.model.armL.rotation.x=-x*1.8,this.model.armR.rotation.x=-x*1.8,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+x*.9),this.telegraph.fillMat.opacity=.24+x*.36),this.stateT<=0){const g=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.model.armL.rotation.x=0,this.model.armR.rotation.x=0,this.state="chase",this.slamCd=4.4,this._slamImpact(this.pos,g,this.spec.slamDmg,e,n)}return}if(this.state==="beam"){this.stateT-=t;const x=1-Math.max(0,this.stateT/1.5),g=this.beamAngle-.85+x*1.7;if(this.yaw=g,this.beamTicks-=t,this.beamTicks<=0){this.beamTicks=.16;const p=new S(Math.sin(g),0,Math.cos(g));this.projectiles.spawn({kind:"bubble",team:"enemy",trapBubble:!0,pos:this.pos.clone().add(new S(0,1.15,0)).addScaledVector(p,1.5),vel:p.multiplyScalar(10.5),dmg:10,radius:.56,life:1.8,trailColor:"#7ef8ff"}),at.play("pop")}this.stateT<=0&&(this.state="chase",this.specialCd=5.2);return}if(this.yaw+=be(this.yaw,Math.atan2(r,l))*Math.min(1,t*8),this.slamCd<=0&&c<5.6){this.state="slam",this.stateT=1.15,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:"CLAW CRUSH!"});return}if(this.specialCd<=0&&c<13.5){this.state="beam",this.stateT=1.5,this.beamTicks=0,this.beamAngle=Math.atan2(r,l),this.fx.text(this.pos.clone().add(new S(0,3.6,0)),"BUBBLE BEAM!",{color:"#7ef8ff",stroke:"#10445a",size:.72,life:1}),at.play("warn");return}this.strafeT-=t,this.strafeT<=0&&(this.strafeT=2+Math.random()*1.5,this.strafeDir*=-1);const h=Math.atan2(r,l),d=c>4.2?1:-.3,u=this.pos.x+(Math.sin(h)*d+Math.cos(h)*this.strafeDir*.9)*3.5,_=this.pos.z+(Math.cos(h)*d-Math.sin(h)*this.strafeDir*.9)*3.5;An(this.pos,new S(u,0,_),this.spec.speed*a,t,this.radius,s,this.nav,o)}_updateCryptCaller(t,{player:e,pet:n,level:s,speedMult:a,enemies:o,zoneSpawns:r}){this.model.crystal&&(this.model.crystal.rotation.y+=t*3.5);const l=e.pos.x-this.pos.x,c=e.pos.z-this.pos.z,h=Math.hypot(l,c);if(this.slamCd-=t,this.specialCd-=t,this.summonCd-=t,this.state==="slam"){this.stateT-=t;const d=1-Math.max(0,this.stateT/1.15);if(this.model.armR.rotation.x=-2.4,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+d*.9),this.telegraph.fillMat.opacity=.24+d*.36),this.stateT<=0){const u=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.state="chase",this.slamCd=4.8,this._slamImpact(this.pos,u,this.spec.slamDmg,e,n)}return}if(this.state==="volley"){if(this.stateT-=t,this.model.armR.rotation.x=-1.9,this.stateT<=0){this.state="chase",this.cd=1.6;const d=Math.atan2(l,c),u=this.pos.clone().add(new S(0,1.8,0));for(const _ of[-.42,-.21,0,.21,.42]){const x=d+_;this.projectiles.spawn({kind:"crystalBolt",team:"enemy",pos:u,vel:new S(Math.sin(x)*11.8,0,Math.cos(x)*11.8),dmg:16,radius:.42,life:2.6,trailColor:"#52f4ff"})}at.play("magic")}return}if(this.yaw+=be(this.yaw,Math.atan2(l,c))*Math.min(1,t*9),this.specialCd<=0){this.specialCd=5.4;const d=r&&r.length>0?r:s.spawnPoints,u=d[Math.floor(Math.random()*d.length)];u&&(this.fx.puff(this.pos,10,"#8554c7"),this.fx.sparkleRing(this.pos,1.8,10,"sparkle"),this.pos.copy(u),this.fx.puff(this.pos,10,"#52f4ff"),this.fx.sparkleRing(this.pos,1.8,10,"star"),this.fx.text(this.pos.clone().add(new S(0,3.3,0)),"POOF!",{color:"#b67aff",stroke:"#221038",size:.65,life:.8}),at.play("magic"));return}if(this.summonCd<=0&&this.onSummon){this.summonCd=9.5,this.onSummon(this.pos,"crystalSlime",2),this.fx.text(this.pos.clone().add(new S(0,3.5,0)),"RISE, SLIMES!",{color:"#5cf4eb",stroke:"#103844",size:.7,life:1.1}),at.play("wave");return}if(this.slamCd<=0&&h<5.2){this.state="slam",this.stateT=1.15,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:"CRYPT NOVA!"});return}if(this.cd<=0&&h<14){this.state="volley",this.stateT=.5;return}let f=!1;h>8.5&&(An(this.pos,e.pos,this.spec.speed*a,t,this.radius,s,this.nav,o),f=!0),Gn(this.model,this.animT*.8,f)}_updateSunkenTitan(t,{player:e,pet:n,level:s,speedMult:a,enemies:o}){this.model.core&&(this.model.core.rotation.y+=t*(this.phase2?5.5:2.2),this.model.core.rotation.x+=t*(this.phase2?3.5:1.4));const r=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,c=Math.hypot(r,l);if(this.slamCd-=t,this.specialCd-=t,this.state==="slam"){this.stateT-=t;const f=this.phase2?1.05:1.25,d=1-Math.max(0,this.stateT/f);if(this.model.armL.rotation.x=-.5-d*2.5,this.model.armR.rotation.x=-.5-d*2.5,this.model.rig.position.y=Math.sin(d*Math.PI)*.5,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+d*.9),this.telegraph.fillMat.opacity=.24+d*.36),this.stateT<=0){const u=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.model.armL.rotation.x=-.3,this.model.armR.rotation.x=-.3,this.model.rig.position.y=0,this.state="chase",this.slamCd=this.phase2?3.2:4.2,this._slamImpact(this.pos,u,this.spec.slamDmg,e,n),this.projectiles.spawnWaveRing({pos:this.pos,maxRadius:17,speed:this.phase2?8.6:6.8,dmg:18,color:"#4cf8ff"})}return}if(this.state==="volley"){if(this.stateT-=t,this.model.armL.rotation.x=-2,this.model.armR.rotation.x=-2,this.stateT<=0){this.state="chase",this.specialCd=this.phase2?4.2:5.4;const f=this.pos.clone().add(new S(0,2.2,0));if(this.phase2){for(let u=0;u<6;u++){const _=u/6*Math.PI*2+this.animT*.6;this.projectiles.spawn({kind:"bouncingOrb",team:"enemy",pos:f,vel:new S(Math.sin(_)*10.5,0,Math.cos(_)*10.5),dmg:18,radius:.56,life:4.5,bounces:3,spin:8,trailColor:"#4cf8ff"})}this.fx.sparkleRing(this.pos,3.2,14,"star"),at.play("magic")}else this.projectiles.spawnWaveRing({pos:this.pos,maxRadius:18,speed:7.4,dmg:18,color:"#52f4ff"}),this.fx.shake(.55),at.play("slam")}return}if(this.state==="windup"){this.stateT-=t,this.model.armR.rotation.x=-2.4,this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd,this.model.armR.rotation.x=-.3,at.play("bonk"),c<=this.spec.range+.9&&e.takeDamage(this.spec.punchDmg,new S(r,0,l).normalize()));return}if(this.yaw+=be(this.yaw,Math.atan2(r,l))*Math.min(1,t*6),this.slamCd<=0&&c<8.5){this.state="slam",this.stateT=this.phase2?1.05:1.25,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:"TIDAL SLAM!"});return}if(this.specialCd<=0&&c<17){this.state="volley",this.stateT=.6;const f=this.phase2?"BOUNCING CRYSTALS!":"WATER WAVE!";this.fx.text(this.pos.clone().add(new S(0,4.4,0)),f,{color:"#5cf8ff",stroke:"#103a4c",size:.74,life:1}),at.play("warn");return}let h=!1;if(c>this.spec.range){const f=An(this.pos,e.pos,this.spec.speed*a,t,this.radius,s,this.nav,o);this.yaw+=be(this.yaw,f)*Math.min(1,t*8),h=!0}else this.cd<=0&&(this.state="windup",this.stateT=.44);Gn(this.model,this.animT*.65,h)}_updateLevel1Boss(t,{player:e,pet:n,level:s,speedMult:a,enemies:o}){this.model.gearF&&(this.model.gearF.rotation.z+=t*(this.state==="slam"||this.phase2?7:2.5)),this.model.gearB&&(this.model.gearB.rotation.z-=t*(this.state==="charge"||this.phase2?9:1.8));const r=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,c=Math.hypot(r,l);if(this.slamCd-=t,this.specialCd-=t,this.kind==="finalboss"&&(this.summonCd-=t),this.state==="slam"){this.stateT-=t;const f=this.phase2?1.05:1.22,d=1-Math.max(0,this.stateT/f);if(this.model.armL.rotation.x=-.5-d*2.4,this.model.armR.rotation.x=-.5-d*2.4,this.model.rig.position.y=Math.sin(d*Math.PI)*.42,this.telegraph&&(this.telegraph.fill.scale.setScalar(.1+d*.9),this.telegraph.fillMat.opacity=.22+d*.38),this.stateT<=0){const u=this.telegraph?this.telegraph.radius:this.spec.slamRad;this._clearTelegraph(),this.state="chase",this.slamCd=this.phase2?3.2:4.2,this.cd=1.1,this.model.armL.rotation.x=-.4,this.model.armR.rotation.x=-.4,this.model.rig.position.y=0,this._slamImpact(this.pos,u,this.spec.slamDmg,e,n)}return}if(this.state==="leap"){this.stateT-=t;const f=1-Math.max(0,this.stateT/1.1);if(this.pos.lerpVectors(this.leapStart,this.leapTarget,f),this.model.rig.position.y=Math.sin(f*Math.PI)*5.2,this.model.armL.rotation.x=-2.6,this.model.armR.rotation.x=-2.6,this.telegraph&&this.telegraph.fill.scale.setScalar(.1+f*.9),this.stateT<=0){const d=this.telegraph?this.telegraph.radius:4.6;this._clearTelegraph(),this.model.rig.position.y=0,this.model.armL.rotation.x=-.3,this.model.armR.rotation.x=-.3,this.state="chase",this.slamCd=3,this.cd=1.1,this._slamImpact(this.pos,d,this.spec.slamDmg,e,n)}return}if(this.state==="volley"){if(this.stateT-=t,this.model.armL.rotation.x=-2.1,this.model.armR.rotation.x=-2.1,this.stateT<=0){this.state="chase",this.cd=1.15;const f=this.pos.clone().add(new S(0,1.5,0));if(this.kind==="bramble"){const d=Math.atan2(r,l);for(const u of[-.32,0,.32]){const _=d+u;this.projectiles.spawn({kind:"acorn",team:"enemy",pos:f,vel:new S(Math.sin(_)*11,0,Math.cos(_)*11),dmg:14,radius:.42,life:2.4,spin:9,trailColor:"#7cff6b"})}at.play("shoot")}else if(this.kind==="midboss"){for(let d=0;d<8;d++){const u=d/8*Math.PI*2+this.animT;this.projectiles.spawn({kind:"gear",team:"enemy",pos:f,vel:new S(Math.sin(u)*10.5,0,Math.cos(u)*10.5),dmg:16,radius:.48,life:2.6,spin:12,trailColor:"#ffd93b"})}this.fx.ring(this.pos,3.2,"#5ff2ff",.35),at.play("magic")}else if(this.kind==="finalboss"){const d=this.phase2?12:8;for(let u=0;u<d;u++){const _=u/d*Math.PI*2+this.animT*.7;this.projectiles.spawn({kind:"royalOrb",team:"enemy",pos:f,vel:new S(Math.sin(_)*(this.phase2?11.5:9.8),0,Math.cos(_)*(this.phase2?11.5:9.8)),dmg:18,radius:.48,life:2.9,spin:10,trailColor:"#ff5ae0"})}this.fx.sparkleRing(this.pos,2.8,12,"star"),at.play("magic")}}return}if(this.state==="charge"){this.stateT-=t;const f=(this.kind==="midboss"?6.4:5.6)*a;yn(this.pos,this.chargeDir.x*f*t,this.chargeDir.z*f*t,this.radius,s),this.model.armL.rotation.x=-1.6,this.model.armR.rotation.x=-1.6,this.model.legL.rotation.x=Math.sin(this.animT*14)*.7,this.model.legR.rotation.x=-Math.sin(this.animT*14)*.7,Math.random()<t*15&&this.fx.puff(this.pos,1,"#f4efe1"),c<this.radius+e.radius+.35&&(e.takeDamage(this.spec.chargeDmg||22,this.chargeDir),this.state="chase",this.cd=1.15),this.stateT<=0&&(this.state="chase",this.cd=1.05);return}if(this.state==="windup"){this.stateT-=t,this.model.armR.rotation.x=-2.4,this.stateT<=0&&(this.state="chase",this.cd=this.spec.cd,this.model.armR.rotation.x=-.3,at.play("bonk"),c<=this.spec.range+.85&&e.takeDamage(this.spec.punchDmg||19,new S(r,0,l).normalize()));return}if(this.yaw+=be(this.yaw,Math.atan2(r,l))*Math.min(1,t*6),this.kind==="finalboss"&&this.summonCd<=0&&c<16&&(this.summonCd=11.5,this.onSummon&&(this.onSummon(this.pos,"zombie",2),this.fx.text(this.pos.clone().add(new S(0,4.4,0)),"MINIONS, ROLL OUT!",{color:"#7cff6b",stroke:"#1a4a1a",size:.68,life:1.1}))),this.slamCd<=0&&c<(this.phase2?11.5:6.2)){this.kind==="finalboss"&&this.phase2&&c>4.2&&s.walkable(e.pos.x,e.pos.z,1.4)?(this.state="leap",this.stateT=1.1,this.leapStart.copy(this.pos),this.leapTarget.copy(e.pos),this._createRingTelegraph(this.leapTarget,4.8,{label:"ROYAL LEAP!"})):(this.state="slam",this.stateT=this.phase2?1.05:1.22,this._createRingTelegraph(this.pos,this.spec.slamRad,{label:this.kind==="bramble"?"VINE STOMP!":"DANGER!"}));return}if(this.specialCd<=0&&c<13.5){if(this.kind==="boss"&&c>4.5){this.state="charge",this.stateT=1.15,this.specialCd=6.5,this.chargeDir.set(r,0,l).normalize(),this.fx.text(this.pos.clone().add(new S(0,3.5,0)),"CHOO-CHOO!",{color:"#ffd93b",stroke:"#5a2a00",size:.65,life:.8}),at.play("warn");return}else if(this.kind==="midboss"&&Math.random()<.45&&c>5){this.state="charge",this.stateT=1.15,this.specialCd=5.5,this.chargeDir.set(r,0,l).normalize(),this.fx.text(this.pos.clone().add(new S(0,3.8,0)),"TURBO CHARGE!",{color:"#5ff2ff",stroke:"#10305a",size:.68,life:.9}),at.play("warn");return}else if(this.kind==="bramble"||this.kind==="midboss"||this.kind==="finalboss"){this.state="volley",this.stateT=.55,this.specialCd=this.phase2?4.2:5.4;const f=this.kind==="bramble"?"ACORN POP!":this.kind==="midboss"?"GEAR BARRAGE!":"CROWN STARS!";this.fx.text(this.pos.clone().add(new S(0,3.9,0)),f,{color:"#ffd93b",stroke:"#4a185a",size:.68,life:.9}),at.play("warn");return}}let h=!1;if(c>this.spec.range){const f=An(this.pos,e.pos,this.spec.speed*a,t,this.radius,s,this.nav,o);this.yaw+=be(this.yaw,f)*Math.min(1,t*8),h=!0}else this.cd<=0&&(this.state="windup",this.stateT=.42);Gn(this.model,this.animT*.72,h)}_slamImpact(t,e,n,s,a){if(at.play("slam"),this.fx.shake(.8),this.fx.ring(t,e,"#ff5a5a",.48),this.fx.ring(t,e*.65,"#ffd93b",.34),this.fx.burst(t.clone().add(new S(0,.35,0)),{count:26,colors:this.model.colors||["#ffd93b","#ff6b4a","#ffffff"],speed:6.5,up:5.5,size:.22,life:.75}),Math.hypot(s.pos.x-t.x,s.pos.z-t.z)<=e+s.radius*.5){const r=s.pos.clone().sub(t).setY(0).normalize();s.takeDamage(n,r)}a&&!a.napping&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<=e&&a.takeHit(Math.round(n*.85))}}const Cg=new Set(["boss","bramble","midboss","finalboss","snapperClaw","cryptCaller","sunkenTitan"]),_c={1:[{zone:0,title:"WAVE 1!",sub:"4 Goofy Green Zombies",mobs:["zombie","zombie","zombie","zombie"]},{zone:0,title:"WAVE 2!",sub:"4 Zombies + 2 Skeleton Archers",mobs:["zombie","zombie","zombie","zombie","skeleton","skeleton"]},{zone:0,title:"MINI-BOSS 1!",sub:"Captain Clank Jr. Approaches!",mobs:["boss"],isBoss:!0},{zone:1,triggerZ:-21,travelTitle:"HEAD NORTH!",travelSub:"Cross Bridge to Clockwork Courtyard",title:"MINI-BOSS 2!",sub:"Bramble Chomper + Forest Squad!",mobs:["bramble","zombie","zombie","skeleton","skeleton"],isBoss:!0},{zone:1,title:"MIDDLE BOSS!",sub:"General Gearbot Deploys!",mobs:["midboss","skeleton","skeleton"],isBoss:!0},{zone:2,triggerZ:-61,travelTitle:"ONWARD TO VICTORY!",travelSub:"Cross Grand Bridge to Sun Crown Arena!",title:"FINAL BOSS!",sub:"Emperor Clank-Rex Awakens!",mobs:["finalboss"],isBoss:!0}],2:[{zone:0,triggerZ:12,travelTitle:"SUNKEN CRYPT!",travelSub:"Enter Tidepool Courtyard!",travelHint:"ENTER COURTYARD ↑",title:"WAVE 1 · TIDEPOOL COURTYARD!",sub:"Defeat half the squad to draw out Snapper Claw!",mobs:["bubbleDiver","bubbleDiver","bubbleDiver","bubbleDiver","crystalSlime","crystalSlime"],delayedBoss:{kind:"snapperClaw",title:"MINI-BOSS: SNAPPER CLAW!",sub:"The Mossy Hermit Crab Awakens!"}},{zone:1,triggerZ:-31,travelTitle:"MINI-BOSS DEFEATED!",travelSub:"Head North to Crystal Sanctum (or visit Merchant Anvil!)",travelHint:"TO CRYSTAL SANCTUM ↑",title:"WAVE 2 · CRYSTAL SANCTUM!",sub:"Defeat half the squad to face Crypt Caller!",mobs:["shieldSkeleton","shieldSkeleton","shieldSkeleton","crystalBat","crystalBat","glowPuffer"],delayedBoss:{kind:"cryptCaller",title:"MIDDLE BOSS: CRYPT CALLER!",sub:"The Crowned Skeleton Mage Appears!"}},{zone:2,triggerZ:-80,travelTitle:"MIDDLE BOSS DEFEATED!",travelSub:"Cross Bridge to Titan's Abyss for Big Boss!",travelHint:"TO TITAN'S ABYSS ↑",title:"WAVE 3 · TITAN'S ABYSS!",sub:"Clear half the guardians to awaken The Sunken Titan!",mobs:["bubbleDiver","bubbleDiver","shieldSkeleton","shieldSkeleton","glowPuffer","glowPuffer","crystalBat","crystalBat"],delayedBoss:{kind:"sunkenTitan",title:"BIG BOSS: THE SUNKEN TITAN!",sub:"The Ancient Guardian Rises!"}}]};class Pg{constructor(t,e,n,s,a,o){this.scene=t,this.level=e,this.islandId=e.id||1,this.waveList=_c[this.islandId]||_c[1],this.fx=n,this.projectiles=s,this.pickups=a,this.cb=o,this.enemies=[],this.waveIndex=-1,this.zoneIndex=0,this.boss=null,this.pendingBoss=null,this.normalGoal=0,this.normalDefeated=0,this.state="intro",this.timer=1.25,this.chest=null,this.chestT=0;const r=new nn(1.1,1.65,32);this.beaconMat=new oe({color:"#ffd93b",transparent:!0,opacity:.85,side:me,depthWrite:!1}),this.beacon=new Gt(r,this.beaconMat),this.beacon.rotation.x=-Math.PI/2,this.beacon.position.y=.12,this.beacon.visible=!1,t.add(this.beacon);const l=this.waveList[0];if(l&&l.triggerZ!==void 0){this.state="travel",this.zoneIndex=l.zone;const c=this.level.zones[l.zone].center;this.beacon.position.set(c.x,.14,c.z),this.beacon.visible=!0,this.cb.onBanner&&this.cb.onBanner(l.travelTitle,l.travelSub,"clear")}}get travelHint(){const t=this.waveList[this.waveIndex+1];return t&&t.travelHint||"CROSS BRIDGE NORTH ↑"}get totalWaves(){return this.waveList.length}get currentZone(){return this.level.zones[this.zoneIndex]||this.level.zones[0]}get checkpoint(){return this.currentZone.checkpoint}getObjectivePos(t){if(this.state==="travel"){const s=this.waveList[this.waveIndex+1];if(s)return this.level.zones[s.zone].center}let e=null,n=1/0;for(const s of this.enemies){if(!s.alive)continue;const a=Math.hypot(s.pos.x-t.x,s.pos.z-t.z);a<n&&(n=a,e=s.pos)}return e}aliveCount(){let t=0;for(const e of this.enemies)e.alive&&t++;return t}jumpToWave(t,e=null,n=null){let s=Math.max(0,Math.min(this.waveList.length-1,t-1));if(this.islandId===1){const o=[2,4,5];t>=1&&t<=3&&(s=o[t-1])}for(const o of this.enemies)o.cleanup();this.enemies.length=0,this.projectiles.clear(),this.chest&&(this.scene.remove(this.chest.group),this.chest=null),this.beacon.visible=!1;const a=this.waveList[s];if(this.zoneIndex=a.zone,e){const o=this.level.zones[a.zone].checkpoint;e.pos.set(o.x,0,o.z-2),n&&n.pos.set(o.x+1.5,0,o.z-1.5)}this.waveIndex=s-1,this.startNextWave()}_prepareNextWave(){const t=this.waveIndex+1;if(t>=this.waveList.length){this._spawnChest();return}const e=this.waveList[t];if(e.triggerZ!==void 0){this.state="travel",this.zoneIndex=e.zone;const n=this.level.zones[e.zone].center;this.beacon.position.set(n.x,.14,n.z),this.beacon.visible=!0,at.play("chime"),this.cb.onBanner&&this.cb.onBanner(e.travelTitle,e.travelSub,"clear")}else this.state="between",this.timer=2,this.cb.onBanner&&this.cb.onBanner(`WAVE ${this.waveIndex+1} CLEARED!`,"Next wave incoming...","clear"),at.play("chime")}startNextWave(){if(this.waveIndex++,this.waveIndex>=this.waveList.length){this._spawnChest();return}const t=this.waveList[this.waveIndex];this.zoneIndex=t.zone,this.beacon.visible=!1,this.state="active",this.boss=null,this.pendingBoss=t.delayedBoss?{...t.delayedBoss}:null,this.normalGoal=t.delayedBoss?Math.ceil(t.mobs.length/2):0,this.normalDefeated=0,at.play("wave"),this.cb.onBanner&&this.cb.onBanner(t.title,t.sub,t.isBoss?"boss":"normal");const e=this.level.zones[t.zone],n=e.spawns;t.mobs.forEach((s,a)=>{const r=Cg.has(s)?e.bossSpawn.clone():n[(a*2+this.waveIndex*3)%n.length].clone(),l=(h,f,d=2)=>this._summonHelpers(h,f,d,e),c=new vr(this.scene,s,r,this.fx,this.projectiles,this.pickups,h=>{this.cb.onEnemyDefeated&&this.cb.onEnemyDefeated(h),this.pendingBoss&&!h.isBoss&&h.kind!=="miniSlime"&&(this.normalDefeated++,this.normalDefeated>=this.normalGoal&&this._spawnPendingBoss())},l);this.enemies.push(c),c.isBoss&&(this.boss=c)})}_spawnPendingBoss(){if(!this.pendingBoss)return;const t=this.pendingBoss;this.pendingBoss=null;const e=this.currentZone,n=e.bossSpawn.clone(),s=(o,r,l=2)=>this._summonHelpers(o,r,l,e),a=new vr(this.scene,t.kind,n,this.fx,this.projectiles,this.pickups,o=>{this.cb.onEnemyDefeated&&this.cb.onEnemyDefeated(o)},s);this.enemies.push(a),this.boss=a,this.fx.shake(.65),this.fx.sparkleRing(n,3.4,16,"star"),at.play("wave"),this.cb.onBanner&&this.cb.onBanner(t.title,t.sub,"boss")}_summonHelpers(t,e="zombie",n=2,s=this.currentZone){if(!(e!=="miniSlime"&&this.enemies.filter(o=>o.alive&&!o.isBoss).length>=4))for(let a=0;a<n;a++){const o=a/Math.max(1,n)*Math.PI*2+Math.random(),r=e==="miniSlime"?1.1:3,l=new S(t.x+Math.cos(o)*r,0,t.z+Math.sin(o)*r);this.level.walkable(l.x,l.z,.5)||l.copy(s.spawns[Math.floor(Math.random()*s.spawns.length)]);const c=e==="crystalSlime"?(f,d,u)=>this._summonHelpers(f,d,u,s):null,h=new vr(this.scene,e,l,this.fx,this.projectiles,this.pickups,f=>{this.cb.onEnemyDefeated&&this.cb.onEnemyDefeated(f)},c);this.enemies.push(h)}}debugClearWave(t=null,e=null){if(this.state==="intro"||this.state==="between"){this.timer=.05;return}if(this.state==="travel"){const n=this.waveList[this.waveIndex+1];if(t&&n){const s=this.level.zones[n.zone].checkpoint;t.pos.set(s.x,0,s.z-4),e&&e.pos.set(s.x+1.5,0,s.z-3)}this.startNextWave();return}for(const n of[...this.enemies])n.alive&&n.die()}_spawnChest(){if(this.state="chest",this.chestT=0,this.beacon.visible=!1,this.chest=$m(),this.chest.group.position.set(this.level.chestPos.x,12,this.level.chestPos.z),this.scene.add(this.chest.group),this.level.unlockNextBridge&&this.level.unlockNextBridge(),this.cb.onBanner){const t=this.islandId===1?"Bridge to Sunken Crypt Unlocked!":"Sunken Crypt Treasure!";this.cb.onBanner("ALL BOSSES DEFEATED!",t,"victory")}at.play("victory")}update(t,e){const n={...e,enemies:this.enemies,zoneSpawns:this.currentZone.spawns};for(let s=this.enemies.length-1;s>=0;s--){const a=this.enemies[s];if(!a.alive){this.enemies.splice(s,1);continue}a.update(t,n)}if(this.state==="intro"||this.state==="between")this.timer-=t,this.timer<=0&&this.startNextWave();else if(this.state==="travel"){const s=performance.now()*.005;this.beacon.scale.setScalar(1+Math.sin(s)*.14),this.beacon.rotation.z=s*.5;const a=this.waveList[this.waveIndex+1];a&&e.player.pos.z<=a.triggerZ&&this.startNextWave()}else if(this.state==="active")this.pendingBoss&&this.aliveCount()===0?this._spawnPendingBoss():!this.pendingBoss&&this.aliveCount()===0&&this._prepareNextWave();else if(this.state==="chest"&&this.chest){this.chestT+=t;const s=this.chest.group;if(this.chestT<.75){const a=this.chestT/.75;s.position.y=12*(1-a*a),s.rotation.y=(1-a)*Math.PI*2}else{s.position.y>.01&&(s.position.y=0,s.rotation.y=0,this.fx.shake(.6),this.fx.ring(s.position,5,"#ffd93b",.65),this.fx.confetti(s.position.clone().add(new S(0,1.5,0)),90),at.play("slam"));const a=Math.min(1,(this.chestT-.9)/.6);a>0&&(this.chest.lid.rotation.x=-a*1.65,this.chest.glow.visible=!0,Math.random()<t*16&&this.fx.sparkleRing(s.position,2,2,"star")),this.chestT>=2.2&&(this.state="victory",this.cb.onVictory&&this.cb.onVictory())}}}}class Lg{constructor(t){this.scene=t,this.group=new It,this.pos=new S,this.visible=!1,this.nearPlayer=!1,this.time=0,m(1.5,.36,1.5,xt("stoneBrick"),0,.18,0,this.group),m(1.2,.24,1.2,xt("gold"),0,.48,0,this.group);const e=Q(0,.6,0,this.group);m(.95,.24,.65,"#4c5460",0,.12,0,e),m(.55,.36,.45,"#3b424d",0,.42,0,e),m(1.28,.34,.72,xt("metal"),0,.74,0,e),m(.45,.22,.42,xt("metal"),.72,.76,0,e),this.anvil=e;const n=Q(0,1.95,0,this.group);m(.1,.75,.1,xt("wood"),0,-.15,0,n),m(.56,.32,.32,J("#ffd93b",{glow:.9}),0,.26,0,n),n.rotation.z=.35,this.hammer=n;const s=new nn(1.15,1.45,32);this.ringMat=new oe({color:"#ffd93b",transparent:!0,opacity:.78,side:me,depthWrite:!1}),this.ring=new Gt(s,this.ringMat),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.08,this.group.add(this.ring);const a=eh("⚒ SHOP","#ffe866","#4a2800"),o=new Pa(new Os({map:a,transparent:!0,depthTest:!1}));o.position.set(0,2.95,0),o.scale.set(.75*a.userData.aspect,.75,1),this.group.add(o),this.group.visible=!1,t.add(this.group)}place(t){this.pos.copy(t),this.group.position.copy(t),this.visible=!0,this.group.visible=!0}hide(){this.visible=!1,this.nearPlayer=!1,this.group.visible=!1}update(t,e){if(!this.visible){this.nearPlayer=!1;return}this.time+=t,this.hammer.position.y=1.95+Math.sin(this.time*4)*.14,this.hammer.rotation.y+=t*2.2,this.ring.rotation.z-=t*1.1,this.ring.scale.setScalar(1+Math.sin(this.time*5)*.06);const n=Math.hypot(e.x-this.pos.x,e.z-this.pos.z);this.nearPlayer=n<=4.3}}function Dg(i){return`<svg class="heart-svg ${i}" viewBox="0 0 12 11" aria-hidden="true">
    <defs>
      <linearGradient id="half-heart" x1="0" x2="1" y1="0" y2="0">
        <stop offset="50%" stop-color="#ff3b5c"/>
        <stop offset="50%" stop-color="#3a2c3e"/>
      </linearGradient>
    </defs>
    <path d="M2 0h3v1h2V0h3v1h1v1h1v3h-1v1h-1v1H9v1H8v1H7v1H5V9H4V8H3V7H2V6H1V5H0V2h1V1h1V0z" fill="#220e1b"/>
    <path d="M2 1h3v1h2V1h3v1h1v3h-1v1H9v1H8v1H7v1H5V8H4V7H3V6H2V5H1V2h1V1z" fill="${i==="full"?"#ff3b5c":i==="empty"?"#3a2c3e":"url(#half-heart)"}"/>
    ${i!=="empty"?'<rect x="2" y="2" width="2" height="1" fill="#ff9fb0"/>':""}
  </svg>`}class Ig{constructor(){this.el=document.getElementById("hud"),this.portrait=document.getElementById("hud-portrait"),this.hearts=document.getElementById("hud-hearts"),this.name=document.getElementById("hud-name"),this.superRing=document.getElementById("super-ring"),this.superPct=document.getElementById("super-pct"),this.superHint=document.getElementById("super-hint"),this.petPortrait=document.getElementById("pet-portrait"),this.petName=document.getElementById("pet-name"),this.petStatus=document.getElementById("pet-status"),this.petBar=document.getElementById("pet-stamina-bar"),this.coinBadge=document.getElementById("coin-badge"),this.hudCoins=document.getElementById("hud-coins"),this.selectCoins=document.getElementById("select-coins"),this.anvilPrompt=document.getElementById("anvil-prompt"),this.lastCoins=-1,Ee.onChange(()=>this.syncCoins(!0)),this.syncCoins(!1),this.bossBar=document.getElementById("boss-bar"),this.bossTitle=this.bossBar.querySelector(".boss-title"),this.bossFill=document.getElementById("boss-fill"),this.islandName=document.querySelector(".island-name"),this.waveText=document.getElementById("wave-text"),this.enemyText=document.getElementById("enemy-text"),this.pcHint=document.getElementById("pc-hint"),this.banner=document.getElementById("banner"),this.bannerMain=this.banner.querySelector(".banner-main"),this.bannerSub=this.banner.querySelector(".banner-sub"),this.bannerT=0,this.oopsEl=document.getElementById("oops"),this.pauseEl=document.getElementById("pause"),this.victoryEl=document.getElementById("victory"),this.victoryTitle=this.victoryEl.querySelector(".victory-title"),this.victoryStats=document.getElementById("victory-stats"),this.nextIslandBtn=document.getElementById("next-island-btn"),this.confettiLayer=document.getElementById("confetti-layer"),this.qI1=document.getElementById("q-i1"),this.qI2=document.getElementById("q-i2"),this.lastHp=-1}setup(t,e,n,s=1){this.portrait.src=n["hero:"+t.id],this.name.textContent="P1 "+t.name.toUpperCase(),this.petPortrait.src=n["pet:"+e.id],this.petName.textContent=e.name,this.lastHp=-1,this.bossBar.classList.add("hidden"),this.oopsEl.classList.add("hidden"),this.victoryEl.classList.add("hidden"),this.qI1&&this.qI1.classList.toggle("active",s===1),this.qI2&&this.qI2.classList.toggle("active",s===2)}syncCoins(t=!1){const e=Ee.getCoins(),n=e.toLocaleString();this.hudCoins&&(this.hudCoins.textContent=n),this.selectCoins&&(this.selectCoins.textContent=n),t&&e!==this.lastCoins&&this.coinBadge&&(this.coinBadge.classList.remove("pop"),this.coinBadge.offsetWidth,this.coinBadge.classList.add("pop")),this.lastCoins=e}setAnvilPrompt(t){this.anvilPrompt&&this.anvilPrompt.classList.toggle("hidden",!t)}show(){this.el.classList.remove("hidden"),this.syncCoins(!1)}hide(){this.el.classList.add("hidden")}showBanner(t,e="",n="normal"){this.bannerMain.textContent=t,this.bannerSub.textContent=e,this.banner.className="banner show "+n,this.bannerT=2.4}showOops(t){this.oopsEl.classList.toggle("hidden",!t)}showPause(t){this.pauseEl.classList.toggle("hidden",!t)}showVictory(t,e,n,s,a=1){const o=Math.floor(s/60),r=Math.floor(s%60).toString().padStart(2,"0");this.victoryTitle&&(this.victoryTitle.textContent=`LEVEL ${a} CLEARED!`),this.nextIslandBtn&&this.nextIslandBtn.classList.toggle("hidden",a!==1),this.victoryStats.innerHTML=`
      <div><span>Hero &amp; Pet</span><strong>${t.name} &amp; ${e.name}</strong></div>
      <div><span>Monsters Popped</span><strong>${n.defeated}</strong></div>
      <div><span>Gold Earned</span><strong>🪙 ${n.coinsEarned||0}</strong></div>
      <div><span>Time</span><strong>${o}:${r}</strong></div>
    `,this.confettiLayer.innerHTML="";for(let l=0;l<48;l++){const c=document.createElement("i");c.className="confetti-piece",c.style.left=Math.random()*100+"%",c.style.background=rs[l%rs.length],c.style.animationDelay=(Math.random()*1.8).toFixed(2)+"s",c.style.animationDuration=(2.4+Math.random()*2).toFixed(2)+"s",this.confettiLayer.appendChild(c)}this.victoryEl.classList.remove("hidden")}hideVictory(){this.victoryEl.classList.add("hidden")}update(t,{player:e,pet:n,waves:s,touchVisible:a}){if(this.pcHint.classList.toggle("hidden",a),e.hp!==this.lastHp){this.lastHp=e.hp;let u="";for(let _=0;_<5;_++){const x=e.hp-_*20,g=x>=15?"full":x>=5?"half":"empty";u+=Dg(g)}this.hearts.innerHTML=u}const o=Math.round(e.superCharge);this.superPct.textContent=o+"%";const r=o/100*360;this.superRing.style.setProperty("--deg",r+"deg");const l=o>=100;this.superRing.classList.toggle("ready",l),this.superHint.textContent=l?a?"TAP SUPER!":"PRESS E!":"",this.petStatus.textContent=n.stateLabel,this.petStatus.classList.toggle("nap",n.napping),this.petStatus.classList.toggle("boost",n.powerTimer>0);const c=n.napping?(3-n.napTimer)/3*100:n.stamina/n.maxStamina*100;this.petBar.style.width=Math.max(0,Math.min(100,c))+"%",this.islandName&&(s.islandId===2?this.islandName.textContent="ISLAND 2/6 - SUNKEN CRYPT":this.islandName.textContent=s.currentZone?`ISLAND 1/6 · ${s.currentZone.name.replace(/^ZONE \d+ · /,"")}`:"ISLAND 1/6 - MOSSY RUINS");const h=s.totalWaves||3,f=Math.max(1,Math.min(h,s.waveIndex+1));this.waveText.textContent=`WAVE ${s.waveIndex<0?1:f}/${h}`;const d=s.aliveCount();if(s.state==="chest"||s.state==="victory")this.enemyText.textContent="ISLAND CLEARED!";else if(s.state==="travel")this.enemyText.textContent=s.travelHint;else if(s.state==="intro"||s.state==="between")this.enemyText.textContent="GET READY!";else if(s.pendingBoss){const u=Math.max(0,s.normalGoal-s.normalDefeated);this.enemyText.textContent=`ENEMIES: ${d} · BOSS IN ${u}`}else this.enemyText.textContent=`ENEMIES: ${d} LEFT`;if(s.boss&&s.boss.alive){const u=s.boss.spec;this.bossBar.className="boss-bar "+(u.tierClass||"mini");const _=s.boss.phase2?" ★ PHASE 2":"";this.bossTitle.textContent=`${u.tier||"BOSS"}: ${u.name}${_}`;const x=Math.max(0,s.boss.hp/s.boss.maxHp*100);this.bossFill.style.width=x+"%"}else this.bossBar.classList.add("hidden");this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&this.banner.classList.remove("show"))}}class Ug{constructor(t){this.input=t,this.el=document.getElementById("touch"),this.zone=document.getElementById("touch-left"),this.base=document.getElementById("joy-base"),this.knob=document.getElementById("joy-knob"),this.btnAttack=document.getElementById("btn-attack"),this.btnDodge=document.getElementById("btn-dodge"),this.btnSuper=document.getElementById("btn-super"),this.visible=!1,this.joyId=null,this.origin={x:0,y:0},this.maxR=54,this._bindJoystick(),this._bindButtons(),window.addEventListener("touchstart",()=>{this.inPlay&&!this.visible&&this.setVisible(!0)},{passive:!0})}shouldShowByDefault(){if(new URLSearchParams(window.location.search).get("touch")==="1")return!0;const e=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,n="ontouchstart"in window&&navigator.maxTouchPoints>0,s=window.innerWidth<=900;return e||n||s}setPlayMode(t){this.inPlay=t,t?this.setVisible(this.shouldShowByDefault()):(this.setVisible(!1),this._resetJoy())}setVisible(t){this.visible=t,this.el.classList.toggle("hidden",!t),t&&this._placeDefaultJoy()}_placeDefaultJoy(){this.base.style.left="86px",this.base.style.bottom="84px",this.base.style.top="auto",this.base.classList.remove("active"),this.knob.style.transform="translate(-50%, -50%)"}_resetJoy(){this.joyId=null,this.input.touchMove.x=0,this.input.touchMove.y=0,this._placeDefaultJoy()}_bindJoystick(){this.zone.addEventListener("pointerdown",e=>{this.joyId===null&&(at.unlock(),this.joyId=e.pointerId,this.zone.setPointerCapture(e.pointerId),this.origin.x=e.clientX,this.origin.y=e.clientY,this.base.style.left=e.clientX+"px",this.base.style.top=e.clientY+"px",this.base.style.bottom="auto",this.base.classList.add("active"),this._updateJoy(e.clientX,e.clientY))}),this.zone.addEventListener("pointermove",e=>{e.pointerId===this.joyId&&this._updateJoy(e.clientX,e.clientY)});const t=e=>{e.pointerId===this.joyId&&this._resetJoy()};this.zone.addEventListener("pointerup",t),this.zone.addEventListener("pointercancel",t)}_updateJoy(t,e){const n=t-this.origin.x,s=e-this.origin.y,a=Math.hypot(n,s),o=Math.min(this.maxR,a),r=a>.01?n/a*(o/this.maxR):0,l=a>.01?s/a*(o/this.maxR):0;this.input.touchMove.x=r,this.input.touchMove.y=-l,this.knob.style.transform=`translate(calc(-50% + ${(r*this.maxR).toFixed(1)}px), calc(-50% + ${(l*this.maxR).toFixed(1)}px))`}_bindButtons(){this.btnAttack.addEventListener("pointerdown",e=>{e.preventDefault(),at.unlock(),this.btnAttack.classList.add("pressed"),this.input.press("attack"),this.input.touchHeld.attack=!0});const t=()=>{this.btnAttack.classList.remove("pressed"),this.input.touchHeld.attack=!1};this.btnAttack.addEventListener("pointerup",t),this.btnAttack.addEventListener("pointercancel",t),this.btnAttack.addEventListener("pointerleave",t),this.btnDodge.addEventListener("pointerdown",e=>{e.preventDefault(),at.unlock(),this.btnDodge.classList.add("pressed"),this.input.press("dodge"),setTimeout(()=>this.btnDodge.classList.remove("pressed"),140)}),this.btnSuper.addEventListener("pointerdown",e=>{e.preventDefault(),at.unlock(),this.btnSuper.classList.add("pressed"),this.input.press("super"),setTimeout(()=>this.btnSuper.classList.remove("pressed"),160)})}update(t){if(!this.visible)return;const e=t.superCharge>=100;this.btnSuper.classList.toggle("ready",e),this.btnDodge.classList.toggle("cooldown",t.dodgeCd>0)}}class Ng{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.w=t.width,this.h=t.height,this.minX=-28,this.maxX=28,this.minZ=-110,this.maxZ=26,this.bgCanvas=document.createElement("canvas"),this.bgCanvas.width=this.w,this.bgCanvas.height=this.h,this.built=!1}_toMap(t,e){const s=this.w-16,a=this.h-16,o=(t-this.minX)/(this.maxX-this.minX),r=(e-this.minZ)/(this.maxZ-this.minZ);return{x:8+o*s,y:8+r*a}}bakeTerrain(t){const e=t.bounds||{minX:-28,maxX:28,minZ:-110,maxZ:26};this.minX=e.minX,this.maxX=e.maxX,this.minZ=e.minZ,this.maxZ=e.maxZ;const n=this.maxX-this.minX,s=this.maxZ-this.minZ;this.w=128,this.h=Math.max(128,Math.min(220,Math.round(128*(s/n)))),this.canvas.width=this.w,this.canvas.height=this.h,this.canvas.style.aspectRatio=`${this.w} / ${this.h}`,this.bgCanvas.width=this.w,this.bgCanvas.height=this.h;const a=this.bgCanvas.getContext("2d");a.clearRect(0,0,this.w,this.h);const o=a.createLinearGradient(0,0,0,this.h);o.addColorStop(0,t.id===2?"#153a4d":"#1e3554"),o.addColorStop(1,t.id===2?"#1d566b":"#264973"),a.fillStyle=o,a.fillRect(0,0,this.w,this.h);const r=Math.ceil((this.w-16)/n)+1,l=Math.ceil((this.h-16)/s)+1;a.fillStyle="#112018";for(let c=Math.ceil(this.minX);c<=Math.floor(this.maxX);c++)for(let h=Math.ceil(this.minZ);h<=Math.floor(this.maxZ);h++){if(!t.isLand(c,h))continue;const f=this._toMap(c,h);a.fillRect(Math.round(f.x-r*.5)-1,Math.round(f.y-l*.5)-1,r+2,l+2)}for(let c=Math.ceil(this.minX);c<=Math.floor(this.maxX);c++)for(let h=Math.ceil(this.minZ);h<=Math.floor(this.maxZ);h++){if(!t.isLand(c,h))continue;const f=this._toMap(c,h);if(t.id===2)if(t.isWater&&t.isWater(c,h))a.fillStyle="#3ad4e6";else{const d=Math.hypot(c,h+4),u=Math.hypot(c,h+53),_=Math.hypot(c,h+103);Math.abs(d-6.4)<.9||Math.abs(u-6.6)<.9||Math.abs(_-8.2)<1?a.fillStyle="#6cf8ff":a.fillStyle=(c+h)%3===0?"#5c9658":"#7c9394"}else{const d=Math.hypot(c,h+3),u=Math.hypot(c,h+44),_=Math.hypot(c,h+86),x=Math.abs(c)<=4&&(h<=-18&&h>=-30||h<=-58&&h>=-71),g=Math.abs(c)<=2||d<9||u<9.5||_<11.2;_>8.8&&_<10.8?a.fillStyle="#f0c430":x||g?a.fillStyle="#bfb9a8":a.fillStyle="#62c444"}a.fillRect(Math.round(f.x-r*.5),Math.round(f.y-l*.5),r,l)}this.built=!0}update({player:t,pet:e,waves:n,level:s,time:a}){!this.built&&s&&this.bakeTerrain(s);const o=this.ctx;o.clearRect(0,0,this.w,this.h),o.drawImage(this.bgCanvas,0,0);const r=.5+.5*Math.sin(a*7);if(n.state==="travel"){const l=n.getObjectivePos(t.pos);if(l){const c=this._toMap(l.x,l.z);o.strokeStyle="#ffd93b",o.lineWidth=2,o.beginPath(),o.arc(c.x,c.y,5+r*4,0,Math.PI*2),o.stroke()}}else if(n.state==="chest"||n.state==="victory"){const l=this._toMap(s.chestPos.x,s.chestPos.z);o.fillStyle="#ffd93b",o.strokeStyle="#6a3800",o.lineWidth=2,o.fillRect(l.x-5,l.y-4,10,8),o.strokeRect(l.x-5,l.y-4,10,8)}for(const l of n.enemies){if(!l.alive)continue;const c=this._toMap(l.pos.x,l.pos.z);if(l.isBoss){const h=5.5+r*1.6;o.fillStyle=l.kind==="sunkenTitan"?"#4cf8ff":l.kind==="finalboss"?"#ff5ae0":l.kind==="midboss"||l.kind==="cryptCaller"?"#4fd8ff":"#ff6b35",o.strokeStyle="#ffd93b",o.lineWidth=2,o.beginPath(),o.moveTo(c.x,c.y-h),o.lineTo(c.x+h,c.y),o.lineTo(c.x,c.y+h),o.lineTo(c.x-h,c.y),o.closePath(),o.fill(),o.stroke()}else o.fillStyle=l.kind==="crystalSlime"||l.kind==="miniSlime"?"#6cf8ff":"#ff3b4f",o.strokeStyle="#220b14",o.lineWidth=1.5,o.beginPath(),o.arc(c.x,c.y,3.6,0,Math.PI*2),o.fill(),o.stroke()}if(e){const l=this._toMap(e.pos.x,e.pos.z);o.fillStyle=e.napping?"#b8c8d8":"#6be4ff",o.strokeStyle="#12283a",o.lineWidth=1.5,o.beginPath(),o.arc(l.x,l.y,3.2,0,Math.PI*2),o.fill(),o.stroke()}if(t){const l=this._toMap(t.pos.x,t.pos.z);o.save(),o.translate(l.x,l.y),o.rotate(-t.yaw),o.fillStyle="#ffd93b",o.strokeStyle="#1a1228",o.lineWidth=2,o.beginPath(),o.moveTo(0,6.5),o.lineTo(-4.8,-4.5),o.lineTo(0,-2.2),o.lineTo(4.8,-4.5),o.closePath(),o.fill(),o.stroke(),o.restore()}}}const zg={gadget:["🔧","⚙️","⚡"],knight:["🗡️","💎","☀️"],ranger:["🏹","🌿","🌟"],ninja:["🔪","💠","⚡"],mage:["🔥","💧","🌈"],paladin:["🔨","👑","☄️"]};class kg{constructor(t,{onChange:e,onClose:n}={}){this.portraits=t,this.onChange=e,this.onClose=n,this.el=document.getElementById("shop-modal"),this.coinsEl=document.getElementById("shop-coins"),this.tabsEl=document.getElementById("shop-tabs"),this.gridEl=document.getElementById("shop-grid"),this.treatEl=document.getElementById("shop-treat"),this.closeBtn=document.getElementById("shop-close"),this.activeHeroId="gadget",this.isOpen=!1,this.closeBtn.addEventListener("click",()=>this.close()),this.el.addEventListener("click",s=>{s.target===this.el&&this.close()}),this._buildTabs(),Ee.onChange(()=>{this.isOpen&&this.render()})}_buildTabs(){this.tabsEl.innerHTML="";for(const t of Mn){const e=document.createElement("button");e.type="button",e.className="shop-tab",e.dataset.hero=t.id,e.innerHTML=`<img src="${this.portraits["hero:"+t.id]}" alt="" /><span>${t.name}</span>`,e.addEventListener("click",()=>{at.unlock(),at.play("click"),this.activeHeroId=t.id,this.render()}),this.tabsEl.appendChild(e)}}open(t="gadget"){at.unlock(),at.play("click"),this.activeHeroId=t||"gadget",this.isOpen=!0,this.el.classList.remove("hidden"),this.render()}close(){this.isOpen&&(at.play("click"),this.isOpen=!1,this.el.classList.add("hidden"),this.onClose&&this.onClose())}render(){const t=Ee.getCoins();this.coinsEl.textContent=t.toLocaleString(),this.tabsEl.querySelectorAll(".shop-tab").forEach(l=>{l.classList.toggle("active",l.dataset.hero===this.activeHeroId)});const e=Mn.find(l=>l.id===this.activeHeroId)||Mn[0],n=Ee.getWeaponTier(e.id),s=zg[e.id]||["⚔️","💎","⭐"];this.gridEl.innerHTML="",e.tiers.forEach((l,c)=>{const h=Ee.hasWeapon(e.id,c),f=n===c,d=t>=l.cost,u=document.createElement("div");u.className=`shop-card tier-${c}${f?" equipped":""}`,u.innerHTML=`
        <div class="shop-tier-tag">TIER ${c+1}</div>
        <div class="shop-icon">${s[c]}</div>
        <div class="shop-wname">${l.name}</div>
        <div class="shop-perk">${l.perk}</div>
        <button type="button" class="shop-buy-btn ${f?"is-eq":h?"is-own":d?"can-buy":"no-coins"}">
          ${f?"✓ EQUIPPED":h?"EQUIP":`<i class="gcoin"></i>${l.cost}`}
        </button>
      `;const _=u.querySelector(".shop-buy-btn");_.addEventListener("click",()=>{at.unlock(),!f&&(h?(Ee.equipWeapon(e.id,c),at.play("chime"),this.onChange&&this.onChange(e.id,c),this.render()):Ee.buyWeapon(e.id,c,l.cost)?(at.play("buy"),this.onChange&&this.onChange(e.id,c),this.render()):(at.play("hurt"),_.classList.remove("shake"),_.offsetWidth,_.classList.add("shake")))}),this.gridEl.appendChild(u)});const a=Ee.hasPetTreat(),o=t>=150;this.treatEl.className=`shop-treat${a?" owned":""}`,this.treatEl.innerHTML=`
      <div class="treat-ico">🦴✨</div>
      <div class="treat-info">
        <div class="treat-title">GOLDEN PET TREAT</div>
        <div class="treat-desc">Boosts your active Combat Pet's damage by <strong>+30%</strong> and adds a permanent sparkling golden aura!</div>
      </div>
      <button type="button" class="shop-buy-btn ${a?"is-eq":o?"can-buy":"no-coins"}">
        ${a?"★ ACTIVE!":'<i class="gcoin"></i>150'}
      </button>
    `;const r=this.treatEl.querySelector(".shop-buy-btn");r.addEventListener("click",()=>{at.unlock(),!a&&(Ee.buyPetTreat(150)?(at.play("buy"),this.onChange&&this.onChange("petTreat",1),this.render()):(at.play("hurt"),r.classList.remove("shake"),r.offsetWidth,r.classList.add("shake")))})}}const Fg=new URLSearchParams(window.location.search),rh=Fg.get("debug")==="1",Fo=document.getElementById("game-canvas"),cs=window.innerWidth<=900||"ontouchstart"in window&&navigator.maxTouchPoints>0,En=new mm({canvas:Fo,antialias:!cs,powerPreference:"high-performance"});En.setPixelRatio(Math.min(window.devicePixelRatio||1,cs?1.5:2));En.setSize(window.innerWidth,window.innerHeight);En.shadowMap.enabled=!0;En.shadowMap.type=yc;En.outputColorSpace=Ue;En.toneMapping=Sc;En.toneMappingExposure=1.08;const Na=new ym(Fo),le=new Ig,fi=new Ug(Na),oh=new Ng(document.getElementById("minimap")),Bo=Jm(En);let ne="SELECT",ye=null,$e=null,zs=1,on=null,Sn=null,we=null,Cn=null,Ls=null,fo=null,te=null,en=null,_e=null,ln=null,Is=null,Us=0,yi=new S;const wn=new Qm(Fo,Bo,(i,t,e)=>{Zn(i,t,e||1)}),ks=new kg(Bo,{onChange:(i,t)=>{i!=="petTreat"&&(wn.refreshHeroWeapon(i),te&&ye&&ye.id===i&&te.applyWeaponTier(t)),le.syncCoins(!0)},onClose:()=>{Is&&(ne=Is,Is=null)}});function lh(){ne==="PLAY"&&(Is="PLAY",ne="PAUSE",le.setAnvilPrompt(!1),ks.open(ye?ye.id:"gadget"))}document.getElementById("select-shop-btn").addEventListener("click",()=>{Is=null,ks.open(wn.selectedHeroId)});document.getElementById("anvil-prompt").addEventListener("click",lh);function Zn(i,t,e=1){ye=i,$e=t,zs=e,wn.setIsland(e,!1),wn.hide(),le.hideVictory(),le.showPause(!1),on=new To,Sn=new Ge(42,window.innerWidth/window.innerHeight,.5,190),we=e===2?og(on,{mobile:cs}):ig(on,{mobile:cs}),oh.bakeTerrain(we),Cn=new Em(on),Ls=new fg(on,Cn),fo=new pg(on,Cn),te=new lg(on,i,Cn,Ls),te.reset(we.entrance),te.onOops=n=>le.showOops(n),te.onSuper=n=>le.showBanner(n.toUpperCase()+"!",`${t.name} Powered Up!`,"victory"),en=new cg(on,t,Cn,Ls),en.reset(we.entrance),_e=new Pg(on,we,Cn,Ls,fo,{onBanner:(n,s,a)=>le.showBanner(n,s,a),onEnemyDefeated:()=>{te.stats.defeated++},onVictory:()=>{ne="VICTORY",fi.setPlayMode(!1),le.setAnvilPrompt(!1),le.showVictory(ye,$e,te.stats,Us,zs)}}),ln=new Lg(on),ln.place(new S(we.entrance.x-2.6,0,we.entrance.z-2.2)),yi.copy(te.pos).add(new S(0,0,4.5)),Us=0,ne="PLAY",le.setup(i,t,Bo,e),le.show(),fi.setPlayMode(!0),Na.clear(),at.startMusic(),hh()}function ch(){ne="SELECT",le.hide(),le.hideVictory(),le.showPause(!1),le.showOops(!1),le.setAnvilPrompt(!1),fi.setPlayMode(!1),at.stopMusic(),wn.show()}const xc=document.getElementById("mute-btn");xc.addEventListener("click",()=>{at.unlock(),at.setMuted(!at.muted),xc.textContent=at.muted?"🔇":"🔊"});document.getElementById("pause-btn").addEventListener("click",()=>{ne==="PLAY"?(ne="PAUSE",le.showPause(!0)):ne==="PAUSE"&&(ne="PLAY",le.showPause(!1))});document.getElementById("resume-btn").addEventListener("click",()=>{ne==="PAUSE"&&(ne="PLAY",le.showPause(!1))});document.getElementById("quit-btn").addEventListener("click",ch);document.getElementById("again-btn").addEventListener("click",()=>Zn(ye,$e,zs));document.getElementById("next-island-btn").addEventListener("click",()=>Zn(ye,$e,2));document.getElementById("new-btn").addEventListener("click",ch);document.getElementById("q-i1").addEventListener("click",()=>{ye&&$e&&Zn(ye,$e,1)});document.getElementById("q-i2").addEventListener("click",()=>{ye&&$e&&Zn(ye,$e,2)});for(const i of[1,2,3])document.getElementById("q-w"+i).addEventListener("click",()=>{_e&&(ne==="PLAY"||ne==="VICTORY")&&(ne="PLAY",le.hideVictory(),fi.setPlayMode(!0),_e.jumpToWave(i,te,en))});Na.onKey=i=>{if(i==="Escape"){if(ks.isOpen){ks.close();return}ne==="PLAY"?(ne="PAUSE",le.showPause(!0)):ne==="PAUSE"&&(ne="PLAY",le.showPause(!1))}if(i==="KeyF"&&ne==="PLAY"&&ln&&ln.nearPlayer){lh();return}if(ne==="PLAY"&&ye&&$e){if(i==="Digit1"){Zn(ye,$e,1);return}if(i==="Digit2"){Zn(ye,$e,2);return}}!rh||ne!=="PLAY"||(i==="Digit9"?_e.debugClearWave(te,en):i==="Digit8"?(te.addSuper(100),le.showBanner("DEBUG: SUPER 100%!","Press E to unleash!","victory")):i==="Digit7"?te.takeDamage(999):i==="Digit6"&&(Ee.addCoins(250),le.showBanner("DEBUG: +250 GOLD!","Visit the Weapon Shop!","victory")))};rh&&(window.__GAME__={get mode(){return ne},get island(){return zs},get level(){return we},get player(){return te},get pet(){return en},get waves(){return _e},get save(){return Ee},get anvil(){return ln},addCoins:i=>Ee.addCoins(i),openShop:()=>ks.open(ye?ye.id:wn.selectedHeroId),goIsland:i=>ye&&$e&&Zn(ye,$e,i),jumpWave:i=>_e&&_e.jumpToWave(i,te,en),clearWave:()=>_e&&_e.debugClearWave(te,en),fillSuper:()=>te&&te.addSuper(100),showTouch:(i=!0)=>fi.setVisible(i)});function hh(){const i=window.innerWidth,t=window.innerHeight;En.setSize(i,t),wn.resize(i,t),Sn&&(Sn.aspect=i/Math.max(1,t),Sn.fov=i/Math.max(1,t)<.85?54:42,Sn.updateProjectionMatrix()),ne==="PLAY"&&fi.setPlayMode(!0)}window.addEventListener("resize",hh);document.getElementById("loading").classList.add("hidden");wn.show();let vc=performance.now();function fh(i){requestAnimationFrame(fh);const t=Math.min(.05,(i-vc)/1e3);if(vc=i,ne==="SELECT"){wn.update(t),En.render(wn.scene,wn.camera);return}if(ne==="PLAY"||ne==="VICTORY"){if(ne==="PLAY"&&(Us+=t),we.update(t,Us,yi),ne==="PLAY"){if(te.update(t,{input:Na,camera:Sn,level:we,enemies:_e.enemies,pet:en,checkpoint:_e.checkpoint,objectivePos:_e.getObjectivePos(te.pos)}),en.update(t,{player:te,enemies:_e.enemies,level:we}),Ls.update(t,{player:te,pet:en,enemies:_e.enemies,level:we}),fo.update(t,te),_e.update(t,{player:te,pet:en,level:we,camera:Sn}),ln)if(_e.state==="travel"||_e.state==="between"||_e.state==="intro"){if(!ln.visible){const o=_e.checkpoint,r=o.x-2.4,l=o.z-1.5;ln.place(new S(we.walkable(r,l,.5)?r:o.x,0,we.walkable(r,l,.5)?l:o.z))}ln.update(t,te.pos),le.setAnvilPrompt(ln.nearPlayer)}else ln.visible&&ln.hide(),le.setAnvilPrompt(!1);if(zs===1&&we.isOnNextPortal&&we.isOnNextPortal(te.pos)){Zn(ye,$e,2);return}}Cn.update(t);const e=_e.state==="chest"||_e.state==="victory"?we.chestPos:te.pos;yi.lerp(e,Math.min(1,t*6));const n=cs?16.5:14.8,s=cs?15:13.6;Sn.position.set(yi.x+Cn.shakeOffset.x,n+Cn.shakeOffset.y,yi.z+s+Cn.shakeOffset.z),Sn.lookAt(yi.x,.6,yi.z-.6),le.update(t,{player:te,pet:en,waves:_e,touchVisible:fi.visible}),oh.update({player:te,pet:en,waves:_e,level:we,time:Us}),fi.update(te)}on&&Sn&&En.render(on,Sn)}requestAnimationFrame(fh);
