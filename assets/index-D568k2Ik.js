(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sh="170",Jd=0,Ih=1,Qd=2,Eu=1,Au=2,Ti=3,ts=0,on=1,Ke=2,ci=0,uo=1,Dh=2,zh=3,kh=4,tf=5,gs=100,ef=101,nf=102,sf=103,of=104,rf=200,af=201,cf=202,lf=203,rl=204,al=205,hf=206,uf=207,df=208,ff=209,pf=210,mf=211,gf=212,vf=213,xf=214,cl=0,ll=1,hl=2,Mo=3,ul=4,dl=5,fl=6,pl=7,Ru=0,yf=1,Mf=2,Ii=0,_f=1,wf=2,bf=3,ml=4,Cu=5,Sf=6,Lf=7,Pu=300,_o=301,wo=302,gl=303,vl=304,Ba=306,en=1e3,Ci=1001,xl=1002,In=1003,Tf=1004,kr=1005,dn=1006,rc=1007,Cn=1008,Dn=1009,Iu=1010,Du=1011,gr=1012,oh=1013,Ms=1014,jn=1015,Ar=1016,rh=1017,ah=1018,bo=1020,zu=35902,ku=1021,Nu=1022,Pn=1023,Uu=1024,Fu=1025,fo=1026,So=1027,Po=1028,ch=1029,Bu=1030,lh=1031,hh=1033,wa=33776,ba=33777,Sa=33778,La=33779,yl=35840,Ml=35841,_l=35842,wl=35843,bl=36196,Sl=37492,Ll=37496,Tl=37808,El=37809,Al=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Dl=37815,zl=37816,kl=37817,Nl=37818,Ul=37819,Fl=37820,Bl=37821,Ta=36492,Ol=36494,Gl=36495,Ou=36283,Hl=36284,Vl=36285,Wl=36286,Ef=3200,Af=3201,Gu=0,Rf=1,Ki="",Ne="srgb",Io="srgb-linear",Oa="linear",Ce="srgb",zs=7680,Nh=519,Cf=512,Pf=513,If=514,Hu=515,Df=516,zf=517,kf=518,Nf=519,Xl=35044,Uh="300 es",Pi=2e3,Ca=2001;class Do{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fh=1234567;const lr=Math.PI/180,vr=180/Math.PI;function li(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function $e(i,t,e){return Math.max(t,Math.min(e,i))}function uh(i,t){return(i%t+t)%t}function Uf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ff(i,t,e){return i!==t?(e-i)/(t-i):0}function hr(i,t,e){return(1-e)*i+e*t}function Bf(i,t,e,n){return hr(i,t,1-Math.exp(-e*n))}function Of(i,t=1){return t-Math.abs(uh(i,t*2)-t)}function Gf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Hf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wf(i,t){return i+Math.random()*(t-i)}function Xf(i){return i*(.5-Math.random())}function qf(i){i!==void 0&&(Fh=i);let t=Fh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yf(i){return i*lr}function $f(i){return i*vr}function Kf(i){return(i&i-1)===0&&i!==0}function Zf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jf(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),u=r((t+n)/2),h=o((t-n)/2),d=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const fe={DEG2RAD:lr,RAD2DEG:vr,generateUUID:li,clamp:$e,euclideanModulo:uh,mapLinear:Uf,inverseLerp:Ff,lerp:hr,damp:Bf,pingpong:Of,smoothstep:Gf,smootherstep:Hf,randInt:Vf,randFloat:Wf,randFloatSpread:Xf,seededRandom:qf,degToRad:Yf,radToDeg:$f,isPowerOfTwo:Kf,ceilPowerOfTwo:Zf,floorPowerOfTwo:jf,setQuaternionFromProperEuler:Jf,normalize:Re,denormalize:Kn};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(t,e,n,s,o,r,a,c,l){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],y=s[1],M=s[4],x=s[7],b=s[2],w=s[5],L=s[8];return o[0]=r*v+a*y+c*b,o[3]=r*p+a*M+c*w,o[6]=r*m+a*x+c*L,o[1]=l*v+u*y+h*b,o[4]=l*p+u*M+h*w,o[7]=l*m+u*x+h*L,o[2]=d*v+f*y+g*b,o[5]=d*p+f*M+g*w,o[8]=d*m+f*x+g*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*o*u+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*r-a*l,d=a*c-u*o,f=l*o-r*c,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*r)*v,t[3]=d*v,t[4]=(u*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ac.makeScale(t,e)),this}rotate(t){return this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ac=new me;function Vu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qf(){const i=Pa("canvas");return i.style.display="block",i}const Bh={};function rr(i){i in Bh||(Bh[i]=!0,console.warn(i))}function tp(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function ep(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function np(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const we={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ce&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ce&&(i.r=po(i.r),i.g=po(i.g),i.b=po(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?Oa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function po(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Oh=[.64,.33,.3,.6,.15,.06],Gh=[.2126,.7152,.0722],Hh=[.3127,.329],Vh=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[Io]:{primaries:Oh,whitePoint:Hh,transfer:Oa,toXYZ:Vh,fromXYZ:Wh,luminanceCoefficients:Gh,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:Oh,whitePoint:Hh,transfer:Ce,toXYZ:Vh,fromXYZ:Wh,luminanceCoefficients:Gh,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});let ks;class ip{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ks===void 0&&(ks=Pa("canvas")),ks.width=t.width,ks.height=t.height;const n=ks.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ks}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Di(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sp=0;class Wu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(cc(s[r].image)):o.push(cc(s[r]))}else o=cc(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ip.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let op=0;class rn extends Do{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=Ci,s=Ci,o=dn,r=Cn,a=Pn,c=Dn,l=rn.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=li(),this.name="",this.source=new Wu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case en:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case en:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Pu;rn.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(f+1)/2,b=(m+1)/2,w=(u+d)/4,L=(h+v)/4,E=(g+p)/4;return M>x&&M>b?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=w/n,o=L/n):x>b?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=w/s,o=E/s):b<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(b),n=L/o,s=E/o),this.set(n,s,o,e),this}let y=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rp extends Do{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends rp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xu extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ap extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class es{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const d=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==d||l!==f||u!==g){let p=1-a;const m=c*d+l*f+u*g+h*v,y=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const b=Math.sqrt(M),w=Math.atan2(b,m*y);p=Math.sin(p*w)/b,a=Math.sin(a*w)/b}const x=a*y;if(c=c*p+d*x,l=l*p+f*x,u=u*p+g*x,h=h*p+v*x,p===1-a){const b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(o/2),d=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-n*l,this._z=o*u+r*l+n*c-s*a,this._w=r*u-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=o*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),u=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*u,this.y=n+c*u+a*l-o*h,this.z=s+c*h+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lc.copy(this).projectOnVector(t),this.sub(lc)}reflect(t){return this.sub(lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lc=new R,Xh=new es;class Ss{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Hn):Hn.fromBufferAttribute(o,r),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ho),Ur.subVectors(this.max,Ho),Ns.subVectors(t.a,Ho),Us.subVectors(t.b,Ho),Fs.subVectors(t.c,Ho),Bi.subVectors(Us,Ns),Oi.subVectors(Fs,Us),os.subVectors(Ns,Fs);let e=[0,-Bi.z,Bi.y,0,-Oi.z,Oi.y,0,-os.z,os.y,Bi.z,0,-Bi.x,Oi.z,0,-Oi.x,os.z,0,-os.x,-Bi.y,Bi.x,0,-Oi.y,Oi.x,0,-os.y,os.x,0];return!hc(e,Ns,Us,Fs,Ur)||(e=[1,0,0,0,1,0,0,0,1],!hc(e,Ns,Us,Fs,Ur))?!1:(Fr.crossVectors(Bi,Oi),e=[Fr.x,Fr.y,Fr.z],hc(e,Ns,Us,Fs,Ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const gi=[new R,new R,new R,new R,new R,new R,new R,new R],Hn=new R,Nr=new Ss,Ns=new R,Us=new R,Fs=new R,Bi=new R,Oi=new R,os=new R,Ho=new R,Ur=new R,Fr=new R,rs=new R;function hc(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){rs.fromArray(i,o);const a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),c=t.dot(rs),l=e.dot(rs),u=n.dot(rs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const cp=new Ss,Vo=new R,uc=new R;class Ls{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cp.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vo.subVectors(t,this.center);const e=Vo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vo.copy(t.center).add(uc)),this.expandByPoint(Vo.copy(t.center).sub(uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vi=new R,dc=new R,Br=new R,Gi=new R,fc=new R,Or=new R,pc=new R;class qu{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dc.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(dc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Br),a=Gi.dot(this.direction),c=-Gi.dot(Br),l=Gi.lengthSq(),u=Math.abs(1-r*r);let h,d,f,g;if(u>0)if(h=r*c-a,d=r*a-c,g=o*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+r*d+2*a)+d*(r*h+d+2*c)+l}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+d*(d+2*c)+l);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dc).addScaledVector(Br,d),f}intersectSphere(t,e){vi.subVectors(t.center,this.origin);const n=vi.dot(this.direction),s=vi.dot(vi)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(o=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(o=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,s,o){fc.subVectors(e,t),Or.subVectors(n,t),pc.crossVectors(fc,Or);let r=this.direction.dot(pc),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Gi.subVectors(this.origin,t);const c=a*this.direction.dot(Or.crossVectors(Gi,Or));if(c<0)return null;const l=a*this.direction.dot(fc.cross(Gi));if(l<0||c+l>r)return null;const u=-a*Gi.dot(pc);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,s,o,r,a,c,l,u,h,d,f,g,v,p){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,u,h,d,f,g,v,p)}set(t,e,n,s,o,r,a,c,l,u,h,d,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),o=1/Bs.setFromMatrixColumn(t,1).length(),r=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const d=r*u,f=r*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,v=l*h;e[0]=d+v*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,v=l*h;e[0]=d-v*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*u,e[9]=v-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*u,f=r*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*h,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+v,e[5]=r*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lp,t,hp)}lookAt(t,e,n){const s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Hi.crossVectors(n,Ln),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Hi.crossVectors(n,Ln)),Hi.normalize(),Gr.crossVectors(Ln,Hi),s[0]=Hi.x,s[4]=Gr.x,s[8]=Ln.x,s[1]=Hi.y,s[5]=Gr.y,s[9]=Ln.y,s[2]=Hi.z,s[6]=Gr.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],y=n[3],M=n[7],x=n[11],b=n[15],w=s[0],L=s[4],E=s[8],_=s[12],S=s[1],C=s[5],D=s[9],z=s[13],U=s[2],O=s[6],H=s[10],K=s[14],F=s[3],rt=s[7],Q=s[11],ct=s[15];return o[0]=r*w+a*S+c*U+l*F,o[4]=r*L+a*C+c*O+l*rt,o[8]=r*E+a*D+c*H+l*Q,o[12]=r*_+a*z+c*K+l*ct,o[1]=u*w+h*S+d*U+f*F,o[5]=u*L+h*C+d*O+f*rt,o[9]=u*E+h*D+d*H+f*Q,o[13]=u*_+h*z+d*K+f*ct,o[2]=g*w+v*S+p*U+m*F,o[6]=g*L+v*C+p*O+m*rt,o[10]=g*E+v*D+p*H+m*Q,o[14]=g*_+v*z+p*K+m*ct,o[3]=y*w+M*S+x*U+b*F,o[7]=y*L+M*C+x*O+b*rt,o[11]=y*E+M*D+x*H+b*Q,o[15]=y*_+M*z+x*K+b*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+o*c*h-s*l*h-o*a*d+n*l*d+s*a*f-n*c*f)+v*(+e*c*f-e*l*d+o*r*d-s*r*f+s*l*u-o*c*u)+p*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*u-n*l*u)+m*(-s*a*u-e*c*h+e*a*d+s*r*h-n*r*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],y=h*p*l-v*d*l+v*c*f-a*p*f-h*c*m+a*d*m,M=g*d*l-u*p*l-g*c*f+r*p*f+u*c*m-r*d*m,x=u*v*l-g*h*l+g*a*f-r*v*f-u*a*m+r*h*m,b=g*h*c-u*v*c-g*a*d+r*v*d+u*a*p-r*h*p,w=e*y+n*M+s*x+o*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/w;return t[0]=y*L,t[1]=(v*d*o-h*p*o-v*s*f+n*p*f+h*s*m-n*d*m)*L,t[2]=(a*p*o-v*c*o+v*s*l-n*p*l-a*s*m+n*c*m)*L,t[3]=(h*c*o-a*d*o-h*s*l+n*d*l+a*s*f-n*c*f)*L,t[4]=M*L,t[5]=(u*p*o-g*d*o+g*s*f-e*p*f-u*s*m+e*d*m)*L,t[6]=(g*c*o-r*p*o-g*s*l+e*p*l+r*s*m-e*c*m)*L,t[7]=(r*d*o-u*c*o+u*s*l-e*d*l-r*s*f+e*c*f)*L,t[8]=x*L,t[9]=(g*h*o-u*v*o-g*n*f+e*v*f+u*n*m-e*h*m)*L,t[10]=(r*v*o-g*a*o+g*n*l-e*v*l-r*n*m+e*a*m)*L,t[11]=(u*a*o-r*h*o-u*n*l+e*h*l+r*n*f-e*a*f)*L,t[12]=b*L,t[13]=(u*v*s-g*h*s+g*n*d-e*v*d-u*n*p+e*h*p)*L,t[14]=(g*a*s-r*v*s-g*n*c+e*v*c+r*n*p-e*a*p)*L,t[15]=(r*h*s-u*a*s+u*n*c-e*h*c-r*n*d+e*a*d)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,h=a+a,d=o*l,f=o*u,g=o*h,v=r*u,p=r*h,m=a*h,y=c*l,M=c*u,x=c*h,b=n.x,w=n.y,L=n.z;return s[0]=(1-(v+m))*b,s[1]=(f+x)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+M)*L,s[9]=(p-y)*L,s[10]=(1-(d+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Bs.set(s[0],s[1],s[2]).length();const r=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);const l=1/o,u=1/r,h=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,e.setFromRotationMatrix(Vn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Pi){const c=this.elements,l=2*o/(e-t),u=2*o/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Pi)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Ca)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Pi){const c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(r-o),d=(e+t)*l,f=(n+s)*u;let g,v;if(a===Pi)g=(r+o)*h,v=-2*h;else if(a===Ca)g=o*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bs=new R,Vn=new oe,lp=new R(0,0,0),hp=new R(1,1,1),Hi=new R,Gr=new R,Ln=new R,qh=new oe,Yh=new es;class zn{constructor(t=0,e=0,n=0,s=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class Yu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let up=0;const $h=new R,Os=new es,xi=new oe,Hr=new R,Wo=new R,dp=new R,fp=new es,Kh=new R(1,0,0),Zh=new R(0,1,0),jh=new R(0,0,1),Jh={type:"added"},pp={type:"removed"},Gs={type:"childadded",child:null},mc={type:"childremoved",child:null};class je extends Do{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new R,e=new zn,n=new es,s=new R(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new me}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Kh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hr.copy(t):Hr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Wo,Hr,this.up):xi.lookAt(Hr,Wo,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(xi),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jh),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pp),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jh),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,t,dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}je.DEFAULT_UP=new R(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new R,yi=new R,gc=new R,Mi=new R,Hs=new R,Vs=new R,Qh=new R,vc=new R,xc=new R,yc=new R,Mc=new ye,_c=new ye,wc=new ye;class Fn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Wn.subVectors(s,e),yi.subVectors(n,e),gc.subVectors(t,e);const r=Wn.dot(Wn),a=Wn.dot(yi),c=Wn.dot(gc),l=yi.dot(yi),u=yi.dot(gc),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(r*u-a*c)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Mi.x),c.addScaledVector(r,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Mc.setScalar(0),_c.setScalar(0),wc.setScalar(0),Mc.fromBufferAttribute(t,e),_c.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Mc,o.x),r.addScaledVector(_c,o.y),r.addScaledVector(wc,o.z),r}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),yi.subVectors(t,e),Wn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Wn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Fn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Hs.subVectors(s,n),Vs.subVectors(o,n),vc.subVectors(t,n);const c=Hs.dot(vc),l=Vs.dot(vc);if(c<=0&&l<=0)return e.copy(n);xc.subVectors(t,s);const u=Hs.dot(xc),h=Vs.dot(xc);if(u>=0&&h<=u)return e.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(Hs,r);yc.subVectors(t,o);const f=Hs.dot(yc),g=Vs.dot(yc);if(g>=0&&f<=g)return e.copy(o);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Vs,a);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Qh.subVectors(o,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(Qh,a);const m=1/(p+v+d);return r=v*m,a=d*m,e.copy(n).addScaledVector(Hs,r).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=uh(t,1),e=$e(e,0,1),n=$e(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=bc(r,o,t+1/3),this.g=bc(r,o,t),this.b=bc(r,o,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=po(t.r),this.g=po(t.g),this.b=po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return we.fromWorkingColorSpace(ln.copy(this),t),Math.round($e(ln.r*255,0,255))*65536+Math.round($e(ln.g*255,0,255))*256+Math.round($e(ln.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(ln.copy(this),e);const n=ln.r,s=ln.g,o=ln.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ne){we.fromWorkingColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,s=ln.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Vr);const n=hr(Vi.h,Vr.h,e),s=hr(Vi.s,Vr.s,e),o=hr(Vi.l,Vr.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new yt;yt.NAMES=$u;let mp=0;class ns extends Do{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=li(),this.name="",this.blending=uo,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=al,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==uo&&(n.blending=this.blending),this.side!==ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rl&&(n.blendSrc=this.blendSrc),this.blendDst!==al&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ui extends ns{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const We=new R,Wr=new gt;class Ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array),o=Re(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}}class Ku extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zu extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let gp=0;const Nn=new oe,Sc=new je,Ws=new R,Tn=new Ss,Xo=new Ss,tn=new R;class Me extends Do{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vu(t)?Zu:Ku)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new me().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Tn.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Tn.min,Xo.min),Tn.expandByPoint(tn),tn.addVectors(Tn.max,Xo.max),Tn.expandByPoint(tn)):(Tn.expandByPoint(Xo.min),Tn.expandByPoint(Xo.max))}Tn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)tn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)tn.fromBufferAttribute(a,l),c&&(Ws.fromBufferAttribute(t,l),tn.add(Ws)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new R,c[E]=new R;const l=new R,u=new R,h=new R,d=new gt,f=new gt,g=new gt,v=new R,p=new R;function m(E,_,S){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,S),d.fromBufferAttribute(o,E),f.fromBufferAttribute(o,_),g.fromBufferAttribute(o,S),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),a[E].add(v),a[_].add(v),a[S].add(v),c[E].add(p),c[_].add(p),c[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,_=y.length;E<_;++E){const S=y[E],C=S.start,D=S.count;for(let z=C,U=C+D;z<U;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new R,x=new R,b=new R,w=new R;function L(E){b.fromBufferAttribute(s,E),w.copy(b);const _=a[E];M.copy(_),M.sub(b.multiplyScalar(b.dot(_))).normalize(),x.crossVectors(w,_);const C=x.dot(c[E])<0?-1:1;r.setXYZW(E,M.x,M.y,M.z,C)}for(let E=0,_=y.length;E<_;++E){const S=y[E],C=S.start,D=S.count;for(let z=C,U=C+D;z<U;z+=3)L(t.getX(z+0)),L(t.getX(z+1)),L(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new R,o=new R,r=new R,a=new R,c=new R,l=new R,u=new R,h=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let m=0;m<u;m++)d[g++]=l[f++]}return new Ie(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],h=o[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const t0=new oe,as=new qu,Xr=new Ls,e0=new R,qr=new R,Yr=new R,$r=new R,Lc=new R,Kr=new R,n0=new R,Zr=new R;class Z extends je{constructor(t=new Me,e=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Kr.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],h=o[c];u!==0&&(Lc.fromBufferAttribute(h,t),r?Kr.addScaledVector(Lc,u):Kr.addScaledVector(Lc.sub(e),u))}e.add(Kr)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(o),as.copy(t.ray).recast(t.near),!(Xr.containsPoint(as.origin)===!1&&(as.intersectSphere(Xr,e0)===null||as.origin.distanceToSquared(e0)>(t.far-t.near)**2))&&(t0.copy(o).invert(),as.copy(t.ray).applyMatrix4(t0),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,b=M;x<b;x+=3){const w=a.getX(x),L=a.getX(x+1),E=a.getX(x+2);s=jr(this,m,t,n,l,u,h,w,L,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=a.getX(p),M=a.getX(p+1),x=a.getX(p+2);s=jr(this,r,t,n,l,u,h,y,M,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,b=M;x<b;x+=3){const w=x,L=x+1,E=x+2;s=jr(this,m,t,n,l,u,h,w,L,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=p,M=p+1,x=p+2;s=jr(this,r,t,n,l,u,h,y,M,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function vp(i,t,e,n,s,o,r,a){let c;if(t.side===on?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===ts,a),c===null)return null;Zr.copy(a),Zr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Zr);return l<e.near||l>e.far?null:{distance:l,point:Zr.clone(),object:i}}function jr(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,qr),i.getVertexPosition(c,Yr),i.getVertexPosition(l,$r);const u=vp(i,t,e,n,qr,Yr,$r,n0);if(u){const h=new R;Fn.getBarycoord(n0,qr,Yr,$r,h),s&&(u.uv=Fn.getInterpolatedAttribute(s,a,c,l,h,new gt)),o&&(u.uv1=Fn.getInterpolatedAttribute(o,a,c,l,h,new gt)),r&&(u.normal=Fn.getInterpolatedAttribute(r,a,c,l,h,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new R,materialIndex:0};Fn.getNormal(qr,Yr,$r,d.normal),u.face=d,u.barycoord=h}return u}class ge extends Me{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(h,2));function g(v,p,m,y,M,x,b,w,L,E,_){const S=x/L,C=b/E,D=x/2,z=b/2,U=w/2,O=L+1,H=E+1;let K=0,F=0;const rt=new R;for(let Q=0;Q<H;Q++){const ct=Q*C-z;for(let Mt=0;Mt<O;Mt++){const Bt=Mt*S-D;rt[v]=Bt*y,rt[p]=ct*M,rt[m]=U,l.push(rt.x,rt.y,rt.z),rt[v]=0,rt[p]=0,rt[m]=w>0?1:-1,u.push(rt.x,rt.y,rt.z),h.push(Mt/L),h.push(1-Q/E),K+=1}}for(let Q=0;Q<E;Q++)for(let ct=0;ct<L;ct++){const Mt=d+ct+O*Q,Bt=d+ct+O*(Q+1),st=d+(ct+1)+O*(Q+1),k=d+(ct+1)+O*Q;c.push(Mt,Bt,k),c.push(Bt,st,k),F+=6}a.addGroup(f,F,_),f+=F,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Lo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){const t={};for(let e=0;e<i.length;e++){const n=Lo(i[e]);for(const s in n)t[s]=n[s]}return t}function xp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ju(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const yp={clone:Lo,merge:gn};var Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ni extends ns{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lo(t.uniforms),this.uniformsGroups=xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ju extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new R,i0=new gt,s0=new gt;class wn extends Ju{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,i0,s0),e.subVectors(s0,i0)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xs=-90,qs=1;class wp extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wn(Xs,qs,t,e);s.layers=this.layers,this.add(s);const o=new wn(Xs,qs,t,e);o.layers=this.layers,this.add(o);const r=new wn(Xs,qs,t,e);r.layers=this.layers,this.add(r);const a=new wn(Xs,qs,t,e);a.layers=this.layers,this.add(a);const c=new wn(Xs,qs,t,e);c.layers=this.layers,this.add(c);const l=new wn(Xs,qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Qu extends rn{constructor(t,e,n,s,o,r,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:_o,super(t,e,n,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bp extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ge(5,5,5),o=new Ni({name:"CubemapFromEquirect",uniforms:Lo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ci});o.uniforms.tEquirect.value=e;const r=new Z(s,o),a=e.minFilter;return e.minFilter===Cn&&(e.minFilter=dn),new wp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Tc=new R,Sp=new R,Lp=new me;class $i{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Tc.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Lp.getNormalMatrix(t),s=this.coplanarPoint(Tc).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cs=new Ls,Jr=new R;class Ga{constructor(t=new $i,e=new $i,n=new $i,s=new $i,o=new $i,r=new $i){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],v=s[10],p=s[11],m=s[12],y=s[13],M=s[14],x=s[15];if(n[0].setComponents(c-o,d-l,p-f,x-m).normalize(),n[1].setComponents(c+o,d+l,p+f,x+m).normalize(),n[2].setComponents(c+r,d+u,p+g,x+y).normalize(),n[3].setComponents(c-r,d-u,p-g,x-y).normalize(),n[4].setComponents(c-a,d-h,p-v,x-M).normalize(),e===Pi)n[5].setComponents(c+a,d+h,p+v,x+M).normalize();else if(e===Ca)n[5].setComponents(a,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function td(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Tp(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Pe extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const y=m*d-r;for(let M=0;M<l;M++){const x=M*h-o;g.push(x,-y,0),v.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const M=y+l*m,x=y+l*(m+1),b=y+1+l*(m+1),w=y+1+l*m;f.push(M,x,w),f.push(x,b,w)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kp=`#ifdef USE_BATCHING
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
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,Gp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zp=`#define PI 3.141592653589793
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
} // validated`,jp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i1="gl_FragColor = linearToOutputTexel( gl_FragColor );",s1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p1=`#ifdef USE_GRADIENTMAP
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
}`,m1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x1=`uniform bool receiveShadow;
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
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,M1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S1=`PhysicalMaterial material;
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
#endif`,L1=`struct PhysicalMaterial {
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
}`,T1=`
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
#endif`,E1=`#if defined( RE_IndirectDiffuse )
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
#endif`,A1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N1=`#if defined( USE_POINTS_UV )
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
#endif`,U1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`#ifdef USE_MORPHTARGETS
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
#endif`,V1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K1=`#ifdef USE_NORMALMAP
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
#endif`,Z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,um=`float getShadowMask() {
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
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`#include <common>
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
}`,Dm=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Hm=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,Km=`#define PHONG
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
}`,Zm=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,Jm=`#define TOON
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
}`,Qm=`#define TOON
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
}`,t2=`uniform float size;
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
}`,e2=`uniform vec3 diffuse;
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
}`,n2=`#include <common>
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
}`,i2=`uniform vec3 color;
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
}`,s2=`uniform float rotation;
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
}`,o2=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Ep,alphahash_pars_fragment:Ap,alphamap_fragment:Rp,alphamap_pars_fragment:Cp,alphatest_fragment:Pp,alphatest_pars_fragment:Ip,aomap_fragment:Dp,aomap_pars_fragment:zp,batching_pars_vertex:kp,batching_vertex:Np,begin_vertex:Up,beginnormal_vertex:Fp,bsdfs:Bp,iridescence_fragment:Op,bumpmap_pars_fragment:Gp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:$p,color_vertex:Kp,common:Zp,cube_uv_reflection_fragment:jp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:t1,emissivemap_fragment:e1,emissivemap_pars_fragment:n1,colorspace_fragment:i1,colorspace_pars_fragment:s1,envmap_fragment:o1,envmap_common_pars_fragment:r1,envmap_pars_fragment:a1,envmap_pars_vertex:c1,envmap_physical_pars_fragment:y1,envmap_vertex:l1,fog_vertex:h1,fog_pars_vertex:u1,fog_fragment:d1,fog_pars_fragment:f1,gradientmap_pars_fragment:p1,lightmap_pars_fragment:m1,lights_lambert_fragment:g1,lights_lambert_pars_fragment:v1,lights_pars_begin:x1,lights_toon_fragment:M1,lights_toon_pars_fragment:_1,lights_phong_fragment:w1,lights_phong_pars_fragment:b1,lights_physical_fragment:S1,lights_physical_pars_fragment:L1,lights_fragment_begin:T1,lights_fragment_maps:E1,lights_fragment_end:A1,logdepthbuf_fragment:R1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:P1,logdepthbuf_vertex:I1,map_fragment:D1,map_pars_fragment:z1,map_particle_fragment:k1,map_particle_pars_fragment:N1,metalnessmap_fragment:U1,metalnessmap_pars_fragment:F1,morphinstance_vertex:B1,morphcolor_vertex:O1,morphnormal_vertex:G1,morphtarget_pars_vertex:H1,morphtarget_vertex:V1,normal_fragment_begin:W1,normal_fragment_maps:X1,normal_pars_fragment:q1,normal_pars_vertex:Y1,normal_vertex:$1,normalmap_pars_fragment:K1,clearcoat_normal_fragment_begin:Z1,clearcoat_normal_fragment_maps:j1,clearcoat_pars_fragment:J1,iridescence_pars_fragment:Q1,opaque_fragment:tm,packing:em,premultiplied_alpha_fragment:nm,project_vertex:im,dithering_fragment:sm,dithering_pars_fragment:om,roughnessmap_fragment:rm,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:lm,shadowmap_vertex:hm,shadowmask_pars_fragment:um,skinbase_vertex:dm,skinning_pars_vertex:fm,skinning_vertex:pm,skinnormal_vertex:mm,specularmap_fragment:gm,specularmap_pars_fragment:vm,tonemapping_fragment:xm,tonemapping_pars_fragment:ym,transmission_fragment:Mm,transmission_pars_fragment:_m,uv_pars_fragment:wm,uv_pars_vertex:bm,uv_vertex:Sm,worldpos_vertex:Lm,background_vert:Tm,background_frag:Em,backgroundCube_vert:Am,backgroundCube_frag:Rm,cube_vert:Cm,cube_frag:Pm,depth_vert:Im,depth_frag:Dm,distanceRGBA_vert:zm,distanceRGBA_frag:km,equirect_vert:Nm,equirect_frag:Um,linedashed_vert:Fm,linedashed_frag:Bm,meshbasic_vert:Om,meshbasic_frag:Gm,meshlambert_vert:Hm,meshlambert_frag:Vm,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:qm,meshnormal_frag:Ym,meshphong_vert:$m,meshphong_frag:Km,meshphysical_vert:Zm,meshphysical_frag:jm,meshtoon_vert:Jm,meshtoon_frag:Qm,points_vert:t2,points_frag:e2,shadow_vert:n2,shadow_frag:i2,sprite_vert:s2,sprite_frag:o2},kt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},oi={basic:{uniforms:gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new yt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:gn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:gn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new yt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:gn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:gn([kt.points,kt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:gn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:gn([kt.common,kt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:gn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:gn([kt.sprite,kt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:gn([kt.common,kt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:gn([kt.lights,kt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};oi.physical={uniforms:gn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Qr={r:0,b:0,g:0},ls=new zn,r2=new oe;function a2(i,t,e,n,s,o,r){const a=new yt(0);let c=o===!0?0:1,l,u,h=null,d=0,f=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function v(y){let M=!1;const x=g(y);x===null?m(a,c):x&&x.isColor&&(m(x,1),M=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,M){const x=g(M);x&&(x.isCubeTexture||x.mapping===Ba)?(u===void 0&&(u=new Z(new ge(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:Lo(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ls.copy(M.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(r2.makeRotationFromEuler(ls)),u.material.toneMapped=we.getTransfer(x.colorSpace)!==Ce,(h!==x||d!==x.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Z(new Pe(2,2),new Ni({name:"BackgroundMaterial",uniforms:Lo(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=we.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Qr,ju(i)),n.buffers.color.setClear(Qr.r,Qr.g,Qr.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:v,addToRenderList:p}}function c2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(S,C,D,z,U){let O=!1;const H=h(z,D,C);o!==H&&(o=H,l(o.object)),O=f(S,z,D,U),O&&g(S,z,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,x(S,C,D,z),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,C,D){const z=D.wireframe===!0;let U=n[S.id];U===void 0&&(U={},n[S.id]=U);let O=U[C.id];O===void 0&&(O={},U[C.id]=O);let H=O[z];return H===void 0&&(H=d(c()),O[z]=H),H}function d(S){const C=[],D=[],z=[];for(let U=0;U<e;U++)C[U]=0,D[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,C,D,z){const U=o.attributes,O=C.attributes;let H=0;const K=D.getAttributes();for(const F in K)if(K[F].location>=0){const Q=U[F];let ct=O[F];if(ct===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor)),Q===void 0||Q.attribute!==ct||ct&&Q.data!==ct.data)return!0;H++}return o.attributesNum!==H||o.index!==z}function g(S,C,D,z){const U={},O=C.attributes;let H=0;const K=D.getAttributes();for(const F in K)if(K[F].location>=0){let Q=O[F];Q===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor));const ct={};ct.attribute=Q,Q&&Q.data&&(ct.data=Q.data),U[F]=ct,H++}o.attributes=U,o.attributesNum=H,o.index=z}function v(){const S=o.newAttributes;for(let C=0,D=S.length;C<D;C++)S[C]=0}function p(S){m(S,0)}function m(S,C){const D=o.newAttributes,z=o.enabledAttributes,U=o.attributeDivisors;D[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),U[S]!==C&&(i.vertexAttribDivisor(S,C),U[S]=C)}function y(){const S=o.newAttributes,C=o.enabledAttributes;for(let D=0,z=C.length;D<z;D++)C[D]!==S[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function M(S,C,D,z,U,O,H){H===!0?i.vertexAttribIPointer(S,C,D,U,O):i.vertexAttribPointer(S,C,D,z,U,O)}function x(S,C,D,z){v();const U=z.attributes,O=D.getAttributes(),H=C.defaultAttributeValues;for(const K in O){const F=O[K];if(F.location>=0){let rt=U[K];if(rt===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){const Q=rt.normalized,ct=rt.itemSize,Mt=t.get(rt);if(Mt===void 0)continue;const Bt=Mt.buffer,st=Mt.type,k=Mt.bytesPerElement,ft=st===i.INT||st===i.UNSIGNED_INT||rt.gpuType===oh;if(rt.isInterleavedBufferAttribute){const ut=rt.data,It=ut.stride,Nt=rt.offset;if(ut.isInstancedInterleavedBuffer){for(let Et=0;Et<F.locationSize;Et++)m(F.location+Et,ut.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Et=0;Et<F.locationSize;Et++)p(F.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Et=0;Et<F.locationSize;Et++)M(F.location+Et,ct/F.locationSize,st,Q,It*k,(Nt+ct/F.locationSize*Et)*k,ft)}else{if(rt.isInstancedBufferAttribute){for(let ut=0;ut<F.locationSize;ut++)m(F.location+ut,rt.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ut=0;ut<F.locationSize;ut++)p(F.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let ut=0;ut<F.locationSize;ut++)M(F.location+ut,ct/F.locationSize,st,Q,ct*k,ct/F.locationSize*ut*k,ft)}}else if(H!==void 0){const Q=H[K];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(F.location,Q);break;case 3:i.vertexAttrib3fv(F.location,Q);break;case 4:i.vertexAttrib4fv(F.location,Q);break;default:i.vertexAttrib1fv(F.location,Q)}}}}y()}function b(){E();for(const S in n){const C=n[S];for(const D in C){const z=C[D];for(const U in z)u(z[U].object),delete z[U];delete C[D]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const D in C){const z=C[D];for(const U in z)u(z[U].object),delete z[U];delete C[D]}delete n[S.id]}function L(S){for(const C in n){const D=n[C];if(D[S.id]===void 0)continue;const z=D[S.id];for(const U in z)u(z[U].object),delete z[U];delete D[S.id]}}function E(){_(),r=!0,o!==s&&(o=s,l(o.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function l2(i,t,e){let n;function s(l){n=l}function o(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function r(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function h2(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(L){return!(L!==Pn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const E=L===Ar&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Dn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==jn&&!E)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:b,maxSamples:w}}function u2(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new $i,a=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||o&&!p)o?u(null):l();else{const y=o?0:n,M=y*4;let x=m.clippingState||null;c.value=x,x=u(g,d,M,f);for(let b=0;b!==M;++b)x[b]=e[b];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,x=f;M!==v;++M,x+=4)r.copy(h[M]).applyMatrix4(y,a),r.normal.toArray(p,x),p[x+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function d2(i){let t=new WeakMap;function e(r,a){return a===gl?r.mapping=_o:a===vl&&(r.mapping=wo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===gl||a===vl)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new bp(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class mo extends Ju{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ao=4,o0=[.125,.215,.35,.446,.526,.582],vs=20,Ec=new mo,r0=new yt;let Ac=null,Rc=0,Cc=0,Pc=!1;const ms=(1+Math.sqrt(5))/2,Ys=1/ms,a0=[new R(-ms,Ys,0),new R(ms,Ys,0),new R(-Ys,0,ms),new R(Ys,0,ms),new R(0,ms,-Ys),new R(0,ms,Ys),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Ia{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ac,Rc,Cc),this._renderer.xr.enabled=Pc,t.scissorTest=!1,ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_o||t.mapping===wo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Ar,format:Pn,colorSpace:Io,depthBuffer:!1},s=c0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=c0(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f2(o)),this._blurMaterial=p2(o,t,e)}return s}_compileMaterial(t){const e=new Z(this._lodPlanes[0],t);this._renderer.compile(e,Ec)}_sceneToCubeUV(t,e,n,s){const a=new wn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(r0),u.toneMapping=Ii,u.autoClear=!1;const f=new Ui({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new Z(new ge,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(r0),v=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const M=this._cubeSize;ta(s,y*M,m>2?M:0,M,M),u.setRenderTarget(s),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===_o||t.mapping===wo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=h0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=l0());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new Z(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;ta(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Ec)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=a0[(s-o-1)%a0.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Z(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*vs-1),v=o/g,p=isFinite(o)?1+Math.floor(u*v):vs;p>vs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${vs}`);const m=[];let y=0;for(let L=0;L<vs;++L){const E=L/v,_=Math.exp(-E*E/2);m.push(_),L===0?y+=_:L<p&&(y+=2*_)}for(let L=0;L<m.length;L++)m[L]=m[L]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const x=this._sizeLods[s],b=3*x*(s>M-ao?s-M+ao:0),w=4*(this._cubeSize-x);ta(e,b,w,3*x,2*x),c.setRenderTarget(e),c.render(h,Ec)}}function f2(i){const t=[],e=[],n=[];let s=i;const o=i-ao+1+o0.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-ao?c=o0[r-i+ao-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,p=2,m=1,y=new Float32Array(v*g*f),M=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let w=0;w<f;w++){const L=w%3*2/3-1,E=w>2?0:-1,_=[L,E,0,L+2/3,E,0,L+2/3,E+1,0,L,E,0,L+2/3,E+1,0,L,E+1,0];y.set(_,v*g*w),M.set(d,p*g*w);const S=[w,w,w,w,w,w];x.set(S,m*g*w)}const b=new Me;b.setAttribute("position",new Ie(y,v)),b.setAttribute("uv",new Ie(M,p)),b.setAttribute("faceIndex",new Ie(x,m)),t.push(b),s>ao&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function c0(i,t,e){const n=new di(i,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function p2(i,t,e){const n=new Float32Array(vs),s=new R(0,1,0);return new Ni({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function l0(){return new Ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function h0(){return new Ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function dh(){return`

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
	`}function m2(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===gl||c===vl,u=c===_o||c===wo;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ia(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Ia(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function g2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function v2(i,t,e,n){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let M=0,x=y.length;M<x;M+=3){const b=y[M+0],w=y[M+1],L=y[M+2];d.push(b,w,w,L,L,b)}}else if(g!==void 0){const y=g.array;v=g.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const b=M+0,w=M+1,L=M+2;d.push(b,w,w,L,L,b)}}else return;const p=new(Vu(d)?Zu:Ku)(d,1);p.version=v;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function u(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function x2(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,f){i.drawElements(n,f,o,d*r),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(d,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/r,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,v,0,g);let m=0;for(let y=0;y<g;y++)m+=f[y]*v[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function y2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function M2(i,t,e){const n=new WeakMap,s=new ye;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),p===!0&&(x=3);let b=a.attributes.position.count*x,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const L=new Float32Array(b*w*4*h),E=new Xu(L,b,w,h);E.type=jn,E.needsUpdate=!0;const _=x*4;for(let C=0;C<h;C++){const D=m[C],z=y[C],U=M[C],O=b*w*4*C;for(let H=0;H<D.count;H++){const K=H*_;g===!0&&(s.fromBufferAttribute(D,H),L[O+K+0]=s.x,L[O+K+1]=s.y,L[O+K+2]=s.z,L[O+K+3]=0),v===!0&&(s.fromBufferAttribute(z,H),L[O+K+4]=s.x,L[O+K+5]=s.y,L[O+K+6]=s.z,L[O+K+7]=0),p===!0&&(s.fromBufferAttribute(U,H),L[O+K+8]=s.x,L[O+K+9]=s.y,L[O+K+10]=s.z,L[O+K+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new gt(b,w)},n.set(a,d),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function _2(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class ed extends rn{constructor(t,e,n,s,o,r,a,c,l,u=fo){if(u!==fo&&u!==So)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===fo&&(n=Ms),n===void 0&&u===So&&(n=bo),super(null,s,o,r,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:In,this.minFilter=c!==void 0?c:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const nd=new rn,u0=new ed(1,1),id=new Xu,sd=new ap,od=new Qu,d0=[],f0=[],p0=new Float32Array(16),m0=new Float32Array(9),g0=new Float32Array(4);function zo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=d0[s];if(o===void 0&&(o=new Float32Array(s),d0[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ha(i,t){let e=f0[t];e===void 0&&(e=new Int32Array(t),f0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function S2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function L2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function T2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;g0.set(n),i.uniformMatrix2fv(this.addr,!1,g0),Qe(e,n)}}function E2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;m0.set(n),i.uniformMatrix3fv(this.addr,!1,m0),Qe(e,n)}}function A2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;p0.set(n),i.uniformMatrix4fv(this.addr,!1,p0),Qe(e,n)}}function R2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function P2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function I2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function D2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function z2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function k2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function N2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function U2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(u0.compareFunction=Hu,o=u0):o=nd,e.setTexture2D(t||o,s)}function F2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sd,s)}function B2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||od,s)}function O2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||id,s)}function G2(i){switch(i){case 5126:return w2;case 35664:return b2;case 35665:return S2;case 35666:return L2;case 35674:return T2;case 35675:return E2;case 35676:return A2;case 5124:case 35670:return R2;case 35667:case 35671:return C2;case 35668:case 35672:return P2;case 35669:case 35673:return I2;case 5125:return D2;case 36294:return z2;case 36295:return k2;case 36296:return N2;case 35678:case 36198:case 36298:case 36306:case 35682:return U2;case 35679:case 36299:case 36307:return F2;case 35680:case 36300:case 36308:case 36293:return B2;case 36289:case 36303:case 36311:case 36292:return O2}}function H2(i,t){i.uniform1fv(this.addr,t)}function V2(i,t){const e=zo(t,this.size,2);i.uniform2fv(this.addr,e)}function W2(i,t){const e=zo(t,this.size,3);i.uniform3fv(this.addr,e)}function X2(i,t){const e=zo(t,this.size,4);i.uniform4fv(this.addr,e)}function q2(i,t){const e=zo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y2(i,t){const e=zo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $2(i,t){const e=zo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K2(i,t){i.uniform1iv(this.addr,t)}function Z2(i,t){i.uniform2iv(this.addr,t)}function j2(i,t){i.uniform3iv(this.addr,t)}function J2(i,t){i.uniform4iv(this.addr,t)}function Q2(i,t){i.uniform1uiv(this.addr,t)}function tg(i,t){i.uniform2uiv(this.addr,t)}function eg(i,t){i.uniform3uiv(this.addr,t)}function ng(i,t){i.uniform4uiv(this.addr,t)}function ig(i,t,e){const n=this.cache,s=t.length,o=Ha(e,s);Je(n,o)||(i.uniform1iv(this.addr,o),Qe(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||nd,o[r])}function sg(i,t,e){const n=this.cache,s=t.length,o=Ha(e,s);Je(n,o)||(i.uniform1iv(this.addr,o),Qe(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||sd,o[r])}function og(i,t,e){const n=this.cache,s=t.length,o=Ha(e,s);Je(n,o)||(i.uniform1iv(this.addr,o),Qe(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||od,o[r])}function rg(i,t,e){const n=this.cache,s=t.length,o=Ha(e,s);Je(n,o)||(i.uniform1iv(this.addr,o),Qe(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||id,o[r])}function ag(i){switch(i){case 5126:return H2;case 35664:return V2;case 35665:return W2;case 35666:return X2;case 35674:return q2;case 35675:return Y2;case 35676:return $2;case 5124:case 35670:return K2;case 35667:case 35671:return Z2;case 35668:case 35672:return j2;case 35669:case 35673:return J2;case 5125:return Q2;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return rg}}class cg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G2(e.type)}}class lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ag(e.type)}}class hg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Ic=/(\w+)(\])?(\[|\.)?/g;function v0(i,t){i.seq.push(t),i.map[t.id]=t}function ug(i,t,e){const n=i.name,s=n.length;for(Ic.lastIndex=0;;){const o=Ic.exec(n),r=Ic.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){v0(e,l===void 0?new cg(a,i,t):new lg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new hg(a),v0(e,h)),e=h}}}class Ea{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);ug(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function x0(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const dg=37297;let fg=0;function pg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const y0=new me;function mg(i){we._getMatrix(y0,we.workingColorSpace,i);const t=`mat3( ${y0.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Oa:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function M0(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+pg(i.getShaderSource(t),r)}else return s}function gg(i,t){const e=mg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vg(i,t){let e;switch(t){case _f:e="Linear";break;case wf:e="Reinhard";break;case bf:e="Cineon";break;case ml:e="ACESFilmic";break;case Sf:e="AgX";break;case Lf:e="Neutral";break;case Cu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ea=new R;function xg(){we.getLuminanceCoefficients(ea);const i=ea.x.toFixed(4),t=ea.y.toFixed(4),e=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function Mg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _g(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function ar(i){return i!==""}function _0(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function w0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(wg,Sg)}const bg=new Map;function Sg(i,t){let e=he[t];if(e===void 0){const n=bg.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ql(e)}const Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b0(i){return i.replace(Lg,Tg)}function Tg(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function S0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Eg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function Ag(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _o:case wo:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case wo:t="ENVMAP_MODE_REFRACTION";break}return t}function Cg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ru:t="ENVMAP_BLENDING_MULTIPLY";break;case yf:t="ENVMAP_BLENDING_MIX";break;case Mf:t="ENVMAP_BLENDING_ADD";break}return t}function Pg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ig(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Eg(e),l=Ag(e),u=Rg(e),h=Cg(e),d=Pg(e),f=yg(e),g=Mg(o),v=s.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ar).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ar).join(`
`),m.length>0&&(m+=`
`)):(p=[S0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),m=[S0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?he.tonemapping_pars_fragment:"",e.toneMapping!==Ii?vg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,gg("linearToOutputTexel",e.outputColorSpace),xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),r=ql(r),r=_0(r,e),r=w0(r,e),a=ql(a),a=_0(a,e),a=w0(a,e),r=b0(r),a=b0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=y+p+r,x=y+m+a,b=x0(s,s.VERTEX_SHADER,M),w=x0(s,s.FRAGMENT_SHADER,x);s.attachShader(v,b),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(C){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(b).trim(),U=s.getShaderInfoLog(w).trim();let O=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,w);else{const K=M0(s,b,"vertex"),F=M0(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+K+`
`+F)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(z===""||U==="")&&(H=!1);H&&(C.diagnostics={runnable:O,programLog:D,vertexShader:{log:z,prefix:p},fragmentShader:{log:U,prefix:m}})}s.deleteShader(b),s.deleteShader(w),E=new Ea(s,v),_=_g(s,v)}let E;this.getUniforms=function(){return E===void 0&&L(this),E};let _;this.getAttributes=function(){return _===void 0&&L(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,dg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}let Dg=0;class zg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new kg(t),e.set(t,n)),n}}class kg{constructor(t){this.id=Dg++,this.code=t,this.usedTimes=0}}function Ng(i,t,e,n,s,o,r){const a=new Yu,c=new zg,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,C,D,z){const U=D.fog,O=z.geometry,H=_.isMeshStandardMaterial?D.environment:null,K=(_.isMeshStandardMaterial?e:t).get(_.envMap||H),F=K&&K.mapping===Ba?K.image.height:null,rt=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ct=Q!==void 0?Q.length:0;let Mt=0;O.morphAttributes.position!==void 0&&(Mt=1),O.morphAttributes.normal!==void 0&&(Mt=2),O.morphAttributes.color!==void 0&&(Mt=3);let Bt,st,k,ft;if(rt){const be=oi[rt];Bt=be.vertexShader,st=be.fragmentShader}else Bt=_.vertexShader,st=_.fragmentShader,c.update(_),k=c.getVertexShaderID(_),ft=c.getFragmentShaderID(_);const ut=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Nt=z.isInstancedMesh===!0,Et=z.isBatchedMesh===!0,Rt=!!_.map,et=!!_.matcap,mt=!!K,T=!!_.aoMap,B=!!_.lightMap,j=!!_.bumpMap,_t=!!_.normalMap,bt=!!_.displacementMap,Dt=!!_.emissiveMap,Ct=!!_.metalnessMap,I=!!_.roughnessMap,A=_.anisotropy>0,J=_.clearcoat>0,dt=_.dispersion>0,xt=_.iridescence>0,pt=_.sheen>0,qt=_.transmission>0,Pt=A&&!!_.anisotropyMap,Ot=J&&!!_.clearcoatMap,de=J&&!!_.clearcoatNormalMap,Lt=J&&!!_.clearcoatRoughnessMap,Vt=xt&&!!_.iridescenceMap,ne=xt&&!!_.iridescenceThicknessMap,se=pt&&!!_.sheenColorMap,Wt=pt&&!!_.sheenRoughnessMap,ve=!!_.specularMap,re=!!_.specularColorMap,Te=!!_.specularIntensityMap,X=qt&&!!_.transmissionMap,zt=qt&&!!_.thicknessMap,ht=!!_.gradientMap,vt=!!_.alphaMap,Gt=_.alphaTest>0,Ut=!!_.alphaHash,ue=!!_.extensions;let Ue=Ii;_.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ue=i.toneMapping);const sn={shaderID:rt,shaderType:_.type,shaderName:_.name,vertexShader:Bt,fragmentShader:st,defines:_.defines,customVertexShaderID:k,customFragmentShaderID:ft,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Et,batchingColor:Et&&z._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&z.instanceColor!==null,instancingMorph:Nt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Io,alphaToCoverage:!!_.alphaToCoverage,map:Rt,matcap:et,envMap:mt,envMapMode:mt&&K.mapping,envMapCubeUVHeight:F,aoMap:T,lightMap:B,bumpMap:j,normalMap:_t,displacementMap:d&&bt,emissiveMap:Dt,normalMapObjectSpace:_t&&_.normalMapType===Rf,normalMapTangentSpace:_t&&_.normalMapType===Gu,metalnessMap:Ct,roughnessMap:I,anisotropy:A,anisotropyMap:Pt,clearcoat:J,clearcoatMap:Ot,clearcoatNormalMap:de,clearcoatRoughnessMap:Lt,dispersion:dt,iridescence:xt,iridescenceMap:Vt,iridescenceThicknessMap:ne,sheen:pt,sheenColorMap:se,sheenRoughnessMap:Wt,specularMap:ve,specularColorMap:re,specularIntensityMap:Te,transmission:qt,transmissionMap:X,thicknessMap:zt,gradientMap:ht,opaque:_.transparent===!1&&_.blending===uo&&_.alphaToCoverage===!1,alphaMap:vt,alphaTest:Gt,alphaHash:Ut,combine:_.combine,mapUv:Rt&&v(_.map.channel),aoMapUv:T&&v(_.aoMap.channel),lightMapUv:B&&v(_.lightMap.channel),bumpMapUv:j&&v(_.bumpMap.channel),normalMapUv:_t&&v(_.normalMap.channel),displacementMapUv:bt&&v(_.displacementMap.channel),emissiveMapUv:Dt&&v(_.emissiveMap.channel),metalnessMapUv:Ct&&v(_.metalnessMap.channel),roughnessMapUv:I&&v(_.roughnessMap.channel),anisotropyMapUv:Pt&&v(_.anisotropyMap.channel),clearcoatMapUv:Ot&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:se&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&v(_.sheenRoughnessMap.channel),specularMapUv:ve&&v(_.specularMap.channel),specularColorMapUv:re&&v(_.specularColorMap.channel),specularIntensityMapUv:Te&&v(_.specularIntensityMap.channel),transmissionMapUv:X&&v(_.transmissionMap.channel),thicknessMapUv:zt&&v(_.thicknessMap.channel),alphaMapUv:vt&&v(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_t||A),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(Rt||vt),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:It,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Mt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Rt&&_.map.isVideoTexture===!0&&we.getTransfer(_.map.colorSpace)===Ce,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&we.getTransfer(_.emissiveMap.colorSpace)===Ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ke,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ue&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&_.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return sn.vertexUv1s=l.has(1),sn.vertexUv2s=l.has(2),sn.vertexUv3s=l.has(3),l.clear(),sn}function m(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(y(S,_),M(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function y(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function M(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){const S=g[_.type];let C;if(S){const D=oi[S];C=yp.clone(D.uniforms)}else C=_.uniforms;return C}function b(_,S){let C;for(let D=0,z=u.length;D<z;D++){const U=u[D];if(U.cacheKey===S){C=U,++C.usedTimes;break}}return C===void 0&&(C=new Ig(i,S,_,o),u.push(C)),C}function w(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function L(_){c.remove(_)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:b,releaseProgram:w,releaseShaderCache:L,programs:u,dispose:E}}function Ug(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Fg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function L0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function T0(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,d,f,g,v,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),t++,m}function a(h,d,f,g,v,p){const m=r(h,d,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,d,f,g,v,p){const m=r(h,d,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,d){e.length>1&&e.sort(h||Fg),n.length>1&&n.sort(d||L0),s.length>1&&s.sort(d||L0)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:u,sort:l}}function Bg(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new T0,i.set(n,[r])):s>=o.length?(r=new T0,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Og(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new yt};break;case"SpotLight":e={position:new R,direction:new R,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Gg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Hg=0;function Vg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wg(i){const t=new Og,e=Gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const s=new R,o=new oe,r=new oe;function a(l){let u=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,y=0,M=0,x=0,b=0,w=0,L=0;l.sort(Vg);for(let _=0,S=l.length;_<S;_++){const C=l[_],D=C.color,z=C.intensity,U=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=D.r*z,h+=D.g*z,d+=D.b*z;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],z);L++}else if(C.isDirectionalLight){const H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const K=C.shadow,F=e.get(C);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=H,f++}else if(C.isSpotLight){const H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(D).multiplyScalar(z),H.distance=U,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[v]=H;const K=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,K.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[v]=K.matrix,C.castShadow){const F=e.get(C);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=O,x++}v++}else if(C.isRectAreaLight){const H=t.get(C);H.color.copy(D).multiplyScalar(z),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=H,p++}else if(C.isPointLight){const H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const K=C.shadow,F=e.get(C);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,F.shadowCameraNear=K.camera.near,F.shadowCameraFar=K.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=H,g++}else if(C.isHemisphereLight){const H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(z),H.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[m]=H,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==p||E.hemiLength!==m||E.numDirectionalShadows!==y||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==b||E.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=L,E.directionalLength=f,E.pointLength=g,E.spotLength=v,E.rectAreaLength=p,E.hemiLength=m,E.numDirectionalShadows=y,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=b,E.numLightProbes=L,n.version=Hg++)}function c(l,u){let h=0,d=0,f=0,g=0,v=0;const p=u.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const M=l[m];if(M.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),h++}else if(M.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),r.identity(),o.copy(M.matrixWorld),o.premultiply(p),r.extractRotation(o),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function E0(i){const t=new Wg(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Xg(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new E0(i),t.set(s,[a])):o>=r.length?(a=new E0(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class qg extends ns{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yg extends ns{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const $g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kg=`uniform sampler2D shadow_pass;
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
}`;function Zg(i,t,e){let n=new Ga;const s=new gt,o=new gt,r=new ye,a=new qg({depthPacking:Af}),c=new Yg,l={},u=e.maxTextureSize,h={[ts]:on,[on]:ts,[Ke]:Ke},d=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:$g,fragmentShader:Kg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Me;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Z(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eu;let m=this.type;this.render=function(w,L,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const _=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ci),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=m!==Ti&&this.type===Ti,U=m===Ti&&this.type!==Ti;for(let O=0,H=w.length;O<H;O++){const K=w[O],F=K.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const rt=F.getFrameExtents();if(s.multiply(rt),o.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/rt.x),s.x=o.x*rt.x,F.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/rt.y),s.y=o.y*rt.y,F.mapSize.y=o.y)),F.map===null||z===!0||U===!0){const ct=this.type!==Ti?{minFilter:In,magFilter:In}:{};F.map!==null&&F.map.dispose(),F.map=new di(s.x,s.y,ct),F.map.texture.name=K.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const Q=F.getViewportCount();for(let ct=0;ct<Q;ct++){const Mt=F.getViewport(ct);r.set(o.x*Mt.x,o.y*Mt.y,o.x*Mt.z,o.y*Mt.w),D.viewport(r),F.updateMatrices(K,ct),n=F.getFrustum(),x(L,E,F.camera,K,this.type)}F.isPointLightShadow!==!0&&this.type===Ti&&y(F,E),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(_,S,C)};function y(w,L){const E=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new di(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(L,null,E,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(L,null,E,f,v,null)}function M(w,L,E,_){let S=null;const C=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=E.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const D=S.uuid,z=L.uuid;let U=l[D];U===void 0&&(U={},l[D]=U);let O=U[z];O===void 0&&(O=S.clone(),U[z]=O,L.addEventListener("dispose",b)),S=O}if(S.visible=L.visible,S.wireframe=L.wireframe,_===Ti?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:h[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=i.properties.get(S);D.light=E}return S}function x(w,L,E,_,S){if(w.visible===!1)return;if(w.layers.test(L.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Ti)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const z=t.update(w),U=w.material;if(Array.isArray(U)){const O=z.groups;for(let H=0,K=O.length;H<K;H++){const F=O[H],rt=U[F.materialIndex];if(rt&&rt.visible){const Q=M(w,rt,_,S);w.onBeforeShadow(i,w,L,E,z,Q,F),i.renderBufferDirect(E,null,z,Q,w,F),w.onAfterShadow(i,w,L,E,z,Q,F)}}}else if(U.visible){const O=M(w,U,_,S);w.onBeforeShadow(i,w,L,E,z,O,null),i.renderBufferDirect(E,null,z,O,w,null),w.onAfterShadow(i,w,L,E,z,O,null)}}const D=w.children;for(let z=0,U=D.length;z<U;z++)x(D[z],L,E,_,S)}function b(w){w.target.removeEventListener("dispose",b);for(const E in l){const _=l[E],S=w.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}const jg={[cl]:ll,[hl]:fl,[ul]:pl,[Mo]:dl,[ll]:cl,[fl]:hl,[pl]:ul,[dl]:Mo};function Jg(i,t){function e(){let X=!1;const zt=new ye;let ht=null;const vt=new ye(0,0,0,0);return{setMask:function(Gt){ht!==Gt&&!X&&(i.colorMask(Gt,Gt,Gt,Gt),ht=Gt)},setLocked:function(Gt){X=Gt},setClear:function(Gt,Ut,ue,Ue,sn){sn===!0&&(Gt*=Ue,Ut*=Ue,ue*=Ue),zt.set(Gt,Ut,ue,Ue),vt.equals(zt)===!1&&(i.clearColor(Gt,Ut,ue,Ue),vt.copy(zt))},reset:function(){X=!1,ht=null,vt.set(-1,0,0,0)}}}function n(){let X=!1,zt=!1,ht=null,vt=null,Gt=null;return{setReversed:function(Ut){if(zt!==Ut){const ue=t.get("EXT_clip_control");zt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const Ue=Gt;Gt=null,this.setClear(Ue)}zt=Ut},getReversed:function(){return zt},setTest:function(Ut){Ut?ut(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(Ut){ht!==Ut&&!X&&(i.depthMask(Ut),ht=Ut)},setFunc:function(Ut){if(zt&&(Ut=jg[Ut]),vt!==Ut){switch(Ut){case cl:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case Mo:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Ut}},setLocked:function(Ut){X=Ut},setClear:function(Ut){Gt!==Ut&&(zt&&(Ut=1-Ut),i.clearDepth(Ut),Gt=Ut)},reset:function(){X=!1,ht=null,vt=null,Gt=null,zt=!1}}}function s(){let X=!1,zt=null,ht=null,vt=null,Gt=null,Ut=null,ue=null,Ue=null,sn=null;return{setTest:function(be){X||(be?ut(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(be){zt!==be&&!X&&(i.stencilMask(be),zt=be)},setFunc:function(be,Mn,Sn){(ht!==be||vt!==Mn||Gt!==Sn)&&(i.stencilFunc(be,Mn,Sn),ht=be,vt=Mn,Gt=Sn)},setOp:function(be,Mn,Sn){(Ut!==be||ue!==Mn||Ue!==Sn)&&(i.stencilOp(be,Mn,Sn),Ut=be,ue=Mn,Ue=Sn)},setLocked:function(be){X=be},setClear:function(be){sn!==be&&(i.clearStencil(be),sn=be)},reset:function(){X=!1,zt=null,ht=null,vt=null,Gt=null,Ut=null,ue=null,Ue=null,sn=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,y=null,M=null,x=null,b=null,w=null,L=new yt(0,0,0),E=0,_=!1,S=null,C=null,D=null,z=null,U=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,K=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(F)[1]),H=K>=1):F.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),H=K>=2);let rt=null,Q={};const ct=i.getParameter(i.SCISSOR_BOX),Mt=i.getParameter(i.VIEWPORT),Bt=new ye().fromArray(ct),st=new ye().fromArray(Mt);function k(X,zt,ht,vt){const Gt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(X,Ut),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<ht;ue++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(zt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Gt):i.texImage2D(zt+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Gt);return Ut}const ft={};ft[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),r.setFunc(Mo),j(!1),_t(Ih),ut(i.CULL_FACE),T(ci);function ut(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function It(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function Nt(X,zt){return h[X]!==zt?(i.bindFramebuffer(X,zt),h[X]=zt,X===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=zt),X===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=zt),!0):!1}function Et(X,zt){let ht=f,vt=!1;if(X){ht=d.get(zt),ht===void 0&&(ht=[],d.set(zt,ht));const Gt=X.textures;if(ht.length!==Gt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,ue=Gt.length;Ut<ue;Ut++)ht[Ut]=i.COLOR_ATTACHMENT0+Ut;ht.length=Gt.length,vt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ht)}function Rt(X){return g!==X?(i.useProgram(X),g=X,!0):!1}const et={[gs]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};et[sf]=i.MIN,et[of]=i.MAX;const mt={[rf]:i.ZERO,[af]:i.ONE,[cf]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[df]:i.DST_COLOR,[hf]:i.DST_ALPHA,[lf]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[vf]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function T(X,zt,ht,vt,Gt,Ut,ue,Ue,sn,be){if(X===ci){v===!0&&(It(i.BLEND),v=!1);return}if(v===!1&&(ut(i.BLEND),v=!0),X!==tf){if(X!==p||be!==_){if((m!==gs||x!==gs)&&(i.blendEquation(i.FUNC_ADD),m=gs,x=gs),be)switch(X){case uo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}y=null,M=null,b=null,w=null,L.set(0,0,0),E=0,p=X,_=be}return}Gt=Gt||zt,Ut=Ut||ht,ue=ue||vt,(zt!==m||Gt!==x)&&(i.blendEquationSeparate(et[zt],et[Gt]),m=zt,x=Gt),(ht!==y||vt!==M||Ut!==b||ue!==w)&&(i.blendFuncSeparate(mt[ht],mt[vt],mt[Ut],mt[ue]),y=ht,M=vt,b=Ut,w=ue),(Ue.equals(L)===!1||sn!==E)&&(i.blendColor(Ue.r,Ue.g,Ue.b,sn),L.copy(Ue),E=sn),p=X,_=!1}function B(X,zt){X.side===Ke?It(i.CULL_FACE):ut(i.CULL_FACE);let ht=X.side===on;zt&&(ht=!ht),j(ht),X.blending===uo&&X.transparent===!1?T(ci):T(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),o.setMask(X.colorWrite);const vt=X.stencilWrite;a.setTest(vt),vt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Dt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(X){S!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),S=X)}function _t(X){X!==Jd?(ut(i.CULL_FACE),X!==C&&(X===Ih?i.cullFace(i.BACK):X===Qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),C=X}function bt(X){X!==D&&(H&&i.lineWidth(X),D=X)}function Dt(X,zt,ht){X?(ut(i.POLYGON_OFFSET_FILL),(z!==zt||U!==ht)&&(i.polygonOffset(zt,ht),z=zt,U=ht)):It(i.POLYGON_OFFSET_FILL)}function Ct(X){X?ut(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function I(X){X===void 0&&(X=i.TEXTURE0+O-1),rt!==X&&(i.activeTexture(X),rt=X)}function A(X,zt,ht){ht===void 0&&(rt===null?ht=i.TEXTURE0+O-1:ht=rt);let vt=Q[ht];vt===void 0&&(vt={type:void 0,texture:void 0},Q[ht]=vt),(vt.type!==X||vt.texture!==zt)&&(rt!==ht&&(i.activeTexture(ht),rt=ht),i.bindTexture(X,zt||ft[X]),vt.type=X,vt.texture=zt)}function J(){const X=Q[rt];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function dt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pt(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function qt(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function de(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Lt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Vt(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ne(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(X){Bt.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Bt.copy(X))}function Wt(X){st.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),st.copy(X))}function ve(X,zt){let ht=l.get(zt);ht===void 0&&(ht=new WeakMap,l.set(zt,ht));let vt=ht.get(X);vt===void 0&&(vt=i.getUniformBlockIndex(zt,X.name),ht.set(X,vt))}function re(X,zt){const vt=l.get(zt).get(X);c.get(zt)!==vt&&(i.uniformBlockBinding(zt,vt,X.__bindingPointIndex),c.set(zt,vt))}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},rt=null,Q={},h={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,y=null,M=null,x=null,b=null,w=null,L=new yt(0,0,0),E=0,_=!1,S=null,C=null,D=null,z=null,U=null,Bt.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ut,disable:It,bindFramebuffer:Nt,drawBuffers:Et,useProgram:Rt,setBlending:T,setMaterial:B,setFlipSided:j,setCullFace:_t,setLineWidth:bt,setPolygonOffset:Dt,setScissorTest:Ct,activeTexture:I,bindTexture:A,unbindTexture:J,compressedTexImage2D:dt,compressedTexImage3D:xt,texImage2D:Vt,texImage3D:ne,updateUBOMapping:ve,uniformBlockBinding:re,texStorage2D:de,texStorage3D:Lt,texSubImage2D:pt,texSubImage3D:qt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ot,scissor:se,viewport:Wt,reset:Te}}function A0(i,t,e,n){const s=Qg(n);switch(e){case ku:return i*t;case Uu:return i*t;case Fu:return i*t*2;case Po:return i*t/s.components*s.byteLength;case ch:return i*t/s.components*s.byteLength;case Bu:return i*t*2/s.components*s.byteLength;case lh:return i*t*2/s.components*s.byteLength;case Nu:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case hh:return i*t*4/s.components*s.byteLength;case wa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:case wl:return Math.max(i,16)*Math.max(t,8)/4;case yl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case bl:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ta:case Ol:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ou:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qg(i){switch(i){case Dn:case Iu:return{byteLength:1,components:1};case gr:case Du:case Ar:return{byteLength:2,components:1};case rh:case ah:return{byteLength:2,components:4};case Ms:case oh:case jn:return{byteLength:4,components:1};case zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function t3(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return f?new OffscreenCanvas(I,A):Pa("canvas")}function v(I,A,J){let dt=1;const xt=Ct(I);if((xt.width>J||xt.height>J)&&(dt=J/Math.max(xt.width,xt.height)),dt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const pt=Math.floor(dt*xt.width),qt=Math.floor(dt*xt.height);h===void 0&&(h=g(pt,qt));const Pt=A?g(pt,qt):h;return Pt.width=pt,Pt.height=qt,Pt.getContext("2d").drawImage(I,0,0,pt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+pt+"x"+qt+")."),Pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,A,J,dt,xt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pt=A;if(A===i.RED&&(J===i.FLOAT&&(pt=i.R32F),J===i.HALF_FLOAT&&(pt=i.R16F),J===i.UNSIGNED_BYTE&&(pt=i.R8)),A===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(pt=i.R8UI),J===i.UNSIGNED_SHORT&&(pt=i.R16UI),J===i.UNSIGNED_INT&&(pt=i.R32UI),J===i.BYTE&&(pt=i.R8I),J===i.SHORT&&(pt=i.R16I),J===i.INT&&(pt=i.R32I)),A===i.RG&&(J===i.FLOAT&&(pt=i.RG32F),J===i.HALF_FLOAT&&(pt=i.RG16F),J===i.UNSIGNED_BYTE&&(pt=i.RG8)),A===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(pt=i.RG8UI),J===i.UNSIGNED_SHORT&&(pt=i.RG16UI),J===i.UNSIGNED_INT&&(pt=i.RG32UI),J===i.BYTE&&(pt=i.RG8I),J===i.SHORT&&(pt=i.RG16I),J===i.INT&&(pt=i.RG32I)),A===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),J===i.UNSIGNED_INT&&(pt=i.RGB32UI),J===i.BYTE&&(pt=i.RGB8I),J===i.SHORT&&(pt=i.RGB16I),J===i.INT&&(pt=i.RGB32I)),A===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),J===i.UNSIGNED_INT&&(pt=i.RGBA32UI),J===i.BYTE&&(pt=i.RGBA8I),J===i.SHORT&&(pt=i.RGBA16I),J===i.INT&&(pt=i.RGBA32I)),A===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),A===i.RGBA){const qt=xt?Oa:we.getTransfer(dt);J===i.FLOAT&&(pt=i.RGBA32F),J===i.HALF_FLOAT&&(pt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(pt=qt===Ce?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function x(I,A){let J;return I?A===null||A===Ms||A===bo?J=i.DEPTH24_STENCIL8:A===jn?J=i.DEPTH32F_STENCIL8:A===gr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ms||A===bo?J=i.DEPTH_COMPONENT24:A===jn?J=i.DEPTH_COMPONENT32F:A===gr&&(J=i.DEPTH_COMPONENT16),J}function b(I,A){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==In&&I.minFilter!==dn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){const A=I.target;A.removeEventListener("dispose",w),E(A),A.isVideoTexture&&u.delete(A)}function L(I){const A=I.target;A.removeEventListener("dispose",L),S(A)}function E(I){const A=n.get(I);if(A.__webglInit===void 0)return;const J=I.source,dt=d.get(J);if(dt){const xt=dt[A.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&_(I),Object.keys(dt).length===0&&d.delete(J)}n.remove(I)}function _(I){const A=n.get(I);i.deleteTexture(A.__webglTexture);const J=I.source,dt=d.get(J);delete dt[A.__cacheKey],r.memory.textures--}function S(I){const A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(A.__webglFramebuffer[dt]))for(let xt=0;xt<A.__webglFramebuffer[dt].length;xt++)i.deleteFramebuffer(A.__webglFramebuffer[dt][xt]);else i.deleteFramebuffer(A.__webglFramebuffer[dt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[dt])}else{if(Array.isArray(A.__webglFramebuffer))for(let dt=0;dt<A.__webglFramebuffer.length;dt++)i.deleteFramebuffer(A.__webglFramebuffer[dt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let dt=0;dt<A.__webglColorRenderbuffer.length;dt++)A.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[dt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const J=I.textures;for(let dt=0,xt=J.length;dt<xt;dt++){const pt=n.get(J[dt]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),r.memory.textures--),n.remove(J[dt])}n.remove(I)}let C=0;function D(){C=0}function z(){const I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function U(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function O(I,A){const J=n.get(I);if(I.isVideoTexture&&bt(I),I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){const dt=I.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(J,I,A);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+A)}function H(I,A){const J=n.get(I);if(I.version>0&&J.__version!==I.version){st(J,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+A)}function K(I,A){const J=n.get(I);if(I.version>0&&J.__version!==I.version){st(J,I,A);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+A)}function F(I,A){const J=n.get(I);if(I.version>0&&J.__version!==I.version){k(J,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+A)}const rt={[en]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},Q={[In]:i.NEAREST,[Tf]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[rc]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},ct={[Cf]:i.NEVER,[Nf]:i.ALWAYS,[Pf]:i.LESS,[Hu]:i.LEQUAL,[If]:i.EQUAL,[kf]:i.GEQUAL,[Df]:i.GREATER,[zf]:i.NOTEQUAL};function Mt(I,A){if(A.type===jn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===dn||A.magFilter===rc||A.magFilter===kr||A.magFilter===Cn||A.minFilter===dn||A.minFilter===rc||A.minFilter===kr||A.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,rt[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,rt[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,rt[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Q[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Q[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ct[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===In||A.minFilter!==kr&&A.minFilter!==Cn||A.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Bt(I,A){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));const dt=A.source;let xt=d.get(dt);xt===void 0&&(xt={},d.set(dt,xt));const pt=U(A);if(pt!==I.__cacheKey){xt[pt]===void 0&&(xt[pt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,J=!0),xt[pt].usedTimes++;const qt=xt[I.__cacheKey];qt!==void 0&&(xt[I.__cacheKey].usedTimes--,qt.usedTimes===0&&_(A)),I.__cacheKey=pt,I.__webglTexture=xt[pt].texture}return J}function st(I,A,J){let dt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(dt=i.TEXTURE_3D);const xt=Bt(I,A),pt=A.source;e.bindTexture(dt,I.__webglTexture,i.TEXTURE0+J);const qt=n.get(pt);if(pt.version!==qt.__version||xt===!0){e.activeTexture(i.TEXTURE0+J);const Pt=we.getPrimaries(we.workingColorSpace),Ot=A.colorSpace===Ki?null:we.getPrimaries(A.colorSpace),de=A.colorSpace===Ki||Pt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Lt=v(A.image,!1,s.maxTextureSize);Lt=Dt(A,Lt);const Vt=o.convert(A.format,A.colorSpace),ne=o.convert(A.type);let se=M(A.internalFormat,Vt,ne,A.colorSpace,A.isVideoTexture);Mt(dt,A);let Wt;const ve=A.mipmaps,re=A.isVideoTexture!==!0,Te=qt.__version===void 0||xt===!0,X=pt.dataReady,zt=b(A,Lt);if(A.isDepthTexture)se=x(A.format===So,A.type),Te&&(re?e.texStorage2D(i.TEXTURE_2D,1,se,Lt.width,Lt.height):e.texImage2D(i.TEXTURE_2D,0,se,Lt.width,Lt.height,0,Vt,ne,null));else if(A.isDataTexture)if(ve.length>0){re&&Te&&e.texStorage2D(i.TEXTURE_2D,zt,se,ve[0].width,ve[0].height);for(let ht=0,vt=ve.length;ht<vt;ht++)Wt=ve[ht],re?X&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Wt.width,Wt.height,Vt,ne,Wt.data):e.texImage2D(i.TEXTURE_2D,ht,se,Wt.width,Wt.height,0,Vt,ne,Wt.data);A.generateMipmaps=!1}else re?(Te&&e.texStorage2D(i.TEXTURE_2D,zt,se,Lt.width,Lt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt.width,Lt.height,Vt,ne,Lt.data)):e.texImage2D(i.TEXTURE_2D,0,se,Lt.width,Lt.height,0,Vt,ne,Lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){re&&Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,se,ve[0].width,ve[0].height,Lt.depth);for(let ht=0,vt=ve.length;ht<vt;ht++)if(Wt=ve[ht],A.format!==Pn)if(Vt!==null)if(re){if(X)if(A.layerUpdates.size>0){const Gt=A0(Wt.width,Wt.height,A.format,A.type);for(const Ut of A.layerUpdates){const ue=Wt.data.subarray(Ut*Gt/Wt.data.BYTES_PER_ELEMENT,(Ut+1)*Gt/Wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Ut,Wt.width,Wt.height,1,Vt,ue)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Wt.width,Wt.height,Lt.depth,Vt,Wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,se,Wt.width,Wt.height,Lt.depth,0,Wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Wt.width,Wt.height,Lt.depth,Vt,ne,Wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,se,Wt.width,Wt.height,Lt.depth,0,Vt,ne,Wt.data)}else{re&&Te&&e.texStorage2D(i.TEXTURE_2D,zt,se,ve[0].width,ve[0].height);for(let ht=0,vt=ve.length;ht<vt;ht++)Wt=ve[ht],A.format!==Pn?Vt!==null?re?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Wt.width,Wt.height,Vt,Wt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,se,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?X&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Wt.width,Wt.height,Vt,ne,Wt.data):e.texImage2D(i.TEXTURE_2D,ht,se,Wt.width,Wt.height,0,Vt,ne,Wt.data)}else if(A.isDataArrayTexture)if(re){if(Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,se,Lt.width,Lt.height,Lt.depth),X)if(A.layerUpdates.size>0){const ht=A0(Lt.width,Lt.height,A.format,A.type);for(const vt of A.layerUpdates){const Gt=Lt.data.subarray(vt*ht/Lt.data.BYTES_PER_ELEMENT,(vt+1)*ht/Lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,Lt.width,Lt.height,1,Vt,ne,Gt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Lt.width,Lt.height,Lt.depth,Vt,ne,Lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,se,Lt.width,Lt.height,Lt.depth,0,Vt,ne,Lt.data);else if(A.isData3DTexture)re?(Te&&e.texStorage3D(i.TEXTURE_3D,zt,se,Lt.width,Lt.height,Lt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Lt.width,Lt.height,Lt.depth,Vt,ne,Lt.data)):e.texImage3D(i.TEXTURE_3D,0,se,Lt.width,Lt.height,Lt.depth,0,Vt,ne,Lt.data);else if(A.isFramebufferTexture){if(Te)if(re)e.texStorage2D(i.TEXTURE_2D,zt,se,Lt.width,Lt.height);else{let ht=Lt.width,vt=Lt.height;for(let Gt=0;Gt<zt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,se,ht,vt,0,Vt,ne,null),ht>>=1,vt>>=1}}else if(ve.length>0){if(re&&Te){const ht=Ct(ve[0]);e.texStorage2D(i.TEXTURE_2D,zt,se,ht.width,ht.height)}for(let ht=0,vt=ve.length;ht<vt;ht++)Wt=ve[ht],re?X&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Vt,ne,Wt):e.texImage2D(i.TEXTURE_2D,ht,se,Vt,ne,Wt);A.generateMipmaps=!1}else if(re){if(Te){const ht=Ct(Lt);e.texStorage2D(i.TEXTURE_2D,zt,se,ht.width,ht.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,ne,Lt)}else e.texImage2D(i.TEXTURE_2D,0,se,Vt,ne,Lt);p(A)&&m(dt),qt.__version=pt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function k(I,A,J){if(A.image.length!==6)return;const dt=Bt(I,A),xt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+J);const pt=n.get(xt);if(xt.version!==pt.__version||dt===!0){e.activeTexture(i.TEXTURE0+J);const qt=we.getPrimaries(we.workingColorSpace),Pt=A.colorSpace===Ki?null:we.getPrimaries(A.colorSpace),Ot=A.colorSpace===Ki||qt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const de=A.isCompressedTexture||A.image[0].isCompressedTexture,Lt=A.image[0]&&A.image[0].isDataTexture,Vt=[];for(let vt=0;vt<6;vt++)!de&&!Lt?Vt[vt]=v(A.image[vt],!0,s.maxCubemapSize):Vt[vt]=Lt?A.image[vt].image:A.image[vt],Vt[vt]=Dt(A,Vt[vt]);const ne=Vt[0],se=o.convert(A.format,A.colorSpace),Wt=o.convert(A.type),ve=M(A.internalFormat,se,Wt,A.colorSpace),re=A.isVideoTexture!==!0,Te=pt.__version===void 0||dt===!0,X=xt.dataReady;let zt=b(A,ne);Mt(i.TEXTURE_CUBE_MAP,A);let ht;if(de){re&&Te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ve,ne.width,ne.height);for(let vt=0;vt<6;vt++){ht=Vt[vt].mipmaps;for(let Gt=0;Gt<ht.length;Gt++){const Ut=ht[Gt];A.format!==Pn?se!==null?re?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,0,0,Ut.width,Ut.height,se,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,ve,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,0,0,Ut.width,Ut.height,se,Wt,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,ve,Ut.width,Ut.height,0,se,Wt,Ut.data)}}}else{if(ht=A.mipmaps,re&&Te){ht.length>0&&zt++;const vt=Ct(Vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ve,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Lt){re?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Vt[vt].width,Vt[vt].height,se,Wt,Vt[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ve,Vt[vt].width,Vt[vt].height,0,se,Wt,Vt[vt].data);for(let Gt=0;Gt<ht.length;Gt++){const ue=ht[Gt].image[vt].image;re?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,0,0,ue.width,ue.height,se,Wt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,ve,ue.width,ue.height,0,se,Wt,ue.data)}}else{re?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,se,Wt,Vt[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ve,se,Wt,Vt[vt]);for(let Gt=0;Gt<ht.length;Gt++){const Ut=ht[Gt];re?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,0,0,se,Wt,Ut.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,ve,se,Wt,Ut.image[vt])}}}p(A)&&m(i.TEXTURE_CUBE_MAP),pt.__version=xt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ft(I,A,J,dt,xt,pt){const qt=o.convert(J.format,J.colorSpace),Pt=o.convert(J.type),Ot=M(J.internalFormat,qt,Pt,J.colorSpace),de=n.get(A),Lt=n.get(J);if(Lt.__renderTarget=A,!de.__hasExternalTextures){const Vt=Math.max(1,A.width>>pt),ne=Math.max(1,A.height>>pt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,pt,Ot,Vt,ne,A.depth,0,qt,Pt,null):e.texImage2D(xt,pt,Ot,Vt,ne,0,qt,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),_t(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,xt,Lt.__webglTexture,0,j(A)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,xt,Lt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(I,A,J){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){const dt=A.depthTexture,xt=dt&&dt.isDepthTexture?dt.type:null,pt=x(A.stencilBuffer,xt),qt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=j(A);_t(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,pt,A.width,A.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,pt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,pt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qt,i.RENDERBUFFER,I)}else{const dt=A.textures;for(let xt=0;xt<dt.length;xt++){const pt=dt[xt],qt=o.convert(pt.format,pt.colorSpace),Pt=o.convert(pt.type),Ot=M(pt.internalFormat,qt,Pt,pt.colorSpace),de=j(A);J&&_t(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Ot,A.width,A.height):_t(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Ot,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const dt=n.get(A.depthTexture);dt.__renderTarget=A,(!dt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),O(A.depthTexture,0);const xt=dt.__webglTexture,pt=j(A);if(A.depthTexture.format===fo)_t(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0);else if(A.depthTexture.format===So)_t(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Nt(I){const A=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const dt=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),dt){const xt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,dt.removeEventListener("dispose",xt)};dt.addEventListener("dispose",xt),A.__depthDisposeCallback=xt}A.__boundDepthTexture=dt}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");It(A.__webglFramebuffer,I)}else if(J){A.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[dt]),A.__webglDepthbuffer[dt]===void 0)A.__webglDepthbuffer[dt]=i.createRenderbuffer(),ut(A.__webglDepthbuffer[dt],I,!1);else{const xt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,pt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ut(A.__webglDepthbuffer,I,!1);else{const dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(I,A,J){const dt=n.get(I);A!==void 0&&ft(dt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Nt(I)}function Rt(I){const A=I.texture,J=n.get(I),dt=n.get(A);I.addEventListener("dispose",L);const xt=I.textures,pt=I.isWebGLCubeRenderTarget===!0,qt=xt.length>1;if(qt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=A.version,r.memory.textures++),pt){J.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(A.mipmaps&&A.mipmaps.length>0){J.__webglFramebuffer[Pt]=[];for(let Ot=0;Ot<A.mipmaps.length;Ot++)J.__webglFramebuffer[Pt][Ot]=i.createFramebuffer()}else J.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){J.__webglFramebuffer=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)J.__webglFramebuffer[Pt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(qt)for(let Pt=0,Ot=xt.length;Pt<Ot;Pt++){const de=n.get(xt[Pt]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&_t(I)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Pt=0;Pt<xt.length;Pt++){const Ot=xt[Pt];J.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Pt]);const de=o.convert(Ot.format,Ot.colorSpace),Lt=o.convert(Ot.type),Vt=M(Ot.internalFormat,de,Lt,Ot.colorSpace,I.isXRRenderTarget===!0),ne=j(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Vt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,J.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(J.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,A);for(let Pt=0;Pt<6;Pt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ot=0;Ot<A.mipmaps.length;Ot++)ft(J.__webglFramebuffer[Pt][Ot],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ot);else ft(J.__webglFramebuffer[Pt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);p(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(qt){for(let Pt=0,Ot=xt.length;Pt<Ot;Pt++){const de=xt[Pt],Lt=n.get(de);e.bindTexture(i.TEXTURE_2D,Lt.__webglTexture),Mt(i.TEXTURE_2D,de),ft(J.__webglFramebuffer,I,de,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,0),p(de)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,dt.__webglTexture),Mt(Pt,A),A.mipmaps&&A.mipmaps.length>0)for(let Ot=0;Ot<A.mipmaps.length;Ot++)ft(J.__webglFramebuffer[Ot],I,A,i.COLOR_ATTACHMENT0,Pt,Ot);else ft(J.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,Pt,0);p(A)&&m(Pt),e.unbindTexture()}I.depthBuffer&&Nt(I)}function et(I){const A=I.textures;for(let J=0,dt=A.length;J<dt;J++){const xt=A[J];if(p(xt)){const pt=y(I),qt=n.get(xt).__webglTexture;e.bindTexture(pt,qt),m(pt),e.unbindTexture()}}}const mt=[],T=[];function B(I){if(I.samples>0){if(_t(I)===!1){const A=I.textures,J=I.width,dt=I.height;let xt=i.COLOR_BUFFER_BIT;const pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qt=n.get(I),Pt=A.length>1;if(Pt)for(let Ot=0;Ot<A.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Ot=0;Ot<A.length;Ot++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qt.__webglColorRenderbuffer[Ot]);const de=n.get(A[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,J,dt,0,0,J,dt,xt,i.NEAREST),c===!0&&(mt.length=0,T.length=0,mt.push(i.COLOR_ATTACHMENT0+Ot),I.depthBuffer&&I.resolveDepthBuffer===!1&&(mt.push(pt),T.push(pt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let Ot=0;Ot<A.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,qt.__webglColorRenderbuffer[Ot]);const de=n.get(A[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,de,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function j(I){return Math.min(s.maxSamples,I.samples)}function _t(I){const A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function bt(I){const A=r.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function Dt(I,A){const J=I.colorSpace,dt=I.format,xt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Io&&J!==Ki&&(we.getTransfer(J)===Ce?(dt!==Pn||xt!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),A}function Ct(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=F,this.rebindTextures=Et,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=_t}function e3(i,t){function e(n,s=Ki){let o;const r=we.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===rh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ah)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.BYTE;if(n===Du)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===oh)return i.INT;if(n===Ms)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===Ar)return i.HALF_FLOAT;if(n===ku)return i.ALPHA;if(n===Nu)return i.RGB;if(n===Pn)return i.RGBA;if(n===Uu)return i.LUMINANCE;if(n===Fu)return i.LUMINANCE_ALPHA;if(n===fo)return i.DEPTH_COMPONENT;if(n===So)return i.DEPTH_STENCIL;if(n===Po)return i.RED;if(n===ch)return i.RED_INTEGER;if(n===Bu)return i.RG;if(n===lh)return i.RG_INTEGER;if(n===hh)return i.RGBA_INTEGER;if(n===wa||n===ba||n===Sa||n===La)if(r===Ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===wa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===wa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Ml||n===_l||n===wl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===yl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Sl||n===Ll)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===bl||n===Sl)return r===Ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ll)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Dl||n===zl||n===kl||n===Nl||n===Ul||n===Fl||n===Bl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Tl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ta||n===Ol||n===Gl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ta)return r===Ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ou||n===Hl||n===Vl||n===Wl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ta)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class n3 extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ht extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const i3={type:"move"};class Dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i3)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const s3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o3=`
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

}`;class r3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new rn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ni({vertexShader:s3,fragmentShader:o3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Z(new Pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a3 extends Do{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const v=new r3,p=e.getContextAttributes();let m=null,y=null;const M=[],x=[],b=new gt;let w=null;const L=new wn;L.viewport=new ye;const E=new wn;E.viewport=new ye;const _=[L,E],S=new n3;let C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let k=M[st];return k===void 0&&(k=new Dc,M[st]=k),k.getTargetRaySpace()},this.getControllerGrip=function(st){let k=M[st];return k===void 0&&(k=new Dc,M[st]=k),k.getGripSpace()},this.getHand=function(st){let k=M[st];return k===void 0&&(k=new Dc,M[st]=k),k.getHandSpace()};function z(st){const k=x.indexOf(st.inputSource);if(k===-1)return;const ft=M[k];ft!==void 0&&(ft.update(st.inputSource,st.frame,l||r),ft.dispatchEvent({type:st.type,data:st.inputSource}))}function U(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",O);for(let st=0;st<M.length;st++){const k=x[st];k!==null&&(x[st]=null,M[st].disconnect(k))}C=null,D=null,v.reset(),t.setRenderTarget(m),f=null,d=null,h=null,s=null,y=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){o=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0){const k={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,k),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new di(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let k=null,ft=null,ut=null;p.depth&&(ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=p.stencil?So:fo,ft=p.stencil?bo:Ms);const It={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:o};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(It),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new di(d.textureWidth,d.textureHeight,{format:Pn,type:Dn,depthTexture:new ed(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(st){for(let k=0;k<st.removed.length;k++){const ft=st.removed[k],ut=x.indexOf(ft);ut>=0&&(x[ut]=null,M[ut].disconnect(ft))}for(let k=0;k<st.added.length;k++){const ft=st.added[k];let ut=x.indexOf(ft);if(ut===-1){for(let Nt=0;Nt<M.length;Nt++)if(Nt>=x.length){x.push(ft),ut=Nt;break}else if(x[Nt]===null){x[Nt]=ft,ut=Nt;break}if(ut===-1)break}const It=M[ut];It&&It.connect(ft)}}const H=new R,K=new R;function F(st,k,ft){H.setFromMatrixPosition(k.matrixWorld),K.setFromMatrixPosition(ft.matrixWorld);const ut=H.distanceTo(K),It=k.projectionMatrix.elements,Nt=ft.projectionMatrix.elements,Et=It[14]/(It[10]-1),Rt=It[14]/(It[10]+1),et=(It[9]+1)/It[5],mt=(It[9]-1)/It[5],T=(It[8]-1)/It[0],B=(Nt[8]+1)/Nt[0],j=Et*T,_t=Et*B,bt=ut/(-T+B),Dt=bt*-T;if(k.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Dt),st.translateZ(bt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),It[10]===-1)st.projectionMatrix.copy(k.projectionMatrix),st.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const Ct=Et+bt,I=Rt+bt,A=j-Dt,J=_t+(ut-Dt),dt=et*Rt/I*Ct,xt=mt*Rt/I*Ct;st.projectionMatrix.makePerspective(A,J,dt,xt,Ct,I),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function rt(st,k){k===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(k.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let k=st.near,ft=st.far;v.texture!==null&&(v.depthNear>0&&(k=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),S.near=E.near=L.near=k,S.far=E.far=L.far=ft,(C!==S.near||D!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,D=S.far),L.layers.mask=st.layers.mask|2,E.layers.mask=st.layers.mask|4,S.layers.mask=L.layers.mask|E.layers.mask;const ut=st.parent,It=S.cameras;rt(S,ut);for(let Nt=0;Nt<It.length;Nt++)rt(It[Nt],ut);It.length===2?F(S,L,E):S.projectionMatrix.copy(L.projectionMatrix),Q(st,S,ut)};function Q(st,k,ft){ft===null?st.matrix.copy(k.matrixWorld):(st.matrix.copy(ft.matrixWorld),st.matrix.invert(),st.matrix.multiply(k.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(k.projectionMatrix),st.projectionMatrixInverse.copy(k.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=vr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(st){c=st,d!==null&&(d.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let ct=null;function Mt(st,k){if(u=k.getViewerPose(l||r),g=k,u!==null){const ft=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ut=!1;ft.length!==S.cameras.length&&(S.cameras.length=0,ut=!0);for(let Nt=0;Nt<ft.length;Nt++){const Et=ft[Nt];let Rt=null;if(f!==null)Rt=f.getViewport(Et);else{const mt=h.getViewSubImage(d,Et);Rt=mt.viewport,Nt===0&&(t.setRenderTargetTextures(y,mt.colorTexture,d.ignoreDepthValues?void 0:mt.depthStencilTexture),t.setRenderTarget(y))}let et=_[Nt];et===void 0&&(et=new wn,et.layers.enable(Nt),et.viewport=new ye,_[Nt]=et),et.matrix.fromArray(Et.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Et.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Nt===0&&(S.matrix.copy(et.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ut===!0&&S.cameras.push(et)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){const Nt=h.getDepthInformation(ft[0]);Nt&&Nt.isValid&&Nt.texture&&v.init(t,Nt,s.renderState)}}for(let ft=0;ft<M.length;ft++){const ut=x[ft],It=M[ft];ut!==null&&It!==void 0&&It.update(ut,k,l||r)}ct&&ct(st,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}const Bt=new td;Bt.setAnimationLoop(Mt),this.setAnimationLoop=function(st){ct=st},this.dispose=function(){}}}const hs=new zn,c3=new oe;function l3(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ju(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,M,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),u(p,m)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===on&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===on&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),M=y.envMap,x=y.envMapRotation;M&&(p.envMap.value=M,hs.copy(x),hs.x*=-1,hs.y*=-1,hs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),p.envMapRotation.value.setFromMatrix4(c3.makeRotationFromEuler(hs)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h3(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const x=M.program;n.uniformBlockBinding(y,x)}function l(y,M){let x=s[y.id];x===void 0&&(g(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",p));const b=M.program;n.updateUBOMapping(y,b);const w=t.render.frame;o[y.id]!==w&&(d(y),o[y.id]=w)}function u(y){const M=h();y.__bindingPointIndex=M;const x=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=s[y.id],x=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,L=x.length;w<L;w++){const E=Array.isArray(x[w])?x[w]:[x[w]];for(let _=0,S=E.length;_<S;_++){const C=E[_];if(f(C,w,_,b)===!0){const D=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let U=0;for(let O=0;O<z.length;O++){const H=z[O],K=v(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+U,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,x,b){const w=y.value,L=M+"_"+x;if(b[L]===void 0)return typeof w=="number"||typeof w=="boolean"?b[L]=w:b[L]=w.clone(),!0;{const E=b[L];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return b[L]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(y){const M=y.uniforms;let x=0;const b=16;for(let L=0,E=M.length;L<E;L++){const _=Array.isArray(M[L])?M[L]:[M[L]];for(let S=0,C=_.length;S<C;S++){const D=_[S],z=Array.isArray(D.value)?D.value:[D.value];for(let U=0,O=z.length;U<O;U++){const H=z[U],K=v(H),F=x%b,rt=F%K.boundary,Q=F+rt;x+=rt,Q!==0&&b-Q<K.storage&&(x+=b-Q),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=K.storage}}}const w=x%b;return w>0&&(x+=b-w),y.__size=x,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){const M=y.target;M.removeEventListener("dispose",p);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class u3{constructor(t={}){const{canvas:e=Qf(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=Ii,this.toneMappingExposure=1;const x=this;let b=!1,w=0,L=0,E=null,_=-1,S=null;const C=new ye,D=new ye;let z=null;const U=new yt(0);let O=0,H=e.width,K=e.height,F=1,rt=null,Q=null;const ct=new ye(0,0,H,K),Mt=new ye(0,0,H,K);let Bt=!1;const st=new Ga;let k=!1,ft=!1;const ut=new oe,It=new oe,Nt=new R,Et=new ye,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function mt(){return E===null?F:1}let T=n;function B(P,Y){return e.getContext(P,Y)}try{const P={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sh}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),T===null){const Y="webgl2";if(T=B(Y,P),T===null)throw B(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let j,_t,bt,Dt,Ct,I,A,J,dt,xt,pt,qt,Pt,Ot,de,Lt,Vt,ne,se,Wt,ve,re,Te,X;function zt(){j=new g2(T),j.init(),re=new e3(T,j),_t=new h2(T,j,t,re),bt=new Jg(T,j),_t.reverseDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),Dt=new y2(T),Ct=new Ug,I=new t3(T,j,bt,Ct,_t,re,Dt),A=new d2(x),J=new m2(x),dt=new Tp(T),Te=new c2(T,dt),xt=new v2(T,dt,Dt,Te),pt=new _2(T,xt,dt,Dt),se=new M2(T,_t,I),Lt=new u2(Ct),qt=new Ng(x,A,J,j,_t,Te,Lt),Pt=new l3(x,Ct),Ot=new Bg,de=new Xg(j),ne=new a2(x,A,J,bt,pt,f,c),Vt=new Zg(x,pt,_t),X=new h3(T,Dt,_t,bt),Wt=new l2(T,j,Dt),ve=new x2(T,j,Dt),Dt.programs=qt.programs,x.capabilities=_t,x.extensions=j,x.properties=Ct,x.renderLists=Ot,x.shadowMap=Vt,x.state=bt,x.info=Dt}zt();const ht=new a3(x,T);this.xr=ht,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const P=j.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=j.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(H,K,!1))},this.getSize=function(P){return P.set(H,K)},this.setSize=function(P,Y,nt=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=P,K=Y,e.width=Math.floor(P*F),e.height=Math.floor(Y*F),nt===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(H*F,K*F).floor()},this.setDrawingBufferSize=function(P,Y,nt){H=P,K=Y,F=nt,e.width=Math.floor(P*nt),e.height=Math.floor(Y*nt),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(ct)},this.setViewport=function(P,Y,nt,it){P.isVector4?ct.set(P.x,P.y,P.z,P.w):ct.set(P,Y,nt,it),bt.viewport(C.copy(ct).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(Mt)},this.setScissor=function(P,Y,nt,it){P.isVector4?Mt.set(P.x,P.y,P.z,P.w):Mt.set(P,Y,nt,it),bt.scissor(D.copy(Mt).multiplyScalar(F).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(P){bt.setScissorTest(Bt=P)},this.setOpaqueSort=function(P){rt=P},this.setTransparentSort=function(P){Q=P},this.getClearColor=function(P){return P.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor.apply(ne,arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha.apply(ne,arguments)},this.clear=function(P=!0,Y=!0,nt=!0){let it=0;if(P){let $=!1;if(E!==null){const At=E.texture.format;$=At===hh||At===lh||At===ch}if($){const At=E.texture.type,Ft=At===Dn||At===Ms||At===gr||At===bo||At===rh||At===ah,Yt=ne.getClearColor(),$t=ne.getClearAlpha(),ie=Yt.r,ce=Yt.g,Kt=Yt.b;Ft?(g[0]=ie,g[1]=ce,g[2]=Kt,g[3]=$t,T.clearBufferuiv(T.COLOR,0,g)):(v[0]=ie,v[1]=ce,v[2]=Kt,v[3]=$t,T.clearBufferiv(T.COLOR,0,v))}else it|=T.COLOR_BUFFER_BIT}Y&&(it|=T.DEPTH_BUFFER_BIT),nt&&(it|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),Ot.dispose(),de.dispose(),Ct.dispose(),A.dispose(),J.dispose(),pt.dispose(),Te.dispose(),X.dispose(),qt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Fo),ht.removeEventListener("sessionend",Bo),Gn.stop()};function vt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const P=Dt.autoReset,Y=Vt.enabled,nt=Vt.autoUpdate,it=Vt.needsUpdate,$=Vt.type;zt(),Dt.autoReset=P,Vt.enabled=Y,Vt.autoUpdate=nt,Vt.needsUpdate=it,Vt.type=$}function Ut(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ue(P){const Y=P.target;Y.removeEventListener("dispose",ue),Ue(Y)}function Ue(P){sn(P),Ct.remove(P)}function sn(P){const Y=Ct.get(P).programs;Y!==void 0&&(Y.forEach(function(nt){qt.releaseProgram(nt)}),P.isShaderMaterial&&qt.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,nt,it,$,At){Y===null&&(Y=Rt);const Ft=$.isMesh&&$.matrixWorld.determinant()<0,Yt=Dr(P,Y,nt,it,$);bt.setMaterial(it,Ft);let $t=nt.index,ie=1;if(it.wireframe===!0){if($t=xt.getWireframeAttribute(nt),$t===void 0)return;ie=2}const ce=nt.drawRange,Kt=nt.attributes.position;let N=ce.start*ie,W=(ce.start+ce.count)*ie;At!==null&&(N=Math.max(N,At.start*ie),W=Math.min(W,(At.start+At.count)*ie)),$t!==null?(N=Math.max(N,0),W=Math.min(W,$t.count)):Kt!=null&&(N=Math.max(N,0),W=Math.min(W,Kt.count));const V=W-N;if(V<0||V===1/0)return;Te.setup($,it,Yt,nt,$t);let tt,q=Wt;if($t!==null&&(tt=dt.get($t),q=ve,q.setIndex(tt)),$.isMesh)it.wireframe===!0?(bt.setLineWidth(it.wireframeLinewidth*mt()),q.setMode(T.LINES)):q.setMode(T.TRIANGLES);else if($.isLine){let G=it.linewidth;G===void 0&&(G=1),bt.setLineWidth(G*mt()),$.isLineSegments?q.setMode(T.LINES):$.isLineLoop?q.setMode(T.LINE_LOOP):q.setMode(T.LINE_STRIP)}else $.isPoints?q.setMode(T.POINTS):$.isSprite&&q.setMode(T.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)q.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))q.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const G=$._multiDrawStarts,lt=$._multiDrawCounts,at=$._multiDrawCount,wt=$t?dt.get($t).bytesPerElement:1,Xt=Ct.get(it).currentProgram.getUniforms();for(let Zt=0;Zt<at;Zt++)Xt.setValue(T,"_gl_DrawID",Zt),q.render(G[Zt]/wt,lt[Zt])}else if($.isInstancedMesh)q.renderInstances(N,V,$.count);else if(nt.isInstancedBufferGeometry){const G=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,lt=Math.min(nt.instanceCount,G);q.renderInstances(N,V,lt)}else q.render(N,V)};function be(P,Y,nt){P.transparent===!0&&P.side===Ke&&P.forceSinglePass===!1?(P.side=on,P.needsUpdate=!0,Is(P,Y,nt),P.side=ts,P.needsUpdate=!0,Is(P,Y,nt),P.side=Ke):Is(P,Y,nt)}this.compile=function(P,Y,nt=null){nt===null&&(nt=P),m=de.get(nt),m.init(Y),M.push(m),nt.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),P!==nt&&P.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();const it=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const At=$.material;if(At)if(Array.isArray(At))for(let Ft=0;Ft<At.length;Ft++){const Yt=At[Ft];be(Yt,nt,$),it.add(Yt)}else be(At,nt,$),it.add(At)}),M.pop(),m=null,it},this.compileAsync=function(P,Y,nt=null){const it=this.compile(P,Y,nt);return new Promise($=>{function At(){if(it.forEach(function(Ft){Ct.get(Ft).currentProgram.isReady()&&it.delete(Ft)}),it.size===0){$(P);return}setTimeout(At,10)}j.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Mn=null;function Sn(P){Mn&&Mn(P)}function Fo(){Gn.stop()}function Bo(){Gn.start()}const Gn=new td;Gn.setAnimationLoop(Sn),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(P){Mn=P,ht.setAnimationLoop(P),P===null?Gn.stop():Gn.start()},ht.addEventListener("sessionstart",Fo),ht.addEventListener("sessionend",Bo),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(Y),Y=ht.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,Y,E),m=de.get(P,M.length),m.init(Y),M.push(m),It.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),st.setFromProjectionMatrix(It),ft=this.localClippingEnabled,k=Lt.init(this.clippingPlanes,ft),p=Ot.get(P,y.length),p.init(),y.push(p),ht.enabled===!0&&ht.isPresenting===!0){const At=x.xr.getDepthSensingMesh();At!==null&&Rs(At,Y,-1/0,x.sortObjects)}Rs(P,Y,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(rt,Q),et=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,et&&ne.addToRenderList(p,P),this.info.render.frame++,k===!0&&Lt.beginShadows();const nt=m.state.shadowsArray;Vt.render(nt,P,Y),k===!0&&Lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=p.opaque,$=p.transmissive;if(m.setupLights(),Y.isArrayCamera){const At=Y.cameras;if($.length>0)for(let Ft=0,Yt=At.length;Ft<Yt;Ft++){const $t=At[Ft];Cs(it,$,P,$t)}et&&ne.render(P);for(let Ft=0,Yt=At.length;Ft<Yt;Ft++){const $t=At[Ft];Oo(p,P,$t,$t.viewport)}}else $.length>0&&Cs(it,$,P,Y),et&&ne.render(P),Oo(p,P,Y);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(x,P,Y),Te.resetDefaultState(),_=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],k===!0&&Lt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Rs(P,Y,nt,it){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)nt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||st.intersectsSprite(P)){it&&Et.setFromMatrixPosition(P.matrixWorld).applyMatrix4(It);const Ft=pt.update(P),Yt=P.material;Yt.visible&&p.push(P,Ft,Yt,nt,Et.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||st.intersectsObject(P))){const Ft=pt.update(P),Yt=P.material;if(it&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Et.copy(P.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Et.copy(Ft.boundingSphere.center)),Et.applyMatrix4(P.matrixWorld).applyMatrix4(It)),Array.isArray(Yt)){const $t=Ft.groups;for(let ie=0,ce=$t.length;ie<ce;ie++){const Kt=$t[ie],N=Yt[Kt.materialIndex];N&&N.visible&&p.push(P,Ft,N,nt,Et.z,Kt)}}else Yt.visible&&p.push(P,Ft,Yt,nt,Et.z,null)}}const At=P.children;for(let Ft=0,Yt=At.length;Ft<Yt;Ft++)Rs(At[Ft],Y,nt,it)}function Oo(P,Y,nt,it){const $=P.opaque,At=P.transmissive,Ft=P.transparent;m.setupLightsView(nt),k===!0&&Lt.setGlobalState(x.clippingPlanes,nt),it&&bt.viewport(C.copy(it)),$.length>0&&Fi($,Y,nt),At.length>0&&Fi(At,Y,nt),Ft.length>0&&Fi(Ft,Y,nt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Cs(P,Y,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[it.id]===void 0&&(m.state.transmissionRenderTarget[it.id]=new di(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Ar:Dn,minFilter:Cn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const At=m.state.transmissionRenderTarget[it.id],Ft=it.viewport||C;At.setSize(Ft.z,Ft.w);const Yt=x.getRenderTarget();x.setRenderTarget(At),x.getClearColor(U),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),et&&ne.render(nt);const $t=x.toneMapping;x.toneMapping=Ii;const ie=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),m.setupLightsView(it),k===!0&&Lt.setGlobalState(x.clippingPlanes,it),Fi(P,nt,it),I.updateMultisampleRenderTarget(At),I.updateRenderTargetMipmap(At),j.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Kt=0,N=Y.length;Kt<N;Kt++){const W=Y[Kt],V=W.object,tt=W.geometry,q=W.material,G=W.group;if(q.side===Ke&&V.layers.test(it.layers)){const lt=q.side;q.side=on,q.needsUpdate=!0,Ps(V,nt,it,tt,q,G),q.side=lt,q.needsUpdate=!0,ce=!0}}ce===!0&&(I.updateMultisampleRenderTarget(At),I.updateRenderTargetMipmap(At))}x.setRenderTarget(Yt),x.setClearColor(U,O),ie!==void 0&&(it.viewport=ie),x.toneMapping=$t}function Fi(P,Y,nt){const it=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,At=P.length;$<At;$++){const Ft=P[$],Yt=Ft.object,$t=Ft.geometry,ie=it===null?Ft.material:it,ce=Ft.group;Yt.layers.test(nt.layers)&&Ps(Yt,Y,nt,$t,ie,ce)}}function Ps(P,Y,nt,it,$,At){P.onBeforeRender(x,Y,nt,it,$,At),P.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(x,Y,nt,it,P,At),$.transparent===!0&&$.side===Ke&&$.forceSinglePass===!1?($.side=on,$.needsUpdate=!0,x.renderBufferDirect(nt,Y,it,$,P,At),$.side=ts,$.needsUpdate=!0,x.renderBufferDirect(nt,Y,it,$,P,At),$.side=Ke):x.renderBufferDirect(nt,Y,it,$,P,At),P.onAfterRender(x,Y,nt,it,$,At)}function Is(P,Y,nt){Y.isScene!==!0&&(Y=Rt);const it=Ct.get(P),$=m.state.lights,At=m.state.shadowsArray,Ft=$.state.version,Yt=qt.getParameters(P,$.state,At,Y,nt),$t=qt.getProgramCacheKey(Yt);let ie=it.programs;it.environment=P.isMeshStandardMaterial?Y.environment:null,it.fog=Y.fog,it.envMap=(P.isMeshStandardMaterial?J:A).get(P.envMap||it.environment),it.envMapRotation=it.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,ie===void 0&&(P.addEventListener("dispose",ue),ie=new Map,it.programs=ie);let ce=ie.get($t);if(ce!==void 0){if(it.currentProgram===ce&&it.lightsStateVersion===Ft)return Go(P,Yt),ce}else Yt.uniforms=qt.getUniforms(P),P.onBeforeCompile(Yt,x),ce=qt.acquireProgram(Yt,$t),ie.set($t,ce),it.uniforms=Yt.uniforms;const Kt=it.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Kt.clippingPlanes=Lt.uniform),Go(P,Yt),it.needsLights=oc(P),it.lightsStateVersion=Ft,it.needsLights&&(Kt.ambientLightColor.value=$.state.ambient,Kt.lightProbe.value=$.state.probe,Kt.directionalLights.value=$.state.directional,Kt.directionalLightShadows.value=$.state.directionalShadow,Kt.spotLights.value=$.state.spot,Kt.spotLightShadows.value=$.state.spotShadow,Kt.rectAreaLights.value=$.state.rectArea,Kt.ltc_1.value=$.state.rectAreaLTC1,Kt.ltc_2.value=$.state.rectAreaLTC2,Kt.pointLights.value=$.state.point,Kt.pointLightShadows.value=$.state.pointShadow,Kt.hemisphereLights.value=$.state.hemi,Kt.directionalShadowMap.value=$.state.directionalShadowMap,Kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Kt.spotShadowMap.value=$.state.spotShadowMap,Kt.spotLightMatrix.value=$.state.spotLightMatrix,Kt.spotLightMap.value=$.state.spotLightMap,Kt.pointShadowMap.value=$.state.pointShadowMap,Kt.pointShadowMatrix.value=$.state.pointShadowMatrix),it.currentProgram=ce,it.uniformsList=null,ce}function ss(P){if(P.uniformsList===null){const Y=P.currentProgram.getUniforms();P.uniformsList=Ea.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Go(P,Y){const nt=Ct.get(P);nt.outputColorSpace=Y.outputColorSpace,nt.batching=Y.batching,nt.batchingColor=Y.batchingColor,nt.instancing=Y.instancing,nt.instancingColor=Y.instancingColor,nt.instancingMorph=Y.instancingMorph,nt.skinning=Y.skinning,nt.morphTargets=Y.morphTargets,nt.morphNormals=Y.morphNormals,nt.morphColors=Y.morphColors,nt.morphTargetsCount=Y.morphTargetsCount,nt.numClippingPlanes=Y.numClippingPlanes,nt.numIntersection=Y.numClipIntersection,nt.vertexAlphas=Y.vertexAlphas,nt.vertexTangents=Y.vertexTangents,nt.toneMapping=Y.toneMapping}function Dr(P,Y,nt,it,$){Y.isScene!==!0&&(Y=Rt),I.resetTextureUnits();const At=Y.fog,Ft=it.isMeshStandardMaterial?Y.environment:null,Yt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Io,$t=(it.isMeshStandardMaterial?J:A).get(it.envMap||Ft),ie=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ce=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Kt=!!nt.morphAttributes.position,N=!!nt.morphAttributes.normal,W=!!nt.morphAttributes.color;let V=Ii;it.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(V=x.toneMapping);const tt=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,q=tt!==void 0?tt.length:0,G=Ct.get(it),lt=m.state.lights;if(k===!0&&(ft===!0||P!==S)){const Se=P===S&&it.id===_;Lt.setState(it,P,Se)}let at=!1;it.version===G.__version?(G.needsLights&&G.lightsStateVersion!==lt.state.version||G.outputColorSpace!==Yt||$.isBatchedMesh&&G.batching===!1||!$.isBatchedMesh&&G.batching===!0||$.isBatchedMesh&&G.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&G.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&G.instancing===!1||!$.isInstancedMesh&&G.instancing===!0||$.isSkinnedMesh&&G.skinning===!1||!$.isSkinnedMesh&&G.skinning===!0||$.isInstancedMesh&&G.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&G.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&G.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&G.instancingMorph===!1&&$.morphTexture!==null||G.envMap!==$t||it.fog===!0&&G.fog!==At||G.numClippingPlanes!==void 0&&(G.numClippingPlanes!==Lt.numPlanes||G.numIntersection!==Lt.numIntersection)||G.vertexAlphas!==ie||G.vertexTangents!==ce||G.morphTargets!==Kt||G.morphNormals!==N||G.morphColors!==W||G.toneMapping!==V||G.morphTargetsCount!==q)&&(at=!0):(at=!0,G.__version=it.version);let wt=G.currentProgram;at===!0&&(wt=Is(it,Y,$));let Xt=!1,Zt=!1,le=!1;const ae=wt.getUniforms(),ee=G.uniforms;if(bt.useProgram(wt.program)&&(Xt=!0,Zt=!0,le=!0),it.id!==_&&(_=it.id,Zt=!0),Xt||S!==P){bt.buffers.depth.getReversed()?(ut.copy(P.projectionMatrix),ep(ut),np(ut),ae.setValue(T,"projectionMatrix",ut)):ae.setValue(T,"projectionMatrix",P.projectionMatrix),ae.setValue(T,"viewMatrix",P.matrixWorldInverse);const ke=ae.map.cameraPosition;ke!==void 0&&ke.setValue(T,Nt.setFromMatrixPosition(P.matrixWorld)),_t.logarithmicDepthBuffer&&ae.setValue(T,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&ae.setValue(T,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Zt=!0,le=!0)}if($.isSkinnedMesh){ae.setOptional(T,$,"bindMatrix"),ae.setOptional(T,$,"bindMatrixInverse");const Se=$.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),ae.setValue(T,"boneTexture",Se.boneTexture,I))}$.isBatchedMesh&&(ae.setOptional(T,$,"batchingTexture"),ae.setValue(T,"batchingTexture",$._matricesTexture,I),ae.setOptional(T,$,"batchingIdTexture"),ae.setValue(T,"batchingIdTexture",$._indirectTexture,I),ae.setOptional(T,$,"batchingColorTexture"),$._colorsTexture!==null&&ae.setValue(T,"batchingColorTexture",$._colorsTexture,I));const xe=nt.morphAttributes;if((xe.position!==void 0||xe.normal!==void 0||xe.color!==void 0)&&se.update($,nt,wt),(Zt||G.receiveShadow!==$.receiveShadow)&&(G.receiveShadow=$.receiveShadow,ae.setValue(T,"receiveShadow",$.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(ee.envMap.value=$t,ee.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&Y.environment!==null&&(ee.envMapIntensity.value=Y.environmentIntensity),Zt&&(ae.setValue(T,"toneMappingExposure",x.toneMappingExposure),G.needsLights&&zr(ee,le),At&&it.fog===!0&&Pt.refreshFogUniforms(ee,At),Pt.refreshMaterialUniforms(ee,it,F,K,m.state.transmissionRenderTarget[P.id]),Ea.upload(T,ss(G),ee,I)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Ea.upload(T,ss(G),ee,I),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&ae.setValue(T,"center",$.center),ae.setValue(T,"modelViewMatrix",$.modelViewMatrix),ae.setValue(T,"normalMatrix",$.normalMatrix),ae.setValue(T,"modelMatrix",$.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const Se=it.uniformsGroups;for(let ke=0,Ee=Se.length;ke<Ee;ke++){const ti=Se[ke];X.update(ti,wt),X.bind(ti,wt)}}return wt}function zr(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function oc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,Y,nt){Ct.get(P.texture).__webglTexture=Y,Ct.get(P.depthTexture).__webglTexture=nt;const it=Ct.get(P);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,Y){const nt=Ct.get(P);nt.__webglFramebuffer=Y,nt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,nt=0){E=P,w=Y,L=nt;let it=!0,$=null,At=!1,Ft=!1;if(P){const $t=Ct.get(P);if($t.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(T.FRAMEBUFFER,null),it=!1;else if($t.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if($t.__hasExternalTextures)I.rebindTextures(P,Ct.get(P.texture).__webglTexture,Ct.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Kt=P.depthTexture;if($t.__boundDepthTexture!==Kt){if(Kt!==null&&Ct.has(Kt)&&(P.width!==Kt.image.width||P.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}const ie=P.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Ft=!0);const ce=Ct.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ce[Y])?$=ce[Y][nt]:$=ce[Y],At=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?$=Ct.get(P).__webglMultisampledFramebuffer:Array.isArray(ce)?$=ce[nt]:$=ce,C.copy(P.viewport),D.copy(P.scissor),z=P.scissorTest}else C.copy(ct).multiplyScalar(F).floor(),D.copy(Mt).multiplyScalar(F).floor(),z=Bt;if(bt.bindFramebuffer(T.FRAMEBUFFER,$)&&it&&bt.drawBuffers(P,$),bt.viewport(C),bt.scissor(D),bt.setScissorTest(z),At){const $t=Ct.get(P.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$t.__webglTexture,nt)}else if(Ft){const $t=Ct.get(P.texture),ie=Y||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,$t.__webglTexture,nt||0,ie)}_=-1},this.readRenderTargetPixels=function(P,Y,nt,it,$,At,Ft){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(Yt=Yt[Ft]),Yt){bt.bindFramebuffer(T.FRAMEBUFFER,Yt);try{const $t=P.texture,ie=$t.format,ce=$t.type;if(!_t.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-it&&nt>=0&&nt<=P.height-$&&T.readPixels(Y,nt,it,$,re.convert(ie),re.convert(ce),At)}finally{const $t=E!==null?Ct.get(E).__webglFramebuffer:null;bt.bindFramebuffer(T.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(P,Y,nt,it,$,At,Ft){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=Ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(Yt=Yt[Ft]),Yt){const $t=P.texture,ie=$t.format,ce=$t.type;if(!_t.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=P.width-it&&nt>=0&&nt<=P.height-$){bt.bindFramebuffer(T.FRAMEBUFFER,Yt);const Kt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Kt),T.bufferData(T.PIXEL_PACK_BUFFER,At.byteLength,T.STREAM_READ),T.readPixels(Y,nt,it,$,re.convert(ie),re.convert(ce),0);const N=E!==null?Ct.get(E).__webglFramebuffer:null;bt.bindFramebuffer(T.FRAMEBUFFER,N);const W=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await tp(T,W,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Kt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,At),T.deleteBuffer(Kt),T.deleteSync(W),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Y=null,nt=0){P.isTexture!==!0&&(rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1]);const it=Math.pow(2,-nt),$=Math.floor(P.image.width*it),At=Math.floor(P.image.height*it),Ft=Y!==null?Y.x:0,Yt=Y!==null?Y.y:0;I.setTexture2D(P,0),T.copyTexSubImage2D(T.TEXTURE_2D,nt,0,0,Ft,Yt,$,At),bt.unbindTexture()},this.copyTextureToTexture=function(P,Y,nt=null,it=null,$=0){P.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,P=arguments[1],Y=arguments[2],$=arguments[3]||0,nt=null);let At,Ft,Yt,$t,ie,ce,Kt,N,W;const V=P.isCompressedTexture?P.mipmaps[$]:P.image;nt!==null?(At=nt.max.x-nt.min.x,Ft=nt.max.y-nt.min.y,Yt=nt.isBox3?nt.max.z-nt.min.z:1,$t=nt.min.x,ie=nt.min.y,ce=nt.isBox3?nt.min.z:0):(At=V.width,Ft=V.height,Yt=V.depth||1,$t=0,ie=0,ce=0),it!==null?(Kt=it.x,N=it.y,W=it.z):(Kt=0,N=0,W=0);const tt=re.convert(Y.format),q=re.convert(Y.type);let G;Y.isData3DTexture?(I.setTexture3D(Y,0),G=T.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(I.setTexture2DArray(Y,0),G=T.TEXTURE_2D_ARRAY):(I.setTexture2D(Y,0),G=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,Y.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,Y.unpackAlignment);const lt=T.getParameter(T.UNPACK_ROW_LENGTH),at=T.getParameter(T.UNPACK_IMAGE_HEIGHT),wt=T.getParameter(T.UNPACK_SKIP_PIXELS),Xt=T.getParameter(T.UNPACK_SKIP_ROWS),Zt=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,V.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,V.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,$t),T.pixelStorei(T.UNPACK_SKIP_ROWS,ie),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ce);const le=P.isDataArrayTexture||P.isData3DTexture,ae=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const ee=Ct.get(P),xe=Ct.get(Y),Se=Ct.get(ee.__renderTarget),ke=Ct.get(xe.__renderTarget);bt.bindFramebuffer(T.READ_FRAMEBUFFER,Se.__webglFramebuffer),bt.bindFramebuffer(T.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ee=0;Ee<Yt;Ee++)le&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ct.get(P).__webglTexture,$,ce+Ee),P.isDepthTexture?(ae&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ct.get(Y).__webglTexture,$,W+Ee),T.blitFramebuffer($t,ie,At,Ft,Kt,N,At,Ft,T.DEPTH_BUFFER_BIT,T.NEAREST)):ae?T.copyTexSubImage3D(G,$,Kt,N,W+Ee,$t,ie,At,Ft):T.copyTexSubImage2D(G,$,Kt,N,W+Ee,$t,ie,At,Ft);bt.bindFramebuffer(T.READ_FRAMEBUFFER,null),bt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else ae?P.isDataTexture||P.isData3DTexture?T.texSubImage3D(G,$,Kt,N,W,At,Ft,Yt,tt,q,V.data):Y.isCompressedArrayTexture?T.compressedTexSubImage3D(G,$,Kt,N,W,At,Ft,Yt,tt,V.data):T.texSubImage3D(G,$,Kt,N,W,At,Ft,Yt,tt,q,V):P.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,$,Kt,N,At,Ft,tt,q,V.data):P.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,$,Kt,N,V.width,V.height,tt,V.data):T.texSubImage2D(T.TEXTURE_2D,$,Kt,N,At,Ft,tt,q,V);T.pixelStorei(T.UNPACK_ROW_LENGTH,lt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,at),T.pixelStorei(T.UNPACK_SKIP_PIXELS,wt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Xt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Zt),$===0&&Y.generateMipmaps&&T.generateMipmap(G),bt.unbindTexture()},this.copyTextureToTexture3D=function(P,Y,nt=null,it=null,$=0){return P.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,P=arguments[2],Y=arguments[3],$=arguments[4]||0),rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Y,nt,it,$)},this.initRenderTarget=function(P){Ct.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),bt.unbindTexture()},this.resetState=function(){w=0,L=0,E=null,bt.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}class ur{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(t),this.density=e}clone(){return new ur(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rr extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const pn=new R;class xr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array),o=Re(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ad extends ns{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let $s;const qo=new R,Ks=new R,Zs=new R,js=new gt,Yo=new gt,cd=new oe,na=new R,$o=new R,ia=new R,R0=new gt,zc=new gt,C0=new gt;class d3 extends je{constructor(t=new ad){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new Me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rd(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new xr(n,3,0,!1)),$s.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=$s,this.material=t,this.center=new gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),cd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Zs.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;sa(na.set(-.5,-.5,0),Zs,r,Ks,s,o),sa($o.set(.5,-.5,0),Zs,r,Ks,s,o),sa(ia.set(.5,.5,0),Zs,r,Ks,s,o),R0.set(0,0),zc.set(1,0),C0.set(1,1);let a=t.ray.intersectTriangle(na,$o,ia,!1,qo);if(a===null&&(sa($o.set(-.5,.5,0),Zs,r,Ks,s,o),zc.set(0,1),a=t.ray.intersectTriangle(na,ia,$o,!1,qo),a===null))return;const c=t.ray.origin.distanceTo(qo);c<t.near||c>t.far||e.push({distance:c,point:qo.clone(),uv:Fn.getInterpolation(qo,na,$o,ia,R0,zc,C0,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function sa(i,t,e,n,s,o){js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Yo.x=o*js.x-s*js.y,Yo.y=s*js.x+o*js.y):Yo.copy(js),i.copy(t),i.x+=Yo.x,i.y+=Yo.y,i.applyMatrix4(cd)}class ko extends rn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=In,u=In,h,d){super(null,r,a,c,l,u,s,o,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yr extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Js=new oe,P0=new oe,oa=[],I0=new Ss,f3=new oe,Ko=new Z,Zo=new Ls;class ld extends Z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,f3)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),I0.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(I0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Zo.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(n),t.ray.intersectsSphere(Zo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Js),P0.multiplyMatrices(n,Js),Ko.matrixWorld=P0,Ko.raycast(t,oa);for(let r=0,a=oa.length;r<a;r++){const c=oa[r];c.instanceId=o,c.object=this,e.push(c)}oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ko(new Float32Array(s*this.count),s,this.count,Po,jn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class hd extends ns{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const D0=new oe,Yl=new qu,ra=new Ls,aa=new R;class p3 extends je{constructor(t=new Me,e=new hd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=o,t.ray.intersectsSphere(ra)===!1)return;D0.copy(s).invert(),Yl.copy(t.ray).applyMatrix4(D0);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let g=d,v=f;g<v;g++){const p=l.getX(g);aa.fromBufferAttribute(h,p),z0(aa,p,c,s,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=d,v=f;g<v;g++)aa.fromBufferAttribute(h,g),z0(aa,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function z0(i,t,e,n,s,o,r){const a=Yl.distanceSqToPoint(i);if(a<e){const c=new R;Yl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class an extends rn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const u=n[s],d=n[s+1]-u,f=(r-u)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new gt:new R);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,s=[],o=[],r=[],a=new R,c=new oe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new R)}o[0]=new R,r[0]=new R;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos($e(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos($e(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class fh extends mi{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new gt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class m3 extends fh{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ph(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,h){let d=(r-o)/l-(a-o)/(l+u)+(a-r)/u,f=(a-r)/u-(c-r)/(u+h)+(c-a)/h;d*=u,f*=u,s(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const ca=new R,kc=new ph,Nc=new ph,Uc=new ph;class _s extends mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%o]:(ca.subVectors(s[0],s[1]).add(s[0]),l=ca);const h=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(ca.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),kc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,v,p),Nc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,v,p),Uc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(kc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Nc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Uc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(kc.calc(c),Nc.calc(c),Uc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function k0(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function g3(i,t){const e=1-i;return e*e*t}function v3(i,t){return 2*(1-i)*i*t}function x3(i,t){return i*i*t}function dr(i,t,e,n){return g3(i,t)+v3(i,e)+x3(i,n)}function y3(i,t){const e=1-i;return e*e*e*t}function M3(i,t){const e=1-i;return 3*e*e*i*t}function _3(i,t){return 3*(1-i)*i*i*t}function w3(i,t){return i*i*i*t}function fr(i,t,e,n,s){return y3(i,t)+M3(i,e)+_3(i,n)+w3(i,s)}class ud extends mi{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(fr(t,s.x,o.x,r.x,a.x),fr(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class b3 extends mi{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(fr(t,s.x,o.x,r.x,a.x),fr(t,s.y,o.y,r.y,a.y),fr(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dd extends mi{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fd extends mi{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pd extends mi{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(dr(t,s.x,o.x,r.x),dr(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class md extends mi{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(dr(t,s.x,o.x,r.x),dr(t,s.y,o.y,r.y),dr(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gd extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(k0(a,c.x,l.x,u.x,h.x),k0(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var Da=Object.freeze({__proto__:null,ArcCurve:m3,CatmullRomCurve3:_s,CubicBezierCurve:ud,CubicBezierCurve3:b3,EllipseCurve:fh,LineCurve:dd,LineCurve3:fd,QuadraticBezierCurve:pd,QuadraticBezierCurve3:md,SplineCurve:gd});class vd extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Da[s.type]().fromJSON(s))}return this}}class $l extends vd{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new dd(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new pd(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new ud(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new fh(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Cr extends Me{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=$e(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],u=1/e,h=new R,d=new gt,f=new R,g=new R,v=new R;let p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){const M=n+y*u*s,x=Math.sin(M),b=Math.cos(M);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*x,h.y=t[w].y,h.z=t[w].x*b,r.push(h.x,h.y,h.z),d.x=y/e,d.y=w/(t.length-1),a.push(d.x,d.y);const L=c[3*w+0]*x,E=c[3*w+1],_=c[3*w+0]*b;l.push(L,E,_)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const x=M+y*t.length,b=x,w=x+t.length,L=x+t.length+1,E=x+1;o.push(b,w,E),o.push(L,E,w)}this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.points,t.segments,t.phiStart,t.phiLength)}}class Qn extends Cr{constructor(t=1,e=1,n=4,s=8){const o=new $l;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Qn(t.radius,t.length,t.capSegments,t.radialSegments)}}class is extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new R,u=new gt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[d]/t+1)/2,u.y=(r[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class jt extends Me{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],h=[],d=[],f=[];let g=0;const v=[],p=n/2;let m=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function y(){const x=new R,b=new R;let w=0;const L=(e-t)/n;for(let E=0;E<=o;E++){const _=[],S=E/o,C=S*(e-t)+t;for(let D=0;D<=s;D++){const z=D/s,U=z*c+a,O=Math.sin(U),H=Math.cos(U);b.x=C*O,b.y=-S*n+p,b.z=C*H,h.push(b.x,b.y,b.z),x.set(O,L,H).normalize(),d.push(x.x,x.y,x.z),f.push(z,1-S),_.push(g++)}v.push(_)}for(let E=0;E<s;E++)for(let _=0;_<o;_++){const S=v[_][E],C=v[_+1][E],D=v[_+1][E+1],z=v[_][E+1];(t>0||_!==0)&&(u.push(S,C,z),w+=3),(e>0||_!==o-1)&&(u.push(C,D,z),w+=3)}l.addGroup(m,w,0),m+=w}function M(x){const b=g,w=new gt,L=new R;let E=0;const _=x===!0?t:e,S=x===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,p*S,0),d.push(0,S,0),f.push(.5,.5),g++;const C=g;for(let D=0;D<=s;D++){const U=D/s*c+a,O=Math.cos(U),H=Math.sin(U);L.x=_*H,L.y=p*S,L.z=_*O,h.push(L.x,L.y,L.z),d.push(0,S,0),w.x=O*.5+.5,w.y=H*.5*S+.5,f.push(w.x,w.y),g++}for(let D=0;D<s;D++){const z=b+D,U=C+D;x===!0?u.push(U,U+1,z):u.push(U+1,U,z),E+=3}l.addGroup(m,E,x===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Be extends jt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Be(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Va extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),u(),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(o.slice(),3)),this.setAttribute("uv",new te(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new R,x=new R,b=new R;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],x),f(e[w+2],b),c(M,x,b,y)}function c(y,M,x,b){const w=b+1,L=[];for(let E=0;E<=w;E++){L[E]=[];const _=y.clone().lerp(x,E/w),S=M.clone().lerp(x,E/w),C=w-E;for(let D=0;D<=C;D++)D===0&&E===w?L[E][D]=_:L[E][D]=_.clone().lerp(S,D/C)}for(let E=0;E<w;E++)for(let _=0;_<2*(w-E)-1;_++){const S=Math.floor(_/2);_%2===0?(d(L[E][S+1]),d(L[E+1][S]),d(L[E][S])):(d(L[E][S+1]),d(L[E+1][S+1]),d(L[E+1][S]))}}function l(y){const M=new R;for(let x=0;x<o.length;x+=3)M.x=o[x+0],M.y=o[x+1],M.z=o[x+2],M.normalize().multiplyScalar(y),o[x+0]=M.x,o[x+1]=M.y,o[x+2]=M.z}function u(){const y=new R;for(let M=0;M<o.length;M+=3){y.x=o[M+0],y.y=o[M+1],y.z=o[M+2];const x=p(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;r.push(x,1-b)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const M=r[y+0],x=r[y+2],b=r[y+4],w=Math.max(M,x,b),L=Math.min(M,x,b);w>.9&&L<.1&&(M<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),b<.2&&(r[y+4]+=1))}}function d(y){o.push(y.x,y.y,y.z)}function f(y,M){const x=y*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const y=new R,M=new R,x=new R,b=new R,w=new gt,L=new gt,E=new gt;for(let _=0,S=0;_<o.length;_+=9,S+=6){y.set(o[_+0],o[_+1],o[_+2]),M.set(o[_+3],o[_+4],o[_+5]),x.set(o[_+6],o[_+7],o[_+8]),w.set(r[S+0],r[S+1]),L.set(r[S+2],r[S+3]),E.set(r[S+4],r[S+5]),b.copy(y).add(M).add(x).divideScalar(3);const C=p(b);v(w,S+0,y,C),v(L,S+2,M,C),v(E,S+4,x,C)}}function v(y,M,x,b){b<0&&y.x===1&&(r[M]=y.x-1),x.x===0&&x.z===0&&(r[M]=b/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.vertices,t.indices,t.radius,t.details)}}class fi extends Va{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fi(t.radius,t.detail)}}class Pr extends $l{constructor(t){super(t),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new $l().fromJSON(s))}return this}}const S3={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=xd(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,u,h,d,f;if(n&&(o=R3(i,t,o,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let g=e;g<s;g+=e)h=i[g],d=i[g+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>u&&(u=d);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return Mr(o,r,e,a,c,f,0),r}};function xd(i,t,e,n,s){let o,r;if(s===O3(i,t,e,n)>0)for(o=t;o<e;o+=n)r=N0(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=N0(o,i[o],i[o+1],r);return r&&Wa(r,r.next)&&(wr(r),r=r.next),r}function ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wa(e,e.next)||Oe(e.prev,e,e.next)===0)){if(wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mr(i,t,e,n,s,o,r){if(!i)return;!r&&o&&z3(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?T3(i,n,s,o):L3(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),wr(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=E3(ws(i),t,e),Mr(i,t,e,n,s,o,2)):r===2&&A3(i,t,e,n,s,o):Mr(ws(i),t,e,n,s,o,1);break}}}function L3(i){const t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,u=s<o?s<r?s:r:o<r?o:r,h=a<c?a<l?a:l:c<l?c:l,d=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&co(s,a,o,c,r,l,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function T3(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Oe(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,u=s.y,h=o.y,d=r.y,f=a<c?a<l?a:l:c<l?c:l,g=u<h?u<d?u:d:h<d?h:d,v=a>c?a>l?a:l:c>l?c:l,p=u>h?u>d?u:d:h>d?h:d,m=Kl(f,g,t,e,n),y=Kl(v,p,t,e,n);let M=i.prevZ,x=i.nextZ;for(;M&&M.z>=m&&x&&x.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&co(a,u,c,h,l,d,M.x,M.y)&&Oe(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==r&&co(a,u,c,h,l,d,x.x,x.y)&&Oe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&co(a,u,c,h,l,d,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==r&&co(a,u,c,h,l,d,x.x,x.y)&&Oe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function E3(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Wa(s,o)&&yd(s,n,n.next,o)&&_r(s,o)&&_r(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),wr(n),wr(n.next),n=i=o),n=n.next}while(n!==i);return ws(n)}function A3(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&U3(r,a)){let c=Md(r,a);r=ws(r,r.next),c=ws(c,c.next),Mr(r,t,e,n,s,o,0),Mr(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function R3(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=xd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(N3(l));for(s.sort(C3),o=0;o<s.length;o++)e=P3(s[o],e);return e}function C3(i,t){return i.x-t.x}function P3(i,t){const e=I3(i,t);if(!e)return t;const n=Md(e,i);return ws(n,n.next),ws(e,e.next)}function I3(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let u=1/0,h;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&co(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),_r(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&D3(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function D3(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function z3(i,t,e,n){let s=i;do s.z===0&&(s.z=Kl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k3(s)}function k3(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function Kl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function N3(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function co(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function U3(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!F3(i,t)&&(_r(i,t)&&_r(t,i)&&B3(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Wa(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wa(i,t){return i.x===t.x&&i.y===t.y}function yd(i,t,e,n){const s=ha(Oe(i,t,e)),o=ha(Oe(i,t,n)),r=ha(Oe(e,n,i)),a=ha(Oe(e,n,t));return!!(s!==o&&r!==a||s===0&&la(i,e,t)||o===0&&la(i,n,t)||r===0&&la(e,i,n)||a===0&&la(e,t,n))}function la(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ha(i){return i>0?1:i<0?-1:0}function F3(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _r(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function B3(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Md(i,t){const e=new Zl(i.i,i.x,i.y),n=new Zl(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function N0(i,t,e,n){const s=new Zl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function O3(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Jn{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Jn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];U0(t),F0(n,t);let r=t.length;e.forEach(U0);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,F0(n,e[c]);const a=S3.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function U0(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function F0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Xa extends Me{constructor(t=new Pr([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:G3;let M,x=!1,b,w,L,E;m&&(M=m.getSpacedPoints(u),x=!0,d=!1,b=m.computeFrenetFrames(u,!1),w=new R,L=new R,E=new R),d||(p=0,f=0,g=0,v=0);const _=a.extractPoints(l);let S=_.shape;const C=_.holes;if(!Jn.isClockWise(S)){S=S.reverse();for(let et=0,mt=C.length;et<mt;et++){const T=C[et];Jn.isClockWise(T)&&(C[et]=T.reverse())}}const z=Jn.triangulateShape(S,C),U=S;for(let et=0,mt=C.length;et<mt;et++){const T=C[et];S=S.concat(T)}function O(et,mt,T){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(mt,T)}const H=S.length,K=z.length;function F(et,mt,T){let B,j,_t;const bt=et.x-mt.x,Dt=et.y-mt.y,Ct=T.x-et.x,I=T.y-et.y,A=bt*bt+Dt*Dt,J=bt*I-Dt*Ct;if(Math.abs(J)>Number.EPSILON){const dt=Math.sqrt(A),xt=Math.sqrt(Ct*Ct+I*I),pt=mt.x-Dt/dt,qt=mt.y+bt/dt,Pt=T.x-I/xt,Ot=T.y+Ct/xt,de=((Pt-pt)*I-(Ot-qt)*Ct)/(bt*I-Dt*Ct);B=pt+bt*de-et.x,j=qt+Dt*de-et.y;const Lt=B*B+j*j;if(Lt<=2)return new gt(B,j);_t=Math.sqrt(Lt/2)}else{let dt=!1;bt>Number.EPSILON?Ct>Number.EPSILON&&(dt=!0):bt<-Number.EPSILON?Ct<-Number.EPSILON&&(dt=!0):Math.sign(Dt)===Math.sign(I)&&(dt=!0),dt?(B=-Dt,j=bt,_t=Math.sqrt(A)):(B=bt,j=Dt,_t=Math.sqrt(A/2))}return new gt(B/_t,j/_t)}const rt=[];for(let et=0,mt=U.length,T=mt-1,B=et+1;et<mt;et++,T++,B++)T===mt&&(T=0),B===mt&&(B=0),rt[et]=F(U[et],U[T],U[B]);const Q=[];let ct,Mt=rt.concat();for(let et=0,mt=C.length;et<mt;et++){const T=C[et];ct=[];for(let B=0,j=T.length,_t=j-1,bt=B+1;B<j;B++,_t++,bt++)_t===j&&(_t=0),bt===j&&(bt=0),ct[B]=F(T[B],T[_t],T[bt]);Q.push(ct),Mt=Mt.concat(ct)}for(let et=0;et<p;et++){const mt=et/p,T=f*Math.cos(mt*Math.PI/2),B=g*Math.sin(mt*Math.PI/2)+v;for(let j=0,_t=U.length;j<_t;j++){const bt=O(U[j],rt[j],B);ut(bt.x,bt.y,-T)}for(let j=0,_t=C.length;j<_t;j++){const bt=C[j];ct=Q[j];for(let Dt=0,Ct=bt.length;Dt<Ct;Dt++){const I=O(bt[Dt],ct[Dt],B);ut(I.x,I.y,-T)}}}const Bt=g+v;for(let et=0;et<H;et++){const mt=d?O(S[et],Mt[et],Bt):S[et];x?(L.copy(b.normals[0]).multiplyScalar(mt.x),w.copy(b.binormals[0]).multiplyScalar(mt.y),E.copy(M[0]).add(L).add(w),ut(E.x,E.y,E.z)):ut(mt.x,mt.y,0)}for(let et=1;et<=u;et++)for(let mt=0;mt<H;mt++){const T=d?O(S[mt],Mt[mt],Bt):S[mt];x?(L.copy(b.normals[et]).multiplyScalar(T.x),w.copy(b.binormals[et]).multiplyScalar(T.y),E.copy(M[et]).add(L).add(w),ut(E.x,E.y,E.z)):ut(T.x,T.y,h/u*et)}for(let et=p-1;et>=0;et--){const mt=et/p,T=f*Math.cos(mt*Math.PI/2),B=g*Math.sin(mt*Math.PI/2)+v;for(let j=0,_t=U.length;j<_t;j++){const bt=O(U[j],rt[j],B);ut(bt.x,bt.y,h+T)}for(let j=0,_t=C.length;j<_t;j++){const bt=C[j];ct=Q[j];for(let Dt=0,Ct=bt.length;Dt<Ct;Dt++){const I=O(bt[Dt],ct[Dt],B);x?ut(I.x,I.y+M[u-1].y,M[u-1].x+T):ut(I.x,I.y,h+T)}}}st(),k();function st(){const et=s.length/3;if(d){let mt=0,T=H*mt;for(let B=0;B<K;B++){const j=z[B];It(j[2]+T,j[1]+T,j[0]+T)}mt=u+p*2,T=H*mt;for(let B=0;B<K;B++){const j=z[B];It(j[0]+T,j[1]+T,j[2]+T)}}else{for(let mt=0;mt<K;mt++){const T=z[mt];It(T[2],T[1],T[0])}for(let mt=0;mt<K;mt++){const T=z[mt];It(T[0]+H*u,T[1]+H*u,T[2]+H*u)}}n.addGroup(et,s.length/3-et,0)}function k(){const et=s.length/3;let mt=0;ft(U,mt),mt+=U.length;for(let T=0,B=C.length;T<B;T++){const j=C[T];ft(j,mt),mt+=j.length}n.addGroup(et,s.length/3-et,1)}function ft(et,mt){let T=et.length;for(;--T>=0;){const B=T;let j=T-1;j<0&&(j=et.length-1);for(let _t=0,bt=u+p*2;_t<bt;_t++){const Dt=H*_t,Ct=H*(_t+1),I=mt+B+Dt,A=mt+j+Dt,J=mt+j+Ct,dt=mt+B+Ct;Nt(I,A,J,dt)}}}function ut(et,mt,T){c.push(et),c.push(mt),c.push(T)}function It(et,mt,T){Et(et),Et(mt),Et(T);const B=s.length/3,j=y.generateTopUV(n,s,B-3,B-2,B-1);Rt(j[0]),Rt(j[1]),Rt(j[2])}function Nt(et,mt,T,B){Et(et),Et(mt),Et(B),Et(mt),Et(T),Et(B);const j=s.length/3,_t=y.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);Rt(_t[0]),Rt(_t[1]),Rt(_t[3]),Rt(_t[1]),Rt(_t[2]),Rt(_t[3])}function Et(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function Rt(et){o.push(et.x),o.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return H3(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Da[s.type]().fromJSON(s)),new Xa(n,t.options)}}const G3={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new gt(o,r),new gt(a,c),new gt(l,u)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new gt(r,1-c),new gt(l,1-h),new gt(d,1-g),new gt(v,1-m)]:[new gt(a,1-c),new gt(u,1-h),new gt(f,1-g),new gt(p,1-m)]}};function H3(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ts extends Va{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ts(t.radius,t.detail)}}class mh extends Me{constructor(t=new Pr([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(r,2));function l(u){const h=s.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;Jn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const y=g[p];Jn.isClockWise(y)===!0&&(g[p]=y.reverse())}const v=Jn.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const y=g[p];f=f.concat(y)}for(let p=0,m=f.length;p<m;p++){const y=f[p];s.push(y.x,y.y,0),o.push(0,0,1),r.push(y.x,y.y)}for(let p=0,m=v.length;p<m;p++){const y=v[p],M=y[0]+h,x=y[1]+h,b=y[2]+h;n.push(M,x,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return V3(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new mh(n,t.curveSegments)}}function V3(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class _e extends Me{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],h=new R,d=new R,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const y=[],M=m/n;let x=0;m===0&&r===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const w=b/e;h.x=-t*Math.cos(s+w*o)*Math.sin(r+M*a),h.y=t*Math.cos(r+M*a),h.z=t*Math.sin(s+w*o)*Math.sin(r+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),p.push(w+x,1-M),y.push(l++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const M=u[m][y+1],x=u[m][y],b=u[m+1][y],w=u[m+1][y+1];(m!==0||r>0)&&f.push(M,x,w),(m!==n-1||c<Math.PI)&&f.push(x,b,w)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ze extends Me{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],u=new R,h=new R,d=new R;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*o,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(v),h.y=(t+e*Math.cos(p))*Math.sin(v),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,y=(s+1)*f+g;r.push(v,p,y),r.push(p,m,y)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class To extends Me{constructor(t=new md(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new R,c=new R,l=new gt;let u=new R;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function v(){for(let M=0;M<e;M++)p(M);p(o===!1?e:0),y(),m()}function p(M){u=t.getPointAt(M/e,u);const x=r.normals[M],b=r.binormals[M];for(let w=0;w<=s;w++){const L=w/s*Math.PI*2,E=Math.sin(L),_=-Math.cos(L);c.x=_*x.x+E*b.x,c.y=_*x.y+E*b.y,c.z=_*x.z+E*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let x=1;x<=s;x++){const b=(s+1)*(M-1)+(x-1),w=(s+1)*M+(x-1),L=(s+1)*M+x,E=(s+1)*(M-1)+x;g.push(b,w,E),g.push(w,L,E)}}function y(){for(let M=0;M<=e;M++)for(let x=0;x<=s;x++)l.x=M/e,l.y=x/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new To(new Da[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class St extends ns{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gu,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qa extends St{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class gh extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class W3 extends gh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fc=new oe,B0=new R,O0=new R;class _d{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;B0.setFromMatrixPosition(t.matrixWorld),e.position.copy(B0),O0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(O0),e.updateMatrixWorld(),Fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const G0=new oe,jo=new R,Bc=new R;class X3 extends _d{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),jo.setFromMatrixPosition(t.matrixWorld),n.position.copy(jo),Bc.copy(n.position),Bc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Bc),n.updateMatrixWorld(),s.makeTranslation(-jo.x,-jo.y,-jo.z),G0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(G0)}}class q3 extends gh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new X3}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Y3 extends _d{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $3 extends gh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Y3}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class vh extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class K3 extends rd{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sh);class Z3 extends Rr{constructor(){super();const t=new ge;t.deleteAttribute("uv");const e=new St({side:on}),n=new St,s=new q3(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const o=new Z(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const r=new Z(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const a=new Z(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Z(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Z(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const u=new Z(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new Z(t,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const d=new Z(t,Qs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new Z(t,Qs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Z(t,Qs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new Z(t,Qs(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const p=new Z(t,Qs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new Z(t,Qs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Qs(i){const t=new Ui;return t.color.setScalar(i),t}class j3{position=new R(0,.4,0);velocity=new R(0,0,0);yaw=0;yawRate=0;pitch=0;roll=0;slope={pitch:0,roll:0};speedKmh=0;gear=1;rpm=.2;steerAngle=0;driftAngle=0;driftScore=0;driftMultiplier=1;isDrifting=!1;isOffRoad=!1;isBoosting=!1;boostFuel=1;boostReserveMax=1;health=100;impactShake=0;lateralSlip=0;weatherGripFactor=1;verticalVel=0;isAirborne=!1;maxSteer=.5;enginePower=34;reversePower=16;brakeForce=42;dragCoeff=.28;rollingResist=.75;tireGripLateral=.82;tireGripHandbrake=.28;steerResponsiveness=2.15;driftScoreFactor=1;applySpec(t){this.maxSteer=t.maxSteer,this.enginePower=t.enginePower,this.brakeForce=t.brakeForce,this.dragCoeff=t.dragCoeff,this.tireGripLateral=t.tireGripLateral,this.tireGripHandbrake=t.tireGripHandbrake,this.steerResponsiveness=t.steerResponsiveness,this.driftScoreFactor=t.driftScoreFactor}defaultNormal=new R(0,1,0);surfaceSampler=(t,e)=>({height:0,normal:this.defaultNormal,distFromRoad:0,roadHalfWidth:3.5,pushX:0,pushZ:0});reset(t,e){this.position.copy(t),this.velocity.set(0,0,0),this.yaw=e,this.yawRate=0,this.pitch=0,this.roll=0,this.slope.pitch=this.slope.roll=0,this.speedKmh=0,this.gear=1,this.rpm=.2,this.steerAngle=0,this.driftAngle=0,this.driftScore=0,this.driftMultiplier=1,this.isDrifting=!1,this.isOffRoad=!1,this.isBoosting=!1,this.boostFuel=this.boostReserveMax,this.health=100,this.impactShake=0,this.lateralSlip=0,this.verticalVel=0,this.isAirborne=!1}applyImpact(t,e,n,s=5.5){this.health=Math.max(0,this.health-Math.round(n)),this.impactShake=Math.min(1,this.impactShake+.45+n*.02),this.velocity.multiplyScalar(.52),this.velocity.x+=t*s,this.velocity.z+=e*s,this.yawRate+=(Math.random()-.5)*4.5}update(t,e){const n=this.velocity.length(),s=this.maxSteer/(1+Math.pow(n/24,1.35)*1.15),o=e.steer*s,r=Math.abs(e.steer)>.05?6.8:10.5;this.steerAngle+=(o-this.steerAngle)*Math.min(r*t,1);const a=new R(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),c=new R(Math.cos(this.yaw),0,-Math.sin(this.yaw)),l=this.velocity.dot(a),u=this.velocity.dot(c);this.speedKmh=Math.abs(l*3.6);const h=this.surfaceSampler(this.position.x,this.position.z);this.isOffRoad=h.distFromRoad>h.roadHalfWidth+.4;const d=e.brake>0&&l<=.6&&e.throttle===0;this.updateGears(l,d);const f=e.boost&&this.boostFuel>.02&&e.brake===0;if(this.isBoosting=f,f)this.boostFuel=Math.max(0,this.boostFuel-.24*t);else if(this.boostFuel<1){const Rt=this.isDrifting?.14*t:.035*t;this.boostFuel=Math.min(1,this.boostFuel+Rt)}const g=this.health<50?.48+.52*(this.health/50):1;let v=0;if(e.throttle>0||f){const Rt=typeof this.gear=="number"?this.gear:1,et=[0,1.4,1.12,.92,.78,.64][Rt]||1,mt=f?Math.max(e.throttle,1):e.throttle,T=f?1.58:1;v=mt*this.enginePower*et*T*g}else d&&(v=-e.brake*this.reversePower);this.impactShake=Math.max(0,this.impactShake-2.6*t);let p=0;e.brake>0&&l>.6&&(p=e.brake*this.brakeForce),e.handbrake&&Math.abs(l)>.3&&(p+=10);const y=Math.abs(l)<.5&&!e.throttle&&!e.brake&&!f?0:h.normal.dot(a)*9.81*1.45,M=this.isOffRoad?1.38:1,x=l*Math.abs(l)*this.dragCoeff*M,b=Math.sign(l)*this.rollingResist*M,w=v-Math.sign(l)*p+y-x-b,E=(e.handbrake?this.tireGripHandbrake:this.isOffRoad?this.tireGripLateral*.72:this.tireGripLateral)*this.weatherGripFactor,_=32*E,S=-Math.sign(u)*Math.min(Math.abs(u)*12.5,_);this.lateralSlip=Math.abs(u)/(Math.abs(l)+2);const C=Math.atan2(u,Math.max(.5,Math.abs(l))),z=-(l/2.65)*Math.tan(this.steerAngle)*.72,U=.55+.45*E;let O=z*this.steerResponsiveness*U;if(Math.abs(l)<2.2&&e.throttle>0&&Math.abs(this.steerAngle)>.02&&(O=-this.steerAngle*1.35),e.handbrake&&n>3&&Math.abs(e.steer)>.05&&(O+=-Math.sign(e.steer)*.95),Math.abs(C)>.14&&n>2.5){const Rt=Math.abs(C)-.14,et=Math.sign(u)*Math.min(Rt*2.4,2.8);O+=et}const H=Math.abs(this.steerAngle)>.04?10.5:13.5;this.yawRate+=(O-this.yawRate)*Math.min(H*t,1),this.yaw+=this.yawRate*t;const K=a.clone().multiplyScalar(w).add(c.clone().multiplyScalar(S));this.velocity.add(K.multiplyScalar(t));const F=h.roadHalfWidth+65;if(h.distFromRoad>F){const et=14*Math.min(h.distFromRoad-F,6);this.velocity.x+=h.pushX*et*t,this.velocity.z+=h.pushZ*et*t,this.velocity.multiplyScalar(1-Math.min(1.1*t,.2))}d&&l<-11&&this.velocity.add(a.clone().multiplyScalar((-11-l)*.5)),this.position.x+=this.velocity.x*t,this.position.z+=this.velocity.z*t;const rt=this.surfaceSampler(this.position.x,this.position.z),Q=rt.height+.32,ct=h.height+.32,Mt=(Q-ct)/Math.max(t,.001);if(this.isAirborne||(this.position.y-Q>.26||Mt<-6.5&&n>12?(this.isAirborne=!0,this.verticalVel=Math.max(-1.5,Mt*.45)):(this.position.y+=(Q-this.position.y)*Math.min(20*t,1),this.verticalVel=Mt)),this.isAirborne&&(this.verticalVel-=16.5*t,this.position.y+=this.verticalVel*t,this.position.y<=Q)){const Rt=Math.abs(this.verticalVel);this.position.y=Q,this.isAirborne=!1,this.verticalVel=0,Rt>5.5&&(this.impactShake=Math.min(.65,this.impactShake+Rt*.035))}const Bt=Math.min(this.speedKmh/90,1)*(this.isOffRoad?.018:.006),st=(Math.random()-.5)*Bt,k=(Math.random()-.5)*Bt,ft=Math.asin(fe.clamp(-rt.normal.dot(a),-.45,.45)),ut=Math.asin(fe.clamp(-rt.normal.dot(c),-.45,.45)),It=ft+fe.clamp(w*.012,-.12,.12)+st,Nt=ut+fe.clamp(-u*.022,-.18,.18)+k;this.slope.pitch+=(ft-this.slope.pitch)*Math.min(10*t,1),this.slope.roll+=(ut-this.slope.roll)*Math.min(10*t,1),this.pitch+=(It-this.pitch)*Math.min(10*t,1),this.roll+=(Nt-this.roll)*Math.min(10*t,1);const Et=Math.atan2(Math.abs(u),Math.max(Math.abs(l),.5));this.driftAngle=fe.radToDeg(Et),this.isDrifting=this.speedKmh>18&&this.driftAngle>13&&!d,this.isDrifting?(this.driftMultiplier=Math.min(3,1+Math.floor(this.speedKmh/30)*.5+(this.driftAngle>32?.5:0)),this.driftScore+=Math.round(this.driftAngle*this.driftMultiplier*.42*this.driftScoreFactor)):this.driftMultiplier=1}updateGears(t,e){if(e||t<-.5){this.gear="R",this.rpm=fe.clamp(Math.abs(t*3.6)/35,.25,.9);return}const n=Math.abs(t*3.6),s=[0,36,72,110,152,200];n<s[1]?(this.gear=1,this.rpm=fe.clamp(n/s[1],.2,1)):n<s[2]?(this.gear=2,this.rpm=fe.clamp((n-s[1])/(s[2]-s[1]),.3,1)):n<s[3]?(this.gear=3,this.rpm=fe.clamp((n-s[2])/(s[3]-s[2]),.35,1)):n<s[4]?(this.gear=4,this.rpm=fe.clamp((n-s[3])/(s[4]-s[3]),.4,1)):(this.gear=5,this.rpm=fe.clamp((n-s[4])/(s[5]-s[4]),.45,1))}}const _i=()=>({value:null}),Jt={uForward:{value:135},uAirOn:{value:0},uTime:{value:0},uMirror:{value:0},uEye:{value:new R},uFocus:{value:new gt},uSun:{value:new R(0,1,0)},uSunlight:{value:new R},uAmbient:{value:new oe},uSky:_i(),uSkyGain:{value:1},uHazeTint:{value:new R(1,1,1)},uClear:{value:new R(1e5,1e5,1e5)},uMist:{value:new R(0,1,0)},uNoise:_i(),uSlopes:_i(),uStones:_i(),uBarkPhoto:_i(),uHeights:_i(),uShade:_i(),uShadeWide:_i(),uWorn:_i(),uBox:{value:new ye},uWideBox:{value:new ye},uSnow:{value:0},uWind:{value:1},uShadowReach:{value:60}},wd=`
  uniform sampler2D uSky;
  uniform float uSkyGain, uTime, uForward;
  uniform vec3 uHazeTint, uClear, uMist, uSun, uSunlight;
  float airRamp(float a, float b, float x) {
    float t = clamp((x - a) / (b - a), 0., 1.);
    return t * t * (3. - 2. * t);
  }
  vec3 airTone(vec3 x) {
    x = max(x, 0.);
    x = x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14);
    return pow(clamp(x, 0., 1.), vec3(1. / 2.2));
  }
  vec3 airUntone(vec3 c) {
    vec3 y = pow(min(c, .995), vec3(2.2));
    vec3 a = 2.43 * y - 2.51;
    vec3 b = .59 * y - .03;
    vec3 k = .14 * y;
    return (-b - sqrt(max(b * b - 4. * a * k, 0.))) / (2. * a);
  }
  float airAzim(vec3 d) {
    return atan(d.x, -d.z) / 6.2831853 + uForward / 360.;
  }
  vec3 airSky(vec3 d, float lod) {
    return uSkyGain * airUntone(textureLod(uSky, vec2(airAzim(d),
      sqrt(max(asin(clamp(d.y, -1., 1.)), .0105) / 1.5707963)), lod).rgb);
  }
  vec3 airHaze(vec3 d) {
    // three spots side by side, or one would see the coarse pixels as stripes
    vec2 at = vec2(airAzim(d), .23);
    vec3 c = textureLod(uSky, at, 7.).rgb * .4 + (textureLod(uSky, at - vec2(.021, 0.), 7.).rgb
      + textureLod(uSky, at + vec2(.021, 0.), 7.).rgb) * .3;
    return uSkyGain * airUntone(c) * uHazeTint;
  }
  // uMist: share of light that a metre takes at the bottom, metres in which it thins out, height of the bottom
  float airThroughMist(vec3 v, float s) {
    float y = cameraPosition.y - uMist.z;
    float here = exp(-max(y, 0.) / uMist.y);
    float there = exp(-max(y + v.y * s, 0.) / uMist.y);
    float metres = abs(v.y) < .002 ? s * here : uMist.y * (here - there) / v.y;
    vec2 p = cameraPosition.xz + v.xz * min(s, 1500.);
    float patches = 1. + .5 * sin(p.x / 47. + uTime * .05 + 1.7 * sin(p.y / 83.)) * sin(p.y / 61. - uTime * .03);
    return exp(-uMist.x * abs(metres) * patches);
  }
  vec3 airMist(vec3 v) {
    return airHaze(v) * 1.15 + uSunlight * (.010 + .045 * pow(max(dot(v, uSun), 0.), 10.));
  }
  vec3 airThrough(float s) {
    return exp(-s / uClear);
  }
  vec3 airHazed(vec3 c, vec3 v, float dist) {
    c = mix(airHaze(v), c, airThrough(dist));
    return uMist.x > 0. ? mix(airMist(v), c, airThroughMist(v, dist)) : c;
  }
`,bd=`
  uniform sampler2D uShade, uShadeWide;
  uniform vec4 uBox, uWideBox;
  vec4 airShade(vec2 p) {
    vec2 q = (p - uBox.xy) / uBox.z;
    vec2 e = min(q, 1. - q);
    float inside = clamp(min(e.x, e.y) * 40., 0., 1.);
    vec4 near = inside > 0. ? textureLod(uShade, q, 0.) : vec4(1.);
    float far = inside < 1. ? textureLod(uShadeWide, (p - uWideBox.xy) / uWideBox.z, 0.).r : 1.;
    vec4 s = mix(vec4(far, 1., 1., 1.), near, inside);
    s.w *= 40.;
    return s;
  }
`,On=`
  precision highp float;
  precision highp sampler2D;
  uniform float uMirror, uSnow, uWind;
  uniform vec2 uFocus;
  uniform vec3 uEye;
  uniform mat4 uAmbient;
  ${wd}
  #ifndef PI
  #define PI 3.14159265
  #endif
  #define ramp airRamp
  #define tone airTone
  #define hazed airHazed
  void airTo(vec3 v, float dist, out vec3 clear, out vec3 glow) {
    clear = airThrough(dist);
    glow = airHaze(v) * (1. - clear);
    if (uMist.x > 0.) {
      float m = airThroughMist(v, dist);
      clear *= m;
      glow = mix(airMist(v), glow, m);
    }
  }
  vec3 ambient(vec3 n) {
    return (uAmbient * vec4(n, 1.)).rgb;
  }
  vec3 leaf(vec3 alb, vec3 n, vec3 v, float ao, float lit) {
    float d = dot(n, uSun);
    float thru = pow(clamp(dot(v, uSun), 0., 1.), 4.) * .55 + .10 * clamp(-d, 0., 1.);
    return alb * (clamp(d * .72 + .28, 0., 1.) + vec3(1.25, 1.35, .45) * thru) * uSunlight / PI * lit
      * mix(.30, 1., ao) + alb * ambient(n) * ao;
  }
`,zi=(i,t,e={},n={})=>new Ni({vertexShader:i,fragmentShader:t,uniforms:{...Jt,...e},...n});function Ir(i){!i.fragmentShader.includes("#include <fog_fragment>")||i.uniforms.uAirOn||(Object.assign(i.uniforms,{uAirOn:Jt.uAirOn,uSky:Jt.uSky,uSkyGain:Jt.uSkyGain,uHazeTint:Jt.uHazeTint,uClear:Jt.uClear,uMist:Jt.uMist,uSun:Jt.uSun,uSunlight:Jt.uSunlight,uShade:Jt.uShade,uShadeWide:Jt.uShadeWide,uBox:Jt.uBox,uWideBox:Jt.uWideBox,uShadowReach:Jt.uShadowReach}),i.uniforms.uTime??=Jt.uTime,i.vertexShader=i.vertexShader.replace("#include <fog_pars_vertex>",`#include <fog_pars_vertex>
varying vec3 vAir;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vAir = (vec4(mvPosition.xyz, 0.) * viewMatrix).xyz; // from the eye, in the world`),i.fragmentShader=i.fragmentShader.replace("#include <fog_pars_fragment>",`#include <fog_pars_fragment>
      varying vec3 vAir;
      uniform float uAirOn, uShadowReach;
      ${wd}
      ${bd}`).replace("#include <lights_fragment_begin>",he.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
        if (uAirOn > .5) {
          vec4 airSun = airShade(cameraPosition.xz + vAir.xz);
          directLight.color *= airSun.x * mix(1., airSun.y, airRamp(uShadowReach * .8, uShadowReach, length(vAir)));
        }`)).replace("#include <tonemapping_fragment>",`if (uAirOn > .5) {
        float airFar = length(vAir);
        gl_FragColor.rgb = airHazed(gl_FragColor.rgb, vAir / airFar, airFar);
      }
      #include <tonemapping_fragment>`).replace("#include <fog_fragment>",`if (uAirOn < .5) {
#include <fog_fragment>
}`))}function J3(){ns.prototype.onBeforeCompile=Ir,he.tonemapping_pars_fragment=he.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
      color = max(color * toneMappingExposure, 0.);
      return clamp(color * (2.51 * color + .03) / (color * (2.43 * color + .59) + .14), 0., 1.);
    }`)}const Q3=`
  bool isHole(float share) {
    return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) < share;
  }
`,t5={uDust:{value:new yt(11573884)},uDusty:{value:.25}},e5=`
  uniform vec3 uDust;
  uniform float uDusty;
  varying vec3 vOnCar;
  float carHash(vec3 p) {
    p = fract(p * vec3(.1031, .1030, .0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float carNoise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(
      mix(mix(carHash(i), carHash(i + vec3(1, 0, 0)), f.x), mix(carHash(i + vec3(0, 1, 0)), carHash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(carHash(i + vec3(0, 0, 1)), carHash(i + vec3(1, 0, 1)), f.x), mix(carHash(i + vec3(0, 1, 1)), carHash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
`;function Ei(i,t,e,n=.12,s=.92){return i.onBeforeCompile=o=>{Ir(o),Object.assign(o.uniforms,t5),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOnCar;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOnCar = position;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${e5}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float cloud = carNoise(vOnCar * vec3(7., 5., 4.)) * .6 + carNoise(vOnCar * vec3(31., 23., 19.)) * .4;
        float height = smoothstep(${e.toFixed(2)}, ${t.toFixed(2)}, vOnCar.y + (cloud - .5) * ${((e-t)*.7).toFixed(2)});
        float dirt = uDusty * clamp(${n.toFixed(2)} + height * .9, 0., ${s.toFixed(2)}) * smoothstep(.05, .85, cloud + height * .5);
        dirt = clamp(dirt + uDusty * height * smoothstep(.55, .85, carNoise(vOnCar * 140.)) * .3, 0., ${s.toFixed(2)});
        diffuseColor.rgb = mix(diffuseColor.rgb, uDust * (.55 + .5 * cloud), dirt);
        roughnessFactor = mix(roughnessFactor, .95, dirt);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - dirt;`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat *= 1. - dirt;
#endif`)},i.customProgramCacheKey=()=>`tuva_car_${t}_${e}_${n}_${s}`,i}function xh(i){const[t,e]=[.2*i,1.15*i],n=(s,o,r=0,a={})=>new St({color:s,roughness:o,metalness:r,...a});return{trim:Ei(n(1382170,.62),t,e),rubber:Ei(n(1184533,.9),t,e*.8,.3),chrome:Ei(n(14672872,.14,1),t,e),steel:Ei(n(9409948,.42,.85),t,e),gap:n(197379,1),dark:n(460810,.95),frame:Ei(n(1645342,.8),t,e,.4),seat:n(2303532,.9),red:n(11868444,.6),cage:n(14277856,.4,.2),suit:n(1919631,.85),helmet:n(15921902,.22),visor:n(724240,.08,.4),glass:Object.assign(Ei(n(791826,.04,0,{transparent:!0,opacity:.38,envMapIntensity:1.6}),t,e*1.25,.05,.5),{depthWrite:!1}),bowl:n(16054008,.09,1,{emissive:16773846,emissiveIntensity:.16,side:Ke}),bulb:n(16777215,.3,0,{emissive:16773324,emissiveIntensity:1.6}),lens:Object.assign(n(15988991,.03,0,{transparent:!0,opacity:.26,envMapIntensity:1.8}),{depthWrite:!1}),amber:Ei(n(15235082,.12,0,{emissive:10107904,emissiveIntensity:.35}),t,e),yellow:n(16763176,.08,0,{emissive:13208064,emissiveIntensity:.4})}}function Eo(i,t,e,n,s=0){const o=document.createElement("canvas");o.width=t,o.height=e;const r=o.getContext("2d");n(r);const a=new an(o);a.colorSpace=Ne,a.anisotropy=8;const c=new qa({map:a,roughness:.42,metalness:s,clearcoat:1,clearcoatRoughness:.05});return Ei(c,.2*i,1.15*i)}function yh(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=Math.round(512*e/t);const o=s.getContext("2d");o.textAlign="center",o.textBaseline="middle",n(o,s.width,s.height);const r=new an(s);r.colorSpace=Ne,r.anisotropy=8;const a=new qa({map:r,alphaTest:.5,roughness:.4,clearcoat:1,clearcoatRoughness:.08});return Ei(a,.2*i,1.15*i,.04,.4)}const Jo=new R;function Un(i,t,e,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;Jo.copy(t),Jo[n]=0,Jo.normalize();const l=.5*r/(r+a),u=1-Jo.angleTo(i)/c;return Math.sign(Jo[e])===1?u*l:a/(r+a)+l+l*(1-u)}class n5 extends ge{constructor(t=1,e=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(t/2,e/2,n/2,o),super(1,1,1,s,s,s),s===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new R,c=new R,l=new R(t,e,n).divideScalar(2).subScalar(o),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,f=u.length/6,g=new R,v=.5/s;for(let p=0,m=0;p<u.length;p+=3,m+=2)switch(a.fromArray(u,p),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[p+0]=l.x*Math.sign(a.x)+c.x*o,u[p+1]=l.y*Math.sign(a.y)+c.y*o,u[p+2]=l.z*Math.sign(a.z)+c.z*o,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/f)){case 0:g.set(1,0,0),d[m+0]=Un(g,c,"z","y",o,n),d[m+1]=1-Un(g,c,"y","z",o,e);break;case 1:g.set(-1,0,0),d[m+0]=1-Un(g,c,"z","y",o,n),d[m+1]=1-Un(g,c,"y","z",o,e);break;case 2:g.set(0,1,0),d[m+0]=1-Un(g,c,"x","z",o,t),d[m+1]=Un(g,c,"z","x",o,n);break;case 3:g.set(0,-1,0),d[m+0]=1-Un(g,c,"x","z",o,t),d[m+1]=1-Un(g,c,"z","x",o,n);break;case 4:g.set(0,0,1),d[m+0]=1-Un(g,c,"x","y",o,t),d[m+1]=1-Un(g,c,"y","x",o,e);break;case 5:g.set(0,0,-1),d[m+0]=Un(g,c,"x","y",o,t),d[m+1]=1-Un(g,c,"y","x",o,e);break}}}function Sd(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Me;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(const u in o){const h=H0(o[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let v=0;v<r[u].length;++v)f.push(r[u][v][d]);const g=H0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function H0(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*e}const r=new t(o),a=new Ie(r,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<e;g++){const v=u.getComponent(d,g);a.setComponent(d+h,g,v)}}else r.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function i5(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),s=i.getAttribute("position"),o=n?n.count:s.count;let r=0;const a=Object.keys(i.attributes),c={},l={},u=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,M=a.length;y<M;y++){const x=a[y],b=i.attributes[x];c[x]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);const w=i.morphAttributes[x];w&&(l[x]||(l[x]=[]),w.forEach((L,E)=>{const _=new L.array.constructor(L.count*L.itemSize);l[x][E]=new L.constructor(_,L.itemSize,L.normalized)}))}const f=t*.5,g=Math.log10(1/t),v=Math.pow(10,g),p=f*v;for(let y=0;y<o;y++){const M=n?n.getX(y):y;let x="";for(let b=0,w=a.length;b<w;b++){const L=a[b],E=i.getAttribute(L),_=E.itemSize;for(let S=0;S<_;S++)x+=`${~~(E[h[S]](M)*v+p)},`}if(x in e)u.push(e[x]);else{for(let b=0,w=a.length;b<w;b++){const L=a[b],E=i.getAttribute(L),_=i.morphAttributes[L],S=E.itemSize,C=c[L],D=l[L];for(let z=0;z<S;z++){const U=h[z],O=d[z];if(C[O](r,E[U](M)),_)for(let H=0,K=_.length;H<K;H++)D[H][O](r,_[H][U](M))}}e[x]=r,u.push(r),r++}}const m=i.clone();for(const y in i.attributes){const M=c[y];if(m.setAttribute(y,new M.constructor(M.array.slice(0,r*M.itemSize),M.itemSize,M.normalized)),y in l)for(let x=0;x<l[y].length;x++){const b=l[y][x];m.morphAttributes[y][x]=new b.constructor(b.array.slice(0,r*b.itemSize),b.itemSize,b.normalized)}}return m.setIndex(u),m}const ua=(i,t,e)=>Math.min(e,Math.max(t,i));function da(i,t,e,n){const s=[];return i.forEach((o,r)=>{const a=i[(r+1)%i.length],[c,l]=[(o[t]-e)*n,(a[t]-e)*n];if(c>=0&&s.push(o),c>0&&l<0||c<0&&l>0){const u=c/(c-l);s.push([o[0]+(a[0]-o[0])*u,o[1]+(a[1]-o[1])*u])}}),s}const fa=.001;function Mh(i,t,e){const n=i(t+fa,e).sub(i(t-fa,e)),s=i(t,e+fa).sub(i(t,e-fa));return n.cross(s).normalize()}const Le=(i,t,e)=>(n,s)=>i(n,s).addScaledVector(Mh(i,n,s),t*e);function ze(i,t,e=6){return i.flatMap((n,s)=>{const o=typeof t=="number"?t:t[s];if(!o)return[n];const[r,a]=[i[(s+i.length-1)%i.length],i[(s+1)%i.length]],c=h=>{const d=Math.hypot(h[0]-n[0],h[1]-n[1]),f=Math.min(o,d*.49)/d;return[n[0]+(h[0]-n[0])*f,n[1]+(h[1]-n[1])*f]},[l,u]=[c(r),c(a)];return Array.from({length:e+1},(h,d)=>{const f=d/e,[g,v,p]=[(1-f)**2,2*f*(1-f),f*f];return[l[0]*g+n[0]*v+u[0]*p,l[1]*g+n[1]*v+u[1]*p]})})}const Ye=(i,t,e,n,s=0)=>ze([[i,t],[e,t],[e,n],[i,n]],s),Ld=(i,t,e,n=32)=>Array.from({length:n},(s,o)=>[i+e*Math.cos(o/n*Math.PI*2),t+e*Math.sin(o/n*Math.PI*2)]);function jl(i,t=.04,e=!1){const n=[],s=e?i.length:i.length-1;for(let o=0;o<s;o++){const[r,a]=[i[o],i[(o+1)%i.length]],c=Math.max(1,Math.ceil(Math.hypot(a[0]-r[0],a[1]-r[1])/t));for(let l=0;l<c;l++)n.push([r[0]+(a[0]-r[0])*l/c,r[1]+(a[1]-r[1])*l/c])}return e||n.push(i[i.length-1]),n}class Ya{own=new Map;put(t,e,n,s){const o=new Me;o.setAttribute("position",new te(e,3)),o.setAttribute("normal",new te(n,3)),o.setAttribute("uv",new te(s,2)),this.keep(t,o)}keep(t,e){const n=this.own.get(t);n?n.push(e):this.own.set(t,[e])}add(t,e,n,s=!1,o){const r=e.index?e.toNonIndexed():e.clone();for(const a of Object.keys(r.attributes))["position","normal","uv"].includes(a)||r.deleteAttribute(a);if(r.attributes.normal||r.computeVertexNormals(),!r.attributes.uv||o){const a=new Float32Array(r.attributes.position.count*2);for(let c=0;c<a.length;c++)a[c]=o?o[c%2]:0;r.setAttribute("uv",new Ie(a,2))}if(n&&r.applyMatrix4(n),n&&n.determinant()<0&&V0(r),this.keep(t,r),s){const a=r.clone().applyMatrix4(new oe().makeScale(-1,1,1));V0(a),this.keep(t,a)}return this}set(t,e,n,s=[0,0,0],o=!1,r){const a=new oe().makeRotationFromEuler(new zn(...s)).setPosition(...n);return this.add(t,e,a,o,r)}panel(t,e,n,{holes:s=[],step:o=[.08,.08],side:r=1,isMirrored:a=!1,tint:c}={}){const l=y=>y.map(([M,x])=>new gt(M,x)),u=l(n),h=s.map(l);Jn.isClockWise(u)&&u.reverse();for(const y of h)Jn.isClockWise(y)||y.reverse();const d=[...u,...h.flat()],f=[],g=[],v=[],p=new Map,m=([y,M])=>{const x=`${y.toFixed(5)},${M.toFixed(5)}`;let b=p.get(x);return b||p.set(x,b={p:e(y,M),n:Mh(e,y,M).multiplyScalar(r)}),b};for(const y of Jn.triangulateShape(u,h)){const M=y.map(w=>[d[w].x,d[w].y]),x=[0,1].map(w=>Math.floor(Math.min(...M.map(L=>L[w]))/o[w]+1e-6)),b=[0,1].map(w=>Math.ceil(Math.max(...M.map(L=>L[w]))/o[w]-1e-6));for(let w=x[0];w<b[0];w++){const L=da(da(M,0,w*o[0],1),0,(w+1)*o[0],-1);if(!(L.length<3))for(let E=x[1];E<b[1];E++){const _=da(da(L,1,E*o[1],1),1,(E+1)*o[1],-1);for(let S=1;S<_.length-1;S++){const C=r>0?[_[0],_[S],_[S+1]]:[_[0],_[S+1],_[S]];for(const D of C){const{p:z,n:U}=m(D);f.push(z.x,z.y,z.z),g.push(U.x,U.y,U.z),v.push(...c?c(...D):[0,0])}}}}}return this.put(t,f,g,v),a&&this.mirror(t,f,g,v),this}mirror(t,e,n,s){const[o,r,a]=[[],[],[]];for(let c=0;c<e.length/3;c+=3)for(const l of[c,c+2,c+1])o.push(-e[l*3],e[l*3+1],e[l*3+2]),r.push(-n[l*3],n[l*3+1],n[l*3+2]),a.push(s[l*2],s[l*2+1]);this.put(t,o,r,a)}band(t,e,n,s,o=!1,r=[0,0]){const[a,c,l]=[[],[],[]],u=e.slice(1).map((d,f)=>{const g=e[f+1].clone().sub(e[f]).cross(n[f].clone().sub(e[f])).normalize();return g.dot(s.clone().sub(e[f]))<0?g.negate():g}),h=e.map((d,f)=>{const[g,v]=[u[Math.max(0,f-1)],u[Math.min(u.length-1,f)]];return[g,v].map((p,m)=>g.dot(v)>.6?g.clone().add(v).normalize():[g,v][m]??p)});for(let d=0;d<e.length-1;d++){const f=[[e[d],h[d][1]],[e[d+1],h[d+1][0]],[n[d+1],h[d+1][0]],[n[d],h[d][1]]],v=e[d+1].clone().sub(e[d]).cross(n[d+1].clone().sub(e[d])).dot(u[d])>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(const p of v)a.push(...f[p][0].toArray()),c.push(...f[p][1].toArray()),l.push(...r)}return this.put(t,a,c,l),o&&this.mirror(t,a,c,l),this}lip(t,e,n,s,o,{isClosed:r=!0,isMirrored:a=!1,uv:c}={}){const l=jl(n,.05,r);r&&l.push(l[0]);const u=Le(e,o,-s),h=l.map(([f,g])=>e(f,g)),d=h.reduce((f,g)=>f.add(g),new R).divideScalar(h.length);return this.band(t,h,l.map(([f,g])=>u(f,g)),d,a,c)}line(t,e,n,s,o,r=!1,a=.0012){const c=jl(n,.05),l=Le(e,o,a),u=v=>c.map(([p,m],y)=>{const[M,x]=[c[Math.max(0,y-1)],c[Math.min(c.length-1,y+1)]],b=Math.hypot(x[0]-M[0],x[1]-M[1])||1;return l(p-(x[1]-M[1])/b*s*v/2,m+(x[0]-M[0])/b*s*v/2)}),[h,d]=[u(1),u(-1)],[f,g]=c[c.length>>1];return this.band(t,h,d,Le(e,o,5)(f,g),r)}bar(t,e,n,s=!1,{sides:o=8,isClosed:r=!1,uv:a,isSharp:c=!1}={}){let l=new _s(e,r,"centripetal");if(c){const h=new vd;for(let d=1;d<e.length;d++)h.add(new fd(e[d-1],e[d]));l=h}const u=e.length===2?1:Math.min(140,e.length*(c?2:6));return this.add(t,new To(l,u,n,o,r),void 0,s,a)}build(t=!0){const e=new Ht;for(const[n,s]of this.own){const o=new Z(Sd(s),n);for(const r of s)r.dispose();o.castShadow=t&&!n.transparent,o.receiveShadow=!n.transparent,o.renderOrder=n.transparent?2:0,e.add(o)}return this.own.clear(),e}}function V0(i){for(const t of Object.values(i.attributes)){const{array:e,itemSize:n}=t;for(let s=0;s<t.count;s+=3)for(let o=0;o<n;o++){const[r,a]=[(s+1)*n+o,(s+2)*n+o];[e[r],e[a]]=[e[a],e[r]]}}}const pa=i=>typeof i=="number"?()=>i:i;class ai{constructor(t){this.own=t,this.wide=pa(t.wide),this.front=pa(t.front),this.back=pa(t.back),this.top=pa(t.top),this.from=this.front(t.base)+t.corner,this.till=this.back(t.base)-t.corner}wide;front;back;top;from;till;end(t,e){const{corner:n,base:s}=this.own,o=this.wide(s)-n,r=n*Math.PI/2+o-e;return t<0?this.from-r:this.till+r}rim(t){const{shoulder:e}=this.own;return this.top(t)-e+e*Math.PI/2}shaped(t,e,n){const{bow:s=0,tail:o=0,barrel:r=0,base:a}=this.own,[c,l]=[this.front(a),this.back(a)],u=Math.min(1,Math.abs(t)/this.wide(a))**2,h=f=>ua(f,0,1)**2*(3-2*ua(f,0,1)),d=(l-c)/2;return new R(t*(1-r*((n-c-d)/d)**2),e,n+s*u*h(1-(n-c)/d)-o*u*h(1-(l-n)/d))}wall=(t,e)=>{const{corner:n,shoulder:s,base:o}=this.own,r=ua(t,this.from-n,this.till+n),a=this.top(r);let[c,l]=[e,0];if(e>a-s){const b=(e-a+s)/s;c=a-s+s*Math.sin(b),l=s*(1-Math.cos(b))}const u=this.wide(c),[h,d]=[this.front(c)+n,this.back(c)-n],f=u-n,g=n-l,v=n*Math.PI/2;if(t>=this.from&&t<=this.till){const b=(t-this.from)/(this.till-this.from);return this.shaped(u-l,c,h+(d-h)*b)}const p=t<this.from,m=p?this.from-t:t-this.till,[y,M]=p?[h,-1]:[d,1];if(m<v){const b=m/n;return this.shaped(f+g*Math.cos(b),c,y+M*g*Math.sin(b))}const x=(this.wide(o)-n-(m-v))*(f/(this.wide(o)-n));return this.shaped(x,c,y+M*g)};lid=(t,e)=>{const{corner:n,shoulder:s,crown:o=0}=this.own,r=this.top(e),[a,c]=[this.front(r),this.back(r)],l=Math.max(0,a+n-e,e-c+n),u=Math.max(0,n-s),h=this.wide(r)-n+Math.sqrt(Math.max(0,u*u-l*l)),d=ua(Math.min(e-a-s,c-s-e)/.35,0,1);return this.shaped(t*h,r+o*(1-t*t)*d*(2-d),e)};lidEnds(){const{shoulder:t}=this.own,e=(n,s)=>{let o=n(this.top(n(this.own.base)))+s*t;for(let r=0;r<4;r++)o=n(this.top(o))+s*t;return o};return[e(this.front,1),e(this.back,-1)]}}const ot=(i,t,e)=>new R(i,t,e),Qt=(i,t,e,n=.02)=>new n5(i,t,e,2,Math.min(n,i/2.1,t/2.1,e/2.1)),br=(i,t,e=24,n=i)=>new jt(i,n,t,e).rotateZ(-Math.PI/2),wi=(i,t=64)=>new Cr(i.map(([e,n])=>new gt(n,e)),t).rotateZ(-Math.PI/2);function _h(i,{radius:t,wide:e,rim:n,style:s,lugs:o,deep:r,paint:a}){const c=new Ya,l=e/2,u=t-r,h=[[l*.72,n*.985],[l*.86,n*1.03],[l*.99,n+(u-n)*.32],[l*1.02,n+(u-n)*.52],[l*.99,n+(u-n)*.76],[l*.9,u*.975],[l*.76,u]];c.add(i.rubber,wi([...h.map(([b,w])=>[-b,w]),...[...h].reverse()],72));for(const[b,w]of[[.2,.004],[.62,.005]]){const L=n+(u-n)*b;c.set(i.rubber,new Ze(L,w*t*3,5,72).rotateY(Math.PI/2),[l*(b<.4?.95:1.01),0,0])}const d=Math.PI*2/o,f=d*t,g=(b,w,L,E,_=0)=>{const S=new oe().makeRotationX(L).multiply(new oe().makeTranslation(w,E,0)).multiply(new oe().makeRotationY(_));c.add(i.rubber,b,S)},v=new ge(e*.23,r*2,f*.62),p=new ge(e*.24,r*2,f*.56),m=new ge(e*.05,t*.1,f*.5);for(let b=0;b<o;b++){const w=b*d;for(const L of[-1,1])g(v,L*e*.135,w+(L>0?d/2:0),u,L*.35),g(p,L*e*.375,w+(L>0?0:d/2),u-r*.25,-L*.12),g(m,L*l*.945,w+(L>0?0:d/2),u*.945,0)}const y=l*.8;c.add(a,wi([[-y,n*.99],[-y,n*.93],[-y*.6,n*.86],[y*.55,n*.86],[y*.86,n*.92],[y,n*.93],[y*1.02,n*1],[y*.9,n*1.02]].reverse(),64)),c.add(i.dark,wi([[-y*.5,n*.855],[-y*.5,.001]],32)),c.add(i.steel,wi([[y*.02,n*.72],[y*.12,n*.72],[y*.12,n*.4],[y*.2,n*.38],[y*.2,.001]],48));const M=new jt(n*.05,n*.055,n*.1,6).rotateZ(-Math.PI/2),x=(b,w,L,E=i.chrome)=>{for(let _=0;_<b;_++){const S=(_+.5)/b*Math.PI*2;c.set(E,M,[L,Math.cos(S)*w,Math.sin(S)*w])}};if(s==="cast"){const b=y*.72;for(let w=0;w<8;w++){const L=new Pr;L.moveTo(-n*.1,n*.2),L.lineTo(n*.1,n*.2),L.quadraticCurveTo(n*.075,n*.6,n*.17,n*.9),L.lineTo(-n*.17,n*.9),L.quadraticCurveTo(-n*.075,n*.6,-n*.1,n*.2);const E=new Xa(L,{depth:.022,bevelSize:.006,bevelThickness:.008,bevelSegments:2,curveSegments:6});c.set(a,E.rotateY(Math.PI/2).rotateX(w/8*Math.PI*2),[b-.024,0,0])}c.add(a,wi([[b-.03,n*.34],[b+.004,n*.33],[b+.012,n*.29],[b+.004,n*.16],[b+.004,.001]],40)),x(4,n*.23,b+.014),c.add(i.trim,wi([[b,n*.13],[b+.03,n*.12],[b+.036,n*.09],[b+.036,.001]],28))}else{const b=s==="truck",w=b?8:6,L=b?y*.1:y*.5,E=D=>L+(b?-.3:.32)*y*Math.sin(Math.min(1,D/(n*.86))*Math.PI)**2,_=(D,z)=>ot(E(Math.hypot(D,z)),z,D),S=(D,z,U=0,O=0,H=1)=>Array.from({length:z},(K,F)=>{const rt=F/z*Math.PI*2;return[U+Math.cos(rt)*D*H,O+Math.sin(rt)*D]}),C=Array.from({length:w},(D,z)=>{const U=z/w*Math.PI*2,O=n*.63;return S(n*(b?.1:.115),16,Math.sin(U)*O,Math.cos(U)*O)});c.panel(a,_,S(n*.88,48),{holes:C,step:[n*.15,n*.15],side:-1});for(const D of C)c.lip(a,_,D,.02,-1);if(b){x(10,n*.43,L+.02,i.steel),c.add(a,wi([[L,n*.3],[L+.13,n*.27],[L+.17,n*.22],[L+.17,.001]],36));for(let D=0;D<8;D++){const z=D/8*Math.PI*2;c.set(i.steel,new jt(.012,.012,.02,6).rotateZ(Math.PI/2),[L+.175,Math.cos(z)*n*.17,Math.sin(z)*n*.17])}}else x(5,n*.36,E(n*.36)+.006),c.add(i.steel,wi([[L,n*.24],[L+.055,n*.21],[L+.07,n*.16],[L+.07,.001]],28)),c.add(i.red,wi([[L+.07,n*.1],[L+.085,n*.08],[L+.085,.001]],16))}return c.build()}function hi(i,t,e,n,s=0){const o=Mh(i,t,e).multiplyScalar(n),r=ot(0,1,0).cross(o).normalize(),a=o.clone().cross(r);return new oe().makeBasis(r,a,o).setPosition(i(t,e).addScaledVector(o,s))}function go(i,t,e,n,{isYellow:s=!1,isMirrored:o=!1,housing:r=0,guard:a=!1,ring:c=t.chrome}={}){const l=(d,f)=>i.add(d,f,e,o),u=(d,f=36)=>new Cr(d.map(([g,v])=>new gt(g,v)),f).rotateX(Math.PI/2);l(t.bowl,u([[n*.18,-n*.62],[n*.5,-n*.5],[n*.8,-n*.24],[n*.95,0]])),l(t.bulb,new _e(n*.17,14,10).translate(0,0,-n*.42)),l(c,new Ze(n,n*.09,8,36)),r&&l(t.trim,u([[.001,-r],[n*.55,-r*.96],[n*.95,-r*.6],[n*1.05,0]].reverse()));const h=Array.from({length:7},(d,f)=>[Math.sin(f/6*.9)*n*1.24,(Math.cos(f/6*.9)-Math.cos(.9))*n*.55]);if(l(s?t.yellow:t.lens,u(h.reverse())),a)for(const d of[Math.PI/4,-Math.PI/4])l(t.trim,new jt(n*.045,n*.045,n*2,6).rotateZ(d).translate(0,0,n*.3))}function za(i,t,e,n,s,o,r,a,c=[0,0]){const u=([h,d])=>Array.from({length:29},(f,g)=>{const v=r+(a-r)*g/28;return Le(e,-1,d)(n-Math.cos(v)*h,s+Math.sin(v)*h)});for(let h=0;h<o.length-1;h++){const[d,f]=[u(o[h]),u(o[h+1])],g=o[h][0]===o[h+1][0]||o[h+1][1]>=o[h][1]?ot(0,s-2,n):ot(6,s+5,n);i.band(t,d,f,h===0?ot(d[0].x,s,n):g.y<s?ot(9,s,n):g,!0,c)}}function ka(i,t,e,n,s,o,r){const a=l=>Array.from({length:17},(u,h)=>ot(l,s+Math.sin(h/16*Math.PI)*r,o-Math.cos(h/16*Math.PI)*r));i.band(t.dark,a(e),a(n),ot((e+n)/2,s,o),!0);const c=new is(r,24,0,Math.PI).rotateY(Math.PI/2);i.set(t.dark,c,[e,s,o],[0,0,0],!0)}function wh(i,t,e,n,s,o,r=.22){for(const c of[-1,1]){const l=(h,d,f)=>[c*s+h,e+d,n+f];i.set(t.seat,Qt(.46,.13,.48,.05),l(0,-.05,-.05),[.12,0,0]),i.set(t.seat,Qt(.44,.62,.11,.05),l(0,.3,.24),[r,0,0]);for(const h of[-.21,.21])i.set(t.seat,Qt(.07,.5,.2,.03),l(h,.27,.17),[r,0,0]);i.set(t.seat,Qt(.26,.19,.09,.04),l(0,.66,.31),[r,0,0]),i.set(t.suit,new Qn(.155,.27,5,14).scale(1.12,1,.78),l(0,.27,.12),[r,0,0]);for(const h of[-1,1]){const d=c<0,f=ot(...l(h*.2,.42,.13)),g=ot(...l(h*.27,.2,-.05)),v=d?ot(-s+h*.15,e+.33,o+.2):ot(...l(h*.1,.16,-.25));i.bar(t.suit,[f,g,v],.05),i.set(t.dark,new _e(.05,10,8),[v.x,v.y,v.z]),i.bar(t.suit,[ot(...l(h*.09,.08,.02)),ot(...l(h*.12,.17,-.36)),ot(...l(h*.1,-.15,-.62))],.07),i.set(t.red,Qt(.045,.46,.02,.008),l(h*.08,.3,-.005),[r,0,0])}const u=l(0,.66,.13);i.set(t.helmet,new _e(.145,24,18).scale(.94,1.02,1.1),u),i.set(t.visor,new _e(.149,20,8,Math.PI*1.15,Math.PI*.7,1.2,.62).scale(.95,1.02,1.1),u)}const a=new oe().makeRotationX(-.42).setPosition(-s,e+.33,o+.2);i.add(t.trim,new Ze(.165,.016,8,32),a);for(const c of[0,2.2,-2.2])i.add(t.steel,new ge(.022,.16,.008).translate(0,.08,0).rotateZ(c+Math.PI),a);i.bar(t.trim,[ot(-s,e+.33,o+.2),ot(-s,e+.24,o)],.03)}const Tt=-1;function Na(i,t,e,n,s,{isMirrored:o=!0,deep:r=.018,seal:a=.016,step:c=[.1,.1]}={}){i.lip(e,n,s,r+.012,Tt,{isMirrored:o}),i.panel(t.glass,Le(n,Tt,-r),s,{side:Tt,isMirrored:o,step:c}),i.line(t.trim,n,[...s,s[0],s[1]],a,Tt,o,.004)}function Qi(i,t,e,[n,s],[o,r]){const a=Le(e,Tt,.003),c=u=>(h,d)=>[(u?o-h:h-n)/(o-n),(d-s)/(r-s)];i.panel(t,a,Ye(n,s,o,r),{side:Tt,tint:c(!0)});const l=(u,h)=>a(u,h).multiply(ot(-1,1,1));i.panel(t,l,Ye(n,s,o,r),{side:-Tt,tint:c(!1)})}function ji(i,t,e,n,s,o=[0,0,0]){i.set(t,new Pe(e,n),s,o)}const ys='"Arial Narrow", Arial, "Helvetica Neue", sans-serif',pr=(i,t,e)=>yh(i,.52,.5,(n,s,o)=>{n.fillStyle="#f7f7f2",n.beginPath(),n.roundRect(4,4,s-8,o-8,26),n.fill(),n.fillStyle=e,n.beginPath(),n.roundRect(4,4,s-8,o*.25,[26,26,0,0]),n.fill(),n.fillStyle="#ffffff",n.font=`800 ${o*.125}px ${ys}`,n.fillText("ТЫВА РАЛЛИ",s/2,o*.145,s*.86),n.fillStyle="#101214",n.font=`900 ${o*.6}px ${ys}`,n.fillText(t,s/2,o*.62,s*.9),n.fillStyle="#5a5f66",n.font=`700 ${o*.075}px ${ys}`,n.fillText("ДОРОГА КОЧЕВНИКА",s/2,o*.925,s*.8)}),Ao=(i,t)=>yh(i,.52,.112,(e,n,s)=>{e.fillStyle="#fafafa",e.fillRect(0,0,n,s),e.strokeStyle="#101214",e.lineWidth=5,e.strokeRect(5,5,n-10,s-10),e.beginPath(),e.moveTo(n*.75,5),e.lineTo(n*.75,s-5),e.stroke(),e.fillStyle="#101214",e.font=`700 ${s*.82}px ${ys}`,e.fillText(t,n*.385,s*.55,n*.66),e.font=`700 ${s*.58}px ${ys}`,e.fillText("17",n*.872,s*.38),e.font=`700 ${s*.24}px ${ys}`,e.fillText("RUS",n*.872,s*.8)}),vo=(i,t,e,n,s,o=900,r="")=>yh(i,e,n,(a,c,l)=>{a.fillStyle=s,a.font=`${r} ${o} ${l*.86}px ${ys}`,a.fillText(t,c/2,l*.54,c*.96)});function bh(i,t,e,n,s,o,r=.14){i.add(e,Qt(r*1.05,.034,.006,.003),hi(n,s,o,Tt,.001),!0),i.add(t,Qt(r,.022,.018,.008),hi(n,s,o,Tt,.03),!0);for(const a of[-.42,.42])i.add(t,Qt(.018,.02,.03,.006).translate(a*r,0,0),hi(n,s,o,Tt,.014),!0)}function Td(i,t,e,n,s,o,r,a){const c=[n.x+s,n.y+o,n.z];i.bar(t.trim,[n,ot(n.x+s*.5,n.y+o*.55,n.z),ot(n.x+s,n.y+o,n.z)],.011,!0),i.set(e,Qt(r,a,.055,.025),c,[0,-.12,0],!0),i.set(t.chrome,new Pe(r*.86,a*.86),[c[0],c[1],c[2]+.03],[0,-.12,0],!0)}function Sh(i,t,e,n,s){const o=Le(e,Tt,.02),[r,a]=[o(...n),o(...s)];i.bar(t.trim,[r,r.clone().lerp(a,.6)],.007);const c=jl([[n[0]+(s[0]-n[0])*.25,n[1]+(s[1]-n[1])*.25],s],.1).map(([l,u])=>Le(e,Tt,.012)(l,u));i.bar(t.trim,c,.006,!1,{sides:5})}function Ro(i,t,e,n,s,o,r){i.set(t,new ge(o,r,.012),[e,n-r/2,s],[.06,0,0],!0)}const ei=.62,to=-1.85,bi=1.95,Qo="#1546b0",W0="#f2f4f5",s5="#43b4e6",X0=(i,t,e,n,s=24)=>{const o=Math.asin((n-t)/e);return Array.from({length:s+1},(r,a)=>{const c=o+(Math.PI-2*o)*a/s;return[i-Math.cos(c)*e,t+Math.sin(c)*e]})};function o5(i){const e=xh(1.8),[n,s,o]=[-3.4,7.2,3.2],r=(T,B)=>[(T-n)/s,B/o],a=Eo(1.8,2048,910,T=>{const[B,j]=[T.canvas.width,T.canvas.height];T.fillStyle=Qo,T.fillRect(0,0,B,j);const _t=(Dt,Ct)=>[(Dt-n)/s*B,(1-Ct/o)*j],bt=(Dt,Ct,I,A)=>{T.fillStyle=Dt,T.beginPath();const J=dt=>Array.from({length:61},(xt,pt)=>{const qt=n+pt/60*s,Pt=Math.min(1,Math.max(0,(qt+1.6)/4.6));return _t(qt,Ct+dt*(.55+.45*Pt)+I*Pt*Pt*(3-2*Pt))});[...J(0),...J(A).reverse()].forEach((dt,xt)=>T[xt?"lineTo":"moveTo"](...dt)),T.fill()};T.fillStyle="#0f3688",T.beginPath(),[[-.7,2.24],[.1,2.42],[.7,2.72],[.95,2.6],[1.4,2.92],[1.8,2.66],[2.1,2.78],[2.5,2.6],[3.6,2.86],[3.6,2.4],[.9,2.2]].forEach((Dt,Ct)=>T[Ct?"lineTo":"moveTo"](..._t(...Dt))),T.fill(),bt(W0,1.52,.62,.36),bt(s5,1.42,.56,.1),bt("#f2b21c",1.36,.52,.035)}),c=T=>Eo(1.8,8,8,B=>{B.fillStyle=T,B.fillRect(0,0,8,8)}),[l,u]=[c(Qo),c(W0)],h=new Ya,[d,f,g,v]=[-3,-1,1.12,2.92],p=new ai({wide:T=>1.2-Math.max(0,T-1.9)*.085,front:T=>d+Math.max(0,T-1.86)*.2+Math.max(0,1.4-T)*.06,back:f,corner:.13,top:v,shoulder:.13,base:1.5,crown:.05,bow:.05}),m=T=>p.end(-1,T),y=.78,[M,x]=[1.92,2.68],b=ze([[m(0),M],[m(1.06),M],[m(1.06),x],[m(0),x]],[0,.07,.07,0]),w=ze([[-2.68,M+.02],[-1.56,M+.02],[-1.56,x],[-2.68,x]],[.05,.06,.08,.06]),L=ze([[m(0),1.3],[m(.62),1.3],[m(.62),1.6],[m(0),1.6]],[0,.03,.03,0]),E=T=>T.map(([B,j])=>[Math.max(B,m(0)+.003),j]);h.panel(a,p.wall,[[m(0),g],[d+.14,g],...X0(to,ei,y,g).filter(([T])=>T>d+.16&&T<f-.02),[p.end(1,0),g],[p.end(1,0),p.rim(0)],[m(0),p.rim(0)]],{holes:[E(b),w,E(L)],side:Tt,isMirrored:!0,step:[.1,.1],tint:r});const[_,S]=p.lidEnds();h.panel(l,p.lid,Ye(-1,_,1,S),{side:Tt,step:[.12,.14]}),Na(h,e,l,p.wall,w,{seal:.03,deep:.025});const C=(T,B,j)=>{h.lip(l,p.wall,T,j+.02,Tt,{isMirrored:!0,isClosed:!1}),h.line(e.trim,p.wall,T,.035,Tt,!0,.006),h.panel(B,Le(p.wall,Tt,-j),T,{side:Tt,isMirrored:!0})};C(b,e.glass,.02),h.panel(e.trim,Le(p.wall,Tt,.008),ze([[m(0),1.66],[m(.98),1.66],[m(.98),1.86],[m(0),1.86]],[0,.03,.03,0]),{side:Tt,isMirrored:!0}),C(L,e.dark,.07);for(let T=0;T<6;T++)h.set(e.chrome,Qt(1.22,.014,.04,.005),[0,1.33+T*.048,d+.035]);for(const T of[-.31,0,.31])h.set(e.trim,Qt(.02,.29,.03,.005),[T,1.45,d+.055]);ji(h,vo(1.8,"КАМАЗ",.9,.15,"#f4f6f8"),.86,.143,[0,1.76,d-.016],[0,Math.PI,0]);const D=(T,B=p.wall,j=.014)=>h.line(e.gap,B,T,j,Tt,!0);D(ze([[-2.76,1.2],[-2.76,x+.06],[-1.48,x+.06],[-1.48,1.32]],[0,.08,.08,0])),D([[m(0),1.63],[m(1.03),1.63],[m(1.03),1.2]]),bh(h,e.trim,e.gap,p.wall,-1.6,1.78,.2),h.bar(e.chrome,[Le(p.wall,Tt,.01)(-1.4,1.75),Le(p.wall,Tt,.06)(-1.4,1.8),Le(p.wall,Tt,.06)(-1.4,2.4),Le(p.wall,Tt,.01)(-1.4,2.45)],.014,!0);for(const T of[.84,.28])Sh(h,e,p.wall,[m(T),M-.02],[m(T-.42<0?.02:T-.42),M+.2]);za(h,e.trim,p.wall,to,ei,[[y+.09,.002],[y+.075,.06],[y+.01,.1],[y-.02,.1],[y-.022,-.05]],.66,Math.PI-.66),ka(h,e,.62,1.18,ei,to,y-.002);const z=new St({color:1053463,roughness:.2,transparent:!0,opacity:.85,side:Ke}),U=Array.from({length:13},(T,B)=>-1.02+B/12*2.04);h.band(z,U.map(T=>ot(T,2.8,d+.24+T*T*.05)),U.map(T=>ot(T,2.67,d-.05+T*T*.05)),ot(0,6,-6)),h.bar(e.trim,[ot(-.95,3,d+.4),ot(.95,3,d+.4)],.022);for(const T of[.17,.5,.83])go(h,e,new oe().makeRotationY(Math.PI).setPosition(T,3.13,d+.36),.125,{housing:.12,ring:e.trim,isMirrored:!0}),h.bar(e.trim,[ot(T,3,d+.4),ot(T,2.93,d+.44)],.016,!0);for(const T of[-1.02,1.02])h.set(e.amber,new jt(.045,.06,.12,18),[T,3,-1.4]);h.bar(e.trim,[ot(1.17,2.6,-2.74),ot(1.42,2.62,-2.84),ot(1.42,2,-2.84),ot(1.18,1.94,-2.76)],.016,!0),h.set(e.trim,Qt(.22,.42,.09,.04),[1.43,2.35,-2.84],[0,-.1,0],!0),h.set(e.chrome,new Pe(.18,.37),[1.43,2.35,-2.792],[0,-.1,0],!0),h.set(e.trim,Qt(2.1,.3,.4,.1),[0,1.82,-2.64]),h.set(e.dark,new Pe(2.3,1.9),[0,1.42,-2],[-Math.PI/2,0,0]),wh(h,e,1.68,-1.72,.62,-2.42),h.bar(e.cage,[ot(-1.05,1.4,-1.25),ot(-1.05,2.4,-1.25),ot(-.95,2.78,-1.25),ot(.95,2.78,-1.25),ot(1.05,2.4,-1.25),ot(1.05,1.4,-1.25)],.028);const O=new ai({wide:1.23,front:T=>d-.12+(T<.75?(.75-T)*.7:0),back:0,corner:.17,top:1.1,shoulder:.05,base:.9,bow:.05}),H=T=>O.end(-1,T),K=[.94,.68].map(T=>Ld(H(T),.89,.112,30)),F=ze([[H(0),.78],[H(.46),.78],[H(.46),.98],[H(0),.98]],[0,.03,.03,0]),rt=O.rim(0);h.panel(u,O.wall,[[H(0),.55],[d+.28,.55],[d+.3,.8],[d+.42,1],[d+.42,rt],[H(0),rt]],{holes:[...K,F.map(([T,B])=>[Math.max(T,H(0)+.003),B])],side:Tt,isMirrored:!0,step:[.07,.07]}),h.panel(u,O.lid,Ye(-1,O.lidEnds()[0],1,d+.42),{side:Tt,step:[.1,.1]}),h.lip(u,O.wall,F.slice(1,-1),.06,Tt,{isMirrored:!0,isClosed:!1}),h.set(e.dark,new Pe(2,.42),[0,.86,d+.03],[0,Math.PI,0]);for(let T=0;T<4;T++)h.set(e.steel,Qt(.94,.014,.02,.004),[0,.81+T*.05,d-.05]);for(const T of[.94,.68])go(h,e,hi(O.wall,H(T),.89,Tt,.004),.108,{isMirrored:!0});h.panel(e.amber,Le(O.wall,Tt,.006),Ye(H(1)+.14,.82,H(1)+.3,.95,.02),{side:Tt,isMirrored:!0,step:[.04,.05]});for(const T of[-.35,.35])h.set(e.red,new Ze(.06,.02,8,20),[T,.64,d-.11]);h.set(e.steel,Qt(1.5,.02,.7,.008),[0,.6,d+.33],[.32,0,0]);for(const T of[-.42,.42])h.set(e.frame,Qt(.09,.26,6,.015),[T,.98,.12]);for(const T of[-.9,.2,1.2,2.7])h.set(e.frame,Qt(.8,.16,.1,.01),[0,.98,T]);h.set(e.steel,Qt(.58,.58,1.35,.1),[.86,.86,.32]);for(const T of[-.08,.72])h.set(e.trim,Qt(.6,.6,.05,.1),[.86,.86,T]);h.set(e.trim,new jt(.06,.06,.05,18),[1,1.17,.5]),h.set(e.trim,Qt(.5,.5,.62,.04),[-.86,.9,0]);for(const T of[.76,1.02])h.set(e.steel,new Qn(.12,.42,6,18).rotateX(Math.PI/2),[-.92,T,.72]);for(const T of[to,bi]){h.set(e.frame,br(.09,1.8),[0,ei,T]),h.set(e.frame,new _e(.24,20,14),[0,ei,T]);for(let B=0;B<5;B++)h.bar(e.frame,[ot(.52,.98-B*.022,T-.72+B*.1),ot(.52,.76-B*.012,T),ot(.52,.98-B*.022,T+.72-B*.1)],.018,!0,{sides:6});for(const B of[-.2,.2])h.bar(e.red,[ot(.66,.6,T+B),ot(.6,1.25,T+B*1.3)],.05,!0,{sides:14})}h.bar(e.frame,[ot(0,.8,-1.4),ot(0,.66,1.8)],.05);for(const T of[.62,.9])h.set(e.steel,Qt(.24,.03,.34,.01),[1.08,T,-.86],[0,0,0],!0);h.bar(e.trim,[ot(1.12,.62,-.7),ot(1.12,1.1,-.7)],.02,!0);const Q={radius:ei,wide:.4,rim:.3,style:"truck",lugs:22,deep:.034,paint:new St({color:15132906,roughness:.4,metalness:.15})};h.bar(e.chrome,[ot(-1.06,1.05,-.78),ot(-1.06,1.5,-.78),ot(-1.06,3.05,-.78),ot(-1.09,3.2,-.7)],.075,!1,{sides:20}),h.set(e.steel,new jt(.105,.105,1,24,1,!0),[-1.06,2.05,-.78]);for(let T=0;T<9;T++)h.set(e.gap,Qt(.09,.03,.012,.005),[-1.06,1.68+T*.092,-.887]);h.bar(e.trim,[ot(1.04,1.3,-.78),ot(1.04,2.85,-.78)],.1,!1,{sides:18}),h.set(e.trim,Qt(.28,.3,.26,.05),[1.04,2.98,-.78]);for(let T=0;T<4;T++)h.set(e.gap,Qt(.24,.02,.27,.004),[1.04,2.89+T*.055,-.78]);const[ct,Mt,Bt,st]=[-.52,3.3,1.28,3],k=new ai({wide:1.22,front:ct,back:Mt,corner:.07,top:st,shoulder:.07,base:1.6,crown:.02}),ft=.8;h.panel(a,k.wall,[[k.end(-1,0),Bt],...X0(bi,ei,ft,Bt),[k.end(1,0),Bt],[k.end(1,0),k.rim(0)],[k.end(-1,0),k.rim(0)]],{side:Tt,isMirrored:!0,step:[.14,.14],tint:r});const[ut,It]=k.lidEnds();h.panel(l,k.lid,Ye(-1,ut,1,It),{side:Tt,step:[.2,.2]}),h.set(e.frame,new Pe(2.3,Mt-ct-.1),[0,Bt+.01,(ct+Mt)/2],[Math.PI/2,0,0]);const Nt=T=>h.line(e.steel,k.wall,T,.05,Tt,!0,.004);Nt([[k.end(-1,0),Bt+.025],[bi-.5,Bt+.025]]),Nt([[bi+.5,Bt+.025],[k.end(1,0),Bt+.025]]),Nt([[k.end(-1,0),2.93],[k.end(1,0),2.93]]);for(const T of[ct+.11,Mt-.11])Nt([[T,Bt],[T,2.93]]);for(let T=0;T<24;T++){const B=ct+.16+T/23*(Mt-ct-.32);for(const j of[2.93,...Math.abs(B-bi)>.52?[Bt+.025]:[]])h.add(e.chrome,new jt(.009,.01,.008,6).rotateX(Math.PI/2),hi(k.wall,B,j,Tt,.006),!0)}const Et=(T,B,j,_t)=>{D(ze([[T,B],[j,B],[j,_t],[T,_t],[T,B]],[0,.05,.05,.05,0]),k.wall,.012),h.add(e.chrome,Qt(.05,.11,.02,.008),hi(k.wall,(T+j)/2,B+.09,Tt,.012),!0)};Et(-.34,1.36,.92,1.92),Et(2.86,1.36,3.12,2.3),za(h,e.trim,k.wall,bi,ei,[[ft+.08,.002],[ft+.065,.06],[ft+.005,.09],[ft-.02,.09],[ft-.022,-.05]],.9,Math.PI-.9),ka(h,e,.62,1.2,ei,bi,ft-.002),h.bar(e.trim,[ot(-1,3.12,-.3),ot(-1,3.12,3.05),ot(1,3.12,3.05),ot(1,3.12,-.3),ot(-1,3.12,-.3)],.02,!1,{isSharp:!0});for(const T of[-.3,.8,1.9,3.05])h.bar(e.trim,[ot(1,3.12,T),ot(1,2.98,T)],.016,!0);h.set(e.steel,Qt(.9,.16,1.5,.03),[.35,3.1,1.2]),D([[k.end(1,.52),Bt+.06],[k.end(1,.52),2.86],[k.end(1,0),2.86]],k.wall);for(const T of[1.5,2.1,2.7])h.set(e.steel,Qt(.12,.05,.03,.01),[.54,T,Mt+.01]);h.bar(e.chrome,[ot(-.44,1.75,Mt+.04),ot(-.44,2.25,Mt+.04)],.014),h.set(e.trim,Qt(2.3,.14,.1,.03),[0,.86,Mt+.02]);for(const T of[-.42,.42])h.set(e.frame,Qt(.08,.34,.08),[T,1,Mt-.06]);for(const T of[-1,1])h.set(e.trim,Qt(.46,.17,.06,.02),[T*.88,1.07,Mt+.02]),h.set(i,Qt(.2,.12,.05,.015),[T*.96,1.07,Mt+.045]),h.set(e.amber,Qt(.1,.12,.05,.015),[T*.78,1.07,Mt+.045]),h.set(i,Qt(.16,.045,.03,.01),[T*.98,2.82,Mt+.012]);for(const[T,B]of[[1.3,3.36],[1.65,3.36],[2,3.36],[2.35,3.36],[2.7,3.36]])h.bar(e.steel,[ot(.72,T,B+.05),ot(1.06,T,B+.05)],.014);for(const T of[.72,1.06])h.bar(e.steel,[ot(T,1.15,Mt+.11),ot(T,2.95,Mt+.11),ot(T,3.1,Mt-.05)],.018);Ro(h,e.rubber,1.02,.86,to+.8,.4,.52),Ro(h,e.rubber,1.02,1.28,bi+.86,.42,.9),Qi(h,pr(1.8,"491",Qo),p.wall,[-2.5,1.42],[-1.92,1.86]),Qi(h,pr(1.8,"491",Qo),k.wall,[2.02,1.72],[2.72,2.36]),Qi(h,vo(1.8,"ТЫВА РАЛЛИ",2.1,.32,"#ffffff",900,"italic"),k.wall,[-.3,2.42],[1.85,2.76]),ji(h,pr(1.8,"491",Qo),.7,.66,[0,2.45,Mt+.006]),ji(h,Ao(1.8,"Т 491 УВ"),.52,.112,[0,.7,d-.12],[0,Math.PI,0]),ji(h,Ao(1.8,"Т 491 УВ"),.52,.112,[0,.86,Mt+.075]);const Rt=_h(e,Q),et=h.build(),mt=Rt.clone();return mt.rotation.y=Math.PI/2,mt.position.set(0,1.95,-.77),et.add(mt),{body:et,wheel:Rt,track:1.02,front:to,rear:bi,radius:ei,exhaust:ot(-1.12,3.28,-.66),size:1.62}}const Xi=.39,Si=-1.27,tr=1.11,r5=.735,a5="#46592f",Oc="#e9e0c6",q0=(i,t,e,n,s=20)=>{const o=Math.asin((n-t)/e);return Array.from({length:s+1},(r,a)=>{const c=o+(Math.PI-2*o)*a/s;return[i-Math.cos(c)*e,t+Math.sin(c)*e]})};function c5(i){const t=xh(1.15),e=(k,ft)=>[(k+2)/4.2,ft/1.4],n=Eo(1.15,1024,340,k=>{const[ft,ut]=[k.canvas.width,k.canvas.height],It=(et,mt)=>[(et+2)/4.2*ft,(1-mt/1.4)*ut];k.fillStyle=a5,k.fillRect(0,0,ft,ut);const[,Nt]=It(0,1.17),[,Et]=It(0,1.05);k.fillStyle=Oc,k.fillRect(0,Nt,ft,Et-Nt),k.fillStyle="#b4532a",k.fillRect(0,Et+3,ft,4),k.strokeStyle="#b4532a",k.lineWidth=3;const Rt=(Et-Nt)*1.5;for(let et=0;et<ft;et+=Rt){const[mt,T]=[(Nt+Et)/2,(Et-Nt)*.3];k.beginPath(),k.moveTo(et,mt+T),k.lineTo(et,mt-T),k.lineTo(et+Rt*.62,mt-T),k.lineTo(et+Rt*.62,mt+T*.4),k.lineTo(et+Rt*.3,mt+T*.4),k.lineTo(et+Rt*.3,mt-T*.2),k.moveTo(et,mt+T),k.lineTo(et+Rt,mt+T),k.stroke()}}),s=Eo(1.15,8,8,k=>{k.fillStyle=Oc,k.fillRect(0,0,8,8)}),o=new Ya,[r,a]=[.56,1.2],c=new ai({wide:.86,front:-1.74,back:-.5,corner:.09,top:k=>1.02+Math.min(0,(k+1.35)*.22),shoulder:.05,base:.9}),l=new ai({wide:k=>.86-Math.max(0,k-1)*.12,front:-.66,back:2.02,corner:.11,top:a,shoulder:.03,base:.9}),u=.49,h=.64;o.panel(n,c.wall,[...q0(Si,Xi,u,h),[-.56,h],[-.56,c.rim(-.56)],...Array.from({length:14},(k,ft)=>{const ut=-.62-ft/13*1.1;return[ut,c.rim(ut)]}),[c.end(-1,.56),c.rim(-1.74)],[c.end(-1,.56),h]],{side:Tt,isMirrored:!0,step:[.06,.06]});const[d,f]=c.lidEnds();o.panel(n,c.lid,Ye(.62,d,1,f),{side:Tt,isMirrored:!0,step:[.06,.05]});const g=[[-.6,r],...q0(tr,Xi,u,r),[l.end(1,0),r],[l.end(1,0),l.rim(2)],[-.6,l.rim(0)]];o.panel(n,l.wall,g,{side:Tt,isMirrored:!0,step:[.08,.08],tint:e}),o.bar(t.trim,[ot(.9,.47,-.68),ot(.9,.47,.6)],.032,!0,{sides:10});for(const k of[-.5,.42])o.bar(t.trim,[ot(.7,.55,k),ot(.9,.47,k)],.02,!0);o.set(t.frame,Qt(1.66,.1,1.5,.02),[0,.53,0]),o.panel(n,l.lid,Ye(-1,l.lidEnds()[0],1,-.44),{side:Tt,step:[.1,.06]}),o.set(t.dark,new Pe(1.6,.66),[0,.86,-.6]),o.set(n,new Pe(1.6,.64),[0,.87,-.61],[0,Math.PI,0],!1,[0,0]);const v=(k,ft=l.wall)=>o.line(t.gap,ft,k,.011,Tt,!0);v(ze([[-.5,a],[-.5,.62],[.2,.62],[.2,a]],[0,.06,.05,0])),v(ze([[.225,a],[.225,.62],[.56,.62],[.7,.82],[.93,.93],[.93,a]],[0,.05,.05,.1,.05,0])),v([[l.end(1,.7),a],[l.end(1,.7),.64],[l.end(1,0),.64]]);for(const k of[.12,.83])bh(o,t.chrome,t.gap,l.wall,k,1);for(const[k,ft]of[[-.485,.72],[-.485,1.02],[.24,.74],[.24,1.02]])o.add(n,new jt(.014,.014,.09,10),hi(l.wall,k,ft,Tt,.012),!0);for(const[k,ft]of[[-.42,.12],[.3,.62]])o.panel(n,Le(l.wall,Tt,.006),Ye(k,.9,ft,.93,.014),{side:Tt,isMirrored:!0});const p=new ai({wide:.6,front:-1.78,back:-.52,corner:.08,top:k=>1.2+(k+1.78)*.045,shoulder:.055,base:.9,crown:.035,bow:.03}),m=p.end(-1,0),y=k=>Ye(p.end(-1,k)-.018,.78,p.end(-1,k)+.018,1.03,.017),M=[.052,.156,.26].map(y),x=[p.end(-1,.44),.95],b=Ld(...x,.108,36);o.panel(n,p.wall,[[m,.6],[-.56,.6],...Array.from({length:10},(k,ft)=>[-.56-ft/9*1.2,p.rim(-.56-ft/9*1.2)]),[m,p.rim(-1.78)]],{holes:[...M,b],side:Tt,isMirrored:!0,step:[.05,.06]});for(const k of M)o.lip(n,p.wall,k,.03,Tt,{isMirrored:!0});o.set(t.dark,new Pe(.72,.36),[0,.9,-1.73],[0,Math.PI,0]);for(let k=0;k<9;k++)o.set(t.steel,Qt(.66,.012,.012,.003),[0,.78+k*.031,-1.738]);go(o,t,hi(p.wall,...x,Tt,.006),.104,{isMirrored:!0});const[w,L]=p.lidEnds();o.panel(n,p.lid,Ye(-1,w,1,L),{side:Tt,step:[.1,.08]}),o.line(t.gap,p.wall,[[-.6,1.1],[-1.66,1.1]],.011,Tt,!0),v([[m,1.1],[p.end(-1,.53),1.1]],p.wall);for(const k of[-.5,.5])o.panel(n,Le(p.lid,Tt,.012),Ye(k-.06,-1.55,k+.06,-.72,.05),{side:Tt,step:[.05,.1]});for(const k of[-1.45,-.85])o.add(t.chrome,Qt(.03,.12,.018,.006),hi(p.wall,k,1.11,Tt,.012),!0);const E=c.top(-1.62);o.set(t.trim,new jt(.046,.052,.03,20),[.74,E+.012,-1.62],[0,0,0],!0),o.set(t.amber,new _e(.042,18,10,0,Math.PI*2,0,Math.PI/2),[.74,E+.026,-1.62],[0,0,0],!0);for(const k of[Si,tr])za(o,t.trim,k===Si?c.wall:l.wall,k,Xi,[[u+.055,.002],[u+.045,.05],[u+.012,.085],[u-.012,.085],[u-.015,0]],k===Si?.52:.36,k===Si?Math.PI-.55:Math.PI-.36),ka(o,t,.5,.855,Xi,k,u-.002);const _=new ai({wide:k=>.835-(k-a)*.09,front:k=>-.62+(k-a)*.3,back:k=>2-(k-a)*.06,corner:.09,top:1.95,shoulder:.09,base:a,crown:.03}),[S,C]=[1.265,1.8],D=.835,z=[ze([[-.47,S],[.17,S],[.17,C],[-.47,C]],.05),ze([[.27,S],[.9,S],[.9,C],[.27,C]],.05),ze([[1.02,S+.02],[1.78,S+.02],[1.78,C],[1.02,C]],.07)],U=ze([[_.end(-1,.02),S],[_.end(-1,D-.1),S],[_.end(-1,D-.1),C+.02],[_.end(-1,.02),C+.02]],[.03,.05,.05,.03]),O=ze([[_.end(1,0),S+.05],[_.end(1,.6),S+.05],[_.end(1,.6),C],[_.end(1,0),C]],[0,.07,.07,0]);o.panel(s,_.wall,[[_.end(-1,0),a-.01],[_.end(1,0),a-.01],[_.end(1,0),_.rim(0)],[_.end(-1,0),_.rim(0)]],{holes:[...z,U,O.map(([k,ft])=>[Math.min(k,_.end(1,.004)),ft])],side:Tt,isMirrored:!0,step:[.07,.07]});for(const k of[...z,U])Na(o,t,s,_.wall,k);Na(o,t,s,_.wall,O,{seal:.002});const[H,K]=_.lidEnds();o.panel(s,_.lid,Ye(-1,H,1,K),{side:Tt,step:[.12,.12]}),o.line(t.trim,_.wall,[[_.end(-1,0),a+.012],[_.end(1,0),a+.012]],.024,Tt,!0,.004),v([[.225,a],[.225,C+.05],[-.52,C+.05],[-.52,a]],_.wall),v([[.225,C+.05],[.945,C+.05],[.945,a]],_.wall),o.bar(s,Array.from({length:9},(k,ft)=>Le(_.wall,Tt,.012)(-.5+ft*.3,1.86)),.012,!0,{sides:6}),Sh(o,t,_.wall,[_.end(-1,.42),S-.01],[_.end(-1,.1),S+.13]),o.set(t.trim,Qt(1.5,.2,.26,.06),[0,1.16,-.42]),wh(o,t,.98,.22,.36,-.36),o.set(t.dark,new Pe(1.6,2.5),[0,.7,.7],[-Math.PI/2,0,0]);for(const k of[.6,1.5])o.bar(t.cage,[ot(-.72,.8,k),ot(-.72,1.55,k),ot(-.62,1.84,k),ot(.62,1.84,k),ot(.72,1.55,k),ot(.72,.8,k)],.02);o.bar(t.cage,[ot(-.7,.9,.6),ot(.62,1.8,.6)],.018),o.set(t.trim,Qt(1.66,.13,.1,.03),[0,.6,-1.9]),o.bar(t.trim,[ot(-.42,.62,-1.93),ot(-.42,.98,-1.95),ot(-.34,1.05,-1.95),ot(.34,1.05,-1.95),ot(.42,.98,-1.95),ot(.42,.62,-1.93)],.026,!1,{sides:10}),o.set(t.steel,br(.05,.36),[0,.7,-1.86]);for(const k of[-.2,.2])o.set(t.frame,Qt(.05,.16,.14),[k,.71,-1.86]);o.set(t.red,new Ze(.04,.013,8,18),[.6,.6,-1.97],[0,0,0],!0);for(const k of[-.62,.62])go(o,t,new oe().makeRotationY(Math.PI).setPosition(k,.745,-1.9),.075,{isYellow:!0,housing:.08,ring:t.trim});o.set(t.trim,Qt(1.7,.12,.09,.03),[0,.58,2.1]);for(const k of[-.45,.45])o.set(t.frame,Qt(.09,.12,3.7,.01),[k,.5,.08]);for(const k of[Si,tr])o.set(t.frame,br(.04,1.3),[0,Xi,k]),o.set(t.frame,new _e(.14,18,12).scale(1.05,1,.9),[k===Si?.18:0,Xi,k]),o.bar(t.frame,[ot(.47,.47,k-.5),ot(.5,.36,k),ot(.47,.47,k+.5)],.028,!0),o.bar(t.red,[ot(.52,.42,k+.1),ot(.5,.78,k+.16)],.03,!0);o.bar(t.steel,[ot(-.3,.42,-.6),ot(-.3,.4,.4),ot(-.62,.42,1.68),ot(-.66,.42,2.12)],.026),Ro(o,t.rubber,.76,.6,Si+.52,.27,.36),Ro(o,t.rubber,.76,.58,tr+.53,.27,.36),o.set(t.trim,new jt(.1,.1,.12,16).rotateX(Math.PI/2),[.16,1,2.07]);for(const[k,ft]of[[.95,i],[.86,t.amber]])o.set(t.chrome,new jt(.047,.047,.02,24).rotateX(Math.PI/2),[.74,k,2.025],[0,0,0],!0),o.set(ft,new _e(.042,18,8,0,Math.PI*2,0,Math.PI/2).scale(1,.6,1).rotateX(Math.PI/2),[.74,k,2.034],[0,0,0],!0);const F=2.09,rt=k=>[ot(-.66,k,-.12),ot(.66,k,-.12),ot(.66,k,1.72),ot(-.66,k,1.72),ot(-.66,k,-.12)];o.bar(t.trim,rt(F),.015,!1,{isSharp:!0}),o.bar(t.trim,rt(F+.12),.015,!1,{isSharp:!0});for(let k=0;k<=4;k++){const ft=-.12+k*.46;o.bar(t.trim,[ot(.66,F+.12,ft),ot(.68,F,ft),ot(.775,1.87,ft)],.012,!0),o.bar(t.trim,[ot(-.66,F,ft),ot(.66,F,ft)],.012)}for(let k=0;k<10;k++)o.set(t.steel,Qt(1.3,.01,.05,.004),[0,F+.015,0+k*.18]);o.set(t.steel,Qt(.62,.2,.5,.02),[.28,F+.13,.55]);for(const k of[.12,.44])o.set(t.trim,Qt(.03,.21,.515,.004),[k,F+.13,.55]);for(const k of[-.2,-.4])o.set(t.red,Qt(.16,.36,.44,.03).rotateX(Math.PI/2),[k,F+.24,.55]),o.set(t.trim,new jt(.03,.03,.05,12),[k,F+.48,.42]);const Q=new St({color:10124108,roughness:.95});o.set(Q,new Qn(.13,.9,6,20).rotateZ(Math.PI/2),[0,F+.15,1.2]);for(const k of[-.3,.3])o.set(t.trim,new Ze(.132,.01,6,24).rotateY(Math.PI/2),[k,F+.15,1.2]);o.bar(t.steel,[ot(-.6,F+.05,.1),ot(-.6,F+.05,1.3)],.014),o.set(t.steel,Qt(.14,.015,.24,.007),[-.58,F+.05,1.42]);for(const k of[-.5,-.17,.17,.5])go(o,t,new oe().makeRotationY(Math.PI).setPosition(k,F+.13,-.2),.092,{housing:.09,ring:t.trim,guard:!0});o.bar(t.trim,[ot(.63,1.1,-.95),ot(.76,1.13,-.86),ot(.85,1.25,-.66),ot(.8,1.7,-.5),ot(.78,2.03,-.42)],.034,!1,{sides:12}),o.set(t.trim,Qt(.11,.13,.1,.03),[.78,2.08,-.44]),o.bar(t.trim,[ot(-.72,1.03,-.8),ot(-.74,1.9,-.72),ot(-.75,2.75,-.5)],.005,!1,{sides:5}),Td(o,t,t.trim,ot(.84,1.24,-.46),.15,.1,.15,.2),Qi(o,pr(1.15,"469","#b4532a"),l.wall,[-.4,.63],[.1,1.05]),Qi(o,vo(1.15,"ТЫВА",.6,.15,Oc),l.wall,[1.4,.9],[1.78,1.01]),ji(o,Ao(1.15,"Т 469 УВ"),.46,.1,[0,.6,-1.952],[0,Math.PI,0]),ji(o,Ao(1.15,"Т 469 УВ"),.46,.1,[-.5,.72,2.036]);const ct=new St({color:14998724,roughness:.45}),Mt=_h(t,{radius:Xi,wide:.25,rim:.215,style:"steel",lugs:26,deep:.022,paint:ct}),Bt=o.build(),st=Mt.clone();return st.rotation.y=-Math.PI/2,st.position.set(.16,1.02,2.2),Bt.add(st),{body:Bt,wheel:Mt,track:r5,front:Si,rear:tr,radius:Xi,exhaust:ot(-.66,.42,2.18),size:1.06}}const Li=.315,us=-1.25,qi=1.17,[De,Xn]=[-1.93,2.1],l5="#f3f3ee",Gc="#c3161c",Y0=(i,t,e,n,s=22)=>{const o=Math.asin((n-t)/e);return Array.from({length:s+1},(r,a)=>{const c=o+(Math.PI-2*o)*a/s;return[i-Math.cos(c)*e,t+Math.sin(c)*e]})};function h5(i){const t=xh(.85),[e,n]=[Xn-De+.6,1],s=(B,j)=>[(B-De+.3)/e,j/n],o=Eo(.85,2048,480,B=>{const[j,_t]=[B.canvas.width,B.canvas.height],bt=(Ct,I)=>[(Ct-De+.3)/e*j,(1-I/n)*_t];B.fillStyle=l5,B.fillRect(0,0,j,_t);const Dt=(Ct,I)=>{B.fillStyle=Ct,B.beginPath(),I.forEach((A,J)=>B[J?"lineTo":"moveTo"](...bt(...A))),B.fill()};Dt(Gc,[[-3,.62],[-.9,.62],[.9,.7],[3,.7],[3,.4],[1.2,.4],[-.6,.36],[-3,.36]]),Dt("#17191c",[[-3,.655],[-.9,.655],[.9,.735],[3,.735],[3,.715],[.9,.715],[-.9,.635],[-3,.635]]),Dt("#f2b21c",[[-3,.345],[-.6,.345],[1.2,.385],[3,.385],[3,.362],[1.2,.362],[-.6,.322],[-3,.322]])}),a=(B=>Eo(.85,8,8,j=>{j.fillStyle=B,j.fillRect(0,0,8,8)}))(Gc),c=new Ya,[l,u]=[.26,.93],h=new ai({wide:B=>.8-Math.max(0,B-.62)**2*.35-Math.max(0,.5-B)**2*.6,front:B=>De+Math.max(0,B-.7)*.12,back:B=>Xn-Math.max(0,B-.7)*.1,corner:.075,top:B=>B<-.75?.93-(-.75-B)*.05:B>1.45?.93-(B-1.45)*.03:.93,shoulder:.045,base:.62,crown:.02,bow:.035,tail:.02,barrel:.03}),d=.4,f=B=>h.end(-1,B),g=B=>h.end(1,B),v=Array.from({length:40},(B,j)=>{const _t=Xn-.04-j/39*(Xn-De-.08);return[_t,h.rim(_t)]}),p=ze([[f(0),.585],[f(.395),.585],[f(.395),.75],[f(0),.75]],[0,.012,.012,0]),m=ze([[f(.41),.58],[f(.67),.58],[f(.67),.755],[f(.41),.755]],.014),y=ze([[g(.7),.585],[g(.38),.585],[g(.38),.745],[g(.7),.745]],.014),M=([B,j])=>[Math.max(B,f(0)+.003),j];c.panel(o,h.wall,[[f(0),.36],[f(.68),.36],[De+.13,.34],...Y0(us,Li,d,.34),[us+.46,l],[qi-.46,l],...Y0(qi,Li,d,.34),[Xn-.12,.34],[g(0),.36],[g(0),h.rim(Xn)],...v,[f(0),h.rim(De)]],{holes:[p.map(M),m,y],side:Tt,isMirrored:!0,step:[.055,.05],tint:s});const[x,b]=h.lidEnds();c.panel(o,h.lid,Ye(-1,x,1,b),{holes:[Ye(-.88,-.6,.88,1.36,.08)],side:Tt,step:[.08,.08]}),c.set(t.dark,new Pe(1.5,3.7),[0,.3,.1],[-Math.PI/2,0,0]),c.set(t.dark,new Pe(1.5,1.95),[0,.45,.4],[-Math.PI/2,0,0]);const w=(B,j=h.wall,_t=!0)=>c.line(t.gap,j,B,.007,Tt,_t);w(ze([[-.62,u],[-.64,.33],[.28,.33],[.28,u]],[0,.05,.03,0])),w(ze([[.28,.33],[.72,.33],[.79,.5],[1.02,.7],[1.1,u]],[0,.05,.12,.12,0])),w([[-.93,x+.02],[-.93,-.72],[.93,-.72],[.93,x+.02]],h.lid,!1),w([[-.9,b],[-.9,1.52],[.9,1.52],[.9,b]],h.lid,!1),w([[g(0),.5],[g(.36),.5],[g(.36),h.rim(Xn)]]);for(const B of[.17,.88])bh(c,t.trim,t.gap,h.wall,B,.815,.13);for(const B of[.79])c.bar(o,Array.from({length:14},(j,_t)=>Le(h.wall,Tt,-.001)(-1.8+_t*.287,B)),.006,!0,{sides:6});c.panel(o,Le(h.lid,Tt,.011),ze([[-.52,-1.86],[.52,-1.86],[.62,-.8],[-.62,-.8]],.05),{side:Tt,step:[.1,.1]});for(const B of[-.3,.3])for(let j=0;j<4;j++)c.panel(t.gap,Le(h.lid,Tt,.014),Ye(B-.14,-1.42+j*.075,B+.14,-1.385+j*.075,.012),{side:Tt});for(const B of[-.75,.75])c.set(t.chrome,new jt(.022,.022,.014,18),h.lid(B,-1.74).add(ot(0,.006,0)).toArray());c.panel(t.trim,Le(h.lid,Tt,.002),Ye(-.8,-.7,.8,-.615,.02),{side:Tt}),c.set(t.dark,new Pe(1.42,.24),[0,.67,De+.1],[0,Math.PI,0]);for(let B=0;B<6;B++)c.set(t.trim,Qt(.79,.011,.03,.004),[0,.6+B*.027,De+.03]);for(const B of[-.26,0,.26])c.set(t.trim,Qt(.012,.155,.03,.004),[B,.668,De+.034]);c.line(t.chrome,h.wall,[[f(0),.757],[f(.68),.757]],.011,Tt,!0,.006),c.lip(t.trim,h.wall,m,.05,Tt,{isMirrored:!0}),c.lip(t.trim,h.wall,p.slice(1,-1),.05,Tt,{isMirrored:!0,isClosed:!1});const L=De+.05,E=new _e(1,28,10,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2).scale(.115,.1,.05);c.set(t.bowl,E,[.525,.668,L],[0,0,0],!0),c.set(t.bowl,new Pe(.21,.175),[.525,.668,L+.012],[0,Math.PI,0],!0),c.set(t.bulb,new _e(.017,12,10),[.525,.668,L+.002],[0,0,0],!0),c.panel(t.lens,Le(h.wall,Tt,-.004),m,{side:Tt,isMirrored:!0});for(let B=0;B<9;B++)c.set(t.lens,br(.0045,.17,6).rotateZ(Math.PI/2),[.43+B*.022,.668,De+.014],[0,0,0],!0);c.panel(t.amber,Le(h.wall,Tt,.004),ze([[f(.685),.58],[De+.07,.58],[De+.07,.755],[f(.685),.755]],.014),{side:Tt,isMirrored:!0,step:[.03,.06]});const _=(B,j)=>{const _t=B<0?f:g,Dt=[B<0?De+.23:Xn-.36,B<0?De+.09:Xn-.09,_t(.68),_t(.45),_t(0)],Ct=Dt.flatMap((I,A)=>A?[Dt[A-1]+(I-Dt[A-1])*.5,I]:[I]);for(const[I,A,J]of[[.035,.055,.04],[-.035,.055,.04]])c.bar(t.trim,Ct.map(dt=>Le(h.wall,Tt,A)(dt,j+I)),J,!0,{sides:10});c.bar(t.chrome,Ct.map(I=>Le(h.wall,Tt,.094)(I,j)),.012,!0,{sides:6})};_(-1,.475),_(1,.475);const S=new ai({wide:.8,front:B=>De-.02-(.38-B)*.35,back:0,corner:.14,top:2,shoulder:.01,base:.38,bow:.04}),C=[[S.end(-1,0),.17],[De+.3,.17],[De+.24,.42],[S.end(-1,0),.42]],D=ze([[S.end(-1,.004),.225],[S.end(-1,.4),.225],[S.end(-1,.36),.36],[S.end(-1,.004),.36]],[0,.03,.03,0]);c.panel(a,S.wall,C,{holes:[D],side:Tt,isMirrored:!0,step:[.05,.05]}),c.lip(a,S.wall,D.slice(1,-1),.05,Tt,{isMirrored:!0,isClosed:!1}),c.set(t.steel,new Pe(.84,.15),[0,.29,De+.05],[0,Math.PI,0]);for(let B=0;B<5;B++)c.set(t.gap,Qt(.82,.006,.01,.002),[0,.24+B*.025,De+.045]);c.set(t.trim,Qt(1.5,.012,.16,.005),[0,.165,De-.02]);for(const[B,j]of[[.42,.098],[.17,.098]])go(c,t,new oe().makeRotationY(Math.PI).setPosition(B,.63,De-.12),j,{isYellow:!0,housing:.1,ring:t.trim,isMirrored:!0}),c.bar(t.trim,[ot(B,.54,De-.1),ot(B,.47,De-.05)],.012,!0);for(const B of[us,qi]){za(c,a,h.wall,B,Li,[[d+.075,.001],[d+.072,.012],[d+.05,.02],[d+.022,.085],[d-.004,.097],[d-.022,.092],[d-.024,0]],B<0?.16:.06,B<0?Math.PI-.04:Math.PI-.12);for(let j=0;j<11;j++){const _t=.25+j/10*(Math.PI-.5),bt=d+.061;c.add(t.chrome,new jt(.007,.008,.006,8).rotateX(Math.PI/2),hi(h.wall,B-Math.cos(_t)*bt,Li+Math.sin(_t)*bt,Tt,.018),!0)}ka(c,t,.42,.79,Li,B,d-.002)}c.bar(a,[ot(.8,.255,us+.44),ot(.8,.255,qi-.44)],.03,!0,{sides:10});const z=new ai({wide:B=>.735-(B-.92)*.27,front:B=>-.72+(B-.92)*1.16,back:B=>1.5-(B-.92)*.98,corner:.07,top:1.405,shoulder:.055,base:.92,crown:.028,bow:.05,tail:.03}),[U,O]=[.955,1.325],[H,K]=[B=>z.end(-1,B),B=>z.end(1,B)],F=[ze([[-.53,U],[.25,U],[.25,O],[-.53,O]],[.03,.03,.035,.03]),ze([[.33,U],[1.06,U],[1.06,O],[.33,O]],[.03,.03,.03,.035])],rt=ze([[H(0),U+.005],[H(.665),U+.005],[H(.665),O+.012],[H(0),O+.012]],[0,.05,.05,0]),Q=ze([[K(.64),U+.02],[K(0),U+.02],[K(0),O+.01],[K(.64),O+.01]],[.05,0,0,.05]),ct=(B,j)=>B.map(([_t,bt])=>[j<0?Math.max(_t,H(0)+.0015):Math.min(_t,K(0)-.0015),bt]);c.panel(o,z.wall,[[H(0),.915],[K(0),.915],[K(0),z.rim(0)],[H(0),z.rim(0)]],{holes:[...F,ct(rt,-1),ct(Q,1)],side:Tt,isMirrored:!0,step:[.055,.055]});for(const B of F)Na(c,t,o,z.wall,B,{seal:.017});for(const[B,j]of[[rt,rt.findIndex(([_t])=>_t>H(0))],[Q,0]]){const _t=B===rt?B.slice(j-1,B.length):[...B.slice(B.length-7),...B.slice(0,7)],bt=B===rt?_t:[[K(0),O+.01],...B.slice(B.length-7),...B.slice(0,7),[K(0),U+.02]];c.lip(o,z.wall,bt,.03,Tt,{isMirrored:!0,isClosed:!1}),c.line(t.trim,z.wall,bt,.026,Tt,!0,.004),c.panel(t.glass,Le(z.wall,Tt,-.012),B,{side:Tt,isMirrored:!0,step:[.1,.1]})}const[Mt,Bt]=z.lidEnds();c.panel(o,z.lid,Ye(-1,Mt,1,Bt),{side:Tt,step:[.1,.1]}),w([[-.62,u],[-.585,1.35],[.29,1.35],[.29,u]],z.wall),w([[.29,1.35],[1.12,1.35],[1.12,u]],z.wall),c.bar(t.trim,Array.from({length:8},(B,j)=>Le(z.wall,Tt,.004)(-.6+j*.27,1.372)),.007,!0,{sides:6}),c.set(a,Qt(.36,.075,.34,.03),[0,1.455,.05],[.06,0,0]),c.set(t.gap,new Pe(.29,.042),[0,1.45,-.123],[0,Math.PI,0]),c.bar(t.trim,[ot(.2,1.42,.62),ot(.2,1.62,.7),ot(.2,1.8,.8)],.004,!1,{sides:5}),Sh(c,t,z.wall,[H(.5),U-.005],[H(.06),U+.14]),Td(c,t,a,ot(.72,.97,-.44),.12,.065,.17,.105),c.set(t.trim,Qt(1.36,.17,.3,.06),[0,.86,-.42]),wh(c,t,.5,.28,.345,-.33);const st=(B,j)=>[ot(-.63,.45,B),ot(-.61,.95,B),ot(-.53,j,B),ot(.53,j,B),ot(.61,.95,B),ot(.63,.45,B)];c.bar(t.cage,st(.66,1.33),.019),c.bar(t.cage,[ot(-.6,.95,.66),ot(.5,1.32,.66)],.017),c.bar(t.cage,[ot(.53,1.33,.66),ot(.55,1.31,-.16),ot(.63,.94,-.55)],.017,!0),c.bar(t.cage,[ot(.5,1.32,.68),ot(.55,.92,1.3)],.017,!0),c.lip(t.trim,h.wall,y,.03,Tt,{isMirrored:!0});const k=(B,j,_t)=>c.panel(_t,Le(h.wall,Tt,-.002),Ye(g(j)+.003,.588,g(B)-.003,.742,.008),{side:Tt,isMirrored:!0});k(.6,.697,t.amber),k(.47,.597,i),k(.383,.467,t.bowl),c.panel(t.dark,Le(h.wall,Tt,-.02),y,{side:Tt,isMirrored:!0});const ft=1.96;for(const B of[.5])c.set(t.trim,Qt(.02,.17,.2,.008),[B,1,ft],[-.15,0,0],!0);const ut=new Pr;ut.moveTo(-.13,0),ut.quadraticCurveTo(-.06,.035,.06,.03),ut.lineTo(.13,.062),ut.lineTo(.13,.05),ut.quadraticCurveTo(0,-.008,-.13,0),c.set(a,new Xa(ut,{depth:1.44,bevelEnabled:!1,curveSegments:10}).translate(0,0,-.72).rotateY(-Math.PI/2),[0,1.085,ft]);for(const B of[.725])c.set(a,Qt(.014,.14,.29,.006),[B,1.1,ft],[0,0,0],!0);c.bar(t.chrome,[ot(-.4,.27,1.6),ot(-.4,.27,2.2)],.034,!1,{sides:16}),c.set(t.gap,new is(.029,16),[-.4,.27,2.202]);for(const B of[-.5,.5])c.set(t.red,new Ze(.032,.01,8,18),[B,.33,B<0?De-.07:Xn+.05]);Ro(c,a,.74,.32,us+.45,.24,.23),Ro(c,a,.74,.32,qi+.46,.24,.23);for(const B of[us,qi])c.set(t.frame,br(.035,1.24),[0,Li,B]),c.bar(t.red,[ot(.5,.3,B),ot(.46,.62,B)],.035,!0);c.set(t.frame,new _e(.11,16,12),[0,Li,qi]),Qi(c,pr(.85,"05",Gc),h.wall,[-.45,.36],[.05,.775]),Qi(c,vo(.85,"ВФТС",.5,.16,"#ffffff",900,"italic"),h.wall,[.33,.5],[.72,.625]),Qi(c,vo(.85,"LADA",.3,.09,"#17191c"),h.wall,[1.68,.795],[1.92,.867]);const It=vo(.85,"ТЫВА РАЛЛИ",1.2,.09,"#f7f7f2"),Nt=Le(z.wall,Tt,-.009),[Et,Rt]=[Nt(H(.3),O-.06),Nt(H(.3),O)],et=Math.atan2(Rt.z-Et.z,Rt.y-Et.y);c.set(a,new Pe(1.12,.085).rotateY(Math.PI).rotateX(et),[0,(Et.y+Rt.y)/2,(Et.z+Rt.z)/2-.02]),c.set(It,new Pe(1,.075).rotateY(Math.PI).rotateX(et),[0,(Et.y+Rt.y)/2,(Et.z+Rt.z)/2-.023]),ji(c,Ao(.85,"Т 005 УВ"),.46,.1,[0,.47,De-.105],[0,Math.PI,0]),ji(c,Ao(.85,"Т 005 УВ"),.46,.1,[0,.665,Xn+.004]);const mt=new St({color:15790314,roughness:.32,metalness:.1}),T=_h(t,{radius:Li,wide:.225,rim:.2,style:"cast",lugs:30,deep:.012,paint:mt});return{body:c.build(),wheel:T,track:.755,front:us,rear:qi,radius:Li,exhaust:ot(-.4,.27,2.25),size:1}}const u5={uaz:c5,vaz:h5,kamaz:o5};function d5(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.filter="blur(11px)",t.fillRect(26,26,76,76);const e=new Ui({map:new an(i),transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),n=new Z(new Pe(1,1).rotateX(-Math.PI/2),e);return n.position.y=.045,n.renderOrder=1,n}class f5{mesh=new Ht;exhaustPoint=new R;frontLeftWheel=new Ht;frontRightWheel=new Ht;rearLeftWheel=new Ht;rearRightWheel=new Ht;frame=new Ht;sprung=new Ht;shade=d5();tail=new St({color:10227474,roughness:.15,emissive:5570560});built=new Map;model;turned=0;constructor(t){this.mesh.add(this.frame),this.frame.position.y=-.27,this.frame.add(this.shade,this.sprung,...this.wheels),this.setCarModel(t)}get wheels(){return[this.frontLeftWheel,this.frontRightWheel,this.rearLeftWheel,this.rearRightWheel]}get size(){return this.model.size}setCarModel(t){let e=this.built.get(t);if(e||this.built.set(t,e=u5[t](this.tail)),e===this.model)return;this.model=e;const{front:n,rear:s,radius:o,track:r}=e;this.shade.scale.set((r+.12)*3.36,1,(s-n+o*2)*1.68),this.shade.position.z=(n+s)/2,this.sprung.clear(),this.sprung.add(e.body),this.wheels.forEach((a,c)=>{const l=c%2===0,u=new Ht,h=e.wheel.clone();l&&(h.rotation.y=Math.PI),u.add(h),a.clear(),a.add(u),a.position.set(l?-e.track:e.track,e.radius,c<2?e.front:e.rear)})}getTriangleCount(){let t=0;return this.mesh.traverse(e=>{e instanceof Z&&(t+=(e.geometry.index??e.geometry.attributes.position).count/3)}),Math.round(t)}update(t,e,n,s,o,r,a,c,l={pitch:0,roll:0}){const u=(this.mesh.position.x-t.x)*Math.sin(e)+(this.mesh.position.z-t.z)*Math.cos(e);this.mesh.position.copy(t),this.mesh.rotation.y=e,this.frame.rotation.set(l.pitch,0,l.roll),this.sprung.rotation.set(n-l.pitch,0,s-l.roll),this.tail.emissive.setHex(a?16711680:5570560),this.tail.emissiveIntensity=a?2.2:.45,this.frontLeftWheel.rotation.y=this.frontRightWheel.rotation.y=-o,this.turned=(this.turned-Math.sign(u)*r/3.6/this.model.radius*c)%(Math.PI*2);for(const h of this.wheels)h.children[0].rotation.x=this.turned;this.mesh.updateMatrixWorld(),this.exhaustPoint.copy(this.model.exhaust).applyMatrix4(this.sprung.matrixWorld)}}const xo={uaz:{id:"uaz",name:"УАЗ-469 «Хантер»",tag:"🚙 УАЗ-469 «ХАНТЕР» (4×4)",drivetrain:"4×4 ПОЛНЫЙ",description:"Надёжный экспедиционный внедорожник: уверенный зацеп на льду и стабильный выход из заноса.",statSpeed:76,statAccel:78,statHandling:86,statDrift:72,enginePower:44,brakeForce:46,dragCoeff:.21,maxSteer:.46,steerResponsiveness:1.45,tireGripLateral:.84,tireGripHandbrake:.28,driftScoreFactor:1},vaz:{id:"vaz",name:"ВАЗ-2105 «ВФТС»",tag:"🏎️ ВАЗ-2105 «ВФТС» (RWD)",drivetrain:"RWD ЗАДНИЙ",description:"Лёгкая раллийная классика: высокая максималка, быстрый отклик и длинный зрелищный дрифт.",statSpeed:96,statAccel:92,statHandling:74,statDrift:95,enginePower:50,brakeForce:48,dragCoeff:.16,maxSteer:.5,steerResponsiveness:1.6,tireGripLateral:.68,tireGripHandbrake:.22,driftScoreFactor:1.25},kamaz:{id:"kamaz",name:"КамАЗ-4911 «Степь»",tag:"🚚 КАМАЗ-4911 «СТЕПЬ» (4×4)",drivetrain:"4×4 ТЯГАЧ",description:"Могучий ралли-рейдовый грузовик: прёт в гору как танк, держит траекторию и не боится снега.",statSpeed:70,statAccel:68,statHandling:92,statDrift:58,enginePower:41,brakeForce:42,dragCoeff:.24,maxSteer:.42,steerResponsiveness:1.3,tireGripLateral:.92,tireGripHandbrake:.34,driftScoreFactor:.9}},er=[xo.uaz,xo.vaz,xo.kamaz];function p5(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#facc15",e.fillRect(0,0,128,128),e.strokeStyle="#111827",e.lineWidth=8,e.strokeRect(4,4,120,120),e.strokeStyle="#111827",e.lineWidth=18,e.lineCap="round",e.lineJoin="round",e.beginPath(),i==="RIGHT"?(e.moveTo(40,26),e.lineTo(86,64),e.lineTo(40,102)):(e.moveTo(88,26),e.lineTo(42,64),e.lineTo(88,102)),e.stroke();const n=new an(t);return n.colorSpace=Ne,n}function $0(){const i=new Ht,t=[],e=new St({color:5396578,roughness:.92,flatShading:!0}),n=new St({color:6176292,roughness:.85}),s=new Z(new Be(2.7,2.3,9),e);s.position.y=1.15,s.castShadow=!0,s.receiveShadow=!0,i.add(s);for(let a=0;a<4;a++){const c=2.2-a*.48,l=.55,u=8-a;for(let h=0;h<u;h++){const d=h/u*Math.PI*2+a*.45,f=Jl(a*11+h),g=.44-a*.04;f.position.set(Math.cos(d)*c*.82,a*l+.35,Math.sin(d)*c*.82),f.scale.set(g*1.25,g*.78,g*1.05),f.rotation.set(h*.4,d,a*.3),i.add(f)}}const o=new jt(.055,.085,4.5,8),r=[165063,16317180,16436245,1483594];for(let a=0;a<3;a++){const c=new Z(o,n);c.position.set((a-1)*.24,2.4,a%2*.16),c.rotation.z=(a-1)*.09,c.castShadow=!0,i.add(c);for(let l=0;l<5;l++){const u=new Ui({color:r[(l+a)%r.length],side:Ke}),h=new Pe(.14,.78,2,6);h.translate(0,-.39,0);const d=new Z(h,u);d.position.set((a-1)*.24,3.3+l*.28,a%2*.16+.05),d.rotation.set(.25,.3*l,.75),d.userData.phase=a*1.7+l*.9,t.push(d),i.add(d)}}return i.userData.ribbons=t,i}function Es(i,t,e,n,s,o,r,a,c,l,u,h=!1){const d=new Ht;d.position.set(i,t,e);const f=h?.24:-.1;d.rotation.x=f,d.userData.baseAngle=f;const g=new Z(new _e(o*1.42,8,7),c);g.scale.set(.92,1.25,1.32),g.position.set(0,-n*.16,0),g.castShadow=!0,d.add(g);const v=new jt(o*1.12,r,n,8);v.translate(0,-n*.5,0);const p=new Z(v,c);p.castShadow=!0,d.add(p);const m=new Ht;m.position.set(0,-n,0);const y=h?-.34:.1;m.rotation.x=y,m.userData.baseAngle=y;const M=new Z(new _e(r*1.12,7,6),l);m.add(M);const x=new jt(r*.9,a,s,7);x.translate(0,-s*.5,0);const b=new Z(x,l);b.castShadow=!0,m.add(b);const w=new Z(new jt(a*1.15,a*1.38,.085,7),u);return w.position.set(0,-s+.02,-.025),m.add(w),d.add(m),{hip:d,knee:m}}function bn(i,t,e,n,s){const o=[],r=[],a=[],c=n!==void 0&&s!==void 0,l=c?new yt(n):new yt(16777215),u=c?new yt(s):new yt(16777215),h=new yt;for(let M=0;M<i.length;M++){const x=i[M];for(let b=0;b<=t;b++){const w=b/t*Math.PI*2,L=Math.cos(w),_=Math.sin(w)*x.rx,S=x.y+L*x.ry,C=x.z;if(o.push(_,S,C),c){const D=fe.clamp((L+1)*.5,0,1);h.copy(u).lerp(l,D),r.push(h.r,h.g,h.b)}}}const d=t+1;for(let M=0;M<i.length-1;M++)for(let x=0;x<t;x++){const b=M*d+x,w=b+d,L=b+1,E=w+1;a.push(b,w,L),a.push(L,w,E)}const f=o.length/3;o.push(0,i[0].y,i[0].z-.02),c&&r.push(l.r,l.g,l.b);for(let M=0;M<t;M++)a.push(f,M,M+1);const g=(i.length-1)*d,v=o.length/3,p=i[i.length-1];o.push(0,p.y,p.z+.02),c&&r.push(l.r,l.g,l.b);for(let M=0;M<t;M++)a.push(v,g+M+1,g+M);const m=new Me;m.setAttribute("position",new te(o,3)),c&&m.setAttribute("color",new te(r,3)),m.setIndex(a),m.computeVertexNormals();const y=new Z(m,e);return y.castShadow=!0,y.receiveShadow=!0,y}function $a(i,t,e,n,s,o,r,a=.45){const c=new Ht;c.position.set(i,t,e),c.rotation.x=a,c.userData.baseAngle=a;const l=new jt(o*.65,o,n,6);l.translate(0,-n*.5,0);const u=new Z(l,r);c.add(u);const h=new Ht;h.position.set(0,-n,0),h.rotation.x=.2;const d=new Be(o*1.15,s,7);d.rotateX(Math.PI),d.translate(0,-s*.5,0);const f=new Z(d,r);return h.add(f),c.add(h),{base:c,tip:h}}function As(i,t,e,n,s=.032,o=1120295){const r=new St({color:o,roughness:.2,metalness:.1}),a=new Ui({color:16777215});for(const c of[-1,1]){const l=new Z(new _e(s,7,6),r);l.position.set(c*t,e,n),i.add(l);const u=new Z(new _e(s*.35,5,5),a);u.position.set(c*(t+s*.35),e+s*.3,n-s*.65),i.add(u)}}function m5(){const i=new Ht,t=new St({color:2497816,roughness:.92}),e=new St({color:1511694,roughness:.96}),n=new St({color:7035986,roughness:.85}),s=new St({color:15130579,roughness:.38}),o=new St({color:1972503,roughness:.7}),r=new Qn(.56,1.12,7,14);r.rotateX(Math.PI/2);const a=new Z(r,t);a.position.y=.98,a.castShadow=!0,i.add(a);const c=new Z(new Qn(.53,1.08,6,12),e);c.rotation.x=Math.PI/2,c.scale.set(1.1,.72,1.02),c.position.y=.7,i.add(c);const l=new Z(new _e(.52,10,8),t);l.position.set(0,1.34,-.36),l.scale.set(.92,.75,1.08),l.castShadow=!0,i.add(l);const u=new Ht;u.position.set(0,1.12,-.88);const h=new Ht;h.position.set(0,0,-.1);const d=new Z(new _e(.38,10,8),t);d.position.set(0,-.02,-.2),d.scale.set(.86,.85,1.15),d.castShadow=!0,h.add(d);const f=new Z(new fi(.24,0),e);f.position.set(0,.2,-.26),f.scale.set(1.1,.65,.9),h.add(f);const g=new Z(new _e(.22,8,6),n);g.position.set(0,-.11,-.55),h.add(g),As(h,.24,.08,-.36,.036);const v=new Ze(.33,.055,8,14,Math.PI*.8),p=new Z(v,s);p.position.set(-.46,.32,-.22),p.rotation.set(.35,-.35,1.15),h.add(p);const m=p.clone();m.position.x=.46,m.rotation.set(.35,.35,-1.15),h.add(m),u.add(h),i.add(u);const y=[],M=[];for(const[b,w]of[[-.36,-.58],[.36,-.58],[-.36,.58],[.36,.58]]){const{hip:L,knee:E}=Es(b,.8,w,.42,.38,.145,.11,.08,t,e,o,w>0);y.push(L),M.push(E),i.add(L)}const x=$a(0,1.05,1.04,.32,.42,.08,e,.25);return i.add(x.base),i.userData.legs=y,i.userData.lowerLegs=M,i.userData.neck=u,i.userData.head=h,i.userData.tail=x.base,i.userData.tailTip=x.tip,i}function g5(i=8145447){const t=new Ht,e=new St({color:i,roughness:.76}),n=new St({vertexColors:!0,roughness:.76}),s=new St({color:1840402,roughness:.9}),o=new St({color:1709845,roughness:.65}),r=new yt(i).lerp(new yt(14075056),.32).getHex(),a=bn([{z:-.78,y:1.04,rx:.24,ry:.28},{z:-.48,y:1.1,rx:.36,ry:.42},{z:0,y:1.06,rx:.35,ry:.37},{z:.34,y:1.09,rx:.31,ry:.33},{z:.68,y:1.08,rx:.36,ry:.38},{z:.88,y:1.04,rx:.22,ry:.24}],14,n,i,r);t.add(a);const c=new Ht;c.position.set(0,1.24,-.68);const l=bn([{z:0,y:0,rx:.21,ry:.26},{z:-.22,y:.28,rx:.16,ry:.2},{z:-.4,y:.54,rx:.12,ry:.15}],10,n,i,r);c.add(l);const u=new Z(new ge(.07,.68,.14),s);u.position.set(0,.32,-.11),u.rotation.x=.55,c.add(u);const h=new Ht;h.position.set(0,.55,-.4);const d=bn([{z:.08,y:.04,rx:.125,ry:.135},{z:-.1,y:-.02,rx:.105,ry:.115},{z:-.32,y:-.12,rx:.068,ry:.078},{z:-.44,y:-.17,rx:.056,ry:.062}],10,n,i,r);h.add(d);const f=new Z(new _e(.064,8,7),s);f.position.set(0,-.17,-.45),h.add(f),As(h,.105,.02,-.11,.028);const g=[];for(const y of[-.075,.075]){const M=new Z(new Be(.038,.14,5),e);M.position.set(y,.17,.04),M.rotation.z=-y*1.4,g.push(M),h.add(M)}c.add(h),t.add(c);const v=[],p=[];for(const[y,M]of[[-.22,-.56],[.22,-.56],[-.22,.56],[.22,.56]]){const{hip:x,knee:b}=Es(y,.94,M,.46,.46,.092,.062,.048,e,e,o,M>0);v.push(x),p.push(b),t.add(x)}const m=$a(0,1.15,.86,.36,.52,.075,s,.38);return t.add(m.base),t.userData.legs=v,t.userData.lowerLegs=p,t.userData.neck=c,t.userData.head=h,t.userData.tail=m.base,t.userData.tailTip=m.tip,t.userData.ears=g,t}function v5(){const i=new Ht,t=new St({color:12751707,roughness:.9}),e=new St({color:8147756,roughness:.95}),n=new St({color:6046504,roughness:.85}),s=new Qn(.46,1.25,7,14);s.rotateX(Math.PI/2);const o=new Z(s,t);o.position.y=1.32,o.castShadow=!0,i.add(o);for(const g of[-.34,.34]){const v=new Z(new Be(.35,.64,10),e);v.position.set(0,1.92,g),v.castShadow=!0,i.add(v)}const r=new Ht;r.position.set(0,1.42,-.78);const a=new Z(new jt(.18,.28,.72,8),e);a.position.set(0,.12,-.28),a.rotation.x=1.05,a.castShadow=!0,r.add(a);const c=new Z(new jt(.15,.19,.65,8),t);c.position.set(0,.56,-.48),c.rotation.x=.2,c.castShadow=!0,r.add(c);const l=new Ht;l.position.set(0,.86,-.56);const u=new Z(new ge(.25,.23,.52),t);u.position.set(0,.02,-.14),u.rotation.x=.12,u.castShadow=!0,l.add(u),As(l,.13,.07,-.16,.032);for(const g of[-.11,.11]){const v=new Z(new Be(.05,.12,5),e);v.position.set(g,.16,.04),l.add(v)}r.add(l),i.add(r);const h=[],d=[];for(const[g,v]of[[-.26,-.58],[.26,-.58],[-.26,.58],[.26,.58]]){const{hip:p,knee:m}=Es(g,1.24,v,.62,.62,.095,.072,.062,t,t,n,v>0);h.push(p),d.push(m),i.add(p)}const f=$a(0,1.32,.94,.34,.35,.055,e,.25);return i.add(f.base),i.userData.legs=h,i.userData.lowerLegs=d,i.userData.neck=r,i.userData.head=l,i.userData.tail=f.base,i.userData.tailTip=f.tip,i}function x5(){const i=new Ht,t=new St({color:7230784,roughness:.84}),e=new St({vertexColors:!0,roughness:.84}),n=new St({color:15130579,roughness:.9}),s=new St({color:14075045,roughness:.55}),o=new St({color:2498588,roughness:.7}),r=bn([{z:-.72,y:1.01,rx:.22,ry:.25},{z:-.44,y:1.05,rx:.33,ry:.38},{z:0,y:1.02,rx:.31,ry:.33},{z:.36,y:1.04,rx:.28,ry:.3},{z:.64,y:1.03,rx:.32,ry:.33},{z:.82,y:1,rx:.19,ry:.2}],14,e,7230784,14669253);i.add(r);const a=new Z(new Be(.3,.52,8),n);a.position.set(0,1.12,-.55),a.rotation.x=-.85,i.add(a);const c=new Ht;c.position.set(0,1.22,-.66);const l=bn([{z:0,y:0,rx:.19,ry:.22},{z:-.18,y:.26,rx:.14,ry:.17},{z:-.32,y:.48,rx:.105,ry:.13}],10,e,7230784,15130579);c.add(l);const u=new Ht;u.position.set(0,.5,-.32);const h=bn([{z:.06,y:.03,rx:.11,ry:.11},{z:-.08,y:0,rx:.092,ry:.095},{z:-.26,y:-.08,rx:.06,ry:.065},{z:-.38,y:-.11,rx:.05,ry:.054}],10,e,7230784,14669253);u.add(h),As(u,.095,.03,-.11,.028);for(const v of[-1,1]){const p=new Z(new jt(.025,.038,.74,6),s);p.position.set(v*.16,.36,.06),p.rotation.set(-.35,0,-v*.35),u.add(p);const m=new Z(new jt(.018,.025,.36,5),s);m.position.set(v*.22,.38,-.1),m.rotation.set(.45,0,-v*.25),u.add(m)}c.add(u),i.add(c);const d=[],f=[];for(const[v,p]of[[-.2,-.5],[.2,-.5],[-.2,.5],[.2,.5]]){const{hip:m,knee:y}=Es(v,.9,p,.45,.45,.072,.05,.04,t,n,o,p>0);d.push(m),f.push(y),i.add(m)}const g=new Z(new Be(.09,.28,6),n);return g.position.set(0,1.05,.86),g.rotation.x=.5,i.add(g),i.userData.legs=d,i.userData.lowerLegs=f,i.userData.neck=c,i.userData.head=u,i.userData.tail=g,i}function y5(){const i=new Ht,t=new St({color:9076077,roughness:.88}),e=new St({vertexColors:!0,roughness:.88}),n=new St({color:15064777,roughness:.9}),s=new St({color:12098670,roughness:.5}),o=new St({color:2498588,roughness:.7}),r=bn([{z:-.62,y:.85,rx:.24,ry:.26},{z:-.34,y:.88,rx:.35,ry:.38},{z:.04,y:.86,rx:.32,ry:.33},{z:.4,y:.87,rx:.34,ry:.35},{z:.62,y:.85,rx:.2,ry:.22}],14,e,8155232,15064777);i.add(r);const a=new Ht;a.position.set(0,1.02,-.56);const c=bn([{z:0,y:0,rx:.2,ry:.22},{z:-.18,y:.32,rx:.14,ry:.16}],10,e,9076077,15064777);a.add(c);const l=new Ht;l.position.set(0,.35,-.22);const u=bn([{z:.06,y:.02,rx:.125,ry:.125},{z:-.1,y:-.02,rx:.1,ry:.105},{z:-.28,y:-.09,rx:.06,ry:.064}],10,e,9076077,15064777);l.add(u),As(l,.115,.03,-.11,.03,14251782);const h=new Ze(.24,.065,8,14,Math.PI*1.45);for(const g of[-1,1]){const v=new Z(h,s);v.position.set(g*.22,.08,.02),v.rotation.set(.25,g*.95,g*.35),v.castShadow=!0,l.add(v)}a.add(l),i.add(a);const d=[],f=[];for(const[g,v]of[[-.2,-.42],[.2,-.42],[-.2,.42],[.2,.42]]){const{hip:p,knee:m}=Es(g,.74,v,.38,.36,.082,.056,.045,t,n,o,v>0);d.push(p),f.push(m),i.add(p)}return i.userData.legs=d,i.userData.lowerLegs=f,i.userData.neck=a,i.userData.head=l,i}function M5(){const i=new Ht,t=new St({color:8160657,roughness:.85}),e=new St({vertexColors:!0,roughness:.85}),n=new St({color:3883597,roughness:.9}),s=new St({color:13751771,roughness:.9}),o=new St({color:2962235,roughness:.8}),r=bn([{z:-.58,y:.68,rx:.17,ry:.21},{z:-.3,y:.7,rx:.24,ry:.27},{z:.06,y:.71,rx:.19,ry:.2},{z:.38,y:.7,rx:.22,ry:.23},{z:.56,y:.68,rx:.13,ry:.14}],12,e,4937059,13751771);i.add(r);const a=new Z(new Be(.26,.42,8),n);a.position.set(0,.74,-.36),a.rotation.x=-.85,i.add(a);const c=new Ht;c.position.set(0,.78,-.48);const l=new Ht,u=bn([{z:.04,y:.07,rx:.12,ry:.115},{z:-.14,y:.07,rx:.105,ry:.095},{z:-.28,y:.04,rx:.062,ry:.06},{z:-.44,y:.03,rx:.036,ry:.036}],10,e,6583435,15067115);l.add(u);const h=new Z(new _e(.032,6,6),o);h.position.set(0,.035,-.46),l.add(h),As(l,.075,.105,-.22,.024,16096779);const d=[];for(const p of[-.075,.075]){const m=new Z(new Be(.048,.15,5),n);m.position.set(p,.24,-.06),d.push(m),l.add(m)}c.add(l),i.add(c);const f=[],g=[];for(const[p,m]of[[-.14,-.35],[.14,-.35],[-.14,.35],[.14,.35]]){const{hip:y,knee:M}=Es(p,.6,m,.31,.29,.065,.044,.036,t,s,o,m>0);f.push(y),g.push(M),i.add(y)}const v=$a(0,.72,.56,.28,.36,.075,n,.68);return i.add(v.base),i.userData.legs=f,i.userData.lowerLegs=g,i.userData.neck=c,i.userData.head=l,i.userData.tail=v.base,i.userData.tailTip=v.tip,i.userData.ears=d,i}function _5(){const i=new Ht,t=new St({color:12155461,roughness:.8}),e=new St({vertexColors:!0,roughness:.8}),n=new St({color:16118507,roughness:.85}),s=new St({color:14668735,roughness:.55}),o=new St({color:2498588,roughness:.7}),r=bn([{z:-.52,y:.85,rx:.16,ry:.2},{z:-.26,y:.87,rx:.23,ry:.26},{z:.06,y:.87,rx:.2,ry:.21},{z:.34,y:.88,rx:.23,ry:.24},{z:.48,y:.86,rx:.15,ry:.16}],12,e,11824952,15391688);i.add(r);const a=new Z(new _e(.16,8,8),n);a.position.set(0,.86,.44),a.scale.set(1,.9,.55),i.add(a);const c=new Ht;c.position.set(0,1,-.44);const l=bn([{z:0,y:0,rx:.125,ry:.14},{z:-.1,y:.22,rx:.095,ry:.11},{z:-.2,y:.43,rx:.075,ry:.09}],9,e,11824952,15391688);c.add(l);const u=new Ht;u.position.set(0,.44,-.2);const h=bn([{z:.05,y:.02,rx:.088,ry:.088},{z:-.08,y:0,rx:.075,ry:.075},{z:-.22,y:-.06,rx:.044,ry:.046},{z:-.28,y:-.08,rx:.032,ry:.034}],9,e,11824952,15391688);u.add(h),As(u,.078,.02,-.1,.025);const d=[];for(const v of[-.075,.075]){const p=new Z(new Be(.045,.19,5),t);p.position.set(v*1.1,.14,.06),p.rotation.set(-.2,0,-v*.35),d.push(p),u.add(p);const m=new Z(new jt(.014,.022,.26,5),s);m.position.set(v*.7,.18,0),m.rotation.z=-v*.18,u.add(m)}c.add(u),i.add(c);const f=[],g=[];for(const[v,p]of[[-.14,-.35],[.14,-.35],[-.14,.35],[.14,.35]]){const{hip:m,knee:y}=Es(v,.8,p,.41,.39,.052,.035,.028,t,t,o,p>0);f.push(m),g.push(y),i.add(m)}return i.userData.legs=f,i.userData.lowerLegs=g,i.userData.neck=c,i.userData.head=u,i.userData.ears=d,i}function w5(){const i=new Ht,t=new St({color:3877406,roughness:.8,flatShading:!0}),e=new St({color:1971728,roughness:.85,flatShading:!0}),n=new St({color:14866629,roughness:.85}),s=new St({color:16436245,roughness:.4}),o=new Z(new Qn(.16,.68,6,10),t);o.rotation.x=Math.PI/2,o.castShadow=!0,i.add(o);const r=new Z(new _e(.13,8,8),n);r.position.set(0,.05,-.45),i.add(r);const a=new Z(new Be(.05,.18,6),s);a.rotation.x=-Math.PI/2,a.position.set(0,.03,-.6),i.add(a);const c=d=>{const f=new Ht,g=new Z(new ge(.85,.045,.44),t);g.position.set(d*.42,.02,.02),g.rotation.z=d*.06,g.castShadow=!0,f.add(g);const v=new Z(new ge(.62,.035,.34),e);v.position.set(d*1.12,.05,.08),v.rotation.y=d*-.18,v.castShadow=!0,f.add(v);for(let p=0;p<4;p++){const m=new Z(new ge(.32,.02,.07),e);m.position.set(d*(1.42+p*.02),.06,-.02+p*.09),m.rotation.y=d*(-.1-p*.12),f.add(m)}return f},l=c(-1),u=c(1);i.add(l,u);const h=new Z(new jt(.28,.08,.45,7),e);return h.rotation.x=Math.PI/2,h.scale.set(1.2,1,.12),h.position.z=.56,i.add(h),i.userData.leftWing=l,i.userData.rightWing=u,i}function b5(){const i=new fi(1,0),t=i.attributes.position;for(let s=0;s<t.count;s++){const o=t.getX(s),r=t.getY(s),a=t.getZ(s);t.setXYZ(s,o*1.15,r*1.6,a*.95)}i.computeVertexNormals();const e=new qa({color:8246268,roughness:.16,metalness:.05,clearcoat:1,clearcoatRoughness:.1,flatShading:!0}),n=new Z(i,e);return n.castShadow=!0,n.receiveShadow=!0,n}function S5(){const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#3d281c",t.fillRect(0,0,128,256);for(let n=0;n<400;n++){const s=Math.random()*128,o=Math.random()*256,r=12+Math.random()*38;t.fillStyle=Math.random()>.45?"rgba(26, 16, 10, 0.55)":"rgba(92, 62, 44, 0.4)",t.fillRect(s,o,2+Math.random()*3,r)}const e=new an(i);return e.wrapS=en,e.wrapT=en,e.colorSpace=Ne,e}function L5(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,256,256);for(let n=0;n<900;n++){const s=Math.random()*256,o=Math.random()*256,r=10+Math.random()*44;t.fillStyle=Math.random()>.5?"rgba(215, 215, 215, 0.25)":"rgba(35, 35, 35, 0.3)",t.fillRect(s,o,r,1.5+Math.random()*2.5)}const e=new an(i);return e.wrapS=en,e.wrapT=en,e.repeat.set(2,2),e}const Ua={uTime:{value:0},uWindStrength:{value:1}};function Lh(i,t=.085){i.onBeforeCompile=e=>{Ir(e),e.uniforms.uTime=Ua.uTime,e.uniforms.uWindStrength=Ua.uWindStrength,e.vertexShader=`uniform float uTime;
uniform float uWindStrength;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float windH = clamp(position.y * 0.28, 0.0, 2.2);
      vec3 windRoot = vec3(modelMatrix[3][0], modelMatrix[3][1], modelMatrix[3][2]);
      float windPhase = uTime * 1.7 + windRoot.x * 0.35 + windRoot.z * 0.43 + position.y * 0.55;
      float swayAmt = sin(windPhase) * uWindStrength * ${t.toFixed(4)} * windH;
      transformed.x += swayAmt;
      transformed.z += swayAmt * 0.65;`)},i.customProgramCacheKey=()=>`tuva_wind_${t}`}function T5(){const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#ece9e1",t.fillRect(0,0,128,256);for(let n=0;n<42;n++){const s=n*37%120,o=n*53%250,r=10+n%18,a=3+n%4;t.fillStyle=n%3===0?"#1f242b":"#4b5563",t.fillRect(s,o,r,a)}const e=new an(i);return e.wrapS=en,e.wrapT=en,e.colorSpace=Ne,e}let ma=null,ga=null,va=null,Hc=null;function Th(){return ma||(ma=new St({map:S5(),roughness:.92}),Lh(ma,.025)),ma}function E5(){return ga||(ga=new St({map:T5(),roughness:.84}),Lh(ga,.035)),ga}function Ka(){return va||(va=new St({vertexColors:!0,roughness:.86,flatShading:!0}),Lh(va,.095)),va}function A5(){if(!Hc){const i=L5();Hc=new St({vertexColors:!0,bumpMap:i,bumpScale:.12,roughness:.9,flatShading:!0})}return Hc}function Vc(i=0,t=!0){const e=new Ht,n=Th(),s=Ka(),o=(i%3+3)%3,r=o===0?5.2:o===1?4.4:4.7,a=o===1?.14:o===2?-.07:.03,c=new Z(new jt(.18,.34,r*.55,8),n);c.position.set(0,r*.275,0),c.castShadow=!0,e.add(c);const l=new Z(new jt(.05,.18,r*.5,7),n);l.position.set(a*1.4,r*.72,0),l.rotation.z=-a,l.castShadow=!0,e.add(l);for(let v=0;v<4;v++){const p=v/4*Math.PI*2+o*.5,m=new Z(new jt(.06,.16,.9,5),n);m.position.set(Math.cos(p)*.28,.24,Math.sin(p)*.28),m.rotation.set(Math.sin(p)*.75,0,-Math.cos(p)*.75),e.add(m)}for(let v=0;v<3;v++){const p=v*2.1+o,m=new Z(new jt(.02,.045,.95,5),n);m.position.set(Math.cos(p)*.38,1.05+v*.32,Math.sin(p)*.38),m.rotation.set(Math.sin(p)*1.15,0,-Math.cos(p)*1.15),e.add(m)}const u=o===0?6:5,h=new yt(t?1254427:1322523),d=new yt(t?2178349:2642996),f=new yt(t?15529212:4554055),g=new yt;for(let v=0;v<u;v++){const p=v/(u-1),m=(o===1?2.25:1.95)*(1-p*.66)+v%2*.12,y=o===2?1.45-p*.35:1.55-p*.4,M=new Be(m,y,14,3),x=M.attributes.position;for(let E=0;E<x.count;E++){const _=x.getX(E),S=x.getY(E),C=x.getZ(E),D=Math.sqrt(_*_+C*C);if(D>.05){const z=Math.atan2(C,_),U=1+.24*Math.sin(z*7+v*1.9)+.1*Math.cos(z*11),O=D/m*.28;x.setXYZ(E,_*U,S-O,C*U)}}M.computeVertexNormals();const b=M.attributes.normal,w=new Float32Array(x.count*3);for(let E=0;E<x.count;E++){const _=b.getY(E),S=x.getY(E);_>.38&&S>-y*.15?g.copy(d).lerp(f,fe.clamp((_-.3)*1.4,0,1)):S<-y*.25?g.copy(h):g.copy(d),w[E*3]=g.r,w[E*3+1]=g.g,w[E*3+2]=g.b}M.setAttribute("color",new Ie(w,3));const L=new Z(M,s);L.position.set(a*p*2.2,1.75+v*(r-1.65)/u,0),L.rotation.y=v*.72+o*.5,L.castShadow=!0,L.receiveShadow=!0,e.add(L)}return e}function Ed(i,t,e,n){i.computeVertexNormals();const s=i.attributes.position,o=i.attributes.normal,r=new Float32Array(s.count*3),a=new yt;for(let c=0;c<s.count;c++){const l=o.getY(c),u=s.getY(c);l>.35&&u>-.1?a.copy(e).lerp(n,fe.clamp((l-.25)*1.35,0,1)):u<-.25?a.copy(t):a.copy(e),r[c*3]=a.r,r[c*3+1]=a.g,r[c*3+2]=a.b}i.setAttribute("color",new Ie(r,3))}function Ad(i,t,e,n,s,o,r,a){const c=new Ts(i,2),l=c.attributes.position;for(let u=0;u<l.count;u++){const h=l.getX(u),d=l.getY(u),f=l.getZ(u),g=1+.16*Math.sin(h*3.8+t)*Math.cos(f*3.5-t*.7)+.08*Math.sin(d*5.2+t);l.setXYZ(u,h*e*g,d*n*g,f*s*g)}return Ed(c,o,r,a),c}function K0(i=0,t=!0){const e=new Ht,n=Th(),s=Ka(),o=5.6+i%3*.65,r=new Z(new jt(.14,.36,o,8),n);r.position.y=o*.5,r.castShadow=!0,e.add(r);const a=new yt(t?1123354:1256987),c=new yt(t?2245936:2644534),l=new yt(t?15397883:4949837);for(let u=0;u<8;u++){const h=u/7,d=u*2.35+i*.9,f=(1-h*.74)*1.5,g=Math.cos(d)*f*.65,v=Math.sin(d)*f*.65,p=2.35+h*(o-2);if(u<5){const x=Math.max(.75,f*.98),b=new Z(new jt(.035,.08,x,5),n);b.position.set(g*.5,p-.15,v*.5),b.rotation.set(Math.sin(d)*1.15,0,-Math.cos(d)*1.15),e.add(b)}const m=1.08-h*.36+u%2*.16,y=Ad(m,u*1.7+i,1.28,.54,1.22,a,c,l),M=new Z(y,s);M.position.set(g,p,v),M.rotation.y=d,M.castShadow=!0,M.receiveShadow=!0,e.add(M)}return e}function Z0(i=0,t=!1){const e=new Ht,n=E5(),s=Ka(),o=4.8+i%3*.55,r=(i%3-1)*.11,a=new Z(new jt(.08,.21,o,8),n);a.position.set(r*.4,o*.5,0),a.rotation.z=-r,a.castShadow=!0,e.add(a);const c=i%3===1,l=new yt(c?7032342:2378274),u=new yt(c?12750375:4620340),h=new yt(t?15660282:c?16173381:8173650);for(let d=0;d<7;d++){const f=d*1.9+i,g=d===6?0:.72+d%2*.28,v=2.55+d/6*(o-2.2),p=r+Math.cos(f)*g,m=Math.sin(f)*g;if(d<4){const b=new Z(new jt(.025,.055,1.15,5),n);b.position.set(p*.55,v-.3,m*.55),b.rotation.set(Math.sin(f)*.75,0,-Math.cos(f)*.75),e.add(b)}const y=.82+d%2*.22,M=Ad(y,d*2.1+i,1.18,.88,1.12,l,u,h),x=new Z(M,s);x.position.set(p,v,m),x.castShadow=!0,x.receiveShadow=!0,e.add(x)}return e}function j0(i=0,t=!1){const e=new Ht,n=Th(),s=Ka(),o=new yt(t?3885346:4867363),r=new yt(t?6453305:8025149),a=new yt(t?9414227:10722648),c=4+i%3;for(let l=0;l<c;l++){const u=l/c*Math.PI*2+i*.7,h=1.2+(i+l)%3*.35,d=new Z(new jt(.035,.1,h,5),n);d.position.set(Math.cos(u)*.22,h*.42,Math.sin(u)*.22),d.rotation.set(Math.sin(u)*.52,0,-Math.cos(u)*.52),d.castShadow=!0,e.add(d);const f=new Ts(.46+l%2*.16,1);f.scale(1.25,.68,1.15),Ed(f,o,r,a);const g=new Z(f,s);g.position.set(Math.cos(u)*.54,h*.85,Math.sin(u)*.54),g.castShadow=!0,e.add(g)}return e}function R5(i,t,e=0){return i==="desert"?j0(e,!1):i==="steppe"?e%3===0?Z0(e,t):e%3===1?j0(e,!0):K0(e,t):i==="taiga"?e%3===0?K0(e,t):Vc(e,t):i==="canyon"&&e%4===0?Z0(e,t):Vc(e,t)}function Jl(i,t="glacier",e=!0){const n=new Ts(1,2),s=n.attributes.position;for(let g=0;g<s.count;g++){const v=s.getX(g),p=s.getY(g),m=s.getZ(g),y=Math.sin(v*2.4+i)*Math.cos(m*2.1-i*.7),M=Math.abs(Math.sin(p*3.8+v*1.9+i*1.3)),x=.74+.28*y+.16*M,b=p<-.2?p*.65:p*x*.86;s.setXYZ(g,v*x,b,m*x)}n.computeVertexNormals();const o=n.attributes.normal,r=new Float32Array(s.count*3);let a=new yt(15594747),c=new yt(10135736),l=new yt(5397608),u=new yt(6185812),h=new yt(2896960);t==="desert"?(a=new yt(14395496),c=new yt(12880719),l=new yt(10381884),u=new yt(8868909),h=new yt(6043676)):e||(t==="taiga"?(a=new yt(6057545),c=new yt(7173229),l=new yt(4936269),u=new yt(4152889),h=new yt(2699051)):t==="steppe"?(a=new yt(10916724),c=new yt(9206627),l=new yt(6904910),u=new yt(8156241),h=new yt(4340016)):(a=new yt(9734012),c=new yt(7892324),l=new yt(5721671),u=new yt(7236182),h=new yt(3419948)));const d=new yt;for(let g=0;g<s.count;g++){const v=o.getY(g),p=s.getY(g),m=s.getX(g);v>.5&&p>.02?d.copy(a):v>.34&&p>-.1?d.copy(c):p<-.25?d.copy(h):Math.sin(m*4.5+i)>.45?d.copy(u):d.copy(l),r[g*3]=d.r,r[g*3+1]=d.g,r[g*3+2]=d.b}n.setAttribute("color",new Ie(r,3));const f=new Z(n,A5());return f.castShadow=!0,f.receiveShadow=!0,f}function J0(i=0,t="glacier",e=!0){const n=new Ht,s=Jl(i,t,e),o=1.25+i*7%10*.22,r=.95+i*3%7*.2,a=1.15+i*5%9*.2;s.scale.set(o,r,a),s.position.y=r*.32,s.rotation.set(i%3*.15,i*.85,i%4*.12),n.add(s);const c=2+i%2;for(let l=0;l<c;l++){const u=Jl(i+l*3.7+1.1,t,e),h=l/c*Math.PI*2+i*.6,d=Math.max(o,a)*.72+.35,f=.45+(i+l)%4*.18;u.scale.set(f*1.15,f*.75,f),u.position.set(Math.cos(h)*d,f*.2,Math.sin(h)*d),u.rotation.set(.1*l,h,.15),n.add(u)}return{group:n,radius:Math.max(o,a)*.8}}function C5(i,t){const e=new Ht,n=new St({color:5914672,roughness:.9}),s=document.createElement("canvas");s.width=512,s.height=192;const o=s.getContext("2d");o.fillStyle="#6b4a30",o.fillRect(0,0,512,192);for(let l=0;l<260;l++)o.fillStyle=l%2?"rgba(40, 24, 14, 0.16)":"rgba(190, 150, 110, 0.10)",o.fillRect(0,l*47%192,512,1+l%3);o.fillStyle="#f3e7cf",o.textAlign="center",o.textBaseline="middle",o.font="bold 56px sans-serif",o.fillText(i,256,70,480),o.font="bold 48px sans-serif",o.fillText(t,256,136,480);const r=new an(s);r.colorSpace=Ne,r.anisotropy=4;const a=new St({map:r,roughness:.85});for(const l of[-1.05,1.05]){const u=new Z(new jt(.08,.1,2.5,8),n);u.position.set(l,1.15,0),u.castShadow=!0,e.add(u)}const c=new Z(new ge(2.5,.94,.09),[n,n,n,n,a,a]);return c.position.set(0,1.85,.06),c.castShadow=!0,e.add(c),{group:e,radius:1.1}}function P5(i){const t=new Ht,e=new St({color:3359061,roughness:.7,metalness:.4}),n=new St({map:p5(i),roughness:.45}),s=new Z(new jt(.05,.05,1.5,6),e);s.position.y=.75,s.castShadow=!0;const o=new Z(new ge(.95,.95,.08),n);return o.position.y=1.45,o.castShadow=!0,t.add(s,o),t}function I5(i=8.6,t=18){const e=new Ht,n=new St({color:6044964,roughness:.88}),s=new St({color:8016948,roughness:.85}),o=Math.floor(t/.85),r=new ge(i,.22,.72);for(let a=0;a<o;a++){const c=-t*.5+(a+.5)*(t/o),l=new Z(r,s);l.position.set(0,.11,c),l.receiveShadow=!0,l.castShadow=!0,e.add(l)}for(const a of[-i*.48,i*.48]){const c=new Z(new ge(.28,.42,t),n);c.position.set(a,.55,0),c.castShadow=!0,e.add(c);for(let l=-t*.45;l<=t*.46;l+=t*.3){const u=new Z(new jt(.14,.16,2.2,6),n);u.position.set(a,-.35,l),u.castShadow=!0,e.add(u)}}return e}function D5(i){const t=new Ht,e=new St({color:16103168,metalness:.72,roughness:.28}),n=new St({color:16317180,roughness:.72}),s=new St({color:12131356,roughness:.65}),o=new St({color:6583435,roughness:.9,flatShading:!0}),r=new St({color:12751707,roughness:.92,flatShading:!0}),a=new St({color:6044964,roughness:.86});let c=4.5;switch(i){case"center_of_asia":{const l=new St({color:3359061,roughness:.78}),u=new St({color:11817737,metalness:.65,roughness:.32}),h=new St({color:16707722,emissive:16096779,emissiveIntensity:.95}),d=new Z(new jt(5.6,6.2,.45,12),l);d.position.y=.22;const f=new Z(new jt(4.2,4.6,.5,12),o);f.position.y=.68;const g=new Z(new jt(2.6,3,.55,12),l);g.position.y=1.2;const v=new Z(new Ze(4.25,.08,8,28),e);v.rotation.x=Math.PI/2,v.position.y=.94,t.add(d,f,g,v);for(let w=0;w<3;w++){const L=w/3*Math.PI*2,E=new Ht;E.position.set(Math.cos(L)*1.45,1.45,Math.sin(L)*1.45),E.rotation.y=-L;const _=new Z(new jt(.24,.38,2.3,8),u);_.position.y=1.15,_.rotation.z=.22;const S=new Z(new _e(.32,8,8),e);S.position.set(-.22,2.3,0),E.add(_,S),t.add(E)}const p=new Z(new _e(1.55,22,16),e);p.position.y=4.15;const m=new Z(new Ze(1.62,.06,8,28),u);m.rotation.x=Math.PI/2,m.position.y=4.15;const y=new Z(new Ze(1.62,.05,8,28),u);y.position.y=4.15,t.add(p,m,y);const M=new Z(new jt(.14,.62,10.5,3),e);M.position.y=10.4;const x=new Z(new Ze(.45,.06,8,18),e);x.position.y=16;const b=new Z(new Qn(.16,.42,6,8),e);b.rotation.z=Math.PI/2,b.position.y=16.05,t.add(M,x,b);for(let w=0;w<4;w++){const L=w/4*Math.PI*2+Math.PI/4,E=Math.cos(L)*4.9,_=Math.sin(L)*4.9,S=new Z(new jt(.06,.09,2.4,6),l);S.position.set(E,1.4,_);const C=new Z(new _e(.2,8,8),h);C.position.set(E,2.7,_),t.add(S,C)}c=5.8;break}case"por_bazhyn":{const h=[[0,-7,14,1.1],[0,7,14,1.1],[-7,0,1.1,14],[7,0,1.1,14]];for(const[g,v,p,m]of h){const y=new Z(new ge(p,3.2,m),r);y.position.set(g,3.2*.5,v),y.castShadow=!0,t.add(y)}for(const g of[-14*.5,14*.5])for(const v of[-14*.5,14*.5]){const p=new Z(new ge(2.1,4.4,2.1),r);p.position.set(g,2.2,v),p.castShadow=!0,t.add(p)}const d=new Z(new ge(4.8,2.8,4.8),r);d.position.y=1.4;const f=new Z(new Be(4,2,4),s);f.rotation.y=Math.PI/4,f.position.y=3.8,t.add(d,f),c=7.8;break}case"khuree_temple":{const l=new Z(new ge(8.4,1,8.4),o);l.position.y=.5;const u=new Z(new ge(6.2,3.4,6.2),n);u.position.y=2.7;const h=new Z(new Be(5.2,1.6,4),e);h.rotation.y=Math.PI/4,h.position.y=5.2;const d=new Z(new ge(3.4,1.8,3.4),s);d.position.y=6.2;const f=new Z(new Be(3.2,1.6,4),e);f.rotation.y=Math.PI/4,f.position.y=7.9,t.add(l,u,h,d,f),c=5.2;break}case"uttugh_kaya":{const l=new Z(new fi(2.8,1),o);l.scale.set(1,2.6,.9),l.position.set(-3.2,3.2,0);const u=l.clone();u.position.x=3.2;const h=new Z(new fi(3.4,1),o);h.scale.set(1.85,.72,.9),h.position.set(0,7.2,0),t.add(l,u,h),c=5.2;break}case"khayirakan_peak":case"chonaar_dash":case"glacier_peak":{const l=new Z(new ge(3.6,.9,3.6),o);l.position.y=.45;const u=new Z(new jt(1.1,1.5,2.2,12),n);u.position.y=2;const h=new Z(new Be(.75,2.8,10),e);h.position.y=4.4;const d=new Z(new Be(7.2,13.5,6),i==="glacier_peak"?n:o);d.position.set(0,6.2,-9.5),t.add(l,u,h,d),c=4.2;break}case"kizhi_kozhee":case"deer_stone":case"biosphere_stele":case"dus_dag":{const l=new Z(new jt(2.6,3.4,.9,10),r);l.position.y=.45;const u=new Z(new ge(1.3,4.6,.85),o);u.position.y=2.8,u.rotation.z=.04;const h=new Z(new _e(.65,8,8),i==="biosphere_stele"?e:o);h.position.y=5.4,t.add(l,u,h),c=3.6;break}case"scythian_kurgan":{const l=new Z(new jt(7.8,9.2,2.4,16),o);l.position.y=1.2;const u=new Z(new jt(3.8,5.4,1.6,12),o);u.position.y=2.8;const h=new Z(new Be(.9,3.4,6),e);h.position.y=5.1,t.add(l,u,h),c=8.6;break}case"mine_headframe":{for(const u of[-1.6,1.6])for(const h of[-1.6,1.6]){const d=new Z(new jt(.14,.22,9,6),o);d.position.set(u*.75,4.4,h*.75),d.rotation.set(h*.1,0,-u*.1),t.add(d)}const l=new Z(new Ze(1.3,.16,8,16),s);l.position.set(0,8.6,0),t.add(l),c=3.5;break}case"todzha_chum":default:{const l=new Z(new Be(3.4,5.2,12),a);l.position.y=2.6;for(let u=0;u<6;u++){const h=u/6*Math.PI*2,d=new Z(new jt(.05,.08,6.2,5),a);d.position.set(Math.cos(h)*.35,3.1,Math.sin(h)*.35),d.rotation.set(Math.sin(h)*.38,0,-Math.cos(h)*.38),t.add(d)}t.add(l),c=3.6;break}}return t.traverse(l=>{l instanceof Z&&(l.castShadow=!0,l.receiveShadow=!0)}),{group:t,radius:c}}function z5(){const i=new Ht,t=new St({color:15680580,roughness:.42,emissive:8330525,emissiveIntensity:.35}),e=new St({color:16436245,roughness:.35,emissive:8736014,emissiveIntensity:.35}),n=new Z(new ge(.58,.72,.32),t);n.position.y=.55,n.castShadow=!0,i.add(n);const s=new Z(new ge(.6,.16,.34),e);s.position.y=.55,i.add(s);const o=new Z(new jt(.05,.06,.24,6),e);return o.position.set(.16,.96,0),o.rotation.z=-.35,i.add(o),i}function k5(i=0){const t=new Ht,e=[14866888,14205861,13358561,15125682,13935475],n=e[i%e.length],s=new St({color:n,roughness:.85}),o=new St({color:i%3===0?8330525:3359061,roughness:.78}),r=new St({color:3718648,roughness:.25,emissive:988970,emissiveIntensity:.35}),a=9+i%3*3.2,c=8+(i+1)%2*2.5,l=3+i%3,u=l*3.2,h=new Z(new ge(a,u,c),s);h.position.y=u*.5,h.castShadow=!0,h.receiveShadow=!0,t.add(h);const d=new Z(new ge(a+.6,.65,c+.6),o);d.position.y=u+.32,d.castShadow=!0,t.add(d);for(let f=0;f<l;f++){const g=2+f*3.1,v=new Z(new ge(a*.78,1.35,c+.12),r);v.position.y=g,t.add(v)}return t}function Q0(){const i=new Ht,t=new St({color:1976635,roughness:.6,metalness:.4}),e=new St({color:16707722,emissive:16498468,emissiveIntensity:1}),n=new Z(new jt(.07,.12,4.6,6),t);n.position.y=2.3,n.castShadow=!0,i.add(n);const s=new Z(new ge(.9,.08,.08),t);s.position.set(.4,4.55,0),i.add(s);const o=new Z(new _e(.2,8,8),e);return o.position.set(.78,4.45,0),i.add(o),i}function N5(i=12){const t=new Ht,e=new St({color:6583435,roughness:.85}),n=new St({color:988970,roughness:.5,metalness:.5}),s=new Z(new ge(.65,1.05,i),e);s.position.y=.52,s.castShadow=!0,s.receiveShadow=!0,t.add(s);const o=new Z(new ge(.14,.12,i),n);return o.position.y=1.25,t.add(o),t}const Sr=(i,t,e)=>i<t?t:i>e?e:i,qe=(i,t,e)=>i+(t-i)*e,pi=(i,t,e)=>{const n=Sr((e-i)/(t-i),0,1);return n*n*(3-2*n)},Fe=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ji=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),n=Math.imul(n^n>>>15,2246822519),((n^n>>>16)>>>0)/4294967296};function Yi(i,t,e,n={},s=1){const r=document.createElement("canvas");r.width=r.height=512;const a=r.getContext("2d");e(a,512,Fe(t));const c=new an(r);return c.wrapS=c.wrapT=en,c.repeat.set(1/i,1/i),c.colorSpace=Ne,c.anisotropy=8,new St({map:c,bumpMap:c,bumpScale:s,roughness:.9,vertexColors:!0,...n})}const ds=(i,t={})=>new St({color:i,roughness:.8,vertexColors:!0,...t});function nr(i,t,e,n,s,o){for(let r=0;r<n;r++){const[a,c,l]=[e()*t,e()*t,o*(.3+.7*e())];for(const u of[-t,0,t])for(const h of[-t,0,t]){if(a+u+l<0||a+u-l>t||c+h+l<0||c+h-l>t)continue;const d=i.createRadialGradient(a+u,c+h,0,a+u,c+h,l);d.addColorStop(0,s[r%s.length]),d.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=d,i.fillRect(a+u-l,c+h-l,l*2,l*2)}}}const tu=(i,t,e,n,s,o)=>{for(let r=0;r<n;r++)i.fillStyle=e()<.6?s:o,i.fillRect(e()*t,e()*t-60,.6+e()*1.6,40+e()*200)};function U5(){const i=(t,e,n=64)=>Yi(2,e,(s,o,r)=>{s.fillStyle=t,s.fillRect(0,0,o,o);for(let a=0;a<o;a+=n)s.fillStyle=`rgba(${r()<.5?"20,12,6":"235,215,190"},${.05+.13*r()})`,s.fillRect(a,0,n,o);tu(s,o,r,700,"rgba(25,15,8,.22)","rgba(240,222,196,.12)");for(let a=0;a<o;a+=n)s.fillStyle="rgba(8,5,3,.85)",s.fillRect(a-1.5,0,3,o)});return{felt:Yi(2.6,3,(t,e,n)=>{t.fillStyle="#cbbfa6",t.fillRect(0,0,e,e),nr(t,e,n,46,["rgba(120,104,80,.13)","rgba(255,252,242,.22)","rgba(96,88,76,.10)"],130);for(let s=0;s<5200;s++){t.strokeStyle=n()<.5?"rgba(90,78,60,.10)":"rgba(255,253,246,.14)";const[o,r,a]=[n()*e,n()*e,n()*6.3];t.beginPath(),t.moveTo(o,r),t.lineTo(o+Math.cos(a)*9,r+Math.sin(a)*9),t.stroke()}},{roughness:1},.7),log:Yi(1.6,5,(t,e,n)=>{t.fillStyle="#84705a",t.fillRect(0,0,e,e),nr(t,e,n,26,["rgba(50,36,24,.30)","rgba(176,160,138,.26)"],90),tu(t,e,n,1500,"rgba(30,20,12,.30)","rgba(214,198,172,.16)")}),boards:i("#8a7358",7),shingle:i("#6d6459",9,86),end:ds(11571818,{roughness:.9}),sheet:Yi(1.28,11,(t,e,n)=>{for(let s=0;s<e;s++){const o=206+30*Math.cos(s/e*Math.PI*16);t.fillStyle=`rgb(${o},${o},${o})`,t.fillRect(s,0,1,e)}nr(t,e,n,12,["rgba(120,72,40,.16)","rgba(80,80,84,.14)"],80)},{roughness:.62,metalness:.15},2.2),concrete:Yi(3,13,(t,e,n)=>{t.fillStyle="#8d8b86",t.fillRect(0,0,e,e),nr(t,e,n,40,["rgba(40,38,36,.20)","rgba(200,198,190,.18)"],110);for(let s=0;s<6e3;s++)t.fillStyle=n()<.5?"rgba(30,30,30,.22)":"rgba(225,222,214,.2)",t.fillRect(n()*e,n()*e,1.5,1.5)}),stone:Yi(2,19,(t,e,n)=>{t.fillStyle="#d8d3ca",t.fillRect(0,0,e,e),nr(t,e,n,60,["rgba(96,88,78,.22)","rgba(250,246,238,.25)","rgba(128,120,84,.16)"],90);for(let s=0;s<9e3;s++)t.fillStyle=n()<.55?"rgba(60,54,48,.22)":"rgba(255,252,246,.25)",t.fillRect(n()*e,n()*e,1.6,1.6)}),brick:Yi(1,15,(t,e,n)=>{t.fillStyle="#8f8a82",t.fillRect(0,0,e,e);for(let s=0;s<16;s++)for(let o=-1;o<4;o++)t.fillStyle=`hsl(${10+8*n()},${32+12*n()}%,${29+12*n()}%)`,t.fillRect(o*128+s%2*64+3,s*32+3,122,26)}),paint:ds(13617860,{roughness:.7}),metal:ds(16777215,{roughness:.42,metalness:.55}),rope:ds(7034432,{roughness:1}),rubber:ds(1513498,{roughness:.92}),glass:ds(1712937,{roughness:.08,metalness:.2}),snow:ds(14673646,{roughness:.75})}}let F5=null;const nn=()=>F5??=U5();function Lr(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=Math.round(512*t/i);const o=s.getContext("2d");o.fillStyle=e,o.fillRect(0,0,s.width,s.height),o.textAlign="center",o.textBaseline="middle",n(o,s.width,s.height);const r=Fe(17);for(let u=0;u<120;u++)o.fillStyle=`rgba(70,58,44,${.03+.06*r()})`,o.fillRect(r()*s.width,r()*s.height,2+r()*5,10+r()*60);const a=new an(s);a.colorSpace=Ne,a.anisotropy=8;const c=new St({map:a,roughness:.6});return new Z(new Pe(i,t),c)}const B5=new R(0,1,0);class yn{own=new Map;add(t,e,n,s=16777215){let o=e.index?e.toNonIndexed():e;n&&(o=o.applyMatrix4(n));const r=new yt(s),a=o.attributes.position.count,c=new Float32Array(a*3);for(let u=0;u<a;u++)c.set([r.r,r.g,r.b],u*3);o.setAttribute("color",new Ie(c,3));const l=this.own.get(t);return l?l.push(o):this.own.set(t,[o]),this}box(t,[e,n,s],[o,r,a],c,[l,u,h]=[0,0,0]){const d=new ge(e,n,s),f=d.attributes.uv;[[s,n],[s,n],[e,s],[e,s],[e,n],[e,n]].forEach(([v,p],m)=>{for(let y=m*4;y<m*4+4;y++)f.setXY(y,f.getX(y)*v+o,f.getY(y)*p+r)});const g=new oe().makeRotationFromEuler(new zn(l,u,h)).setPosition(o,r,a);return this.add(t,d,g,c)}rod(t,e,n,s,o=s,r,a=8,c){const l=new R(...e),u=new R(...n).sub(l),h=u.length(),d=new jt(o,s,h,a,1,!0),f=d.attributes.uv;for(let p=0;p<f.count;p++)f.setXY(p,f.getX(p)*s*6.28+e[1]*3.7,f.getY(p)*h+e[0]+e[2]);const g=new es().setFromUnitVectors(B5,u.clone().normalize()),v=new oe().compose(l.addScaledVector(u,.5),g,new R(1,1,1));this.add(t,d,v,r);for(const p of c?[-1,1]:[]){const m=new is(p<0?s:o,a);m.rotateX(-p*Math.PI/2).translate(0,p*h/2,0),this.add(c,m,v,r)}return this}build(){const t=new Ht;for(const[e,n]of this.own){const s=new Z(Sd(n),e);s.castShadow=s.receiveShadow=!0,t.add(s)}return t}}const Wc=1.55,ir=3,mn={radius:.62,high:2.72};function O5(i=1){const{felt:t,rope:e,boards:n,paint:s,metal:o,log:r,end:a}=nn(),c=Fe(i*31+7),l=new yn,u=72,h=new yt(16777215).lerp(new yt(13220251),c()*.5),d=_=>{if(_<1)return ir*(.985+.03*Math.sin(_*Math.PI));const S=_-1;return ir+(mn.radius-ir)*S},f=_=>{if(_<1)return Wc*_;const S=_-1;return Wc+(mn.high-Wc)*(S+.09*Math.sin(S*Math.PI))},[g,v]=[c()*6,c()*6],p=(_,S,C,D,z,U=0,O=Math.PI*2)=>{const H=[],K=[],F=[];for(let Q=0;Q<=C;Q++){const ct=_+(S-_)*Q/C;for(let Mt=0;Mt<=u;Mt++){const Bt=U+(O-U)*Mt/u,st=.012*Math.sin(Bt*24+g)+.014*Math.sin(Bt*7+v+ct*2)+.008*Math.sin(Bt*41+ct*5),k=d(ct)+D+st*(ct>1.7?.3:1);if(H.push(Math.sin(Bt)*k,f(ct)+(ct>1?D:0),Math.cos(Bt)*k),K.push(Bt*ir,ct*1.8+(ct>1?.4:0)),Mt&&Q){const ft=Q*(u+1)+Mt,[ut,It,Nt]=[ft-u-2,ft-u-1,ft-1];F.push(ut,It,Nt,It,ft,Nt)}}}const rt=new Me;rt.setAttribute("position",new te(H,3)),rt.setAttribute("uv",new te(K,2)),rt.setIndex(F),rt.computeVertexNormals(),l.add(t,rt,void 0,z)};p(0,1,8,0,h),p(.9,1.02,2,.035,h.clone().multiplyScalar(.95)),p(1,2,12,.03,h),p(.92,1.93,12,.05,h.clone().multiplyScalar(1.04),1.9,4.4),p(-.02,.17,2,.05,9273449);const m=(_,S,C,D,z)=>{const U=[];for(let O=0;O<=48;O++){const H=D+(z-D)*O/48,K=d(_)+S;U.push(new R(Math.sin(H)*K,f(_)+.015*Math.sin(H*5+_*9),Math.cos(H)*K))}l.add(e,new To(new _s(U),72,C,5),void 0,16777215)};for(const _ of[.3,.58,.84])for(const S of[0,.045])m(_+S,.045,.014,.24,6.04);for(let _=0;_<10;_++){const S=_/10*Math.PI*2+.3,C=Array.from({length:9},(D,z)=>{const U=1.98-z/8*1.13,O=S+(_%2?1:-1)*(z/8)*.42,H=d(U)+.07;return new R(Math.sin(O)*H,f(U)+(U>1?.06:0),Math.cos(O)*H)});l.add(e,new To(new _s(C),14,.013,4))}const y=new Ze(mn.radius,.05,8,32).rotateX(Math.PI/2).translate(0,mn.high+.06,0);l.add(s,y,void 0,10108190);for(const _ of[-.24,0,.24]){const S=Math.sqrt(mn.radius**2-_*_);for(const C of[0,1]){const[D,z]=[-S,S].map(U=>C?[U,mn.high+.08,_]:[_,mn.high+.08,U]);l.rod(s,D,z,.018,.018,10108190,5)}}const M=new is(mn.radius,24).rotateX(-Math.PI/2).translate(0,mn.high,0);l.add(s,M,void 0,788743);const x=new Pe(1.7,1.15,10,6).rotateX(-Math.PI/2),b=x.attributes.position;for(let _=0;_<b.count;_++){const[S,C]=[b.getX(_),b.getZ(_)-.52];b.setXYZ(_,S,mn.high+.15-Math.max(0,Math.hypot(S,C)-.55)*.46,C)}x.computeVertexNormals(),l.add(t,x,void 0,h),l.rod(o,[.2,mn.high-.1,.24],[.2,mn.high+.95,.24],.065,.065,4933444,10),l.rod(o,[.2,mn.high+.98,.24],[.2,mn.high+1.08,.24],.13,.02,3814964,10);const w=ir+.02;l.box(n,[1.22,.1,.34],[0,.07,w],10257512);for(const _ of[-1,1])l.box(s,[.12,1.5,.3],[_*.55,.78,w],9057299),l.box(s,[.46,1.32,.05],[_*.243,.77,w+.04],11029018),l.box(s,[.32,.5,.03],[_*.243,1.06,w+.07],2449802),l.box(s,[.32,.42,.03],[_*.243,.46,w+.07],2449802),l.box(s,[.17,.17,.025],[_*.243,1.06,w+.085],14263601,[0,0,Math.PI/4]),l.box(s,[.15,.15,.025],[_*.243,.46,w+.085],14263601,[0,0,Math.PI/4]);l.box(s,[1.22,.13,.36],[0,1.55,w-.02],9057299),l.rod(o,[.05,.72,w+.09],[.05,.86,w+.09],.012,.012,2236962,5);const L=1.75;for(let _=0;_<5;_++)for(let S=0;S<9-_;S++){const C=(S-4+_/2)*.17,[D,z]=[Math.sin(L)*3.75+Math.cos(L)*C,Math.cos(L)*3.75-Math.sin(L)*C],U=.24+.05*c(),O=.08+_*.145,H=new yt(16777215).multiplyScalar(.7+.5*c());l.rod(r,[D-Math.sin(L)*U,O,z-Math.cos(L)*U],[D+Math.sin(L)*U,O,z+Math.cos(L)*U],.078,.07,H,6,a)}const E=l.build();return E.userData.chimneyOffset=new R(.2,mn.high+1.2,.24),E}function G5(i=1){const{felt:t,log:e,boards:n,end:s}=nn(),o=Fe(i*19+2),r=new yn,[a,c,l,u]=[4.2,2.7,.24,.34],[h,d]=[44,8],f=[],g=[],v=[];for(let y=0;y<=d;y++)for(let M=0;M<=h;M++){const x=u/2+M/h*(Math.PI*2-u),b=y/d,w=(c*(1-b)+l*b)*(1+.018*Math.sin(M*2.5)+.02*(o()-.5));if(f.push(Math.sin(x)*w,a*.92*b,Math.cos(x)*w),g.push(x*c,b*4),M&&y){const L=y*(h+1)+M,[E,_,S]=[L-h-2,L-h-1,L-1];v.push(E,_,S,_,L,S)}}const p=new Me;p.setAttribute("position",new te(f,3)),p.setAttribute("uv",new te(g,2)),p.setIndex(v),p.computeVertexNormals(),r.add(t,p,void 0,[12032626,13944228,11111011][i%3]),r.box(n,[.95,1.5,.04],[0,.78,c*.83],7032888,[-.52,0,0]);for(let y=0;y<16;y++){const M=y/16*Math.PI*2+o()*.2,[x,b]=[Math.sin(M),Math.cos(M)],w=new yt(16777215).multiplyScalar(.6+.4*o());r.rod(e,[x*c*1.03,-.1,b*c*1.03],[-x*.42,a*(1.1+.08*o()),-b*.42],.05,.03,w,6,s)}const m=r.build();return m.userData.chimneyOffset=new R(0,a*1.05,0),m}function Rd(i,t,e,n,s,o){const{log:r,end:a}=nn(),c=s*1.8;for(let l=0;l<n;l++)for(const u of[-1,1]){const h=()=>new yt(16777215).multiplyScalar(.78+.4*o()),[d,f]=[t/2+.25+.1*o(),e/2+.25+.1*o()],g=.18+l*c;i.rod(r,[-d,g,u*e/2],[d,g,u*e/2],s,s*.93,h(),9,a),i.rod(r,[u*t/2,g+c/2,-f],[u*t/2,g+c/2,f],s,s*.93,h(),9,a)}return .18+n*c}function H5(i=1){const{boards:t,shingle:e,paint:n,glass:s,brick:o,log:r,snow:a,end:c}=nn(),l=Fe(i*53+11),u=new yn,[h,d]=[6.4,5],f=Rd(u,h,d,9,.135,l),g=d/2+.12,v=1.35;for(const x of[-1,1]){const b=new Pr([new gt(-d/2-.1,0),new gt(d/2+.1,0),new gt(0,v)]),w=new mh(b).rotateY(x*Math.PI/2).translate(x*h/2,f-.05,0);u.add(t,w,void 0,13615275)}const p=Math.atan2(v,d/2),m=Math.hypot(v,d/2)+.55;for(const x of[-1,1]){const b=(w,L)=>[0,f+v-Math.sin(p)*w+Math.cos(p)*L,x*(Math.cos(p)*w+Math.sin(p)*L)];u.box(e,[h+1,.07,m],b(m/2,.02),16777215,[x*p,0,0]),x<0&&u.box(a,[h+.86,.09,m*.86],b(m*.45,.08),16777215,[x*p,0,0]);for(const w of[-1,1])u.box(t,[.05,.2,m],[w*(h/2+.51),b(m/2,0)[1],b(m/2,0)[2]],10193524,[x*p,0,0])}u.rod(r,[-h/2-.5,f+v+.06,0],[h/2+.5,f+v+.06,0],.09,.09,12168088,7,c);const y=(x,b,w,L,E,_=g)=>{if(u.box(n,[w+.24,L+.24,.1],[x,b,_],4161446),E){u.box(t,[w,L,.08],[x,b,_+.03],10255706),u.box(t,[w*.94,.12,.05],[x,b+L*.3,_+.08],7823434,[0,0,0]),u.box(t,[w*.94,.12,.05],[x,b-L*.3,_+.08],7823434,[0,0,0]);return}u.box(s,[w,L,.05],[x,b,_+.04]),u.box(n,[.05,L,.04],[x,b,_+.075],15265004),u.box(n,[w,.05,.04],[x,b+L*.16,_+.075],15265004),u.box(n,[w+.42,.16,.14],[x,b+L/2+.17,_+.03],4161446)};y(1.75,.98,.86,1.72,!0),y(-.2,1.35,.78,.86,!1),y(-2,1.35,.78,.86,!1),u.box(t,[1.6,.14,1],[1.75,.22,g+.5],11904141),u.box(t,[1.4,.12,.35],[1.75,.08,g+1.12],11048832),u.box(t,[.06,.34,d],[-h/2-.42,.15,0],9140838),u.box(o,[.52,1.5,.52],[-.9,f+v+.25,-.5]),u.box(o,[.64,.14,.64],[-.9,f+v+.95,-.5]);const M=u.build();return M.userData.chimneyOffset=new R(-.9,f+v+1.2,-.5),M}function V5(i=2){const{log:t,boards:e,end:n,snow:s,felt:o}=nn(),r=Fe(i*71+5),a=new yn,[c,l]=[7.2,4],u=Rd(a,c,l,7,.13,r);for(let h=0;h<24;h++){const d=-c/2-.3+h/23*(c+.6);a.rod(t,[d,u+.12,-l/2-.5],[d,u+.26,l/2+.55],.075,.09,new yt(16777215).multiplyScalar(.7+.4*r()),6,n)}return a.box(o,[c+.5,.2,l+.7],[0,u+.34,0],7034422,[-.03,0,0]),a.box(s,[c-.5,.1,l*.6],[-.3,u+.44,-.7],16777215,[-.03,0,0]),a.box(e,[1.7,1.55,.1],[1.4,.88,l/2+.14],9205600),a.box(e,[1.6,.14,.06],[1.4,1.25,l/2+.21],7101e3),a.box(e,[1.6,.14,.06],[1.4,.5,l/2+.21],7101e3),a.build()}function W5(i,t,e,n=3){const{log:s,end:o}=nn(),r=Fe(n*17+3),a=new yn,c=18,l=Array.from({length:c},(h,d)=>{const f=(d+.5)/c*Math.PI*2,g=1/(Math.abs(Math.cos(f))**3+Math.abs(Math.sin(f))**3)**(1/3),[v,p]=[Math.sin(f)*g*i/2,Math.cos(f)*g*t/2];return{x:v,z:p,y:e(v,p)}}),u=()=>new yt(16777215).multiplyScalar(.72+.45*r());return l.forEach(({x:h,y:d,z:f},g)=>{if(a.rod(s,[h,d-.3,f],[h+.06*(r()-.5),d+1.42+.12*r(),f],.07,.055,u(),7,o),g===c-1)return;const v=l[g+1],[p,m]=[v.x-h,v.z-f],y=.25/Math.hypot(p,m);for(const M of[.36,.76,1.16]){const x=()=>.05*(r()-.5);a.rod(s,[h-p*y,d+M+x(),f-m*y],[v.x+p*y,v.y+M+x(),v.z+m*y],.045,.032,u(),6)}}),a.build()}function X5(){const{log:i,end:t}=nn(),e=new yn;for(const n of[-1.3,1.3])e.rod(i,[n,-.3,0],[n,1.45,0],.085,.07,15063236,8,t);return e.rod(i,[-1.6,1.22,.05],[1.6,1.25,.05],.05,.04,14076082,7,t),e.build()}function lo(i,t,e,n,s,o=.36){const{rubber:r}=nn(),a=new Ze(o-.11,.11,8,20);s&&a.rotateX(Math.PI/2),i.add(r,a.translate(t,e,n))}function q5(i){const{concrete:t,sheet:e,metal:n,paint:s,glass:o,rubber:r,snow:a}=nn(),c=new yn,l=11020834,u=15131870;c.box(t,[6.2,.3,1.3],[0,.05,.9]);for(const p of[-2.7,2.7])c.box(n,[.2,3.9,.2],[p,1.95,.9],12172477),c.box(s,[.3,.7,.3],[p,.5,.9],14201146);c.box(e,[7.6,.08,4.3],[0,3.93,.9],15790058,[0,0,0]),c.box(s,[7.6,.06,4.3],[0,4.32,.9],10132636);for(const[p,m,y,M]of[[7.7,.07,0,3.08],[7.7,.07,0,-1.28],[.07,4.43,-3.82,.9],[.07,4.43,3.82,.9]])c.box(s,[p,.34,m],[y,4.2,M],l),c.box(s,[p+.01,.12,m+.01],[y,3.97,M],u);c.box(a,[5.6,.1,2.6],[-.6,4.39,.4]);for(const p of[-1.8,1.8])c.box(s,[1.3,.05,.3],[p,3.87,.9],16777215);for(const p of[-1.2,1.2]){c.box(s,[.74,1.62,.46],[p,1.01,.9],u),c.box(s,[.76,.42,.48],[p,.42,.9],l),c.box(o,[.52,.34,.5],[p,1.45,.9]),c.box(s,[.8,.1,.52],[p,1.86,.9],l);for(const m of[-1,1]){c.box(r,[.09,.3,.12],[p+m*.42,1.15,.98]);const y=new _s([[.42,1.05,1],[.6,.45,1.1],[.62,.36,.95],[.47,1,.85],[.4,1.7,.85]].map(([M,x,b])=>new R(p+m*M,x,b)));c.add(r,new To(y,16,.022,5))}}c.box(t,[6.4,.24,3],[0,.08,-4]),c.box(e,[5.8,2.6,2.4],[0,1.5,-4.1],14605264),c.box(s,[5.84,.34,2.44],[0,.4,-4.1],l),c.box(e,[6.3,.09,3],[0,2.88,-4],9080722,[.05,0,0]),c.box(a,[5.7,.09,1.9],[-.1,2.98,-4.3],16777215,[.05,0,0]);const h=-2.89;c.box(s,[1.02,2.12,.08],[1.7,1.28,h],7238775),c.box(s,[.86,1.96,.06],[1.7,1.24,h+.03],5139325),c.box(o,[.5,.7,.05],[1.7,1.75,h+.05]);for(const[p,m]of[[-1.35,2.1],[.45,.8]])c.box(s,[m+.14,1.16,.07],[p,1.62,h],15921902),c.box(o,[m,1.02,.06],[p,1.62,h+.02]),c.box(s,[.05,1.02,.05],[p+m*.12,1.62,h+.04],15921902);c.box(t,[1.5,.16,.8],[1.7,.16,h+.5]),lo(c,-2.5,.31,h+.45,!0),lo(c,-2.48,.52,h+.42,!0),c.rod(n,[2.55,.2,h+.35],[2.55,.95,h+.35],.24,.24,5925453,12);const d=new Qn(.85,2.6,4,20).rotateZ(Math.PI/2).translate(5.6,1.5,-4.3);c.add(n,d,void 0,14277334);for(const p of[4.6,6.6])c.box(t,[.35,.9,1.5],[p,.42,-4.3]);c.rod(n,[4.7,2.3,-4.3],[4.7,2.75,-4.3],.05,.05,7829367),c.box(s,[2.6,.2,.03],[5.6,1.5,-3.44],l),c.box(t,[1.5,.3,.5],[-5.3,.1,2.6]);for(const p of[-5.85,-4.75])c.box(n,[.12,4.3,.12],[p,2.15,2.6],10330531);c.box(s,[1.5,2.5,.16],[-5.3,3.2,2.6],14079696);const f=c.build(),g=(p,m,y)=>{p.fillStyle="#a82a22",p.fillRect(0,0,m,y*.3),p.fillStyle="#fff",p.font="bold 120px sans-serif",p.fillText("АЗС",m/2,y*.16),p.fillStyle="#23282b",p.font="bold 82px sans-serif",["АИ-92","АИ-95","ДТ"].forEach((M,x)=>p.fillText(M,m/2,y*(.43+x*.21)))};for(const p of[-1,1]){const m=Lr(1.44,2.42,"#f0efe9",g);m.position.set(-5.3,3.2,2.6+p*.09),p<0&&(m.rotation.y=Math.PI),f.add(m)}const v=Lr(4.6,.3,"#a82a22",(p,m,y)=>{p.fillStyle="#fff",p.font="bold 27px sans-serif",p.fillText(i.toUpperCase(),m/2,y/2+1)});return v.position.set(0,4.2,3.125),f.add(v),f.userData.solids=[[-2.7,.9,.35],[-1.2,.9,.6],[1.2,.9,.6],[2.7,.9,.35],[-2,-4.1,1.5],[0,-4.1,1.5],[2,-4.1,1.5],[5.6,-4.3,1.6],[-5.3,2.6,.8]],f}function Y5(i){const{sheet:t,paint:e,boards:n,metal:s,rubber:o,glass:r,snow:a,concrete:c}=nn(),l=new yn,u=3107983,[h,d,f,g]=[5.4,2.35,2.3,.62],v=f/2,p=g+d/2;l.box(t,[h,d,f],[0,p,0],14999764),l.box(e,[h+.03,.5,f+.03],[0,g+.3,0],u),l.box(s,[h+.2,.09,f+.3],[0,g+d+.04,0],10133666),l.box(a,[h-.5,.08,f-.4],[.1,g+d+.12,-.15]),l.box(s,[h,.14,.12],[0,g-.06,.7],3948353),l.box(s,[h,.14,.12],[0,g-.06,-.7],3948353);for(const w of[-1,1]){lo(l,-.45,.36,w*1.02,!1),lo(l,.4,.36,w*1.02,!1);for(const L of[-2.4,2.4])l.box(c,[.32,.56,.32],[L,.26,w*.8])}l.rod(s,[2.7,g-.05,.5],[4,.42,0],.045,.045,3948353),l.rod(s,[2.7,g-.05,-.5],[4,.42,0],.045,.045,3948353);const[m,y]=[-.85,2.9];l.box(e,[y+.12,1.22,.05],[m,1.98,v+.01],4936535),l.box(e,[y,1.1,.05],[m,1.98,v+.025],1315086);const M=Fe(23),x=[11548716,14198314,3899294,5209925,14276300];for(const w of[1.52,1.95]){l.box(n,[y-.1,.04,.14],[m,w,v+.06],10717804);for(let L=0;L<13;L++){const E=.14+.17*M();l.box(e,[.13,E,.1],[m-y/2+.2+L*.21,w+.02+E/2,v+.07],x[Math.floor(M()*x.length)])}}l.box(n,[y+.2,.06,.5],[m,1.4,v+.26],12625023),l.box(t,[y+.1,.05,1.25],[m,2.75,v+.6],u,[.16,0,0]);for(const w of[m-y/2+.1,m+y/2-.1])l.rod(s,[w,1.44,v+.1],[w,2.66,v+1.12],.018,.018,7830397,6);l.box(e,[.92,1.9,.06],[1.8,g+1,v+.02],4936535),l.box(e,[.8,1.78,.06],[1.8,g+.98,v+.04],6171164),l.box(r,[.42,.5,.05],[1.8,g+1.42,v+.06]),l.box(n,[1,.08,.34],[1.8,.46,v+.25],10717804),l.box(n,[1,.08,.34],[1.8,.22,v+.58],10717804);for(let w=0;w<4;w++)lo(l,-2.95+.04*(w%2),.12+w*.21,v+.75,!0);lo(l,-2.3,.37,v+.7,!1);for(const w of[.95,1.22])l.rod(s,[w,0,v+.4],[w,.92,v+.4],.11,.11,2850734,12),l.rod(s,[w,.92,v+.4],[w,1.06,v+.4],.1,.03,2850734,12);for(const w of[2.75,3.05])l.box(e,[.16,.44,.34],[w,.24,v+.45],10300194);l.rod(o,[-3.1,0,-.9],[-3.1,.88,-.9],.29,.29,16777215,14);for(const w of[-1.6,1.6])l.rod(s,[w,g+d,.6],[w,g+d+.95,.6],.035,.035,7830397,6);l.box(e,[4.3,.8,.08],[0,g+d+.66,.66],u);const b=l.build();for(const w of[-1,1]){const L=Lr(4.2,.72,"#24566f",(E,_,S)=>{E.fillStyle="#f3ecd8",E.font="bold 44px sans-serif",E.fillText(i.toUpperCase(),_/2-26,S/2+2,_-110),E.fillStyle="#f2b632";const[C,D]=[_-44,S/2];E.beginPath(),[[8,-36],[-18,6],[-2,6],[-8,36],[18,-8],[2,-8]].forEach(([z,U])=>E.lineTo(C+z,D+U)),E.fill()});L.position.set(0,g+d+.66,.66+w*.045),w<0&&(L.rotation.y=Math.PI),b.add(L)}return b.userData.solids=[[-1.8,0,1.25],[0,0,1.25],[1.8,0,1.25],[-2.9,1.9,.5]],b}const Ql=11117468,eu=16052196,xa=10235682,Ri=14724154;function Tr(i,t,e,n,s,[o,r,a],c){const l=new ge(1,s,1),u=l.attributes.position;for(let d=0;d<u.count;d++){const[f,g]=u.getY(d)>0?n:e;u.setXYZ(d,u.getX(d)*f+o,u.getY(d)+s/2+r,u.getZ(d)*g+a)}const h=l.attributes.uv;for(let d=0;d<h.count;d++)h.setXY(d,h.getX(d)*e[0],h.getY(d)*s);l.computeVertexNormals(),i.add(t,l,void 0,c)}function $5(){const{stone:i,metal:t}=nn(),e=new yn;for(let r=0;r<3;r++)e.box(i,[6.4-r*1.3,.9,6.4-r*1.3],[0,-.1+r*.35,0],Ql);const n=new _e(1.25,32,20).translate(0,2.25,0);e.add(t,n,void 0,8153676);for(const r of[0,1,2]){const a=new Ze(1.27,.035,6,40).rotateX(r===2?Math.PI/2:0).rotateY(r*1.57);e.add(t,a.translate(0,2.25,0),void 0,Ri)}e.rod(i,[0,3.3,0],[0,12.6,0],.78,.2,13221810,3),e.rod(t,[0,12.6,0],[0,13.9,0],.2,.01,Ri,3),e.rod(t,[0,3.35,0],[0,3.6,0],.95,.85,Ri,24);const s=e.build(),o=Lr(1.9,.62,"#4a3a26",(r,a,c)=>{r.fillStyle="#ecd29a",r.font=`bold ${c*.3}px serif`,r.fillText("АЗИЯНЫҢ ТӨВҮ",a/2,c*.32,a*.9),r.fillText("ЦЕНТР АЗИИ",a/2,c*.7,a*.9)});return o.position.set(0,.62,2.56),s.add(o),s}function nu(i,t,e,n,s,o,r){const c=[],l=[],u=(d,f,g)=>{const v=g/8,p=e+(n-e)*v,m=f/8*2-1,y=[m*p,o+s*v**1.6+.4*m**6*(1-v)**3,p],[M,x]=[Math.sin(d*Math.PI/2),Math.cos(d*Math.PI/2)];return[y[0]*x+y[2]*M,y[1],y[2]*x-y[0]*M]};for(let d=0;d<4;d++)for(let f=0;f<8;f++)for(let g=0;g<8;g++)for(const[v,p]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])c.push(...u(d,g+v,f+p)),l.push((g+v)/8*e*2,(f+p)/8*e);const h=new Me;h.setAttribute("position",new te(c,3)),h.setAttribute("uv",new te(l,2)),h.computeVertexNormals(),i.add(t,h,void 0,r),i.box(nn().boards,[e*1.94,.12,e*1.94],[0,o-.02,0],8010282)}function K5(){const{stone:i,paint:t,boards:e,sheet:n,metal:s,glass:o}=nn(),r=new yn;r.box(i,[13.4,2.4,13.4],[0,-.75,0],Ql);for(let a=0;a<3;a++)r.box(i,[3.6,.3+a*.12,.5],[0,.05+a*.06,7.7-a*.45],Ql);Tr(r,t,[10.6,10.6],[9.9,9.9],4.2,[0,.4,0],eu),r.box(t,[10.06,.75,10.06],[0,4.25,0],xa),nu(r,n,6.3,3.6,1.5,4.62,Ri),Tr(r,t,[6.2,6.2],[5.9,5.9],2.1,[0,5.7,0],eu),r.box(t,[6,.5,6],[0,7.75,0],xa),nu(r,n,4.1,.25,2.3,8,Ri),r.rod(s,[0,10.1,0],[0,10.9,0],.34,.16,Ri,16),r.rod(s,[0,10.9,0],[0,11.8,0],.12,.01,Ri,12);for(let a=0;a<4;a++){const c=a*Math.PI/2,l=(u,h,d)=>[u*Math.cos(c)+d*Math.sin(c),h,d*Math.cos(c)-u*Math.sin(c)];for(const u of a?[-3,0,3]:[-3.6,3.6])r.box(t,[1.25,1.75,.16],l(u,2.35,5.14),xa,[0,c,0]),r.box(o,[.85,1.35,.2],l(u,2.35,5.16),16777215,[0,c,0]);for(const u of[-1.6,0,1.6])r.box(o,[.7,.8,.2],l(u,6.85,2.98),16777215,[0,c,0])}r.box(e,[2,2.6,.2],[0,1.75,5.2],11549224);for(const a of[-2.3,-1.35,1.35,2.3])r.rod(t,[a,.4,6.5],[a,3.5,6.5],.17,.15,xa,14),r.box(t,[.5,.22,.5],[a,3.5,6.5],Ri);return r.box(t,[5.4,.4,.4],[0,3.8,6.5],3107699),r.box(n,[6,.12,2],[0,4.2,6.1],Ri,[.24,0,0]),r.build()}function Z5(){const{stone:i,log:t}=nn(),e=new yn,n=11905176,s=(r,a,c,l,u=n)=>e.add(i,new _e(1,20,14).scale(r,a,c).translate(...l),void 0,u);Tr(e,i,[.86,.5],[.74,.42],1.5,[0,-.2,0],n),s(.43,.3,.25,[0,1.3,0]),s(.235,.33,.22,[0,1.74,.02]),s(.25,.13,.235,[0,1.98,0],10523524),s(.04,.09,.05,[0,1.73,.235]);for(const r of[-1,1])s(.05,.02,.03,[r*.09,1.8,.215],8221286),s(.1,.02,.03,[r*.07,1.64,.215],8221286),e.rod(i,[r*.4,1.28,.1],[r*.36,.86,.25],.085,.07,n,10),e.rod(i,[r*.36,.86,.25],[r*.07,.96,.31],.07,.055,n,10);e.rod(i,[0,.9,.33],[0,1.08,.33],.05,.085,10194816,12,i),e.box(i,[.8,.1,.46],[0,.66,.01],9207922);const o=Fe(8);for(let r=0;r<22;r++){const a=r/22*Math.PI*2,c=.14+.14*o(),l=new fi(c,0).scale(1.2,.7,1).rotateY(o()*6);e.add(i,l.translate(Math.cos(a)*1.5,.03,Math.sin(a)*1.5),void 0,10129798)}for(const[r,a]of[[-2.4,-2.4],[2.4,-2.4],[2.4,2.4],[-2.4,2.4]])e.rod(t,[r,-.4,a],[r,.85,a],.07,.06);for(const[r,a]of[[[-2.4,-2.4],[2.4,-2.4]],[[2.4,-2.4],[2.4,2.4]],[[-2.4,2.4],[-2.4,-2.4]]])e.rod(t,[r[0],.72,r[1]],[a[0],.72,a[1]],.045);return e.build()}function j5(){const{stone:i}=nn(),t=new yn;Tr(t,i,[.95,.5],[.8,.4],3.5,[0,-.5,0],10521466),Tr(t,i,[.62,.4],[.42,.34],1.9,[2,-.4,-.7],9930618);const e=Fe(4);for(let o=0;o<40;o++){const[r,a]=[e()*6.28,1+1.7*e()**.6],c=new fi(.12+.2*e(),0).scale(1.2,.6,1).rotateY(e()*6);t.add(i,c.translate(Math.cos(r)*a,.02,Math.sin(r)*a),void 0,10128510)}const n=t.build(),s=Lr(.72,2.3,"#957f6d",(o,r,a)=>{o.strokeStyle="rgba(58,40,30,.8)",o.lineWidth=r*.022,o.lineCap="round",o.beginPath(),o.arc(r*.5,a*.07,r*.11,0,6.3),o.stroke();for(let c=0;c<4;c++){const[l,u,h]=[r*.5,a*(.24+c*.185),r*.36*(c%2?-1:1)],d=(f,g)=>[l+f*h,u+g*Math.abs(h)];o.beginPath(),o.moveTo(...d(1.15,-.62)),o.lineTo(...d(.72,-.42)),o.quadraticCurveTo(...d(.45,.05),...d(-.1,0)),o.quadraticCurveTo(...d(-.8,-.05),...d(-.95,.32)),o.quadraticCurveTo(...d(-.2,.5),...d(.45,.35)),o.quadraticCurveTo(...d(.8,.1),...d(.85,-.38)),o.stroke(),o.beginPath(),o.moveTo(...d(.7,-.5));for(let f=0;f<4;f++)o.quadraticCurveTo(...d(.5-f*.4,-.75),...d(.32-f*.4,-.3));o.stroke()}o.strokeRect(r*.12,a*.945,r*.76,a*.025)});return s.position.set(0,1.55,.236),s.rotation.x=-.0143,n.add(s),n}function J5(){const{stone:i}=nn(),t=new yn,e=Fe(21),[n,s]=[8.5,1.15];t.add(i,new _e(1,40,10,0,Math.PI*2,0,Math.PI/2).scale(n,s,n),void 0,8222314);const o=(r,a,c,l)=>{const u=new fi(l,0).scale(1.25,.65,1).rotateY(e()*6).rotateX(e()*.6),h=new yt(11050382).multiplyScalar(.65+.45*e());t.add(i,u.translate(r,c,a),void 0,h)};for(let r=0;r<900;r++){const[a,c]=[e()*6.283,Math.sqrt(e())*.99];o(Math.cos(a)*c*n,Math.sin(a)*c*n,s*Math.sqrt(1-c*c),.2+.24*e())}for(let r=0;r<90;r++){const a=r/90*6.283;o(Math.cos(a)*(n+.5),Math.sin(a)*(n+.5),.15,.36+.14*e())}return t.build()}const Cd={obelisk:{make:$5,room:5,solid:3.4},temple:{make:K5,room:10,solid:7.4},statue:{make:Z5,room:3.6,solid:2.4},deerStone:{make:j5,room:3.6,solid:1.6},kurgan:{make:J5,room:10.5,solid:8.6}},xs=new gt,th=new gt;function Q5(i){const t=(e,n)=>{const s=(n-i)*Math.PI/180;e.set(Math.sin(s),-Math.cos(s))};t(xs,90),t(th,315)}const iu=7,tv=.17,ev=(i,[t,e])=>Math.max(t-i,i-e,0);function Xc(i,{room:t,road:e,water:n,avoid:s,seen:o}){const{heightAt:r,toRoad:a,toWater:c,points:l}=i,u=l.map(g=>g.x),h=l.map(g=>g.z),d=e[1]+t;let f=null;for(let g=Math.min(...u)-d;g<Math.max(...u)+d;g+=iu)for(let v=Math.min(...h)-d;v<Math.max(...h)+d;v+=iu){if(s.some(E=>Math.hypot(E.x-g,E.z-v)<E.radius+t))continue;const p=a(g,v);if(p<e[0]+t||p>e[1]+t)continue;const m=c(g,v);if(m<t+6)continue;const y=r(g,v);let M=0;for(let E=0;E<12;E++){const _=t*(E%2?.55:1);M=Math.max(M,Math.abs(r(g+Math.sin(E*.524)*_,v+Math.cos(E*.524)*_)-y)/_)}if(M>tv)continue;let x=0;for(const E of[50,90,140])x+=Math.min(18,Math.max(-6,r(g+th.x*E,v+th.y*E)-y))/3;let b=0,w=0;for(let E=0;E<l.length-1;E+=12){const[_,S]=[l[E],l[E+1]],[C,D]=[g-_.x,v-_.z],z=Math.hypot(C,D);if(z>170)continue;const U=Math.hypot(S.x-_.x,S.z-_.z),O=(C*(S.x-_.x)+D*(S.z-_.z))/U/z;if(z<t+45&&O>.93&&(w+=1),O<.55)continue;[.25,.5,.75].some(K=>r(_.x+C*K,_.z+D*K)>_.y+2+(y+1.5-_.y-2)*K)||(b+=1)}const L=x*.35-M*60-ev(m,n)*.12+Math.min(b,9)*o-w*2.5-p*.03;(!f||L>f.score)&&(f={score:L,x:g,z:v})}return f&&{x:f.x,z:f.z,radius:t}}function nv(i,t,e,n,s,o){let r={...n,score:-1/0};for(let a=-.055;a<=.0551;a+=.005){const c=n.t+a,l=t.getTangentAt(c),u=t.getPointAt(c),h=t.getTangentAt(Math.max(0,c-.022)).angleTo(t.getTangentAt(Math.min(1,c+.022)));for(const d of[n.side,-n.side]){const f=new R(-l.z,0,l.x).normalize(),g=(M,x)=>[u.x+f.x*d*(e+x)+l.x*M,u.z+f.z*d*(e+x)+l.z*M],[v,p]=g(0,n.away);if(i.toWater(v,p)<s+3||o.some(M=>Math.hypot(M.x-v,M.z-p)<M.radius+s)||i.toRoad(...g(0,n.away+s))<n.away+s-3)continue;let m=0;for(const M of[-s,0,s])for(const x of[n.away,n.away+s])m=Math.max(m,Math.abs(i.heightAt(...g(M,x))-u.y));const y=-h*9-m*.8-Math.abs(a)*25-(d===n.side?0:.4);y>r.score&&(r={t:c,side:d,away:n.away,score:y})}}return r}function iv(i,t){const{points:e,heightAt:n,toWater:s,toRoad:o}=i;let r=null;for(let a=6;a<e.length-6;a+=4){const c=e[a],l=Math.hypot(t.x-c.x,t.z-c.z);if(l>190)continue;const u=e[a+1],h=Math.hypot(u.x-c.x,u.z-c.z),d=Math.sign((t.x-c.x)*(u.z-c.z)-(t.z-c.z)*(u.x-c.x))||1;for(const f of[1,-1]){const[g,v]=[c.x+(u.x-c.x)/h*f*l*.3+(u.z-c.z)/h*d*l*.3,c.z+(u.z-c.z)/h*f*l*.3-(u.x-c.x)/h*d*l*.3],p=[];let m=0,y=c.y;for(let M=0;M<=24;M++){const x=M/24,b=(1-x)**2*c.x+2*x*(1-x)*g+x*x*t.x,w=(1-x)**2*c.z+2*x*(1-x)*v+x*x*t.z,L=n(b,w),E=M?Math.hypot(b-p[M-1][0],w-p[M-1][1]):0;M>3&&E&&(m+=E*(1+60*Math.max(0,Math.abs(L-y)/E-.08)**1.5)),s(b,w)<5&&(m+=400),M>8&&o(b,w)<3&&(m+=60),y=L,p.push([b,w])}(!r||m<r.cost)&&(r={cost:m,way:p})}}return r?.way??[]}async function Pd(i){const t=await fetch(`./data/${i}`);if(!t.ok)throw new Error(`${i}: ${t.status}`);return t.arrayBuffer()}async function sv(i){const t=new Uint8Array(await Pd(i));if(t[0]!==31||t[1]!==139)return t;const e=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}async function Id(i,t=!1){const e=new Image;e.src=URL.createObjectURL(new Blob([await Pd(i)],{type:"image/jpeg"})),await e.decode();const n=new rn(e);return n.wrapS=en,t&&(n.wrapT=en,n.anisotropy=4),n.minFilter=Cn,n.onUpdate=()=>URL.revokeObjectURL(e.src),n.needsUpdate=!0,n}const Za={sky:"sky-day.jpg",sun:[278,15],sunlight:[9.2,6.9,4.4],skylight:{mean:[.117,.148,.197],east:[-.044,-.036,-.025],up:[.087,.108,.156],south:[.011,.009,.002]},clear:[6e4,4e4,24e3],haze:[.8,.86,.95],mist:[0,1,0],lamp:[1,1,1],gain:1,snow:.1,wind:1},ov={...Za,sky:"sky-evening.jpg",sun:[298,5],sunlight:[10.2,5.4,2.3],skylight:{mean:[.215,.148,.15],east:[-.082,-.027,-.009],up:[.185,.122,.125],south:[.023,.003,-.007]},clear:[4e4,3e4,2e4],lamp:[.72,1.02,1.2]},rv={...Za,sky:"sky-morning.jpg",sun:[62,8.5],sunlight:[9.7,6.1,2.9],skylight:{mean:[.139,.149,.177],east:[.025,.017,.014],up:[.098,.105,.14],south:[.001,0,-.004]},clear:[16e3,13e3,1e4],mist:[.0085,17,-4],snow:.2},qc={...Za,sky:"sky-rain.jpg",sun:[250,38],sunlight:[.55,.58,.62],skylight:{mean:[.2,.215,.236],east:[.006,.006,.007],up:[.195,.21,.23],south:[0,0,0]},haze:[1,1,1]},Dd={clear:Za,golden:ov,fog:rv,blizzard:{...qc,clear:[230,225,220],gain:1.25,snow:1,wind:2.2},rain:{...qc,clear:[2600,2400,2200],snow:0,wind:1.4},sandstorm:{...qc,clear:[260,200,150],haze:[1.25,1,.65],snow:0,wind:2}},Eh=1.7,cr=Math.PI/180,zd=[0,1,2],Yc=new Map;function su(i){const{sky:t}=Dd[i];let e=Yc.get(t);return e||(e=Id(t),e.catch(()=>Yc.delete(t)),Yc.set(t,e)),e}function av(i,t,e){const{forward:n}=e;Jt.uForward.value=n;const s=(i.sun[0]-n)*cr,o=i.sun[1]*cr;Jt.uSun.value.set(Math.sin(s)*Math.cos(o),Math.sin(o),-Math.cos(s)*Math.cos(o)),Jt.uSunlight.value.fromArray(i.sunlight),Jt.uSky.value=t,Jt.uSkyGain.value=i.gain,Jt.uClear.value.fromArray(i.clear),Jt.uHazeTint.value.fromArray(i.haze),Jt.uMist.value.fromArray(i.mist),Jt.uSnow.value=i.snow*e.snow,Jt.uWind.value=i.wind;const{mean:r,east:a,up:c,south:l}=i.skylight,u=Eh*i.gain,h=(m,y)=>a[y]*Math.sin(m*cr)-l[y]*Math.cos(m*cr),d=kd(i,e),f=zd.map(m=>[u*h(n+90,m),u*c[m]-d[m]/2,u*h(n+180,m),u*r[m]+d[m]/2]),[g,v,p]=f;Jt.uAmbient.value.set(g[0],g[1],g[2],g[3],v[0],v[1],v[2],v[3],p[0],p[1],p[2],p[3],0,0,0,1)}function kd(i,{bounce:t}){const{mean:e,up:n}=i.skylight;return zd.map(s=>t[s]*(i.sunlight[s]*Math.sin(i.sun[1]*cr)/Math.PI+Eh*i.gain*(e[s]+n[s])))}const pe={x:-60,z:-160};class yo{constructor(t,e,n,s){this.size=t,this.cell=e,this.heights=n,this.water=s,this.edge=(t-1)*e/2}edge;static async load(t,e,n,s){const o=await sv(t),r=e*e;if(o.length!==r*2)throw new Error(`${t}: ${o.length} bytes`);const a=new Float32Array(r),c=new Uint8Array(r);for(let l=0,u=0;l<e;l++){let h=0;for(let d=0;d<e;d++,u++)h=h+o[u]+(o[u+r]<<8)&65535,a[u]=(h&32767)/10+s,c[u]=h>>15}return new yo(e,n,a,c)}thinned(){const t=(this.size+1)/2,e=(s,o)=>Math.floor(o/t)*2*this.size+o%t*2,n=Array.from({length:t*t},e);return new yo(t,this.cell*2,Float32Array.from(n,s=>this.heights[s]),Uint8Array.from(n,s=>this.water[s]))}isWet(t,e){const{size:n,water:s}=this,o=Math.min(Math.max(Math.floor((t-pe.x+this.edge)/this.cell),0),n-2),a=Math.min(Math.max(Math.floor((e-pe.z+this.edge)/this.cell),0),n-2)*n+o;return!!(s[a]|s[a+1]|s[a+n]|s[a+n+1])}at(t,e){const{size:n,heights:s}=this,o=Math.min(Math.max((t-pe.x+this.edge)/this.cell,0),n-1.001),r=Math.min(Math.max((e-pe.z+this.edge)/this.cell,0),n-1.001),a=o|0,c=r|0,l=o-a,u=r-c,h=c*n+a;return(s[h]*(1-l)+s[h+1]*l)*(1-u)+(s[h+n]*(1-l)+s[h+n+1]*l)*u}soft(t,e){const{size:n,heights:s}=this,o=(t-pe.x+this.edge)/this.cell+.5,r=(e-pe.z+this.edge)/this.cell+.5,a=Math.min(Math.max(Math.floor(o),1),n-2),c=Math.min(Math.max(Math.floor(r),1),n-2),l=o-a-.5,u=r-c-.5,h=[.5*(.5-l)**2,.75-l*l,.5*(.5+l)**2],d=[.5*(.5-u)**2,.75-u*u,.5*(.5+u)**2];let f=0;for(let g=0;g<3;g++){const v=(c+g-1)*n+a-1;f+=d[g]*(h[0]*s[v]+h[1]*s[v+1]+h[2]*s[v+2])}return f}}const[ho,An,$n,eh,Nd,ii,Ai,$c]=[0,2,3,4,5,6,7,8],cv=[2.75,1.22,.42],xn=[1,1,1],Ud=[[1.22,1.2,1.12],cv,xn,[.86,.88,.86],[2.3,.52,.75]],mr=[5e3,6e3],ja={"mongun-taiga":{forward:135,place:[50.30556,89.9475],lowest:1e3,isRoadNatural:!1,sign:["МӨҢГҮН-ТАЙГА","3970 м"],camp:"yurts",hasFarm:!0,tarn:31,snowLine:[-30,95],snow:1,bounce:[.3,.29,.28],forest:{much:.06,thick:.85,ends:[40,78],kinds:[[ho,.13],[An,.435],[$n,.435]],shrubs:.42,size:[.3,.6],tones:Ud,far:[.1,.08,.03],farMuch:0},rocks:1,dunes:0,ground:{dry:[.105,.072,.026],light:[.3,.215,.092],moss:[.095,.088,.032],red:[.165,.056,.026],redMuch:.75,bare:[0,.25],stone:[[.09,.08,.07],[.255,.24,.22]],rock:[[.058,.06,.066],[.205,.195,.185]],sand:[.4,.3,.18],sandMuch:0,road:[1,1,1]},tufts:{colours:[[.42,.31,.13],[.24,.2,.075],[.3,.11,.05]],high:1,much:1}},"ulug-khem":{forward:35,place:[51.5525,92.99],lowest:300,isRoadNatural:!0,sign:["ХАЙЫРАКАН","священная гора"],camp:"yurts",hasFarm:!0,tarn:24,snowLine:mr,snow:0,bounce:[.26,.22,.14],forest:{much:-.42,thick:.5,ends:[600,900],kinds:[[An,.4],[ii,.3],[Ai,.3]],shrubs:.8,size:[.3,.5],tones:[xn,[1.1,1.05,.9],xn,[1.25,1.02,.7],[1.2,1,.62]],far:[.07,.075,.03],farMuch:.12},rocks:.5,dunes:0,ground:{dry:[.15,.112,.045],light:[.43,.335,.15],moss:[.165,.155,.06],red:[.2,.185,.11],redMuch:.6,bare:[-.1,.12],stone:[[.13,.105,.08],[.34,.3,.245]],rock:[[.135,.125,.112],[.43,.405,.365]],sand:[.4,.3,.18],sandMuch:0,road:[1.45,1.3,1.08]},tufts:{colours:[[.62,.47,.2],[.4,.34,.13],[.33,.33,.2]],high:1.25,much:1.1}},erzin:{forward:150,place:[50.089,95.042],lowest:600,isRoadNatural:!0,sign:["ТӨРЕ-ХӨЛ","1148 м"],camp:"yurts",hasFarm:!1,tarn:26,snowLine:mr,snow:0,bounce:[.42,.33,.21],forest:{much:-.6,thick:.35,ends:[600,900],kinds:[[An,.5],[$n,.5]],shrubs:.93,size:[.26,.42],tones:[xn,[1.2,1.05,.8],xn,xn,[1.35,1.15,.7]],far:[.07,.075,.03],farMuch:0},rocks:.1,dunes:7,ground:{dry:[.17,.135,.06],light:[.45,.35,.17],moss:[.19,.17,.07],red:[.2,.18,.08],redMuch:.5,bare:[0,.1],stone:[[.23,.17,.105],[.44,.34,.22]],rock:[[.12,.095,.075],[.34,.28,.22]],sand:[.56,.405,.225],sandMuch:.8,road:[2.05,1.75,1.3]},tufts:{colours:[[.6,.48,.22],[.36,.34,.14],[.4,.36,.16]],high:1.35,much:.5}},todzha:{forward:140,place:[52.434,96.456],lowest:600,isRoadNatural:!0,sign:["АЗАС-ХӨЛ","944 м"],camp:"tents",hasFarm:!0,tarn:33,snowLine:[650,1150],snow:1,bounce:[.12,.13,.07],forest:{much:.34,thick:.62,ends:[560,820],kinds:[[ho,.38],[An,.13],[$n,.13],[eh,.12],[Nd,.12],[ii,.06],[Ai,.06]],shrubs:.3,size:[.45,.95],tones:[xn,xn,xn,xn,[.85,.95,.85]],far:[.03,.05,.022],farMuch:.95},rocks:.75,dunes:0,ground:{dry:[.04,.052,.016],light:[.15,.175,.055],moss:[.062,.088,.026],red:[.075,.075,.032],redMuch:.5,bare:[-.22,.02],stone:[[.075,.068,.056],[.2,.185,.16]],rock:[[.05,.053,.052],[.19,.185,.17]],sand:[.4,.3,.18],sandMuch:0,road:[.95,.9,.82]},tufts:{colours:[[.2,.26,.075],[.11,.17,.04],[.26,.24,.1]],high:1.2,much:1.15}}},En=(i,{forest:t,ground:e,tufts:n,...s})=>({...i,...s,forest:{...i.forest,...t},ground:{...i.ground,...e},tufts:{...i.tufts,...n}}),eo=ja["ulug-khem"],lv=ja.erzin,fs=ja.todzha,hv=[1.9,1.25,.5],Ja={...ja,"bai-taiga":En(fs,{forward:10,place:[51.3445,89.4625],lowest:600,sign:["КАРА-ХӨЛ","1460 м"],camp:"yurts",tarn:28,snowLine:[480,900],bounce:[.2,.18,.12],forest:{much:.16,ends:[420,700],kinds:[[ho,.2],[An,.35],[$n,.35],[ii,.1]],shrubs:.4,size:[.4,.8],tones:Ud,far:[.095,.075,.026],farMuch:.7},rocks:1,ground:{dry:[.1,.076,.027],light:[.29,.225,.09],moss:[.095,.098,.034],red:[.165,.065,.028],redMuch:.6,bare:[-.02,.12],stone:[[.085,.08,.072],[.25,.24,.22]]},tufts:{colours:[[.42,.33,.13],[.24,.23,.08],[.3,.13,.06]],high:1.05,much:1}}),"sut-khol":En(fs,{forward:80,place:[51.503,91.11],lowest:300,sign:["СҮТ-ХӨЛ","1812 м"],camp:"yurts",tarn:30,snowLine:[260,560],bounce:[.17,.18,.1],forest:{much:.08,ends:[170,340],kinds:[[ho,.6],[An,.2],[$n,.2]],shrubs:.5,size:[.35,.65],farMuch:.5},rocks:1,ground:{dry:[.06,.068,.022],light:[.2,.21,.075],moss:[.085,.105,.034],bare:[-.08,.16]},tufts:{colours:[[.27,.3,.1],[.15,.2,.055],[.32,.27,.12]],high:.95,much:1.05}}),ovyur:En(eo,{forward:330,place:[50.765,92.03],lowest:500,sign:["ХАНДАГАЙТЫ","хребет Таңды-Уула"],tarn:25,bounce:[.28,.23,.17],forest:{much:-.55,shrubs:.92,farMuch:0},rocks:.8,ground:{dry:[.15,.115,.06],light:[.37,.295,.165],moss:[.17,.15,.085],red:[.19,.165,.11],bare:[.1,.16],stone:[[.14,.11,.09],[.35,.29,.235]],rock:[[.105,.082,.068],[.33,.265,.215]],road:[1.6,1.35,1.1]},tufts:{colours:[[.56,.45,.23],[.38,.33,.17],[.34,.31,.2]],high:.9,much:.75}}),"barun-khemchik":En(eo,{forward:130,place:[51.128,90.612],lowest:500,sign:["КЫЗЫЛ-МАЖАЛЫК","долина Хемчика"],monument:"statue",forest:{much:-.32,kinds:[[ii,.4],[Ai,.4],[An,.2]]},ground:{dry:[.17,.115,.04],light:[.47,.34,.135],rock:[[.095,.08,.07],[.3,.25,.215]],road:[1.35,1.2,1]},tufts:{colours:[[.68,.48,.18],[.44,.35,.12],[.36,.33,.18]],high:1.4}}),"dzun-khemchik":En(eo,{forward:170,place:[51.255,91.545],lowest:300,sign:["ҮСТҮҮ-ХҮРЭЭ","Чадан"],monument:"temple",bounce:[.22,.21,.12],forest:{much:-.25,kinds:[[ii,.3],[Ai,.3],[An,.2],[$n,.2]],shrubs:.6,size:[.35,.65],farMuch:.35},ground:{dry:[.105,.098,.034],light:[.32,.29,.11],moss:[.125,.14,.05]},tufts:{colours:[[.46,.43,.16],[.27,.31,.095],[.36,.33,.17]],high:1.3}}),"chaa-khol":En(eo,{forward:20,place:[51.585,92.397],lowest:300,sign:["ЧАА-ХӨЛ","Саяно-Шушенское море"],forest:{much:-.45,farMuch:.1},rocks:.9,ground:{bare:[.02,.14],stone:[[.13,.085,.062],[.36,.255,.195]],rock:[[.115,.068,.05],[.37,.235,.175]],road:[1.6,1.25,1]},tufts:{high:1.05,much:.95}}),"chedi-khol":En(fs,{forward:180,place:[51.3565,93.565],lowest:400,sign:["ЧЕДИ-ХӨЛ","1113 м"],camp:"yurts",tarn:30,snowLine:mr,snow:0,bounce:[.2,.18,.1],forest:{much:.05,ends:[800,1100],kinds:[[An,.3],[$n,.3],[ii,.2],[Ai,.2]],shrubs:.4,size:[.4,.75],tones:[xn,hv,xn,[2,1.25,.35],[1.5,.85,.6]],far:[.075,.068,.024],farMuch:.7},rocks:.5,ground:{dry:[.095,.082,.028],light:[.29,.245,.09],moss:[.105,.115,.038]},tufts:{colours:[[.44,.38,.14],[.26,.27,.085],[.36,.25,.11]],high:1.25}}),"tes-khem":En(lv,{forward:100,place:[50.57,94.93],sign:["САМАГАЛТАЙ","Тес-Хем"],monument:"deerStone",bounce:[.36,.29,.19],forest:{much:-.5},rocks:.45,dunes:3.5,ground:{sand:[.5,.35,.19],sandMuch:.6,bare:[.04,.12],rock:[[.105,.078,.062],[.32,.25,.195]],road:[1.8,1.5,1.15]},tufts:{high:1.25,much:.85}}),tandinskiy:En(fs,{forward:260,place:[51.02,94.79],lowest:500,sign:["ЧАГЫТАЙ","1005 м"],camp:"yurts",tarn:32,snowLine:mr,snow:0,forest:{much:.18,ends:[900,1250],kinds:[[An,.27],[$n,.27],[ii,.2],[Ai,.2],[eh,.06]],shrubs:.35,size:[.45,.85]},rocks:.4,ground:{dry:[.055,.062,.02],light:[.19,.2,.068],moss:[.08,.105,.032]},tufts:{colours:[[.28,.31,.1],[.14,.2,.05],[.33,.29,.13]],high:1.35}}),kyzyl:En(eo,{forward:245,place:[51.738,94.515],lowest:400,sign:["КЫЗЫЛ","Центр Азии"],monument:"obelisk",faraway:"city",hasFarm:!1,forest:{much:-.5,kinds:[[ii,.5],[Ai,.5]],farMuch:0},rocks:.45,ground:{dry:[.14,.11,.05],light:[.39,.315,.155],bare:[-.02,.14],rock:[[.11,.092,.076],[.33,.285,.235]],road:[1.45,1.28,1.05]},tufts:{colours:[[.57,.46,.21],[.37,.33,.14],[.34,.33,.21]],high:1.1,much:1}}),"piy-khem":En(eo,{forward:300,place:[52.105,93.7],lowest:400,sign:["АРЖААН","Долина царей"],monument:"kurgan",tarn:30,bounce:[.17,.18,.09],forest:{much:-.12,thick:.6,kinds:[[An,.3],[$n,.3],[ii,.2],[Ai,.2]],shrubs:.45,size:[.4,.75],tones:fs.forest.tones,far:[.04,.056,.024],farMuch:.6},ground:{dry:[.07,.076,.024],light:[.24,.245,.08],moss:[.095,.12,.036],bare:[-.18,.06],road:[1.15,1.05,.92]},tufts:{colours:[[.36,.38,.12],[.19,.26,.065],[.38,.32,.15]],high:1.45,much:1.15}}),kaakhem:En(fs,{forward:120,place:[51.497,95.505],lowest:400,sign:["КАА-ХЕМ","Малый Енисей"],camp:"yurts",tarn:29,snowLine:mr,snow:0,forest:{much:.38,ends:[900,1200],kinds:[[An,.2],[$n,.2],[eh,.18],[Nd,.18],[ho,.1],[ii,.07],[Ai,.07]],farMuch:.9},rocks:.55}),"tere-khol":En(fs,{forward:350,place:[50.592,97.405],lowest:700,sign:["ПОР-БАЖЫН","1298 м"],faraway:"fortress",camp:"yurts",tarn:27,snowLine:[620,1050],bounce:[.18,.17,.1],forest:{much:.03,ends:[560,800],kinds:[[An,.42],[$n,.42],[ho,.16]],shrubs:.4,size:[.4,.8],tones:[xn,[1.35,1.1,.75],xn,xn,[1.2,.95,.7]],far:[.05,.058,.022],farMuch:.75},ground:{dry:[.085,.08,.028],light:[.265,.24,.09],moss:[.095,.11,.036],bare:[-.12,.08]},tufts:{colours:[[.38,.36,.13],[.21,.25,.075],[.34,.28,.13]],high:1.15}})},qn=()=>({value:new R}),He={uSnowLine:{value:new gt},uDry:qn(),uLight:qn(),uMoss:qn(),uRed:{value:new ye},uBare:{value:new gt},uStoneDark:qn(),uStoneLight:qn(),uRockDark:qn(),uRockLight:qn(),uSand:{value:new ye},uRoadTint:qn(),uWoods:{value:new ye},uWoodsEnd:{value:new gt},uSnowy:{value:1},uTuftA:qn(),uTuftB:qn(),uTuftC:qn(),uTuft:{value:new gt}},Fd=`
  uniform vec2 uSnowLine, uBare, uWoodsEnd, uTuft;
  uniform vec3 uDry, uLight, uMoss, uStoneDark, uStoneLight, uRockDark, uRockLight, uRoadTint, uTuftA, uTuftB, uTuftC;
  uniform vec4 uRed, uSand, uWoods;
  uniform float uSnowy;
  // how sandy a place is, 0..1; many samplers are not free, so it takes the noise that is at hand
  float sandAt(vec2 p) {
    return uSand.w * airRamp(.62, .40, textureLod(uNoise, p / 67., 2.).r * .6 + textureLod(uNoise, p.yx / 23., 1.).a * .4 - uSand.w * .12);
  }
`;function uv({snowLine:i,snow:t,ground:e,forest:n,tufts:s}){He.uSnowLine.value.set(...i),He.uDry.value.set(...e.dry),He.uLight.value.set(...e.light),He.uMoss.value.set(...e.moss),He.uRed.value.set(...e.red,e.redMuch),He.uBare.value.set(...e.bare),He.uStoneDark.value.set(...e.stone[0]),He.uStoneLight.value.set(...e.stone[1]),He.uRockDark.value.set(...e.rock[0]),He.uRockLight.value.set(...e.rock[1]),He.uSand.value.set(...e.sand,e.sandMuch),He.uRoadTint.value.set(...e.road),He.uWoods.value.set(...n.far,n.farMuch),He.uWoodsEnd.value.set(...n.ends),He.uSnowy.value=t,He.uTuftA.value.set(...s.colours[0]),He.uTuftB.value.set(...s.colours[1]),He.uTuftC.value.set(...s.colours[2]),He.uTuft.value.set(s.high,s.much)}const Bd=`
  // share of the ground under snow, 0..1. n: the slope, wide: how soft the edges of the patches are
  float snowAt(vec2 p, float y, vec3 n, float wide) {
    float blot = textureLod(uNoise, p / 173., wide * 6.).a * .30 + textureLod(uNoise, p.yx / 61., wide * 7.).r * .38
      + textureLod(uNoise, p / 14.3, wide * 8.).a * .22 + textureLod(uNoise, p / 3.1, wide * 9.).r * .10;
    float much = airRamp(uSnowLine.x, uSnowLine.y, y) * 1.0 + .12 * uSnow
      + dot(n.xz, vec2(-.25, .10)); // the wind blows it over to one side
    much -= airRamp(.075, .24, 1. - n.y + (blot - .42) * .12) * 1.7; // steep faces are bare
    much = min(much, .47); // the wind keeps some places bare however high they lie
    much = mix(much, much * .5 + .62, step(.9, uSnow) * airRamp(-150., -20., y)); // a blizzard
    much -= 1. - uSnowy;
    float e = .035 + .25 * wide;
    return airRamp(1.02 - much - e, 1.02 - much + e, blot + .22);
  }
`,dv=`
  uniform sampler2D uNoise, uSlopes, uStones, uWorn;
  uniform float uSnow;
  ${Fd}
  ${Bd}
  struct Ground {
    vec3 colour, normal;
    float rough, shade;
  };
  float airWorn(vec2 p) {
    return texture(uWorn, (p - uBox.xy) / uBox.z).r;
  }
  // a picture laid on from three sides, for steep places
  vec4 sides(sampler2D t, vec3 p, vec3 w) {
    return texture(t, p.zy) * w.x + texture(t, p.xz) * w.y + texture(t, p.xy) * w.z;
  }
  vec3 rockAt(vec3 p, inout vec3 n, float dist, out float high) {
    vec3 w = pow(abs(n), vec3(4.));
    w /= w.x + w.y + w.z;
    vec4 a = sides(uNoise, p / 9.7, w);
    vec4 b = sides(uNoise, p.zxy / 2.3, w.zxy);
    vec4 far = sides(uNoise, p / 210., w);
    // layers of slate, a little askew
    float bent = p.y + p.x * .22 - p.z * .13 + (a.r - .5) * 2.4;
    float layers = texture(uNoise, vec2(bent / 7.1, .37 + (p.x + p.z) / 190.)).g * .55
      + texture(uNoise, vec2(bent / 31., .11 + (p.x - p.z) / 260.)).r * .45;
    // ledges: light on their upper edge, dark below
    float ledge = texture(uNoise, vec2((bent + .35) / 7.1, .37 + (p.x + p.z) / 190.)).g * .55
      + texture(uNoise, vec2((bent + .35) / 31., .11 + (p.x - p.z) / 260.)).r * .45 - layers;
    float cracks = abs(a.a * 2. - 1.);
    high = layers * .5 + a.g * .3 + b.g * .2;
    vec4 s = texture(uSlopes, p.zy / 5.9) * w.x + texture(uSlopes, p.xy / 5.9) * w.z + texture(uSlopes, p.xz / 5.9) * w.y;
    vec4 f = texture(uSlopes, p.zy / 1.7) * w.x + texture(uSlopes, p.xy / 1.7) * w.z + texture(uSlopes, p.xz / 1.7) * w.y;
    vec4 big = texture(uSlopes, p.xz / 137.) * 2. - 1.;
    vec3 off = vec3(s.x - .5, -ledge * 3.2, s.y - .5) * 1.7 + vec3(f.z - .5, f.w - .5, f.x - .5) * .9
      + vec3(big.x, 0., big.y) * airRamp(60., 700., dist);
    n = normalize(n + off - n * dot(off, n) * .6);
    vec3 c = mix(uRockDark, uRockLight, clamp(high * 1.15 - .12, 0., 1.));
    c = mix(c, vec3(.165, .115, .078), airRamp(.55, .75, far.r) * .5); // rust
    c = mix(c, vec3(.150, .150, .070), airRamp(.60, .72, b.r) * .45 * airRamp(120., 20., dist)); // lichen
    return c * mix(.5, 1.12, airRamp(.02, .22, cracks)) * (.62 + .75 * far.g) * (1. + clamp(ledge * -2.5, -.35, .35));
  }
  vec3 snowColour(vec2 p, inout vec3 n, float dist) {
    // waves blown by the wind, finer and finer
    vec2 along = vec2(p.x * .9 + p.y * .44, p.y * .9 - p.x * .44);
    vec4 a = texture(uSlopes, along * vec2(1. / 19., 1. / 7.));
    vec4 b = texture(uSlopes, along * vec2(1. / 4.3, 1. / 1.5));
    vec4 c = texture(uSlopes, p / 97.);
    vec2 s = (a.xy - .5) * .34 + (b.xy - .5) * .20 * airRamp(90., 10., dist) + (c.xy - .5) * .42;
    n = normalize(n - vec3(s.x, 0., s.y));
    return vec3(.79, .83, .89) * (.95 + .10 * texture(uNoise, p / 5.3).g);
  }
  // road: metres from its middle and along it, or x = 99 away from it
  Ground groundAt(vec3 p, vec3 up, float dist, vec2 road, float edge, float trees, float worn) {
    Ground g;
    float wide = airRamp(60., 1800., dist);
    vec4 n0 = texture(uNoise, p.xz / 1.31);
    vec4 n1 = texture(uNoise, p.zx / 6.3);
    vec4 n2 = texture(uNoise, p.xz / 41.);
    vec4 n3 = texture(uNoise, p.zx / 390.);
    vec4 peb = texture(uStones, p.xz / 5.1);
    vec4 fine = texture(uStones, p.zx / 1.9);
    vec4 bumps = texture(uSlopes, p.xz / 23.);
    vec4 grain = texture(uSlopes, p.xz / 3.7);
    float close = airRamp(70., 12., dist);
    // the ribbon of the road ends without a crease
    if (road.x < 90.) up = normalize(mix(up, vec3(0., 1., 0.), airRamp(4.6, 5.6, abs(road.x))));
    // gullies and ribs, which the heights are too coarse for; the steeper, the deeper
    vec2 ribs = (texture(uSlopes, p.xz / 460.).xy - .5) * 1.5 + (texture(uSlopes, p.zx / 151.).yx - .5) * 1.1;
    float wild = airRamp(.012, .12, 1. - up.y) * airRamp(140., 700., dist);
    up = normalize(up - vec3(ribs.x, 0., ribs.y) * wild);
    float steep = 1. - up.y + (n1.r - .5) * .06;
    vec3 n = up;

    // dry autumn grass, moss between it, red dwarf birch in patches
    float tuft = n0.g * .6 + n1.g * .4;
    vec3 grass = mix(uDry, uLight, clamp(tuft * 1.3 - .2, 0., 1.));
    grass = mix(grass, uMoss * (.5 + tuft), airRamp(.46, .66, n2.r));
    grass = mix(grass, uRed.rgb * (.5 + tuft), airRamp(.56, .68, n2.g * .5 + n3.g * .5) * uRed.w);
    grass *= .72 + .55 * n3.r;
    vec3 grassN = normalize(n - vec3(grain.z - .5, 0., grain.w - .5) * .9 * close - vec3(bumps.x - .5, 0., bumps.y - .5) * .5);

    // scree: stones on sand
    vec3 scree = mix(uStoneDark, uStoneLight, peb.b * .65 + n0.g * .35) * (.62 + .7 * n2.g);
    vec3 screeN = normalize(n - vec3(peb.x - .5, 0., peb.y - .5) * 1.5 * close - vec3(fine.x - .5, 0., fine.y - .5) * .8 * close);
    float bare = airRamp(.44, .60, n2.b * .10 + n1.r * .35 + n2.a * .55 + airRamp(.05, .22, steep) * .30
      + airRamp(0., 150., p.y) * uBare.y + uBare.x);
    g.colour = mix(grass, scree, bare);
    g.normal = normalize(mix(grassN, screeN, bare));
    g.rough = .92;

    // sand with ripples across the wind
    float sandy = uSand.w > 0. ? sandAt(p.xz) : 0.;
    if (uSand.w > 0.) {
      sandy = max(sandy, uSand.w * airRamp(.02, .07, 1. - up.y)); // dunes are all of sand
      vec2 bent = p.xz + (n1.rg - .5) * 1.6 + (n2.ra - .5) * 9.;
      float wave = dot(bent, vec2(.94, .34)) * 6.2832 / .31;
      float calm = airRamp(34., 9., dist);
      vec3 c = uSand.rgb * (.80 + .22 * n2.g + .16 * n0.g + .10 * n3.r) * (1. + .10 * sin(wave) * calm);
      vec3 sn = normalize(up - vec3(.94, 0., .34) * cos(wave) * .20 * calm * (.5 + n1.g)
        - vec3(bumps.x - .5, 0., bumps.y - .5) * .30 - vec3(grain.z - .5, 0., grain.w - .5) * .22 * close);
      g.colour = mix(g.colour, c, sandy);
      g.normal = normalize(mix(g.normal, sn, sandy));
    }

    // woods too far away to draw their trees
    if (uWoods.w > 0. && dist > 1500.) {
      float grown = uWoods.w * airRamp(1700., 3000., dist) * airRamp(uWoodsEnd.y, uWoodsEnd.x, p.y + (n3.g - .5) * 300.)
        * airRamp(.30, .44, n3.r * .5 + texture(uNoise, p.xz / 1100.).a * .5 + uWoods.w * .16);
      g.colour = mix(g.colour, uWoods.rgb * (.55 + .9 * n2.r), grown);
      steep *= 1. - grown * .55;
    }

    float stony = airRamp(.14, .27, steep + (n2.g - .5) * .08) * (1. - uSand.w * airRamp(.5, .3, steep));
    if (stony > 0.) {
      vec3 rn = up;
      float high;
      vec3 r = rockAt(p, rn, dist, high);
      g.colour = mix(g.colour, r, stony);
      g.normal = normalize(mix(g.normal, rn, stony));
      g.rough = mix(g.rough, .8, stony);
    }

    float snow = snowAt(p.xz, p.y, up, wide);

    // trodden by people, animals and wheels: earth with small stones in it
    worn = worn > 0. ? airRamp(.12, .62, worn + (n0.g - .5) * .30 + (n1.r - .5) * .35) : 0.;
    if (worn > 0.) {
      vec3 earth = mix(vec3(1.), uRoadTint, .7) * mix(vec3(.082, .064, .046), vec3(.190, .158, .122), n0.g * .45 + n1.g * .3 + fine.b * .25) * (.75 + .4 * n2.g);
      vec3 en = normalize(up - vec3(fine.x - .5, 0., fine.y - .5) * .5 * close - vec3(bumps.x - .5, 0., bumps.y - .5) * .25);
      g.colour = mix(g.colour, earth, worn * .92);
      g.normal = normalize(mix(g.normal, en, worn));
      snow *= 1. - worn * .8;
    }

    // the road: trodden gravel with ruts, stones at the sides
    if (road.x < 90.) {
      float aside = abs(road.x) + (n1.r - .5) * .9 + (n0.g - .5) * .5;
      float on = airRamp(4.25, 3.55, aside);
      float streaks = texture(uNoise, vec2(road.x / 3.1, road.y / 46.)).g;
      float rut = exp(-pow((abs(road.x) - 1.42 + (n2.r - .5) * .3) / .42, 2.));
      vec3 gravel = uRoadTint * mix(vec3(.068, .058, .049), vec3(.215, .190, .163), fine.b * .5 + n0.g * .3 + peb.b * .2);
      gravel *= .74 + .55 * streaks;
      vec3 trodden = uRoadTint * uRoadTint * vec3(.072, .061, .051) * (.65 + .7 * streaks);
      gravel = mix(gravel, trodden, rut * .75);
      vec3 rn = normalize(up - vec3(fine.x - .5, 0., fine.y - .5) * .9 * close * (1. - rut * .7)
        - vec3(peb.x - .5, 0., peb.y - .5) * .5 * close * (1. - rut));
      g.colour = mix(g.colour, gravel, on);
      g.normal = normalize(mix(g.normal, rn, on));
      g.rough = mix(g.rough, mix(.92, .78, rut), on);
      // on the road snow stays between the ruts and at the edges, higher up it is packed hard
      float height = airRamp(12., 70., p.y) + uSnow * .35;
      float packed = clamp(height * 1.25 - .55 + (streaks - .5) * .9 + (n1.r - .5) * .9 + .35 * airRamp(2.4, 3.8, abs(road.x)), 0., 1.);
      packed *= 1. - rut * mix(1., .55, airRamp(.4, 1., height));
      snow = mix(snow, packed * .92 * uSnowy * max(step(uSnowLine.x, 400.), step(.9, uSnow)), on);
    } else if (edge < 6.) {
      // what the wheels and the grader throw aside
      float thrown = airRamp(3.4, .3, edge + (n1.r - .5) * 2.);
      g.colour = mix(g.colour, scree * .85, thrown * .8);
      g.normal = normalize(mix(g.normal, screeN, thrown * .8));
    }

    if (snow > 0.) {
      vec3 sn = up;
      vec3 s = snowColour(p.xz, sn, dist);
      if (road.x < 90.) s *= mix(1., .72 + .25 * n0.g, airRamp(4.2, 3.2, abs(road.x))); // dirty from the wheels
      // thin snow lets the tops of stones and grass through
      float cover = airRamp(.15, .65, snow - (1. - snow) * (tuft - .4) * 1.1);
      g.colour = mix(g.colour, s, cover);
      g.normal = normalize(mix(g.normal, sn, cover));
      g.rough = mix(g.rough, .74, cover);
    }
    // needles under trees
    g.colour *= mix(.72, 1., trees);
    g.shade = mix(.62, 1., trees);
    return g;
  }
`;function Ah(i){const t=new St({roughness:.9,metalness:0});return t.onBeforeCompile=e=>{Ir(e),Object.assign(e.uniforms,{uNoise:Jt.uNoise,uSlopes:Jt.uSlopes,uStones:Jt.uStones,uWorn:Jt.uWorn,...He,uSnow:Jt.uSnow}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        ${i==="road"?`attribute vec2 road;
varying vec2 vRoad;`:""}
        ${i==="land"?`attribute float wet;
varying float vWet;`:""}
        varying vec3 vPlace, vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        mat4 placed = modelMatrix;
        #ifdef USE_INSTANCING
          placed = modelMatrix * instanceMatrix;
        #endif
        vPlace = (placed * vec4(position, 1.)).xyz;
        vUp = mat3(placed) * (normal / vec3(dot(placed[0], placed[0]), dot(placed[1], placed[1]), dot(placed[2], placed[2])));
        ${i==="road"?"vRoad = road;":""}
        ${i==="land"?"vWet = wet;":""}`),e.fragmentShader=e.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
        ${i==="road"?"varying vec2 vRoad;":""}
        ${i==="land"?"varying float vWet;":""}
        varying vec3 vPlace, vUp;
        ${dv}`).replace("#include <color_fragment>",i==="rock"?`Ground ground;
            {
              vec3 up = normalize(vUp);
              vec3 n = up;
              float high;
              float far = length(vAir);
              ground.colour = rockAt(vPlace * 1.7, n, far, high) * 1.15;
              ground.rough = .82;
              float foot = airShade(vPlace.xz).w;
              float lies = clamp((up.y - .55) * 3.2 + (texture(uNoise, vPlace.xz / 3.3).r - .5) * 1.6, 0., 1.)
                * clamp(airRamp(uSnowLine.x, uSnowLine.x + 90., vPlace.y) * 1.3 + uSnow * .6 - .25, 0., 1.);
              vec3 sn = up;
              vec3 snow = snowColour(vPlace.xz, sn, far);
              float cover = airRamp(.35, .6, lies);
              ground.colour = mix(ground.colour, snow, cover);
              ground.normal = normalize(mix(n, sn, cover));
              ground.shade = 1.;
            }
            diffuseColor.rgb = ground.colour;`:`vec4 around = airShade(vPlace.xz);
            Ground ground = groundAt(vPlace, normalize(vUp), length(vAir), ${i==="road"?"vRoad":"vec2(99.)"},
              around.w, around.z, airWorn(vPlace.xz));
            ${i==="land"?`if (vWet > .5) {
              vec2 s = (texture(uSlopes, vPlace.xz / 90. + uTime * .004).xy + texture(uSlopes, vPlace.zx / 310.).xy - 1.) * .035;
              ground = Ground(vec3(.012, .035, .042), normalize(vec3(-s.x, 1., -s.y)), .16, 1.);
            }`:""}
            diffuseColor.rgb = ground.colour;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = ground.rough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(ground.normal, 0.)).xyz);").replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ground.shade;
reflectedLight.indirectSpecular *= ground.shade;
reflectedLight.directSpecular *= mix(.22, 1., clamp(ground.colour.b * 2.4 - .9, 0., 1.));`)},t.customProgramCacheKey=()=>`tuva_ground_${i}`,t}const Xe=513,_n=2,ou=[440,504],sr=2.6,fv=58,si=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function pv(i,t,e,n){const s=n(i,t,610)*34+n(t,i,260)*9,o=(i*.94+t*.34+s)/74,r=o-Math.floor(o),a=r<.72?si(0,.72,r):si(1,.72,r),c=Math.min(1,Math.max(.1,.62+n(i+300,t,480)*.9));return e*c*a}class mv{size=Xe;cell=_n;edge=(Xe-1)*_n/2;heights=new Float32Array(Xe*Xe);toRoad=new Float32Array(Xe*Xe);constructor(t,e,n,s,o=0){const r=t.points.filter((a,c)=>c%2===0);for(let a=0,c=0;a<Xe;a++){const l=pe.z-this.edge+a*_n;for(let u=0;u<Xe;u++,c++){const h=pe.x-this.edge+u*_n;let d=1/0,f=0,g=0;for(const b of r){const w=(b.x-h)**2+(b.z-l)**2;w<d&&(d=w);const L=1/(w*w*w+1);f+=b.y*L,g+=L}const v=Math.sqrt(d);this.toRoad[c]=v-t.half;const p=Math.max(Math.abs(h-pe.x),Math.abs(l-pe.z)),m=si(ou[1],ou[0],p);let y=e.at(h,l)*(1-m);if(m>0){const b=e.soft(h,l)+s(h,l,150)*1.5+s(l,h,37)*.35;y+=b*m}const M=si(t.half+sr,fv,v);y=(f/g-.16)*(1-M)+y*M,y+=s(h,l,60)*.7*si(t.half+sr,22,v)*m,o&&(y+=pv(h,l,o,s)*si(t.half+7,46,v)*m);const x=n.toShore(h,l);if(x<34){const b=n.level+(x>0?.045*x+.0035*x*x:Math.max(x*.16,-3.2));y+=(b-y)*si(34,5,x)*si(t.half+sr,t.half+8,v)}this.heights[c]=y}}}level({x:t,z:e,radius:n},s){const{heights:o,toRoad:r,edge:a}=this,c=this.heightAt(t,e),l=Math.ceil((n+9)/_n),[u,h]=[Math.round((t-pe.x+a)/_n),Math.round((e-pe.z+a)/_n)];for(let d=h-l;d<=h+l;d++)for(let f=u-l;f<=u+l;f++){const g=d*Xe+f,v=Math.hypot(pe.x-a+f*_n-t,pe.z-a+d*_n-e),p=si(n+9,n+1,v)*si(sr,sr+s*.6,r[g]);o[g]+=(c-o[g])*p}}isInside(t,e,n=0){return Math.max(Math.abs(t-pe.x),Math.abs(e-pe.z))<this.edge-n}heightAt(t,e){const{heights:n,edge:s}=this,o=Math.min(Math.max((t-pe.x+s)/_n,0),Xe-1.001),r=Math.min(Math.max((e-pe.z+s)/_n,0),Xe-1.001),a=o|0,c=r|0,l=o-a,u=r-c,h=c*Xe+a,[d,f,g,v]=[n[h],n[h+1],n[h+Xe],n[h+Xe+1]];return l+u<1?d+(f-d)*l+(g-d)*u:v+(g-v)*(1-l)+(f-v)*(1-u)}roadAt(t,e){const n=Math.min(Xe-1,Math.max(0,Math.round((t-pe.x+this.edge)/_n))),s=Math.min(Xe-1,Math.max(0,Math.round((e-pe.z+this.edge)/_n)));return this.toRoad[s*Xe+n]}steepAt(t,e){const n=this.heightAt(t+2,e)-this.heightAt(t-2,e),s=this.heightAt(t,e+2)-this.heightAt(t,e-2);return Math.hypot(n,s)/4}heightTexture(){const t=new ko(this.heights,Xe,Xe,Po,jn);return t.needsUpdate=!0,t}mesh(t,e){const n=new Ht,s=Ah("land"),o={size:Xe,cell:_n,heights:this.heights},r=[[o,0,0,8],[t,this.edge,10,8],[e,t.edge,70,6]];for(const[a,c,l,u]of r)for(const h of gv(a,c,l,u,s))h.receiveShadow=a===o,n.add(h);return n}}function gv(i,t,e,n,s){const{size:o,cell:r,heights:a,water:c}=i,l=(o-1)*r/2,u=o*o,h=new Float32Array(u*3),d=new Int16Array(u*4),f=(m,y)=>a[Math.min(o-1,Math.max(0,y))*o+Math.min(o-1,Math.max(0,m))];for(let m=0,y=0;m<o;m++)for(let M=0;M<o;M++,y++){const x=M*r-l,b=m*r-l,w=Math.max(Math.abs(x),Math.abs(b))<t-r;h.set([pe.x+x,a[y]-(w?e:0),pe.z+b],y*3);const L=(f(M-1,m)-f(M+1,m))/(2*r),E=(f(M,m-1)-f(M,m+1))/(2*r),_=Math.hypot(L,1,E);d.set([L/_*32767,32767/_,E/_*32767,0],y*4)}const g={position:new Ie(h,3),normal:new Ie(d,4,!0),wet:new Ie(c?Float32Array.from(c):new Float32Array(u),1)},v=[],p=(o-1)/n;for(let m=0;m<n;m++)for(let y=0;y<n;y++){const M=[];let[x,b]=[1/0,-1/0];const[w,L]=[Math.round(y*p),Math.round((y+1)*p)],[E,_]=[Math.round(m*p),Math.round((m+1)*p)];for(let z=E;z<_;z++)for(let U=w;U<L;U++){const O=Math.max(Math.abs(U*r-l),Math.abs((U+1)*r-l)),H=Math.max(Math.abs(z*r-l),Math.abs((z+1)*r-l));if(Math.max(O,H)<t-1.5*r||t&&Math.hypot(O,H)>l&&o===385)continue;const K=z*o+U;M.push(K,K+o,K+1,K+1,K+o,K+o+1),x=Math.min(x,a[K]),b=Math.max(b,a[K])}if(!M.length)continue;const S=new Me;for(const z in g)S.setAttribute(z,g[z]);S.setIndex(new Ie(new Uint32Array(M),1));const C=p*r;S.boundingSphere=new Ls(new R(pe.x-l+(y+.5)*C,(x+b)/2,pe.z-l+(m+.5)*C),Math.hypot(C*.72,(b-x)/2+e)+r);const D=new Z(S,s);D.matrixAutoUpdate=!1,v.push(D)}return v}function vv(i){const{points:t,half:e}=i,n=[[-e-3.4,-.35],[-e-1.5,.1],[-e-.5,.16],[-e,.07],[-1.4,.05],[0,.09],[1.4,.05],[e,.07],[e+.5,.16],[e+1.5,.1],[e+3.4,-.35]],s=[],o=[],r=[];let a=0;t.forEach((u,h)=>{const d=t[Math.max(0,h-1)],f=t[Math.min(t.length-1,h+1)];h&&(a+=u.distanceTo(d));const g=Math.hypot(f.x-d.x,f.z-d.z),[v,p]=[-(f.z-d.z)/g,(f.x-d.x)/g];n.forEach(([m,y],M)=>{const b=Math.abs(m)>e?.05*Math.sin(a*.9+m)+.05*Math.sin(a*.37):0;if(s.push(u.x+v*m,u.y+y+b,u.z+p*m),o.push(m,a),h&&M){const w=h*n.length+M,[L,E,_]=[w-n.length-1,w-n.length,w-1];r.push(L,E,_,E,w,_)}})});const c=new Me;c.setAttribute("position",new te(s,3)),c.setAttribute("road",new te(o,2)),c.setIndex(r),c.computeVertexNormals();const l=new Z(c,Ah("road"));return l.receiveShadow=!0,l}const xv=window.matchMedia?.("(pointer: coarse)").matches??!1,yv={near:46,twigs:1,atlas:1,grass:116,stones:38,isThin:!1,mirror:.5,shadow:2048,ratio:1.75},Mv={near:28,twigs:.6,atlas:.5,grass:72,stones:26,isThin:!0,mirror:.35,shadow:1024,ratio:1.4},Rn=xv?Mv:yv,ru=4;function _v(i,t){const e=Fe(i*97+13),n=Array.from({length:13},()=>{const a=e()*2-1,c=e()*6.283,l=Math.sqrt(1-a*a);return{n:new R(l*Math.cos(c),a*.8,l*Math.sin(c)).normalize(),far:.55+.33*e()}});let s=new Ts(1,t);s.deleteAttribute("uv"),s.deleteAttribute("normal"),s=i5(s,1e-4);const o=s.attributes.position,r=new R;for(let a=0;a<o.count;a++){r.fromBufferAttribute(o,a);let c=1;for(const l of n){const u=r.dot(l.n);u>.05&&(c=Math.min(c,l.far/u))}c=c*.93+.07+.035*Math.sin(r.x*9+i)*Math.cos(r.y*8-i)+.02*Math.sin(r.z*17),o.setXYZ(a,r.x*c*1.15,r.y*c*.86,r.z*c)}return s.computeVertexNormals(),s}function wv(i){const t=new Ht,e=Ah("rock"),n=new oe,s=new es,o=new zn;for(const r of[!0,!1])for(let a=0;a<ru;a++){const c=i.filter(({size:u,seed:h})=>u>.75===r&&h%ru===a);if(!c.length)continue;const l=new ld(_v(a+1,r?6:3),e,c.length);c.forEach(({x:u,y:h,z:d,size:f,seed:g},v)=>{const p=Fe(g);o.set((p()-.5)*.5,p()*6.283,(p()-.5)*.5);const m=f*(.85+.4*p());n.compose(new R(u,h+f*.2,d),s.setFromEuler(o),new R(m,f*(.7+.5*p()),f)),l.setMatrixAt(v,n)}),l.castShadow=l.receiveShadow=!0,t.add(l)}return t}const hn=1024,bv=9e3,Sv=40;function au(i,t,e){const n=new ko(i,t,t,e,Dn);return n.magFilter=n.minFilter=dn,n.needsUpdate=!0,n}class Lv{constructor(t,e){this.land=t,this.relief=e,this.near=au(this.rgba,hn,Pn),this.wideData=new Uint8Array(e.size*e.size),this.wide=au(this.wideData,e.size,Po),Jt.uShade.value=this.near,Jt.uShadeWide.value=this.wide;const{edge:n,size:s,cell:o}=t;Jt.uBox.value.set(pe.x-n,pe.z-n,n*2,o),Jt.uWideBox.value.set(pe.x-e.edge-e.cell/2,pe.z-e.edge-e.cell/2,e.size*e.cell,0);const r=n*2/hn;for(let a=0,c=3;a<hn;a++)for(let l=0;l<hn;l++,c+=4){const u=Math.min(s-1,Math.round((l+.5)*r/o)),h=Math.min(s-1,Math.round((a+.5)*r/o));this.rgba[c]=Math.min(255,Math.max(0,t.toRoad[h*s+u]/Sv*255))}}rgba=new Uint8Array(hn*hn*4);wideData;near;wide;dispose(){this.near.dispose(),this.wide.dispose()}turn(t){const e=Jt.uSun.value;this.turnMountains(e),this.turnStage(e,t),this.near.needsUpdate=this.wide.needsUpdate=!0}turnMountains(t){const{relief:e,wideData:n}=this,{size:s,cell:o,heights:r}=e;for(let a=0,c=0;a<s;a++)for(let l=0;l<s;l++,c++){const u=pe.x-e.edge+l*o,h=pe.z-e.edge+a*o;n[c]=255*this.sunAt(u,r[c]+2,h,t,45,1.16)}}turnStage(t,e){const{land:n,rgba:s}=this,{size:o,heights:r}=n,a=(o+1)/2,c=new Float32Array(a*a);for(let v=0;v<a;v++)for(let p=0;p<a;p++){const m=pe.x-n.edge+p*2*n.cell,y=pe.z-n.edge+v*2*n.cell;c[v*a+p]=this.sunAt(m,r[v*2*o+p*2]+.5,y,t,5,1.2)}const l=new Float32Array(hn*hn).fill(1),u=new Float32Array(hn*hn).fill(1),h=n.edge*2/hn,d=Math.hypot(t.x,t.z),[f,g]=[-t.x/d,-t.z/d];for(const{x:v,z:p,high:m,wide:y}of e){const M=Math.min(m*d/t.y,70),x=(v-pe.x+n.edge)/h,b=(p-pe.z+n.edge)/h;this.eachTexel(x,b,y*1.6/h,(w,L,E)=>{u[w]*=1-.5*Math.exp(-(L*L+E*E)*h*h/(y*y*.7))}),this.eachTexel(x+f*M/2/h,b+g*M/2/h,(M/2+y)/h,(w,L,E)=>{const _=(L*f+E*g)*h+M/2,S=Math.abs(E*f-L*g)*h;if(_<-.5||_>M)return;const C=Math.max(0,_/M),D=Math.max(.35,y*(C<.2?.2+3.5*C:1.12*(1-C)+.02)),z=.86*Math.min(1,Math.max(0,(D+.6-S)/1.2))*(1-.4*C);l[w]=Math.min(l[w],1-z)})}for(let v=0,p=0;v<hn;v++){const m=Math.min((v+.5)*h/(2*n.cell),a-1.001),y=m|0,M=m-y;for(let x=0;x<hn;x++,p++){const b=Math.min((x+.5)*h/(2*n.cell),a-1.001),w=b|0,L=b-w,E=y*a+w,_=(c[E]*(1-L)+c[E+1]*L)*(1-M)+(c[E+a]*(1-L)+c[E+a+1]*L)*M;s[p*4]=_*255,s[p*4+1]=l[p]*255,s[p*4+2]=u[p]*255}}}eachTexel(t,e,n,s){const[o,r]=[Math.max(0,Math.floor(t-n)),Math.min(hn-1,Math.ceil(t+n))],[a,c]=[Math.max(0,Math.floor(e-n)),Math.min(hn-1,Math.ceil(e+n))];for(let l=a;l<=c;l++)for(let u=o;u<=r;u++)s(l*hn+u,u+.5-t,l+.5-e)}sunAt(t,e,n,s,o=5,r=1.2){const{land:a,relief:c}=this,l=Math.hypot(s.x,s.z),[u,h,d]=[s.x/l,s.z/l,s.y/l];let f=1;for(let g=o;g<bv;g*=r){const v=t+u*g,p=n+h*g,y=(a.isInside(v,p,4)?a.heightAt(v,p):c.at(v,p))-e-d*g;if(y>-g*.012-.4&&(f=Math.min(f,Math.max(0,.5-y/(g*.024+.8))),f===0))return 0}return f}}const ni=2048;function Tv(i,{yards:t,tracks:e}){const n=document.createElement("canvas");n.width=n.height=ni;const s=n.getContext("2d",{willReadFrequently:!0}),o=ni/(i*2);s.fillStyle="#000",s.fillRect(0,0,ni,ni),s.setTransform(o,0,0,o,(i-pe.x)*o,(i-pe.z)*o),s.globalCompositeOperation="lighten";for(const{x:l,z:u,radius:h,strong:d}of t){const f=s.createRadialGradient(l,u,h*.35,l,u,h),g=Math.round(255*d);f.addColorStop(0,`rgb(${g},${g},${g})`),f.addColorStop(1,"#000"),s.fillStyle=f,s.fillRect(l-h,u-h,h*2,h*2)}s.lineCap=s.lineJoin="round";for(const l of e){const u=(h,d,f)=>{s.strokeStyle=`rgb(${f},${f},${f})`,s.lineWidth=d,s.beginPath(),l.forEach(([g,v],p)=>{const[m,y]=[l[Math.max(0,p-1)],l[Math.min(l.length-1,p+1)]],M=Math.hypot(y[0]-m[0],y[1]-m[1])||1;s.lineTo(g-(y[1]-m[1])/M*h,v+(y[0]-m[0])/M*h)}),s.stroke()};u(0,4,40),u(0,3,90);for(const h of[-.85,.85])u(h,1.3,150),u(h,.6,245)}const r=s.getImageData(0,0,ni,ni).data,a=new Uint8Array(ni*ni);for(let l=0;l<a.length;l++)a[l]=r[l*4];const c=new ko(a,ni,ni,Po,Dn);return c.magFilter=dn,c.minFilter=Cn,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,Jt.uWorn.value=c,c}function Ev(){const i=new Me;i.setAttribute("position",new Ie(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const t=new Z(i,zi(On+`
          out vec3 vD;
          void main() {
            vD = (inverse(viewMatrix) * vec4((inverse(projectionMatrix) * vec4(position.xy, 1., 1.)).xyz, 0.)).xyz;
            gl_Position = vec4(position.xy, 1., 1.);
          }
        `,On+`
          in vec3 vD;
          void main() {
            vec3 d = normalize(vD);
            vec3 c = airSky(d, 0.);
            float a = acos(clamp(dot(d, uSun), -1., 1.));
            c += uSunlight * step(2., uSunlight.r) * (6. * ramp(.0085, .0060, a) + .9 * exp(-a * 95.)
              + .10 * exp(-a * 22.) + .014 * exp(-a * 5.));
            // what hides the mountains hides the lower sky too
            c = mix(airHaze(d), c, airThrough(900. / max(d.y + .06, .06)));
            if (uMist.x > 0.) c = mix(airMist(d), c, airThroughMist(d, 1e5));
            gl_FragColor = vec4(tone(c), 1.);
          }
        `,{},{depthWrite:!1,toneMapped:!1}));return t.frustumCulled=!1,t.renderOrder=.4,t}class Av{pmrem;scene=new Rr;ground={value:new R};tint={value:new R};target=null;constructor(t){this.pmrem=new Ia(t);const e=new Z(new _e(10,48,32),zi(`out vec3 vD;
        void main() {
          vD = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,On+`in vec3 vD;
          uniform vec3 uFromBelow, uTint;
          void main() {
            vec3 d = normalize(vD);
            gl_FragColor = vec4(mix(uFromBelow, uTint * min(airSky(d, 3.), 6.), ramp(-.03, .03, d.y)), 1.);
          }`,{uFromBelow:this.ground,uTint:this.tint},{side:on,toneMapped:!1,depthWrite:!1}));this.scene.add(e)}render(t,e){this.tint.value.fromArray(e),this.ground.value.fromArray(t);const n=this.target;return this.target=this.pmrem.fromScene(this.scene,0,.1,100),n?.dispose(),this.target.texture}}const Rv=420;function Cv(i,t,e,n){return{x:i,z:t,level:e,toShore(s,o){const r=Math.atan2(o-t,s-i),a=n*(1+.17*Math.sin(2*r+.8)+.08*Math.sin(3*r+2)+.035*Math.sin(7*r));return Math.hypot(s-i,o-t)-a}}}function Pv(){const t=Fe(21),e=new Float32Array(256*256*2),n=Math.PI*2;for(let a=0;a<48;a++){const c=2+30*t()**1.5,l=.5+(t()+t()+t()-1.5)*1.5,u=Math.round(c*Math.cos(l)),h=Math.round(c*Math.sin(l)),d=Math.hypot(u,h)||1,f=d**-.45,g=t()*n;for(let v=0,p=0;v<256;v++)for(let m=0;m<256;m++,p+=2){const y=f*Math.cos(n*(u*m+h*v)/256+g);e[p]+=y*u/d,e[p+1]+=y*h/d}}const s=Math.sqrt(e.reduce((a,c)=>a+c*c,0)/e.length),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){for(const c of[0,1])o[a*4+c]=Math.min(255,Math.max(0,127.5+127.5*.3*e[a*2+c]/s));o[a*4+3]=255}const r=new ko(o,256,256);return r.wrapS=r.wrapT=en,r.magFilter=dn,r.minFilter=Cn,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}const Iv=`${On}
  out vec3 vP;
  void main() {
    vP = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
  }`,Dv=On+bd+`
    uniform sampler2D uReflection, uWaves, uNoise, uHeights, uStones;
    uniform mat4 uReflectionView;
    uniform float uIsMirror;
    in vec3 vP;
    const vec3 FADE = vec3(.52, .22, .26); // how fast red, green and blue fade in the water, per metre
    vec2 waves(float angle, vec2 p, float size, vec2 drift) {
      float c = cos(angle);
      float s = sin(angle);
      return mat2(c, -s, s, c) * (texture(uWaves, mat2(c, s, -s, c) * p / size + drift).xy * 2. - 1.);
    }
    float bedAt(vec2 p) {
      vec2 q = (p - uBox.xy) / uBox.w;
      ivec2 c = ivec2(floor(q));
      vec2 f = q - floor(q);
      f = f * f * (3. - 2. * f);
      return mix(mix(texelFetch(uHeights, c, 0).r, texelFetch(uHeights, c + ivec2(1, 0), 0).r, f.x),
        mix(texelFetch(uHeights, c + ivec2(0, 1), 0).r, texelFetch(uHeights, c + ivec2(1), 0).r, f.x), f.y);
    }
    vec3 mirror(vec3 r, float far) {
      if (uIsMirror < .5) return airSky(vec3(r.x, max(r.y, .02), r.z), 3.);
      vec4 q = uReflectionView * vec4(vP + r * far, 1.);
      vec2 at = q.xy / max(q.w, .05 * far);
      return airUntone(textureLod(uReflection, clamp(at * .5 + .5, .003, .997), 0.).rgb);
    }
    vec3 reflection(vec3 r, float far, float blur) {
      return mirror(normalize(r - vec3(0., min(blur * .6, r.y * .9), 0.)), far) * .18
        + mirror(r, far) * .30
        + mirror(normalize(r + vec3(0., blur * .7, 0.)), far) * .30
        + mirror(normalize(r + vec3(0., blur * 1.6, 0.)), far) * .22;
    }
    void main() {
      vec3 ray = vP - cameraPosition;
      float dist = length(ray);
      vec3 v = ray / dist;
      vec2 p = vP.xz;
      float dep = vP.y - bedAt(p) + (texture(uNoise, p / 5.).r - .5) * .12;
      if (dep < -.03) discard;
      float c = max(-v.y, .001);
      float fp = dist * .0014 / c; // metres of water in a pixel
      float breeze = texture(uNoise, p / 90. + uTime * vec2(.004, .002)).a;
      float amp = mix(.22, 1., ramp(.42, .62, breeze)) * mix(.8, 2.2, clamp(uWind - 1., 0., 1.)) * ramp(-.02, .7, dep);
      vec2 s = (waves(.31, p, 2.9, uTime * vec2(.10, .04)) * .075 * ramp(1.1, .15, fp)
        + waves(1.87, p, 8.3, uTime * vec2(-.03, .045)) * .080 * ramp(3., .4, fp)
        + waves(.93, p, 31., uTime * vec2(.017, .006)) * .035) * amp;
      float variance = amp * amp * (.00065 * ramp(.06, .5, fp) + .0008 * ramp(.18, 1.5, fp)) + .000012;
      vec3 N = normalize(vec3(-s.x, 1., -s.y));
      float rough = sqrt(variance);
      float F = .02 + .98 * pow(clamp(1. + dot(N, v), 0., 1.), 5. * exp(-2.69 * rough)) / (1. + 22.7 * pow(rough, 1.5));
      vec3 r = reflect(v, N);
      r.y = sqrt(r.y * r.y + .16 * c * c) * .928 + .001;
      vec3 R = reflection(r, 40. + dist * .7, rough * 2.2 + .004);
      vec4 sun = airShade(p);
      float lit = sun.x * sun.y;
      // the bottom, seen through the water; meltwater is green and a little milky
      vec3 body = vec3(.012, .046, .044) * (ambient(vec3(0., 1., 0.)) * 3. + uSunlight * max(uSun.y, .1) * .22 * lit);
      vec3 inside = refract(v, N, .75);
      float slant = max(-inside.y, .25);
      vec2 q = p + inside.xz / slant * max(dep, 0.);
      vec4 stones = texture(uStones, q / 4.1);
      vec3 bed = mix(vec3(.06, .055, .045), vec3(.22, .205, .175), stones.b * .7 + .3 * texture(uNoise, q / 1.7).g);
      float a = 1. - abs(texture(uNoise, q / 3.7 + uTime * .011).a * 2. - 1.);
      float b = 1. - abs(texture(uNoise, q / 2.9 - uTime * .013).a * 2. - 1.);
      float lines = .6 + 2. * pow(a * b, 5.) * ramp(.05, .4, dep);
      vec3 light = uSunlight * max(uSun.y, .1) / PI * lit * lines + ambient(vec3(0., 1., 0.));
      float way = max(dep, 0.) * (1. + 1. / slant);
      vec3 under = bed * light * exp(-FADE * way) + body * (1. - exp(-FADE * way * 1.4));
      vec3 h = normalize(uSun - v);
      vec2 d = -h.xz / h.y - s;
      float t = variance + .00012;
      float glitter = exp(-dot(d, d) / (2. * t)) / (2. * PI * t) / (4. * max(c, .04) * pow(h.y, 4.))
        * (.02 + .98 * pow(clamp(1. - dot(h, uSun), 0., 1.), 5.));
      vec3 col = mix(under, R, F) + uSunlight * min(glitter, 40.) * lit;
      gl_FragColor = vec4(tone(hazed(col, v, dist)), ramp(-.03, .06, dep));
    }
  `;class zv{constructor(t,e){this.tarn=t;const n=new is(e*1.5,40);n.rotateX(-Math.PI/2),this.mesh=new Z(n,zi(Iv,Dv,{uReflection:{value:this.target.texture},uWaves:{value:this.waves},uReflectionView:{value:this.view},uIsMirror:this.isMirror},{alphaToCoverage:!0,toneMapped:!1})),this.mesh.position.set(t.x,t.level,t.z),this.mesh.renderOrder=2}mesh;target=new di(64,64,{type:Dn});waves=Pv();below=new wn;view=new oe;isMirror={value:0};frustum=new Ga;size=new gt;dispose(){this.target.dispose(),this.waves.dispose()}reflect(t,e,n,s){const{tarn:o,below:r,mesh:a}=this,c=n.position;n.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(new oe().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));const l=c.y>o.level+.3&&Math.hypot(c.x-o.x,c.z-o.z)<Rv&&this.frustum.intersectsObject(a);if(this.isMirror.value=l?1:0,!l)return;t.getDrawingBufferSize(this.size).multiplyScalar(Rn.mirror).round(),this.target.setSize(Math.max(64,this.size.x),Math.max(64,this.size.y));const u=n.getWorldDirection(new R),h=new R(0,1,0).applyQuaternion(n.quaternion);r.position.set(c.x,2*o.level-c.y,c.z),r.up.set(h.x,-h.y,h.z),r.lookAt(r.position.x+u.x,r.position.y-u.y,r.position.z+u.z),r.fov=2*Math.atan(Math.tan(n.fov*Math.PI/360)*1.12)*180/Math.PI,r.aspect=n.aspect,r.near=1,r.far=n.far,r.updateProjectionMatrix(),r.updateMatrixWorld(),this.view.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);const d=new $i(new R(0,1,0),-o.level+.15).applyMatrix4(r.matrixWorldInverse),f=new ye(d.normal.x,d.normal.y,d.normal.z,d.constant),g=r.projectionMatrix.elements,v=new ye((Math.sign(f.x)+g[8])/g[0],(Math.sign(f.y)+g[9])/g[5],-1,(1+g[10])/g[14]);f.multiplyScalar(2/f.dot(v)),[g[2],g[6],g[10],g[14]]=[f.x,f.y,f.z+1,f.w],r.projectionMatrixInverse.copy(r.projectionMatrix).invert();const{autoUpdate:p}=t.shadowMap,{toneMapping:m,outputColorSpace:y}=t;t.shadowMap.autoUpdate=!1,a.visible=!1,Jt.uMirror.value=1,s(!0),t.setRenderTarget(this.target),t.clear(),t.render(e,r),t.setRenderTarget(null),s(!1),Jt.uMirror.value=0,a.visible=!0,t.shadowMap.autoUpdate=p,Object.assign(t,{toneMapping:m,outputColorSpace:y})}}function Kc(i,t,e,n,s=.5){const o=new Float32Array(i*i),r=Fe(n);let a=0;for(let l=t,u=1;l<=e;l*=2,u*=s){const h=Float32Array.from({length:l*l},()=>r()*2-1);a+=u*u;for(let d=0;d<i;d++){const f=d/i*l,g=f|0,v=f-g,p=v*v*(3-2*v),m=(g+1)%l;for(let y=0;y<i;y++){const M=y/i*l,x=M|0,b=M-x,w=b*b*(3-2*b),L=(x+1)%l;o[d*i+y]+=u*((h[g*l+x]*(1-w)+h[g*l+L]*w)*(1-p)+(h[m*l+x]*(1-w)+h[m*l+L]*w)*p)}}}const c=1.35/Math.sqrt(a);for(let l=0;l<o.length;l++)o[l]*=c;return o}function kv(i,t,e){const n=Fe(e),s=new Float32Array(i*i);for(const[o,r,a,c]of[[t*2,.25,.5,.75],[t,.25,.62,.6],[t/3,.3,.55,.4]]){const l=i/o;for(let u=0;u<o*o;u++){const[h,d]=[(u%o+n())*l,(Math.floor(u/o)+n())*l],f=(r+(a-r)*n()**2)*l,[g,v,p,m]=[n()*3.14,.6+.4*n(),.45+.55*n(),n()<c];if(!m)continue;const[y,M]=[Math.cos(g),Math.sin(g)],x=Math.ceil(f);for(let b=-x;b<=x;b++)for(let w=-x;w<=x;w++){const L=(w*y+b*M)/f,E=(b*y-w*M)/(f*v),_=(Math.abs(L)**2.6+Math.abs(E)**2.6)**(1/2.6);if(_<1){const S=(Math.floor(d+b)+i)%i*i+(Math.floor(h+w)+i)%i;s[S]=Math.max(.08,(1-_**3)*p)}}}}return s}const Ve=512;function Zc(i){const t=new ko(i,Ve,Ve,Pn,Dn);return t.wrapS=t.wrapT=en,t.magFilter=dn,t.minFilter=Cn,t.generateMipmaps=!0,t.anisotropy=8,t.needsUpdate=!0,t}const no=i=>Math.min(255,Math.max(0,Math.round(i*127.5+127.5)));function Nv(){const i=Kc(Ve,4,128,11,.52),t=Kc(Ve,16,256,12,.66),e=Kc(Ve,3,96,13,.58),n=kv(Ve,24,14),s=new Uint8Array(Ve*Ve*4),o=new Uint8Array(Ve*Ve*4),r=new Uint8Array(Ve*Ve*4),a=(l,u,h,d,f,g)=>{const v=Ve-1;return(l[(h+g&v)*Ve+(u+f&v)]-l[(h-g&v)*Ve+(u-f&v)])*d};for(let l=0,u=0;l<Ve;l++)for(let h=0;h<Ve;h++,u+=4){const d=u/4;s.set([no(e[d]),no(t[d]),n[d]*255,no(i[d])],u),o.set([a(i,h,l,5,1,0),a(i,h,l,5,0,1),a(t,h,l,1,1,0),a(t,h,l,1,0,1)].map(no),u),r.set([no(a(n,h,l,1.5,1,0)),no(a(n,h,l,1.5,0,1)),n[d]*255,255],u)}const c=(l,u,h)=>{const d=(l/h%1+1)*Ve-.5,f=(u/h%1+1)*Ve-.5,g=Math.floor(d),v=Math.floor(f),p=d-g,m=f-v,y=Ve-1,M=(x,b)=>i[(b&y)*Ve+(x&y)];return(M(g,v)*(1-p)+M(g+1,v)*p)*(1-m)+(M(g,v+1)*(1-p)+M(g+1,v+1)*p)*m};return{noise:Zc(s),slopes:Zc(o),stones:Zc(r),bumpAt:c}}const cu=111320;function Uv(i){const t=new Ht,e=Yi(1,31,(g,v)=>{g.fillStyle="#d9d2c6",g.fillRect(0,0,v,v);const[p,m]=[5,16],[y,M]=[v/m,v/p];for(let x=0;x<p;x++){g.fillStyle="rgba(70,64,58,.5)",g.fillRect(0,x*M,v,3);for(let b=0;b<m;b++)g.fillStyle=Ji(b,x,3)<.25?"#8d9aa3":"#39434b",g.fillRect((b+.25)*y,(x+.28)*M,y*.5,M*.46)}});e.vertexColors=!1;const n=new St({color:7827818,roughness:.95}),s=new ge(1,1,1).translate(0,.5,0),[o,r]=[[51.7075,94.44],[51.7,94.415]],a=[],c=[],l=new es,u=(()=>{const[g,v]=[i(51.705,94.42),i(51.705,94.45)];return g&&v?Math.atan2(-(v.z-g.z),v.x-g.x):0})(),h=cu*Math.cos(51.7*Math.PI/180);for(let g=0;g<38;g++)for(let v=0;v<110;v++){const p=E=>Ji(v,g,E),m=51.683+(g+.3*p(1))*92/cu,y=94.36+(v+.35*p(2))*92/h,x=Math.min(Math.hypot((m-o[0])*1.6,y-o[1]),Math.hypot((m-r[0])*1.6,y-r[1]))<.012+.016*p(3)&&p(4)<.62;if(!x&&p(4)>.8)continue;const b=i(m,y);if(!b)continue;const w=p(5)<.35?Math.PI/2:0;l.setFromAxisAngle(new R(0,1,0),u+w);const L=x?new R(48+34*p(6),p(7)<.2?29:16,13):new R(9+7*p(6),4+2.5*p(7),8+3*p(8));b.y-=1.5,(x?a:c).push(new oe().compose(b,l,L))}const d=(g,v,p)=>{const m=new ld(s,v,g.length),y=new yt;g.forEach((M,x)=>{m.setMatrixAt(x,M),m.setColorAt(x,y.setHex(p[Math.floor(Ji(x,1,9)*p.length)]))}),m.computeBoundingSphere(),t.add(m)};d(a,[e,e,n,n,e,e],[16777215,15984338,15129808,14673642,15717052]),d(c,n,[16777215,14202268,11124937,12160376,13617852,10335386]);const f=i(51.7,94.468);if(f){const g=new yn;for(let p=0;p<8;p++)g.rod(nn().paint,[0,p*15-2,0],[0,p*15+13,0],5-p*.35,4.65-p*.35,p>4&&p%2?11878447:14275787,20);const v=g.build();v.position.copy(f),t.add(v)}return t}function Fv(i){const{stone:t}=nn(),e=new yn,n=14071956,[s,o]=[215,162],r=(d,f,g,v,p,m)=>{const y=Math.max(2,Math.round(Math.hypot(g-d,v-f)/9));for(let M=0;M<y;M++){const x=(M+.5)/y,b=p*(.62+.38*Ji(M,Math.round(d+v),5)),w=Math.hypot(g-d,v-f)/y+.6;e.box(t,[w,b+3,m],[d+(g-d)*x,(b-3)/2,f+(v-f)*x],n,[0,-Math.atan2(v-f,g-d),0])}},[a,c]=[s/2,o/2];r(-a,-c,a,-c,9,10),r(-a,c,a,c,9,10),r(-a,-c,-a,c,9,10),r(a,-c,a,-14,9,10),r(a,14,a,c,9,10);for(const d of[-16,16])e.box(t,[16,14,11],[a,4,d],n);for(const d of[-c+24,c-24])r(-a,d,a,d,2.6,2.5);e.box(t,[36,4,26],[-38,.6,0],n);const l=e.build(),u=i(50.6152,97.3848,!1),h=i(50.6152,97.3868,!1);return u&&h&&(l.position.copy(u),l.rotation.y=Math.atan2(-(h.z-u.z),h.x-u.x)),l}const Bv={city:Uv,fortress:Fv};function lu(i,{a:t,b:e,count:n,iA:s,iB:o}){const r=new vh;r.index=i.index;for(const a in i.attributes)r.setAttribute(a,i.attributes[a]);return r.setAttribute("iA",s??new yr(t,4)),r.setAttribute("iB",o??new yr(e,4,!0)),r.instanceCount=n??s.count,r}const bs=i=>{const t=Math.hypot(...i);return i.map(e=>e/t)},hu=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ki=12,uu=4e4;class Qa{sticks={rows:new Float32Array(uu*ki),count:0};leaves={rows:new Float32Array(uu*ki),count:0};constructor(t){this.random=Fe(t)}about(t,e){return t*(1+e*(2*this.random()-1))}add(t,e,n,s,o,r,a,c,l,u,h,d){const{rows:f}=t;let g=t.count++*ki;f[g++]=e,f[g++]=n,f[g++]=s,f[g++]=o,f[g++]=r,f[g++]=a,f[g++]=c,f[g++]=l,f[g++]=u,f[g++]=h,f[g++]=d,f[g]=1}shoot({at:t,way:e,long:n,thick:s,bend:o=0,colour:r,parts:a=5,crook:c=.06}){const l=[{at:t,way:bs(e)}];for(let u=1;u<=a;u++){const h=l.at(-1),d=bs(h.way.map((v,p)=>v+(this.random()-.5)*c*2+(p===1?o/a:0))),f=h.at.map((v,p)=>v+d[p]*n/a),g=v=>s*(1-.72*v);this.add(this.sticks,...h.at,g((u-1)/a),...f,g(u/a),...r),l.push({at:f,way:d})}return l.long=n,l}aside(t,e){const[n,s]=jc(t),o=this.random()*2*Math.PI,[r,a]=[Math.cos(e),Math.sin(e)];return t.map((c,l)=>c*r+(n[l]*Math.cos(o)+s[l]*Math.sin(o))*a)}needles(t,{from:e=0,every:n,long:s,thick:o,spread:r,old:a,young:c,bunch:l=1,apart:u=.1}){const{random:h}=this,d=t.length-1;for(let f=0;f<d;f++){const[{at:g},{at:v,way:p}]=[t[f],t[f+1]],[m,y]=jc(p),M=n*d/t.long;for(let x=M*h();x<1;x+=M*(.5+h())){const b=(f+x)/d;if(b<e)continue;const w=(b-e)/(1-e),L=this.about(qe(r[0],r[1],w*Math.sqrt(w)),.25),E=h()*2*Math.PI,[_,S,C]=[qe(g[0],v[0],x),qe(g[1],v[1],x),qe(g[2],v[2],x)];for(let D=0;D<l;D++){const z=L+(h()-.5)*2*u,U=E+(h()-.5)*2*u/Math.max(.3,L),O=Math.cos(z),H=Math.cos(U)*Math.sin(z),K=Math.sin(U)*Math.sin(z),F=this.about(s,.2),rt=this.about(1,.28),Q=w*w;this.add(this.sticks,_,S,C,o,_+(p[0]*O+m[0]*H+y[0]*K)*F,S+(p[1]*O+m[1]*H+y[1]*K)*F,C+(p[2]*O+m[2]*H+y[2]*K)*F,o*.45,qe(a[0],c[0],Q)*rt,qe(a[1],c[1],Q)*rt,qe(a[2],c[2],Q)*rt)}}}}tuft([t,e,n],s,{count:o,long:r,thick:a,open:c,old:l,young:u}){const{random:h}=this,[d,f]=jc(s),g=this.about(1,.25);for(let v=0;v<o;v++){const p=c*Math.sqrt(h()),m=h()*2*Math.PI,y=Math.cos(p),M=Math.cos(m)*Math.sin(p),x=Math.sin(m)*Math.sin(p),b=this.about(r,.3),w=h();this.add(this.sticks,t,e,n,a,t+(s[0]*y+d[0]*M+f[0]*x)*b,e+(s[1]*y+d[1]*M+f[1]*x)*b,n+(s[2]*y+d[2]*M+f[2]*x)*b,a*.6,qe(l[0],u[0],w)*g,qe(l[1],u[1],w)*g,qe(l[2],u[2],w)*g)}}leaf(t,e,n,s,o){const r=this.about(1,.3),a=t.map((l,u)=>l+e[u]*n),c=this.random()*2*Math.PI;this.add(this.leaves,...t,s/2,...a,c,...o.map(l=>l*r))}}function jc(i){const t=bs(hu(i,Math.abs(i[1])<.9?[0,1,0]:[1,0,0]));return[t,hu(i,t)]}function ui(i,t){const e=Sr(t,0,.9999)*(i.length-1),n=Math.floor(e),[s,o]=[i[n],i[n+1]];return{at:s.at.map((r,a)=>qe(r,o.at[a],e-n)),way:o.way}}const tc=(i,t,e=0)=>[Math.cos(t),e,i*Math.sin(t)];function Ov(){const i=new Qa(11),{random:t}=i,e=[.085,.062,.045],n={every:.0042,long:.043,thick:95e-5,spread:[1.05,.32],old:[.012,.026,.013],young:[.052,.092,.034],bunch:3,apart:.14},s=(r,a)=>{i.needles(r,{...n,from:Math.max(0,1-a/r.long)})},o=i.shoot({at:[0,0,0],way:[1,-.12,0],long:.94,thick:.011,bend:.42,colour:e,parts:9});s(o,.16);for(let r=.1;r<.95;r+=.052*(.7+.6*t()))for(const a of[-1,1]){const c=.42*pi(1.08,.45,r)*(.35+.65*pi(.02,.3,r))*(.6+.5*t()),{at:l}=ui(o,r),u=i.shoot({at:l,way:tc(a,.95-.35*r+.3*(t()-.5),.45*(t()-.25)),long:c+.06,thick:.0052,bend:.5,colour:e});s(u,.15);for(let h=.1;h<.9;h+=.055*(.6+.8*t())/(c+.06)){const d=ui(u,h),f=i.shoot({at:d.at,way:i.aside(d.way,.75+.3*t()).map((g,v)=>v===1?Math.abs(g)*.6:g),long:.045+c*.3*(1.1-h)*(.6+.6*t()),thick:.003,bend:.4,colour:e,parts:3});s(f,.105)}}return i}function Gv(){const i=new Qa(23),{random:t}=i,e=[.12,.083,.055],n={count:14,long:.0165,thick:8e-4,open:1.15,old:[.05,.085,.022],young:[.125,.19,.05]},s=(r,a)=>{for(let c=a*r.long;c<=r.long;c+=.012*(.7+.6*t())){const{at:l,way:u}=ui(r,c/r.long),[h,d,f]=i.aside(u,1.35);i.tuft(l,bs([h,d+.55,f]),n)}},o=i.shoot({at:[0,0,0],way:[1,-.05,0],long:.97,thick:.0088,bend:.32,colour:e,parts:10,crook:.09});s(o,.2);for(let r=.12;r<.96;r+=.036*(.6+.8*t())){const a=t()<.5?-1:1,c=.4*pi(1.06,.35,r)*(.45+.55*pi(0,.3,r))*(.45+.7*t()),l=i.shoot({at:ui(o,r).at,way:tc(a,1.1-.45*r+.4*(t()-.5),.3*(t()-.7)),long:c+.05,thick:.0036,bend:-.25,colour:e,crook:.1});s(l,.12);for(let u=.25;u<.9;u+=.17*(.6+.8*t())){const h=ui(l,u),d=i.shoot({at:h.at,way:i.aside(h.way,.9).map((f,g)=>g===1?f*.4-.25:f),long:.05+c*.35*t(),thick:.002,bend:-.35,colour:e,parts:3});s(d,.1)}}return i}function Hv(){const i=new Qa(37),{random:t}=i,e=[.06,.043,.032],n={every:.00145,long:.0145,thick:85e-5,spread:[1,.5],old:[.011,.0245,.0125],young:[.042,.078,.029]},s=i.shoot({at:[0,0,0],way:[1,0,0],long:.97,thick:.0095,bend:.12,colour:e,parts:10,crook:.04});i.needles(s,{...n,from:.03});for(let o=.035;o<.97;o+=.034*(.7+.6*t()))for(const r of[-1,1]){const a=.4*(1.03-o)**.72*(.5+.5*pi(0,.2,o))*(.72+.4*t()),c=i.shoot({at:ui(s,o).at,way:tc(r,1.05-.25*o+.2*(t()-.5),.12*(t()-.5)),long:a+.03,thick:.0036,bend:-.38,colour:e,crook:.05});i.needles(c,n);for(let l=.2;l<.93;l+=.032/(a+.03)+.05*t()){const u=ui(c,l),h=t()<.62,d=t()<.5?-1:1,f=bs([u.way[0]+.9*d*r*u.way[2],0,u.way[2]-.9*d*r*u.way[0]]),g=i.shoot({at:u.at,way:h?[f[0]*.35,-1,f[2]*.35]:[f[0],-.15,f[2]],long:(h?.05+.17*t()*pi(1.05,.5,o):.03+a*.32*(1.05-l))*(.7+.5*t()),thick:.0019,bend:-.3,colour:e,parts:3});i.needles(g,n)}}return i}function Vv(){const i=new Qa(53),{random:t}=i,e=[.075,.048,.038],n=[.082,.142,.03],s=(r,a)=>{for(let c=a*r.long;c<=r.long;c+=.0115*(.6+.8*t())){const{at:l,way:u}=ui(r,c/r.long),h=bs(i.aside(u,1+.4*t()).map((v,p)=>p===1?v*.7-.45:v)),d=l.map((v,p)=>v+h[p]*.012),f=bs([h[0],h[1]-.5,h[2]]),g=i.about(.036,.28);i.leaf(d,f,g,g*.8,n)}},o=i.shoot({at:[0,0,0],way:[1,.12,0],long:.97,thick:.0072,bend:-.42,colour:e,parts:10,crook:.08});s(o,.3);for(let r=.1;r<.96;r+=.04*(.6+.8*t())){const a=t()<.5?-1:1,c=.46*pi(1.1,.4,r)*(.5+.5*pi(0,.25,r))*(.5+.6*t()),l=i.shoot({at:ui(o,r).at,way:tc(a,.95-.3*r+.4*(t()-.5),.5*(t()-.35)),long:c+.05,thick:.003,bend:-.75,colour:e,crook:.08});s(l,.18);for(let u=.25;u<.92;u+=.2*(.6+.8*t())){const h=ui(l,u),d=i.shoot({at:h.at,way:i.aside(h.way,.8).map((f,g)=>g===1?f*.5-.2:f),long:.06+c*.4*t(),thick:.0017,bend:-.8,colour:e,parts:3});s(d,.05)}}return i}const vn=28,Jc=i=>Sr(Math.floor(i*vn),0,vn-1),Od=[[0,0,2],[1,0,1],[-1,0,1],[0,1,1],[0,-1,1]],Wv=Od.reduce((i,[,,t])=>i+t,0);function Xv({sticks:i,leaves:t},e){const n=new Float32Array(vn**3),s=[{...i,fill:2},{...t,fill:1.3}],o=r=>{for(const{rows:a,count:c,fill:l}of s)for(let u=0;u<c*ki;u+=ki){const[h,d,f]=[a[u]+a[u+4],a[u+1]+a[u+5],a[u+2]+a[u+6]];r(Jc(h/2),Jc(d/2+.5),Jc(f/2+.5),a,u,l)}};o((r,a,c,l,u,h)=>{const d=Math.hypot(l[u+4]-l[u],l[u+5]-l[u+1],l[u+6]-l[u+2]);n[(c*vn+r)*vn+a]+=d*l[u+3]*h*vn*vn});for(let r=0;r<vn*vn;r++){let a=0;for(let c=(r+1)*vn-1;c>=r*vn;c--){const l=n[c];n[c]=a+l/2,a+=l}}o((r,a,c,l,u)=>{let h=0;for(const[d,f,g]of Od){const[v,p]=[Sr(r+d,0,vn-1),Sr(c+f,0,vn-1)];h+=g*n[(p*vn+v)*vn+a]}l[u+11]=Math.exp(-e*h/Wv)})}function qv({sticks:i,leaves:t}){const e={z:[0,0],y:[0,0]};for(const{rows:n,count:s}of[i,t])for(let o=0;o<s*ki;o+=4)o%ki<8&&(e.y=[Math.min(e.y[0],n[o+1]),Math.max(e.y[1],n[o+1])],e.z=[Math.min(e.z[0],n[o+2]),Math.max(e.z[1],n[o+2])]);return e}function Yv(){return[[Ov(),.35],[Gv(),.35],[Hv(),.3],[Vv(),.3]].map(([i,t])=>(Xv(i,t),Object.assign(i,{span:qv(i)})))}const $v=512,ec=4,nc=2,Rh=([i,t])=>(i+t)/2,Co=i=>Math.min(.996,Math.max(.004,i)),Kv=(i,t,e)=>[(i+Co(t))/ec,(1+Co(.5-e))/nc],Zv=(i,t,e,n)=>[(i+Co(e))/ec,Co(.75+n-Rh(t.y))/nc],jv=(i,t,e,n)=>[(i+Co(.5-e))/ec,Co(.25+n-Rh(t.y))/nc],Jv=`
  in vec4 from, to; // x, y, z and half the width
  in vec4 tint; // colour and shade
  uniform float uPixel;
  out vec4 vTint;
  out vec3 vAside, vOut;
  void main() {
    vec3 a = (modelViewMatrix * vec4(from.xyz, 1.)).xyz;
    vec3 b = (modelViewMatrix * vec4(to.xyz, 1.)).xyz;
    vec2 way = b.xy - a.xy;
    float seen = length(way);
    way = seen > 1e-5 ? way / seen : vec2(1., 0.);
    vec2 side = vec2(-way.y, way.x) * position.x;
    float wide = max(mix(from.w, to.w, position.y), uPixel * .55);
    vAside = vec3(side, position.x);
    // a needle points away from its shoot, and so does the light on it
    vOut = from.w < .0014 ? normalize(b - a) : vec3(0.);
    vTint = tint;
    gl_Position = projectionMatrix * vec4(mix(a, b, position.y) + vec3(side * wide, 0.), 1.);
  }
`,Qv=`
  layout(location = 0) out vec4 o0;
  layout(location = 1) out vec4 o1;
  in vec4 vTint;
  in vec3 vAside, vOut;
  void main() {
    vec3 n = vec3(vAside.xy, sqrt(max(1. - vAside.z * vAside.z, .02))) + vOut * 1.1;
    o0 = vec4(pow(vTint.rgb, vec3(1. / 2.2)), 1.);
    o1 = vec4(normalize(n) * .5 + .5, vTint.a);
  }
`,tx=`
  in vec4 from, to; // x, y, z and half the width; x, y, z and the turn about its length
  in vec4 tint;
  out vec4 vTint;
  out vec2 vAt;
  out vec3 vN;
  void main() {
    vec3 way = normalize(to.xyz - from.xyz);
    vec3 a = normalize(cross(way, abs(way.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.)));
    vec3 b = cross(way, a);
    // a hanging leaf mostly turns its face up and outward
    vec3 side = a * cos(to.w) + b * sin(to.w) * .55;
    vec3 n = normalize(cross(side, way));
    vec3 p = mix(from.xyz, to.xyz, position.y) + side * position.x * from.w - n * position.x * position.x * from.w * .3;
    vN = mat3(modelViewMatrix) * normalize(n * sign(n.y + .001) + side * position.x * .35);
    vAt = position.xy;
    vTint = tint;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }
`,ex=`
  layout(location = 0) out vec4 o0;
  layout(location = 1) out vec4 o1;
  in vec4 vTint;
  in vec2 vAt;
  in vec3 vN;
  void main() {
    vec3 n = normalize(vN);
    if (n.z < 0.) n = -n;
    float rib = 1. - smoothstep(.02, .09, abs(vAt.x));
    float veins = .5 + .5 * sin((vAt.y - abs(vAt.x) * .55) * 44.);
    vec3 c = vTint.rgb * (.93 + .14 * veins * step(.1, abs(vAt.x)) + .35 * rib);
    o0 = vec4(pow(c, vec3(1. / 2.2)), 1.);
    o1 = vec4(n * .5 + .5, vTint.a);
  }
`,nx={points:[-1,0,1,0,-1,1,1,1],index:[0,1,2,2,1,3]},ix={points:[0,0,-.72,.16,.72,.16,-1,.38,1,.38,-.62,.66,.62,.66,0,1,0,.4],index:[0,2,8,2,4,8,4,6,8,6,7,8,7,5,8,5,3,8,3,1,8,1,0,8]};function du({points:i,index:t},{rows:e,count:n},s){const o=new vh,r=[];for(let l=0;l<i.length;l+=2)r.push(i[l],i[l+1],0);o.setAttribute("position",new Ie(new Float32Array(r),3)),o.setIndex(t);const a=new K3(e.subarray(0,n*ki),ki);["from","to","tint"].forEach((l,u)=>o.setAttribute(l,new xr(a,4,u*4))),o.instanceCount=n;const c=new Z(o,s);return c.frustumCulled=!1,c}function sx(i,t){const e=Math.round($v*t),n=new di(e*ec,e*nc,{count:2,samples:4,magFilter:dn,minFilter:Cn,generateMipmaps:!0});for(const g of n.textures)g.anisotropy=4;const s={glslVersion:"300 es",side:Ke,blending:ci},o=zi(Jv,Qv,{uPixel:{value:1/e}},s),r=zi(tx,ex,{},s),a=new mo(0,1,.5,-.5,-2,2);a.rotation.x=-Math.PI/2;const c=new mo(0,1,.25,-.25,-2,2),l=new mo(-.5,.5,.25,-.25,-2,2);l.rotation.y=Math.PI/2,i.setRenderTarget(n),i.setClearColor(0,0),i.clear();const{autoClear:u}=i;i.autoClear=!1;const h=Yv().map(({sticks:g,leaves:v,span:p},m)=>{const y=new Rr;y.add(du(nx,g,o)),v.count&&y.add(du(ix,v,r)),c.position.y=l.position.y=Rh(p.y);for(const[M,x,b]of[[a,1,1],[c,.5,.5],[l,0,.5]])M.updateMatrixWorld(),n.viewport.set(m*e,x*e,e,b*e),n.scissor.copy(n.viewport),n.scissorTest=!0,i.setRenderTarget(n),i.render(y,M);return y.traverse(M=>M.geometry?.dispose()),p});i.autoClear=u,i.setRenderTarget(null),o.dispose(),r.dispose();const[d,f]=n.textures;return{colour:d,relief:f,spans:h}}const Qc=0,ox=1,rx=1.4,ax=2,cx=1.7,ya=8,Ma=i=>{const t=Math.hypot(...i);return i.map(e=>e/t)},_a=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Yn=(i,t,e)=>i.map((n,s)=>n+t[s]*e);class ic{lists={position:[],normal:[],uv:[],aux:[],along:[],across:[]};index=[];count=0;add(t,e,n,s,o,r=[0,1,0],a=[0,1,0]){const{lists:c}=this;return c.position.push(...t),c.normal.push(...e),c.uv.push(...n),c.aux.push(s,o),c.along.push(...r),c.across.push(...a),this.count++}net(t,e,n){for(let s=0;s<e;s++)for(let o=0;o<n;o++){const r=t+s*(n+1)+o;this.index.push(r,r+n+1,r+1,r+1,r+n+1,r+n+2)}}trunk(t,e,n,s,o=7){const r=this.count;for(let a=0;a<=o;a++){const c=(a/o)**1.25,[l,u]=e(c),h=n(c);for(let d=0;d<=ya;d++){const f=d/ya*2*Math.PI,[g,v]=[Math.cos(f),Math.sin(f)];this.add([l+g*h,t*c-(a?0:.5),u+v*h],[g,.1,v],[d/ya,t*c],s(c),Qc)}}this.net(r,o,ya)}branch({at:t,heading:e,rise:n,sag:s=0,long:o,kind:r,span:a,shade:c,roll:l=0,slim:u=1,up:h=.5}){const[d,f]=[Math.cos(e),Math.sin(e)],[g,v]=[Math.cos(l),Math.sin(l)],p=o>cx?3:2,m=D=>{const z=qe(n[0],n[1],D)-s*4*D*(1-D);return[d*Math.cos(z),Math.sin(z),f*Math.cos(z)]},y=(D,z)=>{const U=m(z),O=Ma(_a(U,[0,1,0])),H=_a(O,U);return{middle:D,along:U,top:Yn(H.map(K=>K*g),O,v),side:Yn(O.map(K=>K*g),H,-v)}},M=[y(t,0)];for(let D=0;D<p;D++)M.push(y(Yn(M[D].middle,m((D+.5)/p),o/p),(D+1)/p));const x=(D,z,U,O,H,K=ox)=>{const F=Math.hypot(D[0],D[2]),[rt,Q]=F>.3?[D[0]/F,D[2]/F]:[d,f];this.add(D,Ma([rt*.85,h,Q*.85]),z,U,K,O,H)},b=D=>D.map(z=>-z);let w=this.count;const[L,E]=a.z;M.forEach(({middle:D,along:z,top:U,side:O},H)=>{for(const K of[E,0,L]){const F=Yn(Yn(D,O,K*o*u),U,-.22*Math.abs(K)*o);x(F,Kv(r,H/p,K),qe(...c,H/p),z,b(O))}}),this.net(w,p,2),w=this.count,M.forEach(({middle:D,along:z,top:U},O)=>{for(const H of a.y){const K=Yn(D,U,H*o);x(K,Zv(r,a,O/p,H),qe(...c,O/p),z,U)}}),this.net(w,p,1),w=this.count;const{middle:_,top:S,side:C}=M[p-1];for(const D of[E,L])for(const z of a.y){const U=Yn(Yn(_,C,D*o*u),S,z*o);x(U,jv(r,a,D,z),qe(...c,.6),b(C),S,rx)}this.net(w,1,1)}stub(t,e,n){const s=this.count,o=Ma(Yn(e,t,-1)),r=Ma(_a(o,[0,1,0])),a=_a(r,o);for(let l=0;l<3;l++){const u=l/3*2*Math.PI,h=Yn(r.map(d=>d*Math.cos(u)),a,Math.sin(u));this.add(Yn(t,h,n),h,[l/3,0],.5,Qc)}const c=this.add(e,o,[.5,1],.6,Qc);for(let l=0;l<3;l++)this.index.push(s+l,s+(l+1)%3,c)}done(){const t=new Me;for(const[e,n]of Object.entries(this.lists)){const s=n.length/this.count;t.setAttribute(e,new Ie(new Float32Array(n),s))}return t.setIndex(this.index),t}}const lx=()=>[0,0],hx=(i,t)=>e=>i*((1-e)**t+.45*pi(.035,0,e))+.012;function io(i,t,e){const{high:n,thick:s,base:o,count:r,pack:a,reach:c,shape:l,foot:u,tip:h,kind:d,slim:f=1,stubs:g=0,dark:v=.25,sag:p=0}=e,m=new ic,y=Fe(i);m.trunk(n*.985,lx,hx(s,.85),b=>qe(.6,v,pi(o-.04,o+.1,b)));const M=b=>s*(1-b/n);let x=y()*6;for(let b=0;b<r;b++){const w=1-(1-(b+y()*.8)/r)**a,L=n*qe(o,.975,w);x+=2.4+(y()-.5)*.8;const E=(y()-.5)*.3,_=Math.max(.5,c*l(w)*(.72+.45*y())),S=qe(.62,1,w);m.branch({at:[Math.cos(x)*M(L)*.5,L,Math.sin(x)*M(L)*.5],heading:x,rise:[u(w)+E,h(w)+E],sag:p*(1-w),long:_,kind:d,span:t[d],shade:[.3*S,S],roll:(y()-.5)*.9,slim:f*(.9+.25*y()),up:.35+.45*w})}for(let b=0;b<2;b++)m.branch({at:[0,n*.955-.25,0],heading:b*1.6,rise:[1.45,1.57],long:Math.max(.9,n*.05),kind:d,span:t[d],shade:[.8,1],slim:.62,up:.9});for(let b=0;b<g;b++){const w=n*o*(.35+.7*y()),L=y()*2*Math.PI,E=.35+.9*y(),[_,S]=[Math.cos(L),Math.sin(L)];m.stub([_*M(w)*.8,w,S*M(w)*.8],[_*E,w-.12*E,S*E],.02+.012*y())}return m.done()}function fu(i,t,{high:e,thick:n,base:s,count:o,reach:r,lean:a}){const c=new ic,l=Fe(i),u=h=>[a*h*h,.18*Math.sin(h*5)];c.trunk(e*.9,u,h=>n*((1-h)**.8*(h?1:1.35))+.012,()=>.6);for(let h=0;h<o;h++){const d=(h+l())/o,f=qe(s,.93,d),[g,v]=u(f/.9),p=h*2.4+l(),m=r*Math.sin(Math.min(1,d*1.05+.2)*2.75)**.65*(.7+.5*l());c.branch({at:[g,e*f,v],heading:p,rise:[.75+.45*d+.4*(l()-.5),-.25+.75*d],long:Math.max(.7,m),kind:3,span:t[3],shade:[.4+.25*d,.75+.25*d],roll:(l()-.5)*1.6,up:.35+.6*d})}return c.done()}function ux(i,t){const e=new ic,n=Fe(i);for(let s=0;s<16;s++){const o=s*2.4+n();e.branch({at:[(n()-.5)*.7,-.08,(n()-.5)*.7],heading:o,rise:[.7+.75*n(),.2+.5*n()],long:1.15+.6*n(),kind:3,span:t[3],shade:[.35,1],roll:(n()-.5)*1.8,slim:1.25,up:.8})}return e.done()}function dx(i){const t=new ic,e=Fe(i);for(let n=0;n<46;n++){const s=(e()-.5)*2,o=(e()-.5)*.6,r=1.2+e()*.9,a=(e()-.5)*.7,c=t.count;for(const[l,u]of[[-1,0],[1,0],[-.7,.6],[.7,.6],[0,1]]){const h=[s+a*u*u+l*.022,r*u,o];t.add(h,[.3*l,.5,.8],[0,0],.35+.65*u,ax)}for(const l of[0,1,2,2,1,3,2,3,4])t.index.push(c+l)}return t.done()}const[pu,mu,gu]=[0,1,2],vu=i=>i<.38?.7+.8*i:.16+.84*(1-((i-.38)/.62)**2)**.75,fx=i=>[io(1,i,{high:20,thick:.32,base:.12,count:88,pack:1.15,reach:3.5,shape:vu,foot:t=>-.15+.75*t,tip:t=>.35+.75*t,kind:pu,stubs:5}),io(2,i,{high:21.5,thick:.34,base:.3,count:74,pack:1.15,reach:3.2,shape:t=>vu(t)*(.86+.22*Math.sin(t*21)),foot:t=>-.1+.8*t,tip:t=>.4+.75*t,kind:pu,stubs:12}),io(3,i,{high:23,thick:.29,base:.17,count:100,pack:1.4,reach:3.1,shape:t=>.1+.9*(1-t)**.75,foot:t=>.02+.4*t,tip:t=>.3+.55*t,kind:mu,stubs:6}),io(4,i,{high:21.5,thick:.28,base:.26,count:84,pack:1.4,reach:3.4,shape:t=>(.12+.88*(1-t)**.62)*(.84+.22*Math.sin(t*17)),foot:t=>.05+.35*t,tip:t=>.35+.5*t,kind:mu,stubs:9}),io(5,i,{high:21.5,thick:.25,base:.04,count:132,pack:1.45,reach:2.9,shape:t=>(.13+.87*(1-t)**.85)*(.88+.16*Math.sin(t*31)),foot:t=>-.12+.65*t,tip:t=>.12+.6*t,sag:.42,kind:gu,slim:1.12,dark:.1,stubs:3}),io(6,i,{high:18,thick:.21,base:.05,count:116,pack:1.45,reach:2.5,shape:t=>(.14+.86*(1-t)**.75)*(.86+.18*Math.sin(t*24+1)),foot:t=>-.18+.7*t,tip:t=>.05+.65*t,sag:.36,kind:gu,slim:1.12,dark:.1,stubs:3}),fu(7,i,{high:13.5,thick:.13,base:.24,count:62,reach:2.7,lean:.5}),fu(8,i,{high:11.5,thick:.11,base:.18,count:54,reach:2.4,lean:-.7}),ux(9,i),dx(10)],Fa=[[[.115,.092,.072],[1.22,1.2,1.12]],[[.135,.092,.066],[2.75,1.22,.42]],[[.098,.086,.074],[1,1,1]],[[.5,.485,.45],[.86,.88,.86]],[[.1,.07,.05],[2.3,.52,.75]]],xu=i=>{i.forEach((t,e)=>{Fa[e][1]=t})},Gd=i=>Math.min(4,i>>1),Hd=i=>({uBark:{value:new R(...Fa[i][0])},uTone:{value:new R(...Fa[i][1])}}),Vd=`
  uniform sampler2D uTwigs, uRelief, uBarkPhoto, uNoise;
  uniform vec3 uBark, uTone;
  in vec2 vT, vAux;
  in vec3 vN, vAlong, vAcross;
  struct Surface {
    vec3 colour, normal;
    float cover, shade;
  };
  float plates(vec2 q) {
    return dot(texture(uBarkPhoto, q).rgb, vec3(.6));
  }
  // the bark of a trunk; n: which way the trunk faces here
  vec3 bark(inout vec3 n) {
    if (uBark.x > .3) {
      // birch: dark patches, short dashes across the trunk, a rough black foot
      float grain = texture(uNoise, vT * vec2(1., .16) + .1).g;
      float patches = texture(uNoise, vT * vec2(.5, .9)).r;
      float dash = ramp(.60, .72, texture(uNoise, vT * vec2(.42, 2.3)).g);
      return uBark * (.55 + .9 * grain)
        * mix(1., .18, min(ramp(.60, .66, patches) + dash * .75 + ramp(.8, 0., vT.y) * .6, 1.));
    }
    vec2 q = vT * vec2(2., 1.05);
    vec3 photo = texture(uBarkPhoto, q).rgb;
    float high = dot(photo, vec3(.6));
    vec3 around = vec3(-n.z, 0., n.x);
    n = normalize(n + (around * (high - plates(q + vec2(.007, 0.))) + vec3(0., high - plates(q + vec2(0., .007)), 0.))
      * 1.6);
    return uBark * pow(photo, vec3(2.2)) * vec3(3.2, 3.75, 4.25);
  }
  // a tree model, seen in the direction v; what is covered less than cut is left out
  Surface surface(vec3 v, float cut) {
    Surface s = Surface(vec3(0.), normalize(vN), 1., vAux.x);
    if (vAux.y < .5) {
      s.colour = bark(s.normal) * mix(.3, 1., ramp(.1, .55, vAux.x)); // the crown keeps the sun off the trunk
      return s;
    }
    if (vAux.y > 1.5) {
      s.colour = mix(vec3(.050, .078, .022), vec3(.135, .150, .050), vAux.x);
      return s;
    }
    vec4 c = texture(uTwigs, vT, -.6);
    if (c.a < cut) discard;
    float part = max(c.a, .01);
    vec4 relief = texture(uRelief, vT, -.6) / part;
    vec3 n = relief.xyz * 2. - 1.;
    vec3 facing = cross(vAlong, vAcross);
    s.colour = pow(c.rgb / part, vec3(2.2)) * uTone;
    // no thin blades where a picture is seen from its edge; the one across a branch shows only from its tip
    float edge = vAux.y > 1.2 ? .4 : .03;
    s.cover = c.a * ramp(edge, edge + .2, abs(dot(facing, v)));
    s.normal = normalize(s.normal + (vAlong * n.x + vAcross * n.y - facing * n.z * sign(dot(facing, v))) * .8);
    s.shade *= min(relief.w, 1.);
    return s;
  }
`,Wd=`
  // snow lies on what faces up
  vec3 snowed(vec3 c, vec3 n, float shade) {
    float lies = uSnow * ramp(.30, .75, n.y + (shade - .6) * .5);
    return mix(c, vec3(.74, .78, .84), lies * .88);
  }
  vec3 lit(vec3 c, vec3 n, vec3 v, float shade, float sun) {
    float green = max(ramp(.0, .10, (c.g - c.r) / (c.g + .001)), ramp(.62, .85, (c.r - c.b) / (c.r + .001)));
    return leaf(c, n, v * green, shade, sun);
  }
`,px=On+`
    in vec2 aux;
    in vec3 along, across;
    out vec2 vT, vAux;
    out vec3 vN, vAlong, vAcross;
    void main() {
      vT = uv;
      vAux = aux;
      mat3 turn = mat3(modelMatrix) / length(modelMatrix[1].xyz);
      vN = turn * normal;
      vAlong = turn * along;
      vAcross = turn * across;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,mx=On+Vd+`
    layout(location = 0) out vec4 o0;
    layout(location = 1) out vec4 o1;
    void main() {
      Surface s = surface(vec3(0., 0., -1.), .35);
      o0 = vec4(pow(s.colour, vec3(1. / 2.2)), 1.);
      o1 = vec4(s.normal * .5 + .5, s.shade);
    }
  `,Xd=On+`
    in vec2 aux;
    in vec3 along, across;
    in vec4 iA, iB;
    uniform float uNear;
    out vec2 vT, vAux;
    out vec3 vN, vAlong, vAcross, vP;
    out vec4 vI;
    out float vH;
    void main() {
      float d = distance(iA.xz, uFocus);
      float a = iB.y * 6.2832 * 7.;
      float c = cos(a);
      float s = sin(a);
      vT = uv;
      vAux = aux;
      vH = position.y / 21.;
      vec3 q = position * iA.w;
      q.xz *= mix(.88, 1.14, fract(iB.y * 37.));
      q.x += (sin(uTime * .9 + iA.x) + sin(uTime * 1.7 + iA.z)) * .0018 * uWind * q.y * q.y * .25
        + sin(uTime * 2.3 + position.x * 3. + position.y) * .02 * uWind * step(.5, aux.y);
      mat2 r = mat2(c, s, -s, c);
      q.xz = r * q.xz;
      vN = vec3(r * normal.xz, normal.y).xzy;
      vAlong = vec3(r * along.xz, along.y).xzy;
      vAcross = vec3(r * across.xz, across.y).xzy;
      vP = iA.xyz + q;
      vI = vec4(mix(.80, 1.2, iB.y), iB.zw,
        clamp((uNear * mix(.86, 1., iB.y) - d) / (uNear * .05) + 1., 0., 1.));
      gl_Position = vI.w > 0. ? projectionMatrix * viewMatrix * vec4(vP, 1.) : vec4(0., 0., 2., 1.);
    }
  `,gx=On+Q3+Vd+Wd+`
    in vec3 vP;
    in vec4 vI;
    in float vH;
    void main() {
      vec3 ray = vP - cameraPosition;
      float dist = length(ray);
      vec3 v = ray / dist;
      Surface s = surface(v, .08);
      float a = vAux.y > .5 && vAux.y < 1.5 ? clamp((s.cover - .42) / max(fwidth(s.cover), .02) + .5, 0., 1.) : 1.;
      a *= vI.w;
      if (a < (uMirror > .5 ? .5 : .1)) discard;
      vec3 col = lit(snowed(s.colour * vI.x, s.normal, s.shade), s.normal, v, s.shade, vI.z * mix(ramp(.35, .95, vH), 1., vI.y));
      gl_FragColor = vec4(tone(hazed(col, v, dist)), a);
    }
  `,vx=On+`
    in vec4 iA, iB;
    uniform vec4 uCell[15];
    uniform vec2 uSpan[15], uRange;
    out vec2 vT;
    flat out vec3 vR, vU, vF;
    out vec3 vV, vClear, vGlow;
    out vec4 vI;
    out float vH;
    void main() {
      int k = int(iB.x * 255. + .5);
      float d = distance(iA.xz, uFocus);
      float s = mix(.86, 1., iB.y);
      float flip = fract(iB.y * 91.) > .5 ? 1. : -1.;
      float from = uRange.x;
      float fade = min(clamp((d - from * s) / (from * .05 + .01), 0., 1.),
        clamp((uRange.y * s - d) / (uRange.y * .04), 0., 1.));
      vec2 z = uSpan[k] * iA.w;
      vec2 t = uEye.xz - iA.xz;
      float far = max(length(t), .01);
      vF = vec3(t.x / far, 0., t.y / far);
      vR = vec3(vF.z, 0., -vF.x);
      vU = normalize(vec3(0., 1., 0.) - vF * sin(atan((uEye.y - iA.y) / far) * .6));
      vec3 P = iA.xyz + vR * position.x * z.x * mix(.9, 1.12, fract(iB.y * 37.)) + vU * position.y * z.y;
      vR *= flip;
      vH = position.y * 1.18;
      vT = uCell[k].xy + uCell[k].zw * vec2(position.x * flip + .5, position.y);
      vec3 ray = P - cameraPosition;
      float l = length(ray);
      vV = ray / l;
      airTo(vV, l, vClear, vGlow);
      vI = vec4(mix(.80, 1.2, iB.y), iB.zw, fade);
      gl_Position = fade > 0. ? projectionMatrix * viewMatrix * vec4(P, 1.) : vec4(0., 0., 2., 1.);
    }
  `,xx=On+Wd+`
    uniform sampler2D uAtlas, uAtlasN;
    uniform float uAtlasW;
    in vec2 vT;
    flat in vec3 vR, vU, vF;
    in vec3 vV, vClear, vGlow;
    in vec4 vI;
    in float vH;
    void main() {
      vec4 c = texture(uAtlas, vT, -.5);
      float lod = ramp(-.2, 1.6, log2(max(length(dFdx(vT)), length(dFdy(vT))) * uAtlasW));
      float a = mix(clamp((c.a - .45) / max(fwidth(c.a), .02) + .5, 0., 1.), ramp(.10, .62, c.a), lod) * vI.w;
      if (a < (uMirror > .5 ? .5 : .1)) discard;
      vec4 m = texture(uAtlasN, vT, -.5) / c.a;
      vec3 n = m.xyz * 2. - 1.;
      n = normalize(vR * n.x + vU * n.y + vF * n.z);
      vec3 col = lit(snowed(pow(c.rgb / c.a, vec3(2.2)) * vI.x, n, min(m.w, 1.)), n, normalize(vV), min(m.w, 1.), vI.z * mix(ramp(.35, .95, vH), 1., vI.y));
      gl_FragColor = vec4(tone(col * vClear + vGlow), a);
    }
  `,yx=Xd.replace("out vec4 vI;",`out vec4 vI;
    out vec2 vDepth;`).replace(/\}\s*$/,`  vDepth = gl_Position.zw;
    }
`),Mx=On+`
    #include <packing>
    uniform sampler2D uTwigs;
    in vec2 vT, vAux, vDepth;
    in vec4 vI;
    void main() {
      if (vI.w < .5 || (vAux.y > .5 && vAux.y < 1.5 && texture(uTwigs, vT, .5).a < .35)) discard;
      gl_FragColor = packDepthToRGBA(.5 * vDepth.x / vDepth.y + .5);
    }
  `,nh=[...Array.from({length:8},(i,t)=>[t*256,256,256,768,8.5,25.5]),[0,0,128,96,3.2,2.4],[0,128,128,96,3.2,2.4],...[0,1,2].map(i=>[128+i*256,0,256,208,30.5,24.8]),...[0,1].map(i=>[896+i*512,0,512,208,61,24.8])];function _x(i,t,e,n){const s=new di(2048*n,1024*n,{count:2,samples:4,magFilter:dn,minFilter:Cn,generateMipmaps:!0}),o=new Rr,r=new mo(0,2048,1024,0,-2e3,2e3),a=Fe(31);for(const h of s.textures)h.anisotropy=4;const c=Fa.map((h,d)=>zi(px,mx,{...e,...Hd(d)},{glslVersion:"300 es",side:Ke,blending:ci})),l=(h,d,f,g,v)=>{const p=new Z(t[h],c[Gd(h)]),[m,y,M,,x]=nh[d],b=M/x;p.position.set(m+M/2+f*b,y+.02*M,g*b),p.scale.set(b*v,b*v,b*v),p.rotation.y=h===9?0:a()*6,p.frustumCulled=!1,o.add(p)};for(let h=0;h<10;h++)l(h,h,0,0,1);[[0,1,4,5,0,4,2],[2,3,6,2,7,0,3],[0,2,4,6,1,3,5]].forEach((h,d)=>h.forEach((f,g)=>l(f,10+d,-10+g*3.2+a(),(a()-.5)*14,.7+.36*a())));for(let h=0;h<2;h++)for(let d=0;d<19;d++)l(h?[2,3,0,6,2,1,4][d%7]:[0,4,1,0,5,2,0][d%7],13+h,-24+d*2.6+a(),(a()-.5)*22,.66+.4*a());return i.setRenderTarget(s),i.setClearColor(0,0),i.clear(),i.render(o,r),i.setRenderTarget(null),s}const tl=160,yu=5,wx=5200;class bx{branches;models;pictures;tones;constructor(t,e){xu(this.tones=e),this.pictures=this.draw(t,()=>{this.branches=sx(t,Rn.twigs),this.models=fx(this.branches.spans)})}dye(t,e){e!==this.tones&&(xu(this.tones=e),this.pictures.dispose(),this.pictures=this.draw(t,()=>{}))}draw(t,e){const{toneMapping:n,autoClear:s}=t,o=t.getClearColor(new yt),r=t.getClearAlpha(),a=t.shadowMap.enabled;t.shadowMap.enabled=!1,t.toneMapping=Ii,e();const c=_x(t,this.models,this.skin,Rn.atlas);return t.setClearColor(o,r),t.shadowMap.enabled=a,Object.assign(t,{toneMapping:n,autoClear:s}),c}get skin(){return{uTwigs:{value:this.branches.colour},uRelief:{value:this.branches.relief}}}}class Sx{constructor(t,e){this.trees=e;const n=e.length;this.a=new Float32Array(n*4),this.b=new Uint8Array(n*4),e.forEach(({x:a,y:c,z:l,size:u,kind:h,tone:d},f)=>{this.a.set([a,c,l,u],f*4),this.b.set([h,d*255,255,255],f*4)});const s=new Me,o=new Float32Array([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0]);s.setAttribute("position",new Ie(o,3)),s.setIndex([0,1,2,2,1,3]),this.cards=lu(s,{a:this.a,b:this.b,count:n});const r=new Z(this.cards,zi(vx,xx,{uAtlas:{value:t.pictures.textures[0]},uAtlasN:{value:t.pictures.textures[1]},uAtlasW:{value:2048*Rn.atlas},uCell:{value:nh.map(([a,c,l,u])=>new ye(a/2048,c/1024,l/2048,u/1024))},uSpan:{value:nh.map(a=>new gt(a[4],a[5]))},uRange:{value:this.range}},{side:Ke,alphaToCoverage:!0}));r.frustumCulled=!1,r.renderOrder=1,this.group.add(r),this.models=[...new Set(e.map(({kind:a})=>a))].map(a=>{const c={a:new Float32Array(tl*4),b:new Uint8Array(tl*4),count:0},l=lu(t.models[a],c),u={...t.skin,uNear:this.near,...Hd(Gd(a))},h=new Z(l,zi(Xd,gx,u,{side:Ke,alphaToCoverage:!0}));return h.customDepthMaterial=zi(yx,Mx,u,{side:Ke}),h.castShadow=!0,h.frustumCulled=!1,h.renderOrder=.5,this.group.add(h),{kind:a,mesh:h,geometry:l}})}group=new Ht;near={value:Rn.near};range=new gt(Rn.near,wx);models;a;b;cards;gathered={x:1/0,z:1/0};light(t){this.trees.forEach(({x:e,y:n,z:s,size:o},r)=>{this.b[r*4+3]=255*t(e,n+o*12,s)}),this.cards.attributes.iB.needsUpdate=!0,this.gathered.x=1/0}update(t){if(Math.hypot(t.x-this.gathered.x,t.z-this.gathered.z)<yu)return;this.gathered={x:t.x,z:t.z};const e=Rn.near+yu;for(const{kind:n,mesh:s,geometry:o}of this.models){const{iA:r,iB:a}=o.attributes;let c=0;for(let l=0;l<this.a.length&&c<tl;l+=4){const u=this.a[l]-t.x,h=this.a[l+2]-t.z;this.b[l]!==n||u*u+h*h>e*e||(r.array.set(this.a.subarray(l,l+4),c*4),a.array.set(this.b.subarray(l,l+4),c*4),c++)}r.needsUpdate=a.needsUpdate=!0,o.instanceCount=c,s.visible=c>0}}mirror(t){this.near.value=this.range.x=t?0:Rn.near;for(const{mesh:e,geometry:n}of this.models)e.visible=!t&&n.instanceCount>0}}const Lx=.5,Tx=1.7,Ex=`
  attribute vec2 cell;
  uniform vec2 uMiddle;
  uniform float uCell, uSide, uSnow, uWind;
  uniform sampler2D uHeights, uNoise, uShade, uWorn;
  uniform vec4 uBox;
  varying vec3 vTint;
  float airRamp(float a, float b, float x) {
    float t = clamp((x - a) / (b - a), 0., 1.);
    return t * t * (3. - 2. * t);
  }
  ${Fd}
  ${Bd}
  vec4 chance(vec2 c) {
    uvec2 u = uvec2(ivec2(c)) * uvec2(1597334677u, 3812015801u);
    uint n = (u.x ^ u.y) * 1597334677u;
    return vec4(uvec4(n, n * 16807u, n * 48271u, n * 69621u) >> 8u) / 16777216.;
  }
  float heightOf(ivec2 c) {
    return texelFetch(uHeights, clamp(c, ivec2(0), textureSize(uHeights, 0) - 1), 0).r;
  }
  // height and slope of the ground, on the same triangles
  vec3 groundAt(vec2 p) {
    vec2 q = (p - uBox.xy) / uBox.w;
    ivec2 c = ivec2(floor(q));
    vec2 f = q - floor(q);
    float a = heightOf(c + ivec2(1, 0));
    float b = heightOf(c + ivec2(0, 1));
    if (f.x + f.y < 1.) {
      float o = heightOf(c);
      return vec3(o + (a - o) * f.x + (b - o) * f.y, (a - o) / uBox.w, (b - o) / uBox.w);
    }
    float o = heightOf(c + ivec2(1));
    return vec3(o + (b - o) * (1. - f.x) + (a - o) * (1. - f.y), (o - b) / uBox.w, (o - a) / uBox.w);
  }
`;class Ax{group=new Ht;middles=[];constructor(){const t=new St({side:Ke,roughness:.9});this.group.add(this.scatter({name:"grass",shape:Rx(),side:Rn.grass,cell:Lx,material:t,put:`
          float patches = texture(uNoise, p.yx / 41.).g;
          float bare = airRamp(.46, .62, texture(uNoise, p.xy / 41.).b * .10 + texture(uNoise, p.yx / 6.3).r * .35
            + texture(uNoise, p.xy / 41.).a * .55 + airRamp(.05, .22, 1. - up.y) * .30 + airRamp(0., 150., g.x) * uBare.y + uBare.x);
          bare = max(bare, uSand.w > 0. ? airRamp(.35, .75, max(sandAt(p), uSand.w * airRamp(.02, .07, 1. - up.y))) : 0.);
          float size = fade * (1. - airRamp(.35, .8, snow) * .8) * (1. - bare * .92) * airRamp(.2, 1.8, edge)
            * airRamp(.42, .15, 1. - up.y) * (.55 + .9 * own.z) * step(1. - .96 * uTuft.y, own.w) * uTuft.x
            * (1. - .95 * airRamp(.1, .45, worn + (own.x - .5) * .15));
          float turn = own.x * 6.2832;
          mat2 r = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
          vec3 q = position * vec3(1., .75 + .5 * patches, 1.) * size;
          q.xz = r * q.xz;
          float bend = position.y * position.y * 3.2;
          q.xz += (vec2(.55, -.2) + .45 * vec2(sin(uTime * 2.1 + p.x * .7 + p.y * .3), cos(uTime * 1.7 + p.y * .6)))
            * bend * size * .28 * uWind;
          transformed = size < .06 ? vec3(0., -1e4, 0.) : vec3(p.x, g.x - .02, p.y) + q;
          objectNormal = normalize(up + vec3(r * normal.xz, 0.).xzy * .35);
          vec3 dry = mix(uTuftA, uTuftB, own.y);
          dry = mix(dry, uTuftC, airRamp(.60, .72, patches * .5 + .5 * texture(uNoise, p.yx / 390.).g) * .7);
          vTint = dry * mix(.30, 1.15, uv.y);`}),this.scatter({name:"stones",shape:Cx(),side:Rn.stones,cell:Tx,material:new St({roughness:.88}),put:`
          float much = texture(uNoise, p / 53.).b * .15 + texture(uNoise, p.yx / 29.).a * .85;
          float here = step(own.w, .14 + .95 * airRamp(.42, .64, much) + .35 * airRamp(2.2, .4, edge));
          float size = here * (1. - .85 * uSand.w) * fade * (1. - .75 * airRamp(.1, .5, worn)) * mix(.07, .34, own.z * own.z * own.z) * airRamp(.0, .35, edge);
          float turn = own.x * 6.2832;
          mat2 r = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
          vec3 q = position * vec3(1. + own.y * .7, .62 + .35 * own.x, 1.);
          q.xz = r * q.xz;
          transformed = size < .02 ? vec3(0., -1e4, 0.) : vec3(p.x, g.x + size * .16, p.y) + q * size;
          objectNormal = normalize(vec3(r * normal.xz, normal.y).xzy);
          float lies = airRamp(.45, .8, objectNormal.y) * airRamp(.35, .75, snow);
          vTint = mix(mix(uStoneDark * .85, uStoneLight * .92, own.y), vec3(.76, .80, .86), lies);`}))}scatter({shape:t,side:e,cell:n,material:s,put:o,name:r}){const a=new vh;a.index=t.index;for(const h in t.attributes)a.setAttribute(h,t.attributes[h]);const c=new Float32Array(e*e*2);for(let h=0;h<e*e;h++)c[h*2]=h%e-e/2,c[h*2+1]=Math.floor(h/e)-e/2;a.setAttribute("cell",new yr(c,2)),a.instanceCount=e*e;const l=new gt;this.middles.push({at:l,ahead:e*n*.36,cell:n}),s.onBeforeCompile=h=>{Ir(h),Object.assign(h.uniforms,{uMiddle:{value:l},uCell:{value:n},uSide:{value:e},uSnow:Jt.uSnow,uWind:Jt.uWind,uTime:Jt.uTime,...He,uHeights:Jt.uHeights,uNoise:Jt.uNoise,uWorn:Jt.uWorn}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
${Ex}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          vec3 transformed;
          {
            vec2 own2 = uMiddle + cell;
            vec4 own = chance(own2);
            vec2 p = (own2 + .1 + .8 * own.xy) * uCell;
            vec3 g = groundAt(p);
            vec3 up = normalize(vec3(-g.y, 1., -g.z));
            float edge = textureLod(uShade, (p - uBox.xy) / uBox.z, 0.).a * 40.;
            float snow = snowAt(p, g.x, up, 0.);
            float worn = textureLod(uWorn, (p - uBox.xy) / uBox.z, 0.).r;
            vec2 off = abs(cell) / uSide * 2.;
            float fade = airRamp(1., .72, max(off.x, off.y));
            ${o}
          }`).replace("#include <begin_vertex>",""),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTint;`).replace("#include <color_fragment>","diffuseColor.rgb = vTint;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular *= .22;`).replace("normal *= faceDirection;","").replace("#include <normal_fragment_begin>",he.normal_fragment_begin.replace("normal *= faceDirection;",""))},s.customProgramCacheKey=()=>`tuva_${r}`;const u=new Z(a,s);return u.frustumCulled=!1,u.receiveShadow=!0,u}update(t,e){const n=Math.hypot(e.x,e.z)||1;for(const{at:s,ahead:o,cell:r}of this.middles)s.set(Math.floor((t.x+e.x/n*o)/r),Math.floor((t.z+e.z/n*o)/r))}}function Rx(){const i=Fe(5),t=[],e=[],n=[],s=[];for(let r=0;r<8;r++){const a=i()*6.28,[c,l]=[Math.cos(a),Math.sin(a)],u=i()*.17,h=.2+.24*i(),d=.05+.2*i(),f=.011+.006*i(),g=t.length/3;for(const[v,p]of[[-1,0],[1,0],[-.7,.55],[.7,.55],[0,1]]){const m=u+d*p*p;t.push(c*m-l*f*v,h*p,l*m+c*f*v),e.push(c,0,l),n.push(0,p)}s.push(...[0,1,2,2,1,3,2,3,4].map(v=>g+v))}const o=new Me;return o.setAttribute("position",new te(t,3)),o.setAttribute("normal",new te(e,3)),o.setAttribute("uv",new te(n,2)),o.setIndex(s),o}function Cx(){const i=new Ts(1,1),t=i.attributes.position;for(let e=0;e<t.count;e++){const[n,s,o]=[t.getX(e),t.getY(e),t.getZ(e)],r=.86+.16*Math.sin(n*5.1+s*3.3)+.12*Math.cos(o*4.7-s*2.1);t.setXYZ(e,n*r,s*r,o*r)}return i.computeVertexNormals(),i}const Px=75,qd=i=>i in Ja;class Zn{static kit=null;static sites=new Map;nature;faraway=new Ht;group=new Ht;obstacles=[];tarn;land;sky=Ev();shade;relief;heights;worn;road;trees;planted=[];undergrowth=new Ax;water;static async load(t,e,n){const s=Ja[e],o=async()=>{if(this.sites.has(e))return;const[c,l]=await Promise.all([yo.load(`relief-${e}-near.bin`,513,30,s.lowest),yo.load(`relief-${e}-far.bin`,385,150,s.lowest)]);this.sites.set(e,{near:c,far:l,nature:s})},[r]=await Promise.all([this.kit?null:Id("bark.jpg",!0),o(),su(n.id)]);if(this.kit||!r)return;const a=Nv();Jt.uBarkPhoto.value=r,Jt.uNoise.value=a.noise,Jt.uSlopes.value=a.slopes,Jt.uStones.value=a.stones,this.kit={tiles:a,trees:new bx(t,s.forest.tones),light:new Av(t)}}static isLoaded(t){return!!this.kit&&this.sites.has(t)}static seaLevel(t,e){const n=this.sites.get(t);return n?.nature.isRoadNatural?n.near.soft(e.x,e.z)-e.y:null}static follow(t,e){const{near:n,nature:s}=this.sites.get(t);if(!s.isRoadNatural)return e;let o=e.map(r=>n.soft(r.x,r.z));for(let r=0;r<3;r++)o=o.map((a,c)=>(o[Math.max(0,c-1)]+2*a+o[Math.min(o.length-1,c+1)])/4);for(let r=1;r<e.length;r++){const a=Math.hypot(e[r].x-e[r-1].x,e[r].z-e[r-1].z)*.13;o[r]=Math.min(o[r-1]+a,Math.max(o[r-1]-a,o[r]))}return e.map((r,a)=>new R(r.x,o[a]-o[0],r.z))}constructor(t,e,n,s,o){const{tiles:r,trees:a}=Zn.kit,{near:c,far:l,nature:u}=Zn.sites.get(e);this.nature=u,uv(u),a.dye(t,u.forest.tones),this.road={points:n,half:s};const h=n.reduce((v,p)=>v+c.soft(p.x,p.z)-p.y,0)/n.length,[d,f]=[c,l].map(v=>new yo(v.size,v.cell,v.heights.map(p=>p-h),v.water));this.tarn=this.findTarn(c),this.land=new mv(this.road,d,this.tarn,r.bumpAt,u.dunes);const g=o(this.land,this.tarn);for(const v of g.pads)this.land.level(v,s);this.worn=Tv(this.land.edge,g),this.shade=new Lv(this.land,d),this.relief=d,this.water=new zv(this.tarn,u.tarn),this.heights=this.land.heightTexture(),Jt.uHeights.value=this.heights,this.group.add(this.land.mesh(Rn.isThin?d.thinned():d,f),vv(this.road),this.water.mesh,this.sky),this.group.add(this.undergrowth.group)}heightAt(t,e){return this.land.heightAt(t,e)}onMap(t,e,n=!0){const{place:s,forward:o}=this.nature,r=(t-s[0])*111320,a=(e-s[1])*111320*Math.cos(s[0]*Math.PI/180),c=o*Math.PI/180,l=pe.x+a*Math.cos(c)-r*Math.sin(c),u=pe.z-r*Math.cos(c)-a*Math.sin(c);return Math.max(Math.abs(l-pe.x),Math.abs(u-pe.z))>this.relief.edge||n&&this.relief.isWet(l,u)?null:new R(l,this.relief.at(l,u),u)}findTarn(t){const e=this.nature.tarn,{points:n,half:s}=this.road;let o={room:-1/0,x:0,z:0,level:0};for(let r=Math.round(n.length*.3);r<n.length*.8;r+=5){const[a,c]=[n[r],n[r+1]],l=Math.hypot(c.x-a.x,c.z-a.z);for(const u of[-1,1]){const h=s+11+e*1.12,d=a.x-(c.z-a.z)/l*h*u,f=a.z+(c.x-a.x)/l*h*u;let g=1/0,v=1/0;for(const y of n){const M=Math.hypot(y.x-d,y.z-f);g=Math.min(g,M),M<h+22&&(v=Math.min(v,y.y))}const p=Math.abs(t.soft(d,f)-t.soft(a.x,a.z)),m=Math.min(g-h,0)*3-p*.6-(a.y-v)*1.5;m>o.room&&(o={room:m,x:d,z:f,level:v-1.9})}}return Cv(o.x,o.z,o.level,e)}dress(t,e){const n=(r,a,c)=>this.tarn.toShore(r,a)>c+1&&t.every(l=>Math.hypot(l.x-r,l.z-a)>l.radius+c);this.planted=this.plant(n,e);const s=this.lay(n,e);this.trees=new Sx(Zn.kit.trees,this.planted),this.group.add(this.trees.group,wv(s));const{faraway:o}=this.nature;o&&this.faraway.add(Bv[o]((...r)=>this.onMap(...r)))}plant(t,e){const{land:n,relief:s}=this,{bumpAt:o}=Zn.kit.tiles,{much:r,thick:a,ends:c,kinds:l,shrubs:u,size:h}=this.nature.forest,d=[],f=m=>{let y=m;for(const[M,x]of l)if((y-=x)<0)return M;return l[0][0]},g=(m,y,M)=>{const x=o(m+700,y,420)*.5+o(y,m,110)*.5,b=Math.min(1,Math.max(0,(c[1]-M)/(c[1]-c[0])));return Math.min(1,Math.max(0,x*1.5+r))*b},v=(m,y,M,x)=>{const b=O=>Ji(m,y,O+e),w=pe.x+(m+.1+.8*b(1))*M,L=pe.z+(y+.1+.8*b(2))*M;if(n.isInside(w,L,12)!==x||!x&&s.isWet(w,L))return;const E=x?n.heightAt(w,L):s.at(w,L),_=x?n.roadAt(w,L):999,S=x&&b(3)<u,C=g(w,L,S?E-25:E)+(_<45&&_>5?.09:0)*(S||r>0?1:.25);if(b(4)>C*(x?a:.6)||x&&(_<(S?2.6:5.5)||n.steepAt(w,L)>.75||!t(w,L,S?.8:2.2)))return;const D=S?$c:f(b(5)),z=1-.45*Math.min(1,Math.max(0,E/c[1])),U=S?.45+.5*b(7):(h[0]+(h[1]-h[0])*b(7))*z;d.push({x:w,y:E-.12,z:L,size:U,kind:D,tone:b(8)}),x&&!S&&_<Px&&this.obstacles.push({x:w,z:L,radius:.35+U*.5,kind:"tree"})},p=Math.ceil(n.edge/6.5);for(let m=-p;m<p;m++)for(let y=-p;y<p;y++)v(y,m,6.5,!0);for(let m=-120;m<120;m++)for(let y=-120;y<120;y++)v(y,m,24,!1);return d}lay(t,e){const{points:n,half:s}=this.road,o=[],r=(c,l,u,h,d=0)=>o.push({x:c,y:this.heightAt(c,l)-u*d,z:l,size:u,seed:h});for(let c=12;c<n.length-10;c+=5){const l=M=>Ji(c,M,e);if(l(5)>this.nature.rocks)continue;const[u,h]=[n[c],n[c+1]],d=Math.hypot(h.x-u.x,h.z-u.z),f=l(1)<.5?-1:1,g=s+4.5+26*l(2)**1.7,v=u.x-(h.z-u.z)/d*g*f,p=u.z+(h.x-u.x)/d*g*f,m=.7+1.9*l(3)**2.2;if(this.land.roadAt(v,p)<2.2+m||!t(v,p,m+.6))continue;r(v,p,m,c,.12),this.obstacles.push({x:v,z:p,radius:m*.92,kind:"rock"});const y=Math.floor(5*l(4));for(let M=0;M<y;M++){const x=6.283*l(10+M),b=m*(.95+.9*l(20+M));r(v+Math.cos(x)*b,p+Math.sin(x)*b,m*(.14+.24*l(30+M)),c*9+M,.1)}}const a=this.nature.tarn;for(let c=0;c<90;c++){const l=c/90*6.283,u=a*1.6*Ji(c,1,e),[h,d]=[this.tarn.x+Math.cos(l)*(12+u),this.tarn.z+Math.sin(l)*(12+u)],f=this.tarn.toShore(h,d);f<-3||f>5||r(h,d,.25+.9*Ji(c,2,e)**2,c*7,.2)}return o}async turnTo(t,e,n,s){const o=await su(t.id);if(!s())return;const r=Dd[t.id];av(r,o,this.nature),e.environment=Zn.kit.light.render(kd(r,this.nature),r.lamp),e.environmentIntensity=Eh;const a=Math.max(...r.sunlight);n.color.setRGB(r.sunlight[0]/a,r.sunlight[1]/a,r.sunlight[2]/a),n.intensity=a;const c=Jt.uSun.value,l=this.planted.filter(({x:u,z:h})=>this.land.isInside(u,h)).map(({x:u,z:h,size:d,kind:f})=>({x:u,z:h,high:f===$c?1.2:d*21,wide:f===$c?.9:d*3.1}));this.shade.turn(l),this.trees.light((u,h,d)=>this.shade.sunAt(u,h,d,c,9,1.3))}update(t,e){Jt.uTime.value=t,Jt.uEye.value.copy(e.position),Jt.uFocus.value.set(e.position.x,e.position.z),this.trees.update(e.position),this.undergrowth.update(e.position,e.getWorldDirection(new R))}dispose(){this.group.traverse(t=>{t instanceof Z&&(t.geometry.dispose(),t.material.dispose(),t.customDepthMaterial?.dispose())}),this.water.dispose(),this.shade.dispose(),this.heights.dispose(),this.worn.dispose()}reflect(t,e,n){this.water.reflect(t,e,n,s=>{this.undergrowth.group.visible=!s,this.trees.mirror(s)})}}const Ix={clear:{id:"clear",icon:"☀️",label:"Ясно",fogMultiplier:.78,sunColor:16774105,sunIntensity:2.05,sunElevation:1,hemiSky:14412542,hemiGround:4674921,hemiIntensity:.76,particleKind:"none",windX:-.6,gripFactor:1},blizzard:{id:"blizzard",icon:"🌨️",label:"Буран",fogMultiplier:1.48,fogTintHex:14083829,fogTintWeight:.45,skyTopOverride:"#5a7896",skyBottomOverride:"#dce8f4",sunColor:15134975,sunIntensity:1.35,sunElevation:.85,hemiSky:14870768,hemiGround:6583435,hemiIntensity:.85,particleKind:"snow",windX:-4.2,gripFactor:.9},fog:{id:"fog",icon:"🌫️",label:"Горный туман",fogMultiplier:2.35,fogTintHex:13622246,fogTintWeight:.55,skyTopOverride:"#6b7e91",skyBottomOverride:"#d4dee8",sunColor:15857145,sunIntensity:1.15,sunElevation:.75,hemiSky:14412542,hemiGround:5398641,hemiIntensity:.9,particleKind:"none",windX:-1,gripFactor:.96},rain:{id:"rain",icon:"🌧️",label:"Таёжный дождь",fogMultiplier:1.55,fogTintHex:9413552,fogTintWeight:.48,skyTopOverride:"#334a5e",skyBottomOverride:"#9fb3c2",sunColor:13361397,sunIntensity:1.1,sunElevation:.85,hemiSky:11584726,hemiGround:3622718,hemiIntensity:.82,particleKind:"rain",windX:-2.2,gripFactor:.88},sandstorm:{id:"sandstorm",icon:"🌬️",label:"Песчаный суховей",fogMultiplier:1.95,fogTintHex:15255438,fogTintWeight:.62,skyTopOverride:"#7c6244",skyBottomOverride:"#e8cb92",sunColor:16766336,sunIntensity:1.65,sunElevation:.72,hemiSky:16639626,hemiGround:7886130,hemiIntensity:.8,particleKind:"sand",windX:-6.8,gripFactor:.92},golden:{id:"golden",icon:"🌅",label:"Закат над Саянами",fogMultiplier:1.05,fogTintHex:15906174,fogTintWeight:.35,skyTopOverride:"#313b6e",skyBottomOverride:"#f5a962",sunColor:16752196,sunIntensity:2.2,sunElevation:.42,hemiSky:16698835,hemiGround:4930382,hemiIntensity:.68,particleKind:"none",windX:-.9,gripFactor:1}};function Dx(i){switch(i.biome){case"glacier":return["blizzard","clear","fog","golden"];case"canyon":return i.hasSnow?["clear","fog","blizzard","golden"]:["clear","fog","rain","golden"];case"taiga":return i.hasSnow?["fog","rain","blizzard","clear","golden"]:["rain","fog","clear","golden"];case"steppe":return["clear","golden","sandstorm","rain","fog"];case"desert":return["clear","sandstorm","golden"]}}function el(i,t){const e=Dx(i),n=t&&e.length>1?e.filter(o=>o!==t):e,s=n[Math.floor(Math.random()*n.length)]||"clear";return Ix[s]}const zx={"mongun-taiga":{species:["yak","argali","wolf"],faunaLabel:"🐃 Сарлыки, аргали и волки",waterKind:"alpine_lake",waterName:"Озеро Хиндиктиг-Хөл",landmarkKind:"glacier_peak",landmarkName:"Ледник Мөңгүн-Тайга (3970 м)"},"bai-taiga":{species:["roe_deer","wolf","argali"],faunaLabel:"🦌 Косули, волки и аргали",waterKind:"river_crossing",waterName:"Реки Хемчик и Кара-Холь",landmarkKind:"chonaar_dash",landmarkName:"Святилище Чонар-Даш"},ovyur:{species:["horse","camel","wolf"],faunaLabel:"🐎 Скакуны, верблюды и волки",waterKind:"desert_lake",waterName:"Солёное озеро Дус-Хөл",landmarkKind:"dus_dag",landmarkName:"Соляная гора Дус-Даг"},"barun-khemchik":{species:["horse","roe_deer","wolf"],faunaLabel:"🐎 Лошади, косули и волки",waterKind:"river_crossing",waterName:"Река Хемчик",landmarkKind:"kizhi_kozhee",landmarkName:"Кижи-Көжээ и Бижиктиг-Хая"},"sut-khol":{species:["roe_deer","reindeer","wolf"],faunaLabel:"🦌 Косули, маралы и волки",waterKind:"alpine_lake",waterName:"Священное озеро Сүт-Хөл",landmarkKind:"sut_khol_shrine",landmarkName:"Оваа у подножия Кызыл-Тайги"},"dzun-khemchik":{species:["horse","roe_deer","wolf"],faunaLabel:"🐎 Скакуны, косули и волки",waterKind:"river_valley",waterName:"Реки Чадан и Чыргакы",landmarkKind:"khuree_temple",landmarkName:"Буддийский храм Үстүү-Хүрээ"},"chaa-khol":{species:["argali","roe_deer","wolf"],faunaLabel:"🐏 Аргали, косули и волки",waterKind:"alpine_lake",waterName:"Саяно-Шушенское море",landmarkKind:"uttugh_kaya",landmarkName:"Дырявая скала Үттүг-Хая"},"ulug-khem":{species:["horse","roe_deer","wolf"],faunaLabel:"🐎 Табуны, косули и волки",waterKind:"river_valley",waterName:"Великий Улуг-Хем (Енисей)",landmarkKind:"khayirakan_peak",landmarkName:"Священная гора Хайыракан"},"chedi-khol":{species:["roe_deer","reindeer","wolf"],faunaLabel:"🦌 Косули, маралы и волки",waterKind:"alpine_lake",waterName:"Озеро Чеди-Хөл",landmarkKind:"mine_headframe",landmarkName:"Скальный уступ над Чеди-Хөл"},"tes-khem":{species:["camel","horse","wolf"],faunaLabel:"🐪 Верблюды, скакуны и волки",waterKind:"river_crossing",waterName:"Река Тес-Хем",landmarkKind:"deer_stone",landmarkName:"Оленные камни и Цугээр-Элс"},erzin:{species:["camel","horse","wolf"],faunaLabel:"🐪 Бактрианы и степные волки",waterKind:"desert_lake",waterName:"Озеро Төре-Хөл",landmarkKind:"biosphere_stele",landmarkName:"Заповедник «Убсунурская котловина»"},tandinskiy:{species:["roe_deer","horse","wolf"],faunaLabel:"🦌 Косули, лошади и волки",waterKind:"alpine_lake",waterName:"Озеро Чагытай",landmarkKind:"chagytai_pier",landmarkName:"Хребет Таңды-Уула и оз. Чагытай"},kyzyl:{species:["horse","roe_deer","wolf"],faunaLabel:"🐎 Лошади, косули и волки",waterKind:"confluence",waterName:"Слияние Бий-Хема и Каа-Хема",landmarkKind:"center_of_asia",landmarkName:"Обелиск «Центр Азии»"},"piy-khem":{species:["horse","roe_deer","wolf"],faunaLabel:"🐎 Скакуны, косули и волки",waterKind:"river_valley",waterName:"Река Бий-Хем и р. Уюк",landmarkKind:"scythian_kurgan",landmarkName:"Скифский курган Аржаан-2"},kaakhem:{species:["wolf","roe_deer","reindeer"],faunaLabel:"🐺 Волки, косули и маралы",waterKind:"river_crossing",waterName:"Река Каа-Хем (Малый Енисей)",landmarkKind:"kaa_khem_bridge",landmarkName:"Таёжный мост через Каа-Хем"},todzha:{species:["reindeer","wolf","roe_deer"],faunaLabel:"🦌 Северные олени и волки",waterKind:"alpine_lake",waterName:"Озеро Азас и р. Бий-Хем",landmarkKind:"todzha_chum",landmarkName:"Стойбище оленеводов Тожу"},"tere-khol":{species:["reindeer","argali","wolf"],faunaLabel:"🦌 Олени, аргали и волки",waterKind:"alpine_lake",waterName:"Озеро Тере-Хөл",landmarkKind:"por_bazhyn",landmarkName:"Крепость Пор-Бажын VIII в."}};function sc(i){return zx[i.id]||{species:["horse","roe_deer","wolf"],faunaLabel:"🐎 Лошади, косули и волки",waterKind:"river_valley",waterName:"Река Улуг-Хем",landmarkKind:"glacier_peak",landmarkName:"Священное Оваа"}}function Yd(i){const t=sc(i);return{primary:t.species[0],secondary:t.species[1],tertiary:t.species[2],label:t.faunaLabel}}const ri=[{id:"mongun-taiga",nameRu:"Мөңгүн-Тайгинский",nameTyv:"Мөңгүн-Тайга",capital:"Мугур-Аксы",biome:"glacier",biomeLabel:"❄️ Ледник и перевал",elevationText:"2460–2570 м",difficulty:3,description:"Высшая точка Восточной Сибири: ледяной серпантин, стада сарлыков и священное Оваа.",neighbors:["bai-taiga","ovyur"],cx:66,cy:256,poly:[[32,224],[84,212],[102,250],[88,304],[40,294],[24,256]],seed:1,skyTop:"#2e68a8",skyBottom:"#cce0f4",fogColor:12900846,fogDensity:.0017,roadColor:"#252b34",bankColor:15134712,groundColors:{low:12110555,mid:13951728,high:15660540,cliff:4674142},sprayColor:16120575,hasSnow:!0,treeDensity:1},{id:"bai-taiga",nameRu:"Бай-Тайгинский",nameTyv:"Бай-Тайга",capital:"Тээли",biome:"canyon",biomeLabel:"🗿 Скальный каньон",elevationText:"1460–1545 м",difficulty:4,description:"Ущелье Кара-Хола и скалы камнерезов чонар-даш: узкие шпильки над обрывами.",neighbors:["mongun-taiga","ovyur","barun-khemchik","sut-khol"],cx:96,cy:170,poly:[[54,134],[122,122],[136,168],[116,214],[84,212],[50,186]],seed:17,skyTop:"#335c85",skyBottom:"#cbd5e1",fogColor:12635352,fogDensity:.0015,roadColor:"#3b3834",bankColor:10265519,groundColors:{low:7568757,mid:9344397,high:14411247,cliff:5722958},sprayColor:14078929,hasSnow:!0,treeDensity:1.2},{id:"ovyur",nameRu:"Өвүрский",nameTyv:"Өвүр",capital:"Хандагайты",biome:"steppe",biomeLabel:"🌬️ Ветреный перевал",elevationText:"1185–1200 м",difficulty:3,description:"Пограничный перевал Торгалыг, солончаки и широкие гравийные дуги на границе с Монголией.",neighbors:["mongun-taiga","bai-taiga","barun-khemchik","dzun-khemchik","tes-khem"],cx:150,cy:264,poly:[[102,250],[142,224],[198,240],[202,290],[142,304],[88,304]],seed:29,skyTop:"#2c6fb8",skyBottom:"#e5dcc5",fogColor:14209988,fogDensity:.0012,roadColor:"#4b3f33",bankColor:12759705,groundColors:{low:10916980,mid:12232837,high:13615780,cliff:7035723},sprayColor:14075821,hasSnow:!1,treeDensity:.35},{id:"barun-khemchik",nameRu:"Барун-Хемчикский",nameTyv:"Барыын-Хемчик",capital:"Кызыл-Мажалык",biome:"steppe",biomeLabel:"🌾 Долина Хемчика",elevationText:"860–865 м",difficulty:2,description:"Быстрые степные прогоны вдоль долины Хемчика и каменистые броды.",neighbors:["bai-taiga","ovyur","sut-khol","dzun-khemchik"],cx:148,cy:196,poly:[[136,168],[178,174],[184,218],[142,224],[116,214]],seed:41,skyTop:"#2563eb",skyBottom:"#dbeafe",fogColor:13359590,fogDensity:.0011,roadColor:"#3f3b36",bankColor:10919044,groundColors:{low:9145959,mid:10854260,high:12959392,cliff:6051663},sprayColor:13156264,hasSnow:!1,treeDensity:.5},{id:"sut-khol",nameRu:"Сут-Хольский",nameTyv:"Сүт-Хөл",capital:"Суг-Аксы",biome:"canyon",biomeLabel:"💎 Горное озеро",elevationText:"1850–1885 м",difficulty:4,description:"Подъём к высокогорному озеру Сут-Холь сквозь кедрачи и сыпучий курумник.",neighbors:["bai-taiga","barun-khemchik","dzun-khemchik","chaa-khol"],cx:170,cy:136,poly:[[122,122],[182,108],[212,134],[198,174],[136,168]],seed:53,skyTop:"#1d4ed8",skyBottom:"#bfdbfe",fogColor:12769516,fogDensity:.0014,roadColor:"#2d3748",bankColor:14477299,groundColors:{low:5796442,mid:8952712,high:14871798,cliff:4674921},sprayColor:14870768,hasSnow:!0,treeDensity:1.4},{id:"dzun-khemchik",nameRu:"Дзун-Хемчикский",nameTyv:"Чөөн-Хемчик",capital:"Чадан",biome:"steppe",biomeLabel:"🏯 Степь и храмы",elevationText:"835–840 м",difficulty:2,description:"Окрестности Чадана и Устуу-Хурээ: скоростные связки S-поворотов по сухой степи.",neighbors:["barun-khemchik","ovyur","sut-khol","chaa-khol","ulug-khem","tes-khem"],cx:214,cy:204,poly:[[178,174],[244,176],[248,226],[198,240],[184,218]],seed:67,skyTop:"#2b6cb0",skyBottom:"#fde68a",fogColor:14471092,fogDensity:.0011,roadColor:"#4a3d2e",bankColor:13284751,groundColors:{low:10456931,mid:12298359,high:13944218,cliff:7035719},sprayColor:14601641,hasSnow:!1,treeDensity:.4},{id:"chaa-khol",nameRu:"Чаа-Хольский",nameTyv:"Чаа-Хөл",capital:"Чаа-Холь",biome:"canyon",biomeLabel:"🌊 Карнизы над водой",elevationText:"545–550 м",difficulty:3,description:"Скальные террасы вдоль Саяно-Шушенского водохранилища и крутые сбросы высоты.",neighbors:["sut-khol","dzun-khemchik","ulug-khem"],cx:238,cy:142,poly:[[212,134],[268,122],[276,168],[244,176],[198,174]],seed:79,skyTop:"#0369a1",skyBottom:"#bae6fd",fogColor:12901608,fogDensity:.0012,roadColor:"#374151",bankColor:10724259,groundColors:{low:7044958,mid:8886387,high:11977123,cliff:4937059},sprayColor:13358561,hasSnow:!1,treeDensity:.85},{id:"ulug-khem",nameRu:"Улуг-Хемский",nameTyv:"Улуг-Хем",capital:"Шагонар",biome:"steppe",biomeLabel:"⛰️ Гора Хайыракан",elevationText:"600–625 м",difficulty:3,description:"Священная гора Хайыракан и быстрые гравийные виражи долины Верхнего Енисея.",neighbors:["chaa-khol","dzun-khemchik","chedi-khol","piy-khem","kyzyl","tes-khem"],cx:288,cy:184,poly:[[268,122],[322,132],[324,214],[248,226],[244,176],[276,168]],seed:89,skyTop:"#2563eb",skyBottom:"#e0f2fe",fogColor:13360360,fogDensity:.0011,roadColor:"#44403c",bankColor:11904654,groundColors:{low:8686945,mid:10592882,high:13025695,cliff:5722958},sprayColor:13945784,hasSnow:!1,treeDensity:.6},{id:"chedi-khol",nameRu:"Чеди-Хольский",nameTyv:"Чеди-Хөл",capital:"Хову-Аксы",biome:"taiga",biomeLabel:"🌲 Семь лесных озёр",elevationText:"1115–1120 м",difficulty:3,description:"Горно-лесные серпантины Хову-Аксы, старые рудные дороги и влажный таёжный гравий.",neighbors:["ulug-khem","kyzyl","tandinskiy","tes-khem"],cx:326,cy:236,poly:[[296,218],[356,212],[362,260],[302,266]],seed:101,skyTop:"#1e4e68",skyBottom:"#b8d8d8",fogColor:12243156,fogDensity:.0015,roadColor:"#36322d",bankColor:6452056,groundColors:{low:3889468,mid:5206088,high:9282430,cliff:4674921},sprayColor:11051678,hasSnow:!1,treeDensity:1.7},{id:"tes-khem",nameRu:"Тес-Хемский",nameTyv:"Тес-Хем",capital:"Самагалтай",biome:"desert",biomeLabel:"🏜️ Поющие барханы",elevationText:"1150–1160 м",difficulty:4,description:"Золотые дюны Цугээр-Элс и вязкий степной песок — мягкий держак и глубокие заносы.",neighbors:["ovyur","dzun-khemchik","ulug-khem","chedi-khol","tandinskiy","erzin"],cx:266,cy:288,poly:[[202,290],[248,226],[296,218],[302,266],[336,304],[256,326],[198,314]],seed:113,skyTop:"#0284c7",skyBottom:"#fde68a",fogColor:15127720,fogDensity:.0013,roadColor:"#8c6a3f",bankColor:14267250,groundColors:{low:13936993,mid:14925432,high:15782549,cliff:9069627},sprayColor:15190152,hasSnow:!1,treeDensity:.18},{id:"erzin",nameRu:"Эрзинский",nameTyv:"Эрзин",capital:"Эрзин",biome:"desert",biomeLabel:"🐪 Пески Торе-Холя",elevationText:"1195–1215 м",difficulty:5,description:"Самые горячие барханы Тывы у озера Торе-Холь: огромные дюны и песчаные шлейфы.",neighbors:["tes-khem","tandinskiy","kaakhem"],cx:392,cy:314,poly:[[336,304],[386,274],[456,296],[448,344],[354,348]],seed:127,skyTop:"#0369a1",skyBottom:"#fed7aa",fogColor:15454631,fogDensity:.0014,roadColor:"#9a6b38",bankColor:14989939,groundColors:{low:14264155,mid:15252594,high:16110226,cliff:9527091},sprayColor:15978378,hasSnow:!1,treeDensity:.12},{id:"tandinskiy",nameRu:"Тандинский",nameTyv:"Таңды",capital:"Бай-Хаак",biome:"taiga",biomeLabel:"🌲 Хребет Танды-Уула",elevationText:"1035–1055 м",difficulty:3,description:"Сосновые боры у озера Чагытай и скоростной подъём на хребет Танды-Уула.",neighbors:["chedi-khol","tes-khem","erzin","kyzyl","kaakhem"],cx:382,cy:238,poly:[[356,212],[418,206],[428,256],[386,274],[336,304],[362,260]],seed:139,skyTop:"#1e587a",skyBottom:"#cde4dc",fogColor:12769490,fogDensity:.0014,roadColor:"#3d342c",bankColor:7307874,groundColors:{low:4547395,mid:6061394,high:9940354,cliff:5395035},sprayColor:12103582,hasSnow:!1,treeDensity:1.6},{id:"kyzyl",nameRu:"Кызылский и г. Кызыл",nameTyv:"Кызыл",capital:"Кызыл (Центр Азии)",biome:"steppe",biomeLabel:"🏛️ Центр Азии",elevationText:"690–715 м",difficulty:2,description:"Слияние Бий-Хема и Каа-Хема в сердце Азии: быстрая трасса с видом на стелу.",neighbors:["ulug-khem","chedi-khol","tandinskiy","piy-khem","kaakhem","todzha"],cx:368,cy:168,poly:[[322,132],[408,128],[418,206],[356,212],[324,214]],seed:149,skyTop:"#1d68b8",skyBottom:"#dbeafe",fogColor:13623536,fogDensity:.0011,roadColor:"#333942",bankColor:11708047,groundColors:{low:8096860,mid:10069618,high:12762782,cliff:5396582},sprayColor:13222578,hasSnow:!1,treeDensity:.7},{id:"piy-khem",nameRu:"Пий-Хемский",nameTyv:"Бии-Хем",capital:"Туран",biome:"taiga",biomeLabel:"👑 Долина царей",elevationText:"855–870 м",difficulty:3,description:"Древние курганы Аржаана и таёжный серпантин Усинского тракта.",neighbors:["ulug-khem","kyzyl","todzha"],cx:332,cy:92,poly:[[268,72],[362,56],[408,128],[322,132],[268,122]],seed:163,skyTop:"#245885",skyBottom:"#d0e2ef",fogColor:13031652,fogDensity:.0014,roadColor:"#3a3632",bankColor:7767399,groundColors:{low:4942148,mid:6783830,high:11912360,cliff:5133665},sprayColor:12367270,hasSnow:!1,treeDensity:1.5},{id:"kaakhem",nameRu:"Каа-Хемский",nameTyv:"Каа-Хем",capital:"Сарыг-Сеп",biome:"taiga",biomeLabel:"🌲 Малый Енисей",elevationText:"725–730 м",difficulty:4,description:"Глухая приенисейская тайга, лесовозные колеи и крутые мосты через речки.",neighbors:["kyzyl","tandinskiy","erzin","todzha","tere-khol"],cx:472,cy:218,poly:[[418,206],[488,174],[540,224],[492,286],[456,296],[428,256]],seed:179,skyTop:"#1b4965",skyBottom:"#bfd8d2",fogColor:12308684,fogDensity:.0016,roadColor:"#342c24",bankColor:5401418,groundColors:{low:2968882,mid:4154946,high:7968366,cliff:4475732},sprayColor:10259317,hasSnow:!1,treeDensity:2},{id:"todzha",nameRu:"Тоджинский",nameTyv:"Тожу",capital:"Тоора-Хем",biome:"taiga",biomeLabel:"🦌 Оленья тайга",elevationText:"955–980 м",difficulty:5,description:"Заповедный олений край: густые кедровые дебри, озеро Азас и заснеженные гольцы.",neighbors:["piy-khem","kyzyl","kaakhem","tere-khol"],cx:488,cy:108,poly:[[362,56],[486,36],[588,86],[580,168],[488,174],[418,206],[408,128]],seed:193,skyTop:"#1d4d73",skyBottom:"#cce2ed",fogColor:12769764,fogDensity:.0016,roadColor:"#2e3530",bankColor:13689558,groundColors:{low:2903864,mid:4550223,high:14740724,cliff:4674921},sprayColor:13358544,hasSnow:!0,treeDensity:2.2},{id:"tere-khol",nameRu:"Тере-Хольский",nameTyv:"Тере-Хөл",capital:"Кунгуртуг",biome:"canyon",biomeLabel:"🏯 Крепость Пор-Бажын",elevationText:"1315–1365 м",difficulty:5,description:"Труднодоступный восточный рубеж у озера Тере-Холь и древней уйгурской крепости Пор-Бажын.",neighbors:["kaakhem","todzha"],cx:556,cy:266,poly:[[540,224],[608,226],[612,294],[548,314],[492,286]],seed:211,skyTop:"#1e3a5f",skyBottom:"#d6e4f0",fogColor:13162726,fogDensity:.0015,roadColor:"#3a342e",bankColor:8292980,groundColors:{low:4611654,mid:6584926,high:14411503,cliff:4674921},sprayColor:12762288,hasSnow:!0,treeDensity:1.5}],Bn=Object.fromEntries(ri.map(i=>[i.id,i])),$d="tuva_rally_kozhuun_progress_v1";function No(){try{const i=localStorage.getItem($d);if(i){const t=JSON.parse(i),e=Array.isArray(t.unlocked)&&t.unlocked.length>0?Array.from(new Set(["mongun-taiga",...t.unlocked])):["mongun-taiga"],n=t.boostReserveLevel===2||t.boostReserveLevel===3?t.boostReserveLevel:1;return{unlocked:e,completed:Array.isArray(t.completed)?t.completed:[],bestTimes:t.bestTimes&&typeof t.bestTimes=="object"?t.bestTimes:{},bestDrifts:t.bestDrifts&&typeof t.bestDrifts=="object"?t.bestDrifts:{},rubles:typeof t.rubles=="number"&&Number.isFinite(t.rubles)?Math.max(0,Math.round(t.rubles)):1e4,boostReserveLevel:n}}}catch{}return{unlocked:["mongun-taiga"],completed:[],bestTimes:{},bestDrifts:{},rubles:1e4,boostReserveLevel:1}}function Uo(i){try{localStorage.setItem($d,JSON.stringify(i))}catch{}}function kx(i,t,e){const n=No();n.unlocked.includes(i)||n.unlocked.push(i),n.completed.includes(i)||n.completed.push(i),(!n.bestTimes[i]||t<n.bestTimes[i])&&(n.bestTimes[i]=Number(t.toFixed(2))),(!n.bestDrifts[i]||e>n.bestDrifts[i])&&(n.bestDrifts[i]=e);const s=Bn[i],o=[];if(s)for(const r of s.neighbors)n.unlocked.includes(r)||(n.unlocked.push(r),o.push(r));return Uo(n),{state:n,newlyUnlocked:o}}function Nx(){const i=No();return i.unlocked=ri.map(t=>t.id),Uo(i),i}function Ux(){const i={unlocked:["mongun-taiga"],completed:[],bestTimes:{},bestDrifts:{},rubles:1e4,boostReserveLevel:1};return Uo(i),i}function Fx(i){const t=No();return t.rubles<i?null:(t.rubles-=i,Uo(t),t)}function Bx(i){const t=No();return t.rubles+=Math.max(0,Math.round(i)),Uo(t),t}function Ox(i){const t=No();return t.boostReserveLevel>=3||t.rubles<i?null:(t.rubles-=i,t.boostReserveLevel=t.boostReserveLevel+1,Uo(t),t)}function Gx(i="#252b34",t=!0,e="glacier"){const o=document.createElement("canvas");o.width=512,o.height=1024;const r=o.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=1024;const c=a.getContext("2d"),l=document.createElement("canvas");l.width=512,l.height=1024;const u=l.getContext("2d");r.fillStyle=i,r.fillRect(0,0,512,1024),c.fillStyle="#808080",c.fillRect(0,0,512,1024),u.fillStyle="#dcdcdc",u.fillRect(0,0,512,1024);const h=r.createLinearGradient(210,0,302,0);t?(h.addColorStop(0,"rgba(180, 195, 212, 0)"),h.addColorStop(.5,"rgba(195, 210, 226, 0.22)"),h.addColorStop(1,"rgba(180, 195, 212, 0)")):e==="desert"?(h.addColorStop(0,"rgba(225, 185, 118, 0)"),h.addColorStop(.5,"rgba(232, 194, 126, 0.28)"),h.addColorStop(1,"rgba(225, 185, 118, 0)")):(h.addColorStop(0,"rgba(130, 116, 94, 0)"),h.addColorStop(.5,"rgba(145, 128, 102, 0.18)"),h.addColorStop(1,"rgba(130, 116, 94, 0)")),r.fillStyle=h,r.fillRect(210,0,92,1024);const d=(M,x)=>{const b=r.createLinearGradient(M-x,0,M+x,0),w=e==="desert"?"rgba(92, 66, 36, 0.45)":"rgba(12, 16, 22, 0.82)";b.addColorStop(0,"rgba(12, 16, 22, 0)"),b.addColorStop(.5,w),b.addColorStop(1,"rgba(12, 16, 22, 0)"),r.fillStyle=b,r.fillRect(M-x,0,x*2,1024);const L=u.createLinearGradient(M-x,0,M+x,0);L.addColorStop(0,"rgba(200, 200, 200, 0)"),L.addColorStop(.5,t?"rgba(95, 95, 95, 0.8)":"rgba(155, 155, 155, 0.7)"),L.addColorStop(1,"rgba(200, 200, 200, 0)"),u.fillStyle=L,u.fillRect(M-x,0,x*2,1024)};d(164,48),d(348,48);for(let M=0;M<24e3;M++){const x=Math.random()*512,b=Math.random()*1024,w=1.4+Math.random()*3.2,L=Math.random();e==="desert"?(r.fillStyle=L>.5?"rgba(235, 198, 134, 0.25)":"rgba(110, 78, 42, 0.28)",c.fillStyle=L>.5?"rgba(185, 185, 185, 0.35)":"rgba(80, 80, 80, 0.35)"):L>.78?(r.fillStyle="rgba(148, 163, 184, 0.30)",c.fillStyle="rgba(235, 235, 235, 0.55)"):L>.35?(r.fillStyle="rgba(10, 13, 18, 0.52)",c.fillStyle="rgba(28, 28, 28, 0.55)"):(r.fillStyle="rgba(72, 82, 96, 0.42)",c.fillStyle="rgba(160, 160, 160, 0.40)"),r.fillRect(x,b,w,w),c.fillRect(x,b,w,w)}let f="rgba(182, 165, 134, 0.85)",g="rgba(150, 135, 108, 0.42)",v="rgba(150, 135, 108, 0)";t?(f="rgba(228, 238, 248, 0.96)",g="rgba(190, 206, 224, 0.48)",v="rgba(190, 206, 224, 0)"):e==="desert"?(f="rgba(224, 182, 114, 0.95)",g="rgba(205, 162, 96, 0.45)",v="rgba(205, 162, 96, 0)"):e==="taiga"&&(f="rgba(84, 108, 72, 0.9)",g="rgba(74, 94, 62, 0.42)",v="rgba(74, 94, 62, 0)");const p=r.createLinearGradient(0,0,68,0);p.addColorStop(0,f),p.addColorStop(.45,g),p.addColorStop(1,v),r.fillStyle=p,r.fillRect(0,0,68,1024);const m=r.createLinearGradient(444,0,512,0);m.addColorStop(0,v),m.addColorStop(.55,g),m.addColorStop(1,f),r.fillStyle=m,r.fillRect(444,0,68,1024);const y=(M,x)=>{const b=new an(M);return b.wrapS=Ci,b.wrapT=en,b.anisotropy=8,x&&(b.colorSpace=Ne),b};return{map:y(o,!0),bumpMap:y(a,!1),roughnessMap:y(l,!1)}}function Hx(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,256,256);for(let n=0;n<420;n++){const s=Math.random()*256,o=Math.random()*256,r=14+Math.random()*38;t.strokeStyle=Math.random()>.5?"rgba(215, 215, 215, 0.25)":"rgba(55, 55, 55, 0.25)",t.lineWidth=2+Math.random()*3,t.beginPath(),t.moveTo(s,o),t.lineTo(s+r,o+(Math.random()-.5)*8),t.stroke()}const e=new an(i);return e.wrapS=en,e.wrapT=en,e.repeat.set(42,42),e}function Vx(i){if(i.id==="mongun-taiga")return[new R(0,0,40),new R(0,.5,-20),new R(18,2.5,-90),new R(62,6,-155),new R(110,11,-210),new R(90,17.5,-280),new R(20,23,-295),new R(-50,28,-340),new R(-125,34.5,-365),new R(-185,41,-305),new R(-155,47,-225),new R(-215,53.5,-165),new R(-200,60,-85),new R(-135,64.5,-35),new R(-85,66,-5)];const t=i.seed,e=i.biome==="canyon"?1.15:i.biome==="steppe"||i.biome==="desert"?.42:.78,n=i.biome==="canyon"?1.25:i.biome==="steppe"?.85:1.05,s=[new R(0,0,40),new R(0,.4,-22)];let o=0,r=1,a=-60;for(let c=0;c<12;c++){const l=Math.sin(c*.95+t*.37)*58*n+Math.cos(c*1.7+t*.19)*28;o=fe.clamp(o+l,-230,180),a-=28+(c*7+t)%18,r+=(2.5+Math.abs(Math.sin(c+t*.25))*4.5)*e,s.push(new R(Math.round(o),Number(r.toFixed(1)),Math.round(a)))}return s}const Aa=[{kind:"azs",name:"АЗС «Тыва-Нефть»",title:"Тыва-Нефть",room:8,wish:{t:.24,side:1,away:7}},{kind:"azs",name:"АЗС Перевал",title:"Перевал",room:8,wish:{t:.68,side:-1,away:7}},{kind:"boost_shop",name:"Автолавка ⚡ Нитро",title:"Автолавка",room:5,wish:{t:.12,side:-1,away:5.2}},{kind:"boost_shop",name:"Пункт Ускорения ⚡",title:"Запчасти",room:5,wish:{t:.51,side:1,away:5.2}}],ih=15,Kd=12,Zi={yurts:[[-9.6,-1.2],[0,0],[9.4,-2]],corral:[4,-15],rail:[-4.5,8.5],herd:[[-9,15],[-3,20],[9,14],[20,6],[-20,9]]},ro={house:[-5.5,0],shed:[5.5,-3.5],corral:[6.5,7.5]},un=(i,[t,e])=>({x:i.x+xs.x*e+xs.y*t,z:i.z+xs.y*e-xs.x*t});function Mu(i,t,e,n){const s=[],o=({t:m,side:y,away:M},x)=>{const b=e.getPointAt(m),w=e.getTangentAt(m).cross(new R(0,1,0)).normalize();return b.addScaledVector(w,y*(n+M)),{x:b.x,z:b.z,radius:x}},r=Aa.map(({wish:m,room:y})=>{const M=nv(t,e,n,m,y,s);return s.push(o(M,y)),M}),a=Ja[i.id],c=!!a,l=i.id==="kyzyl",u=a?.monument&&Cd[a.monument].room,h=u?Xc(t,{room:u,road:[2.5,26],water:[12,400],avoid:s,seen:1}):null;h&&s.push({...h,radius:h.radius+6});const d=l?null:Xc(t,{room:ih,road:[14,60],water:[25,80],avoid:s,seen:.7});d&&s.push({...d,radius:ih+45});const f=a?.hasFarm&&d?Xc(t,{room:Kd,road:[12,55],water:[30,220],avoid:s,seen:.45}):null,g=Aa.map(({room:m},y)=>o(r[y],m)),v=Aa.map(({room:m},y)=>({...o(r[y],m*1.6),strong:.95})),p=[];if(d){g.push({...d,radius:14});for(const m of Zi.yurts)v.push({...un(d,[m[0],m[1]+3]),radius:8.5,strong:.72});v.push({...un(d,Zi.corral),radius:9.5,strong:1},{...un(d,Zi.rail),radius:5,strong:.7})}if(f&&(g.push({...f,radius:10.5}),v.push({...un(f,[0,4]),radius:13,strong:.75},{...un(f,ro.corral),radius:8,strong:1})),h&&(g.push({...h,radius:h.radius+1}),v.push({...h,radius:h.radius+3,strong:.7})),c)for(const m of[d,f])m&&p.push(iv(t,{...m,...un(m,[0,8])}));return{aal:d,farm:f,monument:h,stands:r,pads:g,yards:v,tracks:p}}function Wx(i,t){const e=new Ht,n=qd(i.id)&&Zn.isLoaded(i.id);Q5(Ja[i.id]?.forward??135);const s=Vx(i);let o=new _s(s,!1,"centripetal",.5);n&&(o=new _s(Zn.follow(i.id,o.getSpacedPoints(44)),!1,"centripetal",.5));const r=o.getLength(),a=620,c=8.2,l=c*.5,u=[],h=[],d=[],f=new R(0,1,0);for(let N=0;N<=a;N++){const W=N/a,V=o.getPointAt(W),tt=o.getTangentAt(W).normalize(),q=new R().crossVectors(tt,f).normalize(),G=new R().crossVectors(q,tt).normalize();u.push(V),h.push(tt),d.push(G)}const g=(N,W)=>{let V=1/0,tt=0,q=0;for(let ee=0;ee<a;ee++){const xe=u[ee],Se=u[ee+1],ke=Se.x-xe.x,Ee=Se.z-xe.z,ti=ke*ke+Ee*Ee;let fn=0;ti>1e-6&&(fn=((N-xe.x)*ke+(W-xe.z)*Ee)/ti,fn<0?fn=0:fn>1&&(fn=1));const Ae=xe.x+ke*fn,kn=xe.z+Ee*fn,Ds=N-Ae,Ch=W-kn,Ph=Ds*Ds+Ch*Ch;Ph<V&&(V=Ph,tt=ee,q=fn)}const G=u[tt],lt=u[tt+1],at=G.x+(lt.x-G.x)*q,wt=G.y+(lt.y-G.y)*q,Xt=G.z+(lt.z-G.z)*q,Zt=Math.sqrt(V),le=d[tt].clone().lerp(d[tt+1],q).normalize(),ae=(tt+q)/a;return{dist:Zt,roadY:wt,cx:at,cz:Xt,normal:le,t:ae}};let v=null;const p=n?new Zn(t,i.id,u,l,(N,W)=>v=Mu(i,{heightAt:(tt,q)=>N.heightAt(tt,q),toRoad:(tt,q)=>N.roadAt(tt,q),toWater:(tt,q)=>W.toShore(tt,q),points:u},o,l)):void 0;p&&e.add(p.group,p.faraway);const m=[],y=[],M=[],x=[],b=[],w=[];for(let N=0;N<=a;N++){const W=N/a,V=u[N],tt=h[N],q=new R().crossVectors(tt,f).normalize(),G=d[N],lt=V.x+q.x*l,at=V.z+q.z*l,wt=V.x-q.x*l,Xt=V.z-q.z*l;m.push(lt,V.y+.06,at),m.push(wt,V.y+.06,Xt),y.push(G.x,G.y,G.z),y.push(G.x,G.y,G.z),M.push(0,W*145),M.push(1,W*145);const Zt=1.45,le=3.5,ae=V.x+q.x*(l+Zt),ee=V.z+q.z*(l+Zt),xe=V.x-q.x*(l+Zt),Se=V.z-q.z*(l+Zt),ke=V.x+q.x*(l+le),Ee=V.z+q.z*(l+le),ti=V.x-q.x*(l+le),fn=V.z-q.z*(l+le),Ae=N*6;if(b.push(ke,V.y-.35,Ee),b.push(ae,V.y+.44,ee),b.push(lt,V.y+.04,at),b.push(wt,V.y+.04,Xt),b.push(xe,V.y+.44,Se),b.push(ti,V.y-.35,fn),N<a){const kn=N*2;x.push(kn,kn+2,kn+1),x.push(kn+1,kn+2,kn+3),w.push(Ae,Ae+6,Ae+1),w.push(Ae+1,Ae+6,Ae+7),w.push(Ae+1,Ae+7,Ae+2),w.push(Ae+2,Ae+7,Ae+8),w.push(Ae+3,Ae+9,Ae+4),w.push(Ae+4,Ae+9,Ae+10),w.push(Ae+4,Ae+10,Ae+5),w.push(Ae+5,Ae+10,Ae+11)}}const L=new Me;L.setAttribute("position",new te(m,3)),L.setAttribute("normal",new te(y,3)),L.setAttribute("uv",new te(M,2)),L.setIndex(x);const E=Gx(i.roadColor,i.hasSnow,i.biome),_=new St({map:E.map,bumpMap:E.bumpMap,bumpScale:.14,roughnessMap:E.roughnessMap,roughness:.94,metalness:.02,envMapIntensity:.14,side:Ke}),S=new Z(L,_);S.receiveShadow=!0,p||e.add(S);const C=new Me;C.setAttribute("position",new te(b,3)),C.setIndex(w),C.computeVertexNormals();const D=Hx(),z=new St({color:i.bankColor,bumpMap:D,bumpScale:.06,roughness:.94,envMapIntensity:.2}),U=new Z(C,z);U.receiveShadow=!0,U.castShadow=!0,p||e.add(U);const O=sc(i),H=.42,K=o.getPointAt(H),F=o.getTangentAt(H).normalize(),rt=new R().crossVectors(F,f).normalize(),Q=i.id==="kyzyl",ct=[];if(O.waterKind==="river_valley"||O.waterKind==="confluence"){const N=Q?.06:.14,W=Q?.72:.44,V=Q?20:28,tt=Q?34:24;for(let q=0;q<=tt;q++){const G=N+q/tt*W,lt=o.getPointAt(G),at=o.getTangentAt(G).normalize(),wt=new R().crossVectors(at,f).normalize(),Xt=Q?Math.sin(q*.35)*1.8:Math.sin(q*.55)*4.5;ct.push(new R(lt.x+wt.x*(V+Xt),lt.y,lt.z+wt.z*(V+Xt)))}}const Mt=o.getPointAt(.62),Bt=o.getTangentAt(.62).normalize(),st=new R().crossVectors(Bt,f).normalize(),k=Mt.x+st.x*34,ft=Mt.z+st.z*34,ut=(N,W)=>{const V=i.seed*.13;if(i.biome==="desert"){let at=-W*.04+-N*.02;return at+=Math.sin(N*.022+W*.009+V)*11.5,at+=Math.abs(Math.sin(N*.015-W*.018+V))*8.5,at+=Math.cos(W*.032+V)*3.8,at}if(i.biome==="steppe"){let at=-W*.05+-N*.02;at+=Math.sin(N*.009+V)*Math.cos(W*.009+V)*14,at+=Math.sin(N*.024+1.1)*Math.cos(W*.021)*5.2;const wt=N+60,Xt=W+180,Zt=Math.sqrt(wt*wt+Xt*Xt);return Zt>250&&(at+=(Zt-250)*.28),at}if(i.biome==="canyon"){let at=-W*.11+-N*.05;at+=Math.abs(Math.sin(N*.016+V)*Math.cos(W*.014))*28,at+=Math.sin(N*.035+V)*Math.cos(W*.032)*10.5;const wt=N+60,Xt=W+180,Zt=Math.sqrt(wt*wt+Xt*Xt);return Zt>210&&(at+=(Zt-210)*.58),at}let tt=-W*.12+-N*.06;tt+=Math.sin(N*.011+V*.2)*Math.cos(W*.011+V*.2)*22,tt+=Math.sin(N*.026+1.2)*Math.cos(W*.026+.8)*11,tt+=Math.sin(N*.06)*Math.cos(W*.06)*3.2;const q=N+60,G=W+180,lt=Math.sqrt(q*q+G*G);if(lt>220){const at=(lt-220)*(i.biome==="taiga"?.38:.52);tt+=Math.abs(Math.sin(N*.026)*Math.cos(W*.026))*at*1.7}return tt},It=(N,W)=>{const V=g(N,W),tt=V.roadY-.16,q=l+2.6,G=38;if(V.dist<=q)return tt;const lt=ut(N,W);if(V.dist>=G)return lt;const at=(V.dist-q)/(G-q),wt=at*at*(3-2*at);return tt*(1-wt)+lt*wt},Nt=(N,W)=>{let V=It(N,W);if(O.waterKind==="river_crossing"){const tt=N-K.x,q=W-K.z,G=tt*rt.x+q*rt.z,lt=Math.abs(tt*F.x+q*F.z-Math.sin(G*.08)*3.5);if(Math.abs(G)<62&&lt<10.5){const at=1-fe.smoothstep(lt,4.2,10.5),wt=1-fe.smoothstep(Math.abs(G),48,62),Zt=g(N,W).dist<l+.6?.55:1;V-=2.15*at*wt*Zt}}else if(O.waterKind==="river_valley"||O.waterKind==="confluence"){let tt=1/0;for(let G=0;G<ct.length;G++){const lt=ct[G],at=(N-lt.x)*(N-lt.x)+(W-lt.z)*(W-lt.z);at<tt&&(tt=at)}const q=Math.sqrt(tt);if(q<12.5){const G=g(N,W),lt=fe.smoothstep(G.dist,l+6,l+14),at=1-fe.smoothstep(q,4.8,12.5);V-=1.85*at*lt}}else{const tt=Math.hypot((N-k)/1.35,(W-ft)/.85);if(tt<28){const q=g(N,W),G=fe.smoothstep(q.dist,l+5,l+13),lt=1-fe.smoothstep(tt,16,28);V-=1.75*lt*G}}return V};p||(v=Mu(i,{heightAt:Nt,toRoad:(N,W)=>g(N,W).dist-l,toWater:(N,W)=>{if(O.waterKind==="river_crossing"){const[V,tt]=[N-K.x,W-K.z],q=Math.max(0,Math.abs(V*rt.x+tt*rt.z)-60);return Math.hypot(Math.max(0,Math.abs(V*F.x+tt*F.z)-9),q)}return ct.length?Math.min(...ct.map(V=>Math.hypot(V.x-N,V.z-W)))-12:Math.hypot(N-k,W-ft)-34},points:u},o,l));const{aal:Et,farm:Rt,monument:et,stands:mt,pads:T}=v,B=T.map(N=>({...N,high:Nt(N.x,N.z)})),j=(N,W)=>{if(p)return p.heightAt(N,W);let V=Nt(N,W);for(const tt of B){const q=Math.hypot(N-tt.x,W-tt.z);if(q>tt.radius+9)continue;const G=1-fe.smoothstep(q,tt.radius+1,tt.radius+9);V+=(tt.high-V)*G*fe.smoothstep(g(N,W).dist-l,2.6,5)}return V};if(!p){const V=new Pe(820,820,260,260);V.rotateX(-Math.PI/2),V.translate(-60,0,-160);const tt=V.attributes.position;for(let ee=0;ee<tt.count;ee++){const xe=tt.getX(ee),Se=tt.getZ(ee);tt.setY(ee,j(xe,Se))}V.computeVertexNormals();const q=V.attributes.normal,G=new Float32Array(tt.count*3),lt=new yt;for(let ee=0;ee<tt.count;ee++){const xe=tt.getY(ee),Se=q.getY(ee);Se<.74?lt.setHex(i.groundColors.cliff):Se<.84?lt.setHex(i.groundColors.cliff).lerp(new yt(i.groundColors.mid),.45):xe>42?lt.setHex(i.groundColors.high):xe>16?lt.setHex(i.groundColors.mid):lt.setHex(i.groundColors.low),G[ee*3]=lt.r,G[ee*3+1]=lt.g,G[ee*3+2]=lt.b}V.setAttribute("color",new Ie(G,3));const at=new St({vertexColors:!0,bumpMap:D,bumpScale:.08,roughness:.94,metalness:0,envMapIntensity:.18}),wt=new Z(V,at);wt.receiveShadow=!0,e.add(wt);const Xt=new St({color:i.biome==="desert"?i.groundColors.mid:i.groundColors.cliff,roughness:.92,flatShading:i.biome!=="desert",envMapIntensity:.2}),Zt=new St({color:i.groundColors.high,roughness:.88,flatShading:i.biome!=="desert",envMapIntensity:.2}),le=i.biome==="desert"?10:i.biome==="steppe"?8:6,ae=i.biome==="desert"?.36:i.biome==="steppe"?.55:i.biome==="taiga"?.78:1.05;for(let ee=0;ee<28;ee++){const xe=ee/28*Math.PI*2,Se=330+ee%3*45,ke=-60+Math.cos(xe)*Se,Ee=-160+Math.sin(xe)*Se,ti=j(ke,Ee)-10,fn=(75+ee*17%65)*ae,Ae=(48+ee*13%30)*(i.biome==="desert"||i.biome==="steppe"?1.45:1),kn=new Z(new Be(Ae,fn,le),Xt);if(kn.position.set(ke,ti+fn*.45,Ee),kn.rotation.y=ee*.9,e.add(kn),i.hasSnow||i.biome==="canyon"||i.biome==="taiga"){const Ds=new Z(new Be(Ae*.56,fn*.52,le),Zt);Ds.position.set(ke,ti+fn*.72,Ee),Ds.rotation.y=ee*.9,e.add(Ds)}}}const _t=[],bt=[],Dt=[],Ct=[],I=[],A=(N,W=215)=>{e.add(N),I.push({obj:N,x:N.position.x,z:N.position.z,maxDistSq:W*W})},J=o.getPointAt(.975),dt=o.getTangentAt(.975).normalize(),xt=new R().crossVectors(dt,f).normalize(),pt=$0(),qt=J.x+xt.x*11.5,Pt=J.z+xt.z*11.5;pt.position.set(qt,j(qt,Pt),Pt),pt.scale.set(1.45,1.45,1.45),e.add(pt),Dt.push({x:qt,z:Pt,radius:3,kind:"rock"});const Ot=Math.atan2(xs.x,xs.y),de=(N,{x:W,z:V},tt=Ot)=>{N.position.set(W,j(W,V),V),N.rotation.y=tt,A(N,420);const q=N.userData.chimneyOffset;q&&Ct.push(q.clone().applyAxisAngle(f,tt).add(N.position))},Lt=(N,W,V,tt)=>{const q=j(N.x,N.z),[G,lt]=[Math.cos(Ot),Math.sin(Ot)];de(W5(W,V,(wt,Xt)=>j(N.x+wt*G+Xt*lt,N.z-wt*lt+Xt*G)-q,tt),N),Dt.push({...N,radius:W/2,kind:"yurt"})};Et&&(Zi.yurts.forEach((N,W)=>{const V=un(Et,N),tt=p?.nature.camp==="tents"?G5(W+1):O5(W+1);de(tt,V,Ot+(W-1)*.07),Dt.push({...V,radius:3.4,kind:"yurt"})}),Lt(un(Et,Zi.corral),12,10,3),de(X5(),un(Et,Zi.rail)),Dt.push({...un(Et,Zi.rail),radius:1.2,kind:"yurt"})),Rt&&(de(H5(),un(Rt,ro.house)),de(V5(),un(Rt,ro.shed)),Lt(un(Rt,ro.corral),9,8,5),Dt.push({...un(Rt,ro.house),radius:3.6,kind:"yurt"},{...un(Rt,ro.shed),radius:3.6,kind:"yurt"}));const Vt=Yd(i),ne=(N,W)=>{switch(N){case"yak":return m5();case"horse":return g5(W);case"camel":return v5();case"reindeer":return x5();case"argali":return y5();case"wolf":return M5();case"roe_deer":return _5()}},se=N=>{switch(N){case"wolf":return 3.1;case"roe_deer":return 2.9;case"horse":return 2.4;case"reindeer":return 2.6;case"argali":return 2.1;case"camel":return 1.5;case"yak":return 1.35}},Wt=(N,W,V,tt,q,G)=>{const lt=ne(N,G),at=j(W,V);lt.position.set(W,at,V);const wt=Math.atan2(-tt,-q);lt.rotation.y=wt,e.add(lt),_t.push({mesh:lt,kind:N,position:new R(W,at,V),homePos:new R(W,at,V),patrolTarget:new R(W+tt,at,V+q),heading:wt,speed:se(N),phase:Math.random()*Math.PI*2,state:"walk",stateTimer:2+Math.random()*4,hitVelocity:new R})},ve=[[-11,2,4,-8,8145447],[-14,8,-5,-4,2499104],[12,-2,6,-5,11035700],[22,-26,-7,4,13946823],[-26,-24,8,-3,6042649]],re=[Vt.primary,Vt.secondary,Vt.tertiary];for(let N=0;N<ve.length;N++){const[W,V,tt,q,G]=ve[N],lt=re[N%re.length],wt=Et&&(lt==="yak"||lt==="horse"||lt==="camel"||lt==="reindeer")?un(Et,Zi.herd[N]):{x:W,z:V};Wt(lt,wt.x,wt.z,tt,q,G)}const Te=[.15,.27,.41,.56,.72,.87],X=[8145447,2499104,11035700,13946823,6042649];for(let N=0;N<Te.length;N++){const W=Te[N],V=o.getPointAt(W),tt=o.getTangentAt(W).normalize(),q=new R().crossVectors(tt,f).normalize(),G=N%2===0?1:-1,lt=re[N%re.length],at=X[(N+i.seed)%X.length],wt=V.x+q.x*G*3.8,Xt=V.z+q.z*G*3.8;Wt(lt,wt,Xt,-q.x*G*9,-q.z*G*9,at);const Zt=V.x+q.x*G*7.5+tt.x*3,le=V.z+q.z*G*7.5+tt.z*3;Wt(lt,Zt,le,-q.x*G*8,-q.z*G*8,at)}const zt=i.biome==="taiga"?[.12,.48,.85]:[.08,.28,.48,.68,.86];for(let N=0;N<zt.length;N++){const W=o.getPointAt(zt[N]),V=W.x+(N%2===0?1:-1)*14,tt=W.z-8,q=26+N%3*6,G=22+N%3*4,lt=w5(),at=j(V,tt)+G;lt.position.set(V+q,at,tt),e.add(lt),bt.push({mesh:lt,center:new R(V,at,tt),radius:q,altitude:at,angularSpeed:(N%2===0?1:-1)*(.28+N*.03),angle:N*1.1})}const ht=Math.max(4,Math.round(9/Math.max(.15,i.treeDensity)));for(let N=10;!p&&N<a*.88;N+=ht){const W=u[N],V=new R().crossVectors(h[N],f).normalize(),tt=N%2===0?1:-1,q=i.biome==="desert"?1:2;for(let G=0;G<q;G++){const lt=l+6.2+G*7+(N*3+G*5)%8,at=W.x+V.x*tt*lt+(N%5-2)*1.4,wt=W.z+V.z*tt*lt+((N+G)%5-2)*1.4;if(g(at,wt).dist<l+4.5)continue;const Zt=R5(i.biome,i.hasSnow,N+G+i.seed);Zt.position.set(at,j(at,wt)-.15,wt);const le=.85+(N+G*3)%6*.12;Zt.scale.set(le,le,le),Zt.rotation.y=(N+G)*1.1,A(Zt,215),G===0&&i.biome!=="desert"&&Dt.push({x:at,z:wt,radius:.75*le,kind:"tree"})}}const vt=new jt(.055,.055,1.25,6),Gt=new St({color:16733440,roughness:.4}),Ut=new jt(.06,.06,.24,6),ue=new St({color:16777215,emissive:3355443});for(let N=8;N<a-8;N+=6){const W=h[N-3],V=h[N+3],tt=Math.acos(fe.clamp(W.dot(V),-1,1));if(tt>.14){const q=u[N],G=h[N],lt=new R().crossVectors(G,f).normalize(),at=W.x*V.z-W.z*V.x,wt=at>0?1:-1;if(tt>.34&&N%18===0){const Xt=P5(at>0?"RIGHT":"LEFT");Xt.position.set(q.x+lt.x*wt*(l+1.5),q.y+.05,q.z+lt.z*wt*(l+1.5)),Xt.rotation.y=Math.atan2(-G.x,-G.z),A(Xt,190)}else{const Xt=new Ht,Zt=new Z(vt,Gt);Zt.position.y=.62,Zt.castShadow=!0;const le=new Z(Ut,ue);le.position.y=1.14,Xt.add(Zt,le),Xt.position.set(q.x+lt.x*wt*(l+1.2),q.y+.08,q.z+lt.z*wt*(l+1.2)),A(Xt,180)}}}const Ue=i.biome==="desert"?18:i.biome==="canyon"?6:9;for(let N=14;!p&&N<a-10;N+=Ue){const W=u[N],V=new R().crossVectors(h[N],f).normalize(),tt=N%2===0?1:-1,q=l+5.2+N%5*2.2,G=W.x+V.x*tt*q,lt=W.z+V.z*tt*q;if(g(G,lt).dist<l+4)continue;const wt=j(G,lt),{group:Xt,radius:Zt}=J0(N+i.seed,i.biome,i.hasSnow);Xt.position.set(G,wt-.1,lt),A(Xt,220),Dt.push({x:G,z:lt,radius:Zt,kind:"rock"})}if(i.hasSnow&&!p)for(let N=Math.floor(a*.68);N<a-12;N+=14){const W=u[N],V=new R().crossVectors(h[N],f).normalize(),tt=N%2===0?-1:1,q=l+5.8+N%4*2.5,G=W.x+V.x*tt*q,lt=W.z+V.z*tt*q;if(g(G,lt).dist<l+4.2)continue;const wt=b5(),Xt=1.6+N%5*.45;wt.scale.set(Xt,Xt*1.1,Xt),wt.position.set(G,j(G,lt)+Xt*.35,lt),wt.rotation.y=N*.8,A(wt,240),Dt.push({x:G,z:lt,radius:Xt*.8,kind:"rock"})}const be=(()=>{const N=document.createElement("canvas");N.width=256,N.height=256;const W=N.getContext("2d"),V=i.biome==="desert"?"#0ea5e9":i.biome==="taiga"?"#0d6e66":"#0b74a8";W.fillStyle=V,W.fillRect(0,0,256,256);const tt=W.createLinearGradient(0,0,34,0);tt.addColorStop(0,"rgba(224, 244, 255, 0.55)"),tt.addColorStop(1,"rgba(224, 244, 255, 0)"),W.fillStyle=tt,W.fillRect(0,0,34,256);const q=W.createLinearGradient(222,0,256,0);q.addColorStop(0,"rgba(224, 244, 255, 0)"),q.addColorStop(1,"rgba(224, 244, 255, 0.55)"),W.fillStyle=q,W.fillRect(222,0,34,256);for(let lt=0;lt<65;lt++){const at=20+lt*53%216,wt=lt*37%256,Xt=18+lt%4*14;W.strokeStyle=lt%3===0?"rgba(210, 242, 255, 0.28)":"rgba(6, 55, 78, 0.22)",W.lineWidth=1.5+lt%3,W.beginPath(),W.moveTo(at,wt),W.quadraticCurveTo(at+Math.sin(lt)*5,wt+Xt*.5,at,wt+Xt),W.stroke()}const G=new an(N);return G.wrapS=Ci,G.wrapT=en,G.repeat.set(1,7),G.colorSpace=Ne,G})(),Mn=new qa({map:be,roughness:.16,metalness:.08,clearcoat:.9,clearcoatRoughness:.1,transparent:!0,opacity:.86}),Sn=(N,W)=>{const V=[],tt=[],q=[];for(let at=0;at<N.length;at++){const wt=N[at],Xt=N[Math.min(at+1,N.length-1)],Zt=N[Math.max(at-1,0)],le=Xt.x-Zt.x,ae=Xt.z-Zt.z,ee=Math.hypot(le,ae)||1,xe=-ae/ee,Se=le/ee;V.push(wt.x-xe*W,wt.y,wt.z-Se*W),V.push(wt.x+xe*W,wt.y,wt.z+Se*W);const ke=at/(N.length-1);if(tt.push(0,ke),tt.push(1,ke),at<N.length-1){const Ee=at*2;q.push(Ee,Ee+2,Ee+1),q.push(Ee+1,Ee+2,Ee+3)}}const G=new Me;G.setAttribute("position",new te(V,3)),G.setAttribute("uv",new te(tt,2)),G.setIndex(q),G.computeVertexNormals();const lt=new Z(G,Mn);lt.receiveShadow=!0,e.add(lt)};if(!p)if(O.waterKind==="river_crossing"){const N=[];for(let tt=0;tt<=36;tt++){const q=-54+tt/36*108,G=Math.sin(q*.08)*3.5,lt=K.x+rt.x*q+F.x*G,at=K.z+rt.z*q+F.z*G,wt=It(lt,at),Xt=Math.max(0,1-Math.abs(q)/14),Zt=Math.min(wt-.85,K.y-.95*Xt-.75*(1-Xt));if(N.push({x:lt,y:Zt,z:at}),tt%4===0&&Math.abs(q)>9)for(const le of[-1,1]){const ae=lt+F.x*le*6.8,ee=at+F.z*le*6.8,{group:xe}=J0(tt*7+le,i.biome,i.hasSnow);xe.scale.setScalar(.55),xe.position.set(ae,j(ae,ee)-.08,ee),e.add(xe)}}Sn(N,5.4);const V=I5(c+.7,17.5);V.position.set(K.x,K.y+.04,K.z),V.rotation.y=Math.atan2(-F.x,-F.z),e.add(V)}else if(O.waterKind==="river_valley"||O.waterKind==="confluence"){const N=[];for(let W=0;W<ct.length;W++){const V=ct[W],tt=It(V.x,V.z);N.push({x:V.x,y:Math.min(tt-.72,V.y-.85),z:V.z})}if(Sn(N,6),O.waterKind==="confluence"){const W=[];for(let V=0;V<12;V++){const tt=N[Math.min(V+8,N.length-1)],q=(11-V)/11,G=tt.x+28*q,lt=tt.z-18*q,at=It(G,lt);W.push({x:G,y:Math.min(at-.7,tt.y+q*.6),z:lt})}Sn(W,4.8)}}else{const W=It(k,ft)-.75,V=new is(22,32);V.rotateX(-Math.PI/2);const tt=new Z(V,Mn);tt.scale.set(1.32,1,.84),tt.position.set(k,W,ft),tt.receiveShadow=!0,e.add(tt)}const Fo=Q?.48:.62,Bo=o.getPointAt(Fo),Gn=o.getTangentAt(Fo).normalize(),Rs=new R().crossVectors(Gn,f).normalize(),Oo=p?l+3.6:O.landmarkKind==="por_bazhyn"?32:Q?11.5:16.5,Cs=Bo.x+Rs.x*Oo,Fi=Bo.z+Rs.z*Oo,{group:Ps,radius:Is}=p?C5(...p.nature.sign):D5(O.landmarkKind);if(Ps.position.set(Cs,j(Cs,Fi)+(O.landmarkKind==="por_bazhyn"?.5:0),Fi),Ps.rotation.y=Math.atan2(-Gn.x,-Gn.z),e.add(Ps),Dt.push({x:Cs,z:Fi,radius:Is,kind:"rock"}),et&&p?.nature.monument){const{make:N,solid:W}=Cd[p.nature.monument],V=N(),tt=u.reduce((q,G)=>Math.hypot(G.x-et.x,G.z-et.z)<Math.hypot(q.x-et.x,q.z-et.z)?G:q);V.position.set(et.x,j(et.x,et.z),et.z),V.rotation.y=Math.atan2(tt.x-et.x,tt.z-et.z),e.add(V),Dt.push({x:et.x,z:et.z,radius:W,kind:"rock"})}if(Q&&!p)for(let N=0;N<18;N++){const W=.07+N/17*.8,V=o.getPointAt(W),tt=o.getTangentAt(W).normalize(),q=new R().crossVectors(tt,f).normalize(),G=Math.atan2(-tt.x,-tt.z),lt=V.x-q.x*(l+13.5+N%2*2.5),at=V.z-q.z*(l+13.5+N%2*2.5),wt=k5(N);wt.position.set(lt,j(lt,at),at),wt.rotation.y=G,e.add(wt),Dt.push({x:lt,z:at,radius:5.8,kind:"rock"});const Xt=Q0(),Zt=V.x-q.x*(l+3.2),le=V.z-q.z*(l+3.2);if(Xt.position.set(Zt,j(Zt,le),le),Xt.rotation.y=G-Math.PI*.5,e.add(Xt),W<.76){const ae=V.x+q.x*(l+5.2),ee=V.z+q.z*(l+5.2),xe=N5(13);xe.position.set(ae,j(ae,ee),ee),xe.rotation.y=G,e.add(xe);const Se=Q0(),ke=V.x+q.x*(l+4.4),Ee=V.z+q.z*(l+4.4);Se.position.set(ke,j(ke,Ee),Ee),Se.rotation.y=G+Math.PI*.5,e.add(Se)}}const ss=[],Go=(N,W,V,tt,q,G,lt)=>{const at=o.getPointAt(N),wt=o.getTangentAt(N).normalize(),Xt=new R().crossVectors(wt,f).normalize(),Zt=at.x+Xt.x*W*V,le=at.z+Xt.z*W*V,ae=j(Zt,le);G.position.set(Zt,ae,le),G.rotation.y=Math.atan2(-wt.x,-wt.z)+(W<0?Math.PI*.5:-Math.PI*.5),e.add(G),ss.push({kind:tt,name:q,mesh:G,position:new R(Zt,ae,le),radius:lt,collected:!1})};Aa.forEach(({kind:N,name:W,title:V},tt)=>{const{t:q,side:G,away:lt}=mt[tt],at=N==="azs"?q5(V):Y5(V);Go(q,G,l+lt,N,W,at,N==="azs"?12.5:10.5),at.updateMatrixWorld();for(const[wt,Xt,Zt]of at.userData.solids){const le=at.localToWorld(new R(wt,0,Xt));Dt.push({x:le.x,z:le.z,radius:Zt,kind:"yurt"})}}),Go(.79,1,l+5.5,"ovaa_shrine","Священный Оваа",$0(),10.5);for(const[N,W]of[[.18,2.2],[.34,-2.5],[.47,8.5],[.6,-2.2],[.75,9],[.88,-2]]){const V=o.getPointAt(N),tt=o.getTangentAt(N).normalize(),q=new R().crossVectors(tt,f).normalize(),G=V.x+q.x*W,lt=V.z+q.z*W,at=j(G,lt),wt=z5();wt.position.set(G,at,lt),e.add(wt),ss.push({kind:"canister",name:"Канистра (+35% бензина)",mesh:wt,position:new R(G,at,lt),radius:3.2,collected:!1})}const Dr=(N,W,V,tt=!1)=>{const q=document.createElement("canvas");q.width=512,q.height=96;const G=q.getContext("2d");if(G.fillStyle=W,G.fillRect(0,0,512,96),tt){for(let at=0;at<512;at+=24)for(let wt=0;wt<96;wt+=24)(at/24+wt/24)%2===0&&(G.fillStyle="#0f172a",G.fillRect(at,wt,24,24));G.fillStyle="rgba(15, 23, 42, 0.85)",G.fillRect(80,16,352,64)}G.fillStyle=V,G.font="bold 26px sans-serif",G.textAlign="center",G.textBaseline="middle",G.fillText(N,256,50);const lt=new an(q);return lt.colorSpace=Ne,lt},zr=(N,W)=>{const V=new St({color:N,roughness:.45,metalness:.3}),tt=new St({color:1976635,roughness:.5,metalness:.4}),q=new St({map:W,roughness:.35}),G=new Z(new jt(.18,.24,4.8,10),V);G.position.set(-5.1,2.4,0),G.castShadow=!0;const lt=G.clone();lt.position.x=5.1;const at=new Z(new ge(10.8,1.05,.36),[tt,tt,tt,tt,q,q]);at.position.set(0,4.35,0),at.castShadow=!0;const wt=new Ht;return wt.add(G,lt,at),wt},oc=o.getPointAt(.03),P=o.getTangentAt(.03).normalize(),Y=zr(10365483,Dr(`${i.nameTyv.toUpperCase()} • СТАРТ`,"#9e2a2b","#ffd700"));Y.position.copy(oc),Y.rotation.y=Math.atan2(-P.x,-P.z),e.add(Y);const nt=o.getPointAt(.975),it=o.getTangentAt(.975).normalize(),$=zr(2042167,Dr(`${i.nameTyv.toUpperCase()} • ЭРТКЕН!`,"#f8fafc","#38bdf8",!0));$.position.copy(nt),$.rotation.y=Math.atan2(-it.x,-it.z),e.add($);const At=(N,W)=>{const V=g(N,W),tt=V.dist<=l?V.roadY:j(N,W),q=V.cx-N,G=V.cz-W,lt=Math.sqrt(q*q+G*G)||1;return{height:tt,normal:V.normal,distFromRoad:V.dist,roadHalfWidth:l,pushX:q/lt,pushZ:G/lt}},Ft=N=>g(N.x,N.z).t,Yt=N=>{const W=Math.min(Math.floor(N*a),a-1),V=Math.min(W+14,a-1),tt=Math.min(W+28,a-1),q=h[W],G=h[V],lt=h[tt],at=q.x*G.z-q.z*G.x,wt=fe.clamp(q.x*G.x+q.z*G.z,-1,1),Xt=Math.acos(wt),Zt=q.x*lt.z-q.z*lt.x,le=fe.clamp(q.x*lt.x+q.z*lt.z,-1,1),ae=Math.acos(le),ee=Math.max(Xt,ae*.75),xe=(Xt>.08?at:Zt)>0?"RIGHT":"LEFT";return N>.93?{icon:"🏁",text:"ФИНИШ • ПЕРЕВАЛ ОВАА!",severity:"info"}:N>.56&&N<.67?{icon:"🏛️",text:O.landmarkName.toUpperCase(),severity:"info"}:O.waterKind==="river_crossing"&&N>.37&&N<.45?{icon:"🌉",text:`МОСТ • ${O.waterName.toUpperCase()}`,severity:"warn"}:ee>.85?xe==="LEFT"?{icon:"⚠️",text:"ШПИЛЬКА ВЛЕВО!",severity:"danger"}:{icon:"⚠️",text:"ШПИЛЬКА ВПРАВО!",severity:"danger"}:ee>.42?xe==="LEFT"?{icon:"◀️",text:"КРУТОЙ ЛЕВЫЙ",severity:"warn"}:{icon:"▶️",text:"КРУТОЙ ПРАВЫЙ",severity:"warn"}:ee>.16?xe==="LEFT"?{icon:"↖️",text:"ПЛАВНЫЙ ЛЕВЫЙ",severity:"info"}:{icon:"↗️",text:"ПЛАВНЫЙ ПРАВЫЙ",severity:"info"}:{icon:"⬆️",text:"ПРЯМАЯ • ПОЛНЫЙ ГАЗ",severity:"info"}};if(p){const N={azs:9,boost_shop:5.5,ovaa_shrine:4.5,canister:1.5};p.dress([...Dt,...ss.map(({kind:W,position:V})=>({x:V.x,z:V.z,radius:N[W]})),...Et?[{...Et,radius:ih+3}]:[],...Rt?[{...Rt,radius:Kd+1}]:[],...v.tracks.flat().map(([W,V])=>({x:W,z:V,radius:1.6}))],i.seed),Dt.push(...p.obstacles)}const $t=u.filter((N,W)=>W%5===0).map(N=>({x:N.x,z:N.z})),ie=o.getPointAt(.01),ce=o.getTangentAt(.01).normalize(),Kt=Math.atan2(-ce.x,-ce.z);return{sceneGroup:e,startPosition:new R(ie.x,ie.y+.35,ie.z),startYaw:Kt,surfaceSampler:At,terrainHeightAt:j,checkpoints:s,minimapPoints:$t,seaLevel:n?Zn.seaLevel(i.id,u[0]):null,trackLength:r,animatedOvaa:pt,animals:_t,eagles:bt,obstacles:Dt,chimneyPositions:Ct,servicePoints:ss,cullableProps:I,waterTex:be,country:p,getClosestProgress:Ft,getPaceNote:Yt}}class Xx{group=new Ht;spriteParticles=[];chipParticles=[];maxSprites=200;maxChips=90;puffTex;chipGeo;gravelChipMat;snowChipMat;blizzardPoints;blizzardMat;blizzardCount=1200;blizzardCoords;weatherMode="snow";weatherWindX=-2.5;weatherFallSpeed=5.5;constructor(){this.puffTex=this.createPuffTexture(),this.chipGeo=new fi(.055,0),this.gravelChipMat=new St({color:3357768,roughness:.9}),this.snowChipMat=new Ui({color:15857663,transparent:!0,opacity:.85});const t=new Me;this.blizzardCoords=new Float32Array(this.blizzardCount*3);for(let n=0;n<this.blizzardCount*3;n+=3)this.blizzardCoords[n]=(Math.random()-.5)*120,this.blizzardCoords[n+1]=Math.random()*45,this.blizzardCoords[n+2]=(Math.random()-.5)*120;t.setAttribute("position",new Ie(this.blizzardCoords,3));const e=this.createSnowflakeTexture();this.blizzardMat=new hd({color:16777215,map:e,size:.55,transparent:!0,opacity:.72,depthWrite:!1}),this.blizzardPoints=new p3(t,this.blizzardMat),this.group.add(this.blizzardPoints)}setBlizzardEnabled(t){this.setWeatherMode(t?"snow":"none",-2.5)}setWeatherMode(t,e=-2.5){this.weatherMode=t,this.weatherWindX=e,this.blizzardPoints.visible=t!=="none",t==="snow"?(this.blizzardMat.color.setHex(16777215),this.blizzardMat.size=.58,this.blizzardMat.opacity=.78,this.weatherFallSpeed=6.2):t==="rain"?(this.blizzardMat.color.setHex(13362943),this.blizzardMat.size=.36,this.blizzardMat.opacity=.62,this.weatherFallSpeed=24):t==="sand"&&(this.blizzardMat.color.setHex(15454358),this.blizzardMat.size=.42,this.blizzardMat.opacity=.52,this.weatherFallSpeed=2.6)}createSnowflakeTexture(){const t=document.createElement("canvas");t.width=32,t.height=32;const e=t.getContext("2d"),n=e.createRadialGradient(16,16,1,16,16,15);return n.addColorStop(0,"rgba(255, 255, 255, 1)"),n.addColorStop(.5,"rgba(240, 248, 255, 0.75)"),n.addColorStop(1,"rgba(240, 248, 255, 0)"),e.fillStyle=n,e.fillRect(0,0,32,32),new an(t)}createPuffTexture(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,4,32,32,31);n.addColorStop(0,"rgba(255, 255, 255, 0.95)"),n.addColorStop(.45,"rgba(240, 246, 255, 0.55)"),n.addColorStop(1,"rgba(230, 240, 255, 0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new an(t);return s.colorSpace=Ne,s}spawnSprite(t,e,n,s,o,r,a,c,l){if(this.spriteParticles.length>=this.maxSprites){const d=this.spriteParticles.shift();d&&(this.group.remove(d.sprite),d.sprite.material.dispose())}const u=new ad({map:this.puffTex,color:n,transparent:!0,opacity:r,depthWrite:!1}),h=new d3(u);h.position.copy(t),h.scale.set(s,s,1),this.group.add(h),this.spriteParticles.push({sprite:h,velocity:e,life:0,maxLife:a,startScale:s,endScale:o,startOpacity:r,gravity:c,drag:l})}spawnChip(t,e,n){if(this.chipParticles.length>=this.maxChips){const r=this.chipParticles.shift();r&&this.group.remove(r.mesh)}const s=new Z(this.chipGeo,n?this.snowChipMat:this.gravelChipMat);s.position.copy(t);const o=.65+Math.random()*.75;s.scale.set(o,o,o),this.group.add(s),this.chipParticles.push({mesh:s,velocity:e,life:0,maxLife:.38+Math.random()*.25})}spawnTireRoost(t,e,n,s,o,r=16120575){const a=e.length(),c=n.clone().multiplyScalar(-1),l=r>=14739696,u=o>.7?2:1;for(let h=0;h<u;h++){const d=t.clone().add(new R((Math.random()-.5)*.28,.08+Math.random()*.1,(Math.random()-.5)*.28)),f=1.6+Math.min(a*.25,5),g=c.clone().multiplyScalar(f*(.7+Math.random()*.5)).add(new R((Math.random()-.5)*1.4,.55+Math.random()*1.15,(Math.random()-.5)*1.4)),v=s?r:new yt(r).lerp(new yt(9741240),.35).getHex(),p=s?.52:.42,m=s?2.15:1.75,y=s?.52:.36;this.spawnSprite(d,g,v,p,m,y*fe.clamp(o,.45,1),.65+Math.random()*.4,-.35,2.6)}if(Math.random()<.65*o){const h=c.clone().multiplyScalar(2.8+Math.min(a*.3,6.5)).add(new R((Math.random()-.5)*2.2,1.6+Math.random()*2.2,(Math.random()-.5)*2.2));this.spawnChip(t.clone().add(new R(0,.08,0)),h,s&&l)}}spawnNitroFlame(t,e){const n=e.clone().multiplyScalar(-1),s=[3718648,6333946,16498468,16347926];for(let o=0;o<2;o++){const r=s[Math.floor(Math.random()*s.length)],a=n.clone().multiplyScalar(4.5+Math.random()*3).add(new R((Math.random()-.5)*.6,.25+Math.random()*.4,(Math.random()-.5)*.6));this.spawnSprite(t.clone(),a,r,.34,.75,.82,.22,0,4)}}spawnBackfire(t){for(let e=0;e<3;e++){const n=new R((Math.random()-.5)*1.4,.4+Math.random()*.8,(Math.random()-.5)*1.4);this.spawnSprite(t.clone(),n,16747546,.28,.65,.9,.2,0,3)}}spawnSmoke(t,e=!1){const n=new R(-.6+(Math.random()-.5)*.4,e?1.4+Math.random()*.8:1.1+Math.random()*.6,(Math.random()-.5)*.4);this.spawnSprite(t.clone(),n,e?3359061:14870768,e?.35:.45,e?1.55:2.1,e?.55:.26,e?.9:1.8,-.15,1.1)}update(t,e){for(let n=this.spriteParticles.length-1;n>=0;n--){const s=this.spriteParticles[n];if(s.life+=t,s.life>=s.maxLife){this.group.remove(s.sprite),s.sprite.material.dispose(),this.spriteParticles.splice(n,1);continue}const o=Math.exp(-s.drag*t);s.velocity.multiplyScalar(o),s.velocity.y-=s.gravity*t,s.sprite.position.addScaledVector(s.velocity,t);const r=s.life/s.maxLife,a=s.startScale+(s.endScale-s.startScale)*Math.sqrt(r);s.sprite.scale.set(a,a,1),s.sprite.material.opacity=s.startOpacity*(1-r)*(1-r)}for(let n=this.chipParticles.length-1;n>=0;n--){const s=this.chipParticles[n];if(s.life+=t,s.life>=s.maxLife){this.group.remove(s.mesh),this.chipParticles.splice(n,1);continue}s.mesh.position.addScaledVector(s.velocity,t),s.velocity.y-=9.5*t}if(this.weatherMode!=="none"){const n=this.blizzardPoints.geometry.attributes.position.array;for(let s=0;s<this.blizzardCount*3;s+=3){const o=this.weatherMode==="rain"?0:Math.sin(n[s+1]*.14)*1.2;n[s]+=(this.weatherWindX+o)*t,n[s+1]-=this.weatherFallSpeed*t,this.weatherMode==="sand"&&(n[s+2]+=Math.cos(n[s]*.08)*1.5*t),n[s+1]<e.y-4&&(n[s+1]=e.y+35+Math.random()*5,n[s]=e.x+(Math.random()-.5)*110,n[s+2]=e.z+(Math.random()-.5)*110)}this.blizzardPoints.geometry.attributes.position.needsUpdate=!0}}}class qx{group=new Ht;maxMarks=420;marks=[];cursor=0;lastLeftPos=null;lastRightPos=null;mat;geo;constructor(){this.geo=new Pe(.32,.95),this.geo.rotateX(-Math.PI/2),this.mat=new Ui({color:3886435,transparent:!0,opacity:.38,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let t=0;t<this.maxMarks;t++){const e=new Z(this.geo,this.mat);e.visible=!1,this.marks.push(e),this.group.add(e)}}reset(){for(const t of this.marks)t.visible=!1;this.cursor=0,this.lastLeftPos=null,this.lastRightPos=null}emit(t,e,n,s,o){if(!o){this.lastLeftPos=null,this.lastRightPos=null;return}(!this.lastLeftPos||this.lastLeftPos.distanceToSquared(t)>.55)&&(this.placeMark(t.x,s+.08,t.z,n),this.lastLeftPos=t.clone()),(!this.lastRightPos||this.lastRightPos.distanceToSquared(e)>.55)&&(this.placeMark(e.x,s+.08,e.z,n),this.lastRightPos=e.clone())}placeMark(t,e,n,s){const o=this.marks[this.cursor];o.position.set(t,e,n),o.rotation.set(0,s,0),o.visible=!0,this.cursor=(this.cursor+1)%this.maxMarks}}const Yx=23,$x=18,nl=.5,_u=.85,Kx=5,Zx=160,jx=3,Jx=4,Qx=120,ty=600;class ey{scale=1;average=0;frames=0;elapsed=0;smoothSeconds=0;patience=Kx;sinceRise=1/0;secondsAtLowest=0;comparing=0;rest=0;frame(t){if(this.frames++,this.elapsed+=t,t<1e3&&(this.average=this.average?this.average*.94+t*.06:t),this.elapsed<=1e3)return null;const e=Math.round(this.frames*1e3/this.elapsed);this.frames=this.elapsed=0;const{scale:n}=this;return this.adapt(),{fps:e,rescaled:this.scale!==n}}adapt(){this.sinceRise++,this.rest--,this.comparing?this.compare():this.average>Yx?(this.smoothSeconds=0,this.rest<=0&&this.lower()):this.average<$x&&this.scale<1&&++this.smoothSeconds>this.patience&&(this.scale=Math.min(1,this.scale/_u),this.smoothSeconds=this.sinceRise=0)}lower(){this.scale>nl?(this.sinceRise<10&&(this.patience=Math.min(Zx,this.patience*2)),this.scale=Math.max(nl,this.scale*_u),this.secondsAtLowest=0):++this.secondsAtLowest>jx&&(this.averageAtLowest=this.average,this.scale=1,this.comparing=Jx)}compare(){if(--this.comparing>0)return;const t=this.average<this.averageAtLowest*1.1;this.scale=t?1:nl,this.rest=t?Qx:ty,this.secondsAtLowest=0}}const Er=32e3,ny=1.3,wu=[0,180,360,540].map(i=>({fires:i,pipe:0})),Ra={uaz:{idle:780,top:4100,anchors:[780,1200,1750,2500,3400],cylinders:wu,uneven:.34,pulse:34,pipe:{metres:[2.7],back:.62,dull:1700},silencer:2300,roar:.24,rasp:2.4,thin:.85,body:[{hertz:92,q:2.2,gain:1.1},{hertz:265,q:2.2,gain:1.5},{hertz:640,q:2.4,gain:1.7},{hertz:1350,q:2.6,gain:.9}],intake:{hertz:300,q:1.4,gain:.3},knock:{gain:0,rings:[]},valves:.2,crackle:.012},vaz:{idle:1250,top:7900,anchors:[1250,2e3,3e3,4300,5800,7300],cylinders:wu,uneven:.2,pulse:17,pipe:{metres:[1.15],back:.74,dull:3800},silencer:5200,roar:.34,rasp:3.4,thin:.3,body:[{hertz:410,q:2.4,gain:.9},{hertz:1150,q:2.2,gain:.75},{hertz:2500,q:2.5,gain:.4}],intake:{hertz:720,q:1.6,gain:.95},knock:{gain:0,rings:[]},valves:.07,crackle:.09},kamaz:{idle:640,top:2550,anchors:[640,900,1250,1700,2250],cylinders:[0,90,180,270,360,450,540,630].map((i,t)=>({fires:i,pipe:[0,1,0,0,1,0,1,1][t]})),uneven:.17,pulse:30,pipe:{metres:[1.7,2.35],back:.55,dull:2100},silencer:2900,roar:.3,rasp:2.8,thin:.85,body:[{hertz:68,q:2,gain:.9},{hertz:160,q:2,gain:1.3},{hertz:370,q:2,gain:1.7},{hertz:780,q:2.2,gain:1.2}],intake:{hertz:210,q:1.2,gain:.2},knock:{gain:1.5,rings:[{hertz:880,q:9,gain:.8},{hertz:1530,q:11,gain:1},{hertz:2270,q:12,gain:.7},{hertz:3350,q:12,gain:.4}]},valves:.05,crackle:0}};function or({hertz:i,q:t}){const e=2*Math.PI*i/Er,n=Math.sin(e)/(2*t),s=n/(1+n),o=-2*Math.cos(e)/(1+n),r=(1-n)/(1+n);let[a,c,l,u]=[0,0,0,0];return h=>{const d=s*(h-c)-o*l-r*u;return c=a,a=h,u=l,l=d,d}}function ps(i){const t=1-Math.exp(-2*Math.PI*i/Er);let e=0;return n=>e+=t*(n-e)}function iy(i,t,e,n){const s=Fe(n),o=Math.max(4,Math.round(ny*t/120)),r=Math.round(o*120*Er/t),a=r/o,c=a/720,l=t/i.top,u=i.pipe.metres.map(()=>new Float32Array(r)),h=new Float32Array(r),d=new Float32Array(r),f=new Float32Array(r),g=new Float32Array(r),v=(Q,ct,Mt)=>{Q[(Math.round(ct)%r+r)%r]+=Mt},p=e?1:.34,m=i.cylinders.map(()=>1+i.uneven*.55*(s()*2-1)),y=i.cylinders.map(()=>s()*5*i.uneven);for(let Q=0;Q<o;Q++)i.cylinders.forEach(({fires:ct,pipe:Mt},Bt)=>{const st=i.uneven*(e?.5:.95)*(1.25-l);let k=p*m[Bt]*(1+st*(s()*2-1));const ft=!e&&l>.35&&s()<i.crackle;ft&&(k*=4.5);const ut=(Q*720+ct+y[Bt]+st*6*s())*c,It=i.pulse*c*(ft?.35:1),Nt=Math.min(a*.7,It*9+230*c);for(let Et=0;Et<Nt;Et++){const Rt=Et/It,et=Et/c,mt=k*(Rt*Math.exp(1-Rt)+(et<210?.2*Math.sin(et/210*Math.PI):0));v(u[Mt],ut+Et,mt),v(h,ut+Et,mt*(ft?2.2:1))}if(e){const Et=ut+250*c;for(let Rt=0;Rt<190*c;Rt++)v(d,Et+Rt,Math.sin(Rt/(190*c)*Math.PI))}if(i.knock.gain){const Et=(e?1:.62)*(.65+.7*s());for(let Rt=0;Rt<14;Rt++)v(f,ut-140*c+Rt,Et*(s()*2-1)*(1-Rt/14))}for(const Et of[0,235])for(let Rt=0;Rt<9;Rt++)v(g,ut+Et*c+Rt,(.5+.8*s())*(s()*2-1))});const M=Float32Array.from({length:r},()=>s()*2-1),x=i.pipe.metres.map(Q=>new Float32Array(Math.round(2*Q/500*Er))),b=x.map(()=>ps(i.pipe.dull)),w=[ps(i.silencer*(.75+.5*l)),ps(i.silencer*1.7)],L=i.body.map(Q=>({run:or(Q),gain:Q.gain})),E=[or(i.intake),or({hertz:i.intake.hertz*2.3,q:i.intake.q})],_=i.knock.rings.map(Q=>({run:or(Q),gain:Q.gain})),S=or({hertz:2600,q:1.6}),C=ps(26),D=[ps(150),ps(150)],z=new Float32Array(r),U=x.map(()=>0);let O=0;for(let Q=0;Q<r*2;Q++){const ct=Q%r;let Mt=0;for(let ut=0;ut<u.length;ut++){const It=x[ut],Nt=u[ut][ct]-i.pipe.back*b[ut](It[U[ut]]);It[U[ut]]=Nt,U[ut]=(U[ut]+1)%It.length,Mt+=Nt}Mt+=M[ct]*h[ct]*i.roar*(.5+.9*l);const Bt=Mt-O*.985;O=Mt;let st=w[1](w[0](Bt*2.2+(Mt-C(Mt))*.32)),k=0;for(const{run:ut,gain:It}of L)k+=ut(st)*It;if(st+=k,e){const ut=d[ct]*(.6+.9*M[ct*7%r]);st+=(E[0](ut)+.5*E[1](ut))*i.intake.gain*(.35+.9*l)}st=Math.tanh(st*i.rasp*(e?1:.8)),st-=i.thin*D[1](D[0](st));let ft=0;for(const{run:ut,gain:It}of _)ft+=ut(f[ct])*It;st+=ft*i.knock.gain*3+S(g[ct])*i.valves*(e?1:1.3)*2,Q>=r&&(z[ct]=st)}let H=0;for(const Q of z)H+=Q/r;const K=ps(190);let F=0;for(let Q=0;Q<r*2;Q++){const ct=z[Q%r]-H,Mt=.35*ct+.65*(ct-K(ct));Q>=r&&(F+=Mt**2/r)}const rt=(e?.12:.062)*(.62+.45*l)/Math.sqrt(F);for(let Q=0;Q<r;Q++)z[Q]=Math.max(-.98,Math.min(.98,(z[Q]-H)*rt));return z}const il={uaz:{level:1,quick:.13,shift:.3,gears:{perKmh:8.6,gain:.02,shape:"triangle"},turbo:0},vaz:{level:1.2,quick:.055,shift:.1,gears:{perKmh:15.5,gain:.02,shape:"sawtooth"},turbo:0},kamaz:{level:1.15,quick:.24,shift:.42,gears:{perKmh:5.2,gain:.016,shape:"triangle"},turbo:1}},bu=new Map;function sy(i,t){const e=bu.get(t);if(e)return e;const n=Ra[t],s=n.anchors.map((o,r)=>{const[a,c]=[!0,!1].map(l=>{const u=iy(n,o,l,100+r*2+Number(l)),h=i.createBuffer(1,u.length,Er);return h.copyToChannel(u,0),h});return{turns:o,open:a,closed:c}});return bu.set(t,s),s}function Zd(i){const t=i.createBuffer(1,Math.floor(i.sampleRate*1.5),i.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return t}class Su{constructor(t,e,n){this.ctx=t,this.car=e;const s=Ra[e],{gears:o,turbo:r}=il[e];this.turns=s.idle,this.clock=t.currentTime,this.out=t.createGain(),this.out.gain.value=0,this.out.connect(n);const a=l=>{const u=t.createBufferSource(),h=t.createGain();return u.buffer=l,u.loop=!0,h.gain.value=0,u.connect(h).connect(this.out),u.start(0,Math.random()*l.duration),[u,h]};this.layers=sy(t,e).map(({turns:l,open:u,closed:h})=>{const[d,f]=a(u),[g,v]=a(h);return{turns:l,open:d,closed:g,openGain:f,closedGain:v}}),this.noise=Zd(t),this.whine=t.createOscillator(),this.whine.type=o.shape,this.whineGain=t.createGain(),this.whineGain.gain.value=0;const c=t.createBiquadFilter();if(c.type="lowpass",c.frequency.value=2600,this.whine.connect(c).connect(this.whineGain).connect(this.out),this.whine.start(),r){const l=t.createOscillator(),u=t.createGain(),h=t.createBufferSource(),d=t.createBiquadFilter(),f=t.createGain();h.buffer=this.noise,h.loop=!0,d.type="bandpass",d.Q.value=2.5,u.gain.value=f.gain.value=0,l.connect(u).connect(this.out),h.connect(d).connect(f).connect(this.out),l.start(),h.start(),this.turbo={tone:l,toneGain:u,air:d,airGain:f,source:h}}}out;layers;whine;whineGain;turbo;noise;turns;gas=0;spool=0;gear=1;shiftEnds=-1;clock;isGreeting=!1;update({rpm:t,throttle:e,isBoosting:n,gear:s,speedKmh:o}){const{ctx:r}=this,a=r.currentTime;this.isGreeting&&this.forgetPlans();const c=Math.min(.1,Math.max(.001,a-this.clock));this.clock=a;const l=Ra[this.car],{level:u,quick:h,shift:d,gears:f}=il[this.car];s!==this.gear&&(typeof s=="number"&&typeof this.gear=="number"&&s>this.gear&&(this.shiftEnds=a+d,this.turbo&&this.spool>.35&&this.hiss(.09*this.spool,.38,2100,700)),this.gear=s);const g=a<this.shiftEnds,v=g?0:Math.max(e,n?1:0),p=this.gas>.6;this.gas+=(v-this.gas)*Math.min(1,c/(v>this.gas?.05:.07)),this.turbo&&p&&this.gas<=.6&&!g&&this.spool>.4&&this.hiss(.1*this.spool,.5,2400,600);const m=(t-.2)/.8,y=s===1||s==="R"?this.gas*.34*Math.max(0,1-o/26):0,M=Math.min(1.04,Math.max(m,y)+(n?.05:0)),x=1+.006*Math.sin(a*5.1)+.005*Math.sin(a*12.7+1),b=(l.idle+(l.top-l.idle)*Math.max(0,M))*x;this.turns+=(b-this.turns)*Math.min(1,c/h);const w=this.layers.length-1;this.layers.forEach((E,_)=>{const{turns:S}=E,C=_?this.layers[_-1].turns:0,D=_<w?this.layers[_+1].turns:1/0;let z=0;this.turns<=S?z=_?Math.max(0,(this.turns-C)/(S-C)):1:z=_<w?Math.max(0,(D-this.turns)/(D-S)):1;const U=Math.sin(z*Math.PI/2),O=this.turns/S;E.open.playbackRate.setTargetAtTime(O,a,.02),E.closed.playbackRate.setTargetAtTime(O,a,.02),E.openGain.gain.setTargetAtTime(U*Math.sin(this.gas*Math.PI/2),a,.025),E.closedGain.gain.setTargetAtTime(U*Math.cos(this.gas*Math.PI/2),a,.025)}),this.out.gain.setTargetAtTime(u*(n?1.15:1),a,.05);const L=Math.min(1,o/90);if(this.whine.frequency.setTargetAtTime(30+o*f.perKmh*(typeof s=="number"?1.5-s*.1:1.6),a,.04),this.whineGain.gain.setTargetAtTime(f.gain*L*(.45+.55*this.gas),a,.08),this.turbo){const E=this.gas*Math.min(1,Math.max(0,(this.turns-l.idle)/(l.top*.5)));this.spool+=(E-this.spool)*Math.min(1,c/(E>this.spool?.75:.45));const _=1500+3900*this.spool;this.turbo.tone.frequency.setTargetAtTime(_,a,.05),this.turbo.toneGain.gain.setTargetAtTime(.011*this.spool**1.5,a,.06),this.turbo.air.frequency.setTargetAtTime(_*.72,a,.05),this.turbo.airGain.gain.setTargetAtTime(.09*this.spool,a,.06)}}forgetPlans(){this.isGreeting=!1;const t=this.ctx.currentTime;this.out.gain.cancelScheduledValues(t);for(const{open:e,closed:n,openGain:s,closedGain:o}of this.layers)for(const r of[e.playbackRate,n.playbackRate,s.gain,o.gain])r.cancelScheduledValues(t)}hiss(t,e,n,s){const{ctx:o}=this,r=o.currentTime,a=o.createBufferSource(),c=o.createBiquadFilter(),l=o.createGain();a.buffer=this.noise,c.type="bandpass",c.Q.value=.8,c.frequency.setValueAtTime(n,r),c.frequency.exponentialRampToValueAtTime(s,r+e),l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(t,r+.03),l.gain.exponentialRampToValueAtTime(1e-4,r+e),a.connect(c).connect(l).connect(this.out),a.start(r,Math.random()*.5,e+.05)}silence(t=.06){this.forgetPlans(),this.out.gain.cancelScheduledValues(this.ctx.currentTime),this.out.gain.setTargetAtTime(0,this.ctx.currentTime,t),this.clock=this.ctx.currentTime}greet(){this.forgetPlans(),this.isGreeting=!0;const{ctx:t}=this,e=Ra[this.car],{level:n,quick:s}=il[this.car],o=t.currentTime,r=.95+s*2.6,a=[[0,.02,.4],[.35*r,.62,1],[.75*r,.18,0],[1.15*r,.85,1],[1.6*r,.04,0],[2.5*r,0,0]],c=this.layers.length-1,l=60,u=a[a.length-1][0];for(let h=0;h<=l;h++){const d=h/l*u,f=Math.max(1,a.findIndex(([M])=>M>=d)),[g,v]=[a[f-1],a[f]],p=Math.min(1,(d-g[0])/(v[0]-g[0])),m=e.idle+(e.top-e.idle)*(g[1]+(v[1]-g[1])*p*p*(3-2*p)),y=v[2]>.5;this.layers.forEach((M,x)=>{const b=x?this.layers[x-1].turns:0,w=x<c?this.layers[x+1].turns:1/0,L=m<=M.turns?x?Math.max(0,(m-b)/(M.turns-b)):1:x<c?Math.max(0,(w-m)/(w-M.turns)):1,E=Math.sin(L*Math.PI/2);for(const[_,S,C]of[[M.open,M.openGain,y],[M.closed,M.closedGain,!y]])_.playbackRate.setTargetAtTime(m/M.turns,o+d,.02),S.gain.setTargetAtTime(C?E:0,o+d,.03)})}this.out.gain.cancelScheduledValues(o),this.out.gain.setTargetAtTime(n*1.15,o,.04),this.out.gain.setTargetAtTime(0,o+u*.82,.22)}stop(){this.silence(.03);const t=this.ctx.currentTime+.2;for(const{open:e,closed:n}of this.layers)e.stop(t),n.stop(t);this.whine.stop(t),this.turbo?.tone.stop(t),this.turbo?.source.stop(t)}}const jd="tuva_rally_volumes",oy={all:.65,car:.8},sl=i=>i*i;function ry(){const i={...oy};try{const t=JSON.parse(localStorage.getItem(jd)??"{}");for(const e of["all","car"])typeof t?.[e]=="number"&&(i[e]=Math.min(1,Math.max(0,t[e])))}catch{}return i}class ay{ctx=null;isMuted=!1;volumes=ry();master=null;carBus=null;engineBus=null;engine=null;car="uaz";road=null;screechGain=null;screechSource=null;ambientGain=null;lastAnimalSoundAt={};init(){if(!this.ctx)try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=sl(this.volumes.all),this.master.connect(this.ctx.destination),this.carBus=this.ctx.createGain(),this.carBus.gain.value=sl(this.volumes.car),this.carBus.connect(this.master),this.setupEngine(),this.setupRoad(),this.setupTireScreech(),this.setupKhoomeiDrone()}catch(t){console.warn("AudioContext not supported:",t)}}get muted(){return this.isMuted}setVolume(t,e){this.volumes[t]=e;const n=t==="all"?this.master:this.carBus;this.ctx&&n?.gain.setTargetAtTime(sl(e),this.ctx.currentTime,.03);try{localStorage.setItem(jd,JSON.stringify(this.volumes))}catch{}}preview(){this.chooseCar(this.car,!0)}setupEngine(){if(!this.ctx)return;this.engineBus=this.ctx.createGain(),this.engineBus.gain.value=.62;const t=this.ctx.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=3,t.attack.value=.006,t.release.value=.16,this.engineBus.connect(t).connect(this.carBus),this.engine=new Su(this.ctx,this.car,this.engineBus)}setupRoad(){if(!this.ctx)return;const{ctx:t}=this,e=(o,r,a)=>{const c=t.createBufferSource(),l=t.createBiquadFilter(),u=t.createGain();return c.buffer=Zd(t),c.loop=!0,c.playbackRate.value=a,l.type=o,l.frequency.value=r,u.gain.value=0,c.connect(l).connect(u).connect(this.carBus),c.start(),{filter:l,gain:u}},n=e("lowpass",300,.7),s=e("bandpass",2300,1);this.road={rumble:n.gain,filter:n.filter,grit:s.gain}}hushRoad(){!this.ctx||!this.road||(this.road.rumble.gain.setTargetAtTime(0,this.ctx.currentTime,.08),this.road.grit.gain.setTargetAtTime(0,this.ctx.currentTime,.08))}chooseCar(t,e=!1){e&&this.init();const n=t!==this.car;this.car=t,!(!this.ctx||!this.engineBus)&&((n||!this.engine)&&(this.engine?.stop(),this.engine=new Su(this.ctx,t,this.engineBus)),!(!e||this.isMuted)&&(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.engine.greet()))}setupTireScreech(){if(!this.ctx)return;const t=this.ctx.sampleRate*2,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let o=0;o<t;o++)n[o]=Math.random()*2-1;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1200,this.ctx.currentTime),s.Q.setValueAtTime(3.5,this.ctx.currentTime),this.screechGain=this.ctx.createGain(),this.screechGain.gain.setValueAtTime(0,this.ctx.currentTime),this.screechSource=this.ctx.createBufferSource(),this.screechSource.buffer=e,this.screechSource.loop=!0,this.screechSource.connect(s),s.connect(this.screechGain),this.screechGain.connect(this.carBus),this.screechSource.start()}setupKhoomeiDrone(){if(!this.ctx)return;this.ambientGain=this.ctx.createGain(),this.ambientGain.gain.setValueAtTime(.025,this.ctx.currentTime);const t=this.ctx.createOscillator();t.type="sawtooth",t.frequency.setValueAtTime(65.41,this.ctx.currentTime);const e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(65.41*6,this.ctx.currentTime);const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(392,this.ctx.currentTime),n.Q.setValueAtTime(6,this.ctx.currentTime),t.connect(n),e.connect(n),n.connect(this.ambientGain),this.ambientGain.connect(this.master),t.start(),e.start()}updateEngine(t){if(!(!this.ctx||!this.engine)&&!this.isMuted&&(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.engine.update(t),this.road)){const e=this.ctx.currentTime,n=Math.min(1,t.speedKmh/130);this.road.filter.frequency.setTargetAtTime(160+620*n,e,.1),this.road.rumble.gain.setTargetAtTime(.13*n**.8,e,.1),this.road.grit.gain.setTargetAtTime(.018*n*(.6+.4*Math.sin(e*23)*Math.sin(e*37)),e,.03)}}updateTireSlip(t){if(!this.ctx||!this.screechGain)return;const e=this.ctx.currentTime,n=t>.25?Math.min((t-.25)*.25,.12):0;this.screechGain.gain.setTargetAtTime(this.isMuted?0:n,e,.08)}playPop(){if(!this.ctx||this.isMuted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(30,t+.12),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.12),e.connect(n),n.connect(this.master),e.start(t),e.stop(t+.12)}playCrash(t=1){if(!this.ctx||this.isMuted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(110,e),n.frequency.exponentialRampToValueAtTime(24,e+.28),s.gain.setValueAtTime(Math.min(.45*t,.55),e),s.gain.exponentialRampToValueAtTime(.001,e+.3),n.connect(s),s.connect(this.master),n.start(e),n.stop(e+.3);const o=Math.floor(this.ctx.sampleRate*.24),r=this.ctx.createBuffer(1,o,this.ctx.sampleRate),a=r.getChannelData(0);for(let h=0;h<o;h++)a[h]=(Math.random()*2-1)*(1-h/o);const c=this.ctx.createBufferSource();c.buffer=r;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(750,e);const u=this.ctx.createGain();u.gain.setValueAtTime(Math.min(.32*t,.4),e),u.gain.exponentialRampToValueAtTime(.001,e+.24),c.connect(l),l.connect(u),u.connect(this.master),c.start(e)}playAnimalVoice(t,e=0,n=15){if(!this.ctx||this.isMuted||this.ctx.state!=="running")return;const s=this.ctx.currentTime,o=t==="wolf"||t==="eagle"?6.5:4.2;if(s-(this.lastAnimalSoundAt[t]??-99)<o)return;this.lastAnimalSoundAt[t]=s;const r=Math.max(.08,Math.min(1,1-n/58)),a=this.ctx.createStereoPanner();a.pan.setValueAtTime(Math.max(-.9,Math.min(.9,e)),s),a.connect(this.master);const c=this.ctx.createGain();if(c.connect(a),t==="wolf"){const l=this.ctx.createOscillator(),u=this.ctx.createOscillator(),h=this.ctx.createGain(),d=this.ctx.createBiquadFilter();l.type="triangle",l.frequency.setValueAtTime(240,s),l.frequency.exponentialRampToValueAtTime(380,s+.35),l.frequency.exponentialRampToValueAtTime(310,s+1.15),l.frequency.exponentialRampToValueAtTime(210,s+1.55),u.frequency.setValueAtTime(5.2,s),h.gain.setValueAtTime(9,s),u.connect(h),h.connect(l.frequency),d.type="bandpass",d.frequency.setValueAtTime(580,s),d.Q.setValueAtTime(2.6,s),c.gain.setValueAtTime(.001,s),c.gain.linearRampToValueAtTime(.16*r,s+.28),c.gain.exponentialRampToValueAtTime(.001,s+1.6),l.connect(d),d.connect(c),l.start(s),u.start(s),l.stop(s+1.62),u.stop(s+1.62)}else if(t==="eagle"){const l=this.ctx.createOscillator(),u=this.ctx.createBiquadFilter();l.type="sawtooth",l.frequency.setValueAtTime(1950,s),l.frequency.exponentialRampToValueAtTime(1150,s+.42),u.type="bandpass",u.frequency.setValueAtTime(1750,s),u.Q.setValueAtTime(4,s),c.gain.setValueAtTime(.001,s),c.gain.linearRampToValueAtTime(.11*r,s+.04),c.gain.exponentialRampToValueAtTime(.001,s+.45),l.connect(u),u.connect(c),l.start(s),l.stop(s+.47)}else if(t==="horse"){const l=this.ctx.createOscillator(),u=this.ctx.createOscillator(),h=this.ctx.createGain(),d=this.ctx.createBiquadFilter();l.type="sawtooth",l.frequency.setValueAtTime(520,s),l.frequency.exponentialRampToValueAtTime(760,s+.14),l.frequency.exponentialRampToValueAtTime(340,s+.65),u.frequency.setValueAtTime(17,s),h.gain.setValueAtTime(42,s),u.connect(h),h.connect(l.frequency),d.type="bandpass",d.frequency.setValueAtTime(980,s),d.Q.setValueAtTime(2.2,s),c.gain.setValueAtTime(.001,s),c.gain.linearRampToValueAtTime(.13*r,s+.05),c.gain.exponentialRampToValueAtTime(.001,s+.68),l.connect(d),d.connect(c),l.start(s),u.start(s),l.stop(s+.7),u.stop(s+.7)}else if(t==="yak"||t==="camel"){const l=this.ctx.createOscillator(),u=this.ctx.createBiquadFilter();l.type="sawtooth",l.frequency.setValueAtTime(t==="yak"?92:108,s),l.frequency.exponentialRampToValueAtTime(t==="yak"?68:82,s+.45),u.type="lowpass",u.frequency.setValueAtTime(360,s),c.gain.setValueAtTime(.001,s),c.gain.linearRampToValueAtTime(.16*r,s+.06),c.gain.exponentialRampToValueAtTime(.001,s+.48),l.connect(u),u.connect(c),l.start(s),l.stop(s+.5)}else{const l=this.ctx.createOscillator(),u=this.ctx.createBiquadFilter();l.type="triangle",l.frequency.setValueAtTime(t==="roe_deer"?420:280,s),l.frequency.exponentialRampToValueAtTime(160,s+.22),u.type="bandpass",u.frequency.setValueAtTime(650,s),u.Q.setValueAtTime(1.8,s),c.gain.setValueAtTime(.001,s),c.gain.linearRampToValueAtTime(.14*r,s+.02),c.gain.exponentialRampToValueAtTime(.001,s+.24),l.connect(u),u.connect(c),l.start(s),l.stop(s+.25)}}pauseEngine(){if(!this.ctx)return;const t=this.ctx.currentTime;this.engine?.silence(),this.hushRoad(),this.screechGain&&this.screechGain.gain.setTargetAtTime(0,t,.04)}toggleMute(){if(this.isMuted=!this.isMuted,this.ctx){const t=this.ctx.currentTime;this.ambientGain&&this.ambientGain.gain.setTargetAtTime(this.isMuted?0:.025,t,.04),this.isMuted&&(this.engine?.silence(.04),this.hushRoad()),this.screechGain&&this.isMuted&&this.screechGain.gain.setTargetAtTime(0,t,.04),this.isMuted&&this.ctx.state==="running"?this.ctx.suspend().catch(()=>{}):!this.isMuted&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}return this.isMuted}}const cy=[["all","Общая"],["car","Мотор и дорога"]];class ly{constructor(t,e,n,s){this.sound=t,this.isDriving=n,this.onChange=s,this.panel.className="sound-panel",this.panel.hidden=!0,this.panel.setAttribute("role","group"),this.panel.setAttribute("aria-label","Громкость");for(const[o,r]of cy)this.panel.append(this.row(o,r));this.mute.type="button",this.mute.className="sound-mute",this.mute.addEventListener("click",()=>{t.toggleMute(),this.refresh(),this.mute.blur()}),this.panel.append(this.mute),document.body.append(this.panel);for(const o of e)o?.addEventListener("click",()=>{!this.panel.hidden&&this.opener===o?this.close():this.open(o),o.blur()});document.addEventListener("pointerdown",({target:o})=>{o instanceof Node&&(this.panel.contains(o)||this.opener?.contains(o))||this.close()}),this.refresh()}panel=document.createElement("div");mute=document.createElement("button");opener=null;row(t,e){const n=document.createElement("label"),s=document.createElement("span"),o=document.createElement("output"),r=document.createElement("input");s.textContent=e,Object.assign(r,{type:"range",min:"0",max:"100",step:"5"}),r.value=String(Math.round(this.sound.volumes[t]*100));const a=()=>{o.textContent=`${r.value}%`,r.style.setProperty("--filled",`${r.value}%`)};return r.addEventListener("input",()=>{this.sound.muted&&this.sound.toggleMute(),this.sound.setVolume(t,Number(r.value)/100),a(),this.refresh()}),r.addEventListener("change",()=>{this.isDriving()||this.sound.preview(),r.blur()}),a(),n.append(s,o,r),n}open(t){this.opener=t,this.panel.hidden=!1;const e=t.getBoundingClientRect(),n=e.left+e.width/2-this.panel.offsetWidth/2;this.panel.style.left=`${Math.max(8,Math.min(innerWidth-this.panel.offsetWidth-8,n))}px`,this.panel.style.top=`${e.bottom+8}px`}close(){this.panel.hidden=!0}refresh(){this.mute.textContent=this.sound.muted?"Включить звук":"Выключить звук",this.onChange(this.sound.muted||this.sound.volumes.all===0)}}const Lu="tuva_rally_mongun_best_sec",hy='<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',uy='<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';class dy{constructor(t,e,n,s,o,r,a,c,l,u){this.onStartGame=t,this.onResetGame=e,this.onCycleCamera=n,this.onSelectCar=s,this.onOpenGarage=o,this.onRerollWeather=r,this.onQuickSelectKozhuun=a,this.onBuyBoostUpgrade=c,this.onStationRefuel=l,this.onStationBoostRefill=u,this.minimapCanvas&&(this.minimapCtx=this.minimapCanvas.getContext("2d")),this.overlayRouteCanvas&&(this.overlayRouteCtx=this.overlayRouteCanvas.getContext("2d")),this.fullMapCanvas&&(this.fullMapCtx=this.fullMapCanvas.getContext("2d")),this.bindKeyboard(),this.bindTouch(),this.btnAutoGas?.classList.toggle("is-active",this.autoGas),this.btnAutoGas?.addEventListener("click",()=>{this.autoGas=!this.autoGas,this.btnAutoGas?.classList.toggle("is-active",this.autoGas),this.inputs.throttle=this.autoGas&&!this.touchBrakeHeld||this.manualThrottle?1:0,this.showToast(this.autoGas?"⚡ Авто-газ ВКЛ (рули и жми Дрифт/Тормоз!)":"⚡ Авто-газ ВЫКЛ")}),this.buyBoostUpgradeBtn?.addEventListener("click",()=>this.onBuyBoostUpgrade?.()),this.btnStationFuel?.addEventListener("click",()=>this.onStationRefuel?.()),this.btnStationBoost?.addEventListener("click",()=>this.onStationBoostRefill?.()),document.getElementById("btn-open-shop")?.addEventListener("click",()=>{this.shopModal&&(this.shopModal.style.display="flex")}),document.getElementById("btn-close-shop")?.addEventListener("click",()=>{this.shopModal&&(this.shopModal.style.display="none")}),this.shopModal?.addEventListener("click",h=>{h.target===this.shopModal&&this.shopModal&&(this.shopModal.style.display="none")}),this.bindToolbar(),this.bindOverlay(),this.initCarSelector(),this.refreshBestTimeDisplay(),document.body.classList.add("overlay-open")}timerEl=document.getElementById("hud-timer");progressBarEl=document.getElementById("hud-progress-bar");driftScoreEl=document.getElementById("hud-drift-score");driftMultEl=document.getElementById("hud-drift-mult");speedEl=document.getElementById("hud-speed");gearEl=document.getElementById("hud-gear");rpmBarEl=document.getElementById("hud-rpm-bar");boostBarEl=document.getElementById("hud-boost-bar");boostBadgeEl=document.getElementById("hud-boost-badge");rublesEl=document.getElementById("hud-rubles");overlayRublesEl=document.getElementById("overlay-rubles");shopRublesEl=document.getElementById("shop-rubles");shopModal=document.getElementById("shop-modal");buyBoostUpgradeBtn=document.getElementById("btn-buy-boost-upgrade");toastEl=document.getElementById("hud-toast");toastTimer=null;stationPromptEl=document.getElementById("hud-station-prompt");stationTitleEl=document.getElementById("station-title");btnStationFuel=document.getElementById("btn-station-fuel");btnStationBoost=document.getElementById("btn-station-boost");paceNoteEl=document.getElementById("hud-pacenote");paceIconEl=document.getElementById("hud-pacenote-icon");paceTextEl=document.getElementById("hud-pacenote-text");camBadgeEl=document.getElementById("hud-camera-mode");vehicleTagEl=document.getElementById("hud-vehicle-tag");altitudeEl=document.getElementById("hud-altitude");bestTimeEl=document.getElementById("hud-best-time");healthTextEl=document.getElementById("hud-health-text");healthBarEl=document.getElementById("hud-health-bar");damageFlashTimeout=null;minimapCanvas=document.getElementById("hud-minimap");minimapCtx=null;overlayRouteCanvas=document.getElementById("overlay-route-canvas");overlayRouteCtx=null;fullMapCanvas=document.getElementById("full-map-canvas");fullMapCtx=null;mapModal=document.getElementById("map-modal");tabTuvaBtn=document.getElementById("tab-tuva-map");tabStageBtn=document.getElementById("tab-stage-map");paneTuva=document.getElementById("pane-tuva-map");paneStage=document.getElementById("pane-stage-map");currentStageId="mongun-taiga";minimapBounds={minX:-200,maxX:200,minZ:-360,maxZ:100};minimapPoints=[];drivenPath=[];lastCarX=0;lastCarZ=40;lastCarYaw=0;selectedCarId="uaz";inputs={throttle:0,brake:0,steer:0,handbrake:!1,boost:!1};touchSteerLeft=!1;touchSteerRight=!1;touchBrakeHeld=!1;autoGas=typeof window<"u"&&window.matchMedia?.("(pointer: coarse)").matches===!0;manualThrottle=!1;btnAutoGas=document.getElementById("btn-autogas");formatTime(t){const e=Math.floor(t/60),n=Math.floor(t%60),s=Math.floor(t%1*100);return`${e.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}.${s.toString().padStart(2,"0")}`}refreshBestTimeDisplay(){if(!this.bestTimeEl)return;const t=localStorage.getItem(Lu+"_"+this.currentStageId);if(!t){this.bestTimeEl.innerText="🏆 --:--.--";return}const e=parseFloat(t);Number.isNaN(e)||(this.bestTimeEl.innerText=`🏆 ${this.formatTime(e)}`)}setKozhuunInfo(t,e){this.currentStageId=t.id;const n=document.getElementById("hud-stage-badge"),s=document.getElementById("overlay-hero-pill"),o=document.getElementById("overlay-title"),r=document.getElementById("overlay-desc"),a=document.getElementById("overlay-route-title"),c=document.getElementById("stage-map-subtitle"),l=document.getElementById("overlay-tuva-count"),u=document.getElementById("overlay-unlocked-banner");n&&(n.innerText=`ТЫВА • ${t.nameTyv.toUpperCase()} (${t.elevationText})`),s&&(s.innerText=`РЕСПУБЛИКА ТЫВА • ${t.biomeLabel.toUpperCase()} • ${t.elevationText}`),o&&(o.innerText=t.nameTyv.toUpperCase()),r&&(r.innerText=t.description),a&&(a.innerText=`🗺️ Трасса: ${t.nameTyv}`),c&&(c.innerText=`${t.nameRu} (${t.elevationText}) — топография и путь`),l&&(l.innerText=`${e.unlocked.length}/${ri.length}`),u&&(u.style.display="none"),this.refreshBestTimeDisplay()}setWeatherInfo(t){const e=document.getElementById("hud-weather-badge"),n=document.getElementById("btn-weather-chip");e&&(e.innerText=`${t.icon} ${t.label}`),n&&(n.innerText=`${t.icon} ${t.label} ↻`)}clearInputs(){this.inputs.throttle=0,this.inputs.brake=0,this.inputs.steer=0,this.inputs.handbrake=!1,this.inputs.boost=!1,this.touchSteerLeft=!1,this.touchSteerRight=!1,this.touchBrakeHeld=!1,this.manualThrottle=!1,document.querySelectorAll("#touch-controls .is-pressed").forEach(t=>t.classList.remove("is-pressed"))}bindToolbar(){const t=document.getElementById("pause-modal"),e=n=>{t&&(t.style.display=n?"flex":"none"),n&&this.clearInputs()};document.getElementById("btn-pause")?.addEventListener("click",()=>e(!0)),document.getElementById("btn-resume")?.addEventListener("click",()=>e(!1)),document.getElementById("btn-pause-resume")?.addEventListener("click",()=>e(!1)),t?.addEventListener("click",n=>{n.target===t&&e(!1)}),document.getElementById("btn-cam")?.addEventListener("click",()=>this.onCycleCamera()),document.getElementById("btn-restart")?.addEventListener("click",()=>{e(!1),this.onResetGame()}),document.getElementById("btn-garage")?.addEventListener("click",()=>{e(!1),this.showGarageOverlay()}),document.getElementById("btn-map")?.addEventListener("click",()=>this.toggleMapModal(!0,"tuva")),document.getElementById("btn-open-tuva-map")?.addEventListener("click",()=>this.toggleMapModal(!0,"tuva")),document.getElementById("btn-weather-chip")?.addEventListener("click",()=>this.onRerollWeather?.()),document.getElementById("btn-close-map")?.addEventListener("click",()=>this.toggleMapModal(!1)),this.tabTuvaBtn?.addEventListener("click",()=>this.switchMapTab("tuva")),this.tabStageBtn?.addEventListener("click",()=>this.switchMapTab("stage"))}showSound(t){for(const e of["btn-mute","btn-overlay-mute"]){const n=document.getElementById(e);n&&(n.innerHTML=t?uy:hy,n.classList.toggle("is-muted",t))}}switchMapTab(t){const e=t==="tuva";this.tabTuvaBtn?.classList.toggle("active",e),this.tabStageBtn?.classList.toggle("active",!e),this.paneTuva&&(this.paneTuva.style.display=e?"block":"none"),this.paneStage&&(this.paneStage.style.display=e?"none":"block"),!e&&this.fullMapCanvas&&this.fullMapCtx&&this.drawRouteCanvas(this.fullMapCanvas,this.fullMapCtx,this.lastCarX,this.lastCarZ,this.lastCarYaw,!0)}toggleMapModal(t,e="tuva"){if(!this.mapModal)return;const n=this.mapModal.style.display==="flex",s=t!==void 0?t:!n;this.mapModal.style.display=s?"flex":"none",s&&this.switchMapTab(e)}resetDrivenPath(t,e,n){this.drivenPath=[{x:t,z:e}],this.lastCarX=t,this.lastCarZ=e,this.lastCarYaw=n,this.overlayRouteCanvas&&this.overlayRouteCtx&&this.drawRouteCanvas(this.overlayRouteCanvas,this.overlayRouteCtx,t,e,n,!0)}showGarageOverlay(){document.body.classList.remove("boosting"),this.onOpenGarage();const t=document.getElementById("car-select-screen");t&&(t.style.display="none");const e=document.getElementById("overlay"),n=document.getElementById("overlay-title"),s=document.getElementById("overlay-desc"),o=document.getElementById("overlay-stats"),r=document.getElementById("overlay-unlocked-banner"),a=document.getElementById("btn-start"),c=Bn[this.currentStageId];n&&c&&(n.innerText=c.nameTyv.toUpperCase()),s&&c&&(s.innerText=c.description),o&&(o.style.display="none"),r&&(r.style.display="none"),a&&(a.innerText="СТАРТ (ЭГЕЛЭЭР!)"),e&&(document.body.classList.add("overlay-open"),e.style.display="flex",setTimeout(()=>{e.style.opacity="1"},10)),this.overlayRouteCanvas&&this.overlayRouteCtx&&this.drawRouteCanvas(this.overlayRouteCanvas,this.overlayRouteCtx,this.lastCarX,this.lastCarZ,this.lastCarYaw,!0)}hideOverlayAndStart(){const t=document.getElementById("overlay");t&&(document.body.classList.remove("overlay-open"),t.style.opacity="0",setTimeout(()=>{t.style.display="none"},280))}initCarSelector(){const t=document.getElementById("btn-car-prev"),e=document.getElementById("btn-car-next"),n=document.getElementById("car-carousel-dots"),s=()=>{if(n){n.innerHTML="";for(const u of er){const h=document.createElement("span");h.className=`car-dot${u.id===this.selectedCarId?" active":""}`,n.appendChild(h)}}},o=()=>{const u=xo[this.selectedCarId],h=document.getElementById("spec-car-name"),d=document.getElementById("spec-car-drive"),f=document.getElementById("spec-car-desc"),g=document.getElementById("spec-bar-speed"),v=document.getElementById("spec-bar-accel"),p=document.getElementById("spec-bar-grip"),m=document.getElementById("spec-bar-drift");h&&(h.innerText=u.name),d&&(d.innerText=u.drivetrain),f&&(f.innerText=u.description),g&&(g.style.width=`${u.statSpeed}%`),v&&(v.style.width=`${u.statAccel}%`),p&&(p.style.width=`${u.statHandling}%`),m&&(m.style.width=`${u.statDrift}%`),this.vehicleTagEl&&(this.vehicleTagEl.innerText=u.tag);const y=document.getElementById("overlay-selected-car-short");y&&(y.innerText=u.name.split(" «")[0])},r=u=>{const d=(er.findIndex(f=>f.id===this.selectedCarId)+u+er.length)%er.length;this.selectedCarId=er[d].id,this.onSelectCar(this.selectedCarId),s(),o()};t?.addEventListener("click",()=>r(-1)),e?.addEventListener("click",()=>r(1));const a=document.getElementById("overlay"),c=document.getElementById("car-select-screen");document.getElementById("btn-open-car-select")?.addEventListener("click",()=>{a&&(a.style.display="none"),c&&(c.style.display="flex")}),document.getElementById("btn-car-back")?.addEventListener("click",()=>{c&&(c.style.display="none"),a&&(a.style.display="flex")}),document.getElementById("btn-car-confirm")?.addEventListener("click",()=>{c&&(c.style.display="none"),this.hideOverlayAndStart(),this.onStartGame()});const l=document.querySelectorAll(".vstat-col");l.forEach(u=>{u.addEventListener("click",()=>{const h=u.classList.contains("is-tip-open");l.forEach(d=>d.classList.remove("is-tip-open")),h||u.classList.add("is-tip-open")})}),s(),o()}setMinimapTrack(t){if(this.minimapPoints=t,t.length===0)return;let e=1/0,n=-1/0,s=1/0,o=-1/0;for(const a of t)a.x<e&&(e=a.x),a.x>n&&(n=a.x),a.z<s&&(s=a.z),a.z>o&&(o=a.z);const r=28;this.minimapBounds={minX:e-r,maxX:n+r,minZ:s-r,maxZ:o+r},t.length>0&&this.drivenPath.length===0&&(this.lastCarX=t[0].x,this.lastCarZ=t[0].z),this.overlayRouteCanvas&&this.overlayRouteCtx&&this.drawRouteCanvas(this.overlayRouteCanvas,this.overlayRouteCtx,this.lastCarX,this.lastCarZ,this.lastCarYaw,!0)}setCameraModeLabel(t){this.camBadgeEl&&(this.camBadgeEl.innerText=t)}bindKeyboard(){window.addEventListener("keydown",t=>{switch(t.code){case"KeyW":case"ArrowUp":this.inputs.throttle=1;break;case"KeyS":case"ArrowDown":this.inputs.brake=1;break;case"KeyA":case"ArrowLeft":this.inputs.steer=-1;break;case"KeyD":case"ArrowRight":this.inputs.steer=1;break;case"Space":this.inputs.handbrake=!0,t.preventDefault();break;case"ShiftLeft":case"ShiftRight":this.inputs.boost=!0;break;case"KeyC":this.onCycleCamera();break;case"KeyM":this.toggleMapModal();break;case"KeyR":this.onResetGame();break;case"Escape":this.showGarageOverlay();break;case"Digit1":case"Numpad1":this.stationPromptEl&&this.stationPromptEl.style.display!=="none"&&this.onStationRefuel?.();break;case"Digit2":case"Numpad2":this.stationPromptEl&&this.stationPromptEl.style.display!=="none"&&this.onStationBoostRefill?.();break}}),window.addEventListener("keyup",t=>{switch(t.code){case"KeyW":case"ArrowUp":this.inputs.throttle=0;break;case"KeyS":case"ArrowDown":this.inputs.brake=0;break;case"KeyA":case"ArrowLeft":this.inputs.steer<0&&(this.inputs.steer=0);break;case"KeyD":case"ArrowRight":this.inputs.steer>0&&(this.inputs.steer=0);break;case"Space":this.inputs.handbrake=!1;break;case"ShiftLeft":case"ShiftRight":this.inputs.boost=!1;break}})}bindTouch(){const t=document.getElementById("touch-controls");if(!t)return;const e=[{id:"touch-left",el:document.getElementById("touch-left"),pad:10,apply:r=>{this.touchSteerLeft=r}},{id:"touch-right",el:document.getElementById("touch-right"),pad:10,apply:r=>{this.touchSteerRight=r}},{id:"touch-gas",el:document.getElementById("touch-gas"),pad:8,apply:r=>{this.manualThrottle=r}},{id:"touch-brake",el:document.getElementById("touch-brake"),pad:8,apply:r=>{this.touchBrakeHeld=r}},{id:"touch-boost",el:document.getElementById("touch-boost"),pad:8,apply:r=>{this.inputs.boost=r}}],n=()=>{this.updateTouchSteer();const r=this.touchSteerLeft!==this.touchSteerRight;this.touchBrakeHeld?r&&(this.manualThrottle||this.autoGas)?(this.inputs.handbrake=!0,this.inputs.brake=.35):(this.inputs.handbrake=!1,this.inputs.brake=1):(this.inputs.handbrake=!1,this.inputs.brake=0);const a=this.manualThrottle||this.autoGas&&!this.touchBrakeHeld;this.inputs.throttle=a?1:0},s=r=>{const a=new Set;for(let c=0;c<r.length;c++){const l=r[c];for(const u of e){if(!u.el)continue;const h=u.el.getBoundingClientRect();l.clientX>=h.left-u.pad&&l.clientX<=h.right+u.pad&&l.clientY>=h.top-u.pad&&l.clientY<=h.bottom+u.pad&&a.add(u.id)}}for(const c of e){const l=a.has(c.id);c.el?.classList.toggle("is-pressed",l),c.apply(l)}n()},o=r=>{r.target instanceof Element&&r.target.closest("#btn-autogas")||(r.cancelable&&r.preventDefault(),s(r.touches))};t.addEventListener("touchstart",o,{passive:!1}),t.addEventListener("touchmove",o,{passive:!1}),t.addEventListener("touchend",o,{passive:!1}),t.addEventListener("touchcancel",o,{passive:!1});for(const r of e){if(!r.el)continue;r.el.addEventListener("mousedown",()=>{r.el?.classList.add("is-pressed"),r.apply(!0),n()});const a=()=>{r.el?.classList.remove("is-pressed"),r.apply(!1),n()};r.el.addEventListener("mouseup",a),r.el.addEventListener("mouseleave",a)}}updateTouchSteer(){this.touchSteerLeft&&!this.touchSteerRight?this.inputs.steer=-1:this.touchSteerRight&&!this.touchSteerLeft?this.inputs.steer=1:this.inputs.steer=0}bindOverlay(){const t=document.getElementById("btn-start"),e=document.getElementById("overlay");t&&e&&t.addEventListener("click",()=>{document.body.classList.remove("overlay-open"),e.style.opacity="0",setTimeout(()=>{e.style.display="none"},280),this.onStartGame()})}showFinish(t,e,n=[],s=1){const o=document.getElementById("overlay"),r=document.getElementById("overlay-title"),a=document.getElementById("overlay-desc"),c=document.getElementById("overlay-stats"),l=document.getElementById("stat-time"),u=document.getElementById("stat-drift"),h=document.getElementById("stat-best"),d=document.getElementById("overlay-unlocked-banner"),f=document.getElementById("overlay-tuva-count"),g=document.getElementById("btn-start"),v=Lu+"_"+this.currentStageId,p=t.split(/[:.]/),m=parseInt(p[0],10)*60+parseInt(p[1],10)+parseInt(p[2],10)/100,y=localStorage.getItem(v),M=y?parseFloat(y):1/0;m>0&&m<M&&localStorage.setItem(v,m.toFixed(2)),this.refreshBestTimeDisplay();const x=localStorage.getItem(v);h&&x&&(h.innerText=this.formatTime(parseFloat(x))),f&&(f.innerText=`${s}/${ri.length}`);const b=Bn[this.currentStageId];if(d)if(d.innerHTML="",n.length>0){const w=document.createElement("div");w.className="unlocked-title",w.innerText=`🔓 ОТКРЫТЫ НОВЫЕ КОЖУУНЫ (${n.length}):`,d.appendChild(w);const L=document.createElement("div");L.className="unlocked-cards-grid";for(const E of n){const _=Bn[E];if(!_)continue;const S=sc(_),C=document.createElement("button");C.type="button",C.className="unlocked-k-card",C.innerHTML=`
            <div class="unlocked-k-top">
              <strong>${_.nameTyv}</strong>
              <span class="unlocked-k-go">▶ Поехать</span>
            </div>
            <div class="unlocked-k-meta">${_.biomeLabel} • ${S.landmarkName}</div>
          `,C.addEventListener("click",()=>{this.onQuickSelectKozhuun?.(_)}),L.appendChild(C)}d.appendChild(L),d.style.display="block"}else if(b&&b.neighbors.length>0){const w=document.createElement("div");w.className="unlocked-title",w.innerText="🧭 СОСЕДНИЕ КОЖУУНЫ (ПРОДОЛЖИТЬ ПУТЬ):",d.appendChild(w);const L=document.createElement("div");L.className="unlocked-nb-row";for(const E of b.neighbors){const _=Bn[E];if(!_)continue;const S=document.createElement("button");S.type="button",S.className="unlocked-nb-btn",S.innerText=`▶ ${_.nameTyv}`,S.addEventListener("click",()=>{this.onQuickSelectKozhuun?.(_)}),L.appendChild(S)}d.appendChild(L),d.style.display="block"}else d.style.display="none";r.innerText="ЭТАП ПРОЙДЕН! (ЭРТКЕН!)",a.innerText=b?`Вы покорили спецучасток «${b.nameTyv}» у священного Оваа!`:"Вы покорили спецучасток у священного Оваа!",c.style.display="flex",l.innerText=t,u.innerText=`${e}`,g.innerText="ЕЩЁ ЗАЕЗД (КАТАП ОЙНААР)",document.body.classList.remove("boosting"),document.body.classList.add("overlay-open"),o.style.display="flex",setTimeout(()=>{o.style.opacity="1"},10),this.overlayRouteCanvas&&this.overlayRouteCtx&&this.drawRouteCanvas(this.overlayRouteCanvas,this.overlayRouteCtx,this.lastCarX,this.lastCarZ,this.lastCarYaw,!0)}triggerDamageFlash(){document.body.classList.add("damaged"),this.damageFlashTimeout!==null&&window.clearTimeout(this.damageFlashTimeout),this.damageFlashTimeout=window.setTimeout(()=>{document.body.classList.remove("damaged")},240)}update(t,e,n,s,o,r,a,c,l,u,h,d,f,g,v,p,m=1){this.lastCarX=u,this.lastCarZ=h,this.lastCarYaw=d;const y=this.drivenPath[this.drivenPath.length-1];if((!y||(u-y.x)*(u-y.x)+(h-y.z)*(h-y.z)>9)&&this.drivenPath.push({x:u,z:h}),this.healthTextEl&&this.healthBarEl){const M=Math.max(0,Math.round(p));this.healthTextEl.innerText=`🛡️ ${M}%`,this.healthBarEl.style.width=`${M}%`;const x=M>60?"#4ade80":M>30?"#facc15":"#ef4444";this.healthTextEl.style.color=x,this.healthBarEl.style.backgroundColor=x}if(this.altitudeEl&&(this.altitudeEl.innerText=`🏔️ ${f} м`),this.speedEl.innerText=Math.round(t).toString(),this.gearEl.innerText=e.toString(),this.rpmBarEl.style.width=`${Math.round(n*100)}%`,this.boostBarEl){const M=Math.min(100,Math.round(g/Math.max(1,m)*100));this.boostBarEl.style.width=`${M}%`}this.boostBadgeEl&&(this.boostBadgeEl.innerText=`⚡×${Math.round(m)}`),document.body.classList.toggle("boosting",v),this.timerEl.innerText=this.formatTime(s),this.progressBarEl.style.width=`${Math.round(o*100)}%`,this.driftScoreEl.innerText=r.toString(),c?(this.driftMultEl.style.color="#ffd700",this.driftMultEl.innerText=`🔥 ×${a.toFixed(1)} ДРИФТ!`):(this.driftMultEl.style.color="#fbbf24",this.driftMultEl.innerText="×1.0 БОНУС"),this.paceNoteEl&&this.paceIconEl&&this.paceTextEl&&(this.paceIconEl.innerText=l.icon,this.paceTextEl.innerText=l.text,this.paceNoteEl.dataset.severity=l.severity),this.drawMinimap(u,h,d)}drawMinimap(t,e,n){!this.minimapCtx||!this.minimapCanvas||(this.drawRouteCanvas(this.minimapCanvas,this.minimapCtx,t,e,n,!1),this.mapModal&&this.mapModal.style.display==="flex"&&this.fullMapCanvas&&this.fullMapCtx&&this.drawRouteCanvas(this.fullMapCanvas,this.fullMapCtx,t,e,n,!0))}drawRouteCanvas(t,e,n,s,o,r){if(this.minimapPoints.length<2)return;const a=t.width,c=t.height,{minX:l,maxX:u,minZ:h,maxZ:d}=this.minimapBounds,f=Math.max(1,u-l),g=Math.max(1,d-h),v=r?22:8,p=Math.min((a-v*2)/f,(c-v*2)/g),m=(a-f*p)*.5,y=(c-g*p)*.5,M=(D,z)=>[m+(D-l)*p,y+(z-h)*p];if(e.clearRect(0,0,a,c),r){e.strokeStyle="rgba(148, 163, 184, 0.08)",e.lineWidth=1;for(let D=40;D<a;D+=40)e.beginPath(),e.moveTo(D,0),e.lineTo(D,c),e.stroke();for(let D=40;D<c;D+=40)e.beginPath(),e.moveTo(0,D),e.lineTo(a,D),e.stroke()}e.beginPath();for(let D=0;D<this.minimapPoints.length;D++){const[z,U]=M(this.minimapPoints[D].x,this.minimapPoints[D].z);D===0?e.moveTo(z,U):e.lineTo(z,U)}if(e.strokeStyle="rgba(255, 255, 255, 0.25)",e.lineWidth=r?7:4.5,e.lineCap="round",e.lineJoin="round",e.stroke(),e.strokeStyle="rgba(125, 211, 252, 0.85)",e.lineWidth=r?3:1.8,e.stroke(),this.drivenPath.length>1){e.beginPath();for(let D=0;D<this.drivenPath.length;D++){const[z,U]=M(this.drivenPath[D].x,this.drivenPath[D].z);D===0?e.moveTo(z,U):e.lineTo(z,U)}e.strokeStyle="#ffd700",e.lineWidth=r?3.2:2.2,e.lineCap="round",e.lineJoin="round",e.stroke()}const[x,b]=M(this.minimapPoints[0].x,this.minimapPoints[0].z);e.fillStyle="#4ade80",e.beginPath(),e.arc(x,b,r?5:3.2,0,Math.PI*2),e.fill();const w=this.minimapPoints[this.minimapPoints.length-1],[L,E]=M(w.x,w.z);e.fillStyle="#ef4444",e.beginPath(),e.arc(L,E,r?5:3.2,0,Math.PI*2),e.fill(),r&&(e.font="bold 11px sans-serif",e.fillStyle="#86efac",e.fillText("СТАРТ",x+8,b+4),e.fillStyle="#fca5a5",e.fillText("ФИНИШ (ОВАА)",L+8,E+4));const[_,S]=M(n,s);e.save(),e.translate(_,S),e.rotate(-o);const C=r?8:5.5;e.beginPath(),e.moveTo(0,-C),e.lineTo(C*.72,C*.75),e.lineTo(0,C*.35),e.lineTo(-C*.72,C*.75),e.closePath(),e.fillStyle="#ffd700",e.fill(),e.lineWidth=1.5,e.strokeStyle="#0f172a",e.stroke(),e.restore()}updateEconomy(t,e){const n=`${t.toLocaleString("ru-RU")} ₽`;if(this.rublesEl&&(this.rublesEl.innerText=`💰 ${n}`),this.overlayRublesEl&&(this.overlayRublesEl.innerText=`💰 ${n}`),this.shopRublesEl&&(this.shopRublesEl.innerText=`💰 ${n}`),this.buyBoostUpgradeBtn)if(e>=3)this.buyBoostUpgradeBtn.disabled=!0,this.buyBoostUpgradeBtn.innerText="⚡ Запас Нитро: МАКС (×3) ✓";else{const s=e+1,o=s===2?1800:3200;this.buyBoostUpgradeBtn.disabled=t<o,this.buyBoostUpgradeBtn.innerText=`⚡ Купить запас Нитро ×${s} • ${o.toLocaleString("ru-RU")} ₽`}}showToast(t){this.toastEl&&(this.toastEl.innerText=t,this.toastEl.style.display="block",this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl&&(this.toastEl.style.display="none")},2400))}setStationPrompt(t,e,n){if(this.stationPromptEl){if(!t){this.stationPromptEl.style.display="none";return}if(this.stationPromptEl.style.display="flex",this.stationTitleEl&&(this.stationTitleEl.innerText=`${t.kind==="azs"?"⛽":"⚡"} ${t.name}`),this.btnStationFuel&&(this.btnStationFuel.innerHTML='<kbd class="station-kbd">1</kbd> ⚡ Пополнить Нитро (300 ₽)',this.btnStationFuel.disabled=e<300),this.btnStationBoost)if(n>=3)this.btnStationBoost.innerHTML="⚡ Нитро ×3 (МАКС) ✓",this.btnStationBoost.disabled=!0;else{const s=n+1,o=s===2?1800:3200;this.btnStationBoost.innerHTML=`<kbd class="station-kbd">2</kbd> ⚡ Запас ×${s} (${o.toLocaleString("ru-RU")} ₽)`,this.btnStationBoost.disabled=e<o}}}}const Tu={x:392.7,y:237.8},so={erzin:{cx:500,cy:396,d:"M 399.6 402.4 L 408.4 402.1 L 406.6 397.4 L 413.9 385.3 L 422.0 378.1 L 421.7 376.3 L 429.5 365.8 L 437.9 363.8 L 441.6 361.3 L 441.5 359.8 L 446.9 358.0 L 448.7 360.9 L 453.7 360.8 L 455.7 365.0 L 458.2 365.3 L 460.6 363.9 L 460.7 358.7 L 462.7 355.5 L 466.1 355.5 L 467.2 350.9 L 471.5 352.6 L 476.7 350.9 L 484.7 352.1 L 491.0 350.0 L 493.7 351.4 L 495.7 350.1 L 506.0 357.1 L 508.5 354.5 L 511.5 355.6 L 517.1 353.0 L 516.1 348.8 L 519.0 347.5 L 522.9 350.6 L 526.4 349.7 L 528.5 352.1 L 530.4 363.9 L 541.7 376.9 L 549.9 380.8 L 551.7 380.3 L 551.1 382.1 L 553.2 385.6 L 556.9 386.3 L 562.2 390.4 L 563.7 394.3 L 560.6 399.0 L 561.1 402.1 L 568.0 403.9 L 568.7 407.4 L 574.5 407.5 L 582.1 415.6 L 592.6 417.9 L 595.4 424.5 L 602.0 426.5 L 602.0 432.2 L 596.7 437.5 L 587.2 440.8 L 585.0 443.6 L 578.7 444.6 L 572.1 439.5 L 571.4 436.7 L 564.4 435.2 L 562.2 428.5 L 553.6 428.4 L 545.6 425.0 L 537.9 431.0 L 533.9 423.6 L 531.9 423.1 L 525.0 430.7 L 520.1 426.4 L 519.9 423.6 L 517.9 423.6 L 514.9 419.8 L 506.6 418.9 L 502.2 416.1 L 498.2 417.5 L 496.0 420.6 L 491.2 417.9 L 491.1 414.5 L 487.5 412.3 L 482.2 414.0 L 481.4 417.0 L 483.5 421.3 L 475.2 421.3 L 469.6 423.0 L 465.9 428.4 L 460.0 421.7 L 436.5 421.1 L 433.2 419.8 L 429.5 411.9 L 416.5 411.0 L 405.0 413.3 L 399.6 402.4 Z"},kyzyl:{cx:412,cy:224,d:"M 321.1 229.8 L 322.5 224.9 L 325.7 226.5 L 330.6 223.6 L 333.1 227.1 L 331.2 229.3 L 332.6 231.0 L 339.7 231.0 L 337.6 228.3 L 343.4 226.0 L 344.2 226.5 L 342.5 228.5 L 347.4 227.4 L 346.4 224.8 L 348.5 223.9 L 348.1 222.0 L 350.9 222.6 L 353.0 225.1 L 358.6 218.8 L 376.6 220.3 L 381.5 230.9 L 386.5 234.4 L 382.7 238.3 L 383.7 239.8 L 385.6 238.6 L 388.6 240.4 L 388.1 243.8 L 385.6 245.5 L 393.6 251.3 L 393.5 246.5 L 395.9 246.0 L 392.7 240.5 L 398.9 240.1 L 401.2 234.8 L 407.2 235.3 L 395.0 232.3 L 397.1 221.6 L 394.6 217.1 L 392.7 216.6 L 394.2 214.1 L 391.5 211.0 L 393.0 208.5 L 397.1 207.0 L 397.7 201.9 L 396.6 200.5 L 394.7 201.9 L 391.6 201.1 L 392.6 200.1 L 391.5 197.8 L 388.5 197.1 L 390.0 192.3 L 388.1 189.8 L 392.5 185.9 L 395.5 185.6 L 395.9 182.5 L 398.6 182.4 L 399.5 178.9 L 404.2 173.4 L 404.1 169.3 L 400.5 168.8 L 404.1 167.8 L 405.5 169.4 L 407.2 168.1 L 406.6 170.0 L 408.0 170.0 L 411.9 166.3 L 412.4 162.8 L 411.1 161.3 L 414.5 160.4 L 415.1 154.8 L 416.6 153.6 L 418.5 155.1 L 423.1 152.3 L 424.1 159.1 L 429.7 163.5 L 428.9 166.6 L 432.5 172.1 L 430.7 174.5 L 440.1 177.3 L 458.7 173.9 L 461.1 177.4 L 473.9 179.9 L 475.2 182.9 L 483.6 185.6 L 490.2 190.9 L 494.4 198.4 L 494.4 199.8 L 488.1 201.3 L 487.0 202.8 L 484.5 201.0 L 481.0 203.0 L 474.1 199.8 L 472.9 203.3 L 464.2 202.5 L 460.7 205.4 L 459.0 204.5 L 460.2 209.3 L 458.9 213.5 L 455.1 213.5 L 452.5 218.3 L 439.4 216.8 L 435.1 217.9 L 434.4 219.9 L 432.1 220.6 L 417.1 221.1 L 407.5 227.1 L 410.2 231.0 L 410.1 236.0 L 413.2 236.9 L 416.7 240.6 L 413.9 247.6 L 415.0 250.1 L 421.0 257.4 L 431.1 264.4 L 430.6 265.8 L 433.6 270.3 L 442.5 275.6 L 442.4 278.4 L 439.9 279.9 L 441.0 280.5 L 440.2 287.6 L 433.6 291.0 L 432.9 295.3 L 431.1 294.2 L 427.7 296.3 L 424.9 293.3 L 420.5 291.9 L 422.0 282.8 L 414.5 279.9 L 413.7 277.5 L 409.6 275.1 L 407.6 264.6 L 396.9 260.9 L 393.0 257.5 L 387.4 246.9 L 380.4 249.4 L 380.5 255.9 L 374.9 257.0 L 371.2 253.9 L 368.4 253.4 L 362.0 255.3 L 357.6 254.9 L 358.5 252.1 L 356.7 249.8 L 348.1 248.5 L 348.0 249.5 L 352.2 249.8 L 347.7 250.5 L 343.0 254.1 L 341.0 258.1 L 335.0 260.0 L 332.9 250.4 L 329.2 250.3 L 325.0 246.8 L 321.5 246.6 L 321.2 245.1 L 324.0 244.1 L 324.4 239.0 L 321.1 229.8 Z"},"piy-khem":{cx:372,cy:174,d:"M 291.2 219.9 L 292.1 216.0 L 295.6 212.1 L 299.2 212.4 L 303.5 210.0 L 308.2 201.5 L 311.0 199.4 L 314.2 199.1 L 315.4 195.3 L 320.0 190.0 L 326.4 188.6 L 329.7 184.9 L 336.9 185.1 L 337.7 182.9 L 342.4 181.6 L 343.4 170.3 L 349.2 162.4 L 348.4 157.6 L 349.4 154.9 L 352.0 154.9 L 353.7 149.1 L 362.1 141.0 L 362.5 138.8 L 360.9 137.5 L 371.6 129.8 L 370.9 124.4 L 374.0 122.4 L 373.5 119.4 L 375.2 116.1 L 374.1 114.1 L 380.9 110.6 L 384.4 107.0 L 388.2 107.3 L 391.2 105.3 L 397.5 107.6 L 396.6 112.0 L 397.7 112.9 L 404.7 109.5 L 412.1 109.1 L 415.0 112.3 L 416.9 117.6 L 417.5 126.4 L 419.0 125.6 L 422.5 127.9 L 430.2 128.5 L 431.1 135.8 L 436.6 143.1 L 436.4 146.0 L 432.5 147.9 L 430.7 150.8 L 429.5 149.5 L 424.7 151.0 L 418.5 155.1 L 416.0 153.8 L 414.5 160.4 L 411.1 161.3 L 412.4 162.8 L 411.6 166.6 L 407.0 170.4 L 407.2 168.1 L 405.5 169.4 L 404.1 167.8 L 401.0 168.3 L 401.2 169.4 L 404.1 169.3 L 404.2 173.4 L 399.5 178.9 L 398.6 182.4 L 395.9 182.5 L 395.5 185.6 L 392.9 185.6 L 388.1 189.8 L 390.0 192.3 L 388.5 197.1 L 391.5 197.8 L 391.9 201.4 L 394.7 201.9 L 396.7 200.5 L 397.7 202.1 L 397.0 207.1 L 393.0 208.5 L 391.5 210.6 L 394.2 214.1 L 392.7 216.6 L 394.6 217.1 L 397.2 222.8 L 394.0 223.3 L 392.1 231.6 L 386.1 234.6 L 384.6 233.8 L 379.7 228.0 L 380.2 226.5 L 376.6 220.3 L 372.5 219.1 L 363.9 220.1 L 358.6 218.8 L 353.0 225.1 L 350.9 222.6 L 348.1 222.0 L 348.4 219.9 L 346.9 218.9 L 342.4 222.3 L 340.1 222.0 L 337.1 216.1 L 337.7 214.9 L 335.9 213.5 L 333.7 215.5 L 327.1 217.4 L 326.6 219.8 L 322.7 219.8 L 318.5 222.0 L 316.1 220.6 L 315.9 217.9 L 311.2 215.4 L 305.4 220.5 L 303.6 219.1 L 296.0 222.0 L 291.2 219.9 Z"},"sut-khol":{cx:161,cy:232,d:"M 100.4 207.3 L 110.2 196.5 L 109.1 187.3 L 115.6 186.1 L 116.4 184.4 L 119.2 185.0 L 122.8 181.6 L 128.5 184.0 L 132.0 182.1 L 136.6 189.4 L 141.6 193.1 L 147.0 193.5 L 149.5 195.6 L 150.0 201.6 L 153.9 206.5 L 155.1 213.4 L 170.8 208.3 L 177.1 214.1 L 181.4 214.4 L 183.1 216.4 L 184.1 214.3 L 196.6 214.8 L 201.2 212.9 L 214.9 217.5 L 219.2 215.3 L 221.5 218.3 L 224.1 217.4 L 225.9 218.8 L 227.5 231.0 L 225.5 232.4 L 225.0 229.3 L 223.0 228.1 L 220.6 229.3 L 217.0 224.8 L 210.7 221.3 L 206.4 221.4 L 204.6 226.3 L 204.6 233.0 L 211.4 242.4 L 207.9 245.9 L 205.6 245.4 L 199.0 249.1 L 198.6 254.4 L 194.1 256.8 L 193.0 263.1 L 189.7 265.4 L 190.6 275.0 L 189.2 276.8 L 181.9 275.9 L 179.0 277.6 L 177.9 280.9 L 175.6 281.0 L 171.9 277.3 L 167.5 277.6 L 157.6 283.0 L 155.8 279.8 L 152.6 279.1 L 150.6 281.0 L 147.7 278.8 L 148.0 276.6 L 140.2 266.1 L 137.5 255.4 L 135.2 253.5 L 131.8 244.9 L 126.5 243.0 L 126.7 236.1 L 129.2 233.5 L 129.9 228.6 L 122.1 223.3 L 119.0 223.4 L 113.0 226.4 L 112.1 228.3 L 108.6 228.4 L 105.0 222.5 L 103.7 210.0 L 101.6 210.0 L 100.4 207.3 Z"},"tes-khem":{cx:395,cy:348,d:"M 314.7 322.7 L 315.5 318.9 L 320.7 314.6 L 326.4 316.4 L 330.4 314.0 L 332.5 314.8 L 334.1 317.9 L 340.4 319.7 L 342.6 323.1 L 347.9 321.8 L 354.2 322.4 L 355.7 323.8 L 360.6 322.7 L 364.4 325.6 L 371.5 326.9 L 379.4 324.0 L 381.1 315.9 L 380.0 312.4 L 383.7 309.8 L 385.1 311.4 L 390.6 311.6 L 391.7 315.1 L 393.4 315.5 L 393.9 318.1 L 391.7 321.5 L 400.9 321.9 L 401.1 323.6 L 404.4 324.6 L 406.1 323.5 L 407.2 325.0 L 409.2 320.8 L 412.1 319.7 L 418.2 329.6 L 425.1 329.9 L 427.4 332.9 L 433.5 334.4 L 433.9 335.8 L 439.9 335.4 L 440.6 338.5 L 443.0 340.1 L 445.9 336.9 L 445.0 333.0 L 447.2 331.5 L 455.6 334.5 L 460.4 332.6 L 462.2 335.6 L 467.7 336.8 L 469.2 338.9 L 468.4 343.4 L 470.0 344.1 L 471.5 348.6 L 467.2 350.9 L 466.1 355.5 L 462.7 355.5 L 462.6 357.5 L 460.9 358.4 L 460.6 363.9 L 458.6 365.1 L 455.7 365.0 L 453.7 360.8 L 449.5 361.4 L 446.9 358.0 L 441.5 359.8 L 441.6 361.3 L 434.9 365.1 L 429.5 365.8 L 421.7 376.3 L 422.0 378.1 L 413.9 385.3 L 406.6 397.4 L 408.4 402.1 L 399.6 402.4 L 398.4 398.5 L 395.6 395.6 L 392.2 395.3 L 390.2 392.5 L 387.2 362.4 L 383.5 355.0 L 379.5 353.1 L 365.5 352.4 L 360.9 354.6 L 357.2 353.4 L 344.6 354.6 L 340.5 352.5 L 333.4 353.6 L 332.6 351.1 L 324.5 349.3 L 315.6 341.6 L 318.9 342.4 L 323.7 340.6 L 322.5 337.3 L 319.6 335.4 L 320.2 332.8 L 314.7 322.7 Z"},tandinskiy:{cx:406,cy:294,d:"M 339.1 258.8 L 347.7 250.5 L 352.2 249.8 L 348.0 249.5 L 348.1 248.5 L 356.7 249.8 L 358.5 252.1 L 357.6 254.9 L 362.0 255.3 L 368.4 253.4 L 371.2 253.9 L 374.9 257.0 L 380.5 255.9 L 380.4 249.4 L 387.4 246.9 L 393.0 257.5 L 396.9 260.9 L 407.6 264.6 L 409.6 275.1 L 413.7 277.5 L 414.5 279.9 L 422.0 282.8 L 420.7 292.3 L 424.9 293.3 L 427.7 296.3 L 431.1 294.2 L 432.9 295.3 L 432.6 292.6 L 434.7 290.5 L 441.7 294.2 L 449.4 301.5 L 452.2 307.5 L 455.2 308.5 L 456.7 315.8 L 459.5 319.6 L 461.1 327.9 L 460.4 332.6 L 455.6 334.5 L 447.2 331.5 L 445.0 333.0 L 445.1 338.8 L 442.9 340.1 L 440.6 338.5 L 439.9 335.4 L 433.9 335.8 L 433.5 334.4 L 427.4 332.9 L 425.1 329.9 L 418.2 329.6 L 412.1 319.7 L 409.2 320.8 L 407.2 325.0 L 405.7 323.4 L 404.4 324.6 L 400.9 323.5 L 400.9 321.9 L 391.7 321.5 L 393.9 318.1 L 393.4 315.5 L 391.7 315.1 L 390.6 311.6 L 384.1 311.0 L 383.1 309.1 L 377.4 306.2 L 375.6 296.8 L 373.1 295.7 L 371.5 290.0 L 367.4 283.4 L 365.7 283.3 L 365.6 278.1 L 362.1 277.0 L 363.1 273.2 L 366.9 269.0 L 351.7 258.4 L 341.6 263.4 L 339.1 258.8 Z"},"mongun-taiga":{cx:98,cy:386,d:"M 53.9 395.0 L 55.5 394.0 L 56.2 388.7 L 59.2 386.6 L 60.4 383.6 L 58.5 383.5 L 58.6 381.0 L 66.4 378.2 L 65.2 374.4 L 66.7 368.0 L 72.5 371.4 L 74.0 377.1 L 76.7 377.6 L 77.2 376.1 L 80.2 376.1 L 82.1 373.4 L 85.5 372.2 L 87.6 373.3 L 90.7 367.0 L 89.2 363.8 L 89.9 361.3 L 93.4 363.0 L 96.7 360.9 L 98.6 364.1 L 102.5 364.4 L 107.4 362.4 L 108.5 359.9 L 114.5 358.0 L 116.9 356.1 L 117.1 353.6 L 121.5 351.0 L 129.5 352.5 L 133.4 351.4 L 135.0 342.2 L 137.4 341.9 L 137.8 343.9 L 140.9 345.6 L 142.7 349.5 L 142.6 359.6 L 147.2 361.7 L 148.5 364.9 L 143.9 378.0 L 144.2 381.4 L 147.1 383.5 L 148.1 391.1 L 144.0 394.4 L 138.1 391.1 L 133.1 392.0 L 131.1 395.3 L 125.4 396.6 L 118.5 405.4 L 110.6 405.6 L 104.1 407.9 L 99.7 411.4 L 101.4 417.2 L 98.0 420.2 L 91.5 422.4 L 81.1 422.6 L 72.6 426.8 L 74.8 420.4 L 73.0 418.6 L 72.9 415.7 L 69.4 415.6 L 68.1 413.0 L 68.8 410.1 L 72.6 408.2 L 72.0 405.8 L 67.3 404.5 L 68.2 397.5 L 62.6 395.4 L 60.1 398.1 L 57.7 397.7 L 53.9 395.0 Z"},todzha:{cx:555,cy:134,d:"M 396.6 111.5 L 397.5 107.5 L 399.6 105.8 L 399.6 100.6 L 403.4 96.5 L 402.5 93.9 L 404.5 91.1 L 403.0 87.0 L 403.9 83.3 L 405.9 82.6 L 404.6 78.1 L 408.1 76.3 L 408.0 73.1 L 410.7 73.3 L 412.2 70.8 L 409.6 65.4 L 404.9 64.9 L 404.7 62.8 L 412.5 55.8 L 426.1 53.3 L 427.2 54.5 L 429.0 52.8 L 431.2 56.4 L 433.5 56.9 L 435.1 53.9 L 438.5 53.5 L 445.4 45.9 L 451.6 49.0 L 449.9 52.4 L 452.4 55.4 L 455.9 55.3 L 457.9 57.0 L 459.5 53.5 L 463.9 53.8 L 463.5 51.6 L 466.2 49.1 L 467.4 50.0 L 474.2 47.4 L 474.5 44.0 L 479.5 39.9 L 484.5 43.5 L 489.7 42.4 L 494.2 43.3 L 499.5 47.1 L 504.6 47.8 L 504.7 41.3 L 512.6 40.8 L 513.2 29.9 L 515.7 30.4 L 515.4 32.9 L 522.1 32.5 L 520.6 35.0 L 526.0 38.1 L 527.0 41.3 L 531.4 37.0 L 533.9 37.9 L 537.6 35.8 L 541.0 35.8 L 542.7 32.9 L 542.0 31.4 L 544.1 29.4 L 543.0 26.6 L 545.7 18.6 L 556.1 17.9 L 564.5 26.3 L 567.6 26.9 L 568.7 25.6 L 572.0 30.4 L 574.7 30.8 L 575.6 29.4 L 578.0 32.6 L 583.0 34.0 L 585.4 33.0 L 586.4 36.4 L 589.5 38.0 L 588.9 40.0 L 591.9 41.8 L 593.6 47.3 L 599.5 47.8 L 603.5 50.5 L 603.4 56.5 L 606.0 57.8 L 611.7 55.8 L 613.7 57.1 L 617.6 56.1 L 620.9 59.0 L 628.6 58.8 L 629.1 61.0 L 627.1 63.9 L 630.0 66.5 L 630.0 69.4 L 635.1 69.3 L 637.6 70.9 L 642.5 69.6 L 645.9 73.9 L 649.5 71.8 L 651.1 73.5 L 649.6 77.1 L 650.9 79.0 L 649.1 80.1 L 650.2 86.0 L 651.6 85.4 L 653.6 86.9 L 656.5 84.4 L 659.6 85.9 L 663.7 84.6 L 672.1 85.3 L 675.0 79.3 L 688.7 83.5 L 688.9 80.3 L 691.4 79.6 L 696.7 85.1 L 700.1 84.6 L 700.4 86.3 L 696.1 89.9 L 695.9 93.0 L 704.6 97.8 L 709.9 98.6 L 714.2 103.4 L 711.0 105.0 L 711.4 110.4 L 709.6 109.5 L 707.5 110.6 L 700.0 107.8 L 694.4 103.1 L 691.1 103.4 L 689.0 107.1 L 689.6 109.8 L 686.2 113.6 L 687.5 116.0 L 686.1 117.9 L 692.4 118.3 L 691.7 122.8 L 693.6 126.5 L 691.6 127.8 L 691.5 132.8 L 687.2 132.9 L 687.1 136.0 L 681.9 138.5 L 682.9 141.8 L 681.9 143.1 L 684.9 145.5 L 683.2 146.1 L 683.1 148.6 L 678.5 150.3 L 676.1 155.4 L 671.7 157.9 L 671.7 160.9 L 675.2 165.0 L 673.2 170.4 L 673.4 174.9 L 667.5 173.5 L 666.0 183.4 L 662.4 179.4 L 656.2 177.4 L 647.4 180.9 L 646.6 191.0 L 649.5 192.8 L 649.0 197.8 L 645.2 200.8 L 640.5 202.1 L 629.0 203.1 L 628.2 206.4 L 625.7 208.8 L 626.5 210.6 L 623.7 213.9 L 624.5 216.8 L 623.0 215.4 L 616.6 215.8 L 616.1 217.4 L 613.0 218.4 L 615.6 219.5 L 617.9 228.5 L 621.2 232.3 L 621.5 236.3 L 618.6 236.4 L 617.0 238.8 L 614.6 237.6 L 612.6 239.0 L 605.6 236.9 L 602.5 237.8 L 598.7 241.1 L 600.7 244.1 L 599.2 245.1 L 586.0 238.1 L 581.0 237.8 L 578.7 239.6 L 572.2 238.5 L 571.5 241.6 L 565.5 245.9 L 564.5 244.9 L 566.1 238.0 L 565.4 235.1 L 542.1 234.3 L 540.1 232.3 L 538.6 235.0 L 537.1 234.9 L 534.6 233.0 L 532.5 226.5 L 529.5 224.6 L 519.5 224.4 L 518.0 226.4 L 515.2 225.8 L 507.4 215.9 L 502.4 214.0 L 495.7 208.0 L 496.1 204.1 L 493.7 195.9 L 490.2 190.9 L 483.6 185.6 L 475.2 182.9 L 473.9 179.9 L 461.1 177.4 L 458.7 173.9 L 440.1 177.3 L 430.7 174.5 L 432.5 172.1 L 428.9 166.6 L 429.7 163.5 L 424.7 160.0 L 422.9 155.1 L 423.1 152.3 L 424.7 151.0 L 429.5 149.5 L 430.7 150.8 L 437.1 144.4 L 431.1 135.8 L 430.2 128.5 L 422.5 127.9 L 419.0 125.6 L 417.5 126.4 L 415.6 113.8 L 412.1 109.1 L 404.6 109.5 L 397.7 112.9 L 396.6 111.5 Z"},"tere-khol":{cx:596,cy:362,d:"M 533.9 367.4 L 535.6 360.5 L 538.1 357.4 L 537.7 354.4 L 544.4 345.2 L 545.9 340.3 L 552.4 338.5 L 554.6 336.0 L 554.7 331.3 L 556.7 327.4 L 560.5 326.4 L 563.6 322.4 L 564.4 313.7 L 562.9 310.4 L 568.5 311.4 L 569.5 308.9 L 573.9 307.1 L 580.9 309.1 L 588.4 306.0 L 594.9 299.0 L 600.6 300.6 L 602.6 298.7 L 606.2 299.1 L 606.6 297.0 L 610.1 298.9 L 613.4 296.5 L 616.5 298.5 L 622.5 297.4 L 622.1 303.0 L 620.1 303.4 L 618.9 309.0 L 620.6 311.0 L 622.2 318.4 L 626.4 319.5 L 631.9 325.0 L 626.5 330.8 L 628.4 333.0 L 627.9 337.0 L 629.6 342.4 L 631.5 343.1 L 630.4 345.6 L 635.9 353.0 L 638.2 353.4 L 641.9 358.0 L 648.2 359.1 L 647.4 360.4 L 649.1 363.9 L 652.0 364.5 L 647.4 373.1 L 650.1 379.1 L 648.9 381.9 L 650.2 382.4 L 641.0 397.0 L 641.9 400.3 L 640.1 402.6 L 637.2 402.4 L 637.9 406.5 L 636.6 408.9 L 634.0 409.7 L 634.5 413.4 L 629.1 414.8 L 625.5 419.6 L 621.0 420.2 L 622.9 424.9 L 620.6 426.1 L 618.5 425.5 L 614.1 417.1 L 610.0 421.4 L 602.2 423.2 L 601.1 424.9 L 595.4 424.5 L 592.6 417.9 L 582.1 415.6 L 574.5 407.5 L 568.7 407.4 L 568.0 403.9 L 560.5 401.4 L 560.6 399.0 L 563.6 395.4 L 562.2 390.4 L 556.9 386.3 L 553.2 385.6 L 551.1 382.1 L 551.7 380.3 L 549.9 380.8 L 541.7 376.9 L 533.9 367.4 Z"},"bai-taiga":{cx:75,cy:304,d:"M 19.6 250.9 L 22.6 249.3 L 33.5 249.1 L 34.4 247.6 L 38.4 247.0 L 40.6 242.0 L 44.5 242.0 L 47.1 239.6 L 50.9 241.5 L 48.7 247.8 L 50.0 252.0 L 51.9 251.6 L 55.6 246.5 L 62.1 245.0 L 71.5 250.4 L 73.5 253.3 L 76.0 251.5 L 83.8 255.5 L 89.5 254.3 L 91.9 256.3 L 92.9 261.5 L 86.9 262.9 L 80.2 268.9 L 81.1 278.0 L 85.0 279.1 L 86.6 286.1 L 89.4 287.1 L 91.9 290.9 L 96.1 290.3 L 102.9 292.5 L 111.4 286.7 L 116.6 286.5 L 117.2 295.7 L 119.4 298.7 L 121.4 298.4 L 124.5 308.1 L 125.4 313.7 L 123.5 318.2 L 123.4 324.4 L 137.4 341.4 L 134.0 342.9 L 133.4 351.4 L 129.5 352.5 L 121.5 351.0 L 117.1 353.6 L 116.9 356.1 L 114.5 358.0 L 108.5 359.9 L 107.4 362.4 L 102.5 364.4 L 98.6 364.1 L 96.7 360.9 L 91.9 362.9 L 85.7 358.3 L 76.4 355.5 L 75.2 351.1 L 76.1 349.1 L 72.0 348.1 L 68.2 339.5 L 65.0 337.4 L 64.3 333.5 L 62.0 330.6 L 59.4 330.8 L 58.3 328.7 L 59.8 326.1 L 56.5 325.3 L 56.4 322.9 L 51.1 323.0 L 51.1 319.1 L 49.4 318.6 L 46.3 312.1 L 41.5 309.4 L 40.1 306.1 L 36.9 305.0 L 37.0 301.4 L 34.9 299.0 L 36.6 297.4 L 35.8 294.8 L 36.7 293.1 L 35.5 290.1 L 31.3 288.5 L 30.7 286.4 L 34.0 268.0 L 28.4 260.8 L 24.4 260.1 L 23.8 255.9 L 21.1 254.5 L 19.6 250.9 Z"},"dzun-khemchik":{cx:201,cy:297,d:"M 155.5 295.5 L 159.1 285.2 L 156.2 283.9 L 156.7 282.8 L 168.7 277.5 L 171.9 277.3 L 175.6 281.0 L 177.9 280.9 L 179.0 277.6 L 181.9 275.9 L 189.2 276.8 L 190.6 275.0 L 189.7 265.4 L 193.0 263.1 L 194.1 256.8 L 198.6 254.4 L 199.1 249.0 L 205.7 245.4 L 207.9 245.9 L 211.4 242.4 L 204.6 233.0 L 204.6 226.3 L 206.4 221.4 L 210.7 221.3 L 217.0 224.8 L 221.5 229.6 L 219.1 231.3 L 218.2 234.8 L 215.7 235.9 L 214.1 240.4 L 220.2 247.3 L 226.0 247.9 L 228.4 260.9 L 223.4 263.0 L 225.4 265.4 L 225.9 273.1 L 229.6 273.2 L 233.4 283.5 L 238.6 285.1 L 238.7 291.2 L 244.5 293.3 L 243.6 294.9 L 248.9 303.8 L 251.7 304.1 L 248.7 307.7 L 250.6 309.2 L 250.0 311.5 L 246.4 311.0 L 243.4 315.5 L 239.6 317.1 L 237.0 314.0 L 235.1 321.6 L 227.1 325.3 L 225.6 328.3 L 204.7 328.9 L 203.6 330.2 L 196.7 331.4 L 199.2 340.4 L 198.1 345.8 L 195.9 348.1 L 191.8 348.9 L 191.0 352.0 L 177.9 353.3 L 175.5 355.5 L 171.2 352.0 L 171.4 343.3 L 166.4 340.6 L 168.6 337.1 L 168.2 335.1 L 165.5 334.0 L 166.3 332.0 L 161.9 318.9 L 163.9 310.9 L 159.5 308.1 L 158.9 301.4 L 155.5 295.5 Z"},kaakhem:{cx:535,cy:268,d:"M 407.5 227.1 L 417.1 221.1 L 432.1 220.6 L 434.4 219.9 L 435.1 217.9 L 439.4 216.8 L 452.9 218.1 L 455.1 213.5 L 458.9 213.5 L 460.2 209.3 L 459.0 204.5 L 460.7 205.4 L 463.0 202.9 L 472.9 203.3 L 474.1 199.8 L 481.0 203.0 L 484.5 201.0 L 487.0 202.8 L 488.1 201.3 L 494.4 199.8 L 496.1 204.1 L 495.7 208.0 L 502.4 214.0 L 507.4 215.9 L 515.2 225.8 L 518.0 226.4 L 519.5 224.4 L 529.5 224.6 L 532.5 226.5 L 534.6 233.0 L 537.1 234.9 L 538.6 235.0 L 540.1 232.3 L 542.1 234.3 L 565.4 235.1 L 566.1 238.0 L 564.5 244.9 L 565.5 245.9 L 571.5 241.6 L 572.2 238.5 L 578.7 239.6 L 581.0 237.8 L 586.0 238.1 L 599.2 245.1 L 600.7 244.1 L 598.7 241.1 L 602.5 237.8 L 605.6 236.9 L 612.6 239.0 L 614.6 237.6 L 617.0 238.8 L 618.6 236.4 L 621.5 236.3 L 621.2 232.3 L 617.9 228.5 L 615.6 219.5 L 613.0 218.4 L 616.1 217.4 L 616.6 215.8 L 623.0 215.4 L 624.5 216.8 L 623.7 213.9 L 626.5 210.6 L 625.7 208.8 L 628.2 206.4 L 629.0 203.1 L 640.5 202.1 L 645.2 200.8 L 649.0 197.8 L 649.5 192.8 L 646.6 191.0 L 647.4 180.9 L 656.2 177.4 L 662.4 179.4 L 666.0 183.4 L 667.5 173.5 L 673.1 175.1 L 676.9 172.0 L 679.7 172.3 L 680.1 173.9 L 685.0 173.9 L 684.4 182.5 L 686.4 183.0 L 689.1 181.0 L 695.4 185.5 L 694.1 187.8 L 690.2 187.1 L 686.5 189.4 L 680.5 217.1 L 669.5 225.4 L 665.1 224.8 L 659.9 231.4 L 653.2 231.9 L 653.4 235.1 L 651.6 235.5 L 648.0 244.3 L 644.6 246.5 L 646.1 248.1 L 645.4 251.6 L 646.9 255.4 L 644.7 261.3 L 638.2 259.8 L 633.1 262.0 L 631.0 268.5 L 626.7 274.4 L 627.4 280.6 L 625.9 282.0 L 625.9 288.5 L 622.5 297.4 L 616.5 298.5 L 613.4 296.5 L 610.1 298.9 L 606.6 297.0 L 606.2 299.1 L 602.6 298.7 L 600.6 300.6 L 595.4 298.9 L 588.4 306.0 L 580.9 309.1 L 573.6 307.1 L 569.5 308.9 L 568.1 311.5 L 562.9 310.4 L 564.4 313.7 L 563.6 322.4 L 560.5 326.4 L 556.7 327.4 L 554.7 331.3 L 554.6 336.0 L 552.4 338.5 L 545.9 340.3 L 544.1 345.6 L 537.7 354.4 L 538.1 357.4 L 535.6 360.5 L 533.9 367.4 L 529.4 361.4 L 530.1 356.3 L 528.5 352.1 L 526.4 349.7 L 522.9 350.6 L 519.0 347.5 L 516.1 348.8 L 517.4 352.7 L 511.5 355.6 L 508.5 354.5 L 506.0 357.1 L 496.2 350.1 L 493.7 351.4 L 491.0 350.0 L 484.7 352.1 L 476.7 350.9 L 471.5 352.6 L 468.7 350.6 L 471.5 348.6 L 470.0 344.1 L 468.4 343.4 L 469.2 338.9 L 467.7 336.8 L 462.2 335.6 L 460.4 333.0 L 461.0 326.1 L 455.2 308.5 L 452.2 307.5 L 449.2 301.4 L 441.7 294.2 L 435.9 290.9 L 441.0 286.0 L 441.0 280.5 L 439.9 279.9 L 442.4 278.4 L 442.5 275.6 L 433.6 270.3 L 430.6 265.8 L 431.1 264.4 L 423.0 259.1 L 415.0 250.1 L 413.9 247.6 L 416.7 240.6 L 413.2 236.9 L 410.1 236.0 L 410.2 231.0 L 407.5 227.1 Z"},ovyur:{cx:244,cy:342,d:"M 142.6 359.6 L 150.2 356.8 L 167.1 359.5 L 168.7 357.2 L 175.5 355.5 L 177.9 353.3 L 191.0 352.0 L 191.8 348.9 L 195.9 348.1 L 199.2 342.8 L 198.5 334.7 L 196.7 331.4 L 203.6 330.2 L 204.7 328.9 L 225.6 328.3 L 227.1 325.3 L 235.1 321.6 L 237.0 314.0 L 239.6 317.1 L 243.4 315.5 L 246.4 311.0 L 250.0 311.5 L 250.6 309.2 L 248.7 307.7 L 251.7 304.1 L 261.5 301.7 L 267.4 297.2 L 277.1 298.0 L 287.6 311.8 L 298.7 308.8 L 305.4 317.1 L 315.5 318.9 L 315.1 324.6 L 320.2 332.8 L 319.6 335.4 L 322.5 337.3 L 323.7 341.0 L 318.9 342.4 L 315.6 341.6 L 326.1 350.4 L 316.5 351.9 L 313.4 354.1 L 308.0 352.6 L 306.9 354.6 L 302.2 351.0 L 299.1 352.4 L 295.7 346.4 L 299.9 340.9 L 299.1 332.4 L 284.4 331.0 L 282.4 334.1 L 282.1 339.4 L 275.0 341.8 L 271.2 339.5 L 272.9 335.6 L 270.6 332.6 L 262.6 332.6 L 258.9 328.3 L 257.9 323.6 L 255.2 322.5 L 252.5 323.5 L 253.6 327.0 L 251.7 331.9 L 252.5 335.8 L 250.1 338.6 L 238.1 342.6 L 222.6 338.5 L 217.5 340.3 L 208.9 348.5 L 209.0 354.2 L 201.0 354.8 L 199.1 357.4 L 196.3 358.1 L 196.0 362.6 L 192.6 365.9 L 193.4 369.0 L 185.4 367.0 L 176.5 372.2 L 172.1 370.5 L 163.9 371.3 L 159.7 372.9 L 159.6 380.0 L 157.9 379.0 L 155.9 380.3 L 154.6 379.0 L 152.4 382.3 L 151.3 381.0 L 147.1 383.5 L 144.2 381.4 L 143.9 378.0 L 146.5 371.5 L 146.0 368.9 L 148.5 364.9 L 147.2 361.7 L 142.6 359.6 Z"},"ulug-khem":{cx:294,cy:261,d:"M 243.6 294.9 L 250.0 288.4 L 252.1 277.6 L 255.5 274.9 L 254.6 271.8 L 257.6 267.1 L 264.7 263.4 L 264.2 258.1 L 266.2 256.5 L 265.1 254.8 L 270.2 250.6 L 273.6 250.6 L 274.1 248.1 L 271.5 242.8 L 267.1 243.1 L 258.2 237.3 L 265.2 233.5 L 265.9 231.9 L 263.7 229.5 L 256.5 225.5 L 247.7 223.9 L 248.0 222.8 L 256.4 222.6 L 261.2 224.9 L 267.9 225.5 L 271.9 223.0 L 274.9 223.3 L 278.4 219.0 L 283.1 218.6 L 288.1 220.8 L 291.2 219.9 L 296.0 222.0 L 303.7 219.1 L 305.4 220.5 L 311.2 215.4 L 316.0 218.0 L 316.1 220.6 L 318.5 222.0 L 323.2 219.6 L 326.6 219.8 L 327.1 217.4 L 333.7 215.5 L 335.6 213.5 L 337.7 214.9 L 340.1 222.0 L 342.4 222.3 L 346.9 218.9 L 348.2 219.6 L 348.5 223.9 L 346.4 224.8 L 347.4 227.4 L 342.5 228.5 L 344.2 226.5 L 343.4 226.0 L 337.6 228.3 L 339.7 231.0 L 332.6 231.0 L 331.2 229.3 L 333.1 227.1 L 330.6 223.6 L 325.7 226.5 L 322.5 224.9 L 321.5 233.1 L 324.4 239.0 L 324.0 244.1 L 321.2 245.1 L 321.5 246.6 L 325.0 246.8 L 329.2 250.3 L 332.9 250.4 L 333.6 256.9 L 337.9 262.8 L 336.5 266.0 L 334.6 265.3 L 330.7 267.8 L 329.0 278.9 L 326.1 279.4 L 322.4 273.4 L 317.0 276.2 L 314.5 275.0 L 311.9 277.4 L 307.0 278.1 L 300.2 281.9 L 305.7 299.5 L 312.2 299.4 L 316.0 302.9 L 313.9 304.9 L 309.4 307.4 L 304.7 307.9 L 303.4 310.5 L 300.1 311.5 L 298.7 308.8 L 288.9 312.1 L 275.6 297.1 L 267.4 297.2 L 261.5 301.7 L 251.2 304.3 L 248.9 303.8 L 243.6 294.9 Z"},"barun-khemchik":{cx:132,cy:291,d:"M 77.1 252.5 L 86.9 243.8 L 87.0 240.9 L 92.6 234.9 L 94.7 229.3 L 100.4 228.5 L 104.9 232.0 L 108.6 228.4 L 112.1 228.3 L 113.0 226.4 L 120.1 223.3 L 129.2 227.9 L 130.4 229.8 L 126.7 236.1 L 126.5 243.0 L 131.8 244.9 L 135.2 253.5 L 137.5 255.4 L 140.2 266.1 L 148.0 276.6 L 147.7 278.8 L 150.6 281.0 L 152.8 279.1 L 155.6 279.6 L 157.4 282.9 L 156.2 283.9 L 159.1 285.2 L 155.5 295.5 L 158.9 301.4 L 159.5 308.1 L 163.9 310.9 L 161.9 318.9 L 166.3 332.0 L 165.5 334.0 L 168.2 335.1 L 168.6 337.1 L 166.4 340.6 L 171.4 343.3 L 171.2 352.0 L 174.1 355.3 L 168.7 357.2 L 167.1 359.5 L 150.2 356.8 L 142.6 359.6 L 142.7 349.5 L 140.9 345.6 L 137.8 343.9 L 137.4 341.4 L 123.4 324.4 L 123.5 318.2 L 125.4 313.7 L 124.5 308.1 L 121.4 298.4 L 119.4 298.7 L 117.2 295.7 L 116.6 286.5 L 111.4 286.7 L 103.4 292.4 L 90.2 289.7 L 89.4 287.1 L 86.6 286.1 L 85.0 279.1 L 81.6 279.1 L 80.2 268.9 L 86.9 262.9 L 92.9 261.5 L 92.1 256.6 L 89.5 254.3 L 83.8 255.5 L 77.1 252.5 Z"},"chedi-khol":{cx:341,cy:297,d:"M 300.1 311.5 L 303.4 310.5 L 304.7 307.9 L 309.4 307.4 L 316.0 302.9 L 312.2 299.4 L 305.7 299.5 L 300.2 281.9 L 307.0 278.1 L 312.0 277.4 L 314.5 275.0 L 317.1 276.2 L 322.4 273.4 L 326.1 279.4 L 329.0 278.9 L 330.7 267.8 L 334.6 265.3 L 336.5 266.0 L 337.9 262.8 L 336.4 259.5 L 339.1 258.8 L 341.6 263.4 L 351.7 258.4 L 366.9 269.0 L 363.1 273.2 L 362.1 277.0 L 365.6 278.1 L 365.7 283.3 L 367.4 283.4 L 371.5 290.0 L 373.1 295.7 L 375.6 296.8 L 377.4 306.2 L 383.7 309.8 L 380.0 312.4 L 381.1 315.9 L 378.9 324.6 L 369.0 327.1 L 360.6 322.7 L 355.7 323.8 L 354.2 322.4 L 347.9 321.8 L 342.6 323.1 L 340.4 319.7 L 334.1 317.9 L 332.5 314.8 L 330.4 314.0 L 326.4 316.4 L 320.7 314.6 L 315.5 318.9 L 305.4 317.1 L 304.2 314.3 L 300.1 311.5 Z"},"chaa-khol":{cx:244,cy:250,d:"M 214.1 240.4 L 215.7 235.9 L 218.2 234.8 L 219.1 231.3 L 222.7 228.1 L 225.0 229.3 L 225.5 232.4 L 226.9 232.1 L 226.5 220.5 L 228.2 223.6 L 237.4 227.5 L 247.5 223.5 L 256.5 225.5 L 265.9 231.9 L 264.0 235.1 L 260.9 235.1 L 258.2 237.3 L 267.1 243.1 L 271.5 242.8 L 274.1 248.1 L 273.6 250.6 L 270.2 250.6 L 265.1 254.8 L 266.2 256.5 L 264.2 258.1 L 264.7 263.4 L 257.6 267.1 L 254.6 271.8 L 255.5 274.9 L 252.1 277.6 L 250.0 288.4 L 244.5 293.3 L 238.7 291.2 L 238.6 285.1 L 233.4 283.5 L 229.6 273.2 L 225.9 273.1 L 225.4 265.4 L 223.4 263.0 L 228.4 260.9 L 226.0 247.9 L 220.2 247.3 L 214.1 240.4 Z"}},fy=["M 563.6 124.0 L 568.9 121.0 L 575.1 120.6 L 584.6 127.6 L 585.4 129.9 L 571.2 122.5 L 563.6 125.6","M 270.1 417.2 L 269.5 414.5 L 264.1 413.4 L 263.9 411.2 L 260.7 409.6 L 260.2 405.4 L 255.0 400.7 L 253.7 393.5 L 255.7 386.4 L 247.6 375.8 L 247.6 371.1 L 250.9 366.6 L 258.7 365.1 L 265.6 359.1 L 275.9 358.7 L 282.2 355.6 L 290.9 343.9 L 298.5 347.4","M 298.5 366.8 L 304.6 371.9 L 308.9 380.1 L 311.0 380.6 L 314.6 376.5 L 317.5 376.0 L 317.7 377.8 L 313.6 380.3 L 314.5 382.4 L 317.9 385.3 L 321.7 382.7 L 325.0 387.1 L 322.2 390.8 L 317.5 392.8 L 314.1 389.1 L 304.9 392.5 L 298.5 403.9","M 84.5 27.1 L 83.0 26.8 L 79.4 30.4 L 76.5 35.9 L 70.7 39.1 L 63.5 47.0 L 63.9 48.5 L 50.2 52.1 L 39.6 49.3 L 33.4 31.3","M 126.4 96.1 L 130.6 93.3 L 138.7 79.9 L 150.2 70.9 L 160.3 57.4 L 165.9 54.0","M 199.9 96.1 L 195.1 85.6 L 197.5 80.0 L 206.5 80.4 L 214.7 76.6 L 223.0 63.1 L 230.0 55.9 L 225.5 47.1 L 220.1 46.4 L 216.0 39.5 L 209.0 37.5 L 208.1 32.3 L 202.0 27.5 L 205.7 21.0 L 200.6 18.5","M 165.9 54.0 L 171.6 47.0 L 177.9 44.3 L 180.2 37.1 L 188.2 34.3 L 194.8 27.8 L 200.1 18.1","M 431.0 16.1 L 422.0 14.8 L 401.0 16.6 L 395.7 17.6 L 394.1 20.3 L 390.1 20.4 L 383.9 24.0 L 370.5 20.1 L 364.7 20.3","M 497.2 26.0 L 488.9 28.6 L 483.6 27.0 L 471.4 27.1 L 463.1 23.3 L 459.5 23.3 L 457.4 20.1 L 449.6 16.9 L 445.9 17.4 L 437.0 14.5 L 431.0 16.1","M 563.6 9.0 L 574.6 17.8 L 587.6 21.5 L 597.9 28.4 L 605.1 30.4 L 606.7 28.0 L 611.2 28.8 L 612.5 30.4 L 616.4 30.0 L 617.6 31.6 L 629.9 33.9","M 629.9 33.9 L 639.0 36.0 L 644.2 30.6 L 643.5 25.5 L 646.0 22.3 L 644.2 19.8 L 647.2 18.4 L 648.9 13.1 L 651.9 14.9 L 651.1 10.8 L 652.9 5.9 L 660.2 7.1 L 664.7 4.3 L 667.9 5.0 L 671.7 0.4 L 677.6 -0.2","M 0.2 200.0 L 4.5 200.0 L 10.3 194.8 L 14.6 195.4 L 16.3 193.5 L 14.6 188.8 L 17.5 183.3 L 23.4 178.9 L 28.0 178.3 L 33.4 172.9","M 33.4 163.4 L 37.9 163.5 L 40.9 156.3 L 56.6 145.3 L 63.7 144.3 L 67.6 147.5 L 69.4 143.9 L 74.1 146.1 L 81.0 146.0 L 81.7 144.6 L 93.9 141.8 L 96.5 142.8 L 99.6 140.8","M 99.6 140.8 L 105.4 135.8 L 109.3 135.1 L 118.7 129.0 L 120.1 117.5 L 118.0 105.4 L 120.9 96.9 L 126.4 96.1","M 110.0 203.1 L 115.0 201.1 L 121.5 201.8 L 126.0 199.4 L 132.6 200.0 L 137.5 195.4 L 140.0 195.1 L 141.1 192.1 L 146.2 190.5 L 151.6 185.8 L 153.0 183.0 L 151.3 177.6 L 154.0 170.3 L 162.9 166.6 L 165.9 162.5","M 232.2 140.0 L 227.5 137.3 L 224.2 139.8 L 216.9 140.1 L 214.1 137.8 L 213.6 134.6 L 218.0 134.4 L 214.5 129.9 L 209.9 128.5 L 197.2 133.3 L 188.2 125.5 L 187.1 120.3 L 190.1 114.9 L 194.4 111.6 L 194.8 108.3 L 197.9 106.1 L 199.9 96.1","M 165.9 162.5 L 169.7 149.3 L 173.0 148.8 L 178.3 136.5 L 183.0 135.3 L 183.9 127.8 L 187.5 124.9","M 232.7 203.1 L 254.1 186.8 L 263.0 169.4 L 263.6 164.8 L 252.1 151.3 L 253.7 142.1 L 252.0 138.6 L 246.2 136.9 L 238.5 143.0 L 232.2 140.0","M 298.5 177.8 L 294.9 179.0 L 293.5 182.5 L 288.9 186.5 L 284.9 186.9 L 282.9 193.5 L 270.6 195.8 L 262.1 192.6 L 258.2 193.5 L 248.6 191.6","M 364.7 112.0 L 360.5 112.3 L 353.5 116.3 L 345.5 116.3 L 340.9 126.1 L 341.9 129.5 L 339.1 131.1 L 333.7 130.4 L 330.2 135.0 L 328.7 150.1 L 326.0 155.0 L 322.6 156.9 L 318.5 163.1 L 312.1 163.0 L 307.2 170.3 L 298.5 177.8","M 431.0 150.0 L 424.0 150.8 L 415.9 155.1 L 412.2 166.5 L 408.7 169.4 L 404.0 167.6 L 401.1 168.4 L 404.5 169.9 L 404.4 173.4 L 399.6 180.6 L 389.1 189.0 L 390.6 192.8 L 388.9 196.4 L 391.7 197.8 L 392.1 201.4 L 396.7 200.4 L 397.5 203.1","M 497.2 139.6 L 497.0 136.9 L 489.7 130.6 L 480.2 127.9 L 460.9 135.3 L 456.6 144.9 L 452.9 147.6 L 434.4 146.8 L 431.0 150.0","M 563.6 185.3 L 559.6 184.9 L 554.2 187.0 L 537.7 185.5 L 533.1 180.9 L 534.1 178.4 L 532.0 175.6 L 528.9 174.4 L 519.0 176.5 L 514.5 174.6 L 505.9 176.5 L 499.7 174.4 L 503.7 170.8 L 507.5 159.1 L 502.9 149.5 L 502.7 145.8 L 497.2 139.6","M 629.9 180.1 L 626.0 182.4 L 623.9 189.1 L 617.6 191.1 L 608.0 189.5 L 602.9 186.1 L 597.5 185.3 L 592.5 184.9 L 576.0 189.1 L 573.5 185.8 L 563.6 185.3","M 678.6 148.4 L 670.9 155.5 L 669.0 167.4 L 651.2 170.6 L 640.4 177.5 L 629.9 180.1","M 14.4 249.4 L 14.9 236.3 L 19.4 231.8 L 20.6 223.9 L 16.9 211.5 L 19.5 205.8 L 25.1 203.1","M 111.4 310.1 L 109.3 299.5 L 117.7 298.5 L 147.4 289.3 L 149.5 286.4 L 165.9 279.1","M 165.9 279.1 L 178.5 275.3 L 192.7 262.9 L 194.9 255.6 L 201.5 248.0 L 213.4 240.6 L 219.4 239.8 L 219.5 232.9 L 223.0 228.5 L 229.0 232.6 L 232.2 231.6","M 298.5 245.1 L 294.9 248.1 L 289.2 247.1 L 285.5 249.4 L 278.9 248.0 L 272.4 242.8 L 264.5 241.5 L 255.0 233.9 L 247.0 231.9 L 245.5 228.6 L 242.0 226.6 L 241.9 220.1 L 236.9 216.9 L 232.2 210.6","M 364.7 249.5 L 358.0 250.4 L 351.4 246.8 L 342.1 246.8 L 330.2 249.4 L 318.5 245.6 L 313.6 247.4 L 298.5 245.1","M 497.2 275.1 L 492.6 274.1 L 482.1 279.6 L 480.2 277.1 L 480.6 271.8 L 473.6 266.4 L 465.6 255.8 L 458.7 251.5 L 454.5 253.5 L 451.9 252.9 L 441.2 248.3 L 433.7 240.8 L 431.0 241.1","M 563.6 274.1 L 554.7 273.1 L 553.7 271.4 L 543.9 270.9 L 535.0 274.4 L 528.6 272.6 L 515.0 274.6 L 510.7 272.5 L 509.9 269.3 L 507.5 268.9 L 500.2 270.2 L 499.0 274.5 L 497.2 275.1","M 629.9 256.4 L 624.2 254.9 L 621.6 256.5 L 619.1 255.0 L 612.4 257.5 L 609.9 262.1 L 605.0 265.8 L 598.6 267.0 L 596.7 269.4 L 586.2 269.5 L 582.0 273.2 L 575.6 272.3 L 563.6 274.1","M 696.1 259.9 L 673.9 258.4 L 667.1 261.8 L 663.9 260.9 L 660.1 265.8 L 652.4 266.3 L 647.6 261.6 L 639.0 258.9 L 632.2 261.0 L 633.1 256.6 L 629.9 256.4","M 33.4 356.1 L 23.1 355.5 L 19.6 353.5 L 8.9 339.5 L 7.4 332.4 L 4.4 329.8 L 0.3 329.5","M 76.7 362.9 L 69.4 360.9 L 61.4 355.6 L 58.9 351.5 L 54.6 349.7 L 46.9 350.9 L 33.4 356.1","M 82.6 376.5 L 78.7 376.9 L 76.1 383.8 L 78.5 391.0 L 82.4 395.1 L 84.6 406.0 L 93.1 415.5 L 99.6 417.1","M 55.5 317.4 L 60.4 319.6 L 67.1 319.3 L 74.8 328.4 L 82.6 332.0 L 85.6 331.5 L 99.6 320.9","M 364.7 358.4 L 328.9 357.6 L 321.1 360.9 L 312.7 361.3 L 304.7 365.6 L 298.5 366.0","M 431.0 369.4 L 417.2 365.5 L 413.1 362.6 L 402.0 360.6 L 393.0 360.2 L 388.7 362.0 L 378.5 358.9 L 364.7 358.4","M 459.7 417.2 L 454.6 407.9 L 437.9 390.4 L 433.2 372.4 L 431.0 369.4","M 563.6 388.9 L 573.2 384.0 L 581.2 386.1 L 591.9 384.9 L 597.4 377.5 L 608.6 369.6 L 603.4 352.6 L 603.5 345.2 L 604.1 338.6 L 608.7 335.6 L 609.9 331.7 L 606.6 326.5 L 594.4 325.5 L 588.6 320.8 L 584.6 320.1 L 583.5 317.0 L 579.1 313.6 L 578.5 310.1","M 671.5 330.5 L 667.7 339.0 L 667.7 347.3 L 661.7 348.2 L 653.1 357.8 L 653.4 362.4 L 648.6 376.7 L 652.6 385.3 L 660.4 391.5 L 665.9 392.9 L 666.4 394.5 L 671.1 392.3 L 671.5 394.6 L 673.7 394.6 L 673.5 397.4 L 677.9 397.6 L 680.1 401.4 L 685.9 399.2 L 688.1 402.8 L 685.9 406.1 L 687.1 409.6 L 685.0 417.2","M 696.1 359.0 L 698.2 360.8 L 700.7 360.2 L 703.6 352.7 L 710.0 349.9 L 709.1 347.8 L 712.1 340.6 L 709.0 338.3 L 708.6 335.0 L 717.2 333.8 L 719.9 331.5 L 720.5 320.4 L 726.1 310.1","M 74.2 434.4 L 64.6 429.4 L 59.9 431.1 L 56.1 430.4 L 44.9 436.4 L 40.0 434.6 L 33.4 427.7","M 100.3 417.2 L 106.5 422.4 L 110.8 441.9 L 116.0 450.8 L 119.5 462.6 L 127.7 469.4","M 405.0 470.8 L 398.0 467.0 L 393.0 466.4 L 391.5 464.3 L 389.6 456.2 L 391.4 450.5 L 391.0 443.9 L 386.7 437.1 L 377.1 433.4 L 364.7 433.3","M 497.2 450.2 L 491.1 452.8 L 479.1 453.9 L 476.9 451.1 L 477.0 445.7 L 473.4 445.6 L 470.5 443.0 L 469.6 437.8 L 463.7 436.3 L 461.5 430.4 L 464.7 422.6 L 459.7 417.2","M 563.6 466.3 L 556.0 464.0 L 552.5 453.4 L 547.5 446.1 L 539.5 442.6 L 531.4 443.3 L 519.1 449.0 L 511.2 446.0 L 504.9 446.3 L 497.2 450.2"],py=["M 526.1 160.3 L 528.6 158.4 L 533.2 159.1 L 535.9 156.9 L 538.1 157.0 L 537.4 160.0 L 527.0 165.8 L 525.4 165.4 L 525.5 164.1 L 527.9 161.6 L 523.7 160.6 L 524.6 159.5 L 526.1 160.3 Z","M 563.6 124.0 L 568.9 121.0 L 575.1 120.6 L 584.6 127.6 L 585.4 129.9 L 583.5 130.1 L 576.9 124.6 L 571.2 122.5 L 563.6 125.6 L 563.6 124.0 Z","M 409.9 310.1 L 411.6 306.5 L 414.4 306.0 L 416.1 307.9 L 415.7 310.1 L 409.9 310.1 Z","M 398.6 271.0 L 404.2 274.0 L 398.5 276.2 L 397.2 275.3 L 398.6 271.0 Z","M 87.4 384.2 L 84.6 382.3 L 82.9 378.8 L 82.5 376.9 L 84.2 375.8 L 90.4 376.6 L 94.0 378.5 L 94.6 380.1 L 91.6 383.6 L 87.4 384.2 Z","M 77.5 366.8 L 76.3 363.8 L 77.5 362.8 L 79.7 363.1 L 84.2 367.1 L 81.9 368.8 L 77.5 366.8 Z","M 165.9 409.0 L 162.6 408.5 L 157.3 403.9 L 162.2 394.0 L 165.9 394.3 L 165.9 409.0 Z","M 165.9 394.3 L 168.6 394.0 L 173.6 396.4 L 175.1 404.5 L 174.0 407.4 L 165.9 409.0 L 165.9 394.3 Z","M 270.1 417.2 L 269.5 414.5 L 264.1 413.4 L 263.9 411.2 L 260.7 409.6 L 260.2 405.4 L 255.0 400.7 L 253.7 394.1 L 255.7 386.4 L 247.6 375.8 L 247.1 372.6 L 250.9 366.6 L 258.7 365.1 L 262.9 362.6 L 265.1 359.4 L 267.7 358.3 L 275.9 358.7 L 282.2 355.6 L 286.0 351.5 L 288.7 345.4 L 293.1 343.9 L 298.5 347.4 L 298.5 352.4 L 295.2 360.1 L 298.5 366.8 L 298.4 404.0 L 295.9 410.1 L 286.5 416.0 L 283.4 417.2 L 270.1 417.2 Z","M 298.5 366.8 L 304.6 371.9 L 308.9 380.1 L 311.0 380.6 L 314.6 376.5 L 317.5 376.0 L 317.7 377.8 L 313.6 380.3 L 314.5 382.4 L 317.9 385.3 L 321.7 382.7 L 325.0 387.1 L 322.2 390.8 L 317.5 392.8 L 314.1 389.1 L 304.9 392.5 L 298.5 403.9 L 298.5 366.8 Z","M 431.0 411.6 L 434.7 410.5 L 437.2 406.0 L 441.2 406.1 L 441.0 409.9 L 435.1 414.8 L 432.2 414.2 L 431.0 416.8 L 431.0 411.6 Z","M 591.6 345.1 L 592.7 350.8 L 589.1 353.6 L 586.6 353.3 L 588.6 348.1 L 591.6 345.1 Z"],Ge={x:8,y:10,w:718,h:444},my={"barun-khemchik":"Барыын-Хем.","dzun-khemchik":"Чөөн-Хем.","mongun-taiga":"Мөңгүн-Тайга"},gy={glacier:"gradGlacier",canyon:"gradCanyon",taiga:"gradTaiga",steppe:"gradSteppe",desert:"gradDesert"};class vy{constructor(t,e,n,s){this.onSelectAndPlayKozhuun=e,this.onUnlockAll=n,this.onResetProgress=s,this.progress=t,this.goBtn?.addEventListener("click",()=>{const o=Bn[this.inspectedId];o&&this.progress.unlocked.includes(o.id)&&this.onSelectAndPlayKozhuun(o)}),document.getElementById("btn-tuva-unlock-all")?.addEventListener("click",()=>this.onUnlockAll()),document.getElementById("btn-tuva-reset")?.addEventListener("click",()=>this.onResetProgress()),this.bindZoomAndPan(),this.render()}svgWrap=document.getElementById("tuva-map-svg-wrap");progressCounterEl=document.getElementById("tuva-progress-counter");progressFillEl=document.getElementById("tuva-progress-fill");infoTitleEl=document.getElementById("tuva-k-title");infoFullNameEl=document.getElementById("tuva-k-fullname");infoChipsEl=document.getElementById("tuva-k-chips");infoDescEl=document.getElementById("tuva-k-desc");infoNeighborsEl=document.getElementById("tuva-k-neighbors");infoRecordEl=document.getElementById("tuva-k-record");goBtn=document.getElementById("btn-go-kozhuun");inspectedId="mongun-taiga";activeId="mongun-taiga";progress;zoom=1;panX=Ge.x;panY=Ge.y;currentSvg=null;isDragging=!1;dragMoved=!1;dragStartClientX=0;dragStartClientY=0;dragStartPanX=Ge.x;dragStartPanY=Ge.y;bindZoomAndPan(){document.getElementById("btn-map-zoom-in")?.addEventListener("click",()=>this.adjustZoom(1.32)),document.getElementById("btn-map-zoom-out")?.addEventListener("click",()=>this.adjustZoom(1/1.32)),document.getElementById("btn-map-zoom-reset")?.addEventListener("click",()=>{this.zoom=1,this.panX=Ge.x,this.panY=Ge.y,this.applyViewBox()}),this.svgWrap&&(this.svgWrap.addEventListener("wheel",t=>{t.preventDefault();const e=t.deltaY<0?1.16:1/1.16;this.adjustZoom(e)},{passive:!1}),this.svgWrap.addEventListener("pointerdown",t=>{t.button!==0&&t.pointerType==="mouse"||(this.isDragging=!0,this.dragMoved=!1,this.dragStartClientX=t.clientX,this.dragStartClientY=t.clientY,this.dragStartPanX=this.panX,this.dragStartPanY=this.panY)}),window.addEventListener("pointermove",t=>{if(!this.isDragging||!this.svgWrap)return;const e=t.clientX-this.dragStartClientX,n=t.clientY-this.dragStartClientY;if((Math.abs(e)>4||Math.abs(n)>4)&&(this.dragMoved=!0),!this.dragMoved||this.zoom<=1.01)return;const s=this.svgWrap.getBoundingClientRect(),o=Ge.w/this.zoom,r=Ge.h/this.zoom,a=o/Math.max(s.width,1),c=r/Math.max(s.height,1);this.panX=this.dragStartPanX-e*a,this.panY=this.dragStartPanY-n*c,this.clampPan(),this.applyViewBox()}),window.addEventListener("pointerup",()=>{this.isDragging=!1,setTimeout(()=>{this.dragMoved=!1},20)}))}adjustZoom(t){const e=this.zoom,n=Math.min(2.8,Math.max(1,e*t));if(Math.abs(n-e)<.001)return;const s=Ge.w/e,o=Ge.h/e,r=this.panX+s*.5,a=this.panY+o*.5;this.zoom=n;const c=Ge.w/n,l=Ge.h/n;this.panX=r-c*.5,this.panY=a-l*.5,this.clampPan(),this.applyViewBox()}clampPan(){const t=Ge.w/this.zoom,e=Ge.h/this.zoom,n=Ge.x+Ge.w-t,s=Ge.y+Ge.h-e;this.panX=Math.min(Math.max(this.panX,Ge.x),n),this.panY=Math.min(Math.max(this.panY,Ge.y),s)}applyViewBox(){if(!this.currentSvg)return;const t=Ge.w/this.zoom,e=Ge.h/this.zoom;this.currentSvg.setAttribute("viewBox",`${this.panX.toFixed(1)} ${this.panY.toFixed(1)} ${t.toFixed(1)} ${e.toFixed(1)}`)}updateState(t,e,n){this.activeId=t,this.progress=e,n?this.inspectedId=n:this.inspectedId||(this.inspectedId=t),this.render()}formatTime(t){const e=Math.floor(t/60),n=Math.floor(t%60),s=Math.floor(t%1*100);return`${e.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}.${s.toString().padStart(2,"0")}`}isAdjacentToUnlocked(t){const e=Bn[t];return e?e.neighbors.some(n=>this.progress.unlocked.includes(n)):!1}render(){if(this.progressCounterEl&&(this.progressCounterEl.innerText=`${this.progress.unlocked.length} / ${ri.length} открыто • ${this.progress.completed.length} пройдено`),this.progressFillEl){const o=Math.round(this.progress.unlocked.length/ri.length*100);this.progressFillEl.style.width=`${o}%`}if(this.svgWrap){const o="http://www.w3.org/2000/svg",r=document.createElementNS(o,"svg");r.setAttribute("class","tuva-svg"),this.currentSvg=r,this.applyViewBox();const a=document.createElementNS(o,"defs"),c=ri.map(v=>{const p=so[v.id];return p?`<path d="${p.d}"/>`:""}).join("");a.innerHTML=`
        <linearGradient id="gradGlacier" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2c537d"/>
          <stop offset="100%" stop-color="#487bb0"/>
        </linearGradient>
        <linearGradient id="gradCanyon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#294c5b"/>
          <stop offset="100%" stop-color="#3c6e80"/>
        </linearGradient>
        <linearGradient id="gradTaiga" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1c4736"/>
          <stop offset="100%" stop-color="#2d6b4f"/>
        </linearGradient>
        <linearGradient id="gradSteppe" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#495734"/>
          <stop offset="100%" stop-color="#707f49"/>
        </linearGradient>
        <linearGradient id="gradDesert" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#754f29"/>
          <stop offset="100%" stop-color="#a4713a"/>
        </linearGradient>
        <linearGradient id="gradAdjacent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#192336"/>
          <stop offset="100%" stop-color="#111927"/>
        </linearGradient>
        <filter id="activeGlow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="0" stdDeviation="4.5" flood-color="#fbbf24" flood-opacity="0.72"/>
        </filter>
        <filter id="republicShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#000000" flood-opacity="0.65"/>
        </filter>
        <clipPath id="tuvaBorderClip">${c}</clipPath>
      `,r.appendChild(a);for(let v=90;v<700;v+=105){const p=document.createElementNS(o,"line");p.setAttribute("x1",String(v)),p.setAttribute("y1","10"),p.setAttribute("x2",String(v)),p.setAttribute("y2","454"),p.setAttribute("stroke","rgba(148, 163, 184, 0.06)"),p.setAttribute("stroke-width","1"),r.appendChild(p)}for(let v=80;v<430;v+=90){const p=document.createElementNS(o,"line");p.setAttribute("x1","8"),p.setAttribute("y1",String(v)),p.setAttribute("x2","726"),p.setAttribute("y2",String(v)),p.setAttribute("stroke","rgba(148, 163, 184, 0.06)"),p.setAttribute("stroke-width","1"),r.appendChild(p)}const l=document.createElementNS(o,"g");l.setAttribute("filter","url(#republicShadow)");for(const v of ri){const p=so[v.id];if(!p)continue;const m=this.progress.unlocked.includes(v.id),y=this.progress.completed.includes(v.id),M=!m&&this.isAdjacentToUnlocked(v.id),x=document.createElementNS(o,"g");x.setAttribute("class",`kozhuun-node ${m?"unlocked":M?"adjacent":"fog"}`),x.style.cursor="pointer",x.addEventListener("click",()=>{this.dragMoved||(this.inspectedId=v.id,this.render())});const b=document.createElementNS(o,"path");b.setAttribute("d",p.d),b.setAttribute("stroke-linejoin","round");let w="#0c1422",L="rgba(71, 85, 105, 0.45)",E="1.0";m||y?(w=`url(#${gy[v.biome]})`,L=y?"rgba(52, 211, 153, 0.72)":"rgba(203, 224, 244, 0.42)",E=y?"1.6":"1.15"):M&&(w="url(#gradAdjacent)",L="rgba(245, 183, 0, 0.48)",E="1.2"),b.setAttribute("fill",w),b.setAttribute("fill-opacity",m||y?"0.94":M?"0.88":"0.72"),b.setAttribute("stroke",L),b.setAttribute("stroke-width",E),x.appendChild(b),l.appendChild(x)}r.appendChild(l);const u=document.createElementNS(o,"g");u.setAttribute("clip-path","url(#tuvaBorderClip)"),u.setAttribute("pointer-events","none");for(const v of fy){const p=document.createElementNS(o,"path");p.setAttribute("d",v),p.setAttribute("fill","none"),p.setAttribute("stroke","rgba(125, 211, 252, 0.32)"),p.setAttribute("stroke-width","1.45"),p.setAttribute("stroke-linecap","round"),p.setAttribute("stroke-linejoin","round"),u.appendChild(p)}for(const v of py){const p=document.createElementNS(o,"path");p.setAttribute("d",v),p.setAttribute("fill","rgba(56, 189, 248, 0.48)"),p.setAttribute("stroke","rgba(125, 211, 252, 0.55)"),p.setAttribute("stroke-width","0.8"),u.appendChild(p)}if(r.appendChild(u),this.activeId&&this.activeId!==this.inspectedId){const v=so[this.activeId];if(v){const p=document.createElementNS(o,"path");p.setAttribute("d",v.d),p.setAttribute("fill","none"),p.setAttribute("stroke","#38bdf8"),p.setAttribute("stroke-width","2.2"),p.setAttribute("stroke-dasharray","5 3"),p.setAttribute("stroke-linejoin","round"),p.setAttribute("pointer-events","none"),r.appendChild(p)}}const h=Bn[this.inspectedId],d=so[this.inspectedId];if(d){const v=document.createElementNS(o,"path");v.setAttribute("d",d.d),v.setAttribute("fill","rgba(251, 191, 36, 0.14)"),v.setAttribute("stroke","#fbbf24"),v.setAttribute("stroke-width","2.8"),v.setAttribute("stroke-linejoin","round"),v.setAttribute("filter","url(#activeGlow)"),v.setAttribute("pointer-events","none"),r.appendChild(v)}if(h&&d){for(const m of h.neighbors){const y=so[m];if(!y)continue;const M=this.progress.unlocked.includes(m),x=(d.cx+y.cx)*.5,b=(d.cy+y.cy)*.5-12,w=document.createElementNS(o,"path");w.setAttribute("d",`M ${d.cx} ${d.cy-10} Q ${x} ${b} ${y.cx} ${y.cy-10}`),w.setAttribute("fill","none"),w.setAttribute("stroke",M?"#38bdf8":"#f59e0b"),w.setAttribute("stroke-width",M?"2.1":"1.7"),w.setAttribute("stroke-dasharray",M?"none":"4 4"),w.setAttribute("stroke-linecap","round"),w.setAttribute("stroke-opacity","0.88"),w.setAttribute("pointer-events","none"),r.appendChild(w);const L=document.createElementNS(o,"circle");L.setAttribute("cx",String(y.cx)),L.setAttribute("cy",String(y.cy-10)),L.setAttribute("r","3.2"),L.setAttribute("fill",M?"#7dd3fc":"#fbbf24"),L.setAttribute("stroke","#070c14"),L.setAttribute("stroke-width","1.2"),L.setAttribute("pointer-events","none"),r.appendChild(L)}const v=document.createElementNS(o,"circle");v.setAttribute("cx",String(d.cx)),v.setAttribute("cy",String(d.cy-10)),v.setAttribute("r","6.5"),v.setAttribute("fill","rgba(251, 191, 36, 0.25)"),v.setAttribute("stroke","#fbbf24"),v.setAttribute("stroke-width","1.5"),v.setAttribute("pointer-events","none"),r.appendChild(v);const p=document.createElementNS(o,"circle");p.setAttribute("cx",String(d.cx)),p.setAttribute("cy",String(d.cy-10)),p.setAttribute("r","3.5"),p.setAttribute("fill","#fbbf24"),p.setAttribute("stroke","#070c14"),p.setAttribute("stroke-width","1.2"),p.setAttribute("pointer-events","none"),r.appendChild(p)}const f=document.createElementNS(o,"text");f.setAttribute("x",String(Tu.x)),f.setAttribute("y",String(Tu.y)),f.setAttribute("text-anchor","middle"),f.setAttribute("dominant-baseline","central"),f.setAttribute("font-size","11"),f.setAttribute("fill","#f5b700"),f.setAttribute("stroke","#070c14"),f.setAttribute("stroke-width","2.5"),f.setAttribute("paint-order","stroke"),f.setAttribute("pointer-events","none"),f.textContent="★",r.appendChild(f);for(const v of ri){const p=so[v.id];if(!p)continue;const m=this.progress.unlocked.includes(v.id),y=this.progress.completed.includes(v.id),M=!m&&this.isAdjacentToUnlocked(v.id),x=this.inspectedId===v.id||this.activeId===v.id,b=document.createElementNS(o,"text");b.setAttribute("x",String(p.cx)),b.setAttribute("y",String(p.cy+4)),b.setAttribute("text-anchor","middle"),b.setAttribute("font-size",x?"11.4":"10.2"),b.setAttribute("font-weight",x?"800":"700"),b.setAttribute("fill",x?"#fef08a":y?"#a7f3d0":m?"#f8fafc":M?"#cbd5e1":"#64748b"),b.setAttribute("paint-order","stroke"),b.setAttribute("stroke","#070c16"),b.setAttribute("stroke-width","3.6"),b.setAttribute("stroke-linejoin","round"),b.setAttribute("pointer-events","none");const w=my[v.id]||v.nameTyv,L=y?"✓ ":!m&&M?"🔒 ":"";b.textContent=`${L}${w}`,r.appendChild(b)}const g=document.createElementNS(o,"g");g.setAttribute("pointer-events","none"),g.innerHTML=`
        <text x="26" y="42" font-size="13" font-weight="800" letter-spacing="1.6" fill="rgba(148, 163, 184, 0.34)">РЕСПУБЛИКА ТЫВА</text>
        <text x="26" y="57" font-size="9.5" font-weight="600" fill="rgba(148, 163, 184, 0.28)">17 КОЖУУНОВ • АТЛАС РАЛЛИ</text>
        <g transform="translate(46, 422)" opacity="0.45">
          <circle cx="0" cy="0" r="13" fill="none" stroke="#94a3b8" stroke-width="1"/>
          <polygon points="0,-10 3,2 0,-1 -3,2" fill="#f5b700"/>
          <text x="0" y="-15" text-anchor="middle" font-size="8.5" font-weight="800" fill="#cbd5e1">С</text>
        </g>
      `,r.appendChild(g),this.svgWrap.innerHTML="",this.svgWrap.appendChild(r)}const t=Bn[this.inspectedId]||ri[0],e=this.progress.unlocked.includes(t.id),n=this.progress.completed.includes(t.id),s=!e&&this.isAdjacentToUnlocked(t.id);if(this.infoTitleEl&&(this.infoTitleEl.innerText=t.nameTyv),this.infoFullNameEl&&(this.infoFullNameEl.innerText=`${t.nameRu} кожуун • ${t.capital}`),this.infoChipsEl){const o="★".repeat(t.difficulty)+"☆".repeat(5-t.difficulty),r=Yd(t),a=sc(t);this.infoChipsEl.innerHTML=`
        <span class="k-chip">${t.biomeLabel}</span>
        <span class="k-chip">${r.label}</span>
        <span class="k-chip">💧 ${a.waterName}</span>
        <span class="k-chip">🏛️ ${a.landmarkName}</span>
        <span class="k-chip">${t.elevationText}</span>
        <span class="k-chip k-chip-stars">${o}</span>
      `}if(this.infoDescEl&&(this.infoDescEl.innerText=e?t.description:s?"Этап закрыт. Пройдите любой соседний открытый кожуун, чтобы открыть дорогу сюда.":"Район скрыт туманом войны. Продвигайтесь по соседним кожуунам от Мөңгүн-Тайги."),this.infoNeighborsEl){this.infoNeighborsEl.innerHTML="";const o=document.createElement("span");o.className="k-nb-label",o.innerText="Соседи:",this.infoNeighborsEl.appendChild(o);for(const r of t.neighbors){const a=Bn[r];if(!a)continue;const c=this.progress.completed.includes(r),l=this.progress.unlocked.includes(r),u=document.createElement("button");u.type="button",u.className=`k-nb-pill ${c?"done":l?"open":"locked"}`,u.innerText=`${c?"✓":l?"•":"🔒"} ${a.nameTyv}`,u.addEventListener("click",()=>{this.inspectedId=r,this.render()}),this.infoNeighborsEl.appendChild(u)}}if(this.infoRecordEl){const o=this.progress.bestTimes[t.id];n&&o?(this.infoRecordEl.innerText=`✓ Пройден • ${this.formatTime(o)}`,this.infoRecordEl.className="tuva-record-tag done"):e?(this.infoRecordEl.innerText="Открыт",this.infoRecordEl.className="tuva-record-tag open"):(this.infoRecordEl.innerText="Закрыт",this.infoRecordEl.className="tuva-record-tag locked")}this.goBtn&&(this.goBtn.disabled=!e,this.goBtn.innerText=e?this.activeId===t.id?"▶ Ехать в этом кожууне":`▶ Выбрать: ${t.nameTyv}`:"Сначала пройдите соседа")}}const oo=[{name:"Ралли",back:7.7,up:3.35,lookAhead:11.5,lookY:.95,baseFov:58},{name:"Диорама",back:9.2,up:4.5,lookAhead:6.5,lookY:.9,baseFov:50},{name:"Сверху",back:12,up:15.5,lookAhead:3.5,lookY:.6,baseFov:46}],ol={plain:430,country:45e3};class xy{canvas;renderer;scene;camera;hemiLight;sun;skyDomeMesh;physics;car;track;currentKozhuun;currentWeather;tuvaProgress;tuvaMap;particles;tireTracks;sound;hud;isRunning=!1;stageTime=0;lastTime=0;hasReachedMidpoint=!1;cameraModeIdx=0;activeStation=null;cullTimer=0;pace=new ey;room;loads=0;startsWhenReady=!1;currentCamPos=new R;currentCamTarget=new R;constructor(){J3(),this.canvas=document.getElementById("game-canvas"),this.renderer=new u3({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Au,this.renderer.toneMapping=ml,this.renderer.toneMappingExposure=1.12,this.scene=new Rr;const t=new Ia(this.renderer);this.room=t.fromScene(new Z3,.04).texture,this.scene.environment=this.room,t.dispose(),this.scene.background=new yt(10405096),this.scene.fog=new ur(12900846,.0017),this.skyDomeMesh=new Z(new _e(360,24,16),new Ui({side:on,fog:!1})),this.scene.add(this.skyDomeMesh),this.camera=new wn(oo[0].baseFov,window.innerWidth/window.innerHeight,.5,ol.plain),this.hemiLight=new W3(14412542,3887723,.72),this.scene.add(this.hemiLight),this.sun=new $3(16773590,1.95),this.sun.position.set(95,95,-75),this.sun.castShadow=!0,this.sun.shadow.mapSize.width=2048,this.sun.shadow.mapSize.height=2048,this.sun.shadow.camera.near=10,this.sun.shadow.camera.far=300;const e=38;this.sun.shadow.camera.left=-e,this.sun.shadow.camera.right=e,this.sun.shadow.camera.top=e,this.sun.shadow.camera.bottom=-e,this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.05,this.scene.add(this.sun),this.scene.add(this.sun.target),this.tuvaProgress=No(),this.currentKozhuun=Bn["mongun-taiga"],this.physics=new j3,this.physics.boostReserveMax=this.tuvaProgress.boostReserveLevel,this.physics.applySpec(xo.uaz),this.car=new f5("uaz"),this.scene.add(this.car.mesh),this.particles=new Xx,this.scene.add(this.particles.group),this.tireTracks=new qx,this.scene.add(this.tireTracks.group),this.sound=new ay,this.hud=new dy(()=>this.startStage(),()=>this.resetStage(),()=>this.cycleCamera(),n=>this.selectCar(n),()=>this.pauseToGarage(),()=>this.rerollWeather(),n=>{this.hud.hideOverlayAndStart(),this.loadKozhuunStage(n,!0)},()=>this.buyBoostUpgrade(),()=>this.handleStationPrimary(),()=>this.buyBoostUpgrade()),new ly(this.sound,[document.getElementById("btn-mute"),document.getElementById("btn-overlay-mute")],()=>this.isRunning,n=>this.hud.showSound(n)),this.hud.setCameraModeLabel(oo[0].name),this.hud.updateEconomy(this.tuvaProgress.rubles,this.tuvaProgress.boostReserveLevel),this.tuvaMap=new vy(this.tuvaProgress,n=>{this.hud.toggleMapModal(!1),this.loadKozhuunStage(n,!0)},()=>{this.tuvaProgress=Nx(),this.hud.setKozhuunInfo(this.currentKozhuun,this.tuvaProgress),this.tuvaMap.updateState(this.currentKozhuun.id,this.tuvaProgress)},()=>{this.tuvaProgress=Ux(),this.loadKozhuunStage(Bn["mongun-taiga"],!1)}),this.loadKozhuunStage(this.currentKozhuun,!1),window.addEventListener("resize",()=>this.onResize()),this.lastTime=performance.now(),requestAnimationFrame(n=>this.tick(n))}async applySkyTheme(t,e){this.particles.setWeatherMode(e.particleKind,e.windX),this.physics.weatherGripFactor=e.gripFactor,this.hud.setWeatherInfo(e);const n=this.track?.country;if(this.showCountry(!!n),n){this.scene.background=null,this.scene.fog=new ur(16777215,1e-7),this.hemiLight.intensity=0;const d=()=>this.track?.country===n&&this.currentWeather===e;await n.turnTo(e,this.scene,this.sun,d);return}const s=e.skyTopOverride||t.skyTop,o=e.skyBottomOverride||t.skyBottom,r=document.createElement("canvas");r.width=4,r.height=256;const a=r.getContext("2d"),c=a.createLinearGradient(0,0,0,256);c.addColorStop(0,s),c.addColorStop(.55,o),c.addColorStop(1,o),a.fillStyle=c,a.fillRect(0,0,4,256);const l=new an(r);l.colorSpace=Ne;const u=this.skyDomeMesh.material;u.map&&u.map.dispose(),u.map=l,u.needsUpdate=!0;const h=new yt(t.fogColor);e.fogTintHex!==void 0&&e.fogTintWeight&&h.lerp(new yt(e.fogTintHex),e.fogTintWeight),this.scene.background=h,this.scene.fog=new ur(h.getHex(),t.fogDensity*e.fogMultiplier),this.sun.color.setHex(e.sunColor),this.sun.intensity=e.sunIntensity,this.hemiLight.color.setHex(e.hemiSky),this.hemiLight.groundColor.setHex(e.hemiGround),this.hemiLight.intensity=e.hemiIntensity}showCountry(t){const{camera:e,renderer:n,scene:s,sun:o}=this;Jt.uAirOn.value=t?1:0,this.skyDomeMesh.visible=!t,n.toneMapping=t?Cu:ml,n.toneMappingExposure=t?1:1.12,t||(s.environment=this.room,s.environmentIntensity=1),e.far=t?ol.country:ol.plain,e.updateProjectionMatrix();const r=t?54:38,{shadow:a}=o;Object.assign(a.camera,{left:-r,right:r,top:r,bottom:-r,far:t?420:300}),a.camera.updateProjectionMatrix(),a.normalBias=t?.09:.05;const c=t?Rn.shadow:2048;a.mapSize.x!==c&&(a.mapSize.set(c,c),a.map?.dispose(),a.map=null),this.setSharpness()}setSharpness(){const t=this.track?.country?Rn.ratio:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,t)*this.pace.scale)}rerollWeather(){this.currentWeather=el(this.currentKozhuun,this.currentWeather?.id),this.applySkyTheme(this.currentKozhuun,this.currentWeather).catch(t=>console.warn("No sky:",t))}async loadKozhuunStage(t,e){const n=++this.loads;if(this.currentKozhuun=t,this.currentWeather=el(t),qd(t.id)){try{await Zn.load(this.renderer,t.id,this.currentWeather)}catch(r){console.warn("The stage gets its plain look:",r)}if(n!==this.loads)return}this.track&&(this.scene.remove(this.track.sceneGroup),this.track.country?.dispose(),this.track.sceneGroup.traverse(r=>r.geometry?.dispose())),this.track=Wx(t,this.renderer),this.scene.add(this.track.sceneGroup),this.applySkyTheme(t,this.currentWeather).catch(r=>console.warn("No sky:",r)),this.physics.surfaceSampler=this.track.surfaceSampler,this.physics.reset(this.track.startPosition,this.track.startYaw),this.tireTracks.reset(),this.hud.setKozhuunInfo(t,this.tuvaProgress),this.hud.setMinimapTrack(this.track.minimapPoints),this.hud.resetDrivenPath(this.track.startPosition.x,this.track.startPosition.z,this.track.startYaw),this.tuvaMap.updateState(t.id,this.tuvaProgress,t.id),this.car.update(this.physics.position,this.physics.yaw,0,0,0,0,!1,.016);const s=new R(-Math.sin(this.physics.yaw),0,-Math.cos(this.physics.yaw)),o=oo[0];this.currentCamPos.copy(this.physics.position).sub(s.clone().multiplyScalar(o.back)).add(new R(0,o.up,0)),this.currentCamTarget.copy(this.physics.position).add(s.clone().multiplyScalar(o.lookAhead)),e||this.startsWhenReady?(this.startsWhenReady=!1,this.hud.hideOverlayAndStart(),this.startStage()):(this.isRunning=!1,this.stageTime=0)}startStage(){if(!this.track){this.startsWhenReady=!0;return}this.sound.init(),this.tireTracks.reset(),this.resetAnimals(),this.physics.reset(this.track.startPosition,this.track.startYaw),this.hud.resetDrivenPath(this.track.startPosition.x,this.track.startPosition.z,this.track.startYaw),this.stageTime=0,this.hasReachedMidpoint=!1,this.isRunning=!0}resetStage(){this.track&&(this.tireTracks.reset(),this.resetAnimals(),this.resetServicePoints(),this.currentWeather=el(this.currentKozhuun,this.currentWeather?.id),this.applySkyTheme(this.currentKozhuun,this.currentWeather).catch(t=>console.warn("No sky:",t)),this.physics.boostReserveMax=this.tuvaProgress.boostReserveLevel,this.physics.reset(this.track.startPosition,this.track.startYaw),this.hud.resetDrivenPath(this.track.startPosition.x,this.track.startPosition.z,this.track.startYaw),this.hud.updateEconomy(this.tuvaProgress.rubles,this.tuvaProgress.boostReserveLevel),this.hud.setStationPrompt(null,this.tuvaProgress.rubles,this.tuvaProgress.boostReserveLevel),this.activeStation=null,this.stageTime=0,this.hasReachedMidpoint=!1,this.isRunning=!0)}resetServicePoints(){for(const t of this.track.servicePoints)t.collected=!1,t.kind==="canister"&&(t.mesh.visible=!0)}buyBoostUpgrade(){if(this.tuvaProgress.boostReserveLevel>=3){this.hud.showToast("⚡ Запас ускорения уже на максимуме (×3)!");return}const t=this.tuvaProgress.boostReserveLevel===1?1800:3200,e=Ox(t);if(!e){this.hud.showToast(`❌ Не хватает рублей (нужно ${t.toLocaleString("ru-RU")} ₽)`);return}this.tuvaProgress=e,this.physics.boostReserveMax=e.boostReserveLevel,this.physics.boostFuel=e.boostReserveLevel,this.hud.updateEconomy(e.rubles,e.boostReserveLevel),this.hud.setStationPrompt(this.activeStation,e.rubles,e.boostReserveLevel),this.hud.showToast(`⚡ Куплен запас ускорения ×${e.boostReserveLevel}!`),this.sound.playPop()}handleStationPrimary(){if(!this.activeStation)return;const t=Fx(300);if(!t){this.hud.showToast("❌ Не хватает рублей (нужно 300 ₽)");return}this.tuvaProgress=t,this.physics.boostFuel=this.physics.boostReserveMax,this.hud.updateEconomy(t.rubles,t.boostReserveLevel),this.hud.setStationPrompt(this.activeStation,t.rubles,t.boostReserveLevel),this.hud.showToast(`⚡ Нитро пополнено до ×${this.physics.boostReserveMax} (-300 ₽)!`),this.sound.playPop()}updateServicePoints(t){let e=null;for(const o of this.track.servicePoints){const r=o.mesh.userData.spinProp;r&&(r.rotation.y+=t*2.2),o.kind==="canister"&&!o.collected&&(o.mesh.rotation.y+=t*1.8);const a=this.physics.position.x-o.position.x,c=this.physics.position.z-o.position.z;a*a+c*c>o.radius*o.radius||(o.kind==="canister"&&!o.collected?(o.collected=!0,o.mesh.visible=!1,this.physics.boostFuel=Math.min(this.physics.boostReserveMax,this.physics.boostFuel+1),this.hud.showToast("⚡ Канистра Нитро: +1.0 заряд ускорения!"),this.sound.playPop()):o.kind==="ovaa_shrine"&&!o.collected?(o.collected=!0,this.physics.boostFuel=Math.min(this.physics.boostReserveMax,this.physics.boostFuel+.85),this.hud.showToast("🙏 Дух Оваа наполнил Нитро!"),this.sound.playPop()):(o.kind==="azs"||o.kind==="boost_shop")&&(e={kind:o.kind,name:o.name}))}const n=this.activeStation?`${this.activeStation.kind}:${this.activeStation.name}`:"",s=e?`${e.kind}:${e.name}`:"";n!==s&&(this.activeStation=e,this.hud.setStationPrompt(e,this.tuvaProgress.rubles,this.tuvaProgress.boostReserveLevel))}resetAnimals(){for(const t of this.track.animals)t.position.copy(t.homePos),t.mesh.position.copy(t.homePos),t.mesh.rotation.set(0,t.heading,0),t.state="walk",t.stateTimer=2,t.hitVelocity.set(0,0,0)}cycleCamera(){this.cameraModeIdx=(this.cameraModeIdx+1)%oo.length,this.hud.setCameraModeLabel(oo[this.cameraModeIdx].name)}pauseToGarage(){this.track&&(this.isRunning=!1,this.stageTime=0,this.hud.clearInputs(),this.hud.setStationPrompt(null,this.tuvaProgress.rubles,this.tuvaProgress.boostReserveLevel),this.activeStation=null,this.sound.pauseEngine(),this.physics.reset(this.track.startPosition,this.track.startYaw),this.tireTracks.reset(),this.car.update(this.physics.position,this.physics.yaw,0,0,0,0,!1,.016))}selectCar(t){this.car.setCarModel(t),this.physics.applySpec(xo[t]),this.sound.chooseCar(t,!0)}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}tick(t){if(requestAnimationFrame(r=>this.tick(r)),!this.track)return;this.pace.frame(t-this.lastTime)?.rescaled&&this.setSharpness();const e=Math.min((t-this.lastTime)/1e3,.05);if(this.lastTime=t,this.isRunning){this.stageTime+=e,this.hud.autoGas&&this.hud.inputs.brake===0&&(this.hud.inputs.throttle=1),this.physics.update(e,this.hud.inputs);const r=this.hud.inputs.brake>0||this.hud.inputs.handbrake;this.car.update(this.physics.position,this.physics.yaw,this.physics.pitch,this.physics.roll,this.physics.steerAngle,this.physics.speedKmh,r,e,this.physics.slope),this.sound.updateEngine({rpm:this.physics.rpm,throttle:this.hud.inputs.throttle,brake:this.hud.inputs.brake,isBoosting:this.physics.isBoosting,gear:this.physics.gear,speedKmh:this.physics.speedKmh}),this.sound.updateTireSlip(this.physics.lateralSlip);const a=new R(-Math.sin(this.physics.yaw),0,-Math.cos(this.physics.yaw)),c=this.car.rearLeftWheel.getWorldPosition(new R),l=this.car.rearRightWheel.getWorldPosition(new R),u=this.physics.isDrifting||r&&this.physics.speedKmh>8||this.physics.isOffRoad&&this.physics.speedKmh>5,h=this.physics.position.y-.32;if(this.tireTracks.emit(c,l,this.physics.yaw,h,u),(this.physics.isDrifting||this.physics.isBoosting||this.physics.isOffRoad||this.hud.inputs.throttle>0&&this.physics.speedKmh>6)&&this.physics.speedKmh>3){const y=this.physics.isDrifting||this.physics.isOffRoad?.95:Math.min(.45+this.physics.speedKmh/140,.85),M=this.currentKozhuun.sprayColor;if(this.particles.spawnTireRoost(c,this.physics.velocity,a,this.physics.isOffRoad,y,M),this.particles.spawnTireRoost(l,this.physics.velocity,a,this.physics.isOffRoad,y,M),this.physics.isOffRoad||this.physics.isDrifting){const x=this.car.frontLeftWheel.getWorldPosition(new R),b=this.car.frontRightWheel.getWorldPosition(new R);this.particles.spawnTireRoost(x,this.physics.velocity,a,this.physics.isOffRoad,y*.55,M),this.particles.spawnTireRoost(b,this.physics.velocity,a,this.physics.isOffRoad,y*.55,M)}}if(this.physics.isBoosting&&this.particles.spawnNitroFlame(this.car.exhaustPoint,a),this.physics.health<50&&Math.random()<.35){const y=this.physics.position.clone().addScaledVector(a,1.4).add(new R(0,.9,0));this.particles.spawnSmoke(y,!0)}this.hud.inputs.throttle===0&&this.physics.rpm>.78&&Math.random()<.08&&(this.sound.playPop(),this.particles.spawnBackfire(this.car.exhaustPoint)),this.checkObstacleCollisions();const f=this.track.getClosestProgress(this.physics.position);if(f>.4&&(this.hasReachedMidpoint=!0),this.hasReachedMidpoint&&f>=.972&&this.stageTime>15){this.isRunning=!1,this.hud.clearInputs(),this.sound.pauseEngine();const y=Math.floor(this.stageTime/60),M=Math.floor(this.stageTime%60),x=Math.floor(this.stageTime%1*100),b=`${y.toString().padStart(2,"0")}:${M.toString().padStart(2,"0")}.${x.toString().padStart(2,"0")}`,w=kx(this.currentKozhuun.id,this.stageTime,this.physics.driftScore),L=800+Math.min(1200,Math.round(this.physics.driftScore*.25));this.tuvaProgress=Bx(L),this.hud.updateEconomy(this.tuvaProgress.rubles,this.tuvaProgress.boostReserveLevel),this.hud.showToast(`💰 Финиш! +${L.toLocaleString("ru-RU")} ₽`),this.tuvaMap.updateState(this.currentKozhuun.id,this.tuvaProgress,w.newlyUnlocked[0]||this.currentKozhuun.id),this.hud.showFinish(b,this.physics.driftScore,w.newlyUnlocked,this.tuvaProgress.unlocked.length)}this.updateServicePoints(e);const g=this.track.getPaceNote(f),v=parseInt(this.currentKozhuun.elevationText,10)||1e3,p=this.physics.position.y,m=Math.round(this.track.seaLevel===null?v+Math.max(0,p)*1.65:this.track.seaLevel+p);this.hud.update(this.physics.speedKmh,this.physics.gear,this.physics.rpm,this.stageTime,f,this.physics.driftScore,this.physics.driftMultiplier,this.physics.isDrifting,g,this.physics.position.x,this.physics.position.z,this.physics.yaw,m,this.physics.boostFuel,this.physics.isBoosting,this.physics.health,this.physics.boostReserveMax)}this.updateLivingWorld(e,t);const n=this.track.animatedOvaa.userData.ribbons;if(n){const r=t*.004;for(const a of n){const c=a.userData.phase||0;a.rotation.z=.72+Math.sin(r+c)*.22,a.rotation.x=.2+Math.cos(r*1.3+c)*.14}}this.particles.update(e,this.physics.position);const s=this.currentWeather?this.currentWeather.sunElevation:1;if(this.sun.position.set(this.physics.position.x+95,this.physics.position.y+95*s,this.physics.position.z-75),this.sun.target.position.copy(this.physics.position),this.track.country){const{yaw:r}=this.physics,{target:a}=this.sun;a.position.x=Math.round((a.position.x-Math.sin(r)*26)/2)*2,a.position.y=Math.round(a.position.y/2)*2,a.position.z=Math.round((a.position.z-Math.cos(r)*26)/2)*2,this.sun.position.copy(a.position).addScaledVector(Jt.uSun.value,210)}if(this.sun.target.updateMatrixWorld(),!this.isRunning&&this.stageTime===0){const r=t*45e-5,a=6.2*this.car.size,c=this.physics.position.x+Math.sin(r)*a,l=this.physics.position.z+Math.cos(r)*a,u=this.track.terrainHeightAt(c,l)+1.25,h=Math.max(this.physics.position.y+1.85*this.car.size,u);this.camera.position.lerp(new R(c,h,l),Math.min(4*e,1)),this.camera.lookAt(this.physics.position.x,this.physics.position.y+.15,this.physics.position.z)}else{const r=oo[this.cameraModeIdx],a=1+(this.car.size-1)*.6,c=new R(-Math.sin(this.physics.yaw),0,-Math.cos(this.physics.yaw)),l=this.physics.position.clone().sub(c.clone().multiplyScalar(r.back*a)).add(new R(0,r.up*a,0)),u=this.track.terrainHeightAt(l.x,l.z)+1.8;l.y<u&&(l.y=u),this.currentCamPos.lerp(l,Math.min(6*e,1)),this.camera.position.copy(this.currentCamPos);const h=this.physics.isBoosting?8.5:0,d=r.baseFov+Math.min(this.physics.speedKmh*.09,10)+h;this.camera.fov+=(d-this.camera.fov)*Math.min(6*e,1),this.camera.updateProjectionMatrix();const f=this.physics.velocity.lengthSq()>4?this.physics.velocity.clone().normalize():c,v=c.clone().lerp(f,.35).normalize().multiplyScalar(r.lookAhead),p=this.physics.position.clone().add(new R(0,r.lookY,0)).add(v);if(this.currentCamTarget.lerp(p,Math.min(8.5*e,1)),this.camera.lookAt(this.currentCamTarget),this.physics.impactShake>.01){const m=this.physics.impactShake*.42;this.camera.position.x+=(Math.random()-.5)*m,this.camera.position.y+=(Math.random()-.5)*m*.7}}if(this.skyDomeMesh.position.copy(this.camera.position),this.cullTimer+=e,this.cullTimer>=.1){this.cullTimer=0;const r=this.camera.position.x,a=this.camera.position.z;for(const c of this.track.cullableProps){const l=c.x-r,u=c.z-a;c.obj.visible=l*l+u*u<c.maxDistSq}}const{country:o}=this.track;o&&(o.update(t*.001,this.camera),o.reflect(this.renderer,this.scene,this.camera)),this.renderer.render(this.scene,this.camera)}checkObstacleCollisions(){for(const e of this.track.obstacles){const n=this.physics.position.x-e.x,s=this.physics.position.z-e.z,o=1.25+e.radius,r=n*n+s*s;if(r<o*o&&r>1e-5){const a=Math.sqrt(r),c=n/a,l=s/a;if(this.physics.position.x=e.x+c*(o+.05),this.physics.position.z=e.z+l*(o+.05),this.physics.speedKmh>10){const u=Math.min(22,4+this.physics.speedKmh*.16);this.physics.applyImpact(c,l,u,4.5),this.sound.playCrash(Math.min(this.physics.speedKmh/60,1)),this.hud.triggerDamageFlash()}}}}updateLivingWorld(t,e){Ua.uTime.value=e*.001,this.track.waterTex&&(this.track.waterTex.offset.y-=t*.42);const n=this.currentWeather?.id;Ua.uWindStrength.value=n==="blizzard"||n==="sandstorm"?1.85:n==="rain"?1.35:.9;const s=new R().setFromMatrixColumn(this.camera.matrixWorld,0);for(const o of this.track.eagles){o.angle+=o.angularSpeed*t;const r=o.center.x+Math.cos(o.angle)*o.radius,a=o.center.z+Math.sin(o.angle)*o.radius,c=o.altitude+Math.sin(o.angle*2)*2.2,l=-Math.sin(o.angle)*o.angularSpeed,u=Math.cos(o.angle)*o.angularSpeed;o.mesh.position.set(r,c,a),o.mesh.rotation.y=Math.atan2(-l,-u),o.mesh.rotation.z=o.angularSpeed>0?-.22:.22;const h=Math.sin(e*.008+o.angle*3)*.32,d=o.mesh.userData.leftWing,f=o.mesh.userData.rightWing;if(d&&(d.rotation.z=h),f&&(f.rotation.z=-h),this.isRunning){const g=o.mesh.position.distanceTo(this.physics.position);if(g<54&&Math.random()<.008){const v=o.mesh.position.clone().sub(this.camera.position).normalize();this.sound.playAnimalVoice("eagle",v.dot(s),g)}}}if(Math.random()<.25)for(const o of this.track.chimneyPositions)o.distanceToSquared(this.physics.position)<22500&&this.particles.spawnSmoke(o,!1);for(const o of this.track.animals){const r=o.position.x-this.physics.position.x,a=o.position.z-this.physics.position.z,c=r*r+a*a,l=Math.sqrt(c);if(o.state==="hit"){o.stateTimer-=t,o.position.addScaledVector(o.hitVelocity,t),o.hitVelocity.multiplyScalar(Math.exp(-4.5*t)),o.position.y=this.track.terrainHeightAt(o.position.x,o.position.z),o.mesh.position.copy(o.position),o.mesh.rotation.z=fe.lerp(o.mesh.rotation.z,Math.PI*.42,Math.min(8*t,1)),o.stateTimer<=0&&(o.mesh.rotation.z=0,o.state="flee",o.stateTimer=3.5);continue}if(this.isRunning&&l<2.25&&this.physics.speedKmh>8){const F=r/(l||1),rt=a/(l||1);o.state="hit",o.stateTimer=2.6,o.hitVelocity.set(F*9.5,0,rt*9.5);const ct=o.kind==="yak"||o.kind==="camel"?Math.min(28,8+this.physics.speedKmh*.22):Math.min(24,6+this.physics.speedKmh*.18);this.physics.applyImpact(-F,-rt,ct,4.2),this.sound.playCrash(Math.min(this.physics.speedKmh/55,1)),this.sound.playAnimalVoice(o.kind,0,4),this.hud.triggerDamageFlash(),this.particles.spawnTireRoost(o.position,this.physics.velocity,new R(F,0,rt),!0,1,this.currentKozhuun.sprayColor);continue}const u=this.physics.isBoosting?32:22;if(this.isRunning&&l<u&&this.physics.speedKmh>9){if(o.state!=="flee"){const F=o.position.clone().sub(this.camera.position).normalize();this.sound.playAnimalVoice(o.kind,F.dot(s),l)}o.state="flee",o.stateTimer=2.6}let h=0;if(o.state==="flee"){o.stateTimer-=t;const F=r/(l||1),rt=a/(l||1),Q=Math.atan2(-F,-rt);o.heading=this.lerpAngle(o.heading,Q,1-Math.exp(-6.5*t)),h=o.kind==="wolf"?9:o.kind==="roe_deer"||o.kind==="horse"||o.kind==="reindeer"?8.2:o.kind==="argali"?6.9:5.2,o.stateTimer<=0&&l>28&&(o.state="walk",o.stateTimer=4)}else if(o.state==="walk"){o.stateTimer-=t;const F=o.patrolTarget.x-o.position.x,rt=o.patrolTarget.z-o.position.z,Q=Math.sqrt(F*F+rt*rt);if(Q<1.2){const ct=o.homePos.clone();o.homePos.copy(o.patrolTarget),o.patrolTarget.copy(ct),o.state="graze",o.stateTimer=2.2+Math.random()*3}else{const ct=Math.atan2(-F/Q,-rt/Q);o.heading=this.lerpAngle(o.heading,ct,1-Math.exp(-3.2*t)),h=o.speed}}else o.stateTimer-=t,o.stateTimer<=0&&(o.state="walk",o.stateTimer=5);if(h>.05){o.position.x+=-Math.sin(o.heading)*h*t,o.position.z+=-Math.cos(o.heading)*h*t;for(const F of this.track.animals){if(F===o||F.state==="hit")continue;const rt=o.position.x-F.position.x,Q=o.position.z-F.position.z,ct=rt*rt+Q*Q;if(ct>.01&&ct<4.4){const Mt=Math.sqrt(ct),Bt=(2.1-Mt)*1.6*t;o.position.x+=rt/Mt*Bt,o.position.z+=Q/Mt*Bt}}}const d=this.track.terrainHeightAt(o.position.x,o.position.z);o.position.y=d;const f=-Math.sin(o.heading),g=-Math.cos(o.heading),v=Math.cos(o.heading),p=-Math.sin(o.heading),m=this.track.terrainHeightAt(o.position.x+f*.65,o.position.z+g*.65),y=this.track.terrainHeightAt(o.position.x-f*.65,o.position.z-g*.65),M=this.track.terrainHeightAt(o.position.x+v*.5,o.position.z+p*.5),x=this.track.terrainHeightAt(o.position.x-v*.5,o.position.z-p*.5),b=Math.atan2(m-y,1.3),w=Math.atan2(x-M,1),L=o.state==="flee"&&h>3;o.phase+=t*(L?14.5:h>.1?6:1.7);const E=L?Math.abs(Math.sin(o.phase))*.14:h>.1?Math.abs(Math.sin(o.phase))*.035:0,_=L?Math.cos(o.phase)*.09:0;o.mesh.position.set(o.position.x,d+E,o.position.z),o.mesh.rotation.y=o.heading;const S=1-Math.exp(-9*t);o.mesh.rotation.x=fe.lerp(o.mesh.rotation.x,b+_,S),o.mesh.rotation.z=fe.lerp(o.mesh.rotation.z,w,S);const C=o.mesh.userData.legs,D=o.mesh.userData.lowerLegs;if(C&&C.length===4)if(L){const F=Math.sin(o.phase)*.62,rt=Math.sin(o.phase+2.55)*.64,Q=[F,F*.92,rt,rt*.92];for(let ct=0;ct<4;ct++){const Mt=C[ct].userData.baseAngle??0;if(C[ct].rotation.x=fe.lerp(C[ct].rotation.x,Mt+Q[ct],S),D&&D[ct]){const Bt=D[ct].userData.baseAngle??0,st=Math.max(0,-Math.cos(o.phase+(ct>=2?2.55:0)))*(ct>=2?.65:.92);D[ct].rotation.x=fe.lerp(D[ct].rotation.x,Bt+st,S)}}}else if(h>.1){const F=Math.sin(o.phase)*.34,rt=[F,-F,-F,F];for(let Q=0;Q<4;Q++){const ct=C[Q].userData.baseAngle??0;if(C[Q].rotation.x=fe.lerp(C[Q].rotation.x,ct+rt[Q],S),D&&D[Q]){const Mt=D[Q].userData.baseAngle??0,Bt=Math.max(0,Math.cos(o.phase+(Q===1||Q===2?Math.PI:0)))*.42;D[Q].rotation.x=fe.lerp(D[Q].rotation.x,Mt+Bt,S)}}}else for(let F=0;F<4;F++){const rt=C[F].userData.baseAngle??0;if(C[F].rotation.x=fe.lerp(C[F].rotation.x,rt,S),D&&D[F]){const Q=D[F].userData.baseAngle??0;D[F].rotation.x=fe.lerp(D[F].rotation.x,Q,S)}}const z=o.mesh.userData.neck,U=o.mesh.userData.head,O=o.mesh.userData.tail,H=o.mesh.userData.tailTip,K=o.mesh.userData.ears;if(z){const F=o.state==="graze"&&Math.sin(o.phase*.35)>.65?-.35:0,rt=o.state==="graze"?.56+F+Math.sin(o.phase)*.08:L?.22:Math.sin(o.phase)*.05;z.rotation.x=fe.lerp(z.rotation.x,rt,S)}if(U){const F=o.state==="graze"?.22+Math.sin(o.phase*1.8)*.12:Math.sin(o.phase)*.06,rt=o.state==="graze"?Math.sin(o.phase*.42)*.24:L?0:Math.sin(o.phase*.5)*.12;U.rotation.x=fe.lerp(U.rotation.x,F,S),U.rotation.y=fe.lerp(U.rotation.y,rt,S*.65)}if(K&&K.length===2){const F=Math.sin(e*.006+o.homePos.x)>.88?.28:.04*Math.sin(o.phase*1.7);K[0].rotation.x=fe.lerp(K[0].rotation.x,-.15+F,S),K[1].rotation.x=fe.lerp(K[1].rotation.x,-.15-F*.7,S)}if(O){const F=O.userData.baseAngle??.35;O.rotation.x=fe.lerp(O.rotation.x,F+(L?.42:0),S),O.rotation.z=Math.sin(o.phase*(L?1.5:1.1))*(L?.34:.18)}H&&(H.rotation.z=Math.sin(o.phase*(L?1.5:1.1)-.85)*(L?.48:.26)),L&&l<36&&Math.random()<.25&&this.particles.spawnTireRoost(o.position,new R(f*h*.3,0,g*h*.3),new R(-f,.2,-g),!1,.35,this.currentKozhuun.sprayColor)}}lerpAngle(t,e,n){let s=e-t;for(;s<-Math.PI;)s+=Math.PI*2;for(;s>Math.PI;)s-=Math.PI*2;return t+s*n}}window.addEventListener("DOMContentLoaded",()=>{new xy});
