(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const va="170",ih=0,ka=1,sh=2,sl=1,rl=2,bn=3,qn=0,Ve=1,en=2,Wn=0,Hi=1,Ba=2,Oa=3,Ga=4,rh=5,ii=100,oh=101,ah=102,ch=103,lh=104,hh=200,uh=201,dh=202,fh=203,bo=204,Eo=205,ph=206,mh=207,gh=208,vh=209,_h=210,xh=211,yh=212,Mh=213,Lh=214,To=0,Ao=1,Co=2,Yi=3,Ro=4,Po=5,Io=6,Do=7,ol=0,Sh=1,wh=2,Xn=0,bh=1,Eh=2,Th=3,al=4,Ah=5,Ch=6,Rh=7,cl=300,Ki=301,$i=302,Uo=303,No=304,Tr=306,Ke=1e3,Tn=1001,Fo=1002,dn=1003,Ph=1004,Ns=1005,_n=1006,Br=1007,ri=1008,Pn=1009,ll=1010,hl=1011,Ss=1012,_a=1013,oi=1014,An=1015,Cs=1016,xa=1017,ya=1018,Zi=1020,ul=35902,dl=1021,fl=1022,un=1023,pl=1024,ml=1025,Wi=1026,Ji=1027,gl=1028,Ma=1029,vl=1030,La=1031,Sa=1033,pr=33776,mr=33777,gr=33778,vr=33779,zo=35840,ko=35841,Bo=35842,Oo=35843,Go=36196,Vo=37492,Ho=37496,Wo=37808,Xo=37809,qo=37810,Yo=37811,Ko=37812,$o=37813,Zo=37814,Jo=37815,jo=37816,Qo=37817,ta=37818,ea=37819,na=37820,ia=37821,_r=36492,sa=36494,ra=36495,_l=36283,oa=36284,aa=36285,ca=36286,Ih=3200,Dh=3201,xl=0,Uh=1,Hn="",Ce="srgb",Qi="srgb-linear",Ar="linear",ve="srgb",xi=7680,Va=519,Nh=512,Fh=513,zh=514,yl=515,kh=516,Bh=517,Oh=518,Gh=519,la=35044,Ha="300 es",Cn=2e3,Mr=2001;class ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wa=1234567;const _s=Math.PI/180,ws=180/Math.PI;function xn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function wa(i,t){return(i%t+t)%t}function Vh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hh(i,t,e){return i!==t?(e-i)/(t-i):0}function xs(i,t,e){return(1-e)*i+e*t}function Wh(i,t,e,n){return xs(i,t,1-Math.exp(-e*n))}function Xh(i,t=1){return t-Math.abs(wa(i,t*2)-t)}function qh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Yh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Kh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $h(i,t){return i+Math.random()*(t-i)}function Zh(i){return i*(.5-Math.random())}function Jh(i){i!==void 0&&(Wa=i);let t=Wa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jh(i){return i*_s}function Qh(i){return i*ws}function tu(i){return(i&i-1)===0&&i!==0}function eu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function iu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ae={DEG2RAD:_s,RAD2DEG:ws,generateUUID:xn,clamp:De,euclideanModulo:wa,mapLinear:Vh,inverseLerp:Hh,lerp:xs,damp:Wh,pingpong:Xh,smoothstep:qh,smootherstep:Yh,randInt:Kh,randFloat:$h,randFloatSpread:Zh,seededRandom:Jh,degToRad:jh,radToDeg:Qh,isPowerOfTwo:tu,ceilPowerOfTwo:eu,floorPowerOfTwo:nu,setQuaternionFromProperEuler:iu,normalize:ge,denormalize:hn};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ie{constructor(t,e,n,s,r,o,a,c,l){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],x=s[4],_=s[7],R=s[2],E=s[5],b=s[8];return r[0]=o*v+a*y+c*R,r[3]=o*m+a*x+c*E,r[6]=o*p+a*_+c*b,r[1]=l*v+h*y+u*R,r[4]=l*m+h*x+u*E,r[7]=l*p+h*_+u*b,r[2]=d*v+f*y+g*R,r[5]=d*m+f*x+g*E,r[8]=d*p+f*_+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Or.makeScale(t,e)),this}rotate(t){return this.premultiply(Or.makeRotation(-t)),this}translate(t,e){return this.premultiply(Or.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Or=new ie;function Ml(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function su(){const i=Lr("canvas");return i.style.display="block",i}const Xa={};function gs(i){i in Xa||(Xa[i]=!0,console.warn(i))}function ru(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ou(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function au(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ue={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(i.r=Rn(i.r),i.g=Rn(i.g),i.b=Rn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?Ar:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const qa=[.64,.33,.3,.6,.15,.06],Ya=[.2126,.7152,.0722],Ka=[.3127,.329],$a=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Za=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[Qi]:{primaries:qa,whitePoint:Ka,transfer:Ar,toXYZ:$a,fromXYZ:Za,luminanceCoefficients:Ya,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:qa,whitePoint:Ka,transfer:ve,toXYZ:$a,fromXYZ:Za,luminanceCoefficients:Ya,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let yi;class cu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{yi===void 0&&(yi=Lr("canvas")),yi.width=t.width,yi.height=t.height;const n=yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rn(e[n]/255)*255):e[n]=Rn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lu=0;class Ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gr(s[o].image)):r.push(Gr(s[o]))}else r=Gr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Gr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hu=0;class Xe extends ts{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=Tn,s=Tn,r=_n,o=ri,a=un,c=Pn,l=Xe.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=xn(),this.name="",this.source=new Ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ke:t.x=t.x-Math.floor(t.x);break;case Tn:t.x=t.x<0?0:1;break;case Fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ke:t.y=t.y-Math.floor(t.y);break;case Tn:t.y=t.y<0?0:1;break;case Fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=cl;Xe.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,s=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(f+1)/2,R=(p+1)/2,E=(h+d)/4,b=(u+v)/4,P=(g+m)/4;return x>_&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=b/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=b/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uu extends ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Xe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ll(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends uu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Sl extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class du extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class es{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),E=Math.atan2(R,p*y);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}const _=a*y;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ja.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ja.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vr.copy(this).projectOnVector(t),this.sub(Vr)}reflect(t){return this.sub(Vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vr=new T,Ja=new es;class Rs{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,on):on.fromBufferAttribute(r,o),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(t.matrixWorld),this.union(Fs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),zs.subVectors(this.max,cs),Mi.subVectors(t.a,cs),Li.subVectors(t.b,cs),Si.subVectors(t.c,cs),zn.subVectors(Li,Mi),kn.subVectors(Si,Li),$n.subVectors(Mi,Si);let e=[0,-zn.z,zn.y,0,-kn.z,kn.y,0,-$n.z,$n.y,zn.z,0,-zn.x,kn.z,0,-kn.x,$n.z,0,-$n.x,-zn.y,zn.x,0,-kn.y,kn.x,0,-$n.y,$n.x,0];return!Hr(e,Mi,Li,Si,zs)||(e=[1,0,0,0,1,0,0,0,1],!Hr(e,Mi,Li,Si,zs))?!1:(ks.crossVectors(zn,kn),e=[ks.x,ks.y,ks.z],Hr(e,Mi,Li,Si,zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yn=[new T,new T,new T,new T,new T,new T,new T,new T],on=new T,Fs=new Rs,Mi=new T,Li=new T,Si=new T,zn=new T,kn=new T,$n=new T,cs=new T,zs=new T,ks=new T,Zn=new T;function Hr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zn.fromArray(i,r);const a=s.x*Math.abs(Zn.x)+s.y*Math.abs(Zn.y)+s.z*Math.abs(Zn.z),c=t.dot(Zn),l=e.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const fu=new Rs,ls=new T,Wr=new T;class Cr{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):fu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);const e=ls.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(Wr)),this.expandByPoint(ls.copy(t.center).sub(Wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new T,Xr=new T,Bs=new T,Bn=new T,qr=new T,Os=new T,Yr=new T;class wl{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xr.copy(t).add(e).multiplyScalar(.5),Bs.copy(e).sub(t).normalize(),Bn.copy(this.origin).sub(Xr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Bs),a=Bn.dot(this.direction),c=-Bn.dot(Bs),l=Bn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xr).addScaledVector(Bs,d),f}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);const n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,s,r){qr.subVectors(e,t),Os.subVectors(n,t),Yr.crossVectors(qr,Os);let o=this.direction.dot(Yr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bn.subVectors(this.origin,t);const c=a*this.direction.dot(Os.crossVectors(Bn,Os));if(c<0)return null;const l=a*this.direction.dot(qr.cross(Bn));if(l<0||c+l>o)return null;const h=-a*Bn.dot(Yr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/wi.setFromMatrixColumn(t,0).length(),r=1/wi.setFromMatrixColumn(t,1).length(),o=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pu,t,mu)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),On.crossVectors(n,Ze),On.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),On.crossVectors(n,Ze)),On.normalize(),Gs.crossVectors(Ze,On),s[0]=On.x,s[4]=Gs.x,s[8]=Ze.x,s[1]=On.y,s[5]=Gs.y,s[9]=Ze.y,s[2]=On.z,s[6]=Gs.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],x=n[7],_=n[11],R=n[15],E=s[0],b=s[4],P=s[8],S=s[12],M=s[1],C=s[5],N=s[9],G=s[13],q=s[2],J=s[6],W=s[10],Y=s[14],z=s[3],rt=s[7],lt=s[11],pt=s[15];return r[0]=o*E+a*M+c*q+l*z,r[4]=o*b+a*C+c*J+l*rt,r[8]=o*P+a*N+c*W+l*lt,r[12]=o*S+a*G+c*Y+l*pt,r[1]=h*E+u*M+d*q+f*z,r[5]=h*b+u*C+d*J+f*rt,r[9]=h*P+u*N+d*W+f*lt,r[13]=h*S+u*G+d*Y+f*pt,r[2]=g*E+v*M+m*q+p*z,r[6]=g*b+v*C+m*J+p*rt,r[10]=g*P+v*N+m*W+p*lt,r[14]=g*S+v*G+m*Y+p*pt,r[3]=y*E+x*M+_*q+R*z,r[7]=y*b+x*C+_*J+R*rt,r[11]=y*P+x*N+_*W+R*lt,r[15]=y*S+x*G+_*Y+R*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+v*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,x=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,_=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,R=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,E=e*y+n*x+s*_+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=y*b,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*b,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*b,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*b,t[4]=x*b,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*b,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*b,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*b,t[8]=_*b,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*b,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*b,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*b,t[12]=R*b,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*b,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*b,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,y=c*l,x=c*h,_=c*u,R=n.x,E=n.y,b=n.z;return s[0]=(1-(v+p))*R,s[1]=(f+_)*R,s[2]=(g-x)*R,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(d+p))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+x)*b,s[9]=(m-y)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=wi.set(s[0],s[1],s[2]).length();const o=wi.set(s[4],s[5],s[6]).length(),a=wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],an.copy(this);const l=1/r,h=1/o,u=1/a;return an.elements[0]*=l,an.elements[1]*=l,an.elements[2]*=l,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,e.setFromRotationMatrix(an),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Cn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Cn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Mr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Cn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h;let g,v;if(a===Cn)g=(o+r)*u,v=-2*u;else if(a===Mr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wi=new T,an=new xe,pu=new T(0,0,0),mu=new T(1,1,1),On=new T,Gs=new T,Ze=new T,ja=new xe,Qa=new es;class fn{constructor(t=0,e=0,n=0,s=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(De(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ja.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ja,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qa.setFromEuler(this),this.setFromQuaternion(Qa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class bl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gu=0;const tc=new T,bi=new es,Ln=new xe,Vs=new T,hs=new T,vu=new T,_u=new es,ec=new T(1,0,0),nc=new T(0,1,0),ic=new T(0,0,1),sc={type:"added"},xu={type:"removed"},Ei={type:"childadded",child:null},Kr={type:"childremoved",child:null};class Ue extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new T,e=new fn,n=new es,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ie}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(ec,t)}rotateY(t){return this.rotateOnAxis(nc,t)}rotateZ(t){return this.rotateOnAxis(ic,t)}translateOnAxis(t,e){return tc.copy(t).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ec,t)}translateY(t){return this.translateOnAxis(nc,t)}translateZ(t){return this.translateOnAxis(ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vs.copy(t):Vs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(hs,Vs,this.up):Ln.lookAt(Vs,hs,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(Ln),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sc),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xu),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sc),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,_u,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ue.DEFAULT_UP=new T(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new T,Sn=new T,$r=new T,wn=new T,Ti=new T,Ai=new T,rc=new T,Zr=new T,Jr=new T,jr=new T,Qr=new _e,to=new _e,eo=new _e;class nn{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),cn.subVectors(t,e),s.cross(cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){cn.subVectors(s,e),Sn.subVectors(n,e),$r.subVectors(t,e);const o=cn.dot(cn),a=cn.dot(Sn),c=cn.dot($r),l=Sn.dot(Sn),h=Sn.dot($r),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wn.x),c.addScaledVector(o,wn.y),c.addScaledVector(a,wn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Qr.setScalar(0),to.setScalar(0),eo.setScalar(0),Qr.fromBufferAttribute(t,e),to.fromBufferAttribute(t,n),eo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qr,r.x),o.addScaledVector(to,r.y),o.addScaledVector(eo,r.z),o}static isFrontFacing(t,e,n,s){return cn.subVectors(n,e),Sn.subVectors(t,e),cn.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),cn.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ti.subVectors(s,n),Ai.subVectors(r,n),Zr.subVectors(t,n);const c=Ti.dot(Zr),l=Ai.dot(Zr);if(c<=0&&l<=0)return e.copy(n);Jr.subVectors(t,s);const h=Ti.dot(Jr),u=Ai.dot(Jr);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ti,o);jr.subVectors(t,r);const f=Ti.dot(jr),g=Ai.dot(jr);if(g>=0&&f<=g)return e.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ai,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return rc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(rc,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Ti,o).addScaledVector(Ai,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const El={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function no(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=wa(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=no(o,r,t+1/3),this.g=no(o,r,t),this.b=no(o,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=El[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ue.fromWorkingColorSpace(Ge.copy(this),t),Math.round(De(Ge.r*255,0,255))*65536+Math.round(De(Ge.g*255,0,255))*256+Math.round(De(Ge.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(Ge.copy(this),e);const n=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Ce){ue.fromWorkingColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,s=Ge.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(Hs);const n=xs(Gn.h,Hs.h,e),s=xs(Gn.s,Hs.s,e),r=xs(Gn.l,Hs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new vt;vt.NAMES=El;let yu=0;class ui extends ts{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=xn(),this.name="",this.blending=Hi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=Eo,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bo&&(n.blendSrc=this.blendSrc),this.blendDst!==Eo&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Va&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Dn extends ui{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new T,Ws=new ft;class Be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=la,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ws.fromBufferAttribute(this,e),Ws.applyMatrix3(t),this.setXY(e,Ws.x,Ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==la&&(t.usage=this.usage),t}}class Tl extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Al extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Mu=0;const tn=new xe,io=new Ue,Ci=new T,Je=new Rs,us=new Rs,ze=new T;class Te extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ml(t)?Al:Tl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];us.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(Je.min,us.min),Je.expandByPoint(ze),ze.addVectors(Je.max,us.max),Je.expandByPoint(ze)):(Je.expandByPoint(us.min),Je.expandByPoint(us.max))}Je.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ze.fromBufferAttribute(a,l),c&&(Ci.fromBufferAttribute(t,l),ze.add(Ci)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new T,c[P]=new T;const l=new T,h=new T,u=new T,d=new ft,f=new ft,g=new ft,v=new T,m=new T;function p(P,S,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[P].add(v),a[S].add(v),a[M].add(v),c[P].add(m),c[S].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,S=y.length;P<S;++P){const M=y[P],C=M.start,N=M.count;for(let G=C,q=C+N;G<q;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const x=new T,_=new T,R=new T,E=new T;function b(P){R.fromBufferAttribute(s,P),E.copy(R);const S=a[P];x.copy(S),x.sub(R.multiplyScalar(R.dot(S))).normalize(),_.crossVectors(E,S);const C=_.dot(c[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,C)}for(let P=0,S=y.length;P<S;++P){const M=y[P],C=M.start,N=M.count;for(let G=C,q=C+N;G<q;G+=3)b(t.getX(G+0)),b(t.getX(G+1)),b(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new T,r=new T,o=new T,a=new T,c=new T,l=new T,h=new T,u=new T;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Be(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oc=new xe,Jn=new wl,Xs=new Cr,ac=new T,qs=new T,Ys=new T,Ks=new T,so=new T,$s=new T,cc=new T,Zs=new T;class F extends Ue{constructor(t=new Te,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){$s.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(so.fromBufferAttribute(u,t),o?$s.addScaledVector(so,h):$s.addScaledVector(so.sub(e),h))}e.add($s)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(r),Jn.copy(t.ray).recast(t.near),!(Xs.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Xs,ac)===null||Jn.origin.distanceToSquared(ac)>(t.far-t.near)**2))&&(oc.copy(r).invert(),Jn.copy(t.ray).applyMatrix4(oc),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,R=x;_<R;_+=3){const E=a.getX(_),b=a.getX(_+1),P=a.getX(_+2);s=Js(this,p,t,n,l,h,u,E,b,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=Js(this,o,t,n,l,h,u,y,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,R=x;_<R;_+=3){const E=_,b=_+1,P=_+2;s=Js(this,p,t,n,l,h,u,E,b,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,x=m+1,_=m+2;s=Js(this,o,t,n,l,h,u,y,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Lu(i,t,e,n,s,r,o,a){let c;if(t.side===Ve?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===qn,a),c===null)return null;Zs.copy(a),Zs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Zs);return l<e.near||l>e.far?null:{distance:l,point:Zs.clone(),object:i}}function Js(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,qs),i.getVertexPosition(c,Ys),i.getVertexPosition(l,Ks);const h=Lu(i,t,e,n,qs,Ys,Ks,cc);if(h){const u=new T;nn.getBarycoord(cc,qs,Ys,Ks,u),s&&(h.uv=nn.getInterpolatedAttribute(s,a,c,l,u,new ft)),r&&(h.uv1=nn.getInterpolatedAttribute(r,a,c,l,u,new ft)),o&&(h.normal=nn.getInterpolatedAttribute(o,a,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new T,materialIndex:0};nn.getNormal(qs,Ys,Ks,d.normal),h.face=d,h.barycoord=u}return h}class j extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(v,m,p,y,x,_,R,E,b,P,S){const M=_/b,C=R/P,N=_/2,G=R/2,q=E/2,J=b+1,W=P+1;let Y=0,z=0;const rt=new T;for(let lt=0;lt<W;lt++){const pt=lt*C-G;for(let Wt=0;Wt<J;Wt++){const te=Wt*M-N;rt[v]=te*y,rt[m]=pt*x,rt[p]=q,l.push(rt.x,rt.y,rt.z),rt[v]=0,rt[m]=0,rt[p]=E>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Wt/b),u.push(1-lt/P),Y+=1}}for(let lt=0;lt<P;lt++)for(let pt=0;pt<b;pt++){const Wt=d+pt+J*lt,te=d+pt+J*(lt+1),nt=d+(pt+1)+J*(lt+1),ut=d+(pt+1)+J*lt;c.push(Wt,te,ut),c.push(te,nt,ut),z+=6}a.addGroup(f,z,S),f+=z,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new j(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ji(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=ji(i[e]);for(const s in n)t[s]=n[s]}return t}function Su(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const wu={clone:ji,merge:We};var bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends ui{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bu,this.fragmentShader=Eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=Su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Rl extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Cn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new T,lc=new ft,hc=new ft;class je extends Rl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,lc,hc),e.subVectors(hc,lc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ri=-90,Pi=1;class Tu extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je(Ri,Pi,t,e);s.layers=this.layers,this.add(s);const r=new je(Ri,Pi,t,e);r.layers=this.layers,this.add(r);const o=new je(Ri,Pi,t,e);o.layers=this.layers,this.add(o);const a=new je(Ri,Pi,t,e);a.layers=this.layers,this.add(a);const c=new je(Ri,Pi,t,e);c.layers=this.layers,this.add(c);const l=new je(Ri,Pi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Pl extends Xe{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ki,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Au extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new j(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Wn});r.uniforms.tEquirect.value=e;const o=new F(s,r),a=e.minFilter;return e.minFilter===ri&&(e.minFilter=_n),new Tu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const ro=new T,Cu=new T,Ru=new ie;class ei{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ro.subVectors(n,e).cross(Cu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ro),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ru.getNormalMatrix(t),s=this.coplanarPoint(ro).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jn=new Cr,js=new T;class ba{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],y=s[13],x=s[14],_=s[15];if(n[0].setComponents(c-r,d-l,m-f,_-p).normalize(),n[1].setComponents(c+r,d+l,m+f,_+p).normalize(),n[2].setComponents(c+o,d+h,m+g,_+y).normalize(),n[3].setComponents(c-o,d-h,m-g,_-y).normalize(),n[4].setComponents(c-a,d-u,m-v,_-x).normalize(),e===Cn)n[5].setComponents(c+a,d+u,m+v,_+x).normalize();else if(e===Mr)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(t){return jn.center.set(0,0,0),jn.radius=.7071067811865476,jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(js.x=s.normal.x>0?t.max.x:t.min.x,js.y=s.normal.y>0?t.max.y:t.min.y,js.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Il(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pu(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class In extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let x=0;x<l;x++){const _=x*u-r;g.push(_,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const x=y+l*p,_=y+l*(p+1),R=y+1+l*(p+1),E=y+1+l*p;f.push(x,_,E),f.push(_,R,E)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.width,t.height,t.widthSegments,t.heightSegments)}}var Iu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Du=`#ifdef USE_ALPHAHASH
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
#endif`,Uu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ku=`#ifdef USE_AOMAP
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
#endif`,Bu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ou=`#ifdef USE_BATCHING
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
#endif`,Gu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xu=`#ifdef USE_IRIDESCENCE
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
#endif`,qu=`#ifdef USE_BUMPMAP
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
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ed=`#define PI 3.141592653589793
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
} // validated`,nd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,id=`vec3 transformedNormal = objectNormal;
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
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ad=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vd=`#ifdef USE_FOG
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
}`,yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,bd=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cd=`PhysicalMaterial material;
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
#endif`,Rd=`struct PhysicalMaterial {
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
#endif`,Id=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGDEPTHBUF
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
#endif`,Bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gd=`#if defined( USE_POINTS_UV )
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
#endif`,Vd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qd=`#ifdef USE_MORPHNORMALS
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
#endif`,Kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tf=`#ifdef USE_NORMALMAP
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
#endif`,ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,df=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vf=`float getShadowMask() {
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
}`,_f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xf=`#ifdef USE_SKINNING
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
#endif`,yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mf=`#ifdef USE_SKINNING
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
#endif`,Lf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ef=`#ifdef USE_TRANSMISSION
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
#endif`,Tf=`#ifdef USE_TRANSMISSION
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
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const If=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Df=`uniform sampler2D t2D;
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kf=`#include <common>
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
}`,Bf=`#if DEPTH_PACKING == 3200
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
}`,Of=`#define DISTANCE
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
}`,Gf=`#define DISTANCE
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wf=`uniform float scale;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Kf=`#define LAMBERT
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
}`,$f=`#define LAMBERT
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
}`,Zf=`#define MATCAP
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
}`,Jf=`#define MATCAP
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
}`,jf=`#define NORMAL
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
}`,Qf=`#define NORMAL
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
}`,tp=`#define PHONG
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
}`,ep=`#define PHONG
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
}`,np=`#define STANDARD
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
}`,ip=`#define STANDARD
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
}`,sp=`#define TOON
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
}`,rp=`#define TOON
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
}`,op=`uniform float size;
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
}`,cp=`#include <common>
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
}`,lp=`uniform vec3 color;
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
}`,hp=`uniform float rotation;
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
}`,up=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Iu,alphahash_pars_fragment:Du,alphamap_fragment:Uu,alphamap_pars_fragment:Nu,alphatest_fragment:Fu,alphatest_pars_fragment:zu,aomap_fragment:ku,aomap_pars_fragment:Bu,batching_pars_vertex:Ou,batching_vertex:Gu,begin_vertex:Vu,beginnormal_vertex:Hu,bsdfs:Wu,iridescence_fragment:Xu,bumpmap_pars_fragment:qu,clipping_planes_fragment:Yu,clipping_planes_pars_fragment:Ku,clipping_planes_pars_vertex:$u,clipping_planes_vertex:Zu,color_fragment:Ju,color_pars_fragment:ju,color_pars_vertex:Qu,color_vertex:td,common:ed,cube_uv_reflection_fragment:nd,defaultnormal_vertex:id,displacementmap_pars_vertex:sd,displacementmap_vertex:rd,emissivemap_fragment:od,emissivemap_pars_fragment:ad,colorspace_fragment:cd,colorspace_pars_fragment:ld,envmap_fragment:hd,envmap_common_pars_fragment:ud,envmap_pars_fragment:dd,envmap_pars_vertex:fd,envmap_physical_pars_fragment:wd,envmap_vertex:pd,fog_vertex:md,fog_pars_vertex:gd,fog_fragment:vd,fog_pars_fragment:_d,gradientmap_pars_fragment:xd,lightmap_pars_fragment:yd,lights_lambert_fragment:Md,lights_lambert_pars_fragment:Ld,lights_pars_begin:Sd,lights_toon_fragment:bd,lights_toon_pars_fragment:Ed,lights_phong_fragment:Td,lights_phong_pars_fragment:Ad,lights_physical_fragment:Cd,lights_physical_pars_fragment:Rd,lights_fragment_begin:Pd,lights_fragment_maps:Id,lights_fragment_end:Dd,logdepthbuf_fragment:Ud,logdepthbuf_pars_fragment:Nd,logdepthbuf_pars_vertex:Fd,logdepthbuf_vertex:zd,map_fragment:kd,map_pars_fragment:Bd,map_particle_fragment:Od,map_particle_pars_fragment:Gd,metalnessmap_fragment:Vd,metalnessmap_pars_fragment:Hd,morphinstance_vertex:Wd,morphcolor_vertex:Xd,morphnormal_vertex:qd,morphtarget_pars_vertex:Yd,morphtarget_vertex:Kd,normal_fragment_begin:$d,normal_fragment_maps:Zd,normal_pars_fragment:Jd,normal_pars_vertex:jd,normal_vertex:Qd,normalmap_pars_fragment:tf,clearcoat_normal_fragment_begin:ef,clearcoat_normal_fragment_maps:nf,clearcoat_pars_fragment:sf,iridescence_pars_fragment:rf,opaque_fragment:of,packing:af,premultiplied_alpha_fragment:cf,project_vertex:lf,dithering_fragment:hf,dithering_pars_fragment:uf,roughnessmap_fragment:df,roughnessmap_pars_fragment:ff,shadowmap_pars_fragment:pf,shadowmap_pars_vertex:mf,shadowmap_vertex:gf,shadowmask_pars_fragment:vf,skinbase_vertex:_f,skinning_pars_vertex:xf,skinning_vertex:yf,skinnormal_vertex:Mf,specularmap_fragment:Lf,specularmap_pars_fragment:Sf,tonemapping_fragment:wf,tonemapping_pars_fragment:bf,transmission_fragment:Ef,transmission_pars_fragment:Tf,uv_pars_fragment:Af,uv_pars_vertex:Cf,uv_vertex:Rf,worldpos_vertex:Pf,background_vert:If,background_frag:Df,backgroundCube_vert:Uf,backgroundCube_frag:Nf,cube_vert:Ff,cube_frag:zf,depth_vert:kf,depth_frag:Bf,distanceRGBA_vert:Of,distanceRGBA_frag:Gf,equirect_vert:Vf,equirect_frag:Hf,linedashed_vert:Wf,linedashed_frag:Xf,meshbasic_vert:qf,meshbasic_frag:Yf,meshlambert_vert:Kf,meshlambert_frag:$f,meshmatcap_vert:Zf,meshmatcap_frag:Jf,meshnormal_vert:jf,meshnormal_frag:Qf,meshphong_vert:tp,meshphong_frag:ep,meshphysical_vert:np,meshphysical_frag:ip,meshtoon_vert:sp,meshtoon_frag:rp,points_vert:op,points_frag:ap,shadow_vert:cp,shadow_frag:lp,sprite_vert:hp,sprite_frag:up},Et={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},gn={basic:{uniforms:We([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:We([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new vt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:We([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:We([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:We([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new vt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:We([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:We([Et.points,Et.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:We([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:We([Et.common,Et.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:We([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:We([Et.sprite,Et.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:We([Et.common,Et.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:We([Et.lights,Et.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};gn.physical={uniforms:We([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Qs={r:0,b:0,g:0},Qn=new fn,dp=new xe;function fp(i,t,e,n,s,r,o){const a=new vt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const _=g(y);_===null?p(a,c):_&&_.isColor&&(p(_,1),x=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===Tr)?(h===void 0&&(h=new F(new j(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:ji(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qn.copy(x.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dp.makeRotationFromEuler(Qn)),h.material.toneMapped=ue.getTransfer(_.colorSpace)!==ve,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new F(new In(2,2),new Yn({name:"BackgroundMaterial",uniforms:ji(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ue.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(Qs,Cl(i)),n.buffers.color.setClear(Qs.r,Qs.g,Qs.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m}}function pp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(M,C,N,G,q){let J=!1;const W=u(G,N,C);r!==W&&(r=W,l(r.object)),J=f(M,G,N,q),J&&g(M,G,N,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(M,C,N,G),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,N){const G=N.wireframe===!0;let q=n[M.id];q===void 0&&(q={},n[M.id]=q);let J=q[C.id];J===void 0&&(J={},q[C.id]=J);let W=J[G];return W===void 0&&(W=d(c()),J[G]=W),W}function d(M){const C=[],N=[],G=[];for(let q=0;q<e;q++)C[q]=0,N[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:G,object:M,attributes:{},index:null}}function f(M,C,N,G){const q=r.attributes,J=C.attributes;let W=0;const Y=N.getAttributes();for(const z in Y)if(Y[z].location>=0){const lt=q[z];let pt=J[z];if(pt===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),lt===void 0||lt.attribute!==pt||pt&&lt.data!==pt.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function g(M,C,N,G){const q={},J=C.attributes;let W=0;const Y=N.getAttributes();for(const z in Y)if(Y[z].location>=0){let lt=J[z];lt===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor));const pt={};pt.attribute=lt,lt&&lt.data&&(pt.data=lt.data),q[z]=pt,W++}r.attributes=q,r.attributesNum=W,r.index=G}function v(){const M=r.newAttributes;for(let C=0,N=M.length;C<N;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){const N=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;N[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),q[M]!==C&&(i.vertexAttribDivisor(M,C),q[M]=C)}function y(){const M=r.newAttributes,C=r.enabledAttributes;for(let N=0,G=C.length;N<G;N++)C[N]!==M[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function x(M,C,N,G,q,J,W){W===!0?i.vertexAttribIPointer(M,C,N,q,J):i.vertexAttribPointer(M,C,N,G,q,J)}function _(M,C,N,G){v();const q=G.attributes,J=N.getAttributes(),W=C.defaultAttributeValues;for(const Y in J){const z=J[Y];if(z.location>=0){let rt=q[Y];if(rt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){const lt=rt.normalized,pt=rt.itemSize,Wt=t.get(rt);if(Wt===void 0)continue;const te=Wt.buffer,nt=Wt.type,ut=Wt.bytesPerElement,Nt=nt===i.INT||nt===i.UNSIGNED_INT||rt.gpuType===_a;if(rt.isInterleavedBufferAttribute){const Mt=rt.data,zt=Mt.stride,qt=rt.offset;if(Mt.isInstancedInterleavedBuffer){for(let Yt=0;Yt<z.locationSize;Yt++)p(z.location+Yt,Mt.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Yt=0;Yt<z.locationSize;Yt++)m(z.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Yt=0;Yt<z.locationSize;Yt++)x(z.location+Yt,pt/z.locationSize,nt,lt,zt*ut,(qt+pt/z.locationSize*Yt)*ut,Nt)}else{if(rt.isInstancedBufferAttribute){for(let Mt=0;Mt<z.locationSize;Mt++)p(z.location+Mt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Mt=0;Mt<z.locationSize;Mt++)m(z.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Mt=0;Mt<z.locationSize;Mt++)x(z.location+Mt,pt/z.locationSize,nt,lt,pt*ut,pt/z.locationSize*Mt*ut,Nt)}}else if(W!==void 0){const lt=W[Y];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(z.location,lt);break;case 3:i.vertexAttrib3fv(z.location,lt);break;case 4:i.vertexAttrib4fv(z.location,lt);break;default:i.vertexAttrib1fv(z.location,lt)}}}}y()}function R(){P();for(const M in n){const C=n[M];for(const N in C){const G=C[N];for(const q in G)h(G[q].object),delete G[q];delete C[N]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const N in C){const G=C[N];for(const q in G)h(G[q].object),delete G[q];delete C[N]}delete n[M.id]}function b(M){for(const C in n){const N=n[C];if(N[M.id]===void 0)continue;const G=N[M.id];for(const q in G)h(G[q].object),delete G[q];delete N[M.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function mp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function gp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==un&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const P=b===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Pn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==An&&!P)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:R,maxSamples:E}}function vp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ei,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const y=r?0:n,x=y*4;let _=p.clippingState||null;c.value=_,_=h(g,d,x,f);for(let R=0;R!==x;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function _p(i){let t=new WeakMap;function e(o,a){return a===Uo?o.mapping=Ki:a===No&&(o.mapping=$i),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Uo||a===No)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Au(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Dl extends Rl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Gi=4,uc=[.125,.215,.35,.446,.526,.582],si=20,oo=new Dl,dc=new vt;let ao=null,co=0,lo=0,ho=!1;const ni=(1+Math.sqrt(5))/2,Ii=1/ni,fc=[new T(-ni,Ii,0),new T(ni,Ii,0),new T(-Ii,0,ni),new T(Ii,0,ni),new T(0,ni,-Ii),new T(0,ni,Ii),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class ha{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ao=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ao,co,lo),this._renderer.xr.enabled=ho,t.scissorTest=!1,tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===$i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ao=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Cs,format:un,colorSpace:Qi,depthBuffer:!1},s=pc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xp(r)),this._blurMaterial=yp(r,t,e)}return s}_compileMaterial(t){const e=new F(this._lodPlanes[0],t);this._renderer.compile(e,oo)}_sceneToCubeUV(t,e,n,s){const a=new je(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(dc),h.toneMapping=Xn,h.autoClear=!1;const f=new Dn({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new F(new j,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(dc),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;tr(s,y*x,p>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ki||t.mapping===$i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new F(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;tr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,oo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fc[(s-r-1)%fc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new F(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*si-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):si;m>si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${si}`);const p=[];let y=0;for(let b=0;b<si;++b){const P=b/v,S=Math.exp(-P*P/2);p.push(S),b===0?y+=S:b<m&&(y+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const _=this._sizeLods[s],R=3*_*(s>x-Gi?s-x+Gi:0),E=4*(this._cubeSize-_);tr(e,R,E,3*_,2*_),c.setRenderTarget(e),c.render(u,oo)}}function xp(i){const t=[],e=[],n=[];let s=i;const r=i-Gi+1+uc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Gi?c=uc[o-i+Gi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),x=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let E=0;E<f;E++){const b=E%3*2/3-1,P=E>2?0:-1,S=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];y.set(S,v*g*E),x.set(d,m*g*E);const M=[E,E,E,E,E,E];_.set(M,p*g*E)}const R=new Te;R.setAttribute("position",new Be(y,v)),R.setAttribute("uv",new Be(x,m)),R.setAttribute("faceIndex",new Be(_,p)),t.push(R),s>Gi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pc(i,t,e){const n=new ai(i,t,e);return n.texture.mapping=Tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function yp(i,t,e){const n=new Float32Array(si),s=new T(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function mc(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function gc(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Ea(){return`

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
	`}function Mp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Uo||c===No,h=c===Ki||c===$i;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ha(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ha(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Lp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Sp(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const R=y[x+0],E=y[x+1],b=y[x+2];d.push(R,E,E,b,b,R)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const R=x+0,E=x+1,b=x+2;d.push(R,E,E,b,b,R)}}else return;const m=new(Ml(d)?Al:Tl)(d,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function wp(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ep(i,t,e){const n=new WeakMap,s=new _e;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let R=a.attributes.position.count*_,E=1;R>t.maxTextureSize&&(E=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const b=new Float32Array(R*E*4*u),P=new Sl(b,R,E,u);P.type=An,P.needsUpdate=!0;const S=_*4;for(let C=0;C<u;C++){const N=p[C],G=y[C],q=x[C],J=R*E*4*C;for(let W=0;W<N.count;W++){const Y=W*S;g===!0&&(s.fromBufferAttribute(N,W),b[J+Y+0]=s.x,b[J+Y+1]=s.y,b[J+Y+2]=s.z,b[J+Y+3]=0),v===!0&&(s.fromBufferAttribute(G,W),b[J+Y+4]=s.x,b[J+Y+5]=s.y,b[J+Y+6]=s.z,b[J+Y+7]=0),m===!0&&(s.fromBufferAttribute(q,W),b[J+Y+8]=s.x,b[J+Y+9]=s.y,b[J+Y+10]=s.z,b[J+Y+11]=q.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new ft(R,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Tp(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Ul extends Xe{constructor(t,e,n,s,r,o,a,c,l,h=Wi){if(h!==Wi&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Wi&&(n=oi),n===void 0&&h===Ji&&(n=Zi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=c!==void 0?c:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Nl=new Xe,vc=new Ul(1,1),Fl=new Sl,zl=new du,kl=new Pl,_c=[],xc=[],yc=new Float32Array(16),Mc=new Float32Array(9),Lc=new Float32Array(4);function ns(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=_c[s];if(r===void 0&&(r=new Float32Array(s),_c[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rr(i,t){let e=xc[t];e===void 0&&(e=new Int32Array(t),xc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ap(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function Rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Pp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Ip(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Lc.set(n),i.uniformMatrix2fv(this.addr,!1,Lc),Fe(e,n)}}function Dp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Mc.set(n),i.uniformMatrix3fv(this.addr,!1,Mc),Fe(e,n)}}function Up(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;yc.set(n),i.uniformMatrix4fv(this.addr,!1,yc),Fe(e,n)}}function Np(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Bp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function Gp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Hp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vc.compareFunction=yl,r=vc):r=Nl,e.setTexture2D(t||r,s)}function Wp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zl,s)}function Xp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||kl,s)}function qp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fl,s)}function Yp(i){switch(i){case 5126:return Ap;case 35664:return Cp;case 35665:return Rp;case 35666:return Pp;case 35674:return Ip;case 35675:return Dp;case 35676:return Up;case 5124:case 35670:return Np;case 35667:case 35671:return Fp;case 35668:case 35672:return zp;case 35669:case 35673:return kp;case 5125:return Bp;case 36294:return Op;case 36295:return Gp;case 36296:return Vp;case 35678:case 36198:case 36298:case 36306:case 35682:return Hp;case 35679:case 36299:case 36307:return Wp;case 35680:case 36300:case 36308:case 36293:return Xp;case 36289:case 36303:case 36311:case 36292:return qp}}function Kp(i,t){i.uniform1fv(this.addr,t)}function $p(i,t){const e=ns(t,this.size,2);i.uniform2fv(this.addr,e)}function Zp(i,t){const e=ns(t,this.size,3);i.uniform3fv(this.addr,e)}function Jp(i,t){const e=ns(t,this.size,4);i.uniform4fv(this.addr,e)}function jp(i,t){const e=ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qp(i,t){const e=ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function t0(i,t){const e=ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function e0(i,t){i.uniform1iv(this.addr,t)}function n0(i,t){i.uniform2iv(this.addr,t)}function i0(i,t){i.uniform3iv(this.addr,t)}function s0(i,t){i.uniform4iv(this.addr,t)}function r0(i,t){i.uniform1uiv(this.addr,t)}function o0(i,t){i.uniform2uiv(this.addr,t)}function a0(i,t){i.uniform3uiv(this.addr,t)}function c0(i,t){i.uniform4uiv(this.addr,t)}function l0(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nl,r[o])}function h0(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zl,r[o])}function u0(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||kl,r[o])}function d0(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fl,r[o])}function f0(i){switch(i){case 5126:return Kp;case 35664:return $p;case 35665:return Zp;case 35666:return Jp;case 35674:return jp;case 35675:return Qp;case 35676:return t0;case 5124:case 35670:return e0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return o0;case 36295:return a0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return d0}}class p0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yp(e.type)}}class m0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f0(e.type)}}class g0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const uo=/(\w+)(\])?(\[|\.)?/g;function Sc(i,t){i.seq.push(t),i.map[t.id]=t}function v0(i,t,e){const n=i.name,s=n.length;for(uo.lastIndex=0;;){const r=uo.exec(n),o=uo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sc(e,l===void 0?new p0(a,i,t):new m0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new g0(a),Sc(e,u)),e=u}}}class xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);v0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function wc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const _0=37297;let x0=0;function y0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const bc=new ie;function M0(i){ue._getMatrix(bc,ue.workingColorSpace,i);const t=`mat3( ${bc.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Ar:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ec(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+y0(i.getShaderSource(t),o)}else return s}function L0(i,t){const e=M0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function S0(i,t){let e;switch(t){case bh:e="Linear";break;case Eh:e="Reinhard";break;case Th:e="Cineon";break;case al:e="ACESFilmic";break;case Ch:e="AgX";break;case Rh:e="Neutral";break;case Ah:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const er=new T;function w0(){ue.getLuminanceCoefficients(er);const i=er.x.toFixed(4),t=er.y.toFixed(4),e=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function E0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vs(i){return i!==""}function Tc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ac(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const A0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ua(i){return i.replace(A0,R0)}const C0=new Map;function R0(i,t){let e=oe[t];if(e===void 0){const n=C0.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ua(e)}const P0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cc(i){return i.replace(P0,I0)}function I0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function D0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(t="SHADOWMAP_TYPE_VSM"),t}function U0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case $i:t="ENVMAP_TYPE_CUBE";break;case Tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $i:t="ENVMAP_MODE_REFRACTION";break}return t}function F0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ol:t="ENVMAP_BLENDING_MULTIPLY";break;case Sh:t="ENVMAP_BLENDING_MIX";break;case wh:t="ENVMAP_BLENDING_ADD";break}return t}function z0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function k0(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=D0(e),l=U0(e),h=N0(e),u=F0(e),d=z0(e),f=b0(e),g=E0(r),v=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`)):(m=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),p=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Xn?S0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,L0("linearToOutputTexel",e.outputColorSpace),w0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),o=ua(o),o=Tc(o,e),o=Ac(o,e),a=ua(a),a=Tc(a,e),a=Ac(a,e),o=Cc(o),a=Cc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ha?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ha?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+o,_=y+p+a,R=wc(s,s.VERTEX_SHADER,x),E=wc(s,s.FRAGMENT_SHADER,_);s.attachShader(v,R),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(C){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),G=s.getShaderInfoLog(R).trim(),q=s.getShaderInfoLog(E).trim();let J=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,E);else{const Y=Ec(s,R,"vertex"),z=Ec(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+Y+`
`+z)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(G===""||q==="")&&(W=!1);W&&(C.diagnostics={runnable:J,programLog:N,vertexShader:{log:G,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(R),s.deleteShader(E),P=new xr(s,v),S=T0(s,v)}let P;this.getUniforms=function(){return P===void 0&&b(this),P};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,_0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=E,this}let B0=0;class O0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new G0(t),e.set(t,n)),n}}class G0{constructor(t){this.id=B0++,this.code=t,this.usedTimes=0}}function V0(i,t,e,n,s,r,o){const a=new bl,c=new O0,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,N,G){const q=N.fog,J=G.geometry,W=S.isMeshStandardMaterial?N.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),z=Y&&Y.mapping===Tr?Y.image.height:null,rt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const lt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,pt=lt!==void 0?lt.length:0;let Wt=0;J.morphAttributes.position!==void 0&&(Wt=1),J.morphAttributes.normal!==void 0&&(Wt=2),J.morphAttributes.color!==void 0&&(Wt=3);let te,nt,ut,Nt;if(rt){const de=gn[rt];te=de.vertexShader,nt=de.fragmentShader}else te=S.vertexShader,nt=S.fragmentShader,c.update(S),ut=c.getVertexShaderID(S),Nt=c.getFragmentShaderID(S);const Mt=i.getRenderTarget(),zt=i.state.buffers.depth.getReversed(),qt=G.isInstancedMesh===!0,Yt=G.isBatchedMesh===!0,se=!!S.map,it=!!S.matcap,mt=!!Y,I=!!S.aoMap,Bt=!!S.lightMap,gt=!!S.bumpMap,It=!!S.normalMap,St=!!S.displacementMap,Kt=!!S.emissiveMap,Pt=!!S.metalnessMap,A=!!S.roughnessMap,L=S.anisotropy>0,K=S.clearcoat>0,st=S.dispersion>0,dt=S.iridescence>0,at=S.sheen>0,kt=S.transmission>0,wt=L&&!!S.anisotropyMap,Rt=K&&!!S.clearcoatMap,re=K&&!!S.clearcoatNormalMap,_t=K&&!!S.clearcoatRoughnessMap,Dt=dt&&!!S.iridescenceMap,$t=dt&&!!S.iridescenceThicknessMap,Jt=at&&!!S.sheenColorMap,Ut=at&&!!S.sheenRoughnessMap,he=!!S.specularMap,jt=!!S.specularColorMap,pe=!!S.specularIntensityMap,k=kt&&!!S.transmissionMap,bt=kt&&!!S.thicknessMap,tt=!!S.gradientMap,ht=!!S.alphaMap,Ct=S.alphaTest>0,Tt=!!S.alphaHash,ee=!!S.extensions;let we=Xn;S.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(we=i.toneMapping);const ke={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:te,fragmentShader:nt,defines:S.defines,customVertexShaderID:ut,customFragmentShaderID:Nt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Yt,batchingColor:Yt&&G._colorsTexture!==null,instancing:qt,instancingColor:qt&&G.instanceColor!==null,instancingMorph:qt&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Qi,alphaToCoverage:!!S.alphaToCoverage,map:se,matcap:it,envMap:mt,envMapMode:mt&&Y.mapping,envMapCubeUVHeight:z,aoMap:I,lightMap:Bt,bumpMap:gt,normalMap:It,displacementMap:d&&St,emissiveMap:Kt,normalMapObjectSpace:It&&S.normalMapType===Uh,normalMapTangentSpace:It&&S.normalMapType===xl,metalnessMap:Pt,roughnessMap:A,anisotropy:L,anisotropyMap:wt,clearcoat:K,clearcoatMap:Rt,clearcoatNormalMap:re,clearcoatRoughnessMap:_t,dispersion:st,iridescence:dt,iridescenceMap:Dt,iridescenceThicknessMap:$t,sheen:at,sheenColorMap:Jt,sheenRoughnessMap:Ut,specularMap:he,specularColorMap:jt,specularIntensityMap:pe,transmission:kt,transmissionMap:k,thicknessMap:bt,gradientMap:tt,opaque:S.transparent===!1&&S.blending===Hi&&S.alphaToCoverage===!1,alphaMap:ht,alphaTest:Ct,alphaHash:Tt,combine:S.combine,mapUv:se&&v(S.map.channel),aoMapUv:I&&v(S.aoMap.channel),lightMapUv:Bt&&v(S.lightMap.channel),bumpMapUv:gt&&v(S.bumpMap.channel),normalMapUv:It&&v(S.normalMap.channel),displacementMapUv:St&&v(S.displacementMap.channel),emissiveMapUv:Kt&&v(S.emissiveMap.channel),metalnessMapUv:Pt&&v(S.metalnessMap.channel),roughnessMapUv:A&&v(S.roughnessMap.channel),anisotropyMapUv:wt&&v(S.anisotropyMap.channel),clearcoatMapUv:Rt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:re&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&v(S.sheenRoughnessMap.channel),specularMapUv:he&&v(S.specularMap.channel),specularColorMapUv:jt&&v(S.specularColorMap.channel),specularIntensityMapUv:pe&&v(S.specularIntensityMap.channel),transmissionMapUv:k&&v(S.transmissionMap.channel),thicknessMapUv:bt&&v(S.thicknessMap.channel),alphaMapUv:ht&&v(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(It||L),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!J.attributes.uv&&(se||ht),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:zt,skinning:G.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:se&&S.map.isVideoTexture===!0&&ue.getTransfer(S.map.colorSpace)===ve,decodeVideoTextureEmissive:Kt&&S.emissiveMap.isVideoTexture===!0&&ue.getTransfer(S.emissiveMap.colorSpace)===ve,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===en,flipSided:S.side===Ve,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ee&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&S.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(M,S),x(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const M=g[S.type];let C;if(M){const N=gn[M];C=wu.clone(N.uniforms)}else C=S.uniforms;return C}function R(S,M){let C;for(let N=0,G=h.length;N<G;N++){const q=h[N];if(q.cacheKey===M){C=q,++C.usedTimes;break}}return C===void 0&&(C=new k0(i,M,S,r),h.push(C)),C}function E(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function b(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:E,releaseShaderCache:b,programs:h,dispose:P}}function H0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function W0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ic(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||W0),n.length>1&&n.sort(d||Pc),s.length>1&&s.sort(d||Pc)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function X0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ic,i.set(n,[o])):s>=r.length?(o=new Ic,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function q0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new vt};break;case"SpotLight":e={position:new T,direction:new T,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function Y0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let K0=0;function $0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Z0(i){const t=new q0,e=Y0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const s=new T,r=new xe,o=new xe;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,x=0,_=0,R=0,E=0,b=0;l.sort($0);for(let S=0,M=l.length;S<M;S++){const C=l[S],N=C.color,G=C.intensity,q=C.distance,J=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*G,u+=N.g*G,d+=N.b*G;else if(C.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(C.sh.coefficients[W],G);b++}else if(C.isDirectionalLight){const W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,z=e.get(C);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=W,f++}else if(C.isSpotLight){const W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(N).multiplyScalar(G),W.distance=q,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[v]=W;const Y=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,Y.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=Y.matrix,C.castShadow){const z=e.get(C);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=J,_++}v++}else if(C.isRectAreaLight){const W=t.get(C);W.color.copy(N).multiplyScalar(G),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=W,m++}else if(C.isPointLight){const W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){const Y=C.shadow,z=e.get(C);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=W,g++}else if(C.isHemisphereLight){const W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(G),W.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==_||P.numSpotMaps!==R||P.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=_,P.numSpotMaps=R,P.numLightProbes=b,n.version=K0++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Dc(i){const t=new Z0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function J0(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Dc(i),t.set(s,[a])):r>=o.length?(a=new Dc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class j0 extends ui{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Q0 extends ui{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,em=`uniform sampler2D shadow_pass;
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
}`;function nm(i,t,e){let n=new ba;const s=new ft,r=new ft,o=new _e,a=new j0({depthPacking:Dh}),c=new Q0,l={},h=e.maxTextureSize,u={[qn]:Ve,[Ve]:qn,[en]:en},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:tm,fragmentShader:em}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Te;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new F(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let p=this.type;this.render=function(E,b,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Wn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const G=p!==bn&&this.type===bn,q=p===bn&&this.type!==bn;for(let J=0,W=E.length;J<W;J++){const Y=E[J],z=Y.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const rt=z.getFrameExtents();if(s.multiply(rt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,z.mapSize.y=r.y)),z.map===null||G===!0||q===!0){const pt=this.type!==bn?{minFilter:dn,magFilter:dn}:{};z.map!==null&&z.map.dispose(),z.map=new ai(s.x,s.y,pt),z.map.texture.name=Y.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const lt=z.getViewportCount();for(let pt=0;pt<lt;pt++){const Wt=z.getViewport(pt);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),N.viewport(o),z.updateMatrices(Y,pt),n=z.getFrustum(),_(b,P,z.camera,Y,this.type)}z.isPointLightShadow!==!0&&this.type===bn&&y(z,P),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,C)};function y(E,b){const P=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ai(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,P,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,P,f,v,null)}function x(E,b,P,S){let M=null;const C=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=P.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const N=M.uuid,G=b.uuid;let q=l[N];q===void 0&&(q={},l[N]=q);let J=q[G];J===void 0&&(J=M.clone(),q[G]=J,b.addEventListener("dispose",R)),M=J}if(M.visible=b.visible,M.wireframe=b.wireframe,S===bn?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:u[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=i.properties.get(M);N.light=P}return M}function _(E,b,P,S,M){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===bn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const G=t.update(E),q=E.material;if(Array.isArray(q)){const J=G.groups;for(let W=0,Y=J.length;W<Y;W++){const z=J[W],rt=q[z.materialIndex];if(rt&&rt.visible){const lt=x(E,rt,S,M);E.onBeforeShadow(i,E,b,P,G,lt,z),i.renderBufferDirect(P,null,G,lt,E,z),E.onAfterShadow(i,E,b,P,G,lt,z)}}}else if(q.visible){const J=x(E,q,S,M);E.onBeforeShadow(i,E,b,P,G,J,null),i.renderBufferDirect(P,null,G,J,E,null),E.onAfterShadow(i,E,b,P,G,J,null)}}const N=E.children;for(let G=0,q=N.length;G<q;G++)_(N[G],b,P,S,M)}function R(E){E.target.removeEventListener("dispose",R);for(const P in l){const S=l[P],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const im={[To]:Ao,[Co]:Io,[Ro]:Do,[Yi]:Po,[Ao]:To,[Io]:Co,[Do]:Ro,[Po]:Yi};function sm(i,t){function e(){let k=!1;const bt=new _e;let tt=null;const ht=new _e(0,0,0,0);return{setMask:function(Ct){tt!==Ct&&!k&&(i.colorMask(Ct,Ct,Ct,Ct),tt=Ct)},setLocked:function(Ct){k=Ct},setClear:function(Ct,Tt,ee,we,ke){ke===!0&&(Ct*=we,Tt*=we,ee*=we),bt.set(Ct,Tt,ee,we),ht.equals(bt)===!1&&(i.clearColor(Ct,Tt,ee,we),ht.copy(bt))},reset:function(){k=!1,tt=null,ht.set(-1,0,0,0)}}}function n(){let k=!1,bt=!1,tt=null,ht=null,Ct=null;return{setReversed:function(Tt){if(bt!==Tt){const ee=t.get("EXT_clip_control");bt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);const we=Ct;Ct=null,this.setClear(we)}bt=Tt},getReversed:function(){return bt},setTest:function(Tt){Tt?Mt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(Tt){tt!==Tt&&!k&&(i.depthMask(Tt),tt=Tt)},setFunc:function(Tt){if(bt&&(Tt=im[Tt]),ht!==Tt){switch(Tt){case To:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Tt}},setLocked:function(Tt){k=Tt},setClear:function(Tt){Ct!==Tt&&(bt&&(Tt=1-Tt),i.clearDepth(Tt),Ct=Tt)},reset:function(){k=!1,tt=null,ht=null,Ct=null,bt=!1}}}function s(){let k=!1,bt=null,tt=null,ht=null,Ct=null,Tt=null,ee=null,we=null,ke=null;return{setTest:function(de){k||(de?Mt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(de){bt!==de&&!k&&(i.stencilMask(de),bt=de)},setFunc:function(de,qe,$e){(tt!==de||ht!==qe||Ct!==$e)&&(i.stencilFunc(de,qe,$e),tt=de,ht=qe,Ct=$e)},setOp:function(de,qe,$e){(Tt!==de||ee!==qe||we!==$e)&&(i.stencilOp(de,qe,$e),Tt=de,ee=qe,we=$e)},setLocked:function(de){k=de},setClear:function(de){ke!==de&&(i.clearStencil(de),ke=de)},reset:function(){k=!1,bt=null,tt=null,ht=null,Ct=null,Tt=null,ee=null,we=null,ke=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,R=null,E=null,b=new vt(0,0,0),P=0,S=!1,M=null,C=null,N=null,G=null,q=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Y=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=Y>=2);let rt=null,lt={};const pt=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),te=new _e().fromArray(pt),nt=new _e().fromArray(Wt);function ut(k,bt,tt,ht){const Ct=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(k,Tt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<tt;ee++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(bt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Tt}const Nt={};Nt[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(Yi),gt(!1),It(ka),Mt(i.CULL_FACE),I(Wn);function Mt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function zt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function qt(k,bt){return u[k]!==bt?(i.bindFramebuffer(k,bt),u[k]=bt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=bt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function Yt(k,bt){let tt=f,ht=!1;if(k){tt=d.get(bt),tt===void 0&&(tt=[],d.set(bt,tt));const Ct=k.textures;if(tt.length!==Ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,ee=Ct.length;Tt<ee;Tt++)tt[Tt]=i.COLOR_ATTACHMENT0+Tt;tt.length=Ct.length,ht=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,ht=!0);ht&&i.drawBuffers(tt)}function se(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const it={[ii]:i.FUNC_ADD,[oh]:i.FUNC_SUBTRACT,[ah]:i.FUNC_REVERSE_SUBTRACT};it[ch]=i.MIN,it[lh]=i.MAX;const mt={[hh]:i.ZERO,[uh]:i.ONE,[dh]:i.SRC_COLOR,[bo]:i.SRC_ALPHA,[_h]:i.SRC_ALPHA_SATURATE,[gh]:i.DST_COLOR,[ph]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[Eo]:i.ONE_MINUS_SRC_ALPHA,[vh]:i.ONE_MINUS_DST_COLOR,[mh]:i.ONE_MINUS_DST_ALPHA,[xh]:i.CONSTANT_COLOR,[yh]:i.ONE_MINUS_CONSTANT_COLOR,[Mh]:i.CONSTANT_ALPHA,[Lh]:i.ONE_MINUS_CONSTANT_ALPHA};function I(k,bt,tt,ht,Ct,Tt,ee,we,ke,de){if(k===Wn){v===!0&&(zt(i.BLEND),v=!1);return}if(v===!1&&(Mt(i.BLEND),v=!0),k!==rh){if(k!==m||de!==S){if((p!==ii||_!==ii)&&(i.blendEquation(i.FUNC_ADD),p=ii,_=ii),de)switch(k){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ba:i.blendFunc(i.ONE,i.ONE);break;case Oa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ga:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ba:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Oa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ga:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,x=null,R=null,E=null,b.set(0,0,0),P=0,m=k,S=de}return}Ct=Ct||bt,Tt=Tt||tt,ee=ee||ht,(bt!==p||Ct!==_)&&(i.blendEquationSeparate(it[bt],it[Ct]),p=bt,_=Ct),(tt!==y||ht!==x||Tt!==R||ee!==E)&&(i.blendFuncSeparate(mt[tt],mt[ht],mt[Tt],mt[ee]),y=tt,x=ht,R=Tt,E=ee),(we.equals(b)===!1||ke!==P)&&(i.blendColor(we.r,we.g,we.b,ke),b.copy(we),P=ke),m=k,S=!1}function Bt(k,bt){k.side===en?zt(i.CULL_FACE):Mt(i.CULL_FACE);let tt=k.side===Ve;bt&&(tt=!tt),gt(tt),k.blending===Hi&&k.transparent===!1?I(Wn):I(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const ht=k.stencilWrite;a.setTest(ht),ht&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Kt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function It(k){k!==ih?(Mt(i.CULL_FACE),k!==C&&(k===ka?i.cullFace(i.BACK):k===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),C=k}function St(k){k!==N&&(W&&i.lineWidth(k),N=k)}function Kt(k,bt,tt){k?(Mt(i.POLYGON_OFFSET_FILL),(G!==bt||q!==tt)&&(i.polygonOffset(bt,tt),G=bt,q=tt)):zt(i.POLYGON_OFFSET_FILL)}function Pt(k){k?Mt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function A(k){k===void 0&&(k=i.TEXTURE0+J-1),rt!==k&&(i.activeTexture(k),rt=k)}function L(k,bt,tt){tt===void 0&&(rt===null?tt=i.TEXTURE0+J-1:tt=rt);let ht=lt[tt];ht===void 0&&(ht={type:void 0,texture:void 0},lt[tt]=ht),(ht.type!==k||ht.texture!==bt)&&(rt!==tt&&(i.activeTexture(tt),rt=tt),i.bindTexture(k,bt||Nt[k]),ht.type=k,ht.texture=bt)}function K(){const k=lt[rt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(k){te.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),te.copy(k))}function Ut(k){nt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),nt.copy(k))}function he(k,bt){let tt=l.get(bt);tt===void 0&&(tt=new WeakMap,l.set(bt,tt));let ht=tt.get(k);ht===void 0&&(ht=i.getUniformBlockIndex(bt,k.name),tt.set(k,ht))}function jt(k,bt){const ht=l.get(bt).get(k);c.get(bt)!==ht&&(i.uniformBlockBinding(bt,ht,k.__bindingPointIndex),c.set(bt,ht))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,lt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,R=null,E=null,b=new vt(0,0,0),P=0,S=!1,M=null,C=null,N=null,G=null,q=null,te.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:zt,bindFramebuffer:qt,drawBuffers:Yt,useProgram:se,setBlending:I,setMaterial:Bt,setFlipSided:gt,setCullFace:It,setLineWidth:St,setPolygonOffset:Kt,setScissorTest:Pt,activeTexture:A,bindTexture:L,unbindTexture:K,compressedTexImage2D:st,compressedTexImage3D:dt,texImage2D:Dt,texImage3D:$t,updateUBOMapping:he,uniformBlockBinding:jt,texStorage2D:re,texStorage3D:_t,texSubImage2D:at,texSubImage3D:kt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Rt,scissor:Jt,viewport:Ut,reset:pe}}function Uc(i,t,e,n){const s=rm(n);switch(e){case dl:return i*t;case pl:return i*t;case ml:return i*t*2;case gl:return i*t/s.components*s.byteLength;case Ma:return i*t/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case La:return i*t*2/s.components*s.byteLength;case fl:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case Sa:return i*t*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gr:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case Oo:return Math.max(i,16)*Math.max(t,8)/4;case zo:case Bo:return Math.max(i,8)*Math.max(t,8)/2;case Go:case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ta:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ea:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case na:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ia:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _r:case sa:case ra:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _l:case oa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rm(i){switch(i){case Pn:case ll:return{byteLength:1,components:1};case Ss:case hl:case Cs:return{byteLength:2,components:1};case xa:case ya:return{byteLength:2,components:4};case oi:case _a:case An:return{byteLength:4,components:1};case ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function om(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,L){return f?new OffscreenCanvas(A,L):Lr("canvas")}function v(A,L,K){let st=1;const dt=Pt(A);if((dt.width>K||dt.height>K)&&(st=K/Math.max(dt.width,dt.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const at=Math.floor(st*dt.width),kt=Math.floor(st*dt.height);u===void 0&&(u=g(at,kt));const wt=L?g(at,kt):u;return wt.width=at,wt.height=kt,wt.getContext("2d").drawImage(A,0,0,at,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+at+"x"+kt+")."),wt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,L,K,st,dt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let at=L;if(L===i.RED&&(K===i.FLOAT&&(at=i.R32F),K===i.HALF_FLOAT&&(at=i.R16F),K===i.UNSIGNED_BYTE&&(at=i.R8)),L===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.R8UI),K===i.UNSIGNED_SHORT&&(at=i.R16UI),K===i.UNSIGNED_INT&&(at=i.R32UI),K===i.BYTE&&(at=i.R8I),K===i.SHORT&&(at=i.R16I),K===i.INT&&(at=i.R32I)),L===i.RG&&(K===i.FLOAT&&(at=i.RG32F),K===i.HALF_FLOAT&&(at=i.RG16F),K===i.UNSIGNED_BYTE&&(at=i.RG8)),L===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RG8UI),K===i.UNSIGNED_SHORT&&(at=i.RG16UI),K===i.UNSIGNED_INT&&(at=i.RG32UI),K===i.BYTE&&(at=i.RG8I),K===i.SHORT&&(at=i.RG16I),K===i.INT&&(at=i.RG32I)),L===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGB8UI),K===i.UNSIGNED_SHORT&&(at=i.RGB16UI),K===i.UNSIGNED_INT&&(at=i.RGB32UI),K===i.BYTE&&(at=i.RGB8I),K===i.SHORT&&(at=i.RGB16I),K===i.INT&&(at=i.RGB32I)),L===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),K===i.UNSIGNED_INT&&(at=i.RGBA32UI),K===i.BYTE&&(at=i.RGBA8I),K===i.SHORT&&(at=i.RGBA16I),K===i.INT&&(at=i.RGBA32I)),L===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),L===i.RGBA){const kt=dt?Ar:ue.getTransfer(st);K===i.FLOAT&&(at=i.RGBA32F),K===i.HALF_FLOAT&&(at=i.RGBA16F),K===i.UNSIGNED_BYTE&&(at=kt===ve?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(A,L){let K;return A?L===null||L===oi||L===Zi?K=i.DEPTH24_STENCIL8:L===An?K=i.DEPTH32F_STENCIL8:L===Ss&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===oi||L===Zi?K=i.DEPTH_COMPONENT24:L===An?K=i.DEPTH_COMPONENT32F:L===Ss&&(K=i.DEPTH_COMPONENT16),K}function R(A,L){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==dn&&A.minFilter!==_n?Math.log2(Math.max(L.width,L.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?L.mipmaps.length:1}function E(A){const L=A.target;L.removeEventListener("dispose",E),P(L),L.isVideoTexture&&h.delete(L)}function b(A){const L=A.target;L.removeEventListener("dispose",b),M(L)}function P(A){const L=n.get(A);if(L.__webglInit===void 0)return;const K=A.source,st=d.get(K);if(st){const dt=st[L.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&S(A),Object.keys(st).length===0&&d.delete(K)}n.remove(A)}function S(A){const L=n.get(A);i.deleteTexture(L.__webglTexture);const K=A.source,st=d.get(K);delete st[L.__cacheKey],o.memory.textures--}function M(A){const L=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(L.__webglFramebuffer[st]))for(let dt=0;dt<L.__webglFramebuffer[st].length;dt++)i.deleteFramebuffer(L.__webglFramebuffer[st][dt]);else i.deleteFramebuffer(L.__webglFramebuffer[st]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[st])}else{if(Array.isArray(L.__webglFramebuffer))for(let st=0;st<L.__webglFramebuffer.length;st++)i.deleteFramebuffer(L.__webglFramebuffer[st]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let st=0;st<L.__webglColorRenderbuffer.length;st++)L.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[st]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const K=A.textures;for(let st=0,dt=K.length;st<dt;st++){const at=n.get(K[st]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(K[st])}n.remove(A)}let C=0;function N(){C=0}function G(){const A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function q(A){const L=[];return L.push(A.wrapS),L.push(A.wrapT),L.push(A.wrapR||0),L.push(A.magFilter),L.push(A.minFilter),L.push(A.anisotropy),L.push(A.internalFormat),L.push(A.format),L.push(A.type),L.push(A.generateMipmaps),L.push(A.premultiplyAlpha),L.push(A.flipY),L.push(A.unpackAlignment),L.push(A.colorSpace),L.join()}function J(A,L){const K=n.get(A);if(A.isVideoTexture&&St(A),A.isRenderTargetTexture===!1&&A.version>0&&K.__version!==A.version){const st=A.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(K,A,L);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+L)}function W(A,L){const K=n.get(A);if(A.version>0&&K.__version!==A.version){nt(K,A,L);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+L)}function Y(A,L){const K=n.get(A);if(A.version>0&&K.__version!==A.version){nt(K,A,L);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+L)}function z(A,L){const K=n.get(A);if(A.version>0&&K.__version!==A.version){ut(K,A,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+L)}const rt={[Ke]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},lt={[dn]:i.NEAREST,[Ph]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Br]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},pt={[Nh]:i.NEVER,[Gh]:i.ALWAYS,[Fh]:i.LESS,[yl]:i.LEQUAL,[zh]:i.EQUAL,[Oh]:i.GEQUAL,[kh]:i.GREATER,[Bh]:i.NOTEQUAL};function Wt(A,L){if(L.type===An&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===_n||L.magFilter===Br||L.magFilter===Ns||L.magFilter===ri||L.minFilter===_n||L.minFilter===Br||L.minFilter===Ns||L.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,rt[L.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,rt[L.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,rt[L.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,lt[L.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,lt[L.minFilter]),L.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,pt[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===dn||L.minFilter!==Ns&&L.minFilter!==ri||L.type===An&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function te(A,L){let K=!1;A.__webglInit===void 0&&(A.__webglInit=!0,L.addEventListener("dispose",E));const st=L.source;let dt=d.get(st);dt===void 0&&(dt={},d.set(st,dt));const at=q(L);if(at!==A.__cacheKey){dt[at]===void 0&&(dt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),dt[at].usedTimes++;const kt=dt[A.__cacheKey];kt!==void 0&&(dt[A.__cacheKey].usedTimes--,kt.usedTimes===0&&S(L)),A.__cacheKey=at,A.__webglTexture=dt[at].texture}return K}function nt(A,L,K){let st=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(st=i.TEXTURE_3D);const dt=te(A,L),at=L.source;e.bindTexture(st,A.__webglTexture,i.TEXTURE0+K);const kt=n.get(at);if(at.version!==kt.__version||dt===!0){e.activeTexture(i.TEXTURE0+K);const wt=ue.getPrimaries(ue.workingColorSpace),Rt=L.colorSpace===Hn?null:ue.getPrimaries(L.colorSpace),re=L.colorSpace===Hn||wt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let _t=v(L.image,!1,s.maxTextureSize);_t=Kt(L,_t);const Dt=r.convert(L.format,L.colorSpace),$t=r.convert(L.type);let Jt=x(L.internalFormat,Dt,$t,L.colorSpace,L.isVideoTexture);Wt(st,L);let Ut;const he=L.mipmaps,jt=L.isVideoTexture!==!0,pe=kt.__version===void 0||dt===!0,k=at.dataReady,bt=R(L,_t);if(L.isDepthTexture)Jt=_(L.format===Ji,L.type),pe&&(jt?e.texStorage2D(i.TEXTURE_2D,1,Jt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Jt,_t.width,_t.height,0,Dt,$t,null));else if(L.isDataTexture)if(he.length>0){jt&&pe&&e.texStorage2D(i.TEXTURE_2D,bt,Jt,he[0].width,he[0].height);for(let tt=0,ht=he.length;tt<ht;tt++)Ut=he[tt],jt?k&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Ut.width,Ut.height,Dt,$t,Ut.data):e.texImage2D(i.TEXTURE_2D,tt,Jt,Ut.width,Ut.height,0,Dt,$t,Ut.data);L.generateMipmaps=!1}else jt?(pe&&e.texStorage2D(i.TEXTURE_2D,bt,Jt,_t.width,_t.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Dt,$t,_t.data)):e.texImage2D(i.TEXTURE_2D,0,Jt,_t.width,_t.height,0,Dt,$t,_t.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){jt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Jt,he[0].width,he[0].height,_t.depth);for(let tt=0,ht=he.length;tt<ht;tt++)if(Ut=he[tt],L.format!==un)if(Dt!==null)if(jt){if(k)if(L.layerUpdates.size>0){const Ct=Uc(Ut.width,Ut.height,L.format,L.type);for(const Tt of L.layerUpdates){const ee=Ut.data.subarray(Tt*Ct/Ut.data.BYTES_PER_ELEMENT,(Tt+1)*Ct/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Tt,Ut.width,Ut.height,1,Dt,ee)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Ut.width,Ut.height,_t.depth,Dt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Jt,Ut.width,Ut.height,_t.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Ut.width,Ut.height,_t.depth,Dt,$t,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Jt,Ut.width,Ut.height,_t.depth,0,Dt,$t,Ut.data)}else{jt&&pe&&e.texStorage2D(i.TEXTURE_2D,bt,Jt,he[0].width,he[0].height);for(let tt=0,ht=he.length;tt<ht;tt++)Ut=he[tt],L.format!==un?Dt!==null?jt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,Ut.width,Ut.height,Dt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Jt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?k&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Ut.width,Ut.height,Dt,$t,Ut.data):e.texImage2D(i.TEXTURE_2D,tt,Jt,Ut.width,Ut.height,0,Dt,$t,Ut.data)}else if(L.isDataArrayTexture)if(jt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Jt,_t.width,_t.height,_t.depth),k)if(L.layerUpdates.size>0){const tt=Uc(_t.width,_t.height,L.format,L.type);for(const ht of L.layerUpdates){const Ct=_t.data.subarray(ht*tt/_t.data.BYTES_PER_ELEMENT,(ht+1)*tt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,_t.width,_t.height,1,Dt,$t,Ct)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Dt,$t,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,_t.width,_t.height,_t.depth,0,Dt,$t,_t.data);else if(L.isData3DTexture)jt?(pe&&e.texStorage3D(i.TEXTURE_3D,bt,Jt,_t.width,_t.height,_t.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Dt,$t,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,_t.width,_t.height,_t.depth,0,Dt,$t,_t.data);else if(L.isFramebufferTexture){if(pe)if(jt)e.texStorage2D(i.TEXTURE_2D,bt,Jt,_t.width,_t.height);else{let tt=_t.width,ht=_t.height;for(let Ct=0;Ct<bt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Jt,tt,ht,0,Dt,$t,null),tt>>=1,ht>>=1}}else if(he.length>0){if(jt&&pe){const tt=Pt(he[0]);e.texStorage2D(i.TEXTURE_2D,bt,Jt,tt.width,tt.height)}for(let tt=0,ht=he.length;tt<ht;tt++)Ut=he[tt],jt?k&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Dt,$t,Ut):e.texImage2D(i.TEXTURE_2D,tt,Jt,Dt,$t,Ut);L.generateMipmaps=!1}else if(jt){if(pe){const tt=Pt(_t);e.texStorage2D(i.TEXTURE_2D,bt,Jt,tt.width,tt.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,$t,_t)}else e.texImage2D(i.TEXTURE_2D,0,Jt,Dt,$t,_t);m(L)&&p(st),kt.__version=at.version,L.onUpdate&&L.onUpdate(L)}A.__version=L.version}function ut(A,L,K){if(L.image.length!==6)return;const st=te(A,L),dt=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+K);const at=n.get(dt);if(dt.version!==at.__version||st===!0){e.activeTexture(i.TEXTURE0+K);const kt=ue.getPrimaries(ue.workingColorSpace),wt=L.colorSpace===Hn?null:ue.getPrimaries(L.colorSpace),Rt=L.colorSpace===Hn||kt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const re=L.isCompressedTexture||L.image[0].isCompressedTexture,_t=L.image[0]&&L.image[0].isDataTexture,Dt=[];for(let ht=0;ht<6;ht++)!re&&!_t?Dt[ht]=v(L.image[ht],!0,s.maxCubemapSize):Dt[ht]=_t?L.image[ht].image:L.image[ht],Dt[ht]=Kt(L,Dt[ht]);const $t=Dt[0],Jt=r.convert(L.format,L.colorSpace),Ut=r.convert(L.type),he=x(L.internalFormat,Jt,Ut,L.colorSpace),jt=L.isVideoTexture!==!0,pe=at.__version===void 0||st===!0,k=dt.dataReady;let bt=R(L,$t);Wt(i.TEXTURE_CUBE_MAP,L);let tt;if(re){jt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,he,$t.width,$t.height);for(let ht=0;ht<6;ht++){tt=Dt[ht].mipmaps;for(let Ct=0;Ct<tt.length;Ct++){const Tt=tt[Ct];L.format!==un?Jt!==null?jt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,0,0,Tt.width,Tt.height,Jt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,he,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,0,0,Tt.width,Tt.height,Jt,Ut,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,he,Tt.width,Tt.height,0,Jt,Ut,Tt.data)}}}else{if(tt=L.mipmaps,jt&&pe){tt.length>0&&bt++;const ht=Pt(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,he,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(_t){jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Dt[ht].width,Dt[ht].height,Jt,Ut,Dt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,he,Dt[ht].width,Dt[ht].height,0,Jt,Ut,Dt[ht].data);for(let Ct=0;Ct<tt.length;Ct++){const ee=tt[Ct].image[ht].image;jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,0,0,ee.width,ee.height,Jt,Ut,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,he,ee.width,ee.height,0,Jt,Ut,ee.data)}}else{jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Jt,Ut,Dt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,he,Jt,Ut,Dt[ht]);for(let Ct=0;Ct<tt.length;Ct++){const Tt=tt[Ct];jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,0,0,Jt,Ut,Tt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,he,Jt,Ut,Tt.image[ht])}}}m(L)&&p(i.TEXTURE_CUBE_MAP),at.__version=dt.version,L.onUpdate&&L.onUpdate(L)}A.__version=L.version}function Nt(A,L,K,st,dt,at){const kt=r.convert(K.format,K.colorSpace),wt=r.convert(K.type),Rt=x(K.internalFormat,kt,wt,K.colorSpace),re=n.get(L),_t=n.get(K);if(_t.__renderTarget=L,!re.__hasExternalTextures){const Dt=Math.max(1,L.width>>at),$t=Math.max(1,L.height>>at);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,at,Rt,Dt,$t,L.depth,0,kt,wt,null):e.texImage2D(dt,at,Rt,Dt,$t,0,kt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),It(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,dt,_t.__webglTexture,0,gt(L)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,dt,_t.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(A,L,K){if(i.bindRenderbuffer(i.RENDERBUFFER,A),L.depthBuffer){const st=L.depthTexture,dt=st&&st.isDepthTexture?st.type:null,at=_(L.stencilBuffer,dt),kt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=gt(L);It(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,at,L.width,L.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,at,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,at,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,A)}else{const st=L.textures;for(let dt=0;dt<st.length;dt++){const at=st[dt],kt=r.convert(at.format,at.colorSpace),wt=r.convert(at.type),Rt=x(at.internalFormat,kt,wt,at.colorSpace),re=gt(L);K&&It(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Rt,L.width,L.height):It(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Rt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(A,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(L.depthTexture);st.__renderTarget=L,(!st.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),J(L.depthTexture,0);const dt=st.__webglTexture,at=gt(L);if(L.depthTexture.format===Wi)It(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(L.depthTexture.format===Ji)It(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function qt(A){const L=n.get(A),K=A.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==A.depthTexture){const st=A.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),st){const dt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,st.removeEventListener("dispose",dt)};st.addEventListener("dispose",dt),L.__depthDisposeCallback=dt}L.__boundDepthTexture=st}if(A.depthTexture&&!L.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");zt(L.__webglFramebuffer,A)}else if(K){L.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[st]),L.__webglDepthbuffer[st]===void 0)L.__webglDepthbuffer[st]=i.createRenderbuffer(),Mt(L.__webglDepthbuffer[st],A,!1);else{const dt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=L.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),Mt(L.__webglDepthbuffer,A,!1);else{const st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(A,L,K){const st=n.get(A);L!==void 0&&Nt(st.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&qt(A)}function se(A){const L=A.texture,K=n.get(A),st=n.get(L);A.addEventListener("dispose",b);const dt=A.textures,at=A.isWebGLCubeRenderTarget===!0,kt=dt.length>1;if(kt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=L.version,o.memory.textures++),at){K.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(L.mipmaps&&L.mipmaps.length>0){K.__webglFramebuffer[wt]=[];for(let Rt=0;Rt<L.mipmaps.length;Rt++)K.__webglFramebuffer[wt][Rt]=i.createFramebuffer()}else K.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){K.__webglFramebuffer=[];for(let wt=0;wt<L.mipmaps.length;wt++)K.__webglFramebuffer[wt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(kt)for(let wt=0,Rt=dt.length;wt<Rt;wt++){const re=n.get(dt[wt]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&It(A)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let wt=0;wt<dt.length;wt++){const Rt=dt[wt];K.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[wt]);const re=r.convert(Rt.format,Rt.colorSpace),_t=r.convert(Rt.type),Dt=x(Rt.internalFormat,re,_t,Rt.colorSpace,A.isXRRenderTarget===!0),$t=gt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,Dt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,K.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(K.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,L);for(let wt=0;wt<6;wt++)if(L.mipmaps&&L.mipmaps.length>0)for(let Rt=0;Rt<L.mipmaps.length;Rt++)Nt(K.__webglFramebuffer[wt][Rt],A,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Rt);else Nt(K.__webglFramebuffer[wt],A,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);m(L)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let wt=0,Rt=dt.length;wt<Rt;wt++){const re=dt[wt],_t=n.get(re);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),Wt(i.TEXTURE_2D,re),Nt(K.__webglFramebuffer,A,re,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),m(re)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(wt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,st.__webglTexture),Wt(wt,L),L.mipmaps&&L.mipmaps.length>0)for(let Rt=0;Rt<L.mipmaps.length;Rt++)Nt(K.__webglFramebuffer[Rt],A,L,i.COLOR_ATTACHMENT0,wt,Rt);else Nt(K.__webglFramebuffer,A,L,i.COLOR_ATTACHMENT0,wt,0);m(L)&&p(wt),e.unbindTexture()}A.depthBuffer&&qt(A)}function it(A){const L=A.textures;for(let K=0,st=L.length;K<st;K++){const dt=L[K];if(m(dt)){const at=y(A),kt=n.get(dt).__webglTexture;e.bindTexture(at,kt),p(at),e.unbindTexture()}}}const mt=[],I=[];function Bt(A){if(A.samples>0){if(It(A)===!1){const L=A.textures,K=A.width,st=A.height;let dt=i.COLOR_BUFFER_BIT;const at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(A),wt=L.length>1;if(wt)for(let Rt=0;Rt<L.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Rt=0;Rt<L.length;Rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Rt]);const re=n.get(L[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,K,st,0,0,K,st,dt,i.NEAREST),c===!0&&(mt.length=0,I.length=0,mt.push(i.COLOR_ATTACHMENT0+Rt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(mt.push(at),I.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Rt=0;Rt<L.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Rt]);const re=n.get(L[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const L=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function gt(A){return Math.min(s.maxSamples,A.samples)}function It(A){const L=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function St(A){const L=o.render.frame;h.get(A)!==L&&(h.set(A,L),A.update())}function Kt(A,L){const K=A.colorSpace,st=A.format,dt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||K!==Qi&&K!==Hn&&(ue.getTransfer(K)===ve?(st!==un||dt!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),L}function Pt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=J,this.setTexture2DArray=W,this.setTexture3D=Y,this.setTextureCube=z,this.rebindTextures=Yt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=It}function am(i,t){function e(n,s=Hn){let r;const o=ue.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ll)return i.BYTE;if(n===hl)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Cs)return i.HALF_FLOAT;if(n===dl)return i.ALPHA;if(n===fl)return i.RGB;if(n===un)return i.RGBA;if(n===pl)return i.LUMINANCE;if(n===ml)return i.LUMINANCE_ALPHA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===Ma)return i.RED_INTEGER;if(n===vl)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Sa)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===vr)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===ko||n===Bo||n===Oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Vo||n===Ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===Vo)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===$o||n===Zo||n===Jo||n===jo||n===Qo||n===ta||n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qo)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ta)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ea)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===na)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ia)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_r||n===sa||n===ra)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_r)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===oa||n===aa||n===ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_r)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class cm extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ht extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lm={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const hm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,um=`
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

}`;class dm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Xe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Yn({vertexShader:hm,fragmentShader:um,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new F(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fm extends ts{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=new dm,m=e.getContextAttributes();let p=null,y=null;const x=[],_=[],R=new ft;let E=null;const b=new je;b.viewport=new _e;const P=new je;P.viewport=new _e;const S=[b,P],M=new cm;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ut=x[nt];return ut===void 0&&(ut=new fo,x[nt]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(nt){let ut=x[nt];return ut===void 0&&(ut=new fo,x[nt]=ut),ut.getGripSpace()},this.getHand=function(nt){let ut=x[nt];return ut===void 0&&(ut=new fo,x[nt]=ut),ut.getHandSpace()};function G(nt){const ut=_.indexOf(nt.inputSource);if(ut===-1)return;const Nt=x[ut];Nt!==void 0&&(Nt.update(nt.inputSource,nt.frame,l||o),Nt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function q(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",J);for(let nt=0;nt<x.length;nt++){const ut=_[nt];ut!==null&&(_[nt]=null,x[nt].disconnect(ut))}C=null,N=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",q),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ai(f.framebufferWidth,f.framebufferHeight,{format:un,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ut=null,Nt=null,Mt=null;m.depth&&(Mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?Ji:Wi,Nt=m.stencil?Zi:oi);const zt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ai(d.textureWidth,d.textureHeight,{format:un,type:Pn,depthTexture:new Ul(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(nt){for(let ut=0;ut<nt.removed.length;ut++){const Nt=nt.removed[ut],Mt=_.indexOf(Nt);Mt>=0&&(_[Mt]=null,x[Mt].disconnect(Nt))}for(let ut=0;ut<nt.added.length;ut++){const Nt=nt.added[ut];let Mt=_.indexOf(Nt);if(Mt===-1){for(let qt=0;qt<x.length;qt++)if(qt>=_.length){_.push(Nt),Mt=qt;break}else if(_[qt]===null){_[qt]=Nt,Mt=qt;break}if(Mt===-1)break}const zt=x[Mt];zt&&zt.connect(Nt)}}const W=new T,Y=new T;function z(nt,ut,Nt){W.setFromMatrixPosition(ut.matrixWorld),Y.setFromMatrixPosition(Nt.matrixWorld);const Mt=W.distanceTo(Y),zt=ut.projectionMatrix.elements,qt=Nt.projectionMatrix.elements,Yt=zt[14]/(zt[10]-1),se=zt[14]/(zt[10]+1),it=(zt[9]+1)/zt[5],mt=(zt[9]-1)/zt[5],I=(zt[8]-1)/zt[0],Bt=(qt[8]+1)/qt[0],gt=Yt*I,It=Yt*Bt,St=Mt/(-I+Bt),Kt=St*-I;if(ut.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Kt),nt.translateZ(St),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),zt[10]===-1)nt.projectionMatrix.copy(ut.projectionMatrix),nt.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const Pt=Yt+St,A=se+St,L=gt-Kt,K=It+(Mt-Kt),st=it*se/A*Pt,dt=mt*se/A*Pt;nt.projectionMatrix.makePerspective(L,K,st,dt,Pt,A),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function rt(nt,ut){ut===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ut.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ut=nt.near,Nt=nt.far;v.texture!==null&&(v.depthNear>0&&(ut=v.depthNear),v.depthFar>0&&(Nt=v.depthFar)),M.near=P.near=b.near=ut,M.far=P.far=b.far=Nt,(C!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,N=M.far),b.layers.mask=nt.layers.mask|2,P.layers.mask=nt.layers.mask|4,M.layers.mask=b.layers.mask|P.layers.mask;const Mt=nt.parent,zt=M.cameras;rt(M,Mt);for(let qt=0;qt<zt.length;qt++)rt(zt[qt],Mt);zt.length===2?z(M,b,P):M.projectionMatrix.copy(b.projectionMatrix),lt(nt,M,Mt)};function lt(nt,ut,Nt){Nt===null?nt.matrix.copy(ut.matrixWorld):(nt.matrix.copy(Nt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ut.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ut.projectionMatrix),nt.projectionMatrixInverse.copy(ut.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=ws*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(nt){c=nt,d!==null&&(d.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let pt=null;function Wt(nt,ut){if(h=ut.getViewerPose(l||o),g=ut,h!==null){const Nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Mt=!1;Nt.length!==M.cameras.length&&(M.cameras.length=0,Mt=!0);for(let qt=0;qt<Nt.length;qt++){const Yt=Nt[qt];let se=null;if(f!==null)se=f.getViewport(Yt);else{const mt=u.getViewSubImage(d,Yt);se=mt.viewport,qt===0&&(t.setRenderTargetTextures(y,mt.colorTexture,d.ignoreDepthValues?void 0:mt.depthStencilTexture),t.setRenderTarget(y))}let it=S[qt];it===void 0&&(it=new je,it.layers.enable(qt),it.viewport=new _e,S[qt]=it),it.matrix.fromArray(Yt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Yt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(se.x,se.y,se.width,se.height),qt===0&&(M.matrix.copy(it.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Mt===!0&&M.cameras.push(it)}const zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){const qt=u.getDepthInformation(Nt[0]);qt&&qt.isValid&&qt.texture&&v.init(t,qt,s.renderState)}}for(let Nt=0;Nt<x.length;Nt++){const Mt=_[Nt],zt=x[Nt];Mt!==null&&zt!==void 0&&zt.update(Mt,ut,l||o)}pt&&pt(nt,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}const te=new Il;te.setAnimationLoop(Wt),this.setAnimationLoop=function(nt){pt=nt},this.dispose=function(){}}}const ti=new fn,pm=new xe;function mm(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Cl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ve&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ve&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,ti.copy(_),ti.x*=-1,ti.y*=-1,ti.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),m.envMapRotation.value.setFromMatrix4(pm.makeRotationFromEuler(ti)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gm(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));const R=x.program;n.updateUBOMapping(y,R);const E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){const x=u();y.__bindingPointIndex=x;const _=i.createBuffer(),R=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=s[y.id],_=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,b=_.length;E<b;E++){const P=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,M=P.length;S<M;S++){const C=P[S];if(f(C,E,S,R)===!0){const N=C.__offset,G=Array.isArray(C.value)?C.value:[C.value];let q=0;for(let J=0;J<G.length;J++){const W=G[J],Y=v(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,N+q,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,q),q+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,x,_,R){const E=y.value,b=x+"_"+_;if(R[b]===void 0)return typeof E=="number"||typeof E=="boolean"?R[b]=E:R[b]=E.clone(),!0;{const P=R[b];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return R[b]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(y){const x=y.uniforms;let _=0;const R=16;for(let b=0,P=x.length;b<P;b++){const S=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,C=S.length;M<C;M++){const N=S[M],G=Array.isArray(N.value)?N.value:[N.value];for(let q=0,J=G.length;q<J;q++){const W=G[q],Y=v(W),z=_%R,rt=z%Y.boundary,lt=z+rt;_+=rt,lt!==0&&R-lt<Y.storage&&(_+=R-lt),N.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=Y.storage}}}const E=_%R;return E>0&&(_+=R-E),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class vm{constructor(t={}){const{canvas:e=su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=Xn,this.toneMappingExposure=1;const _=this;let R=!1,E=0,b=0,P=null,S=-1,M=null;const C=new _e,N=new _e;let G=null;const q=new vt(0);let J=0,W=e.width,Y=e.height,z=1,rt=null,lt=null;const pt=new _e(0,0,W,Y),Wt=new _e(0,0,W,Y);let te=!1;const nt=new ba;let ut=!1,Nt=!1;const Mt=new xe,zt=new xe,qt=new T,Yt=new _e,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function mt(){return P===null?z:1}let I=n;function Bt(w,B){return e.getContext(w,B)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${va}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),I===null){const B="webgl2";if(I=Bt(B,w),I===null)throw Bt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let gt,It,St,Kt,Pt,A,L,K,st,dt,at,kt,wt,Rt,re,_t,Dt,$t,Jt,Ut,he,jt,pe,k;function bt(){gt=new Lp(I),gt.init(),jt=new am(I,gt),It=new gp(I,gt,t,jt),St=new sm(I,gt),It.reverseDepthBuffer&&d&&St.buffers.depth.setReversed(!0),Kt=new bp(I),Pt=new H0,A=new om(I,gt,St,Pt,It,jt,Kt),L=new _p(_),K=new Mp(_),st=new Pu(I),pe=new pp(I,st),dt=new Sp(I,st,Kt,pe),at=new Tp(I,dt,st,Kt),Jt=new Ep(I,It,A),_t=new vp(Pt),kt=new V0(_,L,K,gt,It,pe,_t),wt=new mm(_,Pt),Rt=new X0,re=new J0(gt),$t=new fp(_,L,K,St,at,f,c),Dt=new nm(_,at,It),k=new gm(I,Kt,It,St),Ut=new mp(I,gt,Kt),he=new wp(I,gt,Kt),Kt.programs=kt.programs,_.capabilities=It,_.extensions=gt,_.properties=Pt,_.renderLists=Rt,_.shadowMap=Dt,_.state=St,_.info=Kt}bt();const tt=new fm(_,I);this.xr=tt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(W,Y,!1))},this.getSize=function(w){return w.set(W,Y)},this.setSize=function(w,B,$=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,Y=B,e.width=Math.floor(w*z),e.height=Math.floor(B*z),$===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(W*z,Y*z).floor()},this.setDrawingBufferSize=function(w,B,$){W=w,Y=B,z=$,e.width=Math.floor(w*$),e.height=Math.floor(B*$),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(pt)},this.setViewport=function(w,B,$,Z){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,B,$,Z),St.viewport(C.copy(pt).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(Wt)},this.setScissor=function(w,B,$,Z){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,B,$,Z),St.scissor(N.copy(Wt).multiplyScalar(z).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(w){St.setScissorTest(te=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){lt=w},this.getClearColor=function(w){return w.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(w=!0,B=!0,$=!0){let Z=0;if(w){let O=!1;if(P!==null){const yt=P.texture.format;O=yt===Sa||yt===La||yt===Ma}if(O){const yt=P.texture.type,At=yt===Pn||yt===oi||yt===Ss||yt===Zi||yt===xa||yt===ya,Ot=$t.getClearColor(),Gt=$t.getClearAlpha(),Zt=Ot.r,Qt=Ot.g,Vt=Ot.b;At?(g[0]=Zt,g[1]=Qt,g[2]=Vt,g[3]=Gt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Zt,v[1]=Qt,v[2]=Vt,v[3]=Gt,I.clearBufferiv(I.COLOR,0,v))}else Z|=I.COLOR_BUFFER_BIT}B&&(Z|=I.DEPTH_BUFFER_BIT),$&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Rt.dispose(),re.dispose(),Pt.dispose(),L.dispose(),K.dispose(),at.dispose(),pe.dispose(),k.dispose(),kt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",rs),tt.removeEventListener("sessionend",os),rn.stop()};function ht(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=Kt.autoReset,B=Dt.enabled,$=Dt.autoUpdate,Z=Dt.needsUpdate,O=Dt.type;bt(),Kt.autoReset=w,Dt.enabled=B,Dt.autoUpdate=$,Dt.needsUpdate=Z,Dt.type=O}function Tt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){const B=w.target;B.removeEventListener("dispose",ee),we(B)}function we(w){ke(w),Pt.remove(w)}function ke(w){const B=Pt.get(w).programs;B!==void 0&&(B.forEach(function($){kt.releaseProgram($)}),w.isShaderMaterial&&kt.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,$,Z,O,yt){B===null&&(B=se);const At=O.isMesh&&O.matrixWorld.determinant()<0,Ot=Ds(w,B,$,Z,O);St.setMaterial(Z,At);let Gt=$.index,Zt=1;if(Z.wireframe===!0){if(Gt=dt.getWireframeAttribute($),Gt===void 0)return;Zt=2}const Qt=$.drawRange,Vt=$.attributes.position;let D=Qt.start*Zt,V=(Qt.start+Qt.count)*Zt;yt!==null&&(D=Math.max(D,yt.start*Zt),V=Math.min(V,(yt.start+yt.count)*Zt)),Gt!==null?(D=Math.max(D,0),V=Math.min(V,Gt.count)):Vt!=null&&(D=Math.max(D,0),V=Math.min(V,Vt.count));const H=V-D;if(H<0||H===1/0)return;pe.setup(O,Z,Ot,$,Gt);let et,X=Ut;if(Gt!==null&&(et=st.get(Gt),X=he,X.setIndex(et)),O.isMesh)Z.wireframe===!0?(St.setLineWidth(Z.wireframeLinewidth*mt()),X.setMode(I.LINES)):X.setMode(I.TRIANGLES);else if(O.isLine){let U=Z.linewidth;U===void 0&&(U=1),St.setLineWidth(U*mt()),O.isLineSegments?X.setMode(I.LINES):O.isLineLoop?X.setMode(I.LINE_LOOP):X.setMode(I.LINE_STRIP)}else O.isPoints?X.setMode(I.POINTS):O.isSprite&&X.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)X.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))X.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const U=O._multiDrawStarts,ot=O._multiDrawCounts,Q=O._multiDrawCount,xt=Gt?st.get(Gt).bytesPerElement:1,Ft=Pt.get(Z).currentProgram.getUniforms();for(let Xt=0;Xt<Q;Xt++)Ft.setValue(I,"_gl_DrawID",Xt),X.render(U[Xt]/xt,ot[Xt])}else if(O.isInstancedMesh)X.renderInstances(D,H,O.count);else if($.isInstancedBufferGeometry){const U=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ot=Math.min($.instanceCount,U);X.renderInstances(D,H,ot)}else X.render(D,H)};function de(w,B,$){w.transparent===!0&&w.side===en&&w.forceSinglePass===!1?(w.side=Ve,w.needsUpdate=!0,vi(w,B,$),w.side=qn,w.needsUpdate=!0,vi(w,B,$),w.side=en):vi(w,B,$)}this.compile=function(w,B,$=null){$===null&&($=w),p=re.get($),p.init(B),x.push(p),$.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),w!==$&&w.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const Z=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const yt=O.material;if(yt)if(Array.isArray(yt))for(let At=0;At<yt.length;At++){const Ot=yt[At];de(Ot,$,O),Z.add(Ot)}else de(yt,$,O),Z.add(yt)}),x.pop(),p=null,Z},this.compileAsync=function(w,B,$=null){const Z=this.compile(w,B,$);return new Promise(O=>{function yt(){if(Z.forEach(function(At){Pt.get(At).currentProgram.isReady()&&Z.delete(At)}),Z.size===0){O(w);return}setTimeout(yt,10)}gt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let qe=null;function $e(w){qe&&qe(w)}function rs(){rn.stop()}function os(){rn.start()}const rn=new Il;rn.setAnimationLoop($e),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(w){qe=w,tt.setAnimationLoop(w),w===null?rn.stop():rn.start()},tt.addEventListener("sessionstart",rs),tt.addEventListener("sessionend",os),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(B),B=tt.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,B,P),p=re.get(w,x.length),p.init(B),x.push(p),zt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),nt.setFromProjectionMatrix(zt),Nt=this.localClippingEnabled,ut=_t.init(this.clippingPlanes,Nt),m=Rt.get(w,y.length),m.init(),y.push(m),tt.enabled===!0&&tt.isPresenting===!0){const yt=_.xr.getDepthSensingMesh();yt!==null&&pi(yt,B,-1/0,_.sortObjects)}pi(w,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,lt),it=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,it&&$t.addToRenderList(m,w),this.info.render.frame++,ut===!0&&_t.beginShadows();const $=p.state.shadowsArray;Dt.render($,w,B),ut===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,O=m.transmissive;if(p.setupLights(),B.isArrayCamera){const yt=B.cameras;if(O.length>0)for(let At=0,Ot=yt.length;At<Ot;At++){const Gt=yt[At];mi(Z,O,w,Gt)}it&&$t.render(w);for(let At=0,Ot=yt.length;At<Ot;At++){const Gt=yt[At];as(m,w,Gt,Gt.viewport)}}else O.length>0&&mi(Z,O,w,B),it&&$t.render(w),as(m,w,B);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,B),pe.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],ut===!0&&_t.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function pi(w,B,$,Z){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||nt.intersectsSprite(w)){Z&&Yt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(zt);const At=at.update(w),Ot=w.material;Ot.visible&&m.push(w,At,Ot,$,Yt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||nt.intersectsObject(w))){const At=at.update(w),Ot=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Yt.copy(w.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Yt.copy(At.boundingSphere.center)),Yt.applyMatrix4(w.matrixWorld).applyMatrix4(zt)),Array.isArray(Ot)){const Gt=At.groups;for(let Zt=0,Qt=Gt.length;Zt<Qt;Zt++){const Vt=Gt[Zt],D=Ot[Vt.materialIndex];D&&D.visible&&m.push(w,At,D,$,Yt.z,Vt)}}else Ot.visible&&m.push(w,At,Ot,$,Yt.z,null)}}const yt=w.children;for(let At=0,Ot=yt.length;At<Ot;At++)pi(yt[At],B,$,Z)}function as(w,B,$,Z){const O=w.opaque,yt=w.transmissive,At=w.transparent;p.setupLightsView($),ut===!0&&_t.setGlobalState(_.clippingPlanes,$),Z&&St.viewport(C.copy(Z)),O.length>0&&Un(O,B,$),yt.length>0&&Un(yt,B,$),At.length>0&&Un(At,B,$),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function mi(w,B,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new ai(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Cs:Pn,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const yt=p.state.transmissionRenderTarget[Z.id],At=Z.viewport||C;yt.setSize(At.z,At.w);const Ot=_.getRenderTarget();_.setRenderTarget(yt),_.getClearColor(q),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),it&&$t.render($);const Gt=_.toneMapping;_.toneMapping=Xn;const Zt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),ut===!0&&_t.setGlobalState(_.clippingPlanes,Z),Un(w,$,Z),A.updateMultisampleRenderTarget(yt),A.updateRenderTargetMipmap(yt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Vt=0,D=B.length;Vt<D;Vt++){const V=B[Vt],H=V.object,et=V.geometry,X=V.material,U=V.group;if(X.side===en&&H.layers.test(Z.layers)){const ot=X.side;X.side=Ve,X.needsUpdate=!0,gi(H,$,Z,et,X,U),X.side=ot,X.needsUpdate=!0,Qt=!0}}Qt===!0&&(A.updateMultisampleRenderTarget(yt),A.updateRenderTargetMipmap(yt))}_.setRenderTarget(Ot),_.setClearColor(q,J),Zt!==void 0&&(Z.viewport=Zt),_.toneMapping=Gt}function Un(w,B,$){const Z=B.isScene===!0?B.overrideMaterial:null;for(let O=0,yt=w.length;O<yt;O++){const At=w[O],Ot=At.object,Gt=At.geometry,Zt=Z===null?At.material:Z,Qt=At.group;Ot.layers.test($.layers)&&gi(Ot,B,$,Gt,Zt,Qt)}}function gi(w,B,$,Z,O,yt){w.onBeforeRender(_,B,$,Z,O,yt),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(_,B,$,Z,w,yt),O.transparent===!0&&O.side===en&&O.forceSinglePass===!1?(O.side=Ve,O.needsUpdate=!0,_.renderBufferDirect($,B,Z,O,w,yt),O.side=qn,O.needsUpdate=!0,_.renderBufferDirect($,B,Z,O,w,yt),O.side=en):_.renderBufferDirect($,B,Z,O,w,yt),w.onAfterRender(_,B,$,Z,O,yt)}function vi(w,B,$){B.isScene!==!0&&(B=se);const Z=Pt.get(w),O=p.state.lights,yt=p.state.shadowsArray,At=O.state.version,Ot=kt.getParameters(w,O.state,yt,B,$),Gt=kt.getProgramCacheKey(Ot);let Zt=Z.programs;Z.environment=w.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(w.isMeshStandardMaterial?K:L).get(w.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Zt===void 0&&(w.addEventListener("dispose",ee),Zt=new Map,Z.programs=Zt);let Qt=Zt.get(Gt);if(Qt!==void 0){if(Z.currentProgram===Qt&&Z.lightsStateVersion===At)return Nn(w,Ot),Qt}else Ot.uniforms=kt.getUniforms(w),w.onBeforeCompile(Ot,_),Qt=kt.acquireProgram(Ot,Gt),Zt.set(Gt,Qt),Z.uniforms=Ot.uniforms;const Vt=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Vt.clippingPlanes=_t.uniform),Nn(w,Ot),Z.needsLights=kr(w),Z.lightsStateVersion=At,Z.needsLights&&(Vt.ambientLightColor.value=O.state.ambient,Vt.lightProbe.value=O.state.probe,Vt.directionalLights.value=O.state.directional,Vt.directionalLightShadows.value=O.state.directionalShadow,Vt.spotLights.value=O.state.spot,Vt.spotLightShadows.value=O.state.spotShadow,Vt.rectAreaLights.value=O.state.rectArea,Vt.ltc_1.value=O.state.rectAreaLTC1,Vt.ltc_2.value=O.state.rectAreaLTC2,Vt.pointLights.value=O.state.point,Vt.pointLightShadows.value=O.state.pointShadow,Vt.hemisphereLights.value=O.state.hemi,Vt.directionalShadowMap.value=O.state.directionalShadowMap,Vt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Vt.spotShadowMap.value=O.state.spotShadowMap,Vt.spotLightMatrix.value=O.state.spotLightMatrix,Vt.spotLightMap.value=O.state.spotLightMap,Vt.pointShadowMap.value=O.state.pointShadowMap,Vt.pointShadowMatrix.value=O.state.pointShadowMatrix),Z.currentProgram=Qt,Z.uniformsList=null,Qt}function _i(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=xr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Nn(w,B){const $=Pt.get(w);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Ds(w,B,$,Z,O){B.isScene!==!0&&(B=se),A.resetTextureUnits();const yt=B.fog,At=Z.isMeshStandardMaterial?B.environment:null,Ot=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Qi,Gt=(Z.isMeshStandardMaterial?K:L).get(Z.envMap||At),Zt=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Qt=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Vt=!!$.morphAttributes.position,D=!!$.morphAttributes.normal,V=!!$.morphAttributes.color;let H=Xn;Z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(H=_.toneMapping);const et=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,X=et!==void 0?et.length:0,U=Pt.get(Z),ot=p.state.lights;if(ut===!0&&(Nt===!0||w!==M)){const be=w===M&&Z.id===S;_t.setState(Z,w,be)}let Q=!1;Z.version===U.__version?(U.needsLights&&U.lightsStateVersion!==ot.state.version||U.outputColorSpace!==Ot||O.isBatchedMesh&&U.batching===!1||!O.isBatchedMesh&&U.batching===!0||O.isBatchedMesh&&U.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&U.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&U.instancing===!1||!O.isInstancedMesh&&U.instancing===!0||O.isSkinnedMesh&&U.skinning===!1||!O.isSkinnedMesh&&U.skinning===!0||O.isInstancedMesh&&U.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&U.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&U.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&U.instancingMorph===!1&&O.morphTexture!==null||U.envMap!==Gt||Z.fog===!0&&U.fog!==yt||U.numClippingPlanes!==void 0&&(U.numClippingPlanes!==_t.numPlanes||U.numIntersection!==_t.numIntersection)||U.vertexAlphas!==Zt||U.vertexTangents!==Qt||U.morphTargets!==Vt||U.morphNormals!==D||U.morphColors!==V||U.toneMapping!==H||U.morphTargetsCount!==X)&&(Q=!0):(Q=!0,U.__version=Z.version);let xt=U.currentProgram;Q===!0&&(xt=vi(Z,B,O));let Ft=!1,Xt=!1,ce=!1;const ne=xt.getUniforms(),fe=U.uniforms;if(St.useProgram(xt.program)&&(Ft=!0,Xt=!0,ce=!0),Z.id!==S&&(S=Z.id,Xt=!0),Ft||M!==w){St.buffers.depth.getReversed()?(Mt.copy(w.projectionMatrix),ou(Mt),au(Mt),ne.setValue(I,"projectionMatrix",Mt)):ne.setValue(I,"projectionMatrix",w.projectionMatrix),ne.setValue(I,"viewMatrix",w.matrixWorldInverse);const Re=ne.map.cameraPosition;Re!==void 0&&Re.setValue(I,qt.setFromMatrixPosition(w.matrixWorld)),It.logarithmicDepthBuffer&&ne.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ne.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Xt=!0,ce=!0)}if(O.isSkinnedMesh){ne.setOptional(I,O,"bindMatrix"),ne.setOptional(I,O,"bindMatrixInverse");const be=O.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),ne.setValue(I,"boneTexture",be.boneTexture,A))}O.isBatchedMesh&&(ne.setOptional(I,O,"batchingTexture"),ne.setValue(I,"batchingTexture",O._matricesTexture,A),ne.setOptional(I,O,"batchingIdTexture"),ne.setValue(I,"batchingIdTexture",O._indirectTexture,A),ne.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&ne.setValue(I,"batchingColorTexture",O._colorsTexture,A));const me=$.morphAttributes;if((me.position!==void 0||me.normal!==void 0||me.color!==void 0)&&Jt.update(O,$,xt),(Xt||U.receiveShadow!==O.receiveShadow)&&(U.receiveShadow=O.receiveShadow,ne.setValue(I,"receiveShadow",O.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(fe.envMap.value=Gt,fe.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(fe.envMapIntensity.value=B.environmentIntensity),Xt&&(ne.setValue(I,"toneMappingExposure",_.toneMappingExposure),U.needsLights&&Us(fe,ce),yt&&Z.fog===!0&&wt.refreshFogUniforms(fe,yt),wt.refreshMaterialUniforms(fe,Z,z,Y,p.state.transmissionRenderTarget[w.id]),xr.upload(I,_i(U),fe,A)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(xr.upload(I,_i(U),fe,A),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ne.setValue(I,"center",O.center),ne.setValue(I,"modelViewMatrix",O.modelViewMatrix),ne.setValue(I,"normalMatrix",O.normalMatrix),ne.setValue(I,"modelMatrix",O.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const be=Z.uniformsGroups;for(let Re=0,Le=be.length;Re<Le;Re++){const Kn=be[Re];k.update(Kn,xt),k.bind(Kn,xt)}}return xt}function Us(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function kr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,B,$){Pt.get(w.texture).__webglTexture=B,Pt.get(w.depthTexture).__webglTexture=$;const Z=Pt.get(w);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=$===void 0,Z.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){const $=Pt.get(w);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,$=0){P=w,E=B,b=$;let Z=!0,O=null,yt=!1,At=!1;if(w){const Gt=Pt.get(w);if(Gt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Gt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(Gt.__hasExternalTextures)A.rebindTextures(w,Pt.get(w.texture).__webglTexture,Pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Vt=w.depthTexture;if(Gt.__boundDepthTexture!==Vt){if(Vt!==null&&Pt.has(Vt)&&(w.width!==Vt.image.width||w.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const Zt=w.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(At=!0);const Qt=Pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Qt[B])?O=Qt[B][$]:O=Qt[B],yt=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?O=Pt.get(w).__webglMultisampledFramebuffer:Array.isArray(Qt)?O=Qt[$]:O=Qt,C.copy(w.viewport),N.copy(w.scissor),G=w.scissorTest}else C.copy(pt).multiplyScalar(z).floor(),N.copy(Wt).multiplyScalar(z).floor(),G=te;if(St.bindFramebuffer(I.FRAMEBUFFER,O)&&Z&&St.drawBuffers(w,O),St.viewport(C),St.scissor(N),St.setScissorTest(G),yt){const Gt=Pt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Gt.__webglTexture,$)}else if(At){const Gt=Pt.get(w.texture),Zt=B||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gt.__webglTexture,$||0,Zt)}S=-1},this.readRenderTargetPixels=function(w,B,$,Z,O,yt,At){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(Ot=Ot[At]),Ot){St.bindFramebuffer(I.FRAMEBUFFER,Ot);try{const Gt=w.texture,Zt=Gt.format,Qt=Gt.type;if(!It.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Z&&$>=0&&$<=w.height-O&&I.readPixels(B,$,Z,O,jt.convert(Zt),jt.convert(Qt),yt)}finally{const Gt=P!==null?Pt.get(P).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(w,B,$,Z,O,yt,At){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(Ot=Ot[At]),Ot){const Gt=w.texture,Zt=Gt.format,Qt=Gt.type;if(!It.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-Z&&$>=0&&$<=w.height-O){St.bindFramebuffer(I.FRAMEBUFFER,Ot);const Vt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Vt),I.bufferData(I.PIXEL_PACK_BUFFER,yt.byteLength,I.STREAM_READ),I.readPixels(B,$,Z,O,jt.convert(Zt),jt.convert(Qt),0);const D=P!==null?Pt.get(P).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,D);const V=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ru(I,V,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Vt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,yt),I.deleteBuffer(Vt),I.deleteSync(V),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,$=0){w.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);const Z=Math.pow(2,-$),O=Math.floor(w.image.width*Z),yt=Math.floor(w.image.height*Z),At=B!==null?B.x:0,Ot=B!==null?B.y:0;A.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,At,Ot,O,yt),St.unbindTexture()},this.copyTextureToTexture=function(w,B,$=null,Z=null,O=0){w.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,w=arguments[1],B=arguments[2],O=arguments[3]||0,$=null);let yt,At,Ot,Gt,Zt,Qt,Vt,D,V;const H=w.isCompressedTexture?w.mipmaps[O]:w.image;$!==null?(yt=$.max.x-$.min.x,At=$.max.y-$.min.y,Ot=$.isBox3?$.max.z-$.min.z:1,Gt=$.min.x,Zt=$.min.y,Qt=$.isBox3?$.min.z:0):(yt=H.width,At=H.height,Ot=H.depth||1,Gt=0,Zt=0,Qt=0),Z!==null?(Vt=Z.x,D=Z.y,V=Z.z):(Vt=0,D=0,V=0);const et=jt.convert(B.format),X=jt.convert(B.type);let U;B.isData3DTexture?(A.setTexture3D(B,0),U=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(A.setTexture2DArray(B,0),U=I.TEXTURE_2D_ARRAY):(A.setTexture2D(B,0),U=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const ot=I.getParameter(I.UNPACK_ROW_LENGTH),Q=I.getParameter(I.UNPACK_IMAGE_HEIGHT),xt=I.getParameter(I.UNPACK_SKIP_PIXELS),Ft=I.getParameter(I.UNPACK_SKIP_ROWS),Xt=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,H.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,H.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Qt);const ce=w.isDataArrayTexture||w.isData3DTexture,ne=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const fe=Pt.get(w),me=Pt.get(B),be=Pt.get(fe.__renderTarget),Re=Pt.get(me.__renderTarget);St.bindFramebuffer(I.READ_FRAMEBUFFER,be.__webglFramebuffer),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Le=0;Le<Ot;Le++)ce&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(w).__webglTexture,O,Qt+Le),w.isDepthTexture?(ne&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(B).__webglTexture,O,V+Le),I.blitFramebuffer(Gt,Zt,yt,At,Vt,D,yt,At,I.DEPTH_BUFFER_BIT,I.NEAREST)):ne?I.copyTexSubImage3D(U,O,Vt,D,V+Le,Gt,Zt,yt,At):I.copyTexSubImage2D(U,O,Vt,D,V+Le,Gt,Zt,yt,At);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ne?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(U,O,Vt,D,V,yt,At,Ot,et,X,H.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(U,O,Vt,D,V,yt,At,Ot,et,H.data):I.texSubImage3D(U,O,Vt,D,V,yt,At,Ot,et,X,H):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,O,Vt,D,yt,At,et,X,H.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,O,Vt,D,H.width,H.height,et,H.data):I.texSubImage2D(I.TEXTURE_2D,O,Vt,D,yt,At,et,X,H);I.pixelStorei(I.UNPACK_ROW_LENGTH,ot),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Q),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ft),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xt),O===0&&B.generateMipmaps&&I.generateMipmap(U),St.unbindTexture()},this.copyTextureToTexture3D=function(w,B,$=null,Z=null,O=0){return w.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Z=arguments[1]||null,w=arguments[2],B=arguments[3],O=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,$,Z,O)},this.initRenderTarget=function(w){Pt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),St.unbindTexture()},this.resetState=function(){E=0,b=0,P=null,St.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}class Sr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(t),this.density=e}clone(){return new Sr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bl extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _m{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=la,this.updateRanges=[],this.version=0,this.uuid=xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new T;class wr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new wr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ol extends ui{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Di;const ds=new T,Ui=new T,Ni=new T,Fi=new ft,fs=new ft,Gl=new xe,nr=new T,ps=new T,ir=new T,Nc=new ft,po=new ft,Fc=new ft;class xm extends Ue{constructor(t=new Ol){if(super(),this.isSprite=!0,this.type="Sprite",Di===void 0){Di=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _m(e,5);Di.setIndex([0,1,2,0,2,3]),Di.setAttribute("position",new wr(n,3,0,!1)),Di.setAttribute("uv",new wr(n,2,3,!1))}this.geometry=Di,this.material=t,this.center=new ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ui.setFromMatrixScale(this.matrixWorld),Gl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ui.multiplyScalar(-Ni.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;sr(nr.set(-.5,-.5,0),Ni,o,Ui,s,r),sr(ps.set(.5,-.5,0),Ni,o,Ui,s,r),sr(ir.set(.5,.5,0),Ni,o,Ui,s,r),Nc.set(0,0),po.set(1,0),Fc.set(1,1);let a=t.ray.intersectTriangle(nr,ps,ir,!1,ds);if(a===null&&(sr(ps.set(-.5,.5,0),Ni,o,Ui,s,r),po.set(0,1),a=t.ray.intersectTriangle(nr,ir,ps,!1,ds),a===null))return;const c=t.ray.origin.distanceTo(ds);c<t.near||c>t.far||e.push({distance:c,point:ds.clone(),uv:nn.getInterpolation(ds,nr,ps,ir,Nc,po,Fc,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function sr(i,t,e,n,s,r){Fi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(fs.x=r*Fi.x-s*Fi.y,fs.y=s*Fi.x+r*Fi.y):fs.copy(Fi),i.copy(t),i.x+=fs.x,i.y+=fs.y,i.applyMatrix4(Gl)}class Vl extends ui{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const zc=new xe,da=new wl,rr=new Cr,or=new T;class ym extends Ue{constructor(t=new Te,e=new Vl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(s),rr.radius+=r,t.ray.intersectsSphere(rr)===!1)return;zc.copy(s).invert(),da.copy(t.ray).applyMatrix4(zc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);or.fromBufferAttribute(u,m),kc(or,m,c,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)or.fromBufferAttribute(u,g),kc(or,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function kc(i,t,e,n,s,r,o){const a=da.distanceSqToPoint(i);if(a<e){const c=new T;da.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Qe extends Xe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ft:new T);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new T,s=[],r=[],o=[],a=new T,c=new xe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new T)}r[0]=new T,o[0]=new T;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(De(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(De(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ta extends pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mm extends Ta{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Aa(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const ar=new T,mo=new Aa,go=new Aa,vo=new Aa;class Ca extends pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ar.subVectors(s[0],s[1]).add(s[0]),l=ar);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ar.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ar),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),mo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),go.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),vo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),go.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),vo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(mo.calc(c),go.calc(c),vo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Lm(i,t){const e=1-i;return e*e*t}function Sm(i,t){return 2*(1-i)*i*t}function wm(i,t){return i*i*t}function ys(i,t,e,n){return Lm(i,t)+Sm(i,e)+wm(i,n)}function bm(i,t){const e=1-i;return e*e*e*t}function Em(i,t){const e=1-i;return 3*e*e*i*t}function Tm(i,t){return 3*(1-i)*i*i*t}function Am(i,t){return i*i*i*t}function Ms(i,t,e,n,s){return bm(i,t)+Em(i,e)+Tm(i,n)+Am(i,s)}class Hl extends pn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ms(t,s.x,r.x,o.x,a.x),Ms(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cm extends pn{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ms(t,s.x,r.x,o.x,a.x),Ms(t,s.y,r.y,o.y,a.y),Ms(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wl extends pn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rm extends pn{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xl extends pn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ys(t,s.x,r.x,o.x),ys(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ql extends pn{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ys(t,s.x,r.x,o.x),ys(t,s.y,r.y,o.y),ys(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yl extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Bc(a,c.x,l.x,h.x,u.x),Bc(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var br=Object.freeze({__proto__:null,ArcCurve:Mm,CatmullRomCurve3:Ca,CubicBezierCurve:Hl,CubicBezierCurve3:Cm,EllipseCurve:Ta,LineCurve:Wl,LineCurve3:Rm,QuadraticBezierCurve:Xl,QuadraticBezierCurve3:ql,SplineCurve:Yl});class Pm extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new br[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new br[s.type]().fromJSON(s))}return this}}class fa extends Pm{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Wl(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Xl(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Hl(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Yl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Ta(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Pr extends Te{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=De(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new T,d=new ft,f=new T,g=new T,v=new T;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){const x=n+y*h*s,_=Math.sin(x),R=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*R,o.push(u.x,u.y,u.z),d.x=y/e,d.y=E/(t.length-1),a.push(d.x,d.y);const b=c[3*E+0]*_,P=c[3*E+1],S=c[3*E+0]*R;l.push(b,P,S)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const _=x+y*t.length,R=_,E=_+t.length,b=_+t.length+1,P=_+1;r.push(R,E,P),r.push(b,P,E)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.points,t.segments,t.phiStart,t.phiLength)}}class ci extends Pr{constructor(t=1,e=1,n=4,s=8){const r=new fa;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new ci(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ir extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new T,h=new ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Lt extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function y(){const _=new T,R=new T;let E=0;const b=(e-t)/n;for(let P=0;P<=r;P++){const S=[],M=P/r,C=M*(e-t)+t;for(let N=0;N<=s;N++){const G=N/s,q=G*c+a,J=Math.sin(q),W=Math.cos(q);R.x=C*J,R.y=-M*n+m,R.z=C*W,u.push(R.x,R.y,R.z),_.set(J,b,W).normalize(),d.push(_.x,_.y,_.z),f.push(G,1-M),S.push(g++)}v.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){const M=v[S][P],C=v[S+1][P],N=v[S+1][P+1],G=v[S][P+1];(t>0||S!==0)&&(h.push(M,C,G),E+=3),(e>0||S!==r-1)&&(h.push(C,N,G),E+=3)}l.addGroup(p,E,0),p+=E}function x(_){const R=g,E=new ft,b=new T;let P=0;const S=_===!0?t:e,M=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const C=g;for(let N=0;N<=s;N++){const q=N/s*c+a,J=Math.cos(q),W=Math.sin(q);b.x=S*W,b.y=m*M,b.z=S*J,u.push(b.x,b.y,b.z),d.push(0,M,0),E.x=J*.5+.5,E.y=W*.5*M+.5,f.push(E.x,E.y),g++}for(let N=0;N<s;N++){const G=R+N,q=C+N;_===!0?h.push(q,q+1,G):h.push(q+1,q,G),P+=3}l.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Se extends Lt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Se(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ps extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new T,_=new T,R=new T;for(let E=0;E<e.length;E+=3)f(e[E+0],x),f(e[E+1],_),f(e[E+2],R),c(x,_,R,y)}function c(y,x,_,R){const E=R+1,b=[];for(let P=0;P<=E;P++){b[P]=[];const S=y.clone().lerp(_,P/E),M=x.clone().lerp(_,P/E),C=E-P;for(let N=0;N<=C;N++)N===0&&P===E?b[P][N]=S:b[P][N]=S.clone().lerp(M,N/C)}for(let P=0;P<E;P++)for(let S=0;S<2*(E-P)-1;S++){const M=Math.floor(S/2);S%2===0?(d(b[P][M+1]),d(b[P+1][M]),d(b[P][M])):(d(b[P][M+1]),d(b[P+1][M+1]),d(b[P+1][M]))}}function l(y){const x=new T;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const y=new T;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const _=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;o.push(_,1-R)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const x=o[y+0],_=o[y+2],R=o[y+4],E=Math.max(x,_,R),b=Math.min(x,_,R);E>.9&&b<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){const y=new T,x=new T,_=new T,R=new T,E=new ft,b=new ft,P=new ft;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),R.copy(y).add(x).add(_).divideScalar(3);const C=m(R);v(E,M+0,y,C),v(b,M+2,x,C),v(P,M+4,_,C)}}function v(y,x,_,R){R<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ps(t.vertices,t.indices,t.radius,t.details)}}class li extends Ps{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new li(t.radius,t.detail)}}class Ra extends fa{constructor(t){super(t),this.uuid=xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new fa().fromJSON(s))}return this}}const Im={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Kl(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=zm(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return bs(r,o,e,a,c,f,0),o}};function Kl(i,t,e,n,s){let r,o;if(s===Km(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Oc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Oc(r,i[r],i[r+1],o);return o&&Dr(o,o.next)&&(Ts(o),o=o.next),o}function hi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Dr(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Ts(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Vm(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Um(i,n,s,r):Dm(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Ts(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Nm(hi(i),t,e),bs(i,t,e,n,s,r,2)):o===2&&Fm(i,t,e,n,s,r):bs(hi(i),t,e,n,s,r,1);break}}}function Dm(i){const t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Vi(s,a,r,c,o,l,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Um(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,v=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=pa(f,g,t,e,n),y=pa(v,m,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Vi(a,h,c,u,l,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Vi(a,h,c,u,l,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Vi(a,h,c,u,l,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Vi(a,h,c,u,l,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Nm(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Dr(s,r)&&$l(s,n,n.next,r)&&Es(s,r)&&Es(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ts(n),Ts(n.next),n=i=r),n=n.next}while(n!==i);return hi(n)}function Fm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xm(o,a)){let c=Zl(o,a);o=hi(o,o.next),c=hi(c,c.next),bs(o,t,e,n,s,r,0),bs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zm(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Kl(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Wm(l));for(s.sort(km),r=0;r<s.length;r++)e=Bm(s[r],e);return e}function km(i,t){return i.x-t.x}function Bm(i,t){const e=Om(i,t);if(!e)return t;const n=Zl(e,i);return hi(n,n.next),hi(e,e.next)}function Om(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Vi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Es(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Gm(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Gm(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function Vm(i,t,e,n){let s=i;do s.z===0&&(s.z=pa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hm(s)}function Hm(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function pa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Xm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qm(i,t)&&(Es(i,t)&&Es(t,i)&&Ym(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||Dr(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Dr(i,t){return i.x===t.x&&i.y===t.y}function $l(i,t,e,n){const s=lr(Ee(i,t,e)),r=lr(Ee(i,t,n)),o=lr(Ee(e,n,i)),a=lr(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&cr(i,e,t)||r===0&&cr(i,n,t)||o===0&&cr(e,i,n)||a===0&&cr(e,t,n))}function cr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function lr(i){return i>0?1:i<0?-1:0}function qm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$l(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Es(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function Ym(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zl(i,t){const e=new ma(i.i,i.x,i.y),n=new ma(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Oc(i,t,e,n){const s=new ma(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ts(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ma(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Km(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Ls{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ls.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Gc(t),Vc(n,t);let o=t.length;e.forEach(Gc);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Vc(n,e[c]);const a=Im.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Gc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ur extends Te{constructor(t=new Ra([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:$m;let x,_=!1,R,E,b,P;p&&(x=p.getSpacedPoints(h),_=!0,d=!1,R=p.computeFrenetFrames(h,!1),E=new T,b=new T,P=new T),d||(m=0,f=0,g=0,v=0);const S=a.extractPoints(l);let M=S.shape;const C=S.holes;if(!Ls.isClockWise(M)){M=M.reverse();for(let it=0,mt=C.length;it<mt;it++){const I=C[it];Ls.isClockWise(I)&&(C[it]=I.reverse())}}const G=Ls.triangulateShape(M,C),q=M;for(let it=0,mt=C.length;it<mt;it++){const I=C[it];M=M.concat(I)}function J(it,mt,I){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(mt,I)}const W=M.length,Y=G.length;function z(it,mt,I){let Bt,gt,It;const St=it.x-mt.x,Kt=it.y-mt.y,Pt=I.x-it.x,A=I.y-it.y,L=St*St+Kt*Kt,K=St*A-Kt*Pt;if(Math.abs(K)>Number.EPSILON){const st=Math.sqrt(L),dt=Math.sqrt(Pt*Pt+A*A),at=mt.x-Kt/st,kt=mt.y+St/st,wt=I.x-A/dt,Rt=I.y+Pt/dt,re=((wt-at)*A-(Rt-kt)*Pt)/(St*A-Kt*Pt);Bt=at+St*re-it.x,gt=kt+Kt*re-it.y;const _t=Bt*Bt+gt*gt;if(_t<=2)return new ft(Bt,gt);It=Math.sqrt(_t/2)}else{let st=!1;St>Number.EPSILON?Pt>Number.EPSILON&&(st=!0):St<-Number.EPSILON?Pt<-Number.EPSILON&&(st=!0):Math.sign(Kt)===Math.sign(A)&&(st=!0),st?(Bt=-Kt,gt=St,It=Math.sqrt(L)):(Bt=St,gt=Kt,It=Math.sqrt(L/2))}return new ft(Bt/It,gt/It)}const rt=[];for(let it=0,mt=q.length,I=mt-1,Bt=it+1;it<mt;it++,I++,Bt++)I===mt&&(I=0),Bt===mt&&(Bt=0),rt[it]=z(q[it],q[I],q[Bt]);const lt=[];let pt,Wt=rt.concat();for(let it=0,mt=C.length;it<mt;it++){const I=C[it];pt=[];for(let Bt=0,gt=I.length,It=gt-1,St=Bt+1;Bt<gt;Bt++,It++,St++)It===gt&&(It=0),St===gt&&(St=0),pt[Bt]=z(I[Bt],I[It],I[St]);lt.push(pt),Wt=Wt.concat(pt)}for(let it=0;it<m;it++){const mt=it/m,I=f*Math.cos(mt*Math.PI/2),Bt=g*Math.sin(mt*Math.PI/2)+v;for(let gt=0,It=q.length;gt<It;gt++){const St=J(q[gt],rt[gt],Bt);Mt(St.x,St.y,-I)}for(let gt=0,It=C.length;gt<It;gt++){const St=C[gt];pt=lt[gt];for(let Kt=0,Pt=St.length;Kt<Pt;Kt++){const A=J(St[Kt],pt[Kt],Bt);Mt(A.x,A.y,-I)}}}const te=g+v;for(let it=0;it<W;it++){const mt=d?J(M[it],Wt[it],te):M[it];_?(b.copy(R.normals[0]).multiplyScalar(mt.x),E.copy(R.binormals[0]).multiplyScalar(mt.y),P.copy(x[0]).add(b).add(E),Mt(P.x,P.y,P.z)):Mt(mt.x,mt.y,0)}for(let it=1;it<=h;it++)for(let mt=0;mt<W;mt++){const I=d?J(M[mt],Wt[mt],te):M[mt];_?(b.copy(R.normals[it]).multiplyScalar(I.x),E.copy(R.binormals[it]).multiplyScalar(I.y),P.copy(x[it]).add(b).add(E),Mt(P.x,P.y,P.z)):Mt(I.x,I.y,u/h*it)}for(let it=m-1;it>=0;it--){const mt=it/m,I=f*Math.cos(mt*Math.PI/2),Bt=g*Math.sin(mt*Math.PI/2)+v;for(let gt=0,It=q.length;gt<It;gt++){const St=J(q[gt],rt[gt],Bt);Mt(St.x,St.y,u+I)}for(let gt=0,It=C.length;gt<It;gt++){const St=C[gt];pt=lt[gt];for(let Kt=0,Pt=St.length;Kt<Pt;Kt++){const A=J(St[Kt],pt[Kt],Bt);_?Mt(A.x,A.y+x[h-1].y,x[h-1].x+I):Mt(A.x,A.y,u+I)}}}nt(),ut();function nt(){const it=s.length/3;if(d){let mt=0,I=W*mt;for(let Bt=0;Bt<Y;Bt++){const gt=G[Bt];zt(gt[2]+I,gt[1]+I,gt[0]+I)}mt=h+m*2,I=W*mt;for(let Bt=0;Bt<Y;Bt++){const gt=G[Bt];zt(gt[0]+I,gt[1]+I,gt[2]+I)}}else{for(let mt=0;mt<Y;mt++){const I=G[mt];zt(I[2],I[1],I[0])}for(let mt=0;mt<Y;mt++){const I=G[mt];zt(I[0]+W*h,I[1]+W*h,I[2]+W*h)}}n.addGroup(it,s.length/3-it,0)}function ut(){const it=s.length/3;let mt=0;Nt(q,mt),mt+=q.length;for(let I=0,Bt=C.length;I<Bt;I++){const gt=C[I];Nt(gt,mt),mt+=gt.length}n.addGroup(it,s.length/3-it,1)}function Nt(it,mt){let I=it.length;for(;--I>=0;){const Bt=I;let gt=I-1;gt<0&&(gt=it.length-1);for(let It=0,St=h+m*2;It<St;It++){const Kt=W*It,Pt=W*(It+1),A=mt+Bt+Kt,L=mt+gt+Kt,K=mt+gt+Pt,st=mt+Bt+Pt;qt(A,L,K,st)}}}function Mt(it,mt,I){c.push(it),c.push(mt),c.push(I)}function zt(it,mt,I){Yt(it),Yt(mt),Yt(I);const Bt=s.length/3,gt=y.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);se(gt[0]),se(gt[1]),se(gt[2])}function qt(it,mt,I,Bt){Yt(it),Yt(mt),Yt(Bt),Yt(mt),Yt(I),Yt(Bt);const gt=s.length/3,It=y.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);se(It[0]),se(It[1]),se(It[3]),se(It[1]),se(It[2]),se(It[3])}function Yt(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function se(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zm(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new br[s.type]().fromJSON(s)),new Ur(n,t.options)}}const $m={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ft(o,1-c),new ft(l,1-u),new ft(d,1-g),new ft(v,1-p)]:[new ft(a,1-c),new ft(h,1-u),new ft(f,1-g),new ft(m,1-p)]}};function Zm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Is extends Ps{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Is(t.radius,t.detail)}}class Pa extends Ps{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pa(t.radius,t.detail)}}class Me extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new T,d=new T,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const E=R/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+_,1-x),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=h[p][y+1],_=h[p][y],R=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&f.push(x,_,E),(p!==n-1||c<Math.PI)&&f.push(_,R,E)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pe extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new T,u=new T,d=new T;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class As extends Te{constructor(t=new ql(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new T,c=new T,l=new ft;let h=new T;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function v(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),y(),p()}function m(x){h=t.getPointAt(x/e,h);const _=o.normals[x],R=o.binormals[x];for(let E=0;E<=s;E++){const b=E/s*Math.PI*2,P=Math.sin(b),S=-Math.cos(b);c.x=S*_.x+P*R.x,c.y=S*_.y+P*R.y,c.z=S*_.z+P*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){const R=(s+1)*(x-1)+(_-1),E=(s+1)*x+(_-1),b=(s+1)*x+_,P=(s+1)*(x-1)+_;g.push(R,E,P),g.push(E,b,P)}}function y(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)l.x=x/e,l.y=_/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new As(new br[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ct extends ui{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class En extends ct{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return De(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ia extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Jm extends Ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _o=new xe,Hc=new T,Wc=new T;class Jl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ba,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),_o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Xc=new xe,ms=new T,xo=new T;class jm extends Jl{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ms.setFromMatrixPosition(t.matrixWorld),n.position.copy(ms),xo.copy(n.position),xo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xo),n.updateMatrixWorld(),s.makeTranslation(-ms.x,-ms.y,-ms.z),Xc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc)}}class Qm extends Ia{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class t1 extends Jl{constructor(){super(new Dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class e1 extends Ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new t1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:va}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=va);class n1 extends Bl{constructor(){super();const t=new j;t.deleteAttribute("uv");const e=new ct({side:Ve}),n=new ct,s=new Qm(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new F(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new F(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new F(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new F(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new F(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new F(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new F(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new F(t,zi(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new F(t,zi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new F(t,zi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new F(t,zi(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new F(t,zi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new F(t,zi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function zi(i){const t=new Dn;return t.color.setScalar(i),t}class i1{position=new T(0,.4,0);velocity=new T(0,0,0);yaw=0;yawRate=0;pitch=0;roll=0;speedKmh=0;gear=1;rpm=.2;steerAngle=0;driftAngle=0;driftScore=0;driftMultiplier=1;isDrifting=!1;isOffRoad=!1;isBoosting=!1;boostFuel=1;boostReserveMax=1;health=100;impactShake=0;lateralSlip=0;weatherGripFactor=1;verticalVel=0;isAirborne=!1;maxSteer=.5;enginePower=34;reversePower=16;brakeForce=42;dragCoeff=.28;rollingResist=.75;tireGripLateral=.82;tireGripHandbrake=.28;steerResponsiveness=2.15;driftScoreFactor=1;applySpec(t){this.maxSteer=t.maxSteer,this.enginePower=t.enginePower,this.brakeForce=t.brakeForce,this.dragCoeff=t.dragCoeff,this.tireGripLateral=t.tireGripLateral,this.tireGripHandbrake=t.tireGripHandbrake,this.steerResponsiveness=t.steerResponsiveness,this.driftScoreFactor=t.driftScoreFactor}defaultNormal=new T(0,1,0);surfaceSampler=(t,e)=>({height:0,normal:this.defaultNormal,distFromRoad:0,roadHalfWidth:3.5,pushX:0,pushZ:0});reset(t,e){this.position.copy(t),this.velocity.set(0,0,0),this.yaw=e,this.yawRate=0,this.pitch=0,this.roll=0,this.speedKmh=0,this.gear=1,this.rpm=.2,this.steerAngle=0,this.driftAngle=0,this.driftScore=0,this.driftMultiplier=1,this.isDrifting=!1,this.isOffRoad=!1,this.isBoosting=!1,this.boostFuel=this.boostReserveMax,this.health=100,this.impactShake=0,this.lateralSlip=0,this.verticalVel=0,this.isAirborne=!1}applyImpact(t,e,n,s=5.5){this.health=Math.max(0,this.health-Math.round(n)),this.impactShake=Math.min(1,this.impactShake+.45+n*.02),this.velocity.multiplyScalar(.52),this.velocity.x+=t*s,this.velocity.z+=e*s,this.yawRate+=(Math.random()-.5)*4.5}update(t,e){const n=this.velocity.length(),s=Math.min(n/34,1),r=this.maxSteer*(1-s*.58),o=e.steer*r,a=Math.abs(e.steer)>.05?3.5:7;this.steerAngle+=(o-this.steerAngle)*Math.min(a*t,1);const c=new T(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),l=new T(Math.cos(this.yaw),0,-Math.sin(this.yaw)),h=this.velocity.dot(c),u=this.velocity.dot(l);this.speedKmh=Math.abs(h*3.6);const d=this.surfaceSampler(this.position.x,this.position.z);this.isOffRoad=d.distFromRoad>d.roadHalfWidth+.4;const f=e.brake>0&&h<=.6&&e.throttle===0;this.updateGears(h,f);const g=e.boost&&this.boostFuel>.02&&e.brake===0;if(this.isBoosting=g,g)this.boostFuel=Math.max(0,this.boostFuel-.24*t);else if(this.boostFuel<1){const it=this.isDrifting?.14*t:.035*t;this.boostFuel=Math.min(1,this.boostFuel+it)}const v=this.health<50?.48+.52*(this.health/50):1;let m=0;if(e.throttle>0||g){const it=typeof this.gear=="number"?this.gear:1,mt=[0,1.4,1.12,.92,.78,.64][it]||1,I=g?Math.max(e.throttle,1):e.throttle,Bt=g?1.58:1;m=I*this.enginePower*mt*Bt*v}else f&&(m=-e.brake*this.reversePower);this.impactShake=Math.max(0,this.impactShake-2.6*t);let p=0;e.brake>0&&h>.6&&(p=e.brake*this.brakeForce),e.handbrake&&Math.abs(h)>.3&&(p+=10);const y=-d.normal.dot(c)*9.81*1.45,x=this.isOffRoad?1.38:1,_=h*Math.abs(h)*this.dragCoeff*x,R=Math.sign(h)*this.rollingResist*x,E=m-Math.sign(h)*p+y-_-R,S=32*((e.handbrake?this.tireGripHandbrake:this.isOffRoad?this.tireGripLateral*.72:this.tireGripLateral)*this.weatherGripFactor),M=-Math.sign(u)*Math.min(Math.abs(u)*12.5,S);this.lateralSlip=Math.abs(u)/(Math.abs(h)+2);const C=Math.atan2(u,Math.max(.5,Math.abs(h))),N=h>=.1,q=h<=-.1?-1:N?1:e.throttle>0?.45:0,J=Math.min(Math.max(Math.abs(h),1.8),28);let W=-this.steerAngle*q*(J*.18)*this.steerResponsiveness;if(e.handbrake&&n>3&&Math.abs(e.steer)>.05&&(W+=-Math.sign(e.steer)*1.85),Math.abs(C)>.12&&n>2.5){const it=Math.abs(C)-.12,mt=Math.sign(u)*Math.min(it*2.8,3.2);W+=mt}const Y=Math.abs(this.steerAngle)>.05?8.5:12;this.yawRate+=(W-this.yawRate)*Math.min(Y*t,1),this.yaw+=this.yawRate*t;const z=c.clone().multiplyScalar(E).add(l.clone().multiplyScalar(M));this.velocity.add(z.multiplyScalar(t));const rt=d.roadHalfWidth+65;if(d.distFromRoad>rt){const mt=14*Math.min(d.distFromRoad-rt,6);this.velocity.x+=d.pushX*mt*t,this.velocity.z+=d.pushZ*mt*t,this.velocity.multiplyScalar(1-Math.min(1.1*t,.2))}f&&h<-11&&this.velocity.add(c.clone().multiplyScalar((-11-h)*.5)),this.position.x+=this.velocity.x*t,this.position.z+=this.velocity.z*t;const lt=this.surfaceSampler(this.position.x,this.position.z),pt=lt.height+.32,Wt=d.height+.32,te=(pt-Wt)/Math.max(t,.001);if(this.isAirborne||(this.position.y-pt>.26||te<-6.5&&n>12?(this.isAirborne=!0,this.verticalVel=Math.max(-1.5,te*.45)):(this.position.y+=(pt-this.position.y)*Math.min(20*t,1),this.verticalVel=te)),this.isAirborne&&(this.verticalVel-=16.5*t,this.position.y+=this.verticalVel*t,this.position.y<=pt)){const it=Math.abs(this.verticalVel);this.position.y=pt,this.isAirborne=!1,this.verticalVel=0,it>5.5&&(this.impactShake=Math.min(.65,this.impactShake+it*.035))}const nt=Math.min(this.speedKmh/90,1)*(this.isOffRoad?.018:.006),ut=(Math.random()-.5)*nt,Nt=(Math.random()-.5)*nt,Mt=Math.asin(ae.clamp(lt.normal.dot(c),-.45,.45)),zt=Math.asin(ae.clamp(-lt.normal.dot(l),-.45,.45)),qt=Mt+ae.clamp(-E*.012,-.12,.12)+ut,Yt=zt+ae.clamp(u*.022,-.18,.18)+Nt;this.pitch+=(qt-this.pitch)*Math.min(10*t,1),this.roll+=(Yt-this.roll)*Math.min(10*t,1);const se=Math.atan2(Math.abs(u),Math.max(Math.abs(h),.5));this.driftAngle=ae.radToDeg(se),this.isDrifting=this.speedKmh>18&&this.driftAngle>13&&!f,this.isDrifting?(this.driftMultiplier=Math.min(3,1+Math.floor(this.speedKmh/30)*.5+(this.driftAngle>32?.5:0)),this.driftScore+=Math.round(this.driftAngle*this.driftMultiplier*.42*this.driftScoreFactor)):this.driftMultiplier=1}updateGears(t,e){if(e||t<-.5){this.gear="R",this.rpm=ae.clamp(Math.abs(t*3.6)/35,.25,.9);return}const n=Math.abs(t*3.6),s=[0,28,55,84,118,160];n<s[1]?(this.gear=1,this.rpm=ae.clamp(n/s[1],.2,1)):n<s[2]?(this.gear=2,this.rpm=ae.clamp((n-s[1])/(s[2]-s[1]),.3,1)):n<s[3]?(this.gear=3,this.rpm=ae.clamp((n-s[2])/(s[3]-s[2]),.35,1)):n<s[4]?(this.gear=4,this.rpm=ae.clamp((n-s[3])/(s[4]-s[3]),.4,1)):(this.gear=5,this.rpm=ae.clamp((n-s[4])/(s[5]-s[4]),.45,1))}}function s1(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Te;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=qc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const g=qc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function qc(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Be(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}class yr{buckets=new Map;mat4=new xe;quat=new es;euler=new fn;pos=new T;scale=new T;add(t,e,n=0,s=0,r=0,o=0,a=0,c=0,l=1,h=1,u=1){const d=t.index?t.toNonIndexed():t.clone();for(const g of Object.keys(d.attributes))g!=="position"&&g!=="normal"&&d.deleteAttribute(g);d.attributes.normal||d.computeVertexNormals(),this.pos.set(n,s,r),this.euler.set(o,a,c),this.quat.setFromEuler(this.euler),this.scale.set(l,h,u),this.mat4.compose(this.pos,this.quat,this.scale),d.applyMatrix4(this.mat4);let f=this.buckets.get(e);f||(f=[],this.buckets.set(e,f)),f.push(d)}buildInto(t,e=!0,n=!0){for(const[s,r]of this.buckets.entries()){if(r.length===0)continue;const o=s1(r,!1);for(const c of r)c.dispose();if(!o)continue;const a=new F(o,s);a.castShadow=e,a.receiveShadow=n,t.add(a)}this.buckets.clear()}}function hr(i,t,e=.06,n=.06,s=10,r=32){const o=new Ra;o.moveTo(i[0][0],i[0][1]);for(let l=1;l<i.length;l++)o.lineTo(i[l][0],i[l][1]);o.closePath();const a=Math.max(.04,t-n*2),c=new Ur(o,{depth:a,bevelEnabled:!0,bevelThickness:n,bevelSize:e,bevelSegments:s,curveSegments:r});return c.rotateY(Math.PI/2),c.translate(-a*.5,0,0),c.computeVertexNormals(),c}function Yc(i,t,e){const n=new Ra,s=i+e;n.absarc(0,0,s,0,Math.PI,!1),n.absarc(0,0,i,Math.PI,0,!0),n.closePath();const r=new Ur(n,{depth:t,bevelEnabled:!0,bevelSize:.022,bevelThickness:.022,bevelSegments:6,curveSegments:32});return r.rotateY(Math.PI/2),r.translate(-t*.5,0,0),r.computeVertexNormals(),r}class jl extends pn{constructor(t,e,n){super(),this.radius=t,this.length=e,this.turns=n}getPoint(t,e=new T){const n=t*Math.PI*2*this.turns;return e.set(Math.cos(n)*this.radius,t*this.length,Math.sin(n)*this.radius)}}function ki(i,t,e,n,s){const r=new Ht,o=new yr,a=new ct({color:e,roughness:.22,metalness:.82,side:en}),c=i*.59,l=i*.955,h=t*.5,u=[new ft(c,-h*.84),new ft(c*1.08,-h*.96),new ft(l*.84,-h*1.02),new ft(l*.93,-h*.96),new ft(l*.985,-h*.82),new ft(l,-h*.45),new ft(l,0),new ft(l,h*.45),new ft(l*.985,h*.82),new ft(l*.93,h*.96),new ft(l*.84,h*1.02),new ft(c*1.08,h*.96),new ft(c,h*.84),new ft(c,-h*.84)],d=new Pr(u,96);d.rotateZ(Math.PI/2),o.add(d,s.wheelRubberMat);const f=t*.24,g=Math.PI*2*l/72,v=new j(f,.032,g,2,1,2),m=new j(.025,.045,g*.85);for(let W=0;W<48;W++){const Y=W/48*Math.PI*2;for(const z of[-1,0,1]){const rt=Y+(z===0?Math.PI/48:0),lt=l*1.005;o.add(v,s.wheelRubberMat,z*t*.27,Math.cos(rt)*lt,Math.sin(rt)*lt,-rt,z*.24,0)}for(const z of[-1,1]){const rt=Y+(z>0?Math.PI/96:0);o.add(m,s.wheelRubberMat,z*h*.95,Math.cos(rt)*l*.92,Math.sin(rt)*l*.92,-rt,0,0)}}const p=new Lt(c,c,t*.84,96,1,!0);p.rotateZ(Math.PI/2),o.add(p,a);const y=n?-1:1,x=y*(h*.78),_=new Pe(c*.96,.026,20,96);_.rotateY(Math.PI/2),o.add(_,a,x,0,0);const R=new Pe(c*.99,.014,12,72);R.rotateY(Math.PI/2),o.add(R,s.bumperMat,x+y*.012,0,0);const E=new Lt(.011,.011,.02,10);E.rotateZ(Math.PI/2);for(let W=0;W<24;W++){const Y=W/24*Math.PI*2;o.add(E,s.chromeMat,x+y*.018,Math.cos(Y)*c*.98,Math.sin(Y)*c*.98)}const b=new Lt(i*.49,i*.49,.032,64);b.rotateZ(Math.PI/2),o.add(b,s.steelMat,y*(h*.16),0,0);const P=new j(.036,i*.16,.012);for(let W=0;W<24;W++){const Y=W/24*Math.PI*2;o.add(P,s.bumperMat,y*(h*.16),Math.cos(Y)*i*.37,Math.sin(Y)*i*.37,Y+.35)}const S=new Lt(i*.25,i*.27,.055,24);S.rotateZ(Math.PI/2),o.add(S,s.bumperMat,y*(h*.22),0,0);const M=c*.84,C=new j(.028,M,i*.055,1,2,1);for(let W=0;W<10;W++){const Y=W/10*Math.PI*2;for(const z of[-.14,.14]){const rt=Y+z*.5,lt=c*.52;o.add(C,a,x-y*.015,Math.cos(rt)*lt,Math.sin(rt)*lt,rt+z,0,y*-.06)}}const N=new Lt(i*.17,i*.2,.065,28);N.rotateZ(Math.PI/2),o.add(N,s.bumperMat,x+y*.012,0,0);const G=new Me(i*.1,20,12);o.add(G,s.chromeMat,x+y*.035,0,0);const q=new Lt(.018,.018,.045,6);q.rotateZ(Math.PI/2);for(let W=0;W<6;W++){const Y=W/6*Math.PI*2;o.add(q,s.chromeMat,x+y*.032,Math.cos(Y)*i*.125,Math.sin(Y)*i*.125)}const J=new Lt(.008,.01,.045,8);return J.rotateZ(Math.PI/2),o.add(J,s.chromeMat,x+y*.01,c*.78,0),o.buildInto(r,!0,!1),r}function yo(i,t,e,n,s,r,o,a){const c=new ct({color:16096779,roughness:.35,metalness:.45}),l=new ct({color:165063,roughness:.3,metalness:.7}),h=new ct({color:o,roughness:.32,metalness:.78}),u=Math.abs(e-n)+1.25,d=new j(.09,.13,u);for(const Y of[-.42,.42])i.add(d,a.bumperMat,Y,s+.18,(e+n)*.5);const f=new j(.88,.08,.08);for(let Y=0;Y<5;Y++){const z=e+(n-e)*(Y/4);i.add(f,a.bumperMat,0,s+.18,z)}const g=new j(.46,.34,.65);i.add(g,a.steelMat,0,s+.24,e+.15);const v=new j(.48,.03,.04);for(let Y=-.25;Y<=.25;Y+=.1)i.add(v,a.bumperMat,0,s+.08,e+.15+Y);const m=new Lt(.14,.12,.75,16);m.rotateX(Math.PI/2),i.add(m,a.steelMat,0,s+.2,e+.8);const p=new Ca([new T(-.22,s+.2,e+.3),new T(-.34,s+.14,(e+n)*.5),new T(-.48,s+.16,n-.15),new T(-.55,s-.06,n+.68)]),y=new As(p,40,.036,12,!1);i.add(y,a.steelMat);const x=new Lt(.11,.11,.52,20);x.rotateX(Math.PI/2),i.add(x,a.chromeMat,-.48,s+.14,n+.15);const _=new Lt(.055,.055,t*1.9,20);_.rotateZ(Math.PI/2);const R=new Me(.15,24,18),E=new Pe(.14,.015,8,20),b=new Lt(.022,.022,t*1.65,12);b.rotateZ(Math.PI/2);for(const Y of[e,n])i.add(_,a.bumperMat,0,s,Y),i.add(R,a.steelMat,0,s,Y),i.add(E,a.chromeMat,0,s,Y+.05),i.add(b,a.chromeMat,0,s-.03,Y-.12);const P=Math.abs(e-n),S=new Lt(.038,.038,P,16);S.rotateX(Math.PI/2),i.add(S,a.steelMat,0,s+.04,(e+n)*.5);const M=new j(.06,.05,.65);for(const Y of[-.52,.52])i.add(M,a.bumperMat,Y,s+.06,e+.34,.12,0,0),i.add(M,a.bumperMat,Y,s+.06,n-.34,-.12,0,0);const C=Math.max(.24,r-s),N=new As(new jl(.082,C,6),96,.018,14,!1),G=new Lt(.03,.034,C,16),q=new Lt(.038,.038,.22,16);for(const Y of[-t*.72,t*.72])for(const z of[e,n])i.add(N,c,Y,s,z),i.add(G,a.chromeMat,Y,s+C*.5,z),i.add(q,l,Y+(Y<0?.1:-.1),s+C*.65,z+.08);const J=new j(1.18,.045,.68);i.add(J,h,0,s+.06,e-.52,-.38,0,0);const W=new j(.04,.03,.62);for(const Y of[-.36,0,.36])i.add(W,a.steelMat,Y,s+.04,e-.52,-.38,0,0)}function Mo(i,t,e,n,s,r,o,a=.54){const c=new ct({color:14427686,roughness:.7}),l=new ct({color:16436245,roughness:.4}),h=new ct({color:16317180,roughness:.35,metalness:.55}),u=r===3?[-.52,0,.52]:[-.35,.35],d=new j(.4,.09,.44),f=new j(.07,.14,.42),g=new j(.38,.52,.09),v=new j(.06,.46,.16),m=new j(.24,.18,.09),p=new j(.045,.46,.03);for(const M of u)i.add(d,o.seatMat,M,t,e),i.add(f,o.seatMat,M-.2,t+.04,e,0,0,.2),i.add(f,o.seatMat,M+.2,t+.04,e,0,0,-.2),i.add(g,o.seatMat,M,t+.28,e+.18,-.15,0,0),i.add(v,o.seatMat,M-.2,t+.3,e+.14,-.15,.25,0),i.add(v,o.seatMat,M+.2,t+.3,e+.14,-.15,-.25,0),i.add(m,o.caliperMat,M,t+.58,e+.22,-.1,0,0),i.add(p,c,M-.09,t+.3,e+.13,-.15,0,.12),i.add(p,c,M+.09,t+.3,e+.13,-.15,0,-.12);i.add(new j(1.22,.2,.28),o.bumperMat,0,t+.32,n),i.add(new j(.46,.14,.18),o.bumperMat,-.35,t+.44,n+.02);const y=new Pe(.038,.008,8,16);for(let M=-1;M<=2;M++)i.add(y,o.chromeMat,-.38+M*.095,t+.44,n+.12);const x=new Pe(.155,.021,14,36);i.add(x,o.bumperMat,-.35,t+.4,n+.21,.45,0,0);const _=new j(.032,.048,.048);i.add(_,l,-.35,t+.54,n+.14,.45,0,0);const R=new j(.026,.14,.015);for(const M of[0,2.1,-2.1])i.add(R,o.steelMat,-.35,t+.4,n+.21,.45,0,M);const E=new Lt(.035,.04,.24,12);E.rotateX(Math.PI/2-.45),i.add(E,o.bumperMat,-.35,t+.36,n+.12);const b=new Lt(.014,.018,.28,10);i.add(b,o.chromeMat,0,t+.22,e-.22,.18,0,0),i.add(new Me(.032,12,10),o.bumperMat,0,t+.36,e-.19);const P=new Lt(.014,.018,.32,10);i.add(P,o.steelMat,.08,t+.24,e-.15,-.22,0,0);const S=new Lt(.055,.055,.32,14);S.rotateZ(Math.PI/2),i.add(S,c,0,t+.04,e-.35);{const M=t+.12,C=new Pe(a,.024,12,32,Math.PI);i.add(C,h,0,M,e+.28);const N=a*1.32,G=new Lt(.02,.02,N,12),q=a*.92;for(const W of[-q,q])i.add(G,h,W,M+a*.45,e+.48,-.58,0,0),i.add(G,h,W,M+a*.72,e-.06,Math.PI/2,0,0);const J=new Lt(.017,.017,a*1.9,10);i.add(J,h,0,M+a*.45,e+.48,-.58,0,.72),i.add(J,h,0,M+a*.45,e+.48,-.58,0,-.72)}}function ln(i,t,e,n,s,r,o=!1){const a=new Pe(s,s*.14,12,28);i.add(a,r.chromeMat,t,e,n-.02);const c=new Lt(s*1.04,s*.75,.09,24);c.rotateX(Math.PI/2),i.add(c,r.bumperMat,t,e,n+.02);const l=new Me(s*.88,20,14,0,Math.PI*2,0,Math.PI*.5);l.rotateX(-Math.PI/2),i.add(l,o?r.yellowFogMat:r.headlightMat,t,e,n-.01)}class r1{mesh;bodyMesh;frontLeftWheel;frontRightWheel;rearLeftWheel;rearRightWheel;brakeLightsMaterial;exhaustPoint=new T;wheelRotation=0;wheelRadius=.36;glassMat=new En({color:1055787,roughness:.05,metalness:.12,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.56});sharedMats={wheelRubberMat:new ct({color:1382171,roughness:.88}),bumperMat:new ct({color:1909032,roughness:.52,metalness:.42}),steelMat:new ct({color:6583435,roughness:.36,metalness:.74}),chromeMat:new ct({color:14870768,roughness:.18,metalness:.92}),caliperMat:new ct({color:14427686,roughness:.35,metalness:.4}),seatMat:new ct({color:2500912,roughness:.85}),headlightMat:new ct({color:16776424,emissive:16774084,emissiveIntensity:1.25,roughness:.15}),yellowFogMat:new ct({color:16436245,emissive:15381256,emissiveIntensity:1.15,roughness:.15})};constructor(t="uaz"){this.mesh=new Ht,this.bodyMesh=new Ht,this.mesh.add(this.bodyMesh),this.brakeLightsMaterial=new ct({color:10033947,emissive:5570560,emissiveIntensity:.5,roughness:.25}),this.frontLeftWheel=new Ht,this.frontRightWheel=new Ht,this.rearLeftWheel=new Ht,this.rearRightWheel=new Ht,this.mesh.add(this.frontLeftWheel,this.frontRightWheel,this.rearLeftWheel,this.rearRightWheel),this.setCarModel(t)}getTriangleCount(){let t=0;return this.mesh.traverse(e=>{if(e instanceof F&&e.geometry){const n=e.geometry;t+=n.index?n.index.count/3:n.attributes.position.count/3}}),Math.round(t)}setCarModel(t){this.bodyMesh.clear(),this.frontLeftWheel.clear(),this.frontRightWheel.clear(),this.rearLeftWheel.clear(),this.rearRightWheel.clear(),t==="vaz"?this.buildVaz():t==="kamaz"?this.buildKamaz():this.buildUaz()}setupWheels(t,e,n,s,r,o=13948116){this.wheelRadius=s,this.frontLeftWheel.add(ki(s,r,o,!0,this.sharedMats)),this.frontRightWheel.add(ki(s,r,o,!1,this.sharedMats)),this.rearLeftWheel.add(ki(s,r,o,!0,this.sharedMats)),this.rearRightWheel.add(ki(s,r,o,!1,this.sharedMats));const a=new j(.095,s*.32,s*.22);for(const[c,l]of[[this.frontLeftWheel,!0],[this.frontRightWheel,!1],[this.rearLeftWheel,!0],[this.rearRightWheel,!1]]){const h=new F(a,this.sharedMats.caliperMat);h.position.set((l?-1:1)*r*.22,s*.22,s*.24),c.add(h)}this.frontLeftWheel.position.set(-t,s,e),this.frontRightWheel.position.set(t,s,e),this.rearLeftWheel.position.set(-t,s,n),this.rearRightWheel.position.set(t,s,n)}addNumberPlate(t,e,n,s,r=0,o="#ffffff",a="#111827"){const c=document.createElement("canvas");c.width=128,c.height=128;const l=c.getContext("2d");l.fillStyle=o,l.fillRect(0,0,128,128),l.strokeStyle="#ef4444",l.lineWidth=8,l.strokeRect(6,6,116,116),l.fillStyle=a,l.font="bold 62px sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(t,64,68);const h=new Qe(c);h.colorSpace=Ce;const u=new F(new In(.42,.42),new ct({map:h,roughness:.4}));u.position.set(e,n,s),u.rotation.y=r,this.bodyMesh.add(u)}buildUaz(){const t=new yr,e=this.sharedMats,n=new En({color:4149816,roughness:.34,metalness:.15,clearcoat:.75,clearcoatRoughness:.18}),s=new En({color:15788760,roughness:.38,clearcoat:.55}),r=new ct({color:8330525,roughness:.65}),o=new ct({color:4674921,roughness:.52,metalness:.55}),a=new ct({color:16096779,emissive:14251782,emissiveIntensity:.5});yo(t,.84,-1.05,1.05,.36,.62,9741240,e);const c=hr([[-1.72,.34],[1.68,.34],[1.72,.72],[1.56,.94],[.64,.98],[.45,.92],[-1.68,.92]],1.56,.06,.06,10,32);t.add(c,n),t.add(new j(.86,.05,.98),n,0,.97,-1.12);for(const y of[-.56,.56])t.add(new Lt(.018,.018,.08,10),e.chromeMat,y,.95,-.52,0,0,Math.PI/2),t.add(new j(.04,.06,.04),e.bumperMat,y+(y<0?-.22:.22),.88,-1.58);t.add(new j(1.42,.09,1.92),s,0,1.54,.54);for(const y of[-.67,.67])t.add(new j(.08,.64,.09),s,y,1.23,-.45,.28),t.add(new j(.08,.62,.12),s,y,1.23,.36),t.add(new j(.08,.62,.18),s,y,1.23,1.44,-.14);Mo(t,.88,.2,-.32,!0,2,e,.46);const l=Yc(.42,.16,.1),h=new Me(.013,8,6);for(const[y,x]of[[-.81,-1.05],[.81,-1.05],[-.81,1.05],[.81,1.05]]){t.add(l,e.bumperMat,y,.42,x);const _=y<0?y-.08:y+.08;for(let R=0;R<7;R++){const E=R/6*Math.PI;t.add(h,e.chromeMat,_,.42+Math.sin(E)*.47,x+Math.cos(E)*.47)}}t.add(new j(1.7,.18,.24),e.bumperMat,0,.36,-1.78),t.add(new Pe(.32,.025,10,24,Math.PI),e.bumperMat,0,.46,-1.84);const u=new As(new jl(.075,.34,9),72,.012,8,!1);t.add(u,e.steelMat,-.17,.46,-1.82,0,0,-Math.PI/2),t.add(new j(.38,.11,.06),e.chromeMat,0,.46,-1.91),t.add(new j(1.68,.16,.18),e.bumperMat,0,.36,1.78);for(const y of[-.46,.46])t.add(new Pe(.055,.016,10,18),e.caliperMat,y,.32,-1.91);t.add(new j(1.14,.36,.05),e.bumperMat,0,.62,-1.73);const d=new j(.035,.28,.07);for(let y=-.3;y<=.3;y+=.1)t.add(d,e.steelMat,y,.62,-1.74);for(const y of[-.68,.68])t.add(new Me(.04,12,8),a,y,.64,-1.74);ln(t,-.52,.64,-1.73,.13,e),ln(t,.52,.64,-1.73,.13,e);for(const y of[-.6,.6])t.add(new j(.05,.055,1.5),e.bumperMat,y,1.62,.52);for(let y=-.18;y<=1.24;y+=.28)t.add(new j(1.25,.035,.045),e.bumperMat,0,1.62,y);for(let y=-.42;y<=.42;y+=.28)ln(t,y,1.68,-.22,.078,e);t.add(new j(.3,.13,.42),r,-.32,1.66,.62),t.add(new Lt(.03,.03,.05,12),e.bumperMat,-.24,1.74,.48),t.add(new j(.05,.05,.16),r,-.4,1.74,.64),t.add(new j(.34,.035,1.02),o,.28,1.64,.56);for(let y=-.38;y<=.38;y+=.12)t.add(new j(.32,.02,.04),e.bumperMat,.28,1.66,.56+y);t.add(new j(.06,.06,1.1),e.caliperMat,-.58,1.66,.56),t.add(new Lt(.04,.04,.72,14),e.bumperMat,.81,1.18,-.58),t.add(new Lt(.065,.055,.12,14),e.bumperMat,.81,1.56,-.58),t.add(new Lt(.008,.014,1.05,8),e.chromeMat,-.72,1.42,-.68,.18);for(const y of[-.26,.26])t.add(new j(.025,.3,.02),e.bumperMat,y,1.14,-.49,.28,0,.35);for(const y of[-.84,.84])t.add(new j(.08,.14,.1),e.bumperMat,y,1.06,-.55),t.add(new j(.04,.04,.16),e.chromeMat,y*.96,.82,.05);for(const y of[-.62,.62])t.add(new j(.32,.22,.04),e.bumperMat,y,.24,1.68,.15);t.buildInto(this.bodyMesh);const f=new F(new j(1.26,.48,.03),this.glassMat);f.position.set(0,1.24,-.44),f.rotation.x=.28;const g=new F(new j(.02,.44,1.66),this.glassMat);g.position.set(-.68,1.23,.54);const v=g.clone();v.position.x=.68;const m=new F(new j(1.18,.42,.03),this.glassMat);m.position.set(0,1.24,1.47),m.rotation.x=-.14,this.bodyMesh.add(f,g,v,m);for(const y of[-.62,.62]){const x=new F(new j(.22,.11,.06),this.brakeLightsMaterial);x.position.set(y,.62,1.74),this.bodyMesh.add(x)}const p=ki(.31,.22,13948116,!1,e);p.rotation.y=Math.PI/2,p.position.set(.22,.74,1.82),this.bodyMesh.add(p),this.addNumberPlate("469",-.85,.64,.1,-Math.PI/2),this.addNumberPlate("469",.85,.64,.1,Math.PI/2),this.setupWheels(.85,-1.05,1.05,.36,.28,13948116)}buildVaz(){const t=new yr,e=this.sharedMats,n=new En({color:13704991,roughness:.24,metalness:.15,clearcoat:.94,clearcoatRoughness:.08}),s=new En({color:16317180,roughness:.28,clearcoat:.78}),r=new ct({color:14427686,roughness:.58});yo(t,.82,-1.12,1.12,.31,.54,14870768,e);const o=hr([[-1.82,.25],[1.82,.25],[1.84,.62],[1.68,.72],[.72,.75],[-1.08,.75],[-1.78,.7]],1.54,.05,.05,10,32);t.add(o,n),t.add(new j(1.62,.11,3.4),s,0,.46,0),t.add(new j(1.32,.07,1.12),s,0,1.22,.18);for(const g of[-.61,.61])t.add(new j(.07,.56,.08),s,g,.97,-.56,.62),t.add(new j(.07,.48,.1),s,g,.97,.2),t.add(new j(.07,.58,.12),s,g,.97,.92,-.66);Mo(t,.48,.16,-.44,!0,2,e,.42);const a=Yc(.36,.16,.09),c=new Me(.012,8,6);for(const[g,v]of[[-.79,-1.12],[.79,-1.12],[-.79,1.12],[.79,1.12]]){t.add(a,s,g,.34,v);const m=g<0?g-.08:g+.08;for(let p=0;p<7;p++){const y=p/6*Math.PI;t.add(c,e.chromeMat,m,.34+Math.sin(y)*.41,v+Math.cos(y)*.41)}}t.add(new j(1.66,.04,.26),e.bumperMat,0,.22,-1.88),t.add(new j(1.62,.15,.18),e.bumperMat,0,.27,-1.86),t.add(new j(1.62,.14,.16),e.bumperMat,0,.26,1.85),t.add(new j(1.48,.06,.24),e.bumperMat,0,.84,1.72,-.18);for(const g of[-.45,.45])t.add(new j(.03,.12,.14),e.steelMat,g,.77,1.72);for(const g of[-.75,.75])t.add(new j(.03,.16,.28),e.bumperMat,g,.84,1.72,-.18);t.add(new j(.76,.22,.05),e.bumperMat,0,.52,-1.84);for(let g=.44;g<=.6;g+=.04)t.add(new j(.72,.012,.07),e.chromeMat,0,g,-1.85);ln(t,-.58,.52,-1.84,.1,e),ln(t,-.4,.52,-1.84,.08,e),ln(t,.4,.52,-1.84,.08,e),ln(t,.58,.52,-1.84,.1,e),ln(t,-.22,.42,-1.86,.09,e,!0),ln(t,.22,.42,-1.86,.09,e,!0),t.add(new j(.46,.07,.42),e.bumperMat,0,.77,-1.15);for(let g=-.16;g<=.16;g+=.08)t.add(new j(.03,.05,.36),e.steelMat,g,.78,-1.15);for(const g of[-.46,.46])t.add(new Lt(.025,.025,.02,12),e.chromeMat,g,.74,-1.68);for(const g of[-.24,.24])t.add(new j(.02,.32,.02),e.bumperMat,g,.85,-.66,.62,0,.3);for(const g of[-.78,.78])t.add(new j(.12,.08,.08),s,g,.82,-.66),t.add(new j(.04,.035,.15),e.chromeMat,g*.98,.64,.1);for(const g of[-.62,.62])t.add(new j(.28,.2,.04),r,g,.2,1.72,.18);for(const g of[-.46,-.36])t.add(new Lt(.038,.038,.28,16),e.chromeMat,g,.22,1.85,Math.PI/2);t.buildInto(this.bodyMesh);const l=new F(new j(1.18,.48,.03),this.glassMat);l.position.set(0,.97,-.56),l.rotation.x=.62;const h=new F(new j(1.16,.48,.03),this.glassMat);h.position.set(0,.97,.92),h.rotation.x=-.66;const u=new F(new j(.02,.38,1.24),this.glassMat);u.position.set(-.62,.98,.18);const d=u.clone();d.position.x=.62,this.bodyMesh.add(l,h,u,d);for(const g of[-.52,.52]){const v=new F(new j(.34,.12,.06),this.brakeLightsMaterial);v.position.set(g,.52,1.84),this.bodyMesh.add(v)}this.addNumberPlate("05",-.83,.52,.1,-Math.PI/2),this.addNumberPlate("05",.83,.52,.1,Math.PI/2);const f=new F(new In(.42,.42),this.bodyMesh.children[this.bodyMesh.children.length-1].material);f.rotation.x=-Math.PI/2,f.position.set(0,.78,-1.35),this.bodyMesh.add(f),this.setupWheels(.84,-1.12,1.12,.31,.26,16777215)}buildKamaz(){const t=new yr,e=this.sharedMats,n=new En({color:1920728,roughness:.25,metalness:.18,clearcoat:.86,clearcoatRoughness:.12}),s=new En({color:16317180,roughness:.32,clearcoat:.65}),r=new ct({color:3718648,roughness:.38}),o=new ct({color:1976635,roughness:.72});yo(t,.95,-1.42,1.28,.46,.82,9741240,e),t.add(new j(1.7,.34,4.45),o,0,.68,0);const a=hr([[.62,.78],[2.16,.78],[2.18,1.38],[.65,1.38]],1.9,.06,.06,10,32);t.add(a,n),t.add(new j(1.88,.14,1.24),n,0,2.13,-1.28),t.add(new j(1.88,.78,.14),n,0,1.74,-.72);for(const d of[-.88,.88])t.add(new j(.11,.8,.11),n,d,1.74,-2.04,.32);Mo(t,1.36,-1.25,-1.85,!0,3,e),t.add(new j(1.96,.24,1.36),s,0,1.12,-1.42),t.add(new j(1.9,.12,.24),s,0,2.08,-2.02,.22),t.add(new j(.68,.08,.62),s,0,2.24,-1.28),t.add(new Lt(.03,.03,1.65,10),e.chromeMat,0,2.26,-1.65,0,0,Math.PI/2);for(const d of[-.52,-.18,.18,.52])ln(t,d,2.28,-1.72,.075,e);for(const d of[-1.06,1.06])t.add(new j(.1,.34,.14),e.bumperMat,d,1.65,-1.85),t.add(new j(.08,.12,.1),e.bumperMat,d,1.44,-1.85),t.add(new Lt(.015,.015,.24,8),e.chromeMat,d*.92,1.78,-1.85,0,0,Math.PI/2),t.add(new Lt(.015,.015,.24,8),e.chromeMat,d*.92,1.48,-1.85,0,0,Math.PI/2);const c=hr([[-2.24,.8],[.54,.8],[.54,2.24],[-1.82,2.24],[-2.24,1.62]],1.92,.07,.07,10,32);t.add(c,n),t.add(new j(2,.32,2.48),s,0,1.48,.85),t.add(new j(2.02,.12,2.38),r,0,1.24,.85);for(let d=-.35;d<=1.85;d+=.28)t.add(new j(2.02,.6,.04),n,0,1.9,d);t.add(new j(1.26,.92,.06),o,0,1.32,2.25);for(const d of[-.78,-.52])t.add(new Lt(.022,.022,1.34,10),e.chromeMat,d,1.44,2.29);for(let d=.88;d<=1.96;d+=.18)t.add(new Lt(.015,.015,.28,8),e.chromeMat,-.65,d,2.29,0,0,Math.PI/2);for(const d of[-.92,.92]){t.add(new j(.24,.38,1.15),o,d,.64,-.08);for(const f of[-.42,.26])t.add(new j(.26,.4,.04),e.chromeMat,d,.64,f);t.add(new Lt(.08,.08,.48,12),e.steelMat,d*.82,.56,.72,Math.PI/2)}for(const d of[-.45,0,.45])t.add(new j(.03,.34,.03),e.bumperMat,d,1.54,-2.14,.32,0,.25);t.add(new Lt(.065,.065,1.52,16),e.chromeMat,-.98,1.6,-.58),t.add(new Lt(.09,.09,.85,16,1,!0),e.steelMat,-.98,1.48,-.58),t.add(new j(1.38,.36,.06),e.bumperMat,0,1.08,-2.23);for(let d=.96;d<=1.2;d+=.06)t.add(new j(1.32,.016,.08),e.chromeMat,0,d,-2.24);t.add(new j(2.04,.28,.26),e.bumperMat,0,.64,-2.24);for(const d of[-.68,-.4,.4,.68])ln(t,d,.66,-2.37,.095,e);for(const d of[-.72,.72])t.add(new j(.42,.32,.05),e.bumperMat,d,.42,2.24,.15);t.buildInto(this.bodyMesh);for(const d of[-.46,.46]){const f=ki(.38,.28,14870768,!1,e);f.rotation.y=Math.PI/2,f.position.set(d,1.48,2.38),this.bodyMesh.add(f)}const l=new F(new j(1.66,.66,.03),this.glassMat);l.position.set(0,1.72,-2.05),l.rotation.x=.32;const h=new F(new j(.03,.56,1.05),this.glassMat);h.position.set(-.9,1.74,-1.36);const u=h.clone();u.position.x=.9,this.bodyMesh.add(l,h,u);for(const d of[-.72,.72]){const f=new F(new j(.28,.14,.06),this.brakeLightsMaterial);f.position.set(d,.68,2.26),this.bodyMesh.add(f)}this.addNumberPlate("491",-1.03,1.5,.65,-Math.PI/2),this.addNumberPlate("491",1.03,1.5,.65,Math.PI/2),this.addNumberPlate("491",0,1.98,2.3,0),this.setupWheels(.95,-1.42,1.28,.46,.36,14870768)}update(t,e,n,s,r,o,a,c){this.mesh.position.copy(t),this.mesh.rotation.y=e,this.bodyMesh.rotation.x=n,this.bodyMesh.rotation.z=s,a?(this.brakeLightsMaterial.emissive.setHex(16711680),this.brakeLightsMaterial.emissiveIntensity=2.2):(this.brakeLightsMaterial.emissive.setHex(5570560),this.brakeLightsMaterial.emissiveIntensity=.45),this.frontLeftWheel.rotation.y=-r,this.frontRightWheel.rotation.y=-r;const l=o>=0?1:-1;this.wheelRotation+=o/3.6/this.wheelRadius*c*l,this.frontLeftWheel.children[0]&&(this.frontLeftWheel.children[0].rotation.x=this.wheelRotation),this.frontRightWheel.children[0]&&(this.frontRightWheel.children[0].rotation.x=this.wheelRotation),this.rearLeftWheel.children[0]&&(this.rearLeftWheel.children[0].rotation.x=this.wheelRotation),this.rearRightWheel.children[0]&&(this.rearRightWheel.children[0].rotation.x=this.wheelRotation);const h=new T(-.55,.25,1.75);this.exhaustPoint.copy(h).applyMatrix4(this.mesh.matrixWorld)}}const qi={uaz:{id:"uaz",name:"УАЗ-469 «Хантер»",tag:"🚙 УАЗ-469 «ХАНТЕР» (4×4)",drivetrain:"4×4 ПОЛНЫЙ",description:"Надёжный экспедиционный внедорожник: уверенный зацеп на льду и стабильный выход из заноса.",statSpeed:72,statAccel:74,statHandling:86,statDrift:72,enginePower:34,brakeForce:42,dragCoeff:.28,maxSteer:.44,steerResponsiveness:1.75,tireGripLateral:.82,tireGripHandbrake:.28,driftScoreFactor:1},vaz:{id:"vaz",name:"ВАЗ-2105 «ВФТС»",tag:"🏎️ ВАЗ-2105 «ВФТС» (RWD)",drivetrain:"RWD ЗАДНИЙ",description:"Лёгкая раллийная классика: высокая максималка, быстрый отклик и длинный зрелищный дрифт.",statSpeed:92,statAccel:88,statHandling:70,statDrift:95,enginePower:38.5,brakeForce:45,dragCoeff:.22,maxSteer:.48,steerResponsiveness:1.95,tireGripLateral:.66,tireGripHandbrake:.22,driftScoreFactor:1.25},kamaz:{id:"kamaz",name:"КамАЗ-4911 «Степь»",tag:"🚚 КАМАЗ-4911 «СТЕПЬ» (4×4)",drivetrain:"4×4 ТЯГАЧ",description:"Могучий ралли-рейдовый грузовик: прёт в гору как танк, держит траекторию и не боится снега.",statSpeed:64,statAccel:62,statHandling:92,statDrift:58,enginePower:31.5,brakeForce:38,dragCoeff:.33,maxSteer:.4,steerResponsiveness:1.55,tireGripLateral:.92,tireGripHandbrake:.34,driftScoreFactor:.9}},o1=[qi.uaz,qi.vaz,qi.kamaz];function a1(){const i=document.createElement("canvas");i.width=512,i.height=64;const t=i.getContext("2d");t.fillStyle="#8b261d",t.fillRect(0,0,512,64),t.fillStyle="#eab308",t.fillRect(0,4,512,6),t.fillRect(0,54,512,6);for(let n=0;n<512;n+=32)t.strokeStyle="#f8fafc",t.lineWidth=3,t.strokeRect(n+6,18,20,28),t.fillStyle="#f59e0b",t.fillRect(n+12,26,8,12);const e=new Qe(i);return e.wrapS=Ke,e.repeat.set(6,1),e.colorSpace=Ce,e}function c1(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#facc15",e.fillRect(0,0,128,128),e.strokeStyle="#111827",e.lineWidth=8,e.strokeRect(4,4,120,120),e.strokeStyle="#111827",e.lineWidth=18,e.lineCap="round",e.lineJoin="round",e.beginPath(),i==="RIGHT"?(e.moveTo(40,26),e.lineTo(86,64),e.lineTo(40,102)):(e.moveTo(88,26),e.lineTo(42,64),e.lineTo(88,102)),e.stroke();const n=new Qe(t);return n.colorSpace=Ce,n}function Kc(){const i=new Ht,t=[],e=new ct({color:5396578,roughness:.92,flatShading:!0}),n=new ct({color:6176292,roughness:.85}),s=new F(new Se(2.7,2.3,9),e);s.position.y=1.15,s.castShadow=!0,s.receiveShadow=!0,i.add(s);for(let a=0;a<4;a++){const c=2.2-a*.48,l=.55,h=8-a;for(let u=0;u<h;u++){const d=u/h*Math.PI*2+a*.45,f=ga(a*11+u),g=.44-a*.04;f.position.set(Math.cos(d)*c*.82,a*l+.35,Math.sin(d)*c*.82),f.scale.set(g*1.25,g*.78,g*1.05),f.rotation.set(u*.4,d,a*.3),i.add(f)}}const r=new Lt(.055,.085,4.5,8),o=[165063,16317180,16436245,1483594];for(let a=0;a<3;a++){const c=new F(r,n);c.position.set((a-1)*.24,2.4,a%2*.16),c.rotation.z=(a-1)*.09,c.castShadow=!0,i.add(c);for(let l=0;l<5;l++){const h=new Dn({color:o[(l+a)%o.length],side:en}),u=new In(.14,.78,2,6);u.translate(0,-.39,0);const d=new F(u,h);d.position.set((a-1)*.24,3.3+l*.28,a%2*.16+.05),d.rotation.set(.25,.3*l,.75),d.userData.phase=a*1.7+l*.9,t.push(d),i.add(d)}}return i.userData.ribbons=t,i}function l1(){const i=new Ht,t=new ct({color:15920610,roughness:.88}),e=new ct({map:a1(),roughness:.75}),n=new ct({color:3876376,roughness:.85}),s=new ct({color:12138530,roughness:.55}),r=new Dn({color:16755021}),o=new F(new Lt(3.75,3.9,.18,24),n);o.position.y=.09,o.receiveShadow=!0,i.add(o);const a=new F(new Lt(3.5,3.55,1.65,28),t);a.position.y=.92,a.castShadow=!0,a.receiveShadow=!0,i.add(a);const c=new F(new Lt(3.54,3.55,.28,28,1,!0),e);c.position.y=1.25,i.add(c);const l=new F(new Se(3.72,1.45,28),t);l.position.y=2.45,l.castShadow=!0,i.add(l);for(const m of[.65,1.55]){const p=new F(new Pe(3.54,.032,6,32),n);p.rotation.x=Math.PI/2,p.position.y=m,i.add(p)}const h=new F(new Pe(.68,.08,10,24),n);h.rotation.x=Math.PI/2,h.position.y=3.12,i.add(h);for(const m of[0,Math.PI/2,Math.PI/4,-Math.PI/4]){const p=new F(new Lt(.025,.025,1.32,6),n);p.rotation.z=Math.PI/2,p.rotation.y=m,p.position.y=3.12,i.add(p)}const u=new F(new Ir(.62,16),r);u.rotation.x=-Math.PI/2,u.position.y=3.09,i.add(u);const d=new F(new Lt(.08,.09,1.25,10),n);d.position.set(.28,3.65,.15),d.castShadow=!0,i.add(d);const f=new F(new j(1.12,1.38,.22),n);f.position.set(0,.82,3.45),i.add(f);const g=new F(new j(.9,1.22,.24),s);g.position.set(0,.8,3.47),i.add(g);const v=new Lt(.09,.09,.75,6);v.rotateZ(Math.PI/2);for(let m=0;m<2;m++)for(let p=0;p<3-m;p++){const y=new F(v,n);y.position.set(3.8,.16+m*.16,.8+p*.22+m*.11),y.castShadow=!0,i.add(y)}return i.userData.chimneyOffset=new T(.28,4.3,.15),i}function di(i,t,e,n,s,r,o,a,c,l,h,u=!1){const d=new Ht;d.position.set(i,t,e);const f=u?.24:-.1;d.rotation.x=f,d.userData.baseAngle=f;const g=new F(new Me(r*1.42,8,7),c);g.scale.set(.92,1.25,1.32),g.position.set(0,-n*.16,0),g.castShadow=!0,d.add(g);const v=new Lt(r*1.12,o,n,8);v.translate(0,-n*.5,0);const m=new F(v,c);m.castShadow=!0,d.add(m);const p=new Ht;p.position.set(0,-n,0);const y=u?-.34:.1;p.rotation.x=y,p.userData.baseAngle=y;const x=new F(new Me(o*1.12,7,6),l);p.add(x);const _=new Lt(o*.9,a,s,7);_.translate(0,-s*.5,0);const R=new F(_,l);R.castShadow=!0,p.add(R);const E=new F(new Lt(a*1.15,a*1.38,.085,7),h);return E.position.set(0,-s+.02,-.025),p.add(E),d.add(p),{hip:d,knee:p}}function Ye(i,t,e,n,s){const r=[],o=[],a=[],c=n!==void 0&&s!==void 0,l=c?new vt(n):new vt(16777215),h=c?new vt(s):new vt(16777215),u=new vt;for(let x=0;x<i.length;x++){const _=i[x];for(let R=0;R<=t;R++){const E=R/t*Math.PI*2,b=Math.cos(E),S=Math.sin(E)*_.rx,M=_.y+b*_.ry,C=_.z;if(r.push(S,M,C),c){const N=ae.clamp((b+1)*.5,0,1);u.copy(h).lerp(l,N),o.push(u.r,u.g,u.b)}}}const d=t+1;for(let x=0;x<i.length-1;x++)for(let _=0;_<t;_++){const R=x*d+_,E=R+d,b=R+1,P=E+1;a.push(R,E,b),a.push(b,E,P)}const f=r.length/3;r.push(0,i[0].y,i[0].z-.02),c&&o.push(l.r,l.g,l.b);for(let x=0;x<t;x++)a.push(f,x,x+1);const g=(i.length-1)*d,v=r.length/3,m=i[i.length-1];r.push(0,m.y,m.z+.02),c&&o.push(l.r,l.g,l.b);for(let x=0;x<t;x++)a.push(v,g+x+1,g+x);const p=new Te;p.setAttribute("position",new le(r,3)),c&&p.setAttribute("color",new le(o,3)),p.setIndex(a),p.computeVertexNormals();const y=new F(p,e);return y.castShadow=!0,y.receiveShadow=!0,y}function Nr(i,t,e,n,s,r,o,a=.45){const c=new Ht;c.position.set(i,t,e),c.rotation.x=a,c.userData.baseAngle=a;const l=new Lt(r*.65,r,n,6);l.translate(0,-n*.5,0);const h=new F(l,o);c.add(h);const u=new Ht;u.position.set(0,-n,0),u.rotation.x=.2;const d=new Se(r*1.15,s,7);d.rotateX(Math.PI),d.translate(0,-s*.5,0);const f=new F(d,o);return u.add(f),c.add(u),{base:c,tip:u}}function fi(i,t,e,n,s=.032,r=1120295){const o=new ct({color:r,roughness:.2,metalness:.1}),a=new Dn({color:16777215});for(const c of[-1,1]){const l=new F(new Me(s,7,6),o);l.position.set(c*t,e,n),i.add(l);const h=new F(new Me(s*.35,5,5),a);h.position.set(c*(t+s*.35),e+s*.3,n-s*.65),i.add(h)}}function h1(){const i=new Ht,t=new ct({color:2497816,roughness:.92}),e=new ct({color:1511694,roughness:.96}),n=new ct({color:7035986,roughness:.85}),s=new ct({color:15130579,roughness:.38}),r=new ct({color:1972503,roughness:.7}),o=new ci(.56,1.12,7,14);o.rotateX(Math.PI/2);const a=new F(o,t);a.position.y=.98,a.castShadow=!0,i.add(a);const c=new F(new ci(.53,1.08,6,12),e);c.rotation.x=Math.PI/2,c.scale.set(1.1,.72,1.02),c.position.y=.7,i.add(c);const l=new F(new Me(.52,10,8),t);l.position.set(0,1.34,-.36),l.scale.set(.92,.75,1.08),l.castShadow=!0,i.add(l);const h=new Ht;h.position.set(0,1.12,-.88);const u=new Ht;u.position.set(0,0,-.1);const d=new F(new Me(.38,10,8),t);d.position.set(0,-.02,-.2),d.scale.set(.86,.85,1.15),d.castShadow=!0,u.add(d);const f=new F(new li(.24,0),e);f.position.set(0,.2,-.26),f.scale.set(1.1,.65,.9),u.add(f);const g=new F(new Me(.22,8,6),n);g.position.set(0,-.11,-.55),u.add(g),fi(u,.24,.08,-.36,.036);const v=new Pe(.33,.055,8,14,Math.PI*.8),m=new F(v,s);m.position.set(-.46,.32,-.22),m.rotation.set(.35,-.35,1.15),u.add(m);const p=m.clone();p.position.x=.46,p.rotation.set(.35,.35,-1.15),u.add(p),h.add(u),i.add(h);const y=[],x=[];for(const[R,E]of[[-.36,-.58],[.36,-.58],[-.36,.58],[.36,.58]]){const{hip:b,knee:P}=di(R,.8,E,.42,.38,.145,.11,.08,t,e,r,E>0);y.push(b),x.push(P),i.add(b)}const _=Nr(0,1.05,1.04,.32,.42,.08,e,.25);return i.add(_.base),i.userData.legs=y,i.userData.lowerLegs=x,i.userData.neck=h,i.userData.head=u,i.userData.tail=_.base,i.userData.tailTip=_.tip,i}function u1(i=8145447){const t=new Ht,e=new ct({color:i,roughness:.76}),n=new ct({vertexColors:!0,roughness:.76}),s=new ct({color:1840402,roughness:.9}),r=new ct({color:1709845,roughness:.65}),o=new vt(i).lerp(new vt(14075056),.32).getHex(),a=Ye([{z:-.78,y:1.04,rx:.24,ry:.28},{z:-.48,y:1.1,rx:.36,ry:.42},{z:0,y:1.06,rx:.35,ry:.37},{z:.34,y:1.09,rx:.31,ry:.33},{z:.68,y:1.08,rx:.36,ry:.38},{z:.88,y:1.04,rx:.22,ry:.24}],14,n,i,o);t.add(a);const c=new Ht;c.position.set(0,1.24,-.68);const l=Ye([{z:0,y:0,rx:.21,ry:.26},{z:-.22,y:.28,rx:.16,ry:.2},{z:-.4,y:.54,rx:.12,ry:.15}],10,n,i,o);c.add(l);const h=new F(new j(.07,.68,.14),s);h.position.set(0,.32,-.11),h.rotation.x=.55,c.add(h);const u=new Ht;u.position.set(0,.55,-.4);const d=Ye([{z:.08,y:.04,rx:.125,ry:.135},{z:-.1,y:-.02,rx:.105,ry:.115},{z:-.32,y:-.12,rx:.068,ry:.078},{z:-.44,y:-.17,rx:.056,ry:.062}],10,n,i,o);u.add(d);const f=new F(new Me(.064,8,7),s);f.position.set(0,-.17,-.45),u.add(f),fi(u,.105,.02,-.11,.028);const g=[];for(const y of[-.075,.075]){const x=new F(new Se(.038,.14,5),e);x.position.set(y,.17,.04),x.rotation.z=-y*1.4,g.push(x),u.add(x)}c.add(u),t.add(c);const v=[],m=[];for(const[y,x]of[[-.22,-.56],[.22,-.56],[-.22,.56],[.22,.56]]){const{hip:_,knee:R}=di(y,.94,x,.46,.46,.092,.062,.048,e,e,r,x>0);v.push(_),m.push(R),t.add(_)}const p=Nr(0,1.15,.86,.36,.52,.075,s,.38);return t.add(p.base),t.userData.legs=v,t.userData.lowerLegs=m,t.userData.neck=c,t.userData.head=u,t.userData.tail=p.base,t.userData.tailTip=p.tip,t.userData.ears=g,t}function d1(){const i=new Ht,t=new ct({color:12751707,roughness:.9}),e=new ct({color:8147756,roughness:.95}),n=new ct({color:6046504,roughness:.85}),s=new ci(.46,1.25,7,14);s.rotateX(Math.PI/2);const r=new F(s,t);r.position.y=1.32,r.castShadow=!0,i.add(r);for(const g of[-.34,.34]){const v=new F(new Se(.35,.64,10),e);v.position.set(0,1.92,g),v.castShadow=!0,i.add(v)}const o=new Ht;o.position.set(0,1.42,-.78);const a=new F(new Lt(.18,.28,.72,8),e);a.position.set(0,.12,-.28),a.rotation.x=1.05,a.castShadow=!0,o.add(a);const c=new F(new Lt(.15,.19,.65,8),t);c.position.set(0,.56,-.48),c.rotation.x=.2,c.castShadow=!0,o.add(c);const l=new Ht;l.position.set(0,.86,-.56);const h=new F(new j(.25,.23,.52),t);h.position.set(0,.02,-.14),h.rotation.x=.12,h.castShadow=!0,l.add(h),fi(l,.13,.07,-.16,.032);for(const g of[-.11,.11]){const v=new F(new Se(.05,.12,5),e);v.position.set(g,.16,.04),l.add(v)}o.add(l),i.add(o);const u=[],d=[];for(const[g,v]of[[-.26,-.58],[.26,-.58],[-.26,.58],[.26,.58]]){const{hip:m,knee:p}=di(g,1.24,v,.62,.62,.095,.072,.062,t,t,n,v>0);u.push(m),d.push(p),i.add(m)}const f=Nr(0,1.32,.94,.34,.35,.055,e,.25);return i.add(f.base),i.userData.legs=u,i.userData.lowerLegs=d,i.userData.neck=o,i.userData.head=l,i.userData.tail=f.base,i.userData.tailTip=f.tip,i}function f1(){const i=new Ht,t=new ct({color:7230784,roughness:.84}),e=new ct({vertexColors:!0,roughness:.84}),n=new ct({color:15130579,roughness:.9}),s=new ct({color:14075045,roughness:.55}),r=new ct({color:2498588,roughness:.7}),o=Ye([{z:-.72,y:1.01,rx:.22,ry:.25},{z:-.44,y:1.05,rx:.33,ry:.38},{z:0,y:1.02,rx:.31,ry:.33},{z:.36,y:1.04,rx:.28,ry:.3},{z:.64,y:1.03,rx:.32,ry:.33},{z:.82,y:1,rx:.19,ry:.2}],14,e,7230784,14669253);i.add(o);const a=new F(new Se(.3,.52,8),n);a.position.set(0,1.12,-.55),a.rotation.x=-.85,i.add(a);const c=new Ht;c.position.set(0,1.22,-.66);const l=Ye([{z:0,y:0,rx:.19,ry:.22},{z:-.18,y:.26,rx:.14,ry:.17},{z:-.32,y:.48,rx:.105,ry:.13}],10,e,7230784,15130579);c.add(l);const h=new Ht;h.position.set(0,.5,-.32);const u=Ye([{z:.06,y:.03,rx:.11,ry:.11},{z:-.08,y:0,rx:.092,ry:.095},{z:-.26,y:-.08,rx:.06,ry:.065},{z:-.38,y:-.11,rx:.05,ry:.054}],10,e,7230784,14669253);h.add(u),fi(h,.095,.03,-.11,.028);for(const v of[-1,1]){const m=new F(new Lt(.025,.038,.74,6),s);m.position.set(v*.16,.36,.06),m.rotation.set(-.35,0,-v*.35),h.add(m);const p=new F(new Lt(.018,.025,.36,5),s);p.position.set(v*.22,.38,-.1),p.rotation.set(.45,0,-v*.25),h.add(p)}c.add(h),i.add(c);const d=[],f=[];for(const[v,m]of[[-.2,-.5],[.2,-.5],[-.2,.5],[.2,.5]]){const{hip:p,knee:y}=di(v,.9,m,.45,.45,.072,.05,.04,t,n,r,m>0);d.push(p),f.push(y),i.add(p)}const g=new F(new Se(.09,.28,6),n);return g.position.set(0,1.05,.86),g.rotation.x=.5,i.add(g),i.userData.legs=d,i.userData.lowerLegs=f,i.userData.neck=c,i.userData.head=h,i.userData.tail=g,i}function p1(){const i=new Ht,t=new ct({color:9076077,roughness:.88}),e=new ct({vertexColors:!0,roughness:.88}),n=new ct({color:15064777,roughness:.9}),s=new ct({color:12098670,roughness:.5}),r=new ct({color:2498588,roughness:.7}),o=Ye([{z:-.62,y:.85,rx:.24,ry:.26},{z:-.34,y:.88,rx:.35,ry:.38},{z:.04,y:.86,rx:.32,ry:.33},{z:.4,y:.87,rx:.34,ry:.35},{z:.62,y:.85,rx:.2,ry:.22}],14,e,8155232,15064777);i.add(o);const a=new Ht;a.position.set(0,1.02,-.56);const c=Ye([{z:0,y:0,rx:.2,ry:.22},{z:-.18,y:.32,rx:.14,ry:.16}],10,e,9076077,15064777);a.add(c);const l=new Ht;l.position.set(0,.35,-.22);const h=Ye([{z:.06,y:.02,rx:.125,ry:.125},{z:-.1,y:-.02,rx:.1,ry:.105},{z:-.28,y:-.09,rx:.06,ry:.064}],10,e,9076077,15064777);l.add(h),fi(l,.115,.03,-.11,.03,14251782);const u=new Pe(.24,.065,8,14,Math.PI*1.45);for(const g of[-1,1]){const v=new F(u,s);v.position.set(g*.22,.08,.02),v.rotation.set(.25,g*.95,g*.35),v.castShadow=!0,l.add(v)}a.add(l),i.add(a);const d=[],f=[];for(const[g,v]of[[-.2,-.42],[.2,-.42],[-.2,.42],[.2,.42]]){const{hip:m,knee:p}=di(g,.74,v,.38,.36,.082,.056,.045,t,n,r,v>0);d.push(m),f.push(p),i.add(m)}return i.userData.legs=d,i.userData.lowerLegs=f,i.userData.neck=a,i.userData.head=l,i}function m1(){const i=new Ht,t=new ct({color:8160657,roughness:.85}),e=new ct({vertexColors:!0,roughness:.85}),n=new ct({color:3883597,roughness:.9}),s=new ct({color:13751771,roughness:.9}),r=new ct({color:2962235,roughness:.8}),o=Ye([{z:-.58,y:.68,rx:.17,ry:.21},{z:-.3,y:.7,rx:.24,ry:.27},{z:.06,y:.71,rx:.19,ry:.2},{z:.38,y:.7,rx:.22,ry:.23},{z:.56,y:.68,rx:.13,ry:.14}],12,e,4937059,13751771);i.add(o);const a=new F(new Se(.26,.42,8),n);a.position.set(0,.74,-.36),a.rotation.x=-.85,i.add(a);const c=new Ht;c.position.set(0,.78,-.48);const l=new Ht,h=Ye([{z:.04,y:.07,rx:.12,ry:.115},{z:-.14,y:.07,rx:.105,ry:.095},{z:-.28,y:.04,rx:.062,ry:.06},{z:-.44,y:.03,rx:.036,ry:.036}],10,e,6583435,15067115);l.add(h);const u=new F(new Me(.032,6,6),r);u.position.set(0,.035,-.46),l.add(u),fi(l,.075,.105,-.22,.024,16096779);const d=[];for(const m of[-.075,.075]){const p=new F(new Se(.048,.15,5),n);p.position.set(m,.24,-.06),d.push(p),l.add(p)}c.add(l),i.add(c);const f=[],g=[];for(const[m,p]of[[-.14,-.35],[.14,-.35],[-.14,.35],[.14,.35]]){const{hip:y,knee:x}=di(m,.6,p,.31,.29,.065,.044,.036,t,s,r,p>0);f.push(y),g.push(x),i.add(y)}const v=Nr(0,.72,.56,.28,.36,.075,n,.68);return i.add(v.base),i.userData.legs=f,i.userData.lowerLegs=g,i.userData.neck=c,i.userData.head=l,i.userData.tail=v.base,i.userData.tailTip=v.tip,i.userData.ears=d,i}function g1(){const i=new Ht,t=new ct({color:12155461,roughness:.8}),e=new ct({vertexColors:!0,roughness:.8}),n=new ct({color:16118507,roughness:.85}),s=new ct({color:14668735,roughness:.55}),r=new ct({color:2498588,roughness:.7}),o=Ye([{z:-.52,y:.85,rx:.16,ry:.2},{z:-.26,y:.87,rx:.23,ry:.26},{z:.06,y:.87,rx:.2,ry:.21},{z:.34,y:.88,rx:.23,ry:.24},{z:.48,y:.86,rx:.15,ry:.16}],12,e,11824952,15391688);i.add(o);const a=new F(new Me(.16,8,8),n);a.position.set(0,.86,.44),a.scale.set(1,.9,.55),i.add(a);const c=new Ht;c.position.set(0,1,-.44);const l=Ye([{z:0,y:0,rx:.125,ry:.14},{z:-.1,y:.22,rx:.095,ry:.11},{z:-.2,y:.43,rx:.075,ry:.09}],9,e,11824952,15391688);c.add(l);const h=new Ht;h.position.set(0,.44,-.2);const u=Ye([{z:.05,y:.02,rx:.088,ry:.088},{z:-.08,y:0,rx:.075,ry:.075},{z:-.22,y:-.06,rx:.044,ry:.046},{z:-.28,y:-.08,rx:.032,ry:.034}],9,e,11824952,15391688);h.add(u),fi(h,.078,.02,-.1,.025);const d=[];for(const v of[-.075,.075]){const m=new F(new Se(.045,.19,5),t);m.position.set(v*1.1,.14,.06),m.rotation.set(-.2,0,-v*.35),d.push(m),h.add(m);const p=new F(new Lt(.014,.022,.26,5),s);p.position.set(v*.7,.18,0),p.rotation.z=-v*.18,h.add(p)}c.add(h),i.add(c);const f=[],g=[];for(const[v,m]of[[-.14,-.35],[.14,-.35],[-.14,.35],[.14,.35]]){const{hip:p,knee:y}=di(v,.8,m,.41,.39,.052,.035,.028,t,t,r,m>0);f.push(p),g.push(y),i.add(p)}return i.userData.legs=f,i.userData.lowerLegs=g,i.userData.neck=c,i.userData.head=h,i.userData.ears=d,i}function v1(){const i=new Ht,t=new ct({color:3877406,roughness:.8,flatShading:!0}),e=new ct({color:1971728,roughness:.85,flatShading:!0}),n=new ct({color:14866629,roughness:.85}),s=new ct({color:16436245,roughness:.4}),r=new F(new ci(.16,.68,6,10),t);r.rotation.x=Math.PI/2,r.castShadow=!0,i.add(r);const o=new F(new Me(.13,8,8),n);o.position.set(0,.05,-.45),i.add(o);const a=new F(new Se(.05,.18,6),s);a.rotation.x=-Math.PI/2,a.position.set(0,.03,-.6),i.add(a);const c=d=>{const f=new Ht,g=new F(new j(.85,.045,.44),t);g.position.set(d*.42,.02,.02),g.rotation.z=d*.06,g.castShadow=!0,f.add(g);const v=new F(new j(.62,.035,.34),e);v.position.set(d*1.12,.05,.08),v.rotation.y=d*-.18,v.castShadow=!0,f.add(v);for(let m=0;m<4;m++){const p=new F(new j(.32,.02,.07),e);p.position.set(d*(1.42+m*.02),.06,-.02+m*.09),p.rotation.y=d*(-.1-m*.12),f.add(p)}return f},l=c(-1),h=c(1);i.add(l,h);const u=new F(new Lt(.28,.08,.45,7),e);return u.rotation.x=Math.PI/2,u.scale.set(1.2,1,.12),u.position.z=.56,i.add(u),i.userData.leftWing=l,i.userData.rightWing=h,i}function _1(){const i=new li(1,0),t=i.attributes.position;for(let s=0;s<t.count;s++){const r=t.getX(s),o=t.getY(s),a=t.getZ(s);t.setXYZ(s,r*1.15,o*1.6,a*.95)}i.computeVertexNormals();const e=new En({color:8246268,roughness:.16,metalness:.05,clearcoat:1,clearcoatRoughness:.1,flatShading:!0}),n=new F(i,e);return n.castShadow=!0,n.receiveShadow=!0,n}function x1(){const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#3d281c",t.fillRect(0,0,128,256);for(let n=0;n<400;n++){const s=Math.random()*128,r=Math.random()*256,o=12+Math.random()*38;t.fillStyle=Math.random()>.45?"rgba(26, 16, 10, 0.55)":"rgba(92, 62, 44, 0.4)",t.fillRect(s,r,2+Math.random()*3,o)}const e=new Qe(i);return e.wrapS=Ke,e.wrapT=Ke,e.colorSpace=Ce,e}function y1(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,256,256);for(let n=0;n<900;n++){const s=Math.random()*256,r=Math.random()*256,o=10+Math.random()*44;t.fillStyle=Math.random()>.5?"rgba(215, 215, 215, 0.25)":"rgba(35, 35, 35, 0.3)",t.fillRect(s,r,o,1.5+Math.random()*2.5)}const e=new Qe(i);return e.wrapS=Ke,e.wrapT=Ke,e.repeat.set(2,2),e}const Er={uTime:{value:0},uWindStrength:{value:1}};function Da(i,t=.085){i.onBeforeCompile=e=>{e.uniforms.uTime=Er.uTime,e.uniforms.uWindStrength=Er.uWindStrength,e.vertexShader=`uniform float uTime;
uniform float uWindStrength;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float windH = clamp(position.y * 0.28, 0.0, 2.2);
      vec3 windRoot = vec3(modelMatrix[3][0], modelMatrix[3][1], modelMatrix[3][2]);
      float windPhase = uTime * 1.7 + windRoot.x * 0.35 + windRoot.z * 0.43 + position.y * 0.55;
      float swayAmt = sin(windPhase) * uWindStrength * ${t.toFixed(4)} * windH;
      transformed.x += swayAmt;
      transformed.z += swayAmt * 0.65;`)},i.customProgramCacheKey=()=>`tuva_wind_${t}`}function M1(){const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#ece9e1",t.fillRect(0,0,128,256);for(let n=0;n<42;n++){const s=n*37%120,r=n*53%250,o=10+n%18,a=3+n%4;t.fillStyle=n%3===0?"#1f242b":"#4b5563",t.fillRect(s,r,o,a)}const e=new Qe(i);return e.wrapS=Ke,e.wrapT=Ke,e.colorSpace=Ce,e}let ur=null,dr=null,fr=null,Lo=null;function Ua(){return ur||(ur=new ct({map:x1(),roughness:.92}),Da(ur,.025)),ur}function L1(){return dr||(dr=new ct({map:M1(),roughness:.84}),Da(dr,.035)),dr}function Fr(){return fr||(fr=new ct({vertexColors:!0,roughness:.86,flatShading:!0}),Da(fr,.095)),fr}function S1(){if(!Lo){const i=y1();Lo=new ct({vertexColors:!0,bumpMap:i,bumpScale:.12,roughness:.9,flatShading:!0})}return Lo}function So(i=0,t=!0){const e=new Ht,n=Ua(),s=Fr(),r=(i%3+3)%3,o=r===0?5.2:r===1?4.4:4.7,a=r===1?.14:r===2?-.07:.03,c=new F(new Lt(.18,.34,o*.55,8),n);c.position.set(0,o*.275,0),c.castShadow=!0,e.add(c);const l=new F(new Lt(.05,.18,o*.5,7),n);l.position.set(a*1.4,o*.72,0),l.rotation.z=-a,l.castShadow=!0,e.add(l);for(let v=0;v<4;v++){const m=v/4*Math.PI*2+r*.5,p=new F(new Lt(.06,.16,.9,5),n);p.position.set(Math.cos(m)*.28,.24,Math.sin(m)*.28),p.rotation.set(Math.sin(m)*.75,0,-Math.cos(m)*.75),e.add(p)}for(let v=0;v<3;v++){const m=v*2.1+r,p=new F(new Lt(.02,.045,.95,5),n);p.position.set(Math.cos(m)*.38,1.05+v*.32,Math.sin(m)*.38),p.rotation.set(Math.sin(m)*1.15,0,-Math.cos(m)*1.15),e.add(p)}const h=r===0?6:5,u=new vt(t?1254427:1322523),d=new vt(t?2178349:2642996),f=new vt(t?15529212:4554055),g=new vt;for(let v=0;v<h;v++){const m=v/(h-1),p=(r===1?2.25:1.95)*(1-m*.66)+v%2*.12,y=r===2?1.45-m*.35:1.55-m*.4,x=new Se(p,y,14,3),_=x.attributes.position;for(let P=0;P<_.count;P++){const S=_.getX(P),M=_.getY(P),C=_.getZ(P),N=Math.sqrt(S*S+C*C);if(N>.05){const G=Math.atan2(C,S),q=1+.24*Math.sin(G*7+v*1.9)+.1*Math.cos(G*11),J=N/p*.28;_.setXYZ(P,S*q,M-J,C*q)}}x.computeVertexNormals();const R=x.attributes.normal,E=new Float32Array(_.count*3);for(let P=0;P<_.count;P++){const S=R.getY(P),M=_.getY(P);S>.38&&M>-y*.15?g.copy(d).lerp(f,ae.clamp((S-.3)*1.4,0,1)):M<-y*.25?g.copy(u):g.copy(d),E[P*3]=g.r,E[P*3+1]=g.g,E[P*3+2]=g.b}x.setAttribute("color",new Be(E,3));const b=new F(x,s);b.position.set(a*m*2.2,1.75+v*(o-1.65)/h,0),b.rotation.y=v*.72+r*.5,b.castShadow=!0,b.receiveShadow=!0,e.add(b)}return e}function Ql(i,t,e,n){i.computeVertexNormals();const s=i.attributes.position,r=i.attributes.normal,o=new Float32Array(s.count*3),a=new vt;for(let c=0;c<s.count;c++){const l=r.getY(c),h=s.getY(c);l>.35&&h>-.1?a.copy(e).lerp(n,ae.clamp((l-.25)*1.35,0,1)):h<-.25?a.copy(t):a.copy(e),o[c*3]=a.r,o[c*3+1]=a.g,o[c*3+2]=a.b}i.setAttribute("color",new Be(o,3))}function th(i,t,e,n,s,r,o,a){const c=new Is(i,2),l=c.attributes.position;for(let h=0;h<l.count;h++){const u=l.getX(h),d=l.getY(h),f=l.getZ(h),g=1+.16*Math.sin(u*3.8+t)*Math.cos(f*3.5-t*.7)+.08*Math.sin(d*5.2+t);l.setXYZ(h,u*e*g,d*n*g,f*s*g)}return Ql(c,r,o,a),c}function $c(i=0,t=!0){const e=new Ht,n=Ua(),s=Fr(),r=5.6+i%3*.65,o=new F(new Lt(.14,.36,r,8),n);o.position.y=r*.5,o.castShadow=!0,e.add(o);const a=new vt(t?1123354:1256987),c=new vt(t?2245936:2644534),l=new vt(t?15397883:4949837);for(let h=0;h<8;h++){const u=h/7,d=h*2.35+i*.9,f=(1-u*.74)*1.5,g=Math.cos(d)*f*.65,v=Math.sin(d)*f*.65,m=2.35+u*(r-2);if(h<5){const _=Math.max(.75,f*.98),R=new F(new Lt(.035,.08,_,5),n);R.position.set(g*.5,m-.15,v*.5),R.rotation.set(Math.sin(d)*1.15,0,-Math.cos(d)*1.15),e.add(R)}const p=1.08-u*.36+h%2*.16,y=th(p,h*1.7+i,1.28,.54,1.22,a,c,l),x=new F(y,s);x.position.set(g,m,v),x.rotation.y=d,x.castShadow=!0,x.receiveShadow=!0,e.add(x)}return e}function Zc(i=0,t=!1){const e=new Ht,n=L1(),s=Fr(),r=4.8+i%3*.55,o=(i%3-1)*.11,a=new F(new Lt(.08,.21,r,8),n);a.position.set(o*.4,r*.5,0),a.rotation.z=-o,a.castShadow=!0,e.add(a);const c=i%3===1,l=new vt(c?7032342:2378274),h=new vt(c?12750375:4620340),u=new vt(t?15660282:c?16173381:8173650);for(let d=0;d<7;d++){const f=d*1.9+i,g=d===6?0:.72+d%2*.28,v=2.55+d/6*(r-2.2),m=o+Math.cos(f)*g,p=Math.sin(f)*g;if(d<4){const R=new F(new Lt(.025,.055,1.15,5),n);R.position.set(m*.55,v-.3,p*.55),R.rotation.set(Math.sin(f)*.75,0,-Math.cos(f)*.75),e.add(R)}const y=.82+d%2*.22,x=th(y,d*2.1+i,1.18,.88,1.12,l,h,u),_=new F(x,s);_.position.set(m,v,p),_.castShadow=!0,_.receiveShadow=!0,e.add(_)}return e}function Jc(i=0,t=!1){const e=new Ht,n=Ua(),s=Fr(),r=new vt(t?3885346:4867363),o=new vt(t?6453305:8025149),a=new vt(t?9414227:10722648),c=4+i%3;for(let l=0;l<c;l++){const h=l/c*Math.PI*2+i*.7,u=1.2+(i+l)%3*.35,d=new F(new Lt(.035,.1,u,5),n);d.position.set(Math.cos(h)*.22,u*.42,Math.sin(h)*.22),d.rotation.set(Math.sin(h)*.52,0,-Math.cos(h)*.52),d.castShadow=!0,e.add(d);const f=new Is(.46+l%2*.16,1);f.scale(1.25,.68,1.15),Ql(f,r,o,a);const g=new F(f,s);g.position.set(Math.cos(h)*.54,u*.85,Math.sin(h)*.54),g.castShadow=!0,e.add(g)}return e}function w1(i,t,e=0){return i==="desert"?Jc(e,!1):i==="steppe"?e%3===0?Zc(e,t):e%3===1?Jc(e,!0):$c(e,t):i==="taiga"?e%3===0?$c(e,t):So(e,t):i==="canyon"&&e%4===0?Zc(e,t):So(e,t)}function ga(i,t="glacier",e=!0){const n=new Is(1,2),s=n.attributes.position;for(let g=0;g<s.count;g++){const v=s.getX(g),m=s.getY(g),p=s.getZ(g),y=Math.sin(v*2.4+i)*Math.cos(p*2.1-i*.7),x=Math.abs(Math.sin(m*3.8+v*1.9+i*1.3)),_=.74+.28*y+.16*x,R=m<-.2?m*.65:m*_*.86;s.setXYZ(g,v*_,R,p*_)}n.computeVertexNormals();const r=n.attributes.normal,o=new Float32Array(s.count*3);let a=new vt(15594747),c=new vt(10135736),l=new vt(5397608),h=new vt(6185812),u=new vt(2896960);t==="desert"?(a=new vt(14395496),c=new vt(12880719),l=new vt(10381884),h=new vt(8868909),u=new vt(6043676)):e||(t==="taiga"?(a=new vt(6057545),c=new vt(7173229),l=new vt(4936269),h=new vt(4152889),u=new vt(2699051)):t==="steppe"?(a=new vt(10916724),c=new vt(9206627),l=new vt(6904910),h=new vt(8156241),u=new vt(4340016)):(a=new vt(9734012),c=new vt(7892324),l=new vt(5721671),h=new vt(7236182),u=new vt(3419948)));const d=new vt;for(let g=0;g<s.count;g++){const v=r.getY(g),m=s.getY(g),p=s.getX(g);v>.5&&m>.02?d.copy(a):v>.34&&m>-.1?d.copy(c):m<-.25?d.copy(u):Math.sin(p*4.5+i)>.45?d.copy(h):d.copy(l),o[g*3]=d.r,o[g*3+1]=d.g,o[g*3+2]=d.b}n.setAttribute("color",new Be(o,3));const f=new F(n,S1());return f.castShadow=!0,f.receiveShadow=!0,f}function jc(i=0,t="glacier",e=!0){const n=new Ht,s=ga(i,t,e),r=1.25+i*7%10*.22,o=.95+i*3%7*.2,a=1.15+i*5%9*.2;s.scale.set(r,o,a),s.position.y=o*.32,s.rotation.set(i%3*.15,i*.85,i%4*.12),n.add(s);const c=2+i%2;for(let l=0;l<c;l++){const h=ga(i+l*3.7+1.1,t,e),u=l/c*Math.PI*2+i*.6,d=Math.max(r,a)*.72+.35,f=.45+(i+l)%4*.18;h.scale.set(f*1.15,f*.75,f),h.position.set(Math.cos(u)*d,f*.2,Math.sin(u)*d),h.rotation.set(.1*l,u,.15),n.add(h)}return{group:n,radius:Math.max(r,a)*.8}}function b1(i){const t=new Ht,e=new ct({color:3359061,roughness:.7,metalness:.4}),n=new ct({map:c1(i),roughness:.45}),s=new F(new Lt(.05,.05,1.5,6),e);s.position.y=.75,s.castShadow=!0;const r=new F(new j(.95,.95,.08),n);return r.position.y=1.45,r.castShadow=!0,t.add(s,r),t}function E1(i=8.6,t=18){const e=new Ht,n=new ct({color:6044964,roughness:.88}),s=new ct({color:8016948,roughness:.85}),r=Math.floor(t/.85),o=new j(i,.22,.72);for(let a=0;a<r;a++){const c=-t*.5+(a+.5)*(t/r),l=new F(o,s);l.position.set(0,.11,c),l.receiveShadow=!0,l.castShadow=!0,e.add(l)}for(const a of[-i*.48,i*.48]){const c=new F(new j(.28,.42,t),n);c.position.set(a,.55,0),c.castShadow=!0,e.add(c);for(let l=-t*.45;l<=t*.46;l+=t*.3){const h=new F(new Lt(.14,.16,2.2,6),n);h.position.set(a,-.35,l),h.castShadow=!0,e.add(h)}}return e}function T1(i){const t=new Ht,e=new ct({color:16103168,metalness:.72,roughness:.28}),n=new ct({color:16317180,roughness:.72}),s=new ct({color:12131356,roughness:.65}),r=new ct({color:6583435,roughness:.9,flatShading:!0}),o=new ct({color:12751707,roughness:.92,flatShading:!0}),a=new ct({color:6044964,roughness:.86});let c=4.5;switch(i){case"center_of_asia":{const l=new ct({color:3359061,roughness:.78}),h=new ct({color:11817737,metalness:.65,roughness:.32}),u=new ct({color:16707722,emissive:16096779,emissiveIntensity:.95}),d=new F(new Lt(5.6,6.2,.45,12),l);d.position.y=.22;const f=new F(new Lt(4.2,4.6,.5,12),r);f.position.y=.68;const g=new F(new Lt(2.6,3,.55,12),l);g.position.y=1.2;const v=new F(new Pe(4.25,.08,8,28),e);v.rotation.x=Math.PI/2,v.position.y=.94,t.add(d,f,g,v);for(let E=0;E<3;E++){const b=E/3*Math.PI*2,P=new Ht;P.position.set(Math.cos(b)*1.45,1.45,Math.sin(b)*1.45),P.rotation.y=-b;const S=new F(new Lt(.24,.38,2.3,8),h);S.position.y=1.15,S.rotation.z=.22;const M=new F(new Me(.32,8,8),e);M.position.set(-.22,2.3,0),P.add(S,M),t.add(P)}const m=new F(new Me(1.55,22,16),e);m.position.y=4.15;const p=new F(new Pe(1.62,.06,8,28),h);p.rotation.x=Math.PI/2,p.position.y=4.15;const y=new F(new Pe(1.62,.05,8,28),h);y.position.y=4.15,t.add(m,p,y);const x=new F(new Lt(.14,.62,10.5,3),e);x.position.y=10.4;const _=new F(new Pe(.45,.06,8,18),e);_.position.y=16;const R=new F(new ci(.16,.42,6,8),e);R.rotation.z=Math.PI/2,R.position.y=16.05,t.add(x,_,R);for(let E=0;E<4;E++){const b=E/4*Math.PI*2+Math.PI/4,P=Math.cos(b)*4.9,S=Math.sin(b)*4.9,M=new F(new Lt(.06,.09,2.4,6),l);M.position.set(P,1.4,S);const C=new F(new Me(.2,8,8),u);C.position.set(P,2.7,S),t.add(M,C)}c=5.8;break}case"por_bazhyn":{const u=[[0,-7,14,1.1],[0,7,14,1.1],[-7,0,1.1,14],[7,0,1.1,14]];for(const[g,v,m,p]of u){const y=new F(new j(m,3.2,p),o);y.position.set(g,3.2*.5,v),y.castShadow=!0,t.add(y)}for(const g of[-14*.5,14*.5])for(const v of[-14*.5,14*.5]){const m=new F(new j(2.1,4.4,2.1),o);m.position.set(g,2.2,v),m.castShadow=!0,t.add(m)}const d=new F(new j(4.8,2.8,4.8),o);d.position.y=1.4;const f=new F(new Se(4,2,4),s);f.rotation.y=Math.PI/4,f.position.y=3.8,t.add(d,f),c=7.8;break}case"khuree_temple":{const l=new F(new j(8.4,1,8.4),r);l.position.y=.5;const h=new F(new j(6.2,3.4,6.2),n);h.position.y=2.7;const u=new F(new Se(5.2,1.6,4),e);u.rotation.y=Math.PI/4,u.position.y=5.2;const d=new F(new j(3.4,1.8,3.4),s);d.position.y=6.2;const f=new F(new Se(3.2,1.6,4),e);f.rotation.y=Math.PI/4,f.position.y=7.9,t.add(l,h,u,d,f),c=5.2;break}case"uttugh_kaya":{const l=new F(new li(2.8,1),r);l.scale.set(1,2.6,.9),l.position.set(-3.2,3.2,0);const h=l.clone();h.position.x=3.2;const u=new F(new li(3.4,1),r);u.scale.set(1.85,.72,.9),u.position.set(0,7.2,0),t.add(l,h,u),c=5.2;break}case"khayirakan_peak":case"chonaar_dash":case"glacier_peak":{const l=new F(new j(3.6,.9,3.6),r);l.position.y=.45;const h=new F(new Lt(1.1,1.5,2.2,12),n);h.position.y=2;const u=new F(new Se(.75,2.8,10),e);u.position.y=4.4;const d=new F(new Se(7.2,13.5,6),i==="glacier_peak"?n:r);d.position.set(0,6.2,-9.5),t.add(l,h,u,d),c=4.2;break}case"kizhi_kozhee":case"deer_stone":case"biosphere_stele":case"dus_dag":{const l=new F(new Lt(2.6,3.4,.9,10),o);l.position.y=.45;const h=new F(new j(1.3,4.6,.85),r);h.position.y=2.8,h.rotation.z=.04;const u=new F(new Me(.65,8,8),i==="biosphere_stele"?e:r);u.position.y=5.4,t.add(l,h,u),c=3.6;break}case"scythian_kurgan":{const l=new F(new Lt(7.8,9.2,2.4,16),r);l.position.y=1.2;const h=new F(new Lt(3.8,5.4,1.6,12),r);h.position.y=2.8;const u=new F(new Se(.9,3.4,6),e);u.position.y=5.1,t.add(l,h,u),c=8.6;break}case"mine_headframe":{for(const h of[-1.6,1.6])for(const u of[-1.6,1.6]){const d=new F(new Lt(.14,.22,9,6),r);d.position.set(h*.75,4.4,u*.75),d.rotation.set(u*.1,0,-h*.1),t.add(d)}const l=new F(new Pe(1.3,.16,8,16),s);l.position.set(0,8.6,0),t.add(l),c=3.5;break}case"todzha_chum":default:{const l=new F(new Se(3.4,5.2,12),a);l.position.y=2.6;for(let h=0;h<6;h++){const u=h/6*Math.PI*2,d=new F(new Lt(.05,.08,6.2,5),a);d.position.set(Math.cos(u)*.35,3.1,Math.sin(u)*.35),d.rotation.set(Math.sin(u)*.38,0,-Math.cos(u)*.38),t.add(d)}t.add(l),c=3.6;break}}return t.traverse(l=>{l instanceof F&&(l.castShadow=!0,l.receiveShadow=!0)}),{group:t,radius:c}}function Qc(){const i=new Ht,t=new ct({color:14870768,roughness:.45,metalness:.4}),e=new ct({color:14427686,roughness:.5}),n=new ct({color:16096779,roughness:.4,emissive:7877903,emissiveIntensity:.4}),s=new ct({color:1976635,roughness:.7}),r=new F(new j(6.6,.16,4.4),s);r.position.y=.08,i.add(r);for(const h of[-2.4,2.4]){const u=new F(new j(.32,3.6,.32),t);u.position.set(h,1.8,-.8),u.castShadow=!0,i.add(u)}const o=new F(new j(6.4,.28,3.8),t);o.position.set(0,3.7,0),o.castShadow=!0,i.add(o);const a=new F(new j(6.46,.36,3.86),e);a.position.set(0,3.82,0),i.add(a);for(const h of[-1.1,1.1]){const u=new F(new j(.65,1.5,.48),e);u.position.set(h,.85,-.5),u.castShadow=!0,i.add(u);const d=new F(new j(.42,.35,.52),n);d.position.set(h,1.25,-.5),i.add(d)}const c=new F(new j(.85,4.4,.28),s);c.position.set(-3.4,2.2,1.2),i.add(c);const l=new F(new j(.75,1.1,.32),n);return l.position.set(-3.4,3.7,1.2),i.add(l),i}function tl(){const i=new Ht,t=new ct({color:988970,roughness:.5,metalness:.3}),e=new ct({color:3718648,roughness:.25,emissive:165063,emissiveIntensity:.65}),n=new ct({color:16436245,roughness:.35,emissive:8736014,emissiveIntensity:.4}),s=new F(new Lt(2.1,2.3,2.2,10),t);s.position.y=1.1,s.castShadow=!0,i.add(s);const r=new F(new Se(2.55,1.1,10),e);r.position.y=2.75,r.castShadow=!0,i.add(r);const o=new F(new Pe(2.2,.1,8,20),n);o.rotation.x=Math.PI/2,o.position.y=2.15,i.add(o);const a=new F(new Pa(.52,0),e);return a.position.y=3.85,i.add(a),i.userData.spinProp=a,i}function A1(){const i=new Ht,t=new ct({color:15680580,roughness:.42,emissive:8330525,emissiveIntensity:.35}),e=new ct({color:16436245,roughness:.35,emissive:8736014,emissiveIntensity:.35}),n=new F(new j(.58,.72,.32),t);n.position.y=.55,n.castShadow=!0,i.add(n);const s=new F(new j(.6,.16,.34),e);s.position.y=.55,i.add(s);const r=new F(new Lt(.05,.06,.24,6),e);return r.position.set(.16,.96,0),r.rotation.z=-.35,i.add(r),i}function C1(i=0){const t=new Ht,e=[14866888,14205861,13358561,15125682,13935475],n=e[i%e.length],s=new ct({color:n,roughness:.85}),r=new ct({color:i%3===0?8330525:3359061,roughness:.78}),o=new ct({color:3718648,roughness:.25,emissive:988970,emissiveIntensity:.35}),a=9+i%3*3.2,c=8+(i+1)%2*2.5,l=3+i%3,h=l*3.2,u=new F(new j(a,h,c),s);u.position.y=h*.5,u.castShadow=!0,u.receiveShadow=!0,t.add(u);const d=new F(new j(a+.6,.65,c+.6),r);d.position.y=h+.32,d.castShadow=!0,t.add(d);for(let f=0;f<l;f++){const g=2+f*3.1,v=new F(new j(a*.78,1.35,c+.12),o);v.position.y=g,t.add(v)}return t}function el(){const i=new Ht,t=new ct({color:1976635,roughness:.6,metalness:.4}),e=new ct({color:16707722,emissive:16498468,emissiveIntensity:1}),n=new F(new Lt(.07,.12,4.6,6),t);n.position.y=2.3,n.castShadow=!0,i.add(n);const s=new F(new j(.9,.08,.08),t);s.position.set(.4,4.55,0),i.add(s);const r=new F(new Me(.2,8,8),e);return r.position.set(.78,4.45,0),i.add(r),i}function R1(i=12){const t=new Ht,e=new ct({color:6583435,roughness:.85}),n=new ct({color:988970,roughness:.5,metalness:.5}),s=new F(new j(.65,1.05,i),e);s.position.y=.52,s.castShadow=!0,s.receiveShadow=!0,t.add(s);const r=new F(new j(.14,.12,i),n);return r.position.y=1.25,t.add(r),t}const P1={clear:{id:"clear",icon:"☀️",label:"Ясно",fogMultiplier:.78,sunColor:16774105,sunIntensity:2.05,sunElevation:1,hemiSky:14412542,hemiGround:4674921,hemiIntensity:.76,particleKind:"none",windX:-.6,gripFactor:1},blizzard:{id:"blizzard",icon:"🌨️",label:"Буран",fogMultiplier:1.48,fogTintHex:14083829,fogTintWeight:.45,skyTopOverride:"#5a7896",skyBottomOverride:"#dce8f4",sunColor:15134975,sunIntensity:1.35,sunElevation:.85,hemiSky:14870768,hemiGround:6583435,hemiIntensity:.85,particleKind:"snow",windX:-4.2,gripFactor:.9},fog:{id:"fog",icon:"🌫️",label:"Горный туман",fogMultiplier:2.35,fogTintHex:13622246,fogTintWeight:.55,skyTopOverride:"#6b7e91",skyBottomOverride:"#d4dee8",sunColor:15857145,sunIntensity:1.15,sunElevation:.75,hemiSky:14412542,hemiGround:5398641,hemiIntensity:.9,particleKind:"none",windX:-1,gripFactor:.96},rain:{id:"rain",icon:"🌧️",label:"Таёжный дождь",fogMultiplier:1.55,fogTintHex:9413552,fogTintWeight:.48,skyTopOverride:"#334a5e",skyBottomOverride:"#9fb3c2",sunColor:13361397,sunIntensity:1.1,sunElevation:.85,hemiSky:11584726,hemiGround:3622718,hemiIntensity:.82,particleKind:"rain",windX:-2.2,gripFactor:.88},sandstorm:{id:"sandstorm",icon:"🌬️",label:"Песчаный суховей",fogMultiplier:1.95,fogTintHex:15255438,fogTintWeight:.62,skyTopOverride:"#7c6244",skyBottomOverride:"#e8cb92",sunColor:16766336,sunIntensity:1.65,sunElevation:.72,hemiSky:16639626,hemiGround:7886130,hemiIntensity:.8,particleKind:"sand",windX:-6.8,gripFactor:.92},golden:{id:"golden",icon:"🌅",label:"Закат над Саянами",fogMultiplier:1.05,fogTintHex:15906174,fogTintWeight:.35,skyTopOverride:"#313b6e",skyBottomOverride:"#f5a962",sunColor:16752196,sunIntensity:2.2,sunElevation:.42,hemiSky:16698835,hemiGround:4930382,hemiIntensity:.68,particleKind:"none",windX:-.9,gripFactor:1}};function I1(i){switch(i.biome){case"glacier":return["blizzard","clear","fog","golden"];case"canyon":return i.hasSnow?["clear","fog","blizzard","golden"]:["clear","fog","rain","golden"];case"taiga":return i.hasSnow?["fog","rain","blizzard","clear","golden"]:["rain","fog","clear","golden"];case"steppe":return["clear","golden","sandstorm","rain","fog"];case"desert":return["clear","sandstorm","golden"]}}function wo(i,t){const e=I1(i),n=t&&e.length>1?e.filter(r=>r!==t):e,s=n[Math.floor(Math.random()*n.length)]||"clear";return P1[s]}const D1={"mongun-taiga":{species:["yak","argali","wolf"],faunaLabel:"🐃 Сарлыки, аргали и волки",waterKind:"alpine_lake",waterName:"Озеро Хиндиктиг-Хөл",landmarkKind:"glacier_peak",landmarkName:"Ледник Мөңгүн-Тайга (3970 м)"},"bai-taiga":{species:["roe_deer","wolf","argali"],faunaLabel:"🦌 Косули, волки и аргали",waterKind:"river_crossing",waterName:"Реки Хемчик и Кара-Холь",landmarkKind:"chonaar_dash",landmarkName:"Святилище Чонар-Даш"},ovyur:{species:["horse","camel","wolf"],faunaLabel:"🐎 Скакуны, верблюды и волки",waterKind:"desert_lake",waterName:"Солёное озеро Дус-Хөл",landmarkKind:"dus_dag",landmarkName:"Соляная гора Дус-Даг"},"barun-khemchik":{species:["horse","roe_deer","wolf"],faunaLabel:"🐎 Лошади, косули и волки",waterKind:"river_crossing",waterName:"Река Хемчик",landmarkKind:"kizhi_kozhee",landmarkName:"Кижи-Көжээ и Бижиктиг-Хая"},"sut-khol":{species:["roe_deer","reindeer","wolf"],faunaLabel:"🦌 Косули, маралы и волки",waterKind:"alpine_lake",waterName:"Священное озеро Сүт-Хөл",landmarkKind:"sut_khol_shrine",landmarkName:"Оваа у подножия Кызыл-Тайги"},"dzun-khemchik":{species:["horse","roe_deer","wolf"],faunaLabel:"🐎 Скакуны, косули и волки",waterKind:"river_valley",waterName:"Реки Чадан и Чыргакы",landmarkKind:"khuree_temple",landmarkName:"Буддийский храм Үстүү-Хүрээ"},"chaa-khol":{species:["argali","roe_deer","wolf"],faunaLabel:"🐏 Аргали, косули и волки",waterKind:"alpine_lake",waterName:"Саяно-Шушенское море",landmarkKind:"uttugh_kaya",landmarkName:"Дырявая скала Үттүг-Хая"},"ulug-khem":{species:["horse","roe_deer","wolf"],faunaLabel:"🐎 Табуны, косули и волки",waterKind:"river_valley",waterName:"Великий Улуг-Хем (Енисей)",landmarkKind:"khayirakan_peak",landmarkName:"Священная гора Хайыракан"},"chedi-khol":{species:["roe_deer","reindeer","wolf"],faunaLabel:"🦌 Косули, маралы и волки",waterKind:"alpine_lake",waterName:"Цепь озёр Хову-Аксы",landmarkKind:"mine_headframe",landmarkName:"Старый рудник Хову-Аксы"},"tes-khem":{species:["camel","horse","wolf"],faunaLabel:"🐪 Верблюды, скакуны и волки",waterKind:"river_crossing",waterName:"Река Тес-Хем",landmarkKind:"deer_stone",landmarkName:"Оленные камни и Цугээр-Элс"},erzin:{species:["camel","horse","wolf"],faunaLabel:"🐪 Бактрианы и степные волки",waterKind:"desert_lake",waterName:"Озеро Төре-Хөл",landmarkKind:"biosphere_stele",landmarkName:"Заповедник «Убсунурская котловина»"},tandinskiy:{species:["roe_deer","horse","wolf"],faunaLabel:"🦌 Косули, лошади и волки",waterKind:"alpine_lake",waterName:"Озеро Чагытай",landmarkKind:"chagytai_pier",landmarkName:"Хребет Таңды-Уула и оз. Чагытай"},kyzyl:{species:["horse","roe_deer","wolf"],faunaLabel:"🐎 Лошади, косули и волки",waterKind:"confluence",waterName:"Слияние Бий-Хема и Каа-Хема",landmarkKind:"center_of_asia",landmarkName:"Обелиск «Центр Азии»"},"piy-khem":{species:["horse","roe_deer","wolf"],faunaLabel:"🐎 Скакуны, косули и волки",waterKind:"river_valley",waterName:"Река Бий-Хем и р. Уюк",landmarkKind:"scythian_kurgan",landmarkName:"Скифский курган Аржаан-2"},kaakhem:{species:["wolf","roe_deer","reindeer"],faunaLabel:"🐺 Волки, косули и маралы",waterKind:"river_crossing",waterName:"Река Каа-Хем (Малый Енисей)",landmarkKind:"kaa_khem_bridge",landmarkName:"Таёжный мост через Каа-Хем"},todzha:{species:["reindeer","wolf","roe_deer"],faunaLabel:"🦌 Северные олени и волки",waterKind:"alpine_lake",waterName:"Озеро Азас и р. Бий-Хем",landmarkKind:"todzha_chum",landmarkName:"Стойбище оленеводов Тожу"},"tere-khol":{species:["reindeer","argali","wolf"],faunaLabel:"🦌 Олени, аргали и волки",waterKind:"alpine_lake",waterName:"Озеро Тере-Хөл",landmarkKind:"por_bazhyn",landmarkName:"Крепость Пор-Бажын VIII в."}};function zr(i){return D1[i.id]||{species:["horse","roe_deer","wolf"],faunaLabel:"🐎 Лошади, косули и волки",waterKind:"river_valley",waterName:"Река Улуг-Хем",landmarkKind:"glacier_peak",landmarkName:"Священное Оваа"}}function eh(i){const t=zr(i);return{primary:t.species[0],secondary:t.species[1],tertiary:t.species[2],label:t.faunaLabel}}const vn=[{id:"mongun-taiga",nameRu:"Мөңгүн-Тайгинский",nameTyv:"Мөңгүн-Тайга",capital:"Мугур-Аксы",biome:"glacier",biomeLabel:"❄️ Ледник и перевал",elevationText:"3100–3220 м",difficulty:3,description:"Высшая точка Восточной Сибири: ледяной серпантин, стада сарлыков и священное Оваа.",neighbors:["bai-taiga","ovyur"],cx:66,cy:256,poly:[[32,224],[84,212],[102,250],[88,304],[40,294],[24,256]],seed:1,skyTop:"#2e68a8",skyBottom:"#cce0f4",fogColor:12900846,fogDensity:.0017,roadColor:"#252b34",bankColor:15134712,groundColors:{low:12110555,mid:13951728,high:15660540,cliff:4674142},sprayColor:16120575,hasSnow:!0,treeDensity:1},{id:"bai-taiga",nameRu:"Бай-Тайгинский",nameTyv:"Бай-Тайга",capital:"Тээли",biome:"canyon",biomeLabel:"🗿 Скальный каньон",elevationText:"1650–2400 м",difficulty:4,description:"Ущелье Кара-Хола и скалы камнерезов чонар-даш: узкие шпильки над обрывами.",neighbors:["mongun-taiga","ovyur","barun-khemchik","sut-khol"],cx:96,cy:170,poly:[[54,134],[122,122],[136,168],[116,214],[84,212],[50,186]],seed:17,skyTop:"#335c85",skyBottom:"#cbd5e1",fogColor:12635352,fogDensity:.0015,roadColor:"#3b3834",bankColor:10265519,groundColors:{low:7568757,mid:9344397,high:14411247,cliff:5722958},sprayColor:14078929,hasSnow:!0,treeDensity:1.2},{id:"ovyur",nameRu:"Өвүрский",nameTyv:"Өвүр",capital:"Хандагайты",biome:"steppe",biomeLabel:"🌬️ Ветреный перевал",elevationText:"1250–1900 м",difficulty:3,description:"Пограничный перевал Торгалыг, солончаки и широкие гравийные дуги на границе с Монголией.",neighbors:["mongun-taiga","bai-taiga","barun-khemchik","dzun-khemchik","tes-khem"],cx:150,cy:264,poly:[[102,250],[142,224],[198,240],[202,290],[142,304],[88,304]],seed:29,skyTop:"#2c6fb8",skyBottom:"#e5dcc5",fogColor:14209988,fogDensity:.0012,roadColor:"#4b3f33",bankColor:12759705,groundColors:{low:10916980,mid:12232837,high:13615780,cliff:7035723},sprayColor:14075821,hasSnow:!1,treeDensity:.35},{id:"barun-khemchik",nameRu:"Барун-Хемчикский",nameTyv:"Барыын-Хемчик",capital:"Кызыл-Мажалык",biome:"steppe",biomeLabel:"🌾 Долина Хемчика",elevationText:"850–1300 м",difficulty:2,description:"Быстрые степные прогоны вдоль долины Хемчика и каменистые броды.",neighbors:["bai-taiga","ovyur","sut-khol","dzun-khemchik"],cx:148,cy:196,poly:[[136,168],[178,174],[184,218],[142,224],[116,214]],seed:41,skyTop:"#2563eb",skyBottom:"#dbeafe",fogColor:13359590,fogDensity:.0011,roadColor:"#3f3b36",bankColor:10919044,groundColors:{low:9145959,mid:10854260,high:12959392,cliff:6051663},sprayColor:13156264,hasSnow:!1,treeDensity:.5},{id:"sut-khol",nameRu:"Сут-Хольский",nameTyv:"Сүт-Хөл",capital:"Суг-Аксы",biome:"canyon",biomeLabel:"💎 Горное озеро",elevationText:"1400–2100 м",difficulty:4,description:"Подъём к высокогорному озеру Сут-Холь сквозь кедрачи и сыпучий курумник.",neighbors:["bai-taiga","barun-khemchik","dzun-khemchik","chaa-khol"],cx:170,cy:136,poly:[[122,122],[182,108],[212,134],[198,174],[136,168]],seed:53,skyTop:"#1d4ed8",skyBottom:"#bfdbfe",fogColor:12769516,fogDensity:.0014,roadColor:"#2d3748",bankColor:14477299,groundColors:{low:5796442,mid:8952712,high:14871798,cliff:4674921},sprayColor:14870768,hasSnow:!0,treeDensity:1.4},{id:"dzun-khemchik",nameRu:"Дзун-Хемчикский",nameTyv:"Чөөн-Хемчик",capital:"Чадан",biome:"steppe",biomeLabel:"🏯 Степь и храмы",elevationText:"820–1250 м",difficulty:2,description:"Окрестности Чадана и Устуу-Хурээ: скоростные связки S-поворотов по сухой степи.",neighbors:["barun-khemchik","ovyur","sut-khol","chaa-khol","ulug-khem","tes-khem"],cx:214,cy:204,poly:[[178,174],[244,176],[248,226],[198,240],[184,218]],seed:67,skyTop:"#2b6cb0",skyBottom:"#fde68a",fogColor:14471092,fogDensity:.0011,roadColor:"#4a3d2e",bankColor:13284751,groundColors:{low:10456931,mid:12298359,high:13944218,cliff:7035719},sprayColor:14601641,hasSnow:!1,treeDensity:.4},{id:"chaa-khol",nameRu:"Чаа-Хольский",nameTyv:"Чаа-Хөл",capital:"Чаа-Холь",biome:"canyon",biomeLabel:"🌊 Карнизы над водой",elevationText:"680–1200 м",difficulty:3,description:"Скальные террасы вдоль Саяно-Шушенского водохранилища и крутые сбросы высоты.",neighbors:["sut-khol","dzun-khemchik","ulug-khem"],cx:238,cy:142,poly:[[212,134],[268,122],[276,168],[244,176],[198,174]],seed:79,skyTop:"#0369a1",skyBottom:"#bae6fd",fogColor:12901608,fogDensity:.0012,roadColor:"#374151",bankColor:10724259,groundColors:{low:7044958,mid:8886387,high:11977123,cliff:4937059},sprayColor:13358561,hasSnow:!1,treeDensity:.85},{id:"ulug-khem",nameRu:"Улуг-Хемский",nameTyv:"Улуг-Хем",capital:"Шагонар",biome:"steppe",biomeLabel:"⛰️ Гора Хайыракан",elevationText:"650–1150 м",difficulty:3,description:"Священная гора Хайыракан и быстрые гравийные виражи долины Верхнего Енисея.",neighbors:["chaa-khol","dzun-khemchik","chedi-khol","piy-khem","kyzyl","tes-khem"],cx:288,cy:184,poly:[[268,122],[322,132],[324,214],[248,226],[244,176],[276,168]],seed:89,skyTop:"#2563eb",skyBottom:"#e0f2fe",fogColor:13360360,fogDensity:.0011,roadColor:"#44403c",bankColor:11904654,groundColors:{low:8686945,mid:10592882,high:13025695,cliff:5722958},sprayColor:13945784,hasSnow:!1,treeDensity:.6},{id:"chedi-khol",nameRu:"Чеди-Хольский",nameTyv:"Чеди-Хөл",capital:"Хову-Аксы",biome:"taiga",biomeLabel:"🌲 Семь лесных озёр",elevationText:"950–1600 м",difficulty:3,description:"Горно-лесные серпантины Хову-Аксы, старые рудные дороги и влажный таёжный гравий.",neighbors:["ulug-khem","kyzyl","tandinskiy","tes-khem"],cx:326,cy:236,poly:[[296,218],[356,212],[362,260],[302,266]],seed:101,skyTop:"#1e4e68",skyBottom:"#b8d8d8",fogColor:12243156,fogDensity:.0015,roadColor:"#36322d",bankColor:6452056,groundColors:{low:3889468,mid:5206088,high:9282430,cliff:4674921},sprayColor:11051678,hasSnow:!1,treeDensity:1.7},{id:"tes-khem",nameRu:"Тес-Хемский",nameTyv:"Тес-Хем",capital:"Самагалтай",biome:"desert",biomeLabel:"🏜️ Поющие барханы",elevationText:"900–1300 м",difficulty:4,description:"Золотые дюны Цугээр-Элс и вязкий степной песок — мягкий держак и глубокие заносы.",neighbors:["ovyur","dzun-khemchik","ulug-khem","chedi-khol","tandinskiy","erzin"],cx:266,cy:288,poly:[[202,290],[248,226],[296,218],[302,266],[336,304],[256,326],[198,314]],seed:113,skyTop:"#0284c7",skyBottom:"#fde68a",fogColor:15127720,fogDensity:.0013,roadColor:"#8c6a3f",bankColor:14267250,groundColors:{low:13936993,mid:14925432,high:15782549,cliff:9069627},sprayColor:15190152,hasSnow:!1,treeDensity:.18},{id:"erzin",nameRu:"Эрзинский",nameTyv:"Эрзин",capital:"Эрзин",biome:"desert",biomeLabel:"🐪 Пески Торе-Холя",elevationText:"1100–1500 м",difficulty:5,description:"Самые горячие барханы Тывы у озера Торе-Холь: огромные дюны и песчаные шлейфы.",neighbors:["tes-khem","tandinskiy","kaakhem"],cx:392,cy:314,poly:[[336,304],[386,274],[456,296],[448,344],[354,348]],seed:127,skyTop:"#0369a1",skyBottom:"#fed7aa",fogColor:15454631,fogDensity:.0014,roadColor:"#9a6b38",bankColor:14989939,groundColors:{low:14264155,mid:15252594,high:16110226,cliff:9527091},sprayColor:15978378,hasSnow:!1,treeDensity:.12},{id:"tandinskiy",nameRu:"Тандинский",nameTyv:"Таңды",capital:"Бай-Хаак",biome:"taiga",biomeLabel:"🌲 Хребет Танды-Уула",elevationText:"850–1650 м",difficulty:3,description:"Сосновые боры у озера Чагытай и скоростной подъём на хребет Танды-Уула.",neighbors:["chedi-khol","tes-khem","erzin","kyzyl","kaakhem"],cx:382,cy:238,poly:[[356,212],[418,206],[428,256],[386,274],[336,304],[362,260]],seed:139,skyTop:"#1e587a",skyBottom:"#cde4dc",fogColor:12769490,fogDensity:.0014,roadColor:"#3d342c",bankColor:7307874,groundColors:{low:4547395,mid:6061394,high:9940354,cliff:5395035},sprayColor:12103582,hasSnow:!1,treeDensity:1.6},{id:"kyzyl",nameRu:"Кызылский и г. Кызыл",nameTyv:"Кызыл",capital:"Кызыл (Центр Азии)",biome:"steppe",biomeLabel:"🏛️ Центр Азии",elevationText:"630–980 м",difficulty:2,description:"Слияние Бий-Хема и Каа-Хема в сердце Азии: быстрая трасса с видом на стелу.",neighbors:["ulug-khem","chedi-khol","tandinskiy","piy-khem","kaakhem","todzha"],cx:368,cy:168,poly:[[322,132],[408,128],[418,206],[356,212],[324,214]],seed:149,skyTop:"#1d68b8",skyBottom:"#dbeafe",fogColor:13623536,fogDensity:.0011,roadColor:"#333942",bankColor:11708047,groundColors:{low:8096860,mid:10069618,high:12762782,cliff:5396582},sprayColor:13222578,hasSnow:!1,treeDensity:.7},{id:"piy-khem",nameRu:"Пий-Хемский",nameTyv:"Бии-Хем",capital:"Туран",biome:"taiga",biomeLabel:"👑 Долина царей",elevationText:"820–1450 м",difficulty:3,description:"Древние курганы Аржаана и таёжный серпантин Усинского тракта.",neighbors:["ulug-khem","kyzyl","todzha"],cx:332,cy:92,poly:[[268,72],[362,56],[408,128],[322,132],[268,122]],seed:163,skyTop:"#245885",skyBottom:"#d0e2ef",fogColor:13031652,fogDensity:.0014,roadColor:"#3a3632",bankColor:7767399,groundColors:{low:4942148,mid:6783830,high:11912360,cliff:5133665},sprayColor:12367270,hasSnow:!1,treeDensity:1.5},{id:"kaakhem",nameRu:"Каа-Хемский",nameTyv:"Каа-Хем",capital:"Сарыг-Сеп",biome:"taiga",biomeLabel:"🌲 Малый Енисей",elevationText:"780–1550 м",difficulty:4,description:"Глухая приенисейская тайга, лесовозные колеи и крутые мосты через речки.",neighbors:["kyzyl","tandinskiy","erzin","todzha","tere-khol"],cx:472,cy:218,poly:[[418,206],[488,174],[540,224],[492,286],[456,296],[428,256]],seed:179,skyTop:"#1b4965",skyBottom:"#bfd8d2",fogColor:12308684,fogDensity:.0016,roadColor:"#342c24",bankColor:5401418,groundColors:{low:2968882,mid:4154946,high:7968366,cliff:4475732},sprayColor:10259317,hasSnow:!1,treeDensity:2},{id:"todzha",nameRu:"Тоджинский",nameTyv:"Тожу",capital:"Тоора-Хем",biome:"taiga",biomeLabel:"🦌 Оленья тайга",elevationText:"1100–2200 м",difficulty:5,description:"Заповедный олений край: густые кедровые дебри, озеро Азас и заснеженные гольцы.",neighbors:["piy-khem","kyzyl","kaakhem","tere-khol"],cx:488,cy:108,poly:[[362,56],[486,36],[588,86],[580,168],[488,174],[418,206],[408,128]],seed:193,skyTop:"#1d4d73",skyBottom:"#cce2ed",fogColor:12769764,fogDensity:.0016,roadColor:"#2e3530",bankColor:13689558,groundColors:{low:2903864,mid:4550223,high:14740724,cliff:4674921},sprayColor:13358544,hasSnow:!0,treeDensity:2.2},{id:"tere-khol",nameRu:"Тере-Хольский",nameTyv:"Тере-Хөл",capital:"Кунгуртуг",biome:"canyon",biomeLabel:"🏯 Крепость Пор-Бажын",elevationText:"1300–2100 м",difficulty:5,description:"Труднодоступный восточный рубеж у озера Тере-Холь и древней уйгурской крепости Пор-Бажын.",neighbors:["kaakhem","todzha"],cx:556,cy:266,poly:[[540,224],[608,226],[612,294],[548,314],[492,286]],seed:211,skyTop:"#1e3a5f",skyBottom:"#d6e4f0",fogColor:13162726,fogDensity:.0015,roadColor:"#3a342e",bankColor:8292980,groundColors:{low:4611654,mid:6584926,high:14411503,cliff:4674921},sprayColor:12762288,hasSnow:!0,treeDensity:1.5}],sn=Object.fromEntries(vn.map(i=>[i.id,i])),nh="tuva_rally_kozhuun_progress_v1";function is(){try{const i=localStorage.getItem(nh);if(i){const t=JSON.parse(i),e=Array.isArray(t.unlocked)&&t.unlocked.length>0?Array.from(new Set(["mongun-taiga",...t.unlocked])):["mongun-taiga"],n=t.boostReserveLevel===2||t.boostReserveLevel===3?t.boostReserveLevel:1;return{unlocked:e,completed:Array.isArray(t.completed)?t.completed:[],bestTimes:t.bestTimes&&typeof t.bestTimes=="object"?t.bestTimes:{},bestDrifts:t.bestDrifts&&typeof t.bestDrifts=="object"?t.bestDrifts:{},rubles:typeof t.rubles=="number"&&Number.isFinite(t.rubles)?Math.max(0,Math.round(t.rubles)):1e4,boostReserveLevel:n}}}catch{}return{unlocked:["mongun-taiga"],completed:[],bestTimes:{},bestDrifts:{},rubles:1e4,boostReserveLevel:1}}function ss(i){try{localStorage.setItem(nh,JSON.stringify(i))}catch{}}function U1(i,t,e){const n=is();n.unlocked.includes(i)||n.unlocked.push(i),n.completed.includes(i)||n.completed.push(i),(!n.bestTimes[i]||t<n.bestTimes[i])&&(n.bestTimes[i]=Number(t.toFixed(2))),(!n.bestDrifts[i]||e>n.bestDrifts[i])&&(n.bestDrifts[i]=e);const s=sn[i],r=[];if(s)for(const o of s.neighbors)n.unlocked.includes(o)||(n.unlocked.push(o),r.push(o));return ss(n),{state:n,newlyUnlocked:r}}function N1(){const i=is();return i.unlocked=vn.map(t=>t.id),ss(i),i}function F1(){const i={unlocked:["mongun-taiga"],completed:[],bestTimes:{},bestDrifts:{},rubles:1e4,boostReserveLevel:1};return ss(i),i}function z1(i){const t=is();return t.rubles<i?null:(t.rubles-=i,ss(t),t)}function k1(i){const t=is();return t.rubles+=Math.max(0,Math.round(i)),ss(t),t}function B1(i){const t=is();return t.boostReserveLevel>=3||t.rubles<i?null:(t.rubles-=i,t.boostReserveLevel=t.boostReserveLevel+1,ss(t),t)}function O1(i="#252b34",t=!0,e="glacier"){const r=document.createElement("canvas");r.width=512,r.height=1024;const o=r.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=1024;const c=a.getContext("2d"),l=document.createElement("canvas");l.width=512,l.height=1024;const h=l.getContext("2d");o.fillStyle=i,o.fillRect(0,0,512,1024),c.fillStyle="#808080",c.fillRect(0,0,512,1024),h.fillStyle="#dcdcdc",h.fillRect(0,0,512,1024);const u=o.createLinearGradient(210,0,302,0);t?(u.addColorStop(0,"rgba(180, 195, 212, 0)"),u.addColorStop(.5,"rgba(195, 210, 226, 0.22)"),u.addColorStop(1,"rgba(180, 195, 212, 0)")):e==="desert"?(u.addColorStop(0,"rgba(225, 185, 118, 0)"),u.addColorStop(.5,"rgba(232, 194, 126, 0.28)"),u.addColorStop(1,"rgba(225, 185, 118, 0)")):(u.addColorStop(0,"rgba(130, 116, 94, 0)"),u.addColorStop(.5,"rgba(145, 128, 102, 0.18)"),u.addColorStop(1,"rgba(130, 116, 94, 0)")),o.fillStyle=u,o.fillRect(210,0,92,1024);const d=(x,_)=>{const R=o.createLinearGradient(x-_,0,x+_,0),E=e==="desert"?"rgba(92, 66, 36, 0.45)":"rgba(12, 16, 22, 0.82)";R.addColorStop(0,"rgba(12, 16, 22, 0)"),R.addColorStop(.5,E),R.addColorStop(1,"rgba(12, 16, 22, 0)"),o.fillStyle=R,o.fillRect(x-_,0,_*2,1024);const b=h.createLinearGradient(x-_,0,x+_,0);b.addColorStop(0,"rgba(200, 200, 200, 0)"),b.addColorStop(.5,t?"rgba(95, 95, 95, 0.8)":"rgba(155, 155, 155, 0.7)"),b.addColorStop(1,"rgba(200, 200, 200, 0)"),h.fillStyle=b,h.fillRect(x-_,0,_*2,1024)};d(164,48),d(348,48);for(let x=0;x<24e3;x++){const _=Math.random()*512,R=Math.random()*1024,E=1.4+Math.random()*3.2,b=Math.random();e==="desert"?(o.fillStyle=b>.5?"rgba(235, 198, 134, 0.25)":"rgba(110, 78, 42, 0.28)",c.fillStyle=b>.5?"rgba(185, 185, 185, 0.35)":"rgba(80, 80, 80, 0.35)"):b>.78?(o.fillStyle="rgba(148, 163, 184, 0.30)",c.fillStyle="rgba(235, 235, 235, 0.55)"):b>.35?(o.fillStyle="rgba(10, 13, 18, 0.52)",c.fillStyle="rgba(28, 28, 28, 0.55)"):(o.fillStyle="rgba(72, 82, 96, 0.42)",c.fillStyle="rgba(160, 160, 160, 0.40)"),o.fillRect(_,R,E,E),c.fillRect(_,R,E,E)}let f="rgba(182, 165, 134, 0.85)",g="rgba(150, 135, 108, 0.42)",v="rgba(150, 135, 108, 0)";t?(f="rgba(228, 238, 248, 0.96)",g="rgba(190, 206, 224, 0.48)",v="rgba(190, 206, 224, 0)"):e==="desert"?(f="rgba(224, 182, 114, 0.95)",g="rgba(205, 162, 96, 0.45)",v="rgba(205, 162, 96, 0)"):e==="taiga"&&(f="rgba(84, 108, 72, 0.9)",g="rgba(74, 94, 62, 0.42)",v="rgba(74, 94, 62, 0)");const m=o.createLinearGradient(0,0,68,0);m.addColorStop(0,f),m.addColorStop(.45,g),m.addColorStop(1,v),o.fillStyle=m,o.fillRect(0,0,68,1024);const p=o.createLinearGradient(444,0,512,0);p.addColorStop(0,v),p.addColorStop(.55,g),p.addColorStop(1,f),o.fillStyle=p,o.fillRect(444,0,68,1024);const y=(x,_)=>{const R=new Qe(x);return R.wrapS=Tn,R.wrapT=Ke,R.anisotropy=8,_&&(R.colorSpace=Ce),R};return{map:y(r,!0),bumpMap:y(a,!1),roughnessMap:y(l,!1)}}function G1(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,256,256);for(let n=0;n<420;n++){const s=Math.random()*256,r=Math.random()*256,o=14+Math.random()*38;t.strokeStyle=Math.random()>.5?"rgba(215, 215, 215, 0.25)":"rgba(55, 55, 55, 0.25)",t.lineWidth=2+Math.random()*3,t.beginPath(),t.moveTo(s,r),t.lineTo(s+o,r+(Math.random()-.5)*8),t.stroke()}const e=new Qe(i);return e.wrapS=Ke,e.wrapT=Ke,e.repeat.set(42,42),e}function V1(i){if(i.id==="mongun-taiga")return[new T(0,0,40),new T(0,.5,-20),new T(18,2.5,-90),new T(62,6,-155),new T(110,11,-210),new T(90,17.5,-280),new T(20,23,-295),new T(-50,28,-340),new T(-125,34.5,-365),new T(-185,41,-305),new T(-155,47,-225),new T(-215,53.5,-165),new T(-200,60,-85),new T(-135,64.5,-35),new T(-85,66,-5)];const t=i.seed,e=i.biome==="canyon"?1.15:i.biome==="steppe"||i.biome==="desert"?.42:.78,n=i.biome==="canyon"?1.25:i.biome==="steppe"?.85:1.05,s=[new T(0,0,40),new T(0,.4,-22)];let r=0,o=1,a=-60;for(let c=0;c<12;c++){const l=Math.sin(c*.95+t*.37)*58*n+Math.cos(c*1.7+t*.19)*28;r=ae.clamp(r+l,-230,180),a-=28+(c*7+t)%18,o+=(2.5+Math.abs(Math.sin(c+t*.25))*4.5)*e,s.push(new T(Math.round(r),Number(o.toFixed(1)),Math.round(a)))}return s}function H1(i){const t=new Ht,e=V1(i),n=new Ca(e,!1,"centripetal",.5),s=n.getLength(),r=620,o=8.2,a=o*.5,c=[],l=[],h=[],u=new T(0,1,0);for(let D=0;D<=r;D++){const V=D/r,H=n.getPointAt(V),et=n.getTangentAt(V).normalize(),X=new T().crossVectors(et,u).normalize(),U=new T().crossVectors(X,et).normalize();c.push(H),l.push(et),h.push(U)}const d=(D,V)=>{let H=1/0,et=0,X=0;for(let fe=0;fe<r;fe++){const me=c[fe],be=c[fe+1],Re=be.x-me.x,Le=be.z-me.z,Kn=Re*Re+Le*Le;let mn=0;Kn>1e-6&&(mn=((D-me.x)*Re+(V-me.z)*Le)/Kn,mn<0?mn=0:mn>1&&(mn=1));const ye=me.x+Re*mn,Fn=me.z+Le*mn,Na=D-ye,Fa=V-Fn,za=Na*Na+Fa*Fa;za<H&&(H=za,et=fe,X=mn)}const U=c[et],ot=c[et+1],Q=U.x+(ot.x-U.x)*X,xt=U.y+(ot.y-U.y)*X,Ft=U.z+(ot.z-U.z)*X,Xt=Math.sqrt(H),ce=h[et].clone().lerp(h[et+1],X).normalize(),ne=(et+X)/r;return{dist:Xt,roadY:xt,cx:Q,cz:Ft,normal:ce,t:ne}},f=[],g=[],v=[],m=[],p=[],y=[];for(let D=0;D<=r;D++){const V=D/r,H=c[D],et=l[D],X=new T().crossVectors(et,u).normalize(),U=h[D],ot=H.x+X.x*a,Q=H.z+X.z*a,xt=H.x-X.x*a,Ft=H.z-X.z*a;f.push(ot,H.y+.06,Q),f.push(xt,H.y+.06,Ft),g.push(U.x,U.y,U.z),g.push(U.x,U.y,U.z),v.push(0,V*145),v.push(1,V*145);const Xt=1.45,ce=3.5,ne=H.x+X.x*(a+Xt),fe=H.z+X.z*(a+Xt),me=H.x-X.x*(a+Xt),be=H.z-X.z*(a+Xt),Re=H.x+X.x*(a+ce),Le=H.z+X.z*(a+ce),Kn=H.x-X.x*(a+ce),mn=H.z-X.z*(a+ce),ye=D*6;if(p.push(Re,H.y-.35,Le),p.push(ne,H.y+.44,fe),p.push(ot,H.y+.04,Q),p.push(xt,H.y+.04,Ft),p.push(me,H.y+.44,be),p.push(Kn,H.y-.35,mn),D<r){const Fn=D*2;m.push(Fn,Fn+2,Fn+1),m.push(Fn+1,Fn+2,Fn+3),y.push(ye,ye+6,ye+1),y.push(ye+1,ye+6,ye+7),y.push(ye+1,ye+7,ye+2),y.push(ye+2,ye+7,ye+8),y.push(ye+3,ye+9,ye+4),y.push(ye+4,ye+9,ye+10),y.push(ye+4,ye+10,ye+5),y.push(ye+5,ye+10,ye+11)}}const x=new Te;x.setAttribute("position",new le(f,3)),x.setAttribute("normal",new le(g,3)),x.setAttribute("uv",new le(v,2)),x.setIndex(m);const _=O1(i.roadColor,i.hasSnow,i.biome),R=new ct({map:_.map,bumpMap:_.bumpMap,bumpScale:.14,roughnessMap:_.roughnessMap,roughness:.94,metalness:.02,envMapIntensity:.14,side:en}),E=new F(x,R);E.receiveShadow=!0,t.add(E);const b=new Te;b.setAttribute("position",new le(p,3)),b.setIndex(y),b.computeVertexNormals();const P=G1(),S=new ct({color:i.bankColor,bumpMap:P,bumpScale:.06,roughness:.94,envMapIntensity:.2}),M=new F(b,S);M.receiveShadow=!0,M.castShadow=!0,t.add(M);const C=zr(i),N=.42,G=n.getPointAt(N),q=n.getTangentAt(N).normalize(),J=new T().crossVectors(q,u).normalize(),W=i.id==="kyzyl",Y=[];if(C.waterKind==="river_valley"||C.waterKind==="confluence"){const D=W?.06:.14,V=W?.72:.44,H=W?20:28,et=W?34:24;for(let X=0;X<=et;X++){const U=D+X/et*V,ot=n.getPointAt(U),Q=n.getTangentAt(U).normalize(),xt=new T().crossVectors(Q,u).normalize(),Ft=W?Math.sin(X*.35)*1.8:Math.sin(X*.55)*4.5;Y.push(new T(ot.x+xt.x*(H+Ft),ot.y,ot.z+xt.z*(H+Ft)))}}const z=n.getPointAt(.62),rt=n.getTangentAt(.62).normalize(),lt=new T().crossVectors(rt,u).normalize(),pt=z.x+lt.x*34,Wt=z.z+lt.z*34,te=(D,V)=>{const H=i.seed*.13;if(i.biome==="desert"){let Q=-V*.04+-D*.02;return Q+=Math.sin(D*.022+V*.009+H)*11.5,Q+=Math.abs(Math.sin(D*.015-V*.018+H))*8.5,Q+=Math.cos(V*.032+H)*3.8,Q}if(i.biome==="steppe"){let Q=-V*.05+-D*.02;Q+=Math.sin(D*.009+H)*Math.cos(V*.009+H)*14,Q+=Math.sin(D*.024+1.1)*Math.cos(V*.021)*5.2;const xt=D+60,Ft=V+180,Xt=Math.sqrt(xt*xt+Ft*Ft);return Xt>250&&(Q+=(Xt-250)*.28),Q}if(i.biome==="canyon"){let Q=-V*.11+-D*.05;Q+=Math.abs(Math.sin(D*.016+H)*Math.cos(V*.014))*28,Q+=Math.sin(D*.035+H)*Math.cos(V*.032)*10.5;const xt=D+60,Ft=V+180,Xt=Math.sqrt(xt*xt+Ft*Ft);return Xt>210&&(Q+=(Xt-210)*.58),Q}let et=-V*.12+-D*.06;et+=Math.sin(D*.011+H*.2)*Math.cos(V*.011+H*.2)*22,et+=Math.sin(D*.026+1.2)*Math.cos(V*.026+.8)*11,et+=Math.sin(D*.06)*Math.cos(V*.06)*3.2;const X=D+60,U=V+180,ot=Math.sqrt(X*X+U*U);if(ot>220){const Q=(ot-220)*(i.biome==="taiga"?.38:.52);et+=Math.abs(Math.sin(D*.026)*Math.cos(V*.026))*Q*1.7}return et},nt=(D,V)=>{const H=d(D,V),et=H.roadY-.16,X=a+2.6,U=38;if(H.dist<=X)return et;const ot=te(D,V);if(H.dist>=U)return ot;const Q=(H.dist-X)/(U-X),xt=Q*Q*(3-2*Q);return et*(1-xt)+ot*xt},ut=(D,V)=>{let H=nt(D,V);if(C.waterKind==="river_crossing"){const et=D-G.x,X=V-G.z,U=et*J.x+X*J.z,ot=Math.abs(et*q.x+X*q.z-Math.sin(U*.08)*3.5);if(Math.abs(U)<62&&ot<10.5){const Q=1-ae.smoothstep(ot,4.2,10.5),xt=1-ae.smoothstep(Math.abs(U),48,62),Xt=d(D,V).dist<a+.6?.55:1;H-=2.15*Q*xt*Xt}}else if(C.waterKind==="river_valley"||C.waterKind==="confluence"){let et=1/0;for(let U=0;U<Y.length;U++){const ot=Y[U],Q=(D-ot.x)*(D-ot.x)+(V-ot.z)*(V-ot.z);Q<et&&(et=Q)}const X=Math.sqrt(et);if(X<12.5){const U=d(D,V),ot=ae.smoothstep(U.dist,a+6,a+14),Q=1-ae.smoothstep(X,4.8,12.5);H-=1.85*Q*ot}}else{const et=Math.hypot((D-pt)/1.35,(V-Wt)/.85);if(et<28){const X=d(D,V),U=ae.smoothstep(X.dist,a+5,a+13),ot=1-ae.smoothstep(et,16,28);H-=1.75*ot*U}}return H},Nt=820,Mt=260,zt=new In(Nt,Nt,Mt,Mt);zt.rotateX(-Math.PI/2),zt.translate(-60,0,-160);const qt=zt.attributes.position;for(let D=0;D<qt.count;D++){const V=qt.getX(D),H=qt.getZ(D);qt.setY(D,ut(V,H))}zt.computeVertexNormals();const Yt=zt.attributes.normal,se=new Float32Array(qt.count*3),it=new vt;for(let D=0;D<qt.count;D++){const V=qt.getY(D),H=Yt.getY(D);H<.74?it.setHex(i.groundColors.cliff):H<.84?it.setHex(i.groundColors.cliff).lerp(new vt(i.groundColors.mid),.45):V>42?it.setHex(i.groundColors.high):V>16?it.setHex(i.groundColors.mid):it.setHex(i.groundColors.low),se[D*3]=it.r,se[D*3+1]=it.g,se[D*3+2]=it.b}zt.setAttribute("color",new Be(se,3));const mt=new ct({vertexColors:!0,bumpMap:P,bumpScale:.08,roughness:.94,metalness:0,envMapIntensity:.18}),I=new F(zt,mt);I.receiveShadow=!0,t.add(I);const Bt=new ct({color:i.biome==="desert"?i.groundColors.mid:i.groundColors.cliff,roughness:.92,flatShading:i.biome!=="desert",envMapIntensity:.2}),gt=new ct({color:i.groundColors.high,roughness:.88,flatShading:i.biome!=="desert",envMapIntensity:.2}),It=i.biome==="desert"?10:i.biome==="steppe"?8:6,St=i.biome==="desert"?.36:i.biome==="steppe"?.55:i.biome==="taiga"?.78:1.05;for(let D=0;D<28;D++){const V=D/28*Math.PI*2,H=330+D%3*45,et=-60+Math.cos(V)*H,X=-160+Math.sin(V)*H,U=ut(et,X)-10,ot=(75+D*17%65)*St,Q=(48+D*13%30)*(i.biome==="desert"||i.biome==="steppe"?1.45:1),xt=new F(new Se(Q,ot,It),Bt);if(xt.position.set(et,U+ot*.45,X),xt.rotation.y=D*.9,t.add(xt),i.hasSnow||i.biome==="canyon"||i.biome==="taiga"){const Ft=new F(new Se(Q*.56,ot*.52,It),gt);Ft.position.set(et,U+ot*.72,X),Ft.rotation.y=D*.9,t.add(Ft)}}const Kt=[],Pt=[],A=[],L=[],K=[],st=(D,V=215)=>{t.add(D),K.push({obj:D,x:D.position.x,z:D.position.z,maxDistSq:V*V})},dt=n.getPointAt(.975),at=n.getTangentAt(.975).normalize(),kt=new T().crossVectors(at,u).normalize(),wt=Kc(),Rt=dt.x+kt.x*11.5,re=dt.z+kt.z*11.5;wt.position.set(Rt,ut(Rt,re),re),wt.scale.set(1.45,1.45,1.45),t.add(wt),A.push({x:Rt,z:re,radius:3,kind:"rock"});const _t=[[-16,-6,.55],[17,-14,-.6],[-20,14,.75]];for(const[D,V,H]of _t){const et=l1(),X=ut(D,V);et.position.set(D,X,V),et.rotation.y=H,t.add(et),A.push({x:D,z:V,radius:3.9,kind:"yurt"});const U=et.userData.chimneyOffset.clone();U.applyAxisAngle(u,H).add(new T(D,X,V)),L.push(U)}const Dt=eh(i),$t=(D,V)=>{switch(D){case"yak":return h1();case"horse":return u1(V);case"camel":return d1();case"reindeer":return f1();case"argali":return p1();case"wolf":return m1();case"roe_deer":return g1()}},Jt=D=>{switch(D){case"wolf":return 3.1;case"roe_deer":return 2.9;case"horse":return 2.4;case"reindeer":return 2.6;case"argali":return 2.1;case"camel":return 1.5;case"yak":return 1.35}},Ut=(D,V,H,et,X,U)=>{const ot=$t(D,U),Q=ut(V,H);ot.position.set(V,Q,H);const xt=Math.atan2(-et,-X);ot.rotation.y=xt,t.add(ot),Kt.push({mesh:ot,kind:D,position:new T(V,Q,H),homePos:new T(V,Q,H),patrolTarget:new T(V+et,Q,H+X),heading:xt,speed:Jt(D),phase:Math.random()*Math.PI*2,state:"walk",stateTimer:2+Math.random()*4,hitVelocity:new T})},he=[[-11,2,4,-8,8145447],[-14,8,-5,-4,2499104],[12,-2,6,-5,11035700],[22,-26,-7,4,13946823],[-26,-24,8,-3,6042649]],jt=[Dt.primary,Dt.secondary,Dt.tertiary];for(let D=0;D<he.length;D++){const[V,H,et,X,U]=he[D],ot=jt[D%jt.length];Ut(ot,V,H,et,X,U)}const pe=[.15,.27,.41,.56,.72,.87],k=[8145447,2499104,11035700,13946823,6042649];for(let D=0;D<pe.length;D++){const V=pe[D],H=n.getPointAt(V),et=n.getTangentAt(V).normalize(),X=new T().crossVectors(et,u).normalize(),U=D%2===0?1:-1,ot=jt[D%jt.length],Q=k[(D+i.seed)%k.length],xt=H.x+X.x*U*3.8,Ft=H.z+X.z*U*3.8;Ut(ot,xt,Ft,-X.x*U*9,-X.z*U*9,Q);const Xt=H.x+X.x*U*7.5+et.x*3,ce=H.z+X.z*U*7.5+et.z*3;Ut(ot,Xt,ce,-X.x*U*8,-X.z*U*8,Q)}const bt=i.biome==="taiga"?[.12,.48,.85]:[.08,.28,.48,.68,.86];for(let D=0;D<bt.length;D++){const V=n.getPointAt(bt[D]),H=V.x+(D%2===0?1:-1)*14,et=V.z-8,X=26+D%3*6,U=22+D%3*4,ot=v1(),Q=ut(H,et)+U;ot.position.set(H+X,Q,et),t.add(ot),Pt.push({mesh:ot,center:new T(H,Q,et),radius:X,altitude:Q,angularSpeed:(D%2===0?1:-1)*(.28+D*.03),angle:D*1.1})}const tt=Math.max(4,Math.round(9/Math.max(.15,i.treeDensity)));for(let D=10;D<r*.88;D+=tt){const V=c[D],H=new T().crossVectors(l[D],u).normalize(),et=D%2===0?1:-1,X=i.biome==="desert"?1:2;for(let U=0;U<X;U++){const ot=a+6.2+U*7+(D*3+U*5)%8,Q=V.x+H.x*et*ot+(D%5-2)*1.4,xt=V.z+H.z*et*ot+((D+U)%5-2)*1.4;if(d(Q,xt).dist<a+4.5)continue;const Xt=w1(i.biome,i.hasSnow,D+U+i.seed);Xt.position.set(Q,ut(Q,xt)-.15,xt);const ce=.85+(D+U*3)%6*.12;Xt.scale.set(ce,ce,ce),Xt.rotation.y=(D+U)*1.1,st(Xt,215),U===0&&i.biome!=="desert"&&A.push({x:Q,z:xt,radius:.75*ce,kind:"tree"})}}const ht=new Lt(.055,.055,1.25,6),Ct=new ct({color:16733440,roughness:.4}),Tt=new Lt(.06,.06,.24,6),ee=new ct({color:16777215,emissive:3355443});for(let D=8;D<r-8;D+=6){const V=l[D-3],H=l[D+3],et=Math.acos(ae.clamp(V.dot(H),-1,1));if(et>.14){const X=c[D],U=l[D],ot=new T().crossVectors(U,u).normalize(),Q=V.x*H.z-V.z*H.x,xt=Q>0?1:-1;if(et>.34&&D%18===0){const Ft=b1(Q>0?"RIGHT":"LEFT");Ft.position.set(X.x+ot.x*xt*(a+1.5),X.y+.05,X.z+ot.z*xt*(a+1.5)),Ft.rotation.y=Math.atan2(-U.x,-U.z),st(Ft,190)}else{const Ft=new Ht,Xt=new F(ht,Ct);Xt.position.y=.62,Xt.castShadow=!0;const ce=new F(Tt,ee);ce.position.y=1.14,Ft.add(Xt,ce),Ft.position.set(X.x+ot.x*xt*(a+1.2),X.y+.08,X.z+ot.z*xt*(a+1.2)),st(Ft,180)}}}const we=i.biome==="desert"?18:i.biome==="canyon"?6:9;for(let D=14;D<r-10;D+=we){const V=c[D],H=new T().crossVectors(l[D],u).normalize(),et=D%2===0?1:-1,X=a+5.2+D%5*2.2,U=V.x+H.x*et*X,ot=V.z+H.z*et*X;if(d(U,ot).dist<a+4)continue;const xt=ut(U,ot),{group:Ft,radius:Xt}=jc(D+i.seed,i.biome,i.hasSnow);Ft.position.set(U,xt-.1,ot),st(Ft,220),A.push({x:U,z:ot,radius:Xt,kind:"rock"})}if(i.hasSnow)for(let D=Math.floor(r*.68);D<r-12;D+=14){const V=c[D],H=new T().crossVectors(l[D],u).normalize(),et=D%2===0?-1:1,X=a+5.8+D%4*2.5,U=V.x+H.x*et*X,ot=V.z+H.z*et*X;if(d(U,ot).dist<a+4.2)continue;const xt=_1(),Ft=1.6+D%5*.45;xt.scale.set(Ft,Ft*1.1,Ft),xt.position.set(U,ut(U,ot)+Ft*.35,ot),xt.rotation.y=D*.8,st(xt,240),A.push({x:U,z:ot,radius:Ft*.8,kind:"rock"})}const de=(()=>{const D=document.createElement("canvas");D.width=256,D.height=256;const V=D.getContext("2d"),H=i.biome==="desert"?"#0ea5e9":i.biome==="taiga"?"#0d6e66":"#0b74a8";V.fillStyle=H,V.fillRect(0,0,256,256);const et=V.createLinearGradient(0,0,34,0);et.addColorStop(0,"rgba(224, 244, 255, 0.55)"),et.addColorStop(1,"rgba(224, 244, 255, 0)"),V.fillStyle=et,V.fillRect(0,0,34,256);const X=V.createLinearGradient(222,0,256,0);X.addColorStop(0,"rgba(224, 244, 255, 0)"),X.addColorStop(1,"rgba(224, 244, 255, 0.55)"),V.fillStyle=X,V.fillRect(222,0,34,256);for(let ot=0;ot<65;ot++){const Q=20+ot*53%216,xt=ot*37%256,Ft=18+ot%4*14;V.strokeStyle=ot%3===0?"rgba(210, 242, 255, 0.28)":"rgba(6, 55, 78, 0.22)",V.lineWidth=1.5+ot%3,V.beginPath(),V.moveTo(Q,xt),V.quadraticCurveTo(Q+Math.sin(ot)*5,xt+Ft*.5,Q,xt+Ft),V.stroke()}const U=new Qe(D);return U.wrapS=Tn,U.wrapT=Ke,U.repeat.set(1,7),U.colorSpace=Ce,U})(),qe=new En({map:de,roughness:.16,metalness:.08,clearcoat:.9,clearcoatRoughness:.1,transparent:!0,opacity:.86}),$e=(D,V)=>{const H=[],et=[],X=[];for(let Q=0;Q<D.length;Q++){const xt=D[Q],Ft=D[Math.min(Q+1,D.length-1)],Xt=D[Math.max(Q-1,0)],ce=Ft.x-Xt.x,ne=Ft.z-Xt.z,fe=Math.hypot(ce,ne)||1,me=-ne/fe,be=ce/fe;H.push(xt.x-me*V,xt.y,xt.z-be*V),H.push(xt.x+me*V,xt.y,xt.z+be*V);const Re=Q/(D.length-1);if(et.push(0,Re),et.push(1,Re),Q<D.length-1){const Le=Q*2;X.push(Le,Le+2,Le+1),X.push(Le+1,Le+2,Le+3)}}const U=new Te;U.setAttribute("position",new le(H,3)),U.setAttribute("uv",new le(et,2)),U.setIndex(X),U.computeVertexNormals();const ot=new F(U,qe);ot.receiveShadow=!0,t.add(ot)};if(C.waterKind==="river_crossing"){const D=[];for(let et=0;et<=36;et++){const X=-54+et/36*108,U=Math.sin(X*.08)*3.5,ot=G.x+J.x*X+q.x*U,Q=G.z+J.z*X+q.z*U,xt=nt(ot,Q),Ft=Math.max(0,1-Math.abs(X)/14),Xt=Math.min(xt-.85,G.y-.95*Ft-.75*(1-Ft));if(D.push({x:ot,y:Xt,z:Q}),et%4===0&&Math.abs(X)>9)for(const ce of[-1,1]){const ne=ot+q.x*ce*6.8,fe=Q+q.z*ce*6.8,{group:me}=jc(et*7+ce,i.biome,i.hasSnow);me.scale.setScalar(.55),me.position.set(ne,ut(ne,fe)-.08,fe),t.add(me)}}$e(D,5.4);const H=E1(o+.7,17.5);H.position.set(G.x,G.y+.04,G.z),H.rotation.y=Math.atan2(-q.x,-q.z),t.add(H)}else if(C.waterKind==="river_valley"||C.waterKind==="confluence"){const D=[];for(let V=0;V<Y.length;V++){const H=Y[V],et=nt(H.x,H.z);D.push({x:H.x,y:Math.min(et-.72,H.y-.85),z:H.z})}if($e(D,6),C.waterKind==="confluence"){const V=[];for(let H=0;H<12;H++){const et=D[Math.min(H+8,D.length-1)],X=(11-H)/11,U=et.x+28*X,ot=et.z-18*X,Q=nt(U,ot);V.push({x:U,y:Math.min(Q-.7,et.y+X*.6),z:ot})}$e(V,4.8)}}else{const V=nt(pt,Wt)-.75,H=new Ir(22,32);H.rotateX(-Math.PI/2);const et=new F(H,qe);et.scale.set(1.32,1,.84),et.position.set(pt,V,Wt),et.receiveShadow=!0,t.add(et)}const rs=W?.48:.62,os=n.getPointAt(rs),rn=n.getTangentAt(rs).normalize(),pi=new T().crossVectors(rn,u).normalize(),as=C.landmarkKind==="por_bazhyn"?32:W?11.5:16.5,mi=os.x+pi.x*as,Un=os.z+pi.z*as,{group:gi,radius:vi}=T1(C.landmarkKind);if(gi.position.set(mi,ut(mi,Un)+(C.landmarkKind==="por_bazhyn"?.5:0),Un),gi.rotation.y=Math.atan2(-rn.x,-rn.z),t.add(gi),A.push({x:mi,z:Un,radius:vi,kind:"rock"}),W)for(let D=0;D<18;D++){const V=.07+D/17*.8,H=n.getPointAt(V),et=n.getTangentAt(V).normalize(),X=new T().crossVectors(et,u).normalize(),U=Math.atan2(-et.x,-et.z),ot=H.x-X.x*(a+13.5+D%2*2.5),Q=H.z-X.z*(a+13.5+D%2*2.5),xt=C1(D);xt.position.set(ot,ut(ot,Q),Q),xt.rotation.y=U,t.add(xt),A.push({x:ot,z:Q,radius:5.8,kind:"rock"});const Ft=el(),Xt=H.x-X.x*(a+3.2),ce=H.z-X.z*(a+3.2);if(Ft.position.set(Xt,ut(Xt,ce),ce),Ft.rotation.y=U-Math.PI*.5,t.add(Ft),V<.76){const ne=H.x+X.x*(a+5.2),fe=H.z+X.z*(a+5.2),me=R1(13);me.position.set(ne,ut(ne,fe),fe),me.rotation.y=U,t.add(me);const be=el(),Re=H.x+X.x*(a+4.4),Le=H.z+X.z*(a+4.4);be.position.set(Re,ut(Re,Le),Le),be.rotation.y=U+Math.PI*.5,t.add(be)}}const _i=[],Nn=(D,V,H,et,X,U,ot)=>{const Q=n.getPointAt(D),xt=n.getTangentAt(D).normalize(),Ft=new T().crossVectors(xt,u).normalize(),Xt=Q.x+Ft.x*V*H,ce=Q.z+Ft.z*V*H,ne=ut(Xt,ce);U.position.set(Xt,ne,ce),U.rotation.y=Math.atan2(-xt.x,-xt.z)+(V<0?Math.PI*.5:-Math.PI*.5),t.add(U),_i.push({kind:et,name:X,mesh:U,position:new T(Xt,ne,ce),radius:ot,collected:!1})};Nn(.24,1,a+6,"azs","АЗС «Тыва-Нефть»",Qc(),11.5),Nn(.68,-1,a+6,"azs","АЗС Перевал",Qc(),11.5),Nn(.12,-1,a+5.2,"boost_shop","Автолавка ⚡ Нитро",tl(),10.5),Nn(.51,1,a+5.5,"boost_shop","Пункт Ускорения ⚡",tl(),10.5),Nn(.79,1,a+5.5,"ovaa_shrine","Священный Оваа",Kc(),10.5);for(const[D,V]of[[.18,2.2],[.34,-2.5],[.47,8.5],[.6,-2.2],[.75,9],[.88,-2]]){const H=n.getPointAt(D),et=n.getTangentAt(D).normalize(),X=new T().crossVectors(et,u).normalize(),U=H.x+X.x*V,ot=H.z+X.z*V,Q=ut(U,ot),xt=A1();xt.position.set(U,Q,ot),t.add(xt),_i.push({kind:"canister",name:"Канистра (+35% бензина)",mesh:xt,position:new T(U,Q,ot),radius:3.2,collected:!1})}const Ds=(D,V,H,et=!1)=>{const X=document.createElement("canvas");X.width=512,X.height=96;const U=X.getContext("2d");if(U.fillStyle=V,U.fillRect(0,0,512,96),et){for(let Q=0;Q<512;Q+=24)for(let xt=0;xt<96;xt+=24)(Q/24+xt/24)%2===0&&(U.fillStyle="#0f172a",U.fillRect(Q,xt,24,24));U.fillStyle="rgba(15, 23, 42, 0.85)",U.fillRect(80,16,352,64)}U.fillStyle=H,U.font="bold 26px sans-serif",U.textAlign="center",U.textBaseline="middle",U.fillText(D,256,50);const ot=new Qe(X);return ot.colorSpace=Ce,ot},Us=(D,V)=>{const H=new ct({color:D,roughness:.45,metalness:.3}),et=new ct({color:1976635,roughness:.5,metalness:.4}),X=new ct({map:V,roughness:.35}),U=new F(new Lt(.18,.24,4.8,10),H);U.position.set(-5.1,2.4,0),U.castShadow=!0;const ot=U.clone();ot.position.x=5.1;const Q=new F(new j(10.8,1.05,.36),[et,et,et,et,X,X]);Q.position.set(0,4.35,0),Q.castShadow=!0;const xt=new Ht;return xt.add(U,ot,Q),xt},kr=n.getPointAt(.03),w=n.getTangentAt(.03).normalize(),B=Us(10365483,Ds(`${i.nameTyv.toUpperCase()} • СТАРТ`,"#9e2a2b","#ffd700"));B.position.copy(kr),B.rotation.y=Math.atan2(-w.x,-w.z),t.add(B);const $=n.getPointAt(.975),Z=n.getTangentAt(.975).normalize(),O=Us(2042167,Ds(`${i.nameTyv.toUpperCase()} • ЭРТТИ!`,"#f8fafc","#38bdf8",!0));O.position.copy($),O.rotation.y=Math.atan2(-Z.x,-Z.z),t.add(O);const yt=(D,V)=>{const H=d(D,V),et=H.dist<=a?H.roadY:ut(D,V),X=H.cx-D,U=H.cz-V,ot=Math.sqrt(X*X+U*U)||1;return{height:et,normal:H.normal,distFromRoad:H.dist,roadHalfWidth:a,pushX:X/ot,pushZ:U/ot}},At=D=>d(D.x,D.z).t,Ot=D=>{const V=Math.min(Math.floor(D*r),r-1),H=Math.min(V+14,r-1),et=Math.min(V+28,r-1),X=l[V],U=l[H],ot=l[et],Q=X.x*U.z-X.z*U.x,xt=ae.clamp(X.x*U.x+X.z*U.z,-1,1),Ft=Math.acos(xt),Xt=X.x*ot.z-X.z*ot.x,ce=ae.clamp(X.x*ot.x+X.z*ot.z,-1,1),ne=Math.acos(ce),fe=Math.max(Ft,ne*.75),me=(Ft>.08?Q:Xt)>0?"RIGHT":"LEFT";return D>.93?{icon:"🏁",text:"ФИНИШ • ПЕРЕВАЛ ОВАА!",severity:"info"}:D>.56&&D<.67?{icon:"🏛️",text:C.landmarkName.toUpperCase(),severity:"info"}:C.waterKind==="river_crossing"&&D>.37&&D<.45?{icon:"🌉",text:`МОСТ • ${C.waterName.toUpperCase()}`,severity:"warn"}:fe>.85?me==="LEFT"?{icon:"⚠️",text:"ШПИЛЬКА ВЛЕВО!",severity:"danger"}:{icon:"⚠️",text:"ШПИЛЬКА ВПРАВО!",severity:"danger"}:fe>.42?me==="LEFT"?{icon:"◀️",text:"КРУТОЙ ЛЕВЫЙ",severity:"warn"}:{icon:"▶️",text:"КРУТОЙ ПРАВЫЙ",severity:"warn"}:fe>.16?me==="LEFT"?{icon:"↖️",text:"ПЛАВНЫЙ ЛЕВЫЙ",severity:"info"}:{icon:"↗️",text:"ПЛАВНЫЙ ПРАВЫЙ",severity:"info"}:{icon:"⬆️",text:"ПРЯМАЯ • ПОЛНЫЙ ГАЗ",severity:"info"}},Gt=c.filter((D,V)=>V%5===0).map(D=>({x:D.x,z:D.z})),Zt=n.getPointAt(.01),Qt=n.getTangentAt(.01).normalize(),Vt=Math.atan2(-Qt.x,-Qt.z);return{sceneGroup:t,startPosition:new T(Zt.x,Zt.y+.35,Zt.z),startYaw:Vt,surfaceSampler:yt,terrainHeightAt:ut,checkpoints:e,minimapPoints:Gt,trackLength:s,animatedOvaa:wt,animals:Kt,eagles:Pt,obstacles:A,chimneyPositions:L,servicePoints:_i,cullableProps:K,waterTex:de,getClosestProgress:At,getPaceNote:Ot}}class W1{group=new Ht;spriteParticles=[];chipParticles=[];maxSprites=200;maxChips=90;puffTex;chipGeo;gravelChipMat;snowChipMat;blizzardPoints;blizzardMat;blizzardCount=1200;blizzardCoords;weatherMode="snow";weatherWindX=-2.5;weatherFallSpeed=5.5;constructor(){this.puffTex=this.createPuffTexture(),this.chipGeo=new li(.055,0),this.gravelChipMat=new ct({color:3357768,roughness:.9}),this.snowChipMat=new Dn({color:15857663,transparent:!0,opacity:.85});const t=new Te;this.blizzardCoords=new Float32Array(this.blizzardCount*3);for(let n=0;n<this.blizzardCount*3;n+=3)this.blizzardCoords[n]=(Math.random()-.5)*120,this.blizzardCoords[n+1]=Math.random()*45,this.blizzardCoords[n+2]=(Math.random()-.5)*120;t.setAttribute("position",new Be(this.blizzardCoords,3));const e=this.createSnowflakeTexture();this.blizzardMat=new Vl({color:16777215,map:e,size:.55,transparent:!0,opacity:.72,depthWrite:!1}),this.blizzardPoints=new ym(t,this.blizzardMat),this.group.add(this.blizzardPoints)}setBlizzardEnabled(t){this.setWeatherMode(t?"snow":"none",-2.5)}setWeatherMode(t,e=-2.5){this.weatherMode=t,this.weatherWindX=e,this.blizzardPoints.visible=t!=="none",t==="snow"?(this.blizzardMat.color.setHex(16777215),this.blizzardMat.size=.58,this.blizzardMat.opacity=.78,this.weatherFallSpeed=6.2):t==="rain"?(this.blizzardMat.color.setHex(13362943),this.blizzardMat.size=.36,this.blizzardMat.opacity=.62,this.weatherFallSpeed=24):t==="sand"&&(this.blizzardMat.color.setHex(15454358),this.blizzardMat.size=.42,this.blizzardMat.opacity=.52,this.weatherFallSpeed=2.6)}createSnowflakeTexture(){const t=document.createElement("canvas");t.width=32,t.height=32;const e=t.getContext("2d"),n=e.createRadialGradient(16,16,1,16,16,15);return n.addColorStop(0,"rgba(255, 255, 255, 1)"),n.addColorStop(.5,"rgba(240, 248, 255, 0.75)"),n.addColorStop(1,"rgba(240, 248, 255, 0)"),e.fillStyle=n,e.fillRect(0,0,32,32),new Qe(t)}createPuffTexture(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,4,32,32,31);n.addColorStop(0,"rgba(255, 255, 255, 0.95)"),n.addColorStop(.45,"rgba(240, 246, 255, 0.55)"),n.addColorStop(1,"rgba(230, 240, 255, 0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new Qe(t);return s.colorSpace=Ce,s}spawnSprite(t,e,n,s,r,o,a,c,l){if(this.spriteParticles.length>=this.maxSprites){const d=this.spriteParticles.shift();d&&(this.group.remove(d.sprite),d.sprite.material.dispose())}const h=new Ol({map:this.puffTex,color:n,transparent:!0,opacity:o,depthWrite:!1}),u=new xm(h);u.position.copy(t),u.scale.set(s,s,1),this.group.add(u),this.spriteParticles.push({sprite:u,velocity:e,life:0,maxLife:a,startScale:s,endScale:r,startOpacity:o,gravity:c,drag:l})}spawnChip(t,e,n){if(this.chipParticles.length>=this.maxChips){const o=this.chipParticles.shift();o&&this.group.remove(o.mesh)}const s=new F(this.chipGeo,n?this.snowChipMat:this.gravelChipMat);s.position.copy(t);const r=.65+Math.random()*.75;s.scale.set(r,r,r),this.group.add(s),this.chipParticles.push({mesh:s,velocity:e,life:0,maxLife:.38+Math.random()*.25})}spawnTireRoost(t,e,n,s,r,o=16120575){const a=e.length(),c=n.clone().multiplyScalar(-1),l=o>=14739696,h=r>.7?2:1;for(let u=0;u<h;u++){const d=t.clone().add(new T((Math.random()-.5)*.28,.08+Math.random()*.1,(Math.random()-.5)*.28)),f=1.6+Math.min(a*.25,5),g=c.clone().multiplyScalar(f*(.7+Math.random()*.5)).add(new T((Math.random()-.5)*1.4,.55+Math.random()*1.15,(Math.random()-.5)*1.4)),v=s?o:new vt(o).lerp(new vt(9741240),.35).getHex(),m=s?.52:.42,p=s?2.15:1.75,y=s?.52:.36;this.spawnSprite(d,g,v,m,p,y*ae.clamp(r,.45,1),.65+Math.random()*.4,-.35,2.6)}if(Math.random()<.65*r){const u=c.clone().multiplyScalar(2.8+Math.min(a*.3,6.5)).add(new T((Math.random()-.5)*2.2,1.6+Math.random()*2.2,(Math.random()-.5)*2.2));this.spawnChip(t.clone().add(new T(0,.08,0)),u,s&&l)}}spawnNitroFlame(t,e){const n=e.clone().multiplyScalar(-1),s=[3718648,6333946,16498468,16347926];for(let r=0;r<2;r++){const o=s[Math.floor(Math.random()*s.length)],a=n.clone().multiplyScalar(4.5+Math.random()*3).add(new T((Math.random()-.5)*.6,.25+Math.random()*.4,(Math.random()-.5)*.6));this.spawnSprite(t.clone(),a,o,.34,.75,.82,.22,0,4)}}spawnBackfire(t){for(let e=0;e<3;e++){const n=new T((Math.random()-.5)*1.4,.4+Math.random()*.8,(Math.random()-.5)*1.4);this.spawnSprite(t.clone(),n,16747546,.28,.65,.9,.2,0,3)}}spawnSmoke(t,e=!1){const n=new T(-.6+(Math.random()-.5)*.4,e?1.4+Math.random()*.8:1.1+Math.random()*.6,(Math.random()-.5)*.4);this.spawnSprite(t.clone(),n,e?3359061:14870768,e?.35:.45,e?1.55:2.1,e?.55:.26,e?.9:1.8,-.15,1.1)}update(t,e){for(let n=this.spriteParticles.length-1;n>=0;n--){const s=this.spriteParticles[n];if(s.life+=t,s.life>=s.maxLife){this.group.remove(s.sprite),s.sprite.material.dispose(),this.spriteParticles.splice(n,1);continue}const r=Math.exp(-s.drag*t);s.velocity.multiplyScalar(r),s.velocity.y-=s.gravity*t,s.sprite.position.addScaledVector(s.velocity,t);const o=s.life/s.maxLife,a=s.startScale+(s.endScale-s.startScale)*Math.sqrt(o);s.sprite.scale.set(a,a,1),s.sprite.material.opacity=s.startOpacity*(1-o)*(1-o)}for(let n=this.chipParticles.length-1;n>=0;n--){const s=this.chipParticles[n];if(s.life+=t,s.life>=s.maxLife){this.group.remove(s.mesh),this.chipParticles.splice(n,1);continue}s.mesh.position.addScaledVector(s.velocity,t),s.velocity.y-=9.5*t}if(this.weatherMode!=="none"){const n=this.blizzardPoints.geometry.attributes.position.array;for(let s=0;s<this.blizzardCount*3;s+=3){const r=this.weatherMode==="rain"?0:Math.sin(n[s+1]*.14)*1.2;n[s]+=(this.weatherWindX+r)*t,n[s+1]-=this.weatherFallSpeed*t,this.weatherMode==="sand"&&(n[s+2]+=Math.cos(n[s]*.08)*1.5*t),n[s+1]<e.y-4&&(n[s+1]=e.y+35+Math.random()*5,n[s]=e.x+(Math.random()-.5)*110,n[s+2]=e.z+(Math.random()-.5)*110)}this.blizzardPoints.geometry.attributes.position.needsUpdate=!0}}}class X1{group=new Ht;maxMarks=420;marks=[];cursor=0;lastLeftPos=null;lastRightPos=null;mat;geo;constructor(){this.geo=new In(.32,.95),this.geo.rotateX(-Math.PI/2),this.mat=new Dn({color:3886435,transparent:!0,opacity:.38,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let t=0;t<this.maxMarks;t++){const e=new F(this.geo,this.mat);e.visible=!1,this.marks.push(e),this.group.add(e)}}reset(){for(const t of this.marks)t.visible=!1;this.cursor=0,this.lastLeftPos=null,this.lastRightPos=null}emit(t,e,n,s,r){if(!r){this.lastLeftPos=null,this.lastRightPos=null;return}(!this.lastLeftPos||this.lastLeftPos.distanceToSquared(t)>.55)&&(this.placeMark(t.x,s+.08,t.z,n),this.lastLeftPos=t.clone()),(!this.lastRightPos||this.lastRightPos.distanceToSquared(e)>.55)&&(this.placeMark(e.x,s+.08,e.z,n),this.lastRightPos=e.clone())}placeMark(t,e,n,s){const r=this.marks[this.cursor];r.position.set(t,e,n),r.rotation.set(0,s,0),r.visible=!0,this.cursor=(this.cursor+1)%this.maxMarks}}class q1{ctx=null;isMuted=!1;engineGain=null;osc1=null;osc2=null;filter=null;screechGain=null;screechSource=null;ambientGain=null;lastAnimalSoundAt={};init(){if(!this.ctx)try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.setupEngineSynth(),this.setupTireScreech(),this.setupKhoomeiDrone()}catch(t){console.warn("AudioContext not supported:",t)}}setupEngineSynth(){this.ctx&&(this.engineGain=this.ctx.createGain(),this.engineGain.gain.setValueAtTime(.08,this.ctx.currentTime),this.filter=this.ctx.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.setValueAtTime(450,this.ctx.currentTime),this.osc1=this.ctx.createOscillator(),this.osc1.type="sawtooth",this.osc1.frequency.setValueAtTime(55,this.ctx.currentTime),this.osc2=this.ctx.createOscillator(),this.osc2.type="triangle",this.osc2.frequency.setValueAtTime(27.5,this.ctx.currentTime),this.osc1.connect(this.filter),this.osc2.connect(this.filter),this.filter.connect(this.engineGain),this.engineGain.connect(this.ctx.destination),this.osc1.start(),this.osc2.start())}setupTireScreech(){if(!this.ctx)return;const t=this.ctx.sampleRate*2,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let r=0;r<t;r++)n[r]=Math.random()*2-1;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1200,this.ctx.currentTime),s.Q.setValueAtTime(3.5,this.ctx.currentTime),this.screechGain=this.ctx.createGain(),this.screechGain.gain.setValueAtTime(0,this.ctx.currentTime),this.screechSource=this.ctx.createBufferSource(),this.screechSource.buffer=e,this.screechSource.loop=!0,this.screechSource.connect(s),s.connect(this.screechGain),this.screechGain.connect(this.ctx.destination),this.screechSource.start()}setupKhoomeiDrone(){if(!this.ctx)return;this.ambientGain=this.ctx.createGain(),this.ambientGain.gain.setValueAtTime(.025,this.ctx.currentTime);const t=this.ctx.createOscillator();t.type="sawtooth",t.frequency.setValueAtTime(65.41,this.ctx.currentTime);const e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(65.41*6,this.ctx.currentTime);const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(392,this.ctx.currentTime),n.Q.setValueAtTime(6,this.ctx.currentTime),t.connect(n),e.connect(n),n.connect(this.ambientGain),this.ambientGain.connect(this.ctx.destination),t.start(),e.start()}updateEngine(t,e,n=!1){if(!this.ctx||!this.osc1||!this.osc2||!this.filter||!this.engineGain)return;this.ctx.state==="suspended"&&this.ctx.resume();const s=n?38:0,r=45+t*180+s,o=this.ctx.currentTime;this.osc1.frequency.setTargetAtTime(r,o,.05),this.osc2.frequency.setTargetAtTime(r*.5,o,.05);const a=350+t*1400+(e>0?400:0)+(n?700:0);this.filter.frequency.setTargetAtTime(a,o,.05);const c=.04+t*.06+(e>0?.04:0)+(n?.04:0);this.engineGain.gain.setTargetAtTime(this.isMuted?0:c,o,.05)}updateTireSlip(t){if(!this.ctx||!this.screechGain)return;const e=this.ctx.currentTime,n=t>.25?Math.min((t-.25)*.25,.12):0;this.screechGain.gain.setTargetAtTime(this.isMuted?0:n,e,.08)}playPop(){if(!this.ctx||this.isMuted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(30,t+.12),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.12),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.12)}playCrash(t=1){if(!this.ctx||this.isMuted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(110,e),n.frequency.exponentialRampToValueAtTime(24,e+.28),s.gain.setValueAtTime(Math.min(.45*t,.55),e),s.gain.exponentialRampToValueAtTime(.001,e+.3),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.3);const r=Math.floor(this.ctx.sampleRate*.24),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),a=o.getChannelData(0);for(let u=0;u<r;u++)a[u]=(Math.random()*2-1)*(1-u/r);const c=this.ctx.createBufferSource();c.buffer=o;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(750,e);const h=this.ctx.createGain();h.gain.setValueAtTime(Math.min(.32*t,.4),e),h.gain.exponentialRampToValueAtTime(.001,e+.24),c.connect(l),l.connect(h),h.connect(this.ctx.destination),c.start(e)}playAnimalVoice(t,e=0,n=15){if(!this.ctx||this.isMuted||this.ctx.state!=="running")return;const s=this.ctx.currentTime,r=t==="wolf"||t==="eagle"?6.5:4.2;if(s-(this.lastAnimalSoundAt[t]??-99)<r)return;this.lastAnimalSoundAt[t]=s;const o=Math.max(.08,Math.min(1,1-n/58)),a=this.ctx.createStereoPanner();a.pan.setValueAtTime(Math.max(-.9,Math.min(.9,e)),s),a.connect(this.ctx.destination);const c=this.ctx.createGain();if(c.connect(a),t==="wolf"){const l=this.ctx.createOscillator(),h=this.ctx.createOscillator(),u=this.ctx.createGain(),d=this.ctx.createBiquadFilter();l.type="triangle",l.frequency.setValueAtTime(240,s),l.frequency.exponentialRampToValueAtTime(380,s+.35),l.frequency.exponentialRampToValueAtTime(310,s+1.15),l.frequency.exponentialRampToValueAtTime(210,s+1.55),h.frequency.setValueAtTime(5.2,s),u.gain.setValueAtTime(9,s),h.connect(u),u.connect(l.frequency),d.type="bandpass",d.frequency.setValueAtTime(580,s),d.Q.setValueAtTime(2.6,s),c.gain.setValueAtTime(.001,s),c.gain.linearRampToValueAtTime(.16*o,s+.28),c.gain.exponentialRampToValueAtTime(.001,s+1.6),l.connect(d),d.connect(c),l.start(s),h.start(s),l.stop(s+1.62),h.stop(s+1.62)}else if(t==="eagle"){const l=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter();l.type="sawtooth",l.frequency.setValueAtTime(1950,s),l.frequency.exponentialRampToValueAtTime(1150,s+.42),h.type="bandpass",h.frequency.setValueAtTime(1750,s),h.Q.setValueAtTime(4,s),c.gain.setValueAtTime(.001,s),c.gain.linearRampToValueAtTime(.11*o,s+.04),c.gain.exponentialRampToValueAtTime(.001,s+.45),l.connect(h),h.connect(c),l.start(s),l.stop(s+.47)}else if(t==="horse"){const l=this.ctx.createOscillator(),h=this.ctx.createOscillator(),u=this.ctx.createGain(),d=this.ctx.createBiquadFilter();l.type="sawtooth",l.frequency.setValueAtTime(520,s),l.frequency.exponentialRampToValueAtTime(760,s+.14),l.frequency.exponentialRampToValueAtTime(340,s+.65),h.frequency.setValueAtTime(17,s),u.gain.setValueAtTime(42,s),h.connect(u),u.connect(l.frequency),d.type="bandpass",d.frequency.setValueAtTime(980,s),d.Q.setValueAtTime(2.2,s),c.gain.setValueAtTime(.001,s),c.gain.linearRampToValueAtTime(.13*o,s+.05),c.gain.exponentialRampToValueAtTime(.001,s+.68),l.connect(d),d.connect(c),l.start(s),h.start(s),l.stop(s+.7),h.stop(s+.7)}else if(t==="yak"||t==="camel"){const l=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter();l.type="sawtooth",l.frequency.setValueAtTime(t==="yak"?92:108,s),l.frequency.exponentialRampToValueAtTime(t==="yak"?68:82,s+.45),h.type="lowpass",h.frequency.setValueAtTime(360,s),c.gain.setValueAtTime(.001,s),c.gain.linearRampToValueAtTime(.16*o,s+.06),c.gain.exponentialRampToValueAtTime(.001,s+.48),l.connect(h),h.connect(c),l.start(s),l.stop(s+.5)}else{const l=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter();l.type="triangle",l.frequency.setValueAtTime(t==="roe_deer"?420:280,s),l.frequency.exponentialRampToValueAtTime(160,s+.22),h.type="bandpass",h.frequency.setValueAtTime(650,s),h.Q.setValueAtTime(1.8,s),c.gain.setValueAtTime(.001,s),c.gain.linearRampToValueAtTime(.14*o,s+.02),c.gain.exponentialRampToValueAtTime(.001,s+.24),l.connect(h),h.connect(c),l.start(s),l.stop(s+.25)}}pauseEngine(){if(!this.ctx)return;const t=this.ctx.currentTime;this.engineGain&&this.engineGain.gain.setTargetAtTime(0,t,.06),this.screechGain&&this.screechGain.gain.setTargetAtTime(0,t,.04),this.osc1&&this.osc1.frequency.setTargetAtTime(42,t,.08),this.osc2&&this.osc2.frequency.setTargetAtTime(21,t,.08)}toggleMute(){if(this.isMuted=!this.isMuted,this.ctx){const t=this.ctx.currentTime;this.ambientGain&&this.ambientGain.gain.setTargetAtTime(this.isMuted?0:.025,t,.04),this.engineGain&&this.isMuted&&this.engineGain.gain.setTargetAtTime(0,t,.04),this.screechGain&&this.isMuted&&this.screechGain.gain.setTargetAtTime(0,t,.04),this.isMuted&&this.ctx.state==="running"?this.ctx.suspend().catch(()=>{}):!this.isMuted&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}return this.isMuted}}const nl="tuva_rally_mongun_best_sec",Y1='<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',K1='<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';class $1{constructor(t,e,n,s,r,o,a,c,l,h,u){this.onStartGame=t,this.onResetGame=e,this.onCycleCamera=n,this.onSelectCar=s,this.onOpenGarage=r,this.onToggleMute=o,this.onRerollWeather=a,this.onQuickSelectKozhuun=c,this.onBuyBoostUpgrade=l,this.onStationRefuel=h,this.onStationBoostRefill=u,this.minimapCanvas&&(this.minimapCtx=this.minimapCanvas.getContext("2d")),this.overlayRouteCanvas&&(this.overlayRouteCtx=this.overlayRouteCanvas.getContext("2d")),this.fullMapCanvas&&(this.fullMapCtx=this.fullMapCanvas.getContext("2d")),this.bindKeyboard(),this.bindTouch(),this.btnAutoGas?.classList.toggle("is-active",this.autoGas),this.btnAutoGas?.addEventListener("click",()=>{this.autoGas=!this.autoGas,this.btnAutoGas?.classList.toggle("is-active",this.autoGas),this.inputs.throttle=this.autoGas&&!this.touchBrakeHeld||this.manualThrottle?1:0,this.showToast(this.autoGas?"⚡ Авто-газ ВКЛ (рули и жми Дрифт/Тормоз!)":"⚡ Авто-газ ВЫКЛ")}),this.buyBoostUpgradeBtn?.addEventListener("click",()=>this.onBuyBoostUpgrade?.()),this.btnStationFuel?.addEventListener("click",()=>this.onStationRefuel?.()),this.btnStationBoost?.addEventListener("click",()=>this.onStationBoostRefill?.()),this.bindToolbar(),this.bindOverlay(),this.initCarSelector(),this.refreshBestTimeDisplay(),document.body.classList.add("overlay-open")}timerEl=document.getElementById("hud-timer");progressBarEl=document.getElementById("hud-progress-bar");driftScoreEl=document.getElementById("hud-drift-score");driftMultEl=document.getElementById("hud-drift-mult");speedEl=document.getElementById("hud-speed");gearEl=document.getElementById("hud-gear");rpmBarEl=document.getElementById("hud-rpm-bar");boostBarEl=document.getElementById("hud-boost-bar");boostBadgeEl=document.getElementById("hud-boost-badge");rublesEl=document.getElementById("hud-rubles");overlayRublesEl=document.getElementById("overlay-rubles");buyBoostUpgradeBtn=document.getElementById("btn-buy-boost-upgrade");toastEl=document.getElementById("hud-toast");toastTimer=null;stationPromptEl=document.getElementById("hud-station-prompt");stationTitleEl=document.getElementById("station-title");btnStationFuel=document.getElementById("btn-station-fuel");btnStationBoost=document.getElementById("btn-station-boost");paceNoteEl=document.getElementById("hud-pacenote");paceIconEl=document.getElementById("hud-pacenote-icon");paceTextEl=document.getElementById("hud-pacenote-text");camBadgeEl=document.getElementById("hud-camera-mode");vehicleTagEl=document.getElementById("hud-vehicle-tag");altitudeEl=document.getElementById("hud-altitude");bestTimeEl=document.getElementById("hud-best-time");healthTextEl=document.getElementById("hud-health-text");healthBarEl=document.getElementById("hud-health-bar");damageFlashTimeout=null;minimapCanvas=document.getElementById("hud-minimap");minimapCtx=null;overlayRouteCanvas=document.getElementById("overlay-route-canvas");overlayRouteCtx=null;fullMapCanvas=document.getElementById("full-map-canvas");fullMapCtx=null;mapModal=document.getElementById("map-modal");tabTuvaBtn=document.getElementById("tab-tuva-map");tabStageBtn=document.getElementById("tab-stage-map");paneTuva=document.getElementById("pane-tuva-map");paneStage=document.getElementById("pane-stage-map");currentStageId="mongun-taiga";minimapBounds={minX:-200,maxX:200,minZ:-360,maxZ:100};minimapPoints=[];drivenPath=[];lastCarX=0;lastCarZ=40;lastCarYaw=0;selectedCarId="uaz";inputs={throttle:0,brake:0,steer:0,handbrake:!1,boost:!1};touchSteerLeft=!1;touchSteerRight=!1;touchBrakeHeld=!1;autoGas=typeof window<"u"&&window.matchMedia?.("(pointer: coarse)").matches===!0;manualThrottle=!1;btnAutoGas=document.getElementById("btn-autogas");formatTime(t){const e=Math.floor(t/60),n=Math.floor(t%60),s=Math.floor(t%1*100);return`${e.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}.${s.toString().padStart(2,"0")}`}refreshBestTimeDisplay(){if(!this.bestTimeEl)return;const t=localStorage.getItem(nl+"_"+this.currentStageId);if(!t){this.bestTimeEl.innerText="🏆 --:--.--";return}const e=parseFloat(t);Number.isNaN(e)||(this.bestTimeEl.innerText=`🏆 ${this.formatTime(e)}`)}setKozhuunInfo(t,e){this.currentStageId=t.id;const n=document.getElementById("hud-stage-badge"),s=document.getElementById("overlay-hero-pill"),r=document.getElementById("overlay-title"),o=document.getElementById("overlay-desc"),a=document.getElementById("overlay-route-title"),c=document.getElementById("stage-map-subtitle"),l=document.getElementById("overlay-tuva-count"),h=document.getElementById("overlay-unlocked-banner");n&&(n.innerText=`ТЫВА • ${t.nameTyv.toUpperCase()} (${t.elevationText})`),s&&(s.innerText=`РЕСПУБЛИКА ТЫВА • ${t.biomeLabel.toUpperCase()} • ${t.elevationText}`),r&&(r.innerText=t.nameTyv.toUpperCase()),o&&(o.innerText=t.description),a&&(a.innerText=`🗺️ Трасса: ${t.nameTyv}`),c&&(c.innerText=`${t.nameRu} (${t.elevationText}) — топография и путь`),l&&(l.innerText=`${e.unlocked.length}/${vn.length}`),h&&(h.style.display="none"),this.refreshBestTimeDisplay()}setWeatherInfo(t){const e=document.getElementById("hud-weather-badge"),n=document.getElementById("btn-weather-chip");e&&(e.innerText=`${t.icon} ${t.label}`),n&&(n.innerText=`${t.icon} ${t.label} ↻`)}clearInputs(){this.inputs.throttle=0,this.inputs.brake=0,this.inputs.steer=0,this.inputs.handbrake=!1,this.inputs.boost=!1,this.touchSteerLeft=!1,this.touchSteerRight=!1,this.touchBrakeHeld=!1,this.manualThrottle=!1,document.querySelectorAll("#touch-controls .is-pressed").forEach(t=>t.classList.remove("is-pressed"))}bindToolbar(){document.getElementById("btn-cam")?.addEventListener("click",()=>this.onCycleCamera()),document.getElementById("btn-restart")?.addEventListener("click",()=>this.onResetGame()),document.getElementById("btn-garage")?.addEventListener("click",()=>this.showGarageOverlay()),document.getElementById("btn-map")?.addEventListener("click",()=>this.toggleMapModal(!0,"tuva")),document.getElementById("btn-open-tuva-map")?.addEventListener("click",()=>this.toggleMapModal(!0,"tuva")),document.getElementById("btn-weather-chip")?.addEventListener("click",()=>this.onRerollWeather?.()),document.getElementById("btn-close-map")?.addEventListener("click",()=>this.toggleMapModal(!1)),this.tabTuvaBtn?.addEventListener("click",()=>this.switchMapTab("tuva")),this.tabStageBtn?.addEventListener("click",()=>this.switchMapTab("stage"));const t=document.getElementById("btn-mute"),e=document.getElementById("btn-overlay-mute"),n=()=>{const s=this.onToggleMute(),r=s?K1:Y1;t&&(t.innerHTML=r,t.classList.toggle("is-muted",s)),e&&(e.innerHTML=r,e.classList.toggle("is-muted",s))};t?.addEventListener("click",n),e?.addEventListener("click",n)}switchMapTab(t){const e=t==="tuva";this.tabTuvaBtn?.classList.toggle("active",e),this.tabStageBtn?.classList.toggle("active",!e),this.paneTuva&&(this.paneTuva.style.display=e?"block":"none"),this.paneStage&&(this.paneStage.style.display=e?"none":"block"),!e&&this.fullMapCanvas&&this.fullMapCtx&&this.drawRouteCanvas(this.fullMapCanvas,this.fullMapCtx,this.lastCarX,this.lastCarZ,this.lastCarYaw,!0)}toggleMapModal(t,e="tuva"){if(!this.mapModal)return;const n=this.mapModal.style.display==="flex",s=t!==void 0?t:!n;this.mapModal.style.display=s?"flex":"none",s&&this.switchMapTab(e)}resetDrivenPath(t,e,n){this.drivenPath=[{x:t,z:e}],this.lastCarX=t,this.lastCarZ=e,this.lastCarYaw=n,this.overlayRouteCanvas&&this.overlayRouteCtx&&this.drawRouteCanvas(this.overlayRouteCanvas,this.overlayRouteCtx,t,e,n,!0)}showGarageOverlay(){document.body.classList.remove("boosting"),this.onOpenGarage();const t=document.getElementById("overlay"),e=document.getElementById("overlay-title"),n=document.getElementById("overlay-desc"),s=document.getElementById("overlay-stats"),r=document.getElementById("overlay-unlocked-banner"),o=document.getElementById("btn-start"),a=sn[this.currentStageId];e&&a&&(e.innerText=a.nameTyv.toUpperCase()),n&&a&&(n.innerText=a.description),s&&(s.style.display="none"),r&&(r.style.display="none"),o&&(o.innerText="СТАРТ (ЭГЕЛЭЭР!)"),t&&(document.body.classList.add("overlay-open"),t.style.display="flex",setTimeout(()=>{t.style.opacity="1"},10)),this.overlayRouteCanvas&&this.overlayRouteCtx&&this.drawRouteCanvas(this.overlayRouteCanvas,this.overlayRouteCtx,this.lastCarX,this.lastCarZ,this.lastCarYaw,!0)}hideOverlayAndStart(){const t=document.getElementById("overlay");t&&(document.body.classList.remove("overlay-open"),t.style.opacity="0",setTimeout(()=>{t.style.display="none"},280))}initCarSelector(){const t=document.getElementById("car-selector-tabs");if(!t)return;const e=()=>{t.innerHTML="";for(const s of o1){const r=document.createElement("button");r.type="button",r.className=`car-tab${s.id===this.selectedCarId?" active":""}`,r.innerText=s.name.split(" «")[0],r.addEventListener("click",()=>{this.selectedCarId=s.id,this.onSelectCar(s.id),e(),n()}),t.appendChild(r)}},n=()=>{const s=qi[this.selectedCarId],r=document.getElementById("spec-car-name"),o=document.getElementById("spec-car-drive"),a=document.getElementById("spec-car-desc"),c=document.getElementById("spec-bar-speed"),l=document.getElementById("spec-bar-accel"),h=document.getElementById("spec-bar-grip"),u=document.getElementById("spec-bar-drift");r&&(r.innerText=s.name),o&&(o.innerText=s.drivetrain),a&&(a.innerText=s.description),c&&(c.style.width=`${s.statSpeed}%`),l&&(l.style.width=`${s.statAccel}%`),h&&(h.style.width=`${s.statHandling}%`),u&&(u.style.width=`${s.statDrift}%`),this.vehicleTagEl&&(this.vehicleTagEl.innerText=s.tag)};e(),n()}setMinimapTrack(t){if(this.minimapPoints=t,t.length===0)return;let e=1/0,n=-1/0,s=1/0,r=-1/0;for(const a of t)a.x<e&&(e=a.x),a.x>n&&(n=a.x),a.z<s&&(s=a.z),a.z>r&&(r=a.z);const o=28;this.minimapBounds={minX:e-o,maxX:n+o,minZ:s-o,maxZ:r+o},t.length>0&&this.drivenPath.length===0&&(this.lastCarX=t[0].x,this.lastCarZ=t[0].z),this.overlayRouteCanvas&&this.overlayRouteCtx&&this.drawRouteCanvas(this.overlayRouteCanvas,this.overlayRouteCtx,this.lastCarX,this.lastCarZ,this.lastCarYaw,!0)}setCameraModeLabel(t){this.camBadgeEl&&(this.camBadgeEl.innerText=t)}bindKeyboard(){window.addEventListener("keydown",t=>{switch(t.code){case"KeyW":case"ArrowUp":this.inputs.throttle=1;break;case"KeyS":case"ArrowDown":this.inputs.brake=1;break;case"KeyA":case"ArrowLeft":this.inputs.steer=-1;break;case"KeyD":case"ArrowRight":this.inputs.steer=1;break;case"Space":this.inputs.handbrake=!0,t.preventDefault();break;case"ShiftLeft":case"ShiftRight":this.inputs.boost=!0;break;case"KeyC":this.onCycleCamera();break;case"KeyM":this.toggleMapModal();break;case"KeyR":this.onResetGame();break;case"Escape":this.showGarageOverlay();break}}),window.addEventListener("keyup",t=>{switch(t.code){case"KeyW":case"ArrowUp":this.inputs.throttle=0;break;case"KeyS":case"ArrowDown":this.inputs.brake=0;break;case"KeyA":case"ArrowLeft":this.inputs.steer<0&&(this.inputs.steer=0);break;case"KeyD":case"ArrowRight":this.inputs.steer>0&&(this.inputs.steer=0);break;case"Space":this.inputs.handbrake=!1;break;case"ShiftLeft":case"ShiftRight":this.inputs.boost=!1;break}})}bindTouch(){const t=document.getElementById("touch-controls");if(!t)return;const e=[{id:"touch-left",el:document.getElementById("touch-left"),pad:10,apply:o=>{this.touchSteerLeft=o}},{id:"touch-right",el:document.getElementById("touch-right"),pad:10,apply:o=>{this.touchSteerRight=o}},{id:"touch-gas",el:document.getElementById("touch-gas"),pad:8,apply:o=>{this.manualThrottle=o}},{id:"touch-brake",el:document.getElementById("touch-brake"),pad:8,apply:o=>{this.touchBrakeHeld=o}},{id:"touch-boost",el:document.getElementById("touch-boost"),pad:8,apply:o=>{this.inputs.boost=o}}],n=()=>{this.updateTouchSteer();const o=this.touchSteerLeft!==this.touchSteerRight;this.touchBrakeHeld?o&&(this.manualThrottle||this.autoGas)?(this.inputs.handbrake=!0,this.inputs.brake=.35):(this.inputs.handbrake=!1,this.inputs.brake=1):(this.inputs.handbrake=!1,this.inputs.brake=0);const a=this.manualThrottle||this.autoGas&&!this.touchBrakeHeld;this.inputs.throttle=a?1:0},s=o=>{const a=new Set;for(let c=0;c<o.length;c++){const l=o[c];for(const h of e){if(!h.el)continue;const u=h.el.getBoundingClientRect();l.clientX>=u.left-h.pad&&l.clientX<=u.right+h.pad&&l.clientY>=u.top-h.pad&&l.clientY<=u.bottom+h.pad&&a.add(h.id)}}for(const c of e){const l=a.has(c.id);c.el?.classList.toggle("is-pressed",l),c.apply(l)}n()},r=o=>{o.cancelable&&o.preventDefault(),s(o.touches)};t.addEventListener("touchstart",r,{passive:!1}),t.addEventListener("touchmove",r,{passive:!1}),t.addEventListener("touchend",r,{passive:!1}),t.addEventListener("touchcancel",r,{passive:!1});for(const o of e){if(!o.el)continue;o.el.addEventListener("mousedown",()=>{o.el?.classList.add("is-pressed"),o.apply(!0),n()});const a=()=>{o.el?.classList.remove("is-pressed"),o.apply(!1),n()};o.el.addEventListener("mouseup",a),o.el.addEventListener("mouseleave",a)}}updateTouchSteer(){this.touchSteerLeft&&!this.touchSteerRight?this.inputs.steer=-1:this.touchSteerRight&&!this.touchSteerLeft?this.inputs.steer=1:this.inputs.steer=0}bindOverlay(){const t=document.getElementById("btn-start"),e=document.getElementById("overlay");t&&e&&t.addEventListener("click",()=>{document.body.classList.remove("overlay-open"),e.style.opacity="0",setTimeout(()=>{e.style.display="none"},280),this.onStartGame()})}showFinish(t,e,n=[],s=1){const r=document.getElementById("overlay"),o=document.getElementById("overlay-title"),a=document.getElementById("overlay-desc"),c=document.getElementById("overlay-stats"),l=document.getElementById("stat-time"),h=document.getElementById("stat-drift"),u=document.getElementById("stat-best"),d=document.getElementById("overlay-unlocked-banner"),f=document.getElementById("overlay-tuva-count"),g=document.getElementById("btn-start"),v=nl+"_"+this.currentStageId,m=t.split(/[:.]/),p=parseInt(m[0],10)*60+parseInt(m[1],10)+parseInt(m[2],10)/100,y=localStorage.getItem(v),x=y?parseFloat(y):1/0;p>0&&p<x&&localStorage.setItem(v,p.toFixed(2)),this.refreshBestTimeDisplay();const _=localStorage.getItem(v);u&&_&&(u.innerText=this.formatTime(parseFloat(_))),f&&(f.innerText=`${s}/${vn.length}`);const R=sn[this.currentStageId];if(d)if(d.innerHTML="",n.length>0){const E=document.createElement("div");E.className="unlocked-title",E.innerText=`🔓 ОТКРЫТЫ НОВЫЕ КОЖУУНЫ (${n.length}):`,d.appendChild(E);const b=document.createElement("div");b.className="unlocked-cards-grid";for(const P of n){const S=sn[P];if(!S)continue;const M=zr(S),C=document.createElement("button");C.type="button",C.className="unlocked-k-card",C.innerHTML=`
            <div class="unlocked-k-top">
              <strong>${S.nameTyv}</strong>
              <span class="unlocked-k-go">▶ Поехать</span>
            </div>
            <div class="unlocked-k-meta">${S.biomeLabel} • ${M.landmarkName}</div>
          `,C.addEventListener("click",()=>{this.onQuickSelectKozhuun?.(S)}),b.appendChild(C)}d.appendChild(b),d.style.display="block"}else if(R&&R.neighbors.length>0){const E=document.createElement("div");E.className="unlocked-title",E.innerText="🧭 СОСЕДНИЕ КОЖУУНЫ (ПРОДОЛЖИТЬ ПУТЬ):",d.appendChild(E);const b=document.createElement("div");b.className="unlocked-nb-row";for(const P of R.neighbors){const S=sn[P];if(!S)continue;const M=document.createElement("button");M.type="button",M.className="unlocked-nb-btn",M.innerText=`▶ ${S.nameTyv}`,M.addEventListener("click",()=>{this.onQuickSelectKozhuun?.(S)}),b.appendChild(M)}d.appendChild(b),d.style.display="block"}else d.style.display="none";o.innerText="ЭТАП ПРОЙДЕН! (ЭРТТИ!)",a.innerText=R?`Вы покорили спецучасток «${R.nameTyv}» у священного Оваа!`:"Вы покорили спецучасток у священного Оваа!",c.style.display="flex",l.innerText=t,h.innerText=`${e}`,g.innerText="ЕЩЁ ЗАЕЗД (КАТАП ОЙНААР)",document.body.classList.remove("boosting"),document.body.classList.add("overlay-open"),r.style.display="flex",setTimeout(()=>{r.style.opacity="1"},10),this.overlayRouteCanvas&&this.overlayRouteCtx&&this.drawRouteCanvas(this.overlayRouteCanvas,this.overlayRouteCtx,this.lastCarX,this.lastCarZ,this.lastCarYaw,!0)}triggerDamageFlash(){document.body.classList.add("damaged"),this.damageFlashTimeout!==null&&window.clearTimeout(this.damageFlashTimeout),this.damageFlashTimeout=window.setTimeout(()=>{document.body.classList.remove("damaged")},240)}update(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m,p=1){this.lastCarX=h,this.lastCarZ=u,this.lastCarYaw=d;const y=this.drivenPath[this.drivenPath.length-1];if((!y||(h-y.x)*(h-y.x)+(u-y.z)*(u-y.z)>9)&&this.drivenPath.push({x:h,z:u}),this.healthTextEl&&this.healthBarEl){const x=Math.max(0,Math.round(m));this.healthTextEl.innerText=`🛡️ ${x}%`,this.healthBarEl.style.width=`${x}%`;const _=x>60?"#4ade80":x>30?"#facc15":"#ef4444";this.healthTextEl.style.color=_,this.healthBarEl.style.backgroundColor=_}if(this.altitudeEl&&(this.altitudeEl.innerText=`🏔️ ${f} м`),this.speedEl.innerText=Math.round(t).toString(),this.gearEl.innerText=e.toString(),this.rpmBarEl.style.width=`${Math.round(n*100)}%`,this.boostBarEl){const x=Math.min(100,Math.round(g/Math.max(1,p)*100));this.boostBarEl.style.width=`${x}%`}this.boostBadgeEl&&(this.boostBadgeEl.innerText=`⚡×${Math.round(p)}`),document.body.classList.toggle("boosting",v),this.timerEl.innerText=this.formatTime(s),this.progressBarEl.style.width=`${Math.round(r*100)}%`,this.driftScoreEl.innerText=o.toString(),c?(this.driftMultEl.style.color="#ffd700",this.driftMultEl.innerText=`🔥 ×${a.toFixed(1)} ДРИФТ!`):(this.driftMultEl.style.color="#fbbf24",this.driftMultEl.innerText="×1.0 БОНУС"),this.paceNoteEl&&this.paceIconEl&&this.paceTextEl&&(this.paceIconEl.innerText=l.icon,this.paceTextEl.innerText=l.text,this.paceNoteEl.dataset.severity=l.severity),this.drawMinimap(h,u,d)}drawMinimap(t,e,n){!this.minimapCtx||!this.minimapCanvas||(this.drawRouteCanvas(this.minimapCanvas,this.minimapCtx,t,e,n,!1),this.mapModal&&this.mapModal.style.display==="flex"&&this.fullMapCanvas&&this.fullMapCtx&&this.drawRouteCanvas(this.fullMapCanvas,this.fullMapCtx,t,e,n,!0))}drawRouteCanvas(t,e,n,s,r,o){if(this.minimapPoints.length<2)return;const a=t.width,c=t.height,{minX:l,maxX:h,minZ:u,maxZ:d}=this.minimapBounds,f=Math.max(1,h-l),g=Math.max(1,d-u),v=o?22:8,m=Math.min((a-v*2)/f,(c-v*2)/g),p=(a-f*m)*.5,y=(c-g*m)*.5,x=(N,G)=>[p+(N-l)*m,y+(G-u)*m];if(e.clearRect(0,0,a,c),o){e.strokeStyle="rgba(148, 163, 184, 0.08)",e.lineWidth=1;for(let N=40;N<a;N+=40)e.beginPath(),e.moveTo(N,0),e.lineTo(N,c),e.stroke();for(let N=40;N<c;N+=40)e.beginPath(),e.moveTo(0,N),e.lineTo(a,N),e.stroke()}e.beginPath();for(let N=0;N<this.minimapPoints.length;N++){const[G,q]=x(this.minimapPoints[N].x,this.minimapPoints[N].z);N===0?e.moveTo(G,q):e.lineTo(G,q)}if(e.strokeStyle="rgba(255, 255, 255, 0.25)",e.lineWidth=o?7:4.5,e.lineCap="round",e.lineJoin="round",e.stroke(),e.strokeStyle="rgba(125, 211, 252, 0.85)",e.lineWidth=o?3:1.8,e.stroke(),this.drivenPath.length>1){e.beginPath();for(let N=0;N<this.drivenPath.length;N++){const[G,q]=x(this.drivenPath[N].x,this.drivenPath[N].z);N===0?e.moveTo(G,q):e.lineTo(G,q)}e.strokeStyle="#ffd700",e.lineWidth=o?3.2:2.2,e.lineCap="round",e.lineJoin="round",e.stroke()}const[_,R]=x(this.minimapPoints[0].x,this.minimapPoints[0].z);e.fillStyle="#4ade80",e.beginPath(),e.arc(_,R,o?5:3.2,0,Math.PI*2),e.fill();const E=this.minimapPoints[this.minimapPoints.length-1],[b,P]=x(E.x,E.z);e.fillStyle="#ef4444",e.beginPath(),e.arc(b,P,o?5:3.2,0,Math.PI*2),e.fill(),o&&(e.font="bold 11px sans-serif",e.fillStyle="#86efac",e.fillText("СТАРТ",_+8,R+4),e.fillStyle="#fca5a5",e.fillText("ФИНИШ (ОВАА)",b+8,P+4));const[S,M]=x(n,s);e.save(),e.translate(S,M),e.rotate(-r);const C=o?8:5.5;e.beginPath(),e.moveTo(0,-C),e.lineTo(C*.72,C*.75),e.lineTo(0,C*.35),e.lineTo(-C*.72,C*.75),e.closePath(),e.fillStyle="#ffd700",e.fill(),e.lineWidth=1.5,e.strokeStyle="#0f172a",e.stroke(),e.restore()}updateEconomy(t,e){const n=`${t.toLocaleString("ru-RU")} ₽`;if(this.rublesEl&&(this.rublesEl.innerText=`💰 ${n}`),this.overlayRublesEl&&(this.overlayRublesEl.innerText=`💰 ${n}`),this.buyBoostUpgradeBtn)if(e>=3)this.buyBoostUpgradeBtn.disabled=!0,this.buyBoostUpgradeBtn.innerText="⚡ Запас Нитро: МАКС (×3) ✓";else{const s=e+1,r=s===2?1800:3200;this.buyBoostUpgradeBtn.disabled=t<r,this.buyBoostUpgradeBtn.innerText=`⚡ Купить запас Нитро ×${s} • ${r.toLocaleString("ru-RU")} ₽`}}showToast(t){this.toastEl&&(this.toastEl.innerText=t,this.toastEl.style.display="block",this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl&&(this.toastEl.style.display="none")},2400))}setStationPrompt(t,e,n){if(this.stationPromptEl){if(!t){this.stationPromptEl.style.display="none";return}if(this.stationPromptEl.style.display="flex",this.stationTitleEl&&(this.stationTitleEl.innerText=`${t.kind==="azs"?"⛽":"⚡"} ${t.name}`),this.btnStationFuel&&(this.btnStationFuel.innerText="⚡ Пополнить Нитро (300 ₽)",this.btnStationFuel.disabled=e<300),this.btnStationBoost)if(n>=3)this.btnStationBoost.innerText="⚡ Нитро ×3 (МАКС) ✓",this.btnStationBoost.disabled=!0;else{const s=n+1,r=s===2?1800:3200;this.btnStationBoost.innerText=`⚡ Запас ×${s} (${r.toLocaleString("ru-RU")} ₽)`,this.btnStationBoost.disabled=e<r}}}}const il={x:392.7,y:237.8},Bi={erzin:{cx:500,cy:396,d:"M 399.6 402.4 L 408.4 402.1 L 406.6 397.4 L 413.9 385.3 L 422.0 378.1 L 421.7 376.3 L 429.5 365.8 L 437.9 363.8 L 441.6 361.3 L 441.5 359.8 L 446.9 358.0 L 448.7 360.9 L 453.7 360.8 L 455.7 365.0 L 458.2 365.3 L 460.6 363.9 L 460.7 358.7 L 462.7 355.5 L 466.1 355.5 L 467.2 350.9 L 471.5 352.6 L 476.7 350.9 L 484.7 352.1 L 491.0 350.0 L 493.7 351.4 L 495.7 350.1 L 506.0 357.1 L 508.5 354.5 L 511.5 355.6 L 517.1 353.0 L 516.1 348.8 L 519.0 347.5 L 522.9 350.6 L 526.4 349.7 L 528.5 352.1 L 530.4 363.9 L 541.7 376.9 L 549.9 380.8 L 551.7 380.3 L 551.1 382.1 L 553.2 385.6 L 556.9 386.3 L 562.2 390.4 L 563.7 394.3 L 560.6 399.0 L 561.1 402.1 L 568.0 403.9 L 568.7 407.4 L 574.5 407.5 L 582.1 415.6 L 592.6 417.9 L 595.4 424.5 L 602.0 426.5 L 602.0 432.2 L 596.7 437.5 L 587.2 440.8 L 585.0 443.6 L 578.7 444.6 L 572.1 439.5 L 571.4 436.7 L 564.4 435.2 L 562.2 428.5 L 553.6 428.4 L 545.6 425.0 L 537.9 431.0 L 533.9 423.6 L 531.9 423.1 L 525.0 430.7 L 520.1 426.4 L 519.9 423.6 L 517.9 423.6 L 514.9 419.8 L 506.6 418.9 L 502.2 416.1 L 498.2 417.5 L 496.0 420.6 L 491.2 417.9 L 491.1 414.5 L 487.5 412.3 L 482.2 414.0 L 481.4 417.0 L 483.5 421.3 L 475.2 421.3 L 469.6 423.0 L 465.9 428.4 L 460.0 421.7 L 436.5 421.1 L 433.2 419.8 L 429.5 411.9 L 416.5 411.0 L 405.0 413.3 L 399.6 402.4 Z"},kyzyl:{cx:412,cy:224,d:"M 321.1 229.8 L 322.5 224.9 L 325.7 226.5 L 330.6 223.6 L 333.1 227.1 L 331.2 229.3 L 332.6 231.0 L 339.7 231.0 L 337.6 228.3 L 343.4 226.0 L 344.2 226.5 L 342.5 228.5 L 347.4 227.4 L 346.4 224.8 L 348.5 223.9 L 348.1 222.0 L 350.9 222.6 L 353.0 225.1 L 358.6 218.8 L 376.6 220.3 L 381.5 230.9 L 386.5 234.4 L 382.7 238.3 L 383.7 239.8 L 385.6 238.6 L 388.6 240.4 L 388.1 243.8 L 385.6 245.5 L 393.6 251.3 L 393.5 246.5 L 395.9 246.0 L 392.7 240.5 L 398.9 240.1 L 401.2 234.8 L 407.2 235.3 L 395.0 232.3 L 397.1 221.6 L 394.6 217.1 L 392.7 216.6 L 394.2 214.1 L 391.5 211.0 L 393.0 208.5 L 397.1 207.0 L 397.7 201.9 L 396.6 200.5 L 394.7 201.9 L 391.6 201.1 L 392.6 200.1 L 391.5 197.8 L 388.5 197.1 L 390.0 192.3 L 388.1 189.8 L 392.5 185.9 L 395.5 185.6 L 395.9 182.5 L 398.6 182.4 L 399.5 178.9 L 404.2 173.4 L 404.1 169.3 L 400.5 168.8 L 404.1 167.8 L 405.5 169.4 L 407.2 168.1 L 406.6 170.0 L 408.0 170.0 L 411.9 166.3 L 412.4 162.8 L 411.1 161.3 L 414.5 160.4 L 415.1 154.8 L 416.6 153.6 L 418.5 155.1 L 423.1 152.3 L 424.1 159.1 L 429.7 163.5 L 428.9 166.6 L 432.5 172.1 L 430.7 174.5 L 440.1 177.3 L 458.7 173.9 L 461.1 177.4 L 473.9 179.9 L 475.2 182.9 L 483.6 185.6 L 490.2 190.9 L 494.4 198.4 L 494.4 199.8 L 488.1 201.3 L 487.0 202.8 L 484.5 201.0 L 481.0 203.0 L 474.1 199.8 L 472.9 203.3 L 464.2 202.5 L 460.7 205.4 L 459.0 204.5 L 460.2 209.3 L 458.9 213.5 L 455.1 213.5 L 452.5 218.3 L 439.4 216.8 L 435.1 217.9 L 434.4 219.9 L 432.1 220.6 L 417.1 221.1 L 407.5 227.1 L 410.2 231.0 L 410.1 236.0 L 413.2 236.9 L 416.7 240.6 L 413.9 247.6 L 415.0 250.1 L 421.0 257.4 L 431.1 264.4 L 430.6 265.8 L 433.6 270.3 L 442.5 275.6 L 442.4 278.4 L 439.9 279.9 L 441.0 280.5 L 440.2 287.6 L 433.6 291.0 L 432.9 295.3 L 431.1 294.2 L 427.7 296.3 L 424.9 293.3 L 420.5 291.9 L 422.0 282.8 L 414.5 279.9 L 413.7 277.5 L 409.6 275.1 L 407.6 264.6 L 396.9 260.9 L 393.0 257.5 L 387.4 246.9 L 380.4 249.4 L 380.5 255.9 L 374.9 257.0 L 371.2 253.9 L 368.4 253.4 L 362.0 255.3 L 357.6 254.9 L 358.5 252.1 L 356.7 249.8 L 348.1 248.5 L 348.0 249.5 L 352.2 249.8 L 347.7 250.5 L 343.0 254.1 L 341.0 258.1 L 335.0 260.0 L 332.9 250.4 L 329.2 250.3 L 325.0 246.8 L 321.5 246.6 L 321.2 245.1 L 324.0 244.1 L 324.4 239.0 L 321.1 229.8 Z"},"piy-khem":{cx:372,cy:174,d:"M 291.2 219.9 L 292.1 216.0 L 295.6 212.1 L 299.2 212.4 L 303.5 210.0 L 308.2 201.5 L 311.0 199.4 L 314.2 199.1 L 315.4 195.3 L 320.0 190.0 L 326.4 188.6 L 329.7 184.9 L 336.9 185.1 L 337.7 182.9 L 342.4 181.6 L 343.4 170.3 L 349.2 162.4 L 348.4 157.6 L 349.4 154.9 L 352.0 154.9 L 353.7 149.1 L 362.1 141.0 L 362.5 138.8 L 360.9 137.5 L 371.6 129.8 L 370.9 124.4 L 374.0 122.4 L 373.5 119.4 L 375.2 116.1 L 374.1 114.1 L 380.9 110.6 L 384.4 107.0 L 388.2 107.3 L 391.2 105.3 L 397.5 107.6 L 396.6 112.0 L 397.7 112.9 L 404.7 109.5 L 412.1 109.1 L 415.0 112.3 L 416.9 117.6 L 417.5 126.4 L 419.0 125.6 L 422.5 127.9 L 430.2 128.5 L 431.1 135.8 L 436.6 143.1 L 436.4 146.0 L 432.5 147.9 L 430.7 150.8 L 429.5 149.5 L 424.7 151.0 L 418.5 155.1 L 416.0 153.8 L 414.5 160.4 L 411.1 161.3 L 412.4 162.8 L 411.6 166.6 L 407.0 170.4 L 407.2 168.1 L 405.5 169.4 L 404.1 167.8 L 401.0 168.3 L 401.2 169.4 L 404.1 169.3 L 404.2 173.4 L 399.5 178.9 L 398.6 182.4 L 395.9 182.5 L 395.5 185.6 L 392.9 185.6 L 388.1 189.8 L 390.0 192.3 L 388.5 197.1 L 391.5 197.8 L 391.9 201.4 L 394.7 201.9 L 396.7 200.5 L 397.7 202.1 L 397.0 207.1 L 393.0 208.5 L 391.5 210.6 L 394.2 214.1 L 392.7 216.6 L 394.6 217.1 L 397.2 222.8 L 394.0 223.3 L 392.1 231.6 L 386.1 234.6 L 384.6 233.8 L 379.7 228.0 L 380.2 226.5 L 376.6 220.3 L 372.5 219.1 L 363.9 220.1 L 358.6 218.8 L 353.0 225.1 L 350.9 222.6 L 348.1 222.0 L 348.4 219.9 L 346.9 218.9 L 342.4 222.3 L 340.1 222.0 L 337.1 216.1 L 337.7 214.9 L 335.9 213.5 L 333.7 215.5 L 327.1 217.4 L 326.6 219.8 L 322.7 219.8 L 318.5 222.0 L 316.1 220.6 L 315.9 217.9 L 311.2 215.4 L 305.4 220.5 L 303.6 219.1 L 296.0 222.0 L 291.2 219.9 Z"},"sut-khol":{cx:161,cy:232,d:"M 100.4 207.3 L 110.2 196.5 L 109.1 187.3 L 115.6 186.1 L 116.4 184.4 L 119.2 185.0 L 122.8 181.6 L 128.5 184.0 L 132.0 182.1 L 136.6 189.4 L 141.6 193.1 L 147.0 193.5 L 149.5 195.6 L 150.0 201.6 L 153.9 206.5 L 155.1 213.4 L 170.8 208.3 L 177.1 214.1 L 181.4 214.4 L 183.1 216.4 L 184.1 214.3 L 196.6 214.8 L 201.2 212.9 L 214.9 217.5 L 219.2 215.3 L 221.5 218.3 L 224.1 217.4 L 225.9 218.8 L 227.5 231.0 L 225.5 232.4 L 225.0 229.3 L 223.0 228.1 L 220.6 229.3 L 217.0 224.8 L 210.7 221.3 L 206.4 221.4 L 204.6 226.3 L 204.6 233.0 L 211.4 242.4 L 207.9 245.9 L 205.6 245.4 L 199.0 249.1 L 198.6 254.4 L 194.1 256.8 L 193.0 263.1 L 189.7 265.4 L 190.6 275.0 L 189.2 276.8 L 181.9 275.9 L 179.0 277.6 L 177.9 280.9 L 175.6 281.0 L 171.9 277.3 L 167.5 277.6 L 157.6 283.0 L 155.8 279.8 L 152.6 279.1 L 150.6 281.0 L 147.7 278.8 L 148.0 276.6 L 140.2 266.1 L 137.5 255.4 L 135.2 253.5 L 131.8 244.9 L 126.5 243.0 L 126.7 236.1 L 129.2 233.5 L 129.9 228.6 L 122.1 223.3 L 119.0 223.4 L 113.0 226.4 L 112.1 228.3 L 108.6 228.4 L 105.0 222.5 L 103.7 210.0 L 101.6 210.0 L 100.4 207.3 Z"},"tes-khem":{cx:395,cy:348,d:"M 314.7 322.7 L 315.5 318.9 L 320.7 314.6 L 326.4 316.4 L 330.4 314.0 L 332.5 314.8 L 334.1 317.9 L 340.4 319.7 L 342.6 323.1 L 347.9 321.8 L 354.2 322.4 L 355.7 323.8 L 360.6 322.7 L 364.4 325.6 L 371.5 326.9 L 379.4 324.0 L 381.1 315.9 L 380.0 312.4 L 383.7 309.8 L 385.1 311.4 L 390.6 311.6 L 391.7 315.1 L 393.4 315.5 L 393.9 318.1 L 391.7 321.5 L 400.9 321.9 L 401.1 323.6 L 404.4 324.6 L 406.1 323.5 L 407.2 325.0 L 409.2 320.8 L 412.1 319.7 L 418.2 329.6 L 425.1 329.9 L 427.4 332.9 L 433.5 334.4 L 433.9 335.8 L 439.9 335.4 L 440.6 338.5 L 443.0 340.1 L 445.9 336.9 L 445.0 333.0 L 447.2 331.5 L 455.6 334.5 L 460.4 332.6 L 462.2 335.6 L 467.7 336.8 L 469.2 338.9 L 468.4 343.4 L 470.0 344.1 L 471.5 348.6 L 467.2 350.9 L 466.1 355.5 L 462.7 355.5 L 462.6 357.5 L 460.9 358.4 L 460.6 363.9 L 458.6 365.1 L 455.7 365.0 L 453.7 360.8 L 449.5 361.4 L 446.9 358.0 L 441.5 359.8 L 441.6 361.3 L 434.9 365.1 L 429.5 365.8 L 421.7 376.3 L 422.0 378.1 L 413.9 385.3 L 406.6 397.4 L 408.4 402.1 L 399.6 402.4 L 398.4 398.5 L 395.6 395.6 L 392.2 395.3 L 390.2 392.5 L 387.2 362.4 L 383.5 355.0 L 379.5 353.1 L 365.5 352.4 L 360.9 354.6 L 357.2 353.4 L 344.6 354.6 L 340.5 352.5 L 333.4 353.6 L 332.6 351.1 L 324.5 349.3 L 315.6 341.6 L 318.9 342.4 L 323.7 340.6 L 322.5 337.3 L 319.6 335.4 L 320.2 332.8 L 314.7 322.7 Z"},tandinskiy:{cx:406,cy:294,d:"M 339.1 258.8 L 347.7 250.5 L 352.2 249.8 L 348.0 249.5 L 348.1 248.5 L 356.7 249.8 L 358.5 252.1 L 357.6 254.9 L 362.0 255.3 L 368.4 253.4 L 371.2 253.9 L 374.9 257.0 L 380.5 255.9 L 380.4 249.4 L 387.4 246.9 L 393.0 257.5 L 396.9 260.9 L 407.6 264.6 L 409.6 275.1 L 413.7 277.5 L 414.5 279.9 L 422.0 282.8 L 420.7 292.3 L 424.9 293.3 L 427.7 296.3 L 431.1 294.2 L 432.9 295.3 L 432.6 292.6 L 434.7 290.5 L 441.7 294.2 L 449.4 301.5 L 452.2 307.5 L 455.2 308.5 L 456.7 315.8 L 459.5 319.6 L 461.1 327.9 L 460.4 332.6 L 455.6 334.5 L 447.2 331.5 L 445.0 333.0 L 445.1 338.8 L 442.9 340.1 L 440.6 338.5 L 439.9 335.4 L 433.9 335.8 L 433.5 334.4 L 427.4 332.9 L 425.1 329.9 L 418.2 329.6 L 412.1 319.7 L 409.2 320.8 L 407.2 325.0 L 405.7 323.4 L 404.4 324.6 L 400.9 323.5 L 400.9 321.9 L 391.7 321.5 L 393.9 318.1 L 393.4 315.5 L 391.7 315.1 L 390.6 311.6 L 384.1 311.0 L 383.1 309.1 L 377.4 306.2 L 375.6 296.8 L 373.1 295.7 L 371.5 290.0 L 367.4 283.4 L 365.7 283.3 L 365.6 278.1 L 362.1 277.0 L 363.1 273.2 L 366.9 269.0 L 351.7 258.4 L 341.6 263.4 L 339.1 258.8 Z"},"mongun-taiga":{cx:98,cy:386,d:"M 53.9 395.0 L 55.5 394.0 L 56.2 388.7 L 59.2 386.6 L 60.4 383.6 L 58.5 383.5 L 58.6 381.0 L 66.4 378.2 L 65.2 374.4 L 66.7 368.0 L 72.5 371.4 L 74.0 377.1 L 76.7 377.6 L 77.2 376.1 L 80.2 376.1 L 82.1 373.4 L 85.5 372.2 L 87.6 373.3 L 90.7 367.0 L 89.2 363.8 L 89.9 361.3 L 93.4 363.0 L 96.7 360.9 L 98.6 364.1 L 102.5 364.4 L 107.4 362.4 L 108.5 359.9 L 114.5 358.0 L 116.9 356.1 L 117.1 353.6 L 121.5 351.0 L 129.5 352.5 L 133.4 351.4 L 135.0 342.2 L 137.4 341.9 L 137.8 343.9 L 140.9 345.6 L 142.7 349.5 L 142.6 359.6 L 147.2 361.7 L 148.5 364.9 L 143.9 378.0 L 144.2 381.4 L 147.1 383.5 L 148.1 391.1 L 144.0 394.4 L 138.1 391.1 L 133.1 392.0 L 131.1 395.3 L 125.4 396.6 L 118.5 405.4 L 110.6 405.6 L 104.1 407.9 L 99.7 411.4 L 101.4 417.2 L 98.0 420.2 L 91.5 422.4 L 81.1 422.6 L 72.6 426.8 L 74.8 420.4 L 73.0 418.6 L 72.9 415.7 L 69.4 415.6 L 68.1 413.0 L 68.8 410.1 L 72.6 408.2 L 72.0 405.8 L 67.3 404.5 L 68.2 397.5 L 62.6 395.4 L 60.1 398.1 L 57.7 397.7 L 53.9 395.0 Z"},todzha:{cx:555,cy:134,d:"M 396.6 111.5 L 397.5 107.5 L 399.6 105.8 L 399.6 100.6 L 403.4 96.5 L 402.5 93.9 L 404.5 91.1 L 403.0 87.0 L 403.9 83.3 L 405.9 82.6 L 404.6 78.1 L 408.1 76.3 L 408.0 73.1 L 410.7 73.3 L 412.2 70.8 L 409.6 65.4 L 404.9 64.9 L 404.7 62.8 L 412.5 55.8 L 426.1 53.3 L 427.2 54.5 L 429.0 52.8 L 431.2 56.4 L 433.5 56.9 L 435.1 53.9 L 438.5 53.5 L 445.4 45.9 L 451.6 49.0 L 449.9 52.4 L 452.4 55.4 L 455.9 55.3 L 457.9 57.0 L 459.5 53.5 L 463.9 53.8 L 463.5 51.6 L 466.2 49.1 L 467.4 50.0 L 474.2 47.4 L 474.5 44.0 L 479.5 39.9 L 484.5 43.5 L 489.7 42.4 L 494.2 43.3 L 499.5 47.1 L 504.6 47.8 L 504.7 41.3 L 512.6 40.8 L 513.2 29.9 L 515.7 30.4 L 515.4 32.9 L 522.1 32.5 L 520.6 35.0 L 526.0 38.1 L 527.0 41.3 L 531.4 37.0 L 533.9 37.9 L 537.6 35.8 L 541.0 35.8 L 542.7 32.9 L 542.0 31.4 L 544.1 29.4 L 543.0 26.6 L 545.7 18.6 L 556.1 17.9 L 564.5 26.3 L 567.6 26.9 L 568.7 25.6 L 572.0 30.4 L 574.7 30.8 L 575.6 29.4 L 578.0 32.6 L 583.0 34.0 L 585.4 33.0 L 586.4 36.4 L 589.5 38.0 L 588.9 40.0 L 591.9 41.8 L 593.6 47.3 L 599.5 47.8 L 603.5 50.5 L 603.4 56.5 L 606.0 57.8 L 611.7 55.8 L 613.7 57.1 L 617.6 56.1 L 620.9 59.0 L 628.6 58.8 L 629.1 61.0 L 627.1 63.9 L 630.0 66.5 L 630.0 69.4 L 635.1 69.3 L 637.6 70.9 L 642.5 69.6 L 645.9 73.9 L 649.5 71.8 L 651.1 73.5 L 649.6 77.1 L 650.9 79.0 L 649.1 80.1 L 650.2 86.0 L 651.6 85.4 L 653.6 86.9 L 656.5 84.4 L 659.6 85.9 L 663.7 84.6 L 672.1 85.3 L 675.0 79.3 L 688.7 83.5 L 688.9 80.3 L 691.4 79.6 L 696.7 85.1 L 700.1 84.6 L 700.4 86.3 L 696.1 89.9 L 695.9 93.0 L 704.6 97.8 L 709.9 98.6 L 714.2 103.4 L 711.0 105.0 L 711.4 110.4 L 709.6 109.5 L 707.5 110.6 L 700.0 107.8 L 694.4 103.1 L 691.1 103.4 L 689.0 107.1 L 689.6 109.8 L 686.2 113.6 L 687.5 116.0 L 686.1 117.9 L 692.4 118.3 L 691.7 122.8 L 693.6 126.5 L 691.6 127.8 L 691.5 132.8 L 687.2 132.9 L 687.1 136.0 L 681.9 138.5 L 682.9 141.8 L 681.9 143.1 L 684.9 145.5 L 683.2 146.1 L 683.1 148.6 L 678.5 150.3 L 676.1 155.4 L 671.7 157.9 L 671.7 160.9 L 675.2 165.0 L 673.2 170.4 L 673.4 174.9 L 667.5 173.5 L 666.0 183.4 L 662.4 179.4 L 656.2 177.4 L 647.4 180.9 L 646.6 191.0 L 649.5 192.8 L 649.0 197.8 L 645.2 200.8 L 640.5 202.1 L 629.0 203.1 L 628.2 206.4 L 625.7 208.8 L 626.5 210.6 L 623.7 213.9 L 624.5 216.8 L 623.0 215.4 L 616.6 215.8 L 616.1 217.4 L 613.0 218.4 L 615.6 219.5 L 617.9 228.5 L 621.2 232.3 L 621.5 236.3 L 618.6 236.4 L 617.0 238.8 L 614.6 237.6 L 612.6 239.0 L 605.6 236.9 L 602.5 237.8 L 598.7 241.1 L 600.7 244.1 L 599.2 245.1 L 586.0 238.1 L 581.0 237.8 L 578.7 239.6 L 572.2 238.5 L 571.5 241.6 L 565.5 245.9 L 564.5 244.9 L 566.1 238.0 L 565.4 235.1 L 542.1 234.3 L 540.1 232.3 L 538.6 235.0 L 537.1 234.9 L 534.6 233.0 L 532.5 226.5 L 529.5 224.6 L 519.5 224.4 L 518.0 226.4 L 515.2 225.8 L 507.4 215.9 L 502.4 214.0 L 495.7 208.0 L 496.1 204.1 L 493.7 195.9 L 490.2 190.9 L 483.6 185.6 L 475.2 182.9 L 473.9 179.9 L 461.1 177.4 L 458.7 173.9 L 440.1 177.3 L 430.7 174.5 L 432.5 172.1 L 428.9 166.6 L 429.7 163.5 L 424.7 160.0 L 422.9 155.1 L 423.1 152.3 L 424.7 151.0 L 429.5 149.5 L 430.7 150.8 L 437.1 144.4 L 431.1 135.8 L 430.2 128.5 L 422.5 127.9 L 419.0 125.6 L 417.5 126.4 L 415.6 113.8 L 412.1 109.1 L 404.6 109.5 L 397.7 112.9 L 396.6 111.5 Z"},"tere-khol":{cx:596,cy:362,d:"M 533.9 367.4 L 535.6 360.5 L 538.1 357.4 L 537.7 354.4 L 544.4 345.2 L 545.9 340.3 L 552.4 338.5 L 554.6 336.0 L 554.7 331.3 L 556.7 327.4 L 560.5 326.4 L 563.6 322.4 L 564.4 313.7 L 562.9 310.4 L 568.5 311.4 L 569.5 308.9 L 573.9 307.1 L 580.9 309.1 L 588.4 306.0 L 594.9 299.0 L 600.6 300.6 L 602.6 298.7 L 606.2 299.1 L 606.6 297.0 L 610.1 298.9 L 613.4 296.5 L 616.5 298.5 L 622.5 297.4 L 622.1 303.0 L 620.1 303.4 L 618.9 309.0 L 620.6 311.0 L 622.2 318.4 L 626.4 319.5 L 631.9 325.0 L 626.5 330.8 L 628.4 333.0 L 627.9 337.0 L 629.6 342.4 L 631.5 343.1 L 630.4 345.6 L 635.9 353.0 L 638.2 353.4 L 641.9 358.0 L 648.2 359.1 L 647.4 360.4 L 649.1 363.9 L 652.0 364.5 L 647.4 373.1 L 650.1 379.1 L 648.9 381.9 L 650.2 382.4 L 641.0 397.0 L 641.9 400.3 L 640.1 402.6 L 637.2 402.4 L 637.9 406.5 L 636.6 408.9 L 634.0 409.7 L 634.5 413.4 L 629.1 414.8 L 625.5 419.6 L 621.0 420.2 L 622.9 424.9 L 620.6 426.1 L 618.5 425.5 L 614.1 417.1 L 610.0 421.4 L 602.2 423.2 L 601.1 424.9 L 595.4 424.5 L 592.6 417.9 L 582.1 415.6 L 574.5 407.5 L 568.7 407.4 L 568.0 403.9 L 560.5 401.4 L 560.6 399.0 L 563.6 395.4 L 562.2 390.4 L 556.9 386.3 L 553.2 385.6 L 551.1 382.1 L 551.7 380.3 L 549.9 380.8 L 541.7 376.9 L 533.9 367.4 Z"},"bai-taiga":{cx:75,cy:304,d:"M 19.6 250.9 L 22.6 249.3 L 33.5 249.1 L 34.4 247.6 L 38.4 247.0 L 40.6 242.0 L 44.5 242.0 L 47.1 239.6 L 50.9 241.5 L 48.7 247.8 L 50.0 252.0 L 51.9 251.6 L 55.6 246.5 L 62.1 245.0 L 71.5 250.4 L 73.5 253.3 L 76.0 251.5 L 83.8 255.5 L 89.5 254.3 L 91.9 256.3 L 92.9 261.5 L 86.9 262.9 L 80.2 268.9 L 81.1 278.0 L 85.0 279.1 L 86.6 286.1 L 89.4 287.1 L 91.9 290.9 L 96.1 290.3 L 102.9 292.5 L 111.4 286.7 L 116.6 286.5 L 117.2 295.7 L 119.4 298.7 L 121.4 298.4 L 124.5 308.1 L 125.4 313.7 L 123.5 318.2 L 123.4 324.4 L 137.4 341.4 L 134.0 342.9 L 133.4 351.4 L 129.5 352.5 L 121.5 351.0 L 117.1 353.6 L 116.9 356.1 L 114.5 358.0 L 108.5 359.9 L 107.4 362.4 L 102.5 364.4 L 98.6 364.1 L 96.7 360.9 L 91.9 362.9 L 85.7 358.3 L 76.4 355.5 L 75.2 351.1 L 76.1 349.1 L 72.0 348.1 L 68.2 339.5 L 65.0 337.4 L 64.3 333.5 L 62.0 330.6 L 59.4 330.8 L 58.3 328.7 L 59.8 326.1 L 56.5 325.3 L 56.4 322.9 L 51.1 323.0 L 51.1 319.1 L 49.4 318.6 L 46.3 312.1 L 41.5 309.4 L 40.1 306.1 L 36.9 305.0 L 37.0 301.4 L 34.9 299.0 L 36.6 297.4 L 35.8 294.8 L 36.7 293.1 L 35.5 290.1 L 31.3 288.5 L 30.7 286.4 L 34.0 268.0 L 28.4 260.8 L 24.4 260.1 L 23.8 255.9 L 21.1 254.5 L 19.6 250.9 Z"},"dzun-khemchik":{cx:201,cy:297,d:"M 155.5 295.5 L 159.1 285.2 L 156.2 283.9 L 156.7 282.8 L 168.7 277.5 L 171.9 277.3 L 175.6 281.0 L 177.9 280.9 L 179.0 277.6 L 181.9 275.9 L 189.2 276.8 L 190.6 275.0 L 189.7 265.4 L 193.0 263.1 L 194.1 256.8 L 198.6 254.4 L 199.1 249.0 L 205.7 245.4 L 207.9 245.9 L 211.4 242.4 L 204.6 233.0 L 204.6 226.3 L 206.4 221.4 L 210.7 221.3 L 217.0 224.8 L 221.5 229.6 L 219.1 231.3 L 218.2 234.8 L 215.7 235.9 L 214.1 240.4 L 220.2 247.3 L 226.0 247.9 L 228.4 260.9 L 223.4 263.0 L 225.4 265.4 L 225.9 273.1 L 229.6 273.2 L 233.4 283.5 L 238.6 285.1 L 238.7 291.2 L 244.5 293.3 L 243.6 294.9 L 248.9 303.8 L 251.7 304.1 L 248.7 307.7 L 250.6 309.2 L 250.0 311.5 L 246.4 311.0 L 243.4 315.5 L 239.6 317.1 L 237.0 314.0 L 235.1 321.6 L 227.1 325.3 L 225.6 328.3 L 204.7 328.9 L 203.6 330.2 L 196.7 331.4 L 199.2 340.4 L 198.1 345.8 L 195.9 348.1 L 191.8 348.9 L 191.0 352.0 L 177.9 353.3 L 175.5 355.5 L 171.2 352.0 L 171.4 343.3 L 166.4 340.6 L 168.6 337.1 L 168.2 335.1 L 165.5 334.0 L 166.3 332.0 L 161.9 318.9 L 163.9 310.9 L 159.5 308.1 L 158.9 301.4 L 155.5 295.5 Z"},kaakhem:{cx:535,cy:268,d:"M 407.5 227.1 L 417.1 221.1 L 432.1 220.6 L 434.4 219.9 L 435.1 217.9 L 439.4 216.8 L 452.9 218.1 L 455.1 213.5 L 458.9 213.5 L 460.2 209.3 L 459.0 204.5 L 460.7 205.4 L 463.0 202.9 L 472.9 203.3 L 474.1 199.8 L 481.0 203.0 L 484.5 201.0 L 487.0 202.8 L 488.1 201.3 L 494.4 199.8 L 496.1 204.1 L 495.7 208.0 L 502.4 214.0 L 507.4 215.9 L 515.2 225.8 L 518.0 226.4 L 519.5 224.4 L 529.5 224.6 L 532.5 226.5 L 534.6 233.0 L 537.1 234.9 L 538.6 235.0 L 540.1 232.3 L 542.1 234.3 L 565.4 235.1 L 566.1 238.0 L 564.5 244.9 L 565.5 245.9 L 571.5 241.6 L 572.2 238.5 L 578.7 239.6 L 581.0 237.8 L 586.0 238.1 L 599.2 245.1 L 600.7 244.1 L 598.7 241.1 L 602.5 237.8 L 605.6 236.9 L 612.6 239.0 L 614.6 237.6 L 617.0 238.8 L 618.6 236.4 L 621.5 236.3 L 621.2 232.3 L 617.9 228.5 L 615.6 219.5 L 613.0 218.4 L 616.1 217.4 L 616.6 215.8 L 623.0 215.4 L 624.5 216.8 L 623.7 213.9 L 626.5 210.6 L 625.7 208.8 L 628.2 206.4 L 629.0 203.1 L 640.5 202.1 L 645.2 200.8 L 649.0 197.8 L 649.5 192.8 L 646.6 191.0 L 647.4 180.9 L 656.2 177.4 L 662.4 179.4 L 666.0 183.4 L 667.5 173.5 L 673.1 175.1 L 676.9 172.0 L 679.7 172.3 L 680.1 173.9 L 685.0 173.9 L 684.4 182.5 L 686.4 183.0 L 689.1 181.0 L 695.4 185.5 L 694.1 187.8 L 690.2 187.1 L 686.5 189.4 L 680.5 217.1 L 669.5 225.4 L 665.1 224.8 L 659.9 231.4 L 653.2 231.9 L 653.4 235.1 L 651.6 235.5 L 648.0 244.3 L 644.6 246.5 L 646.1 248.1 L 645.4 251.6 L 646.9 255.4 L 644.7 261.3 L 638.2 259.8 L 633.1 262.0 L 631.0 268.5 L 626.7 274.4 L 627.4 280.6 L 625.9 282.0 L 625.9 288.5 L 622.5 297.4 L 616.5 298.5 L 613.4 296.5 L 610.1 298.9 L 606.6 297.0 L 606.2 299.1 L 602.6 298.7 L 600.6 300.6 L 595.4 298.9 L 588.4 306.0 L 580.9 309.1 L 573.6 307.1 L 569.5 308.9 L 568.1 311.5 L 562.9 310.4 L 564.4 313.7 L 563.6 322.4 L 560.5 326.4 L 556.7 327.4 L 554.7 331.3 L 554.6 336.0 L 552.4 338.5 L 545.9 340.3 L 544.1 345.6 L 537.7 354.4 L 538.1 357.4 L 535.6 360.5 L 533.9 367.4 L 529.4 361.4 L 530.1 356.3 L 528.5 352.1 L 526.4 349.7 L 522.9 350.6 L 519.0 347.5 L 516.1 348.8 L 517.4 352.7 L 511.5 355.6 L 508.5 354.5 L 506.0 357.1 L 496.2 350.1 L 493.7 351.4 L 491.0 350.0 L 484.7 352.1 L 476.7 350.9 L 471.5 352.6 L 468.7 350.6 L 471.5 348.6 L 470.0 344.1 L 468.4 343.4 L 469.2 338.9 L 467.7 336.8 L 462.2 335.6 L 460.4 333.0 L 461.0 326.1 L 455.2 308.5 L 452.2 307.5 L 449.2 301.4 L 441.7 294.2 L 435.9 290.9 L 441.0 286.0 L 441.0 280.5 L 439.9 279.9 L 442.4 278.4 L 442.5 275.6 L 433.6 270.3 L 430.6 265.8 L 431.1 264.4 L 423.0 259.1 L 415.0 250.1 L 413.9 247.6 L 416.7 240.6 L 413.2 236.9 L 410.1 236.0 L 410.2 231.0 L 407.5 227.1 Z"},ovyur:{cx:244,cy:342,d:"M 142.6 359.6 L 150.2 356.8 L 167.1 359.5 L 168.7 357.2 L 175.5 355.5 L 177.9 353.3 L 191.0 352.0 L 191.8 348.9 L 195.9 348.1 L 199.2 342.8 L 198.5 334.7 L 196.7 331.4 L 203.6 330.2 L 204.7 328.9 L 225.6 328.3 L 227.1 325.3 L 235.1 321.6 L 237.0 314.0 L 239.6 317.1 L 243.4 315.5 L 246.4 311.0 L 250.0 311.5 L 250.6 309.2 L 248.7 307.7 L 251.7 304.1 L 261.5 301.7 L 267.4 297.2 L 277.1 298.0 L 287.6 311.8 L 298.7 308.8 L 305.4 317.1 L 315.5 318.9 L 315.1 324.6 L 320.2 332.8 L 319.6 335.4 L 322.5 337.3 L 323.7 341.0 L 318.9 342.4 L 315.6 341.6 L 326.1 350.4 L 316.5 351.9 L 313.4 354.1 L 308.0 352.6 L 306.9 354.6 L 302.2 351.0 L 299.1 352.4 L 295.7 346.4 L 299.9 340.9 L 299.1 332.4 L 284.4 331.0 L 282.4 334.1 L 282.1 339.4 L 275.0 341.8 L 271.2 339.5 L 272.9 335.6 L 270.6 332.6 L 262.6 332.6 L 258.9 328.3 L 257.9 323.6 L 255.2 322.5 L 252.5 323.5 L 253.6 327.0 L 251.7 331.9 L 252.5 335.8 L 250.1 338.6 L 238.1 342.6 L 222.6 338.5 L 217.5 340.3 L 208.9 348.5 L 209.0 354.2 L 201.0 354.8 L 199.1 357.4 L 196.3 358.1 L 196.0 362.6 L 192.6 365.9 L 193.4 369.0 L 185.4 367.0 L 176.5 372.2 L 172.1 370.5 L 163.9 371.3 L 159.7 372.9 L 159.6 380.0 L 157.9 379.0 L 155.9 380.3 L 154.6 379.0 L 152.4 382.3 L 151.3 381.0 L 147.1 383.5 L 144.2 381.4 L 143.9 378.0 L 146.5 371.5 L 146.0 368.9 L 148.5 364.9 L 147.2 361.7 L 142.6 359.6 Z"},"ulug-khem":{cx:294,cy:261,d:"M 243.6 294.9 L 250.0 288.4 L 252.1 277.6 L 255.5 274.9 L 254.6 271.8 L 257.6 267.1 L 264.7 263.4 L 264.2 258.1 L 266.2 256.5 L 265.1 254.8 L 270.2 250.6 L 273.6 250.6 L 274.1 248.1 L 271.5 242.8 L 267.1 243.1 L 258.2 237.3 L 265.2 233.5 L 265.9 231.9 L 263.7 229.5 L 256.5 225.5 L 247.7 223.9 L 248.0 222.8 L 256.4 222.6 L 261.2 224.9 L 267.9 225.5 L 271.9 223.0 L 274.9 223.3 L 278.4 219.0 L 283.1 218.6 L 288.1 220.8 L 291.2 219.9 L 296.0 222.0 L 303.7 219.1 L 305.4 220.5 L 311.2 215.4 L 316.0 218.0 L 316.1 220.6 L 318.5 222.0 L 323.2 219.6 L 326.6 219.8 L 327.1 217.4 L 333.7 215.5 L 335.6 213.5 L 337.7 214.9 L 340.1 222.0 L 342.4 222.3 L 346.9 218.9 L 348.2 219.6 L 348.5 223.9 L 346.4 224.8 L 347.4 227.4 L 342.5 228.5 L 344.2 226.5 L 343.4 226.0 L 337.6 228.3 L 339.7 231.0 L 332.6 231.0 L 331.2 229.3 L 333.1 227.1 L 330.6 223.6 L 325.7 226.5 L 322.5 224.9 L 321.5 233.1 L 324.4 239.0 L 324.0 244.1 L 321.2 245.1 L 321.5 246.6 L 325.0 246.8 L 329.2 250.3 L 332.9 250.4 L 333.6 256.9 L 337.9 262.8 L 336.5 266.0 L 334.6 265.3 L 330.7 267.8 L 329.0 278.9 L 326.1 279.4 L 322.4 273.4 L 317.0 276.2 L 314.5 275.0 L 311.9 277.4 L 307.0 278.1 L 300.2 281.9 L 305.7 299.5 L 312.2 299.4 L 316.0 302.9 L 313.9 304.9 L 309.4 307.4 L 304.7 307.9 L 303.4 310.5 L 300.1 311.5 L 298.7 308.8 L 288.9 312.1 L 275.6 297.1 L 267.4 297.2 L 261.5 301.7 L 251.2 304.3 L 248.9 303.8 L 243.6 294.9 Z"},"barun-khemchik":{cx:132,cy:291,d:"M 77.1 252.5 L 86.9 243.8 L 87.0 240.9 L 92.6 234.9 L 94.7 229.3 L 100.4 228.5 L 104.9 232.0 L 108.6 228.4 L 112.1 228.3 L 113.0 226.4 L 120.1 223.3 L 129.2 227.9 L 130.4 229.8 L 126.7 236.1 L 126.5 243.0 L 131.8 244.9 L 135.2 253.5 L 137.5 255.4 L 140.2 266.1 L 148.0 276.6 L 147.7 278.8 L 150.6 281.0 L 152.8 279.1 L 155.6 279.6 L 157.4 282.9 L 156.2 283.9 L 159.1 285.2 L 155.5 295.5 L 158.9 301.4 L 159.5 308.1 L 163.9 310.9 L 161.9 318.9 L 166.3 332.0 L 165.5 334.0 L 168.2 335.1 L 168.6 337.1 L 166.4 340.6 L 171.4 343.3 L 171.2 352.0 L 174.1 355.3 L 168.7 357.2 L 167.1 359.5 L 150.2 356.8 L 142.6 359.6 L 142.7 349.5 L 140.9 345.6 L 137.8 343.9 L 137.4 341.4 L 123.4 324.4 L 123.5 318.2 L 125.4 313.7 L 124.5 308.1 L 121.4 298.4 L 119.4 298.7 L 117.2 295.7 L 116.6 286.5 L 111.4 286.7 L 103.4 292.4 L 90.2 289.7 L 89.4 287.1 L 86.6 286.1 L 85.0 279.1 L 81.6 279.1 L 80.2 268.9 L 86.9 262.9 L 92.9 261.5 L 92.1 256.6 L 89.5 254.3 L 83.8 255.5 L 77.1 252.5 Z"},"chedi-khol":{cx:341,cy:297,d:"M 300.1 311.5 L 303.4 310.5 L 304.7 307.9 L 309.4 307.4 L 316.0 302.9 L 312.2 299.4 L 305.7 299.5 L 300.2 281.9 L 307.0 278.1 L 312.0 277.4 L 314.5 275.0 L 317.1 276.2 L 322.4 273.4 L 326.1 279.4 L 329.0 278.9 L 330.7 267.8 L 334.6 265.3 L 336.5 266.0 L 337.9 262.8 L 336.4 259.5 L 339.1 258.8 L 341.6 263.4 L 351.7 258.4 L 366.9 269.0 L 363.1 273.2 L 362.1 277.0 L 365.6 278.1 L 365.7 283.3 L 367.4 283.4 L 371.5 290.0 L 373.1 295.7 L 375.6 296.8 L 377.4 306.2 L 383.7 309.8 L 380.0 312.4 L 381.1 315.9 L 378.9 324.6 L 369.0 327.1 L 360.6 322.7 L 355.7 323.8 L 354.2 322.4 L 347.9 321.8 L 342.6 323.1 L 340.4 319.7 L 334.1 317.9 L 332.5 314.8 L 330.4 314.0 L 326.4 316.4 L 320.7 314.6 L 315.5 318.9 L 305.4 317.1 L 304.2 314.3 L 300.1 311.5 Z"},"chaa-khol":{cx:244,cy:250,d:"M 214.1 240.4 L 215.7 235.9 L 218.2 234.8 L 219.1 231.3 L 222.7 228.1 L 225.0 229.3 L 225.5 232.4 L 226.9 232.1 L 226.5 220.5 L 228.2 223.6 L 237.4 227.5 L 247.5 223.5 L 256.5 225.5 L 265.9 231.9 L 264.0 235.1 L 260.9 235.1 L 258.2 237.3 L 267.1 243.1 L 271.5 242.8 L 274.1 248.1 L 273.6 250.6 L 270.2 250.6 L 265.1 254.8 L 266.2 256.5 L 264.2 258.1 L 264.7 263.4 L 257.6 267.1 L 254.6 271.8 L 255.5 274.9 L 252.1 277.6 L 250.0 288.4 L 244.5 293.3 L 238.7 291.2 L 238.6 285.1 L 233.4 283.5 L 229.6 273.2 L 225.9 273.1 L 225.4 265.4 L 223.4 263.0 L 228.4 260.9 L 226.0 247.9 L 220.2 247.3 L 214.1 240.4 Z"}},Z1=["M 563.6 124.0 L 568.9 121.0 L 575.1 120.6 L 584.6 127.6 L 585.4 129.9 L 571.2 122.5 L 563.6 125.6","M 270.1 417.2 L 269.5 414.5 L 264.1 413.4 L 263.9 411.2 L 260.7 409.6 L 260.2 405.4 L 255.0 400.7 L 253.7 393.5 L 255.7 386.4 L 247.6 375.8 L 247.6 371.1 L 250.9 366.6 L 258.7 365.1 L 265.6 359.1 L 275.9 358.7 L 282.2 355.6 L 290.9 343.9 L 298.5 347.4","M 298.5 366.8 L 304.6 371.9 L 308.9 380.1 L 311.0 380.6 L 314.6 376.5 L 317.5 376.0 L 317.7 377.8 L 313.6 380.3 L 314.5 382.4 L 317.9 385.3 L 321.7 382.7 L 325.0 387.1 L 322.2 390.8 L 317.5 392.8 L 314.1 389.1 L 304.9 392.5 L 298.5 403.9","M 84.5 27.1 L 83.0 26.8 L 79.4 30.4 L 76.5 35.9 L 70.7 39.1 L 63.5 47.0 L 63.9 48.5 L 50.2 52.1 L 39.6 49.3 L 33.4 31.3","M 126.4 96.1 L 130.6 93.3 L 138.7 79.9 L 150.2 70.9 L 160.3 57.4 L 165.9 54.0","M 199.9 96.1 L 195.1 85.6 L 197.5 80.0 L 206.5 80.4 L 214.7 76.6 L 223.0 63.1 L 230.0 55.9 L 225.5 47.1 L 220.1 46.4 L 216.0 39.5 L 209.0 37.5 L 208.1 32.3 L 202.0 27.5 L 205.7 21.0 L 200.6 18.5","M 165.9 54.0 L 171.6 47.0 L 177.9 44.3 L 180.2 37.1 L 188.2 34.3 L 194.8 27.8 L 200.1 18.1","M 431.0 16.1 L 422.0 14.8 L 401.0 16.6 L 395.7 17.6 L 394.1 20.3 L 390.1 20.4 L 383.9 24.0 L 370.5 20.1 L 364.7 20.3","M 497.2 26.0 L 488.9 28.6 L 483.6 27.0 L 471.4 27.1 L 463.1 23.3 L 459.5 23.3 L 457.4 20.1 L 449.6 16.9 L 445.9 17.4 L 437.0 14.5 L 431.0 16.1","M 563.6 9.0 L 574.6 17.8 L 587.6 21.5 L 597.9 28.4 L 605.1 30.4 L 606.7 28.0 L 611.2 28.8 L 612.5 30.4 L 616.4 30.0 L 617.6 31.6 L 629.9 33.9","M 629.9 33.9 L 639.0 36.0 L 644.2 30.6 L 643.5 25.5 L 646.0 22.3 L 644.2 19.8 L 647.2 18.4 L 648.9 13.1 L 651.9 14.9 L 651.1 10.8 L 652.9 5.9 L 660.2 7.1 L 664.7 4.3 L 667.9 5.0 L 671.7 0.4 L 677.6 -0.2","M 0.2 200.0 L 4.5 200.0 L 10.3 194.8 L 14.6 195.4 L 16.3 193.5 L 14.6 188.8 L 17.5 183.3 L 23.4 178.9 L 28.0 178.3 L 33.4 172.9","M 33.4 163.4 L 37.9 163.5 L 40.9 156.3 L 56.6 145.3 L 63.7 144.3 L 67.6 147.5 L 69.4 143.9 L 74.1 146.1 L 81.0 146.0 L 81.7 144.6 L 93.9 141.8 L 96.5 142.8 L 99.6 140.8","M 99.6 140.8 L 105.4 135.8 L 109.3 135.1 L 118.7 129.0 L 120.1 117.5 L 118.0 105.4 L 120.9 96.9 L 126.4 96.1","M 110.0 203.1 L 115.0 201.1 L 121.5 201.8 L 126.0 199.4 L 132.6 200.0 L 137.5 195.4 L 140.0 195.1 L 141.1 192.1 L 146.2 190.5 L 151.6 185.8 L 153.0 183.0 L 151.3 177.6 L 154.0 170.3 L 162.9 166.6 L 165.9 162.5","M 232.2 140.0 L 227.5 137.3 L 224.2 139.8 L 216.9 140.1 L 214.1 137.8 L 213.6 134.6 L 218.0 134.4 L 214.5 129.9 L 209.9 128.5 L 197.2 133.3 L 188.2 125.5 L 187.1 120.3 L 190.1 114.9 L 194.4 111.6 L 194.8 108.3 L 197.9 106.1 L 199.9 96.1","M 165.9 162.5 L 169.7 149.3 L 173.0 148.8 L 178.3 136.5 L 183.0 135.3 L 183.9 127.8 L 187.5 124.9","M 232.7 203.1 L 254.1 186.8 L 263.0 169.4 L 263.6 164.8 L 252.1 151.3 L 253.7 142.1 L 252.0 138.6 L 246.2 136.9 L 238.5 143.0 L 232.2 140.0","M 298.5 177.8 L 294.9 179.0 L 293.5 182.5 L 288.9 186.5 L 284.9 186.9 L 282.9 193.5 L 270.6 195.8 L 262.1 192.6 L 258.2 193.5 L 248.6 191.6","M 364.7 112.0 L 360.5 112.3 L 353.5 116.3 L 345.5 116.3 L 340.9 126.1 L 341.9 129.5 L 339.1 131.1 L 333.7 130.4 L 330.2 135.0 L 328.7 150.1 L 326.0 155.0 L 322.6 156.9 L 318.5 163.1 L 312.1 163.0 L 307.2 170.3 L 298.5 177.8","M 431.0 150.0 L 424.0 150.8 L 415.9 155.1 L 412.2 166.5 L 408.7 169.4 L 404.0 167.6 L 401.1 168.4 L 404.5 169.9 L 404.4 173.4 L 399.6 180.6 L 389.1 189.0 L 390.6 192.8 L 388.9 196.4 L 391.7 197.8 L 392.1 201.4 L 396.7 200.4 L 397.5 203.1","M 497.2 139.6 L 497.0 136.9 L 489.7 130.6 L 480.2 127.9 L 460.9 135.3 L 456.6 144.9 L 452.9 147.6 L 434.4 146.8 L 431.0 150.0","M 563.6 185.3 L 559.6 184.9 L 554.2 187.0 L 537.7 185.5 L 533.1 180.9 L 534.1 178.4 L 532.0 175.6 L 528.9 174.4 L 519.0 176.5 L 514.5 174.6 L 505.9 176.5 L 499.7 174.4 L 503.7 170.8 L 507.5 159.1 L 502.9 149.5 L 502.7 145.8 L 497.2 139.6","M 629.9 180.1 L 626.0 182.4 L 623.9 189.1 L 617.6 191.1 L 608.0 189.5 L 602.9 186.1 L 597.5 185.3 L 592.5 184.9 L 576.0 189.1 L 573.5 185.8 L 563.6 185.3","M 678.6 148.4 L 670.9 155.5 L 669.0 167.4 L 651.2 170.6 L 640.4 177.5 L 629.9 180.1","M 14.4 249.4 L 14.9 236.3 L 19.4 231.8 L 20.6 223.9 L 16.9 211.5 L 19.5 205.8 L 25.1 203.1","M 111.4 310.1 L 109.3 299.5 L 117.7 298.5 L 147.4 289.3 L 149.5 286.4 L 165.9 279.1","M 165.9 279.1 L 178.5 275.3 L 192.7 262.9 L 194.9 255.6 L 201.5 248.0 L 213.4 240.6 L 219.4 239.8 L 219.5 232.9 L 223.0 228.5 L 229.0 232.6 L 232.2 231.6","M 298.5 245.1 L 294.9 248.1 L 289.2 247.1 L 285.5 249.4 L 278.9 248.0 L 272.4 242.8 L 264.5 241.5 L 255.0 233.9 L 247.0 231.9 L 245.5 228.6 L 242.0 226.6 L 241.9 220.1 L 236.9 216.9 L 232.2 210.6","M 364.7 249.5 L 358.0 250.4 L 351.4 246.8 L 342.1 246.8 L 330.2 249.4 L 318.5 245.6 L 313.6 247.4 L 298.5 245.1","M 497.2 275.1 L 492.6 274.1 L 482.1 279.6 L 480.2 277.1 L 480.6 271.8 L 473.6 266.4 L 465.6 255.8 L 458.7 251.5 L 454.5 253.5 L 451.9 252.9 L 441.2 248.3 L 433.7 240.8 L 431.0 241.1","M 563.6 274.1 L 554.7 273.1 L 553.7 271.4 L 543.9 270.9 L 535.0 274.4 L 528.6 272.6 L 515.0 274.6 L 510.7 272.5 L 509.9 269.3 L 507.5 268.9 L 500.2 270.2 L 499.0 274.5 L 497.2 275.1","M 629.9 256.4 L 624.2 254.9 L 621.6 256.5 L 619.1 255.0 L 612.4 257.5 L 609.9 262.1 L 605.0 265.8 L 598.6 267.0 L 596.7 269.4 L 586.2 269.5 L 582.0 273.2 L 575.6 272.3 L 563.6 274.1","M 696.1 259.9 L 673.9 258.4 L 667.1 261.8 L 663.9 260.9 L 660.1 265.8 L 652.4 266.3 L 647.6 261.6 L 639.0 258.9 L 632.2 261.0 L 633.1 256.6 L 629.9 256.4","M 33.4 356.1 L 23.1 355.5 L 19.6 353.5 L 8.9 339.5 L 7.4 332.4 L 4.4 329.8 L 0.3 329.5","M 76.7 362.9 L 69.4 360.9 L 61.4 355.6 L 58.9 351.5 L 54.6 349.7 L 46.9 350.9 L 33.4 356.1","M 82.6 376.5 L 78.7 376.9 L 76.1 383.8 L 78.5 391.0 L 82.4 395.1 L 84.6 406.0 L 93.1 415.5 L 99.6 417.1","M 55.5 317.4 L 60.4 319.6 L 67.1 319.3 L 74.8 328.4 L 82.6 332.0 L 85.6 331.5 L 99.6 320.9","M 364.7 358.4 L 328.9 357.6 L 321.1 360.9 L 312.7 361.3 L 304.7 365.6 L 298.5 366.0","M 431.0 369.4 L 417.2 365.5 L 413.1 362.6 L 402.0 360.6 L 393.0 360.2 L 388.7 362.0 L 378.5 358.9 L 364.7 358.4","M 459.7 417.2 L 454.6 407.9 L 437.9 390.4 L 433.2 372.4 L 431.0 369.4","M 563.6 388.9 L 573.2 384.0 L 581.2 386.1 L 591.9 384.9 L 597.4 377.5 L 608.6 369.6 L 603.4 352.6 L 603.5 345.2 L 604.1 338.6 L 608.7 335.6 L 609.9 331.7 L 606.6 326.5 L 594.4 325.5 L 588.6 320.8 L 584.6 320.1 L 583.5 317.0 L 579.1 313.6 L 578.5 310.1","M 671.5 330.5 L 667.7 339.0 L 667.7 347.3 L 661.7 348.2 L 653.1 357.8 L 653.4 362.4 L 648.6 376.7 L 652.6 385.3 L 660.4 391.5 L 665.9 392.9 L 666.4 394.5 L 671.1 392.3 L 671.5 394.6 L 673.7 394.6 L 673.5 397.4 L 677.9 397.6 L 680.1 401.4 L 685.9 399.2 L 688.1 402.8 L 685.9 406.1 L 687.1 409.6 L 685.0 417.2","M 696.1 359.0 L 698.2 360.8 L 700.7 360.2 L 703.6 352.7 L 710.0 349.9 L 709.1 347.8 L 712.1 340.6 L 709.0 338.3 L 708.6 335.0 L 717.2 333.8 L 719.9 331.5 L 720.5 320.4 L 726.1 310.1","M 74.2 434.4 L 64.6 429.4 L 59.9 431.1 L 56.1 430.4 L 44.9 436.4 L 40.0 434.6 L 33.4 427.7","M 100.3 417.2 L 106.5 422.4 L 110.8 441.9 L 116.0 450.8 L 119.5 462.6 L 127.7 469.4","M 405.0 470.8 L 398.0 467.0 L 393.0 466.4 L 391.5 464.3 L 389.6 456.2 L 391.4 450.5 L 391.0 443.9 L 386.7 437.1 L 377.1 433.4 L 364.7 433.3","M 497.2 450.2 L 491.1 452.8 L 479.1 453.9 L 476.9 451.1 L 477.0 445.7 L 473.4 445.6 L 470.5 443.0 L 469.6 437.8 L 463.7 436.3 L 461.5 430.4 L 464.7 422.6 L 459.7 417.2","M 563.6 466.3 L 556.0 464.0 L 552.5 453.4 L 547.5 446.1 L 539.5 442.6 L 531.4 443.3 L 519.1 449.0 L 511.2 446.0 L 504.9 446.3 L 497.2 450.2"],J1=["M 526.1 160.3 L 528.6 158.4 L 533.2 159.1 L 535.9 156.9 L 538.1 157.0 L 537.4 160.0 L 527.0 165.8 L 525.4 165.4 L 525.5 164.1 L 527.9 161.6 L 523.7 160.6 L 524.6 159.5 L 526.1 160.3 Z","M 563.6 124.0 L 568.9 121.0 L 575.1 120.6 L 584.6 127.6 L 585.4 129.9 L 583.5 130.1 L 576.9 124.6 L 571.2 122.5 L 563.6 125.6 L 563.6 124.0 Z","M 409.9 310.1 L 411.6 306.5 L 414.4 306.0 L 416.1 307.9 L 415.7 310.1 L 409.9 310.1 Z","M 398.6 271.0 L 404.2 274.0 L 398.5 276.2 L 397.2 275.3 L 398.6 271.0 Z","M 87.4 384.2 L 84.6 382.3 L 82.9 378.8 L 82.5 376.9 L 84.2 375.8 L 90.4 376.6 L 94.0 378.5 L 94.6 380.1 L 91.6 383.6 L 87.4 384.2 Z","M 77.5 366.8 L 76.3 363.8 L 77.5 362.8 L 79.7 363.1 L 84.2 367.1 L 81.9 368.8 L 77.5 366.8 Z","M 165.9 409.0 L 162.6 408.5 L 157.3 403.9 L 162.2 394.0 L 165.9 394.3 L 165.9 409.0 Z","M 165.9 394.3 L 168.6 394.0 L 173.6 396.4 L 175.1 404.5 L 174.0 407.4 L 165.9 409.0 L 165.9 394.3 Z","M 270.1 417.2 L 269.5 414.5 L 264.1 413.4 L 263.9 411.2 L 260.7 409.6 L 260.2 405.4 L 255.0 400.7 L 253.7 394.1 L 255.7 386.4 L 247.6 375.8 L 247.1 372.6 L 250.9 366.6 L 258.7 365.1 L 262.9 362.6 L 265.1 359.4 L 267.7 358.3 L 275.9 358.7 L 282.2 355.6 L 286.0 351.5 L 288.7 345.4 L 293.1 343.9 L 298.5 347.4 L 298.5 352.4 L 295.2 360.1 L 298.5 366.8 L 298.4 404.0 L 295.9 410.1 L 286.5 416.0 L 283.4 417.2 L 270.1 417.2 Z","M 298.5 366.8 L 304.6 371.9 L 308.9 380.1 L 311.0 380.6 L 314.6 376.5 L 317.5 376.0 L 317.7 377.8 L 313.6 380.3 L 314.5 382.4 L 317.9 385.3 L 321.7 382.7 L 325.0 387.1 L 322.2 390.8 L 317.5 392.8 L 314.1 389.1 L 304.9 392.5 L 298.5 403.9 L 298.5 366.8 Z","M 431.0 411.6 L 434.7 410.5 L 437.2 406.0 L 441.2 406.1 L 441.0 409.9 L 435.1 414.8 L 432.2 414.2 L 431.0 416.8 L 431.0 411.6 Z","M 591.6 345.1 L 592.7 350.8 L 589.1 353.6 L 586.6 353.3 L 588.6 348.1 L 591.6 345.1 Z"],Ae={x:8,y:10,w:718,h:444},j1={"barun-khemchik":"Барыын-Хем.","dzun-khemchik":"Чөөн-Хем.","mongun-taiga":"Мөңгүн-Тайга"},Q1={glacier:"gradGlacier",canyon:"gradCanyon",taiga:"gradTaiga",steppe:"gradSteppe",desert:"gradDesert"};class t2{constructor(t,e,n,s){this.onSelectAndPlayKozhuun=e,this.onUnlockAll=n,this.onResetProgress=s,this.progress=t,this.goBtn?.addEventListener("click",()=>{const r=sn[this.inspectedId];r&&this.progress.unlocked.includes(r.id)&&this.onSelectAndPlayKozhuun(r)}),document.getElementById("btn-tuva-unlock-all")?.addEventListener("click",()=>this.onUnlockAll()),document.getElementById("btn-tuva-reset")?.addEventListener("click",()=>this.onResetProgress()),this.bindZoomAndPan(),this.render()}svgWrap=document.getElementById("tuva-map-svg-wrap");progressCounterEl=document.getElementById("tuva-progress-counter");progressFillEl=document.getElementById("tuva-progress-fill");infoTitleEl=document.getElementById("tuva-k-title");infoFullNameEl=document.getElementById("tuva-k-fullname");infoChipsEl=document.getElementById("tuva-k-chips");infoDescEl=document.getElementById("tuva-k-desc");infoNeighborsEl=document.getElementById("tuva-k-neighbors");infoRecordEl=document.getElementById("tuva-k-record");goBtn=document.getElementById("btn-go-kozhuun");inspectedId="mongun-taiga";activeId="mongun-taiga";progress;zoom=1;panX=Ae.x;panY=Ae.y;currentSvg=null;isDragging=!1;dragMoved=!1;dragStartClientX=0;dragStartClientY=0;dragStartPanX=Ae.x;dragStartPanY=Ae.y;bindZoomAndPan(){document.getElementById("btn-map-zoom-in")?.addEventListener("click",()=>this.adjustZoom(1.32)),document.getElementById("btn-map-zoom-out")?.addEventListener("click",()=>this.adjustZoom(1/1.32)),document.getElementById("btn-map-zoom-reset")?.addEventListener("click",()=>{this.zoom=1,this.panX=Ae.x,this.panY=Ae.y,this.applyViewBox()}),this.svgWrap&&(this.svgWrap.addEventListener("wheel",t=>{t.preventDefault();const e=t.deltaY<0?1.16:1/1.16;this.adjustZoom(e)},{passive:!1}),this.svgWrap.addEventListener("pointerdown",t=>{t.button!==0&&t.pointerType==="mouse"||(this.isDragging=!0,this.dragMoved=!1,this.dragStartClientX=t.clientX,this.dragStartClientY=t.clientY,this.dragStartPanX=this.panX,this.dragStartPanY=this.panY)}),window.addEventListener("pointermove",t=>{if(!this.isDragging||!this.svgWrap)return;const e=t.clientX-this.dragStartClientX,n=t.clientY-this.dragStartClientY;if((Math.abs(e)>4||Math.abs(n)>4)&&(this.dragMoved=!0),!this.dragMoved||this.zoom<=1.01)return;const s=this.svgWrap.getBoundingClientRect(),r=Ae.w/this.zoom,o=Ae.h/this.zoom,a=r/Math.max(s.width,1),c=o/Math.max(s.height,1);this.panX=this.dragStartPanX-e*a,this.panY=this.dragStartPanY-n*c,this.clampPan(),this.applyViewBox()}),window.addEventListener("pointerup",()=>{this.isDragging=!1,setTimeout(()=>{this.dragMoved=!1},20)}))}adjustZoom(t){const e=this.zoom,n=Math.min(2.8,Math.max(1,e*t));if(Math.abs(n-e)<.001)return;const s=Ae.w/e,r=Ae.h/e,o=this.panX+s*.5,a=this.panY+r*.5;this.zoom=n;const c=Ae.w/n,l=Ae.h/n;this.panX=o-c*.5,this.panY=a-l*.5,this.clampPan(),this.applyViewBox()}clampPan(){const t=Ae.w/this.zoom,e=Ae.h/this.zoom,n=Ae.x+Ae.w-t,s=Ae.y+Ae.h-e;this.panX=Math.min(Math.max(this.panX,Ae.x),n),this.panY=Math.min(Math.max(this.panY,Ae.y),s)}applyViewBox(){if(!this.currentSvg)return;const t=Ae.w/this.zoom,e=Ae.h/this.zoom;this.currentSvg.setAttribute("viewBox",`${this.panX.toFixed(1)} ${this.panY.toFixed(1)} ${t.toFixed(1)} ${e.toFixed(1)}`)}updateState(t,e,n){this.activeId=t,this.progress=e,n?this.inspectedId=n:this.inspectedId||(this.inspectedId=t),this.render()}formatTime(t){const e=Math.floor(t/60),n=Math.floor(t%60),s=Math.floor(t%1*100);return`${e.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}.${s.toString().padStart(2,"0")}`}isAdjacentToUnlocked(t){const e=sn[t];return e?e.neighbors.some(n=>this.progress.unlocked.includes(n)):!1}render(){if(this.progressCounterEl&&(this.progressCounterEl.innerText=`${this.progress.unlocked.length} / ${vn.length} открыто • ${this.progress.completed.length} пройдено`),this.progressFillEl){const r=Math.round(this.progress.unlocked.length/vn.length*100);this.progressFillEl.style.width=`${r}%`}if(this.svgWrap){const r="http://www.w3.org/2000/svg",o=document.createElementNS(r,"svg");o.setAttribute("class","tuva-svg"),this.currentSvg=o,this.applyViewBox();const a=document.createElementNS(r,"defs"),c=vn.map(v=>{const m=Bi[v.id];return m?`<path d="${m.d}"/>`:""}).join("");a.innerHTML=`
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
      `,o.appendChild(a);for(let v=90;v<700;v+=105){const m=document.createElementNS(r,"line");m.setAttribute("x1",String(v)),m.setAttribute("y1","10"),m.setAttribute("x2",String(v)),m.setAttribute("y2","454"),m.setAttribute("stroke","rgba(148, 163, 184, 0.06)"),m.setAttribute("stroke-width","1"),o.appendChild(m)}for(let v=80;v<430;v+=90){const m=document.createElementNS(r,"line");m.setAttribute("x1","8"),m.setAttribute("y1",String(v)),m.setAttribute("x2","726"),m.setAttribute("y2",String(v)),m.setAttribute("stroke","rgba(148, 163, 184, 0.06)"),m.setAttribute("stroke-width","1"),o.appendChild(m)}const l=document.createElementNS(r,"g");l.setAttribute("filter","url(#republicShadow)");for(const v of vn){const m=Bi[v.id];if(!m)continue;const p=this.progress.unlocked.includes(v.id),y=this.progress.completed.includes(v.id),x=!p&&this.isAdjacentToUnlocked(v.id),_=document.createElementNS(r,"g");_.setAttribute("class",`kozhuun-node ${p?"unlocked":x?"adjacent":"fog"}`),_.style.cursor="pointer",_.addEventListener("click",()=>{this.dragMoved||(this.inspectedId=v.id,this.render())});const R=document.createElementNS(r,"path");R.setAttribute("d",m.d),R.setAttribute("stroke-linejoin","round");let E="#0c1422",b="rgba(71, 85, 105, 0.45)",P="1.0";p||y?(E=`url(#${Q1[v.biome]})`,b=y?"rgba(52, 211, 153, 0.72)":"rgba(203, 224, 244, 0.42)",P=y?"1.6":"1.15"):x&&(E="url(#gradAdjacent)",b="rgba(245, 183, 0, 0.48)",P="1.2"),R.setAttribute("fill",E),R.setAttribute("fill-opacity",p||y?"0.94":x?"0.88":"0.72"),R.setAttribute("stroke",b),R.setAttribute("stroke-width",P),_.appendChild(R),l.appendChild(_)}o.appendChild(l);const h=document.createElementNS(r,"g");h.setAttribute("clip-path","url(#tuvaBorderClip)"),h.setAttribute("pointer-events","none");for(const v of Z1){const m=document.createElementNS(r,"path");m.setAttribute("d",v),m.setAttribute("fill","none"),m.setAttribute("stroke","rgba(125, 211, 252, 0.32)"),m.setAttribute("stroke-width","1.45"),m.setAttribute("stroke-linecap","round"),m.setAttribute("stroke-linejoin","round"),h.appendChild(m)}for(const v of J1){const m=document.createElementNS(r,"path");m.setAttribute("d",v),m.setAttribute("fill","rgba(56, 189, 248, 0.48)"),m.setAttribute("stroke","rgba(125, 211, 252, 0.55)"),m.setAttribute("stroke-width","0.8"),h.appendChild(m)}if(o.appendChild(h),this.activeId&&this.activeId!==this.inspectedId){const v=Bi[this.activeId];if(v){const m=document.createElementNS(r,"path");m.setAttribute("d",v.d),m.setAttribute("fill","none"),m.setAttribute("stroke","#38bdf8"),m.setAttribute("stroke-width","2.2"),m.setAttribute("stroke-dasharray","5 3"),m.setAttribute("stroke-linejoin","round"),m.setAttribute("pointer-events","none"),o.appendChild(m)}}const u=sn[this.inspectedId],d=Bi[this.inspectedId];if(d){const v=document.createElementNS(r,"path");v.setAttribute("d",d.d),v.setAttribute("fill","rgba(251, 191, 36, 0.14)"),v.setAttribute("stroke","#fbbf24"),v.setAttribute("stroke-width","2.8"),v.setAttribute("stroke-linejoin","round"),v.setAttribute("filter","url(#activeGlow)"),v.setAttribute("pointer-events","none"),o.appendChild(v)}if(u&&d){for(const p of u.neighbors){const y=Bi[p];if(!y)continue;const x=this.progress.unlocked.includes(p),_=(d.cx+y.cx)*.5,R=(d.cy+y.cy)*.5-12,E=document.createElementNS(r,"path");E.setAttribute("d",`M ${d.cx} ${d.cy-10} Q ${_} ${R} ${y.cx} ${y.cy-10}`),E.setAttribute("fill","none"),E.setAttribute("stroke",x?"#38bdf8":"#f59e0b"),E.setAttribute("stroke-width",x?"2.1":"1.7"),E.setAttribute("stroke-dasharray",x?"none":"4 4"),E.setAttribute("stroke-linecap","round"),E.setAttribute("stroke-opacity","0.88"),E.setAttribute("pointer-events","none"),o.appendChild(E);const b=document.createElementNS(r,"circle");b.setAttribute("cx",String(y.cx)),b.setAttribute("cy",String(y.cy-10)),b.setAttribute("r","3.2"),b.setAttribute("fill",x?"#7dd3fc":"#fbbf24"),b.setAttribute("stroke","#070c14"),b.setAttribute("stroke-width","1.2"),b.setAttribute("pointer-events","none"),o.appendChild(b)}const v=document.createElementNS(r,"circle");v.setAttribute("cx",String(d.cx)),v.setAttribute("cy",String(d.cy-10)),v.setAttribute("r","6.5"),v.setAttribute("fill","rgba(251, 191, 36, 0.25)"),v.setAttribute("stroke","#fbbf24"),v.setAttribute("stroke-width","1.5"),v.setAttribute("pointer-events","none"),o.appendChild(v);const m=document.createElementNS(r,"circle");m.setAttribute("cx",String(d.cx)),m.setAttribute("cy",String(d.cy-10)),m.setAttribute("r","3.5"),m.setAttribute("fill","#fbbf24"),m.setAttribute("stroke","#070c14"),m.setAttribute("stroke-width","1.2"),m.setAttribute("pointer-events","none"),o.appendChild(m)}const f=document.createElementNS(r,"text");f.setAttribute("x",String(il.x)),f.setAttribute("y",String(il.y)),f.setAttribute("text-anchor","middle"),f.setAttribute("dominant-baseline","central"),f.setAttribute("font-size","11"),f.setAttribute("fill","#f5b700"),f.setAttribute("stroke","#070c14"),f.setAttribute("stroke-width","2.5"),f.setAttribute("paint-order","stroke"),f.setAttribute("pointer-events","none"),f.textContent="★",o.appendChild(f);for(const v of vn){const m=Bi[v.id];if(!m)continue;const p=this.progress.unlocked.includes(v.id),y=this.progress.completed.includes(v.id),x=!p&&this.isAdjacentToUnlocked(v.id),_=this.inspectedId===v.id||this.activeId===v.id,R=document.createElementNS(r,"text");R.setAttribute("x",String(m.cx)),R.setAttribute("y",String(m.cy+4)),R.setAttribute("text-anchor","middle"),R.setAttribute("font-size",_?"11.4":"10.2"),R.setAttribute("font-weight",_?"800":"700"),R.setAttribute("fill",_?"#fef08a":y?"#a7f3d0":p?"#f8fafc":x?"#cbd5e1":"#64748b"),R.setAttribute("paint-order","stroke"),R.setAttribute("stroke","#070c16"),R.setAttribute("stroke-width","3.6"),R.setAttribute("stroke-linejoin","round"),R.setAttribute("pointer-events","none");const E=j1[v.id]||v.nameTyv,b=y?"✓ ":!p&&x?"🔒 ":"";R.textContent=`${b}${E}`,o.appendChild(R)}const g=document.createElementNS(r,"g");g.setAttribute("pointer-events","none"),g.innerHTML=`
        <text x="26" y="42" font-size="13" font-weight="800" letter-spacing="1.6" fill="rgba(148, 163, 184, 0.34)">РЕСПУБЛИКА ТЫВА</text>
        <text x="26" y="57" font-size="9.5" font-weight="600" fill="rgba(148, 163, 184, 0.28)">17 КОЖУУНОВ • АТЛАС РАЛЛИ</text>
        <g transform="translate(46, 422)" opacity="0.45">
          <circle cx="0" cy="0" r="13" fill="none" stroke="#94a3b8" stroke-width="1"/>
          <polygon points="0,-10 3,2 0,-1 -3,2" fill="#f5b700"/>
          <text x="0" y="-15" text-anchor="middle" font-size="8.5" font-weight="800" fill="#cbd5e1">С</text>
        </g>
      `,o.appendChild(g),this.svgWrap.innerHTML="",this.svgWrap.appendChild(o)}const t=sn[this.inspectedId]||vn[0],e=this.progress.unlocked.includes(t.id),n=this.progress.completed.includes(t.id),s=!e&&this.isAdjacentToUnlocked(t.id);if(this.infoTitleEl&&(this.infoTitleEl.innerText=t.nameTyv),this.infoFullNameEl&&(this.infoFullNameEl.innerText=`${t.nameRu} кожуун • ${t.capital}`),this.infoChipsEl){const r="★".repeat(t.difficulty)+"☆".repeat(5-t.difficulty),o=eh(t),a=zr(t);this.infoChipsEl.innerHTML=`
        <span class="k-chip">${t.biomeLabel}</span>
        <span class="k-chip">${o.label}</span>
        <span class="k-chip">💧 ${a.waterName}</span>
        <span class="k-chip">🏛️ ${a.landmarkName}</span>
        <span class="k-chip">${t.elevationText}</span>
        <span class="k-chip k-chip-stars">${r}</span>
      `}if(this.infoDescEl&&(this.infoDescEl.innerText=e?t.description:s?"Этап закрыт. Пройдите любой соседний открытый кожуун, чтобы открыть дорогу сюда.":"Район скрыт туманом войны. Продвигайтесь по соседним кожуунам от Мөңгүн-Тайги."),this.infoNeighborsEl){this.infoNeighborsEl.innerHTML="";const r=document.createElement("span");r.className="k-nb-label",r.innerText="Соседи:",this.infoNeighborsEl.appendChild(r);for(const o of t.neighbors){const a=sn[o];if(!a)continue;const c=this.progress.completed.includes(o),l=this.progress.unlocked.includes(o),h=document.createElement("button");h.type="button",h.className=`k-nb-pill ${c?"done":l?"open":"locked"}`,h.innerText=`${c?"✓":l?"•":"🔒"} ${a.nameTyv}`,h.addEventListener("click",()=>{this.inspectedId=o,this.render()}),this.infoNeighborsEl.appendChild(h)}}if(this.infoRecordEl){const r=this.progress.bestTimes[t.id];n&&r?(this.infoRecordEl.innerText=`✓ Пройден • ${this.formatTime(r)}`,this.infoRecordEl.className="tuva-record-tag done"):e?(this.infoRecordEl.innerText="Открыт",this.infoRecordEl.className="tuva-record-tag open"):(this.infoRecordEl.innerText="Закрыт",this.infoRecordEl.className="tuva-record-tag locked")}this.goBtn&&(this.goBtn.disabled=!e,this.goBtn.innerText=e?this.activeId===t.id?"▶ Ехать в этом кожууне":`▶ Выбрать: ${t.nameTyv}`:"Сначала пройдите соседа")}}const Oi=[{name:"Диорама",back:8.8,up:5,lookAhead:4.5,baseFov:48},{name:"Ралли",back:6.6,up:3.1,lookAhead:6.2,baseFov:56},{name:"Сверху",back:11.5,up:16.5,lookAhead:2.5,baseFov:44}];class e2{canvas;renderer;scene;camera;hemiLight;sun;skyDomeMesh;physics;car;track;currentKozhuun;currentWeather;tuvaProgress;tuvaMap;particles;tireTracks;sound;hud;isRunning=!1;stageTime=0;lastTime=0;hasReachedMidpoint=!1;cameraModeIdx=0;activeStation=null;cullTimer=0;currentCamPos=new T;currentCamTarget=new T;constructor(){this.canvas=document.getElementById("game-canvas"),this.renderer=new vm({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=rl,this.renderer.toneMapping=al,this.renderer.toneMappingExposure=1.12,this.scene=new Bl;const t=new ha(this.renderer);this.scene.environment=t.fromScene(new n1,.04).texture,t.dispose(),this.scene.background=new vt(10405096),this.scene.fog=new Sr(12900846,.0017),this.skyDomeMesh=new F(new Me(360,24,16),new Dn({side:Ve,fog:!1})),this.scene.add(this.skyDomeMesh),this.camera=new je(Oi[0].baseFov,window.innerWidth/window.innerHeight,.5,430),this.hemiLight=new Jm(14412542,3887723,.72),this.scene.add(this.hemiLight),this.sun=new e1(16773590,1.95),this.sun.position.set(95,95,-75),this.sun.castShadow=!0,this.sun.shadow.mapSize.width=2048,this.sun.shadow.mapSize.height=2048,this.sun.shadow.camera.near=10,this.sun.shadow.camera.far=300;const e=38;this.sun.shadow.camera.left=-e,this.sun.shadow.camera.right=e,this.sun.shadow.camera.top=e,this.sun.shadow.camera.bottom=-e,this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.05,this.scene.add(this.sun),this.scene.add(this.sun.target),this.tuvaProgress=is(),this.currentKozhuun=sn["mongun-taiga"],this.physics=new i1,this.physics.boostReserveMax=this.tuvaProgress.boostReserveLevel,this.physics.applySpec(qi.uaz),this.car=new r1("uaz"),this.scene.add(this.car.mesh),this.particles=new W1,this.scene.add(this.particles.group),this.tireTracks=new X1,this.scene.add(this.tireTracks.group),this.sound=new q1,this.hud=new $1(()=>this.startStage(),()=>this.resetStage(),()=>this.cycleCamera(),n=>this.selectCar(n),()=>this.pauseToGarage(),()=>this.sound.toggleMute(),()=>this.rerollWeather(),n=>{this.hud.hideOverlayAndStart(),this.loadKozhuunStage(n,!0)},()=>this.buyBoostUpgrade(),()=>this.handleStationPrimary(),()=>this.buyBoostUpgrade()),this.hud.setCameraModeLabel(Oi[0].name),this.hud.updateEconomy(this.tuvaProgress.rubles,this.tuvaProgress.boostReserveLevel),this.tuvaMap=new t2(this.tuvaProgress,n=>{this.hud.toggleMapModal(!1),this.loadKozhuunStage(n,!0)},()=>{this.tuvaProgress=N1(),this.hud.setKozhuunInfo(this.currentKozhuun,this.tuvaProgress),this.tuvaMap.updateState(this.currentKozhuun.id,this.tuvaProgress)},()=>{this.tuvaProgress=F1(),this.loadKozhuunStage(sn["mongun-taiga"],!1)}),this.loadKozhuunStage(this.currentKozhuun,!1),window.addEventListener("resize",()=>this.onResize()),this.lastTime=performance.now(),requestAnimationFrame(n=>this.tick(n))}applySkyTheme(t,e){const n=e.skyTopOverride||t.skyTop,s=e.skyBottomOverride||t.skyBottom,r=document.createElement("canvas");r.width=4,r.height=256;const o=r.getContext("2d"),a=o.createLinearGradient(0,0,0,256);a.addColorStop(0,n),a.addColorStop(.55,s),a.addColorStop(1,s),o.fillStyle=a,o.fillRect(0,0,4,256);const c=new Qe(r);c.colorSpace=Ce;const l=this.skyDomeMesh.material;l.map&&l.map.dispose(),l.map=c,l.needsUpdate=!0;const h=new vt(t.fogColor);e.fogTintHex!==void 0&&e.fogTintWeight&&h.lerp(new vt(e.fogTintHex),e.fogTintWeight),this.scene.background=h,this.scene.fog=new Sr(h.getHex(),t.fogDensity*e.fogMultiplier),this.sun.color.setHex(e.sunColor),this.sun.intensity=e.sunIntensity,this.hemiLight.color.setHex(e.hemiSky),this.hemiLight.groundColor.setHex(e.hemiGround),this.hemiLight.intensity=e.hemiIntensity,this.particles.setWeatherMode(e.particleKind,e.windX),this.physics.weatherGripFactor=e.gripFactor,this.hud.setWeatherInfo(e)}rerollWeather(){this.currentWeather=wo(this.currentKozhuun,this.currentWeather?.id),this.applySkyTheme(this.currentKozhuun,this.currentWeather)}loadKozhuunStage(t,e){this.currentKozhuun=t,this.currentWeather=wo(t),this.track&&this.scene.remove(this.track.sceneGroup),this.applySkyTheme(t,this.currentWeather),this.track=H1(t),this.scene.add(this.track.sceneGroup),this.physics.surfaceSampler=this.track.surfaceSampler,this.physics.reset(this.track.startPosition,this.track.startYaw),this.tireTracks.reset(),this.hud.setKozhuunInfo(t,this.tuvaProgress),this.hud.setMinimapTrack(this.track.minimapPoints),this.hud.resetDrivenPath(this.track.startPosition.x,this.track.startPosition.z,this.track.startYaw),this.tuvaMap.updateState(t.id,this.tuvaProgress,t.id),this.car.update(this.physics.position,this.physics.yaw,0,0,0,0,!1,.016);const n=new T(-Math.sin(this.physics.yaw),0,-Math.cos(this.physics.yaw)),s=Oi[0];this.currentCamPos.copy(this.physics.position).sub(n.clone().multiplyScalar(s.back)).add(new T(0,s.up,0)),this.currentCamTarget.copy(this.physics.position).add(n.clone().multiplyScalar(s.lookAhead)),e?(this.hud.hideOverlayAndStart(),this.startStage()):(this.isRunning=!1,this.stageTime=0)}startStage(){this.sound.init(),this.tireTracks.reset(),this.resetAnimals(),this.physics.reset(this.track.startPosition,this.track.startYaw),this.hud.resetDrivenPath(this.track.startPosition.x,this.track.startPosition.z,this.track.startYaw),this.stageTime=0,this.hasReachedMidpoint=!1,this.isRunning=!0}resetStage(){this.tireTracks.reset(),this.resetAnimals(),this.resetServicePoints(),this.currentWeather=wo(this.currentKozhuun,this.currentWeather?.id),this.applySkyTheme(this.currentKozhuun,this.currentWeather),this.physics.boostReserveMax=this.tuvaProgress.boostReserveLevel,this.physics.reset(this.track.startPosition,this.track.startYaw),this.hud.resetDrivenPath(this.track.startPosition.x,this.track.startPosition.z,this.track.startYaw),this.hud.updateEconomy(this.tuvaProgress.rubles,this.tuvaProgress.boostReserveLevel),this.hud.setStationPrompt(null,this.tuvaProgress.rubles,this.tuvaProgress.boostReserveLevel),this.activeStation=null,this.stageTime=0,this.hasReachedMidpoint=!1,this.isRunning=!0}resetServicePoints(){for(const t of this.track.servicePoints)t.collected=!1,t.kind==="canister"&&(t.mesh.visible=!0)}buyBoostUpgrade(){if(this.tuvaProgress.boostReserveLevel>=3){this.hud.showToast("⚡ Запас ускорения уже на максимуме (×3)!");return}const t=this.tuvaProgress.boostReserveLevel===1?1800:3200,e=B1(t);if(!e){this.hud.showToast(`❌ Не хватает рублей (нужно ${t.toLocaleString("ru-RU")} ₽)`);return}this.tuvaProgress=e,this.physics.boostReserveMax=e.boostReserveLevel,this.physics.boostFuel=e.boostReserveLevel,this.hud.updateEconomy(e.rubles,e.boostReserveLevel),this.hud.setStationPrompt(this.activeStation,e.rubles,e.boostReserveLevel),this.hud.showToast(`⚡ Куплен запас ускорения ×${e.boostReserveLevel}!`),this.sound.playPop()}handleStationPrimary(){if(!this.activeStation)return;const t=z1(300);if(!t){this.hud.showToast("❌ Не хватает рублей (нужно 300 ₽)");return}this.tuvaProgress=t,this.physics.boostFuel=this.physics.boostReserveMax,this.hud.updateEconomy(t.rubles,t.boostReserveLevel),this.hud.setStationPrompt(this.activeStation,t.rubles,t.boostReserveLevel),this.hud.showToast(`⚡ Нитро пополнено до ×${this.physics.boostReserveMax} (-300 ₽)!`),this.sound.playPop()}updateServicePoints(t){let e=null;for(const r of this.track.servicePoints){const o=r.mesh.userData.spinProp;o&&(o.rotation.y+=t*2.2),r.kind==="canister"&&!r.collected&&(r.mesh.rotation.y+=t*1.8);const a=this.physics.position.x-r.position.x,c=this.physics.position.z-r.position.z;a*a+c*c>r.radius*r.radius||(r.kind==="canister"&&!r.collected?(r.collected=!0,r.mesh.visible=!1,this.physics.boostFuel=Math.min(this.physics.boostReserveMax,this.physics.boostFuel+1),this.hud.showToast("⚡ Канистра Нитро: +1.0 заряд ускорения!"),this.sound.playPop()):r.kind==="ovaa_shrine"&&!r.collected?(r.collected=!0,this.physics.boostFuel=Math.min(this.physics.boostReserveMax,this.physics.boostFuel+.85),this.hud.showToast("🙏 Дух Оваа наполнил Нитро!"),this.sound.playPop()):(r.kind==="azs"||r.kind==="boost_shop")&&(e={kind:r.kind,name:r.name}))}const n=this.activeStation?`${this.activeStation.kind}:${this.activeStation.name}`:"",s=e?`${e.kind}:${e.name}`:"";n!==s&&(this.activeStation=e,this.hud.setStationPrompt(e,this.tuvaProgress.rubles,this.tuvaProgress.boostReserveLevel))}resetAnimals(){for(const t of this.track.animals)t.position.copy(t.homePos),t.mesh.position.copy(t.homePos),t.mesh.rotation.set(0,t.heading,0),t.state="walk",t.stateTimer=2,t.hitVelocity.set(0,0,0)}cycleCamera(){this.cameraModeIdx=(this.cameraModeIdx+1)%Oi.length,this.hud.setCameraModeLabel(Oi[this.cameraModeIdx].name)}pauseToGarage(){this.isRunning=!1,this.stageTime=0,this.hud.clearInputs(),this.hud.setStationPrompt(null,this.tuvaProgress.rubles,this.tuvaProgress.boostReserveLevel),this.activeStation=null,this.sound.pauseEngine(),this.physics.reset(this.track.startPosition,this.track.startYaw),this.tireTracks.reset(),this.car.update(this.physics.position,this.physics.yaw,0,0,0,0,!1,.016)}selectCar(t){this.car.setCarModel(t),this.physics.applySpec(qi[t])}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}tick(t){requestAnimationFrame(r=>this.tick(r));const e=Math.min((t-this.lastTime)/1e3,.05);if(this.lastTime=t,this.isRunning){this.stageTime+=e,this.hud.autoGas&&this.hud.inputs.brake===0&&(this.hud.inputs.throttle=1),this.physics.update(e,this.hud.inputs);const r=this.hud.inputs.brake>0||this.hud.inputs.handbrake;this.car.update(this.physics.position,this.physics.yaw,this.physics.pitch,this.physics.roll,this.physics.steerAngle,this.physics.speedKmh,r,e),this.sound.updateEngine(this.physics.rpm,this.hud.inputs.throttle,this.physics.isBoosting),this.sound.updateTireSlip(this.physics.lateralSlip);const o=new T(-Math.sin(this.physics.yaw),0,-Math.cos(this.physics.yaw)),a=this.car.rearLeftWheel.getWorldPosition(new T),c=this.car.rearRightWheel.getWorldPosition(new T),l=this.physics.isDrifting||r&&this.physics.speedKmh>8||this.physics.isOffRoad&&this.physics.speedKmh>5,h=this.physics.position.y-.32;if(this.tireTracks.emit(a,c,this.physics.yaw,h,l),(this.physics.isDrifting||this.physics.isBoosting||this.physics.isOffRoad||this.hud.inputs.throttle>0&&this.physics.speedKmh>6)&&this.physics.speedKmh>3){const m=this.physics.isDrifting||this.physics.isOffRoad?.95:Math.min(.45+this.physics.speedKmh/140,.85),p=this.currentKozhuun.sprayColor;if(this.particles.spawnTireRoost(a,this.physics.velocity,o,this.physics.isOffRoad,m,p),this.particles.spawnTireRoost(c,this.physics.velocity,o,this.physics.isOffRoad,m,p),this.physics.isOffRoad||this.physics.isDrifting){const y=this.car.frontLeftWheel.getWorldPosition(new T),x=this.car.frontRightWheel.getWorldPosition(new T);this.particles.spawnTireRoost(y,this.physics.velocity,o,this.physics.isOffRoad,m*.55,p),this.particles.spawnTireRoost(x,this.physics.velocity,o,this.physics.isOffRoad,m*.55,p)}}if(this.physics.isBoosting&&this.particles.spawnNitroFlame(this.car.exhaustPoint,o),this.physics.health<50&&Math.random()<.35){const m=this.physics.position.clone().addScaledVector(o,1.4).add(new T(0,.9,0));this.particles.spawnSmoke(m,!0)}this.hud.inputs.throttle===0&&this.physics.rpm>.78&&Math.random()<.08&&(this.sound.playPop(),this.particles.spawnBackfire(this.car.exhaustPoint)),this.checkObstacleCollisions();const d=this.track.getClosestProgress(this.physics.position);if(d>.4&&(this.hasReachedMidpoint=!0),this.hasReachedMidpoint&&d>=.972&&this.stageTime>15){this.isRunning=!1,this.hud.clearInputs(),this.sound.pauseEngine();const m=Math.floor(this.stageTime/60),p=Math.floor(this.stageTime%60),y=Math.floor(this.stageTime%1*100),x=`${m.toString().padStart(2,"0")}:${p.toString().padStart(2,"0")}.${y.toString().padStart(2,"0")}`,_=U1(this.currentKozhuun.id,this.stageTime,this.physics.driftScore),R=800+Math.min(1200,Math.round(this.physics.driftScore*.25));this.tuvaProgress=k1(R),this.hud.updateEconomy(this.tuvaProgress.rubles,this.tuvaProgress.boostReserveLevel),this.hud.showToast(`💰 Финиш! +${R.toLocaleString("ru-RU")} ₽`),this.tuvaMap.updateState(this.currentKozhuun.id,this.tuvaProgress,_.newlyUnlocked[0]||this.currentKozhuun.id),this.hud.showFinish(x,this.physics.driftScore,_.newlyUnlocked,this.tuvaProgress.unlocked.length)}this.updateServicePoints(e);const f=this.track.getPaceNote(d),g=parseInt(this.currentKozhuun.elevationText,10)||1e3,v=Math.round(g+Math.max(0,this.physics.position.y)*1.65);this.hud.update(this.physics.speedKmh,this.physics.gear,this.physics.rpm,this.stageTime,d,this.physics.driftScore,this.physics.driftMultiplier,this.physics.isDrifting,f,this.physics.position.x,this.physics.position.z,this.physics.yaw,v,this.physics.boostFuel,this.physics.isBoosting,this.physics.health,this.physics.boostReserveMax)}this.updateLivingWorld(e,t);const n=this.track.animatedOvaa.userData.ribbons;if(n){const r=t*.004;for(const o of n){const a=o.userData.phase||0;o.rotation.z=.72+Math.sin(r+a)*.22,o.rotation.x=.2+Math.cos(r*1.3+a)*.14}}this.particles.update(e,this.physics.position);const s=this.currentWeather?this.currentWeather.sunElevation:1;if(this.sun.position.set(this.physics.position.x+95,this.physics.position.y+95*s,this.physics.position.z-75),this.sun.target.position.copy(this.physics.position),this.sun.target.updateMatrixWorld(),!this.isRunning&&this.stageTime===0){const r=t*45e-5,o=6.2,a=this.physics.position.x+Math.sin(r)*o,c=this.physics.position.z+Math.cos(r)*o,l=this.track.terrainHeightAt(a,c)+1.25,h=Math.max(this.physics.position.y+1.95,l);this.camera.position.lerp(new T(a,h,c),Math.min(4*e,1)),this.camera.lookAt(this.physics.position.x,this.physics.position.y+.05,this.physics.position.z)}else{const r=Oi[this.cameraModeIdx],o=new T(-Math.sin(this.physics.yaw),0,-Math.cos(this.physics.yaw)),a=this.physics.position.clone().sub(o.clone().multiplyScalar(r.back)).add(new T(0,r.up,0)),c=this.track.terrainHeightAt(a.x,a.z)+1.8;a.y<c&&(a.y=c),this.currentCamPos.lerp(a,Math.min(6*e,1)),this.camera.position.copy(this.currentCamPos);const l=this.physics.isBoosting?8.5:0,h=r.baseFov+Math.min(this.physics.speedKmh*.09,10)+l;this.camera.fov+=(h-this.camera.fov)*Math.min(6*e,1),this.camera.updateProjectionMatrix();const u=this.physics.velocity.lengthSq()>4?this.physics.velocity.clone().normalize():o,f=o.clone().lerp(u,.35).normalize().multiplyScalar(r.lookAhead),g=this.physics.position.clone().add(new T(0,.8,0)).add(f);if(this.currentCamTarget.lerp(g,Math.min(8.5*e,1)),this.camera.lookAt(this.currentCamTarget),this.physics.impactShake>.01){const v=this.physics.impactShake*.42;this.camera.position.x+=(Math.random()-.5)*v,this.camera.position.y+=(Math.random()-.5)*v*.7}}if(this.skyDomeMesh.position.copy(this.camera.position),this.cullTimer+=e,this.cullTimer>=.1){this.cullTimer=0;const r=this.camera.position.x,o=this.camera.position.z;for(const a of this.track.cullableProps){const c=a.x-r,l=a.z-o;a.obj.visible=c*c+l*l<a.maxDistSq}}this.renderer.render(this.scene,this.camera)}checkObstacleCollisions(){for(const e of this.track.obstacles){const n=this.physics.position.x-e.x,s=this.physics.position.z-e.z,r=1.25+e.radius,o=n*n+s*s;if(o<r*r&&o>1e-5){const a=Math.sqrt(o),c=n/a,l=s/a;if(this.physics.position.x=e.x+c*(r+.05),this.physics.position.z=e.z+l*(r+.05),this.physics.speedKmh>10){const h=Math.min(22,4+this.physics.speedKmh*.16);this.physics.applyImpact(c,l,h,4.5),this.sound.playCrash(Math.min(this.physics.speedKmh/60,1)),this.hud.triggerDamageFlash()}}}}updateLivingWorld(t,e){Er.uTime.value=e*.001,this.track.waterTex&&(this.track.waterTex.offset.y-=t*.42);const n=this.currentWeather?.id;Er.uWindStrength.value=n==="blizzard"||n==="sandstorm"?1.85:n==="rain"?1.35:.9;const s=new T().setFromMatrixColumn(this.camera.matrixWorld,0);for(const r of this.track.eagles){r.angle+=r.angularSpeed*t;const o=r.center.x+Math.cos(r.angle)*r.radius,a=r.center.z+Math.sin(r.angle)*r.radius,c=r.altitude+Math.sin(r.angle*2)*2.2,l=-Math.sin(r.angle)*r.angularSpeed,h=Math.cos(r.angle)*r.angularSpeed;r.mesh.position.set(o,c,a),r.mesh.rotation.y=Math.atan2(-l,-h),r.mesh.rotation.z=r.angularSpeed>0?-.22:.22;const u=Math.sin(e*.008+r.angle*3)*.32,d=r.mesh.userData.leftWing,f=r.mesh.userData.rightWing;if(d&&(d.rotation.z=u),f&&(f.rotation.z=-u),this.isRunning){const g=r.mesh.position.distanceTo(this.physics.position);if(g<54&&Math.random()<.008){const v=r.mesh.position.clone().sub(this.camera.position).normalize();this.sound.playAnimalVoice("eagle",v.dot(s),g)}}}if(Math.random()<.25)for(const r of this.track.chimneyPositions)r.distanceToSquared(this.physics.position)<22500&&this.particles.spawnSmoke(r,!1);for(const r of this.track.animals){const o=r.position.x-this.physics.position.x,a=r.position.z-this.physics.position.z,c=o*o+a*a,l=Math.sqrt(c);if(r.state==="hit"){r.stateTimer-=t,r.position.addScaledVector(r.hitVelocity,t),r.hitVelocity.multiplyScalar(Math.exp(-4.5*t)),r.position.y=this.track.terrainHeightAt(r.position.x,r.position.z),r.mesh.position.copy(r.position),r.mesh.rotation.z=ae.lerp(r.mesh.rotation.z,Math.PI*.42,Math.min(8*t,1)),r.stateTimer<=0&&(r.mesh.rotation.z=0,r.state="flee",r.stateTimer=3.5);continue}if(this.isRunning&&l<2.25&&this.physics.speedKmh>8){const z=o/(l||1),rt=a/(l||1);r.state="hit",r.stateTimer=2.6,r.hitVelocity.set(z*9.5,0,rt*9.5);const pt=r.kind==="yak"||r.kind==="camel"?Math.min(28,8+this.physics.speedKmh*.22):Math.min(24,6+this.physics.speedKmh*.18);this.physics.applyImpact(-z,-rt,pt,4.2),this.sound.playCrash(Math.min(this.physics.speedKmh/55,1)),this.sound.playAnimalVoice(r.kind,0,4),this.hud.triggerDamageFlash(),this.particles.spawnTireRoost(r.position,this.physics.velocity,new T(z,0,rt),!0,1,this.currentKozhuun.sprayColor);continue}const h=this.physics.isBoosting?32:22;if(this.isRunning&&l<h&&this.physics.speedKmh>9){if(r.state!=="flee"){const z=r.position.clone().sub(this.camera.position).normalize();this.sound.playAnimalVoice(r.kind,z.dot(s),l)}r.state="flee",r.stateTimer=2.6}let u=0;if(r.state==="flee"){r.stateTimer-=t;const z=o/(l||1),rt=a/(l||1),lt=Math.atan2(-z,-rt);r.heading=this.lerpAngle(r.heading,lt,1-Math.exp(-6.5*t)),u=r.kind==="wolf"?9:r.kind==="roe_deer"||r.kind==="horse"||r.kind==="reindeer"?8.2:r.kind==="argali"?6.9:5.2,r.stateTimer<=0&&l>28&&(r.state="walk",r.stateTimer=4)}else if(r.state==="walk"){r.stateTimer-=t;const z=r.patrolTarget.x-r.position.x,rt=r.patrolTarget.z-r.position.z,lt=Math.sqrt(z*z+rt*rt);if(lt<1.2){const pt=r.homePos.clone();r.homePos.copy(r.patrolTarget),r.patrolTarget.copy(pt),r.state="graze",r.stateTimer=2.2+Math.random()*3}else{const pt=Math.atan2(-z/lt,-rt/lt);r.heading=this.lerpAngle(r.heading,pt,1-Math.exp(-3.2*t)),u=r.speed}}else r.stateTimer-=t,r.stateTimer<=0&&(r.state="walk",r.stateTimer=5);if(u>.05){r.position.x+=-Math.sin(r.heading)*u*t,r.position.z+=-Math.cos(r.heading)*u*t;for(const z of this.track.animals){if(z===r||z.state==="hit")continue;const rt=r.position.x-z.position.x,lt=r.position.z-z.position.z,pt=rt*rt+lt*lt;if(pt>.01&&pt<4.4){const Wt=Math.sqrt(pt),te=(2.1-Wt)*1.6*t;r.position.x+=rt/Wt*te,r.position.z+=lt/Wt*te}}}const d=this.track.terrainHeightAt(r.position.x,r.position.z);r.position.y=d;const f=-Math.sin(r.heading),g=-Math.cos(r.heading),v=Math.cos(r.heading),m=-Math.sin(r.heading),p=this.track.terrainHeightAt(r.position.x+f*.65,r.position.z+g*.65),y=this.track.terrainHeightAt(r.position.x-f*.65,r.position.z-g*.65),x=this.track.terrainHeightAt(r.position.x+v*.5,r.position.z+m*.5),_=this.track.terrainHeightAt(r.position.x-v*.5,r.position.z-m*.5),R=Math.atan2(p-y,1.3),E=Math.atan2(_-x,1),b=r.state==="flee"&&u>3;r.phase+=t*(b?14.5:u>.1?6:1.7);const P=b?Math.abs(Math.sin(r.phase))*.14:u>.1?Math.abs(Math.sin(r.phase))*.035:0,S=b?Math.cos(r.phase)*.09:0;r.mesh.position.set(r.position.x,d+P,r.position.z),r.mesh.rotation.y=r.heading;const M=1-Math.exp(-9*t);r.mesh.rotation.x=ae.lerp(r.mesh.rotation.x,R+S,M),r.mesh.rotation.z=ae.lerp(r.mesh.rotation.z,E,M);const C=r.mesh.userData.legs,N=r.mesh.userData.lowerLegs;if(C&&C.length===4)if(b){const z=Math.sin(r.phase)*.62,rt=Math.sin(r.phase+2.55)*.64,lt=[z,z*.92,rt,rt*.92];for(let pt=0;pt<4;pt++){const Wt=C[pt].userData.baseAngle??0;if(C[pt].rotation.x=ae.lerp(C[pt].rotation.x,Wt+lt[pt],M),N&&N[pt]){const te=N[pt].userData.baseAngle??0,nt=Math.max(0,-Math.cos(r.phase+(pt>=2?2.55:0)))*(pt>=2?.65:.92);N[pt].rotation.x=ae.lerp(N[pt].rotation.x,te+nt,M)}}}else if(u>.1){const z=Math.sin(r.phase)*.34,rt=[z,-z,-z,z];for(let lt=0;lt<4;lt++){const pt=C[lt].userData.baseAngle??0;if(C[lt].rotation.x=ae.lerp(C[lt].rotation.x,pt+rt[lt],M),N&&N[lt]){const Wt=N[lt].userData.baseAngle??0,te=Math.max(0,Math.cos(r.phase+(lt===1||lt===2?Math.PI:0)))*.42;N[lt].rotation.x=ae.lerp(N[lt].rotation.x,Wt+te,M)}}}else for(let z=0;z<4;z++){const rt=C[z].userData.baseAngle??0;if(C[z].rotation.x=ae.lerp(C[z].rotation.x,rt,M),N&&N[z]){const lt=N[z].userData.baseAngle??0;N[z].rotation.x=ae.lerp(N[z].rotation.x,lt,M)}}const G=r.mesh.userData.neck,q=r.mesh.userData.head,J=r.mesh.userData.tail,W=r.mesh.userData.tailTip,Y=r.mesh.userData.ears;if(G){const z=r.state==="graze"&&Math.sin(r.phase*.35)>.65?-.35:0,rt=r.state==="graze"?.56+z+Math.sin(r.phase)*.08:b?.22:Math.sin(r.phase)*.05;G.rotation.x=ae.lerp(G.rotation.x,rt,M)}if(q){const z=r.state==="graze"?.22+Math.sin(r.phase*1.8)*.12:Math.sin(r.phase)*.06,rt=r.state==="graze"?Math.sin(r.phase*.42)*.24:b?0:Math.sin(r.phase*.5)*.12;q.rotation.x=ae.lerp(q.rotation.x,z,M),q.rotation.y=ae.lerp(q.rotation.y,rt,M*.65)}if(Y&&Y.length===2){const z=Math.sin(e*.006+r.homePos.x)>.88?.28:.04*Math.sin(r.phase*1.7);Y[0].rotation.x=ae.lerp(Y[0].rotation.x,-.15+z,M),Y[1].rotation.x=ae.lerp(Y[1].rotation.x,-.15-z*.7,M)}if(J){const z=J.userData.baseAngle??.35;J.rotation.x=ae.lerp(J.rotation.x,z+(b?.42:0),M),J.rotation.z=Math.sin(r.phase*(b?1.5:1.1))*(b?.34:.18)}W&&(W.rotation.z=Math.sin(r.phase*(b?1.5:1.1)-.85)*(b?.48:.26)),b&&l<36&&Math.random()<.25&&this.particles.spawnTireRoost(r.position,new T(f*u*.3,0,g*u*.3),new T(-f,.2,-g),!1,.35,this.currentKozhuun.sprayColor)}}lerpAngle(t,e,n){let s=e-t;for(;s<-Math.PI;)s+=Math.PI*2;for(;s>Math.PI;)s-=Math.PI*2;return t+s*n}}window.addEventListener("DOMContentLoaded",()=>{new e2});
