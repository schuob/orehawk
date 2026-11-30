var fh="170";var fp=0,au=1,pp=2;var bd=1,ph=2,Jn=3,vi=0,Ke=1,ze=2,Nn=0,gi=1,hn=2,lu=3,cu=4,mp=5,Ni=100,gp=101,xp=102,vp=103,yp=104,_p=200,bp=201,Mp=202,Ep=203,Gl=204,Wl=205,Sp=206,Tp=207,wp=208,Ap=209,Rp=210,Cp=211,Ip=212,Pp=213,Dp=214,Xl=0,ql=1,Yl=2,ys=3,Zl=4,$l=5,Jl=6,Kl=7,Md=0,Lp=1,Up=2,xi=0,mh=1,gh=2,xh=3,Sr=4,Np=5,vh=6,yh=7;var Ed=300,_s=301,bs=302,Ql=303,jl=304,aa=306,tc=1e3,Bi=1001,ec=1002,Re=1003,Fp=1004;var Wr=1005;var Ln=1006,al=1007;var Oi=1008;var ti=1009,Sd=1010,Td=1011,ar=1012,_h=1013,ki=1014,Un=1015,Ye=1016,bh=1017,Mh=1018,Ms=1020,wd=35902,Ad=1021,Rd=1022,sn=1023,Cd=1024,Id=1025,gs=1026,Es=1027,Eh=1028,Sh=1029,Pd=1030,Th=1031;var wh=1033,Mo=33776,Eo=33777,So=33778,To=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,lc=37496,cc=37808,hc=37809,uc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,xc=37816,vc=37817,yc=37818,_c=37819,bc=37820,Mc=37821,wo=36492,Ec=36494,Sc=36495,Dd=36283,Tc=36284,wc=36285,Ac=36286;var Ao=2300,Rc=2301,ll=2302,hu=2400,uu=2401,du=2402;var Bp=3200,Op=3201;var Ah=0,kp=1,pi="",fe="srgb",Ps="srgb-linear",la="linear",se="srgb";var $i=7680;var fu=519,Hp=512,zp=513,Vp=514,Ld=515,Gp=516,Wp=517,Xp=518,qp=519,Cc=35044,Le=35048;var pu="300 es",Kn=2e3,Ro=2001,yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cl=Math.PI/180,Ic=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function Yp(i,t){return(i%t+t)%t}function hl(i,t,e){return(1-e)*i+e*t}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],_=s[1],y=s[4],v=s[7],P=s[2],T=s[5],A=s[8];return r[0]=o*x+a*_+l*P,r[3]=o*m+a*y+l*T,r[6]=o*p+a*v+l*A,r[1]=c*x+h*_+u*P,r[4]=c*m+h*y+u*T,r[7]=c*p+h*v+u*A,r[2]=d*x+f*_+g*P,r[5]=d*m+f*y+g*T,r[8]=d*p+f*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ul.makeScale(t,e)),this}rotate(t){return this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ul=new qt;function Ud(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zp(){let i=Co("canvas");return i.style.display="block",i}var mu={};function er(i){i in mu||(mu[i]=!0,console.warn(i))}function $p(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Jp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Qt={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?la:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gu=[.64,.33,.3,.6,.15,.06],xu=[.2126,.7152,.0722],vu=[.3127,.329],yu=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[Ps]:{primaries:gu,whitePoint:vu,transfer:la,toXYZ:yu,fromXYZ:_u,luminanceCoefficients:xu,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:gu,whitePoint:vu,transfer:se,toXYZ:yu,fromXYZ:_u,luminanceCoefficients:xu,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}});var Ji,Pc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=Co("canvas")),Ji.width=t.width,Ji.height=t.height;let n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qp=0,Io=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dl(s[o].image)):r.push(dl(s[o]))}else r=dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jp=0,Qe=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=Ln,o=Oi,a=sn,l=ti,c=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Qn(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tc:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tc:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Ed;Qe.DEFAULT_ANISOTROPY=1;var ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(f+1)/2,P=(p+1)/2,T=(h+d)/4,A=(u+x)/4,C=(g+m)/4;return y>v&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=A/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=C/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Io(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ee=class extends Dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lc=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let P=Math.sqrt(y),T=Math.atan2(P,p*_);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}let v=a*_;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new R,bu=new Ve,ei=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),qr.subVectors(this.max,Xs),Ki.subVectors(t.a,Xs),Qi.subVectors(t.b,Xs),ji.subVectors(t.c,Xs),li.subVectors(Qi,Ki),ci.subVectors(ji,Qi),Ri.subVectors(Ki,ji);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ri.z,Ri.y,li.z,0,-li.x,ci.z,0,-ci.x,Ri.z,0,-Ri.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ri.y,Ri.x,0];return!pl(e,Ki,Qi,ji,qr)||(e=[1,0,0,0,1,0,0,0,1],!pl(e,Ki,Qi,ji,qr))?!1:(Yr.crossVectors(li,ci),e=[Yr.x,Yr.y,Yr.z],pl(e,Ki,Qi,ji,qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xn=[new R,new R,new R,new R,new R,new R,new R,new R],_n=new R,Xr=new ei,Ki=new R,Qi=new R,ji=new R,li=new R,ci=new R,Ri=new R,Xs=new R,qr=new R,Yr=new R,Ci=new R;function pl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ci.fromArray(i,r);let a=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=t.dot(Ci),c=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tm=new ei,qs=new R,ml=new R,_i=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(ml)),this.expandByPoint(qs.copy(t.center).sub(ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new R,gl=new R,Zr=new R,hi=new R,xl=new R,$r=new R,vl=new R,lr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gl.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(gl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zr),a=hi.dot(this.direction),l=-hi.dot(Zr),c=hi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gl).addScaledVector(Zr,d),f}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){xl.subVectors(e,t),$r.subVectors(n,t),vl.crossVectors(xl,$r);let o=this.direction.dot(vl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,t);let l=a*this.direction.dot($r.crossVectors(hi,$r));if(l<0)return null;let c=a*this.direction.dot(xl.cross(hi));if(c<0||l+c>o)return null;let h=-a*hi.dot(vl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),o=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ui.crossVectors(n,en),ui.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ui.crossVectors(n,en)),ui.normalize(),Jr.crossVectors(en,ui),s[0]=ui.x,s[4]=Jr.x,s[8]=en.x,s[1]=ui.y,s[5]=Jr.y,s[9]=en.y,s[2]=ui.z,s[6]=Jr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],y=n[7],v=n[11],P=n[15],T=s[0],A=s[4],C=s[8],E=s[12],b=s[1],D=s[5],k=s[9],F=s[13],B=s[2],J=s[6],G=s[10],tt=s[14],W=s[3],ot=s[7],ht=s[11],_t=s[15];return r[0]=o*T+a*b+l*B+c*W,r[4]=o*A+a*D+l*J+c*ot,r[8]=o*C+a*k+l*G+c*ht,r[12]=o*E+a*F+l*tt+c*_t,r[1]=h*T+u*b+d*B+f*W,r[5]=h*A+u*D+d*J+f*ot,r[9]=h*C+u*k+d*G+f*ht,r[13]=h*E+u*F+d*tt+f*_t,r[2]=g*T+x*b+m*B+p*W,r[6]=g*A+x*D+m*J+p*ot,r[10]=g*C+x*k+m*G+p*ht,r[14]=g*E+x*F+m*tt+p*_t,r[3]=_*T+y*b+v*B+P*W,r[7]=_*A+y*D+v*J+P*ot,r[11]=_*C+y*k+v*G+P*ht,r[15]=_*E+y*F+v*tt+P*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,P=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,T=e*_+n*y+s*v+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=_*A,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*A,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*A,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*A,t[4]=y*A,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*A,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*A,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*A,t[8]=v*A,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*A,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*A,t[12]=P*A,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*A,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*A,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,_=l*c,y=l*h,v=l*u,P=n.x,T=n.y,A=n.z;return s[0]=(1-(x+p))*P,s[1]=(f+v)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+y)*A,s[9]=(m-_)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ts.set(s[0],s[1],s[2]).length(),o=ts.set(s[4],s[5],s[6]).length(),a=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let c=1/r,h=1/o,u=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Kn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Kn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ro)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Kn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,g,x;if(a===Kn)g=(o+r)*u,x=-2*u;else if(a===Ro)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ts=new R,bn=new jt,em=new R(0,0,0),nm=new R(1,1,1),ui=new R,Jr=new R,en=new R,Mu=new jt,Eu=new Ve,je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};je.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},im=0,Su=new R,es=new Ve,Yn=new jt,Kr=new R,Ys=new R,sm=new R,rm=new Ve,Tu=new R(1,0,0),wu=new R(0,1,0),Au=new R(0,0,1),Ru={type:"added"},om={type:"removed"},ns={type:"childadded",child:null},yl={type:"childremoved",child:null},Ne=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new je,n=new Ve,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new qt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Au,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ys,Kr,this.up):Yn.lookAt(Kr,Ys,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Yn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ru),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),yl.child=t,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ru),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new R(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new R,Zn=new R,_l=new R,$n=new R,is=new R,ss=new R,Cu=new R,bl=new R,Ml=new R,El=new R,Sl=new ce,Tl=new ce,wl=new ce,mi=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Zn.subVectors(n,e),_l.subVectors(t,e);let o=Mn.dot(Mn),a=Mn.dot(Zn),l=Mn.dot(_l),c=Zn.dot(Zn),h=Zn.dot(_l),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Sl.setScalar(0),Tl.setScalar(0),wl.setScalar(0),Sl.fromBufferAttribute(t,e),Tl.fromBufferAttribute(t,n),wl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sl,r.x),o.addScaledVector(Tl,r.y),o.addScaledVector(wl,r.z),o}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Zn.subVectors(t,e),Mn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Mn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;is.subVectors(s,n),ss.subVectors(r,n),bl.subVectors(t,n);let l=is.dot(bl),c=ss.dot(bl);if(l<=0&&c<=0)return e.copy(n);Ml.subVectors(t,s);let h=is.dot(Ml),u=ss.dot(Ml);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(is,o);El.subVectors(t,r);let f=is.dot(El),g=ss.dot(El);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ss,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Cu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Cu,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(is,o).addScaledVector(ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=Yp(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Al(o,r,t+1/3),this.g=Al(o,r,t),this.b=Al(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){let n=Nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return Qt.fromWorkingColorSpace(He.copy(this),t),Math.round(Ue(He.r*255,0,255))*65536+Math.round(Ue(He.g*255,0,255))*256+Math.round(Ue(He.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=fe){Qt.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Qr);let n=hl(di.h,Qr.h,e),s=hl(di.s,Qr.s,e),r=hl(di.l,Qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new pt;pt.NAMES=Nd;var am=0,Fn=class extends yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Qn(),this.name="",this.blending=gi,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Wl,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gl&&(n.blendSrc=this.blendSrc),this.blendDst!==Wl&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fe=class extends Fn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=Md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new R,jr=new $,oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jr.fromBufferAttribute(this,e),jr.applyMatrix3(t),this.setXY(e,jr.x,jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cc&&(t.usage=this.usage),t}};var Do=class extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lo=class extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},lm=0,cn=new jt,Rl=new Ne,rs=new R,nn=new ei,Zs=new ei,De=new R,ae=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?Lo:Do)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return Rl.lookAt(t),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(nn.min,Zs.min),nn.expandByPoint(De),De.addVectors(nn.max,Zs.max),nn.expandByPoint(De)):(nn.expandByPoint(Zs.min),nn.expandByPoint(Zs.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(rs.fromBufferAttribute(t,c),De.add(rs)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new R,l[C]=new R;let c=new R,h=new R,u=new R,d=new $,f=new $,g=new $,x=new R,m=new R;function p(C,E,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),a[C].add(x),a[E].add(x),a[b].add(x),l[C].add(m),l[E].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,E=_.length;C<E;++C){let b=_[C],D=b.start,k=b.count;for(let F=D,B=D+k;F<B;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new R,v=new R,P=new R,T=new R;function A(C){P.fromBufferAttribute(s,C),T.copy(P);let E=a[C];y.copy(E),y.sub(P.multiplyScalar(P.dot(E))).normalize(),v.crossVectors(T,E);let D=v.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,E=_.length;C<E;++C){let b=_[C],D=b.start,k=b.count;for(let F=D,B=D+k;F<B;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new oe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Iu=new jt,Ii=new lr,to=new _i,Pu=new R,eo=new R,no=new R,io=new R,Cl=new R,so=new R,Du=new R,ro=new R,$t=class extends Ne{constructor(t=new ae,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){so.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Cl.fromBufferAttribute(u,t),o?so.addScaledVector(Cl,h):so.addScaledVector(Cl.sub(e),h))}e.add(so)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(to.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(to,Pu)===null||Ii.origin.distanceToSquared(Pu)>(t.far-t.near)**2))&&(Iu.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,P=y;v<P;v+=3){let T=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);s=oo(this,p,t,n,c,h,u,T,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=oo(this,o,t,n,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,P=y;v<P;v+=3){let T=v,A=v+1,C=v+2;s=oo(this,p,t,n,c,h,u,T,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;s=oo(this,o,t,n,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function cm(i,t,e,n,s,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===vi,a),l===null)return null;ro.copy(a),ro.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ro);return c<e.near||c>e.far?null:{distance:c,point:ro.clone(),object:i}}function oo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,eo),i.getVertexPosition(l,no),i.getVertexPosition(c,io);let h=cm(i,t,e,n,eo,no,io,Du);if(h){let u=new R;mi.getBarycoord(Du,eo,no,io,u),s&&(h.uv=mi.getInterpolatedAttribute(s,a,l,c,u,new $)),r&&(h.uv1=mi.getInterpolatedAttribute(r,a,l,c,u,new $)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new R,materialIndex:0};mi.getNormal(eo,no,io,d.normal),h.face=d,h.barycoord=u}return h}var Sn=class i extends ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function g(x,m,p,_,y,v,P,T,A,C,E){let b=v/A,D=P/C,k=v/2,F=P/2,B=T/2,J=A+1,G=C+1,tt=0,W=0,ot=new R;for(let ht=0;ht<G;ht++){let _t=ht*D-F;for(let st=0;st<J;st++){let Mt=st*b-k;ot[x]=Mt*_,ot[m]=_t*y,ot[p]=B,c.push(ot.x,ot.y,ot.z),ot[x]=0,ot[m]=0,ot[p]=T>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(st/A),u.push(1-ht/C),tt+=1}}for(let ht=0;ht<C;ht++)for(let _t=0;_t<A;_t++){let st=d+_t+J*ht,Mt=d+_t+J*(ht+1),H=d+(_t+1)+J*(ht+1),K=d+(_t+1)+J*ht;l.push(st,Mt,K),l.push(Mt,H,K),W+=6}a.addGroup(f,W,E),f+=W,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function hm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var kn={clone:Ss,merge:qe},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends Fn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Uo=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new R,Lu=new $,Uu=new $,Te=class extends Uo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ic*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ic*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Lu,Uu),e.subVectors(Uu,Lu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,as=1,Uc=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Te(os,as,t,e);s.layers=this.layers,this.add(s);let r=new Te(os,as,t,e);r.layers=this.layers,this.add(r);let o=new Te(os,as,t,e);o.layers=this.layers,this.add(o);let a=new Te(os,as,t,e);a.layers=this.layers,this.add(a);let l=new Te(os,as,t,e);l.layers=this.layers,this.add(l);let c=new Te(os,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},No=class extends Qe{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:_s,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nc=class extends Ee{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new No(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Nn});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=Ln),new Uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Il=new R,fm=new R,pm=new qt,En=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Il.subVectors(n,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Il),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pm.getNormalMatrix(t),s=this.coplanarPoint(Il).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pi=new _i,ao=new R,hr=class{constructor(t=new En,e=new En,n=new En,s=new En,r=new En,o=new En){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],_=s[13],y=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,m-f,v-p).normalize(),n[1].setComponents(l+r,d+c,m+f,v+p).normalize(),n[2].setComponents(l+o,d+h,m+g,v+_).normalize(),n[3].setComponents(l-o,d-h,m-g,v-_).normalize(),n[4].setComponents(l-a,d-u,m-x,v-y).normalize(),e===Kn)n[5].setComponents(l+a,d+u,m+x,v+y).normalize();else if(e===Ro)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var un=class i extends ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,v=_+c*(p+1),P=_+1+c*(p+1),T=_+1+c*p;f.push(y,v,T),f.push(v,P,T)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mm=`#ifdef USE_AOMAP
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
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,p0=`struct PhysicalMaterial {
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
}`,m0=`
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,D0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:gm,alphahash_pars_fragment:xm,alphamap_fragment:vm,alphamap_pars_fragment:ym,alphatest_fragment:_m,alphatest_pars_fragment:bm,aomap_fragment:Mm,aomap_pars_fragment:Em,batching_pars_vertex:Sm,batching_vertex:Tm,begin_vertex:wm,beginnormal_vertex:Am,bsdfs:Rm,iridescence_fragment:Cm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Um,color_fragment:Nm,color_pars_fragment:Fm,color_pars_vertex:Bm,color_vertex:Om,common:km,cube_uv_reflection_fragment:Hm,defaultnormal_vertex:zm,displacementmap_pars_vertex:Vm,displacementmap_vertex:Gm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:Zm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Jm,envmap_pars_vertex:Km,envmap_physical_pars_fragment:l0,envmap_vertex:Qm,fog_vertex:jm,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:o0,lights_pars_begin:a0,lights_toon_fragment:c0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:x0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:b0,map_fragment:M0,map_pars_fragment:E0,map_particle_fragment:S0,map_particle_pars_fragment:T0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:A0,morphinstance_vertex:R0,morphcolor_vertex:C0,morphnormal_vertex:I0,morphtarget_pars_vertex:P0,morphtarget_vertex:D0,normal_fragment_begin:L0,normal_fragment_maps:U0,normal_pars_fragment:N0,normal_pars_vertex:F0,normal_vertex:B0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:V0,opaque_fragment:G0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:Z0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:Q0,shadowmap_vertex:j0,shadowmask_pars_fragment:tg,skinbase_vertex:eg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:og,tonemapping_fragment:ag,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:dg,uv_vertex:fg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:xg,backgroundCube_frag:vg,cube_vert:yg,cube_frag:_g,depth_vert:bg,depth_frag:Mg,distanceRGBA_vert:Eg,distanceRGBA_frag:Sg,equirect_vert:Tg,equirect_frag:wg,linedashed_vert:Ag,linedashed_frag:Rg,meshbasic_vert:Cg,meshbasic_frag:Ig,meshlambert_vert:Pg,meshlambert_frag:Dg,meshmatcap_vert:Lg,meshmatcap_frag:Ug,meshnormal_vert:Ng,meshnormal_frag:Fg,meshphong_vert:Bg,meshphong_frag:Og,meshphysical_vert:kg,meshphysical_frag:Hg,meshtoon_vert:zg,meshtoon_frag:Vg,points_vert:Gg,points_frag:Wg,shadow_vert:Xg,shadow_frag:qg,sprite_vert:Yg,sprite_frag:Zg},ut={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Pn={basic:{uniforms:qe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:qe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new pt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:qe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:qe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:qe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new pt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:qe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:qe([ut.points,ut.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:qe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:qe([ut.common,ut.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:qe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:qe([ut.sprite,ut.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:qe([ut.common,ut.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:qe([ut.lights,ut.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Pn.physical={uniforms:qe([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var lo={r:0,b:0,g:0},Di=new je,$g=new jt;function Jg(i,t,e,n,s,r,o){let a=new pt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,v=g(_);v===null?p(a,l):v&&v.isColor&&(p(v,1),y=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){let v=g(y);v&&(v.isCubeTexture||v.mapping===aa)?(h===void 0&&(h=new $t(new Sn(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:Ss(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(y.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(Di)),h.material.toneMapped=Qt.getTransfer(v.colorSpace)!==se,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new $t(new un(2,2),new he({name:"BackgroundMaterial",uniforms:Ss(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(lo,Fd(i)),n.buffers.color.setClear(lo.r,lo.g,lo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:m}}function Kg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,D,k,F,B){let J=!1,G=u(F,k,D);r!==G&&(r=G,c(r.object)),J=f(b,F,k,B),J&&g(b,F,k,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(b,D,k,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,k){let F=k.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let J=B[D.id];J===void 0&&(J={},B[D.id]=J);let G=J[F];return G===void 0&&(G=d(l()),J[F]=G),G}function d(b){let D=[],k=[],F=[];for(let B=0;B<e;B++)D[B]=0,k[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:F,object:b,attributes:{},index:null}}function f(b,D,k,F){let B=r.attributes,J=D.attributes,G=0,tt=k.getAttributes();for(let W in tt)if(tt[W].location>=0){let ht=B[W],_t=J[W];if(_t===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),ht===void 0||ht.attribute!==_t||_t&&ht.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(b,D,k,F){let B={},J=D.attributes,G=0,tt=k.getAttributes();for(let W in tt)if(tt[W].location>=0){let ht=J[W];ht===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor));let _t={};_t.attribute=ht,ht&&ht.data&&(_t.data=ht.data),B[W]=_t,G++}r.attributes=B,r.attributesNum=G,r.index=F}function x(){let b=r.newAttributes;for(let D=0,k=b.length;D<k;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){let k=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;k[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),B[b]!==D&&(i.vertexAttribDivisor(b,D),B[b]=D)}function _(){let b=r.newAttributes,D=r.enabledAttributes;for(let k=0,F=D.length;k<F;k++)D[k]!==b[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function y(b,D,k,F,B,J,G){G===!0?i.vertexAttribIPointer(b,D,k,B,J):i.vertexAttribPointer(b,D,k,F,B,J)}function v(b,D,k,F){x();let B=F.attributes,J=k.getAttributes(),G=D.defaultAttributeValues;for(let tt in J){let W=J[tt];if(W.location>=0){let ot=B[tt];if(ot===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),ot!==void 0){let ht=ot.normalized,_t=ot.itemSize,st=t.get(ot);if(st===void 0)continue;let Mt=st.buffer,H=st.type,K=st.bytesPerElement,ct=H===i.INT||H===i.UNSIGNED_INT||ot.gpuType===_h;if(ot.isInterleavedBufferAttribute){let nt=ot.data,At=nt.stride,Lt=ot.offset;if(nt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<W.locationSize;Ut++)p(W.location+Ut,nt.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ut=0;Ut<W.locationSize;Ut++)m(W.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let Ut=0;Ut<W.locationSize;Ut++)y(W.location+Ut,_t/W.locationSize,H,ht,At*K,(Lt+_t/W.locationSize*Ut)*K,ct)}else{if(ot.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)p(W.location+nt,ot.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let nt=0;nt<W.locationSize;nt++)m(W.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let nt=0;nt<W.locationSize;nt++)y(W.location+nt,_t/W.locationSize,H,ht,_t*K,_t/W.locationSize*nt*K,ct)}}else if(G!==void 0){let ht=G[tt];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(W.location,ht);break;case 3:i.vertexAttrib3fv(W.location,ht);break;case 4:i.vertexAttrib4fv(W.location,ht);break;default:i.vertexAttrib1fv(W.location,ht)}}}}_()}function P(){C();for(let b in n){let D=n[b];for(let k in D){let F=D[k];for(let B in F)h(F[B].object),delete F[B];delete D[k]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let k in D){let F=D[k];for(let B in F)h(F[B].object),delete F[B];delete D[k]}delete n[b.id]}function A(b){for(let D in n){let k=n[D];if(k[b.id]===void 0)continue;let F=k[b.id];for(let B in F)h(F[B].object),delete F[B];delete k[b.id]}}function C(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Qg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==sn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Ye&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ti&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Un&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:P,maxSamples:T}}function tx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new En,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,v=p.clippingState||null;l.value=v,v=h(g,d,y,f);for(let P=0;P!==y;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ex(i){let t=new WeakMap;function e(o,a){return a===Ql?o.mapping=_s:a===jl&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ql||a===jl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Nc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var bi=class extends Uo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ps=4,Nu=[.125,.215,.35,.446,.526,.582],Fi=20,Pl=new bi,Fu=new pt,Dl=null,Ll=0,Ul=0,Nl=!1,Ui=(1+Math.sqrt(5))/2,ls=1/Ui,Bu=[new R(-Ui,ls,0),new R(Ui,ls,0),new R(-ls,0,Ui),new R(ls,0,Ui),new R(0,Ui,-ls),new R(0,Ui,ls),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Fo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Dl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dl,Ll,Ul),this._renderer.xr.enabled=Nl,t.scissorTest=!1,co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Ye,format:sn,colorSpace:Ps,depthBuffer:!1},s=Ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nx(r)),this._blurMaterial=ix(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Pl)}_sceneToCubeUV(t,e,n,s){let a=new Te(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Fu),h.toneMapping=xi,h.autoClear=!1;let f=new Fe({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new $t(new Sn,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Fu),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;co(s,_*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===_s||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;co(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Pl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bu[(s-r-1)%Bu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Fi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Fi;m>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);let p=[],_=0;for(let A=0;A<Fi;++A){let C=A/x,E=Math.exp(-C*C/2);p.push(E),A===0?_+=E:A<m&&(_+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let v=this._sizeLods[s],P=3*v*(s>y-ps?s-y+ps:0),T=4*(this._cubeSize-v);co(e,P,T,3*v,2*v),l.setRenderTarget(e),l.render(u,Pl)}};function nx(i){let t=[],e=[],n=[],s=i,r=i-ps+1+Nu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ps?l=Nu[o-i+ps-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),y=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,C=T>2?0:-1,E=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(E,x*g*T),y.set(d,m*g*T);let b=[T,T,T,T,T,T];v.set(b,p*g*T)}let P=new ae;P.setAttribute("position",new oe(_,x)),P.setAttribute("uv",new oe(y,m)),P.setAttribute("faceIndex",new oe(v,p)),t.push(P),s>ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ou(i,t,e){let n=new Ee(i,t,e);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function co(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ix(i,t,e){let n=new Float32Array(Fi),s=new R(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function ku(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Hu(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function sx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ql||l===jl,h=l===_s||l===bs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Fo(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Fo(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ox(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let P=_[y+0],T=_[y+1],A=_[y+2];d.push(P,T,T,A,A,P)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let P=y+0,T=y+1,A=y+2;d.push(P,T,T,A,A,P)}}else return;let m=new(Ud(d)?Lo:Do)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ax(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cx(i,t,e){let n=new WeakMap,s=new ce;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,P=1;v>t.maxTextureSize&&(P=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*P*4*u),A=new Po(T,v,P,u);A.type=Un,A.needsUpdate=!0;let C=y*4;for(let b=0;b<u;b++){let D=m[b],k=p[b],F=_[b],B=v*P*4*b;for(let J=0;J<D.count;J++){let G=J*C;f===!0&&(s.fromBufferAttribute(D,J),T[B+G+0]=s.x,T[B+G+1]=s.y,T[B+G+2]=s.z,T[B+G+3]=0),g===!0&&(s.fromBufferAttribute(k,J),T[B+G+4]=s.x,T[B+G+5]=s.y,T[B+G+6]=s.z,T[B+G+7]=0),x===!0&&(s.fromBufferAttribute(F,J),T[B+G+8]=s.x,T[B+G+9]=s.y,T[B+G+10]=s.z,T[B+G+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new $(v,P)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ts=class extends Qe{constructor(t,e,n,s,r,o,a,l,c,h=gs){if(h!==gs&&h!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gs&&(n=ki),n===void 0&&h===Es&&(n=Ms),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Re,this.minFilter=l!==void 0?l:Re,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Od=new Qe,zu=new Ts(1,1),kd=new Po,Hd=new Lc,zd=new No,Vu=[],Gu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);function Ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vu[s];if(r===void 0&&(r=new Float32Array(s),Vu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ca(i,t){let e=Gu[t];e===void 0&&(e=new Int32Array(t),Gu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;qu.set(n),i.uniformMatrix2fv(this.addr,!1,qu),Ie(e,n)}}function gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Xu.set(n),i.uniformMatrix3fv(this.addr,!1,Xu),Ie(e,n)}}function xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Wu.set(n),i.uniformMatrix4fv(this.addr,!1,Wu),Ie(e,n)}}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function Mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zu.compareFunction=Ld,r=zu):r=Od,e.setTexture2D(t||r,s)}function Ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hd,s)}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zd,s)}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kd,s)}function Ix(i){switch(i){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return vx;case 35667:case 35671:return yx;case 35668:case 35672:return _x;case 35669:case 35673:return bx;case 5125:return Mx;case 36294:return Ex;case 36295:return Sx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}function Px(i,t){i.uniform1fv(this.addr,t)}function Dx(i,t){let e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function Lx(i,t){let e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function Ux(i,t){let e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function Nx(i,t){let e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fx(i,t){let e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bx(i,t){let e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ox(i,t){i.uniform1iv(this.addr,t)}function kx(i,t){i.uniform2iv(this.addr,t)}function Hx(i,t){i.uniform3iv(this.addr,t)}function zx(i,t){i.uniform4iv(this.addr,t)}function Vx(i,t){i.uniform1uiv(this.addr,t)}function Gx(i,t){i.uniform2uiv(this.addr,t)}function Wx(i,t){i.uniform3uiv(this.addr,t)}function Xx(i,t){i.uniform4uiv(this.addr,t)}function qx(i,t,e){let n=this.cache,s=t.length,r=ca(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Od,r[o])}function Yx(i,t,e){let n=this.cache,s=t.length,r=ca(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hd,r[o])}function Zx(i,t,e){let n=this.cache,s=t.length,r=ca(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zd,r[o])}function $x(i,t,e){let n=this.cache,s=t.length,r=ca(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kd,r[o])}function Jx(i){switch(i){case 5126:return Px;case 35664:return Dx;case 35665:return Lx;case 35666:return Ux;case 35674:return Nx;case 35675:return Fx;case 35676:return Bx;case 5124:case 35670:return Ox;case 35667:case 35671:return kx;case 35668:case 35672:return Hx;case 35669:case 35673:return zx;case 5125:return Vx;case 36294:return Gx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return $x}}var Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ix(e.type)}},Bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jx(e.type)}},Oc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function Yu(i,t){i.seq.push(t),i.map[t.id]=t}function Kx(i,t,e){let n=i.name,s=n.length;for(Fl.lastIndex=0;;){let r=Fl.exec(n),o=Fl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yu(e,c===void 0?new Fc(a,i,t):new Bc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Oc(a),Yu(e,u)),e=u}}}var vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Kx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Zu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qx=37297,jx=0;function tv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $u=new qt;function ev(i){Qt._getMatrix($u,Qt.workingColorSpace,i);let t=`mat3( ${$u.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case la:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ju(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+tv(i.getShaderSource(t),o)}else return s}function nv(i,t){let e=ev(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function iv(i,t){let e;switch(t){case mh:e="Linear";break;case gh:e="Reinhard";break;case xh:e="Cineon";break;case Sr:e="ACESFilmic";break;case vh:e="AgX";break;case yh:e="Neutral";break;case Np:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ho=new R;function sv(){Qt.getLuminanceCoefficients(ho);let i=ho.x.toFixed(4),t=ho.y.toFixed(4),e=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function ov(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function av(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function nr(i){return i!==""}function Ku(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(lv,hv)}var cv=new Map;function hv(i,t){let e=Zt[t];if(e===void 0){let n=cv.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(i){return i.replace(uv,dv)}function dv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function fv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ph?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function pv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _s:case bs:t="ENVMAP_TYPE_CUBE";break;case aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function gv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Md:t="ENVMAP_BLENDING_MULTIPLY";break;case Lp:t="ENVMAP_BLENDING_MIX";break;case Up:t="ENVMAP_BLENDING_ADD";break}return t}function xv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function vv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=fv(e),c=pv(e),h=mv(e),u=gv(e),d=xv(e),f=rv(e),g=ov(r),x=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),p.length>0&&(p+=`
`)):(m=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),p=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==xi?iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,nv("linearToOutputTexel",e.outputColorSpace),sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=kc(o),o=Ku(o,e),o=Qu(o,e),a=kc(a),a=Ku(a,e),a=Qu(a,e),o=ju(o),a=ju(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,v=_+p+a,P=Zu(s,s.VERTEX_SHADER,y),T=Zu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,P),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(D){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(T).trim(),J=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,T);else{let tt=Ju(s,P,"vertex"),W=Ju(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+tt+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||B==="")&&(G=!1);G&&(D.diagnostics={runnable:J,programLog:k,vertexShader:{log:F,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(P),s.deleteShader(T),C=new vs(s,x),E=av(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Qx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=T,this}var yv=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zc(t),e.set(t,n)),n}},zc=class{constructor(t){this.id=yv++,this.code=t,this.usedTimes=0}};function _v(i,t,e,n,s,r,o){let a=new cr,l=new Hc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,b,D,k,F){let B=k.fog,J=F.geometry,G=E.isMeshStandardMaterial?k.environment:null,tt=(E.isMeshStandardMaterial?e:t).get(E.envMap||G),W=tt&&tt.mapping===aa?tt.image.height:null,ot=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let ht=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,_t=ht!==void 0?ht.length:0,st=0;J.morphAttributes.position!==void 0&&(st=1),J.morphAttributes.normal!==void 0&&(st=2),J.morphAttributes.color!==void 0&&(st=3);let Mt,H,K,ct;if(ot){let re=Pn[ot];Mt=re.vertexShader,H=re.fragmentShader}else Mt=E.vertexShader,H=E.fragmentShader,l.update(E),K=l.getVertexShaderID(E),ct=l.getFragmentShaderID(E);let nt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Lt=F.isInstancedMesh===!0,Ut=F.isBatchedMesh===!0,zt=!!E.map,q=!!E.matcap,it=!!tt,I=!!E.aoMap,Et=!!E.lightMap,et=!!E.bumpMap,yt=!!E.normalMap,lt=!!E.displacementMap,Dt=!!E.emissiveMap,xt=!!E.metalnessMap,w=!!E.roughnessMap,M=E.anisotropy>0,O=E.clearcoat>0,Y=E.dispersion>0,j=E.iridescence>0,Z=E.sheen>0,wt=E.transmission>0,dt=M&&!!E.anisotropyMap,bt=O&&!!E.clearcoatMap,Kt=O&&!!E.clearcoatNormalMap,rt=O&&!!E.clearcoatRoughnessMap,St=j&&!!E.iridescenceMap,Ft=j&&!!E.iridescenceThicknessMap,kt=Z&&!!E.sheenColorMap,Tt=Z&&!!E.sheenRoughnessMap,te=!!E.specularMap,Yt=!!E.specularColorMap,ue=!!E.specularIntensityMap,L=wt&&!!E.transmissionMap,ft=wt&&!!E.thicknessMap,X=!!E.gradientMap,Q=!!E.alphaMap,vt=E.alphaTest>0,mt=!!E.alphaHash,Wt=!!E.extensions,be=xi;E.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(be=i.toneMapping);let Oe={shaderID:ot,shaderType:E.type,shaderName:E.name,vertexShader:Mt,fragmentShader:H,defines:E.defines,customVertexShaderID:K,customFragmentShaderID:ct,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ut,batchingColor:Ut&&F._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&F.instanceColor!==null,instancingMorph:Lt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ps,alphaToCoverage:!!E.alphaToCoverage,map:zt,matcap:q,envMap:it,envMapMode:it&&tt.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:Et,bumpMap:et,normalMap:yt,displacementMap:d&&lt,emissiveMap:Dt,normalMapObjectSpace:yt&&E.normalMapType===kp,normalMapTangentSpace:yt&&E.normalMapType===Ah,metalnessMap:xt,roughnessMap:w,anisotropy:M,anisotropyMap:dt,clearcoat:O,clearcoatMap:bt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:rt,dispersion:Y,iridescence:j,iridescenceMap:St,iridescenceThicknessMap:Ft,sheen:Z,sheenColorMap:kt,sheenRoughnessMap:Tt,specularMap:te,specularColorMap:Yt,specularIntensityMap:ue,transmission:wt,transmissionMap:L,thicknessMap:ft,gradientMap:X,opaque:E.transparent===!1&&E.blending===gi&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:vt,alphaHash:mt,combine:E.combine,mapUv:zt&&x(E.map.channel),aoMapUv:I&&x(E.aoMap.channel),lightMapUv:Et&&x(E.lightMap.channel),bumpMapUv:et&&x(E.bumpMap.channel),normalMapUv:yt&&x(E.normalMap.channel),displacementMapUv:lt&&x(E.displacementMap.channel),emissiveMapUv:Dt&&x(E.emissiveMap.channel),metalnessMapUv:xt&&x(E.metalnessMap.channel),roughnessMapUv:w&&x(E.roughnessMap.channel),anisotropyMapUv:dt&&x(E.anisotropyMap.channel),clearcoatMapUv:bt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&x(E.sheenRoughnessMap.channel),specularMapUv:te&&x(E.specularMap.channel),specularColorMapUv:Yt&&x(E.specularColorMap.channel),specularIntensityMapUv:ue&&x(E.specularIntensityMap.channel),transmissionMapUv:L&&x(E.transmissionMap.channel),thicknessMapUv:ft&&x(E.thicknessMap.channel),alphaMapUv:Q&&x(E.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(yt||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!J.attributes.uv&&(zt||Q),fog:!!B,useFog:E.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:F.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:st,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:zt&&E.map.isVideoTexture===!0&&Qt.getTransfer(E.map.colorSpace)===se,decodeVideoTextureEmissive:Dt&&E.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(E.emissiveMap.colorSpace)===se,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ze,flipSided:E.side===Ke,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Wt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&E.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)b.push(D),b.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(_(b,E),y(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function _(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function y(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let b=g[E.type],D;if(b){let k=Pn[b];D=kn.clone(k.uniforms)}else D=E.uniforms;return D}function P(E,b){let D;for(let k=0,F=h.length;k<F;k++){let B=h[k];if(B.cacheKey===b){D=B,++D.usedTimes;break}}return D===void 0&&(D=new vv(i,b,E,r),h.push(D)),D}function T(E){if(--E.usedTimes===0){let b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function A(E){l.remove(E)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:C}}function bv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ed(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Mv),n.length>1&&n.sort(d||ed),s.length>1&&s.sort(d||ed)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ev(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new nd,i.set(n,[o])):s>=r.length?(o=new nd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new pt};break;case"SpotLight":e={position:new R,direction:new R,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Tv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wv=0;function Av(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rv(i){let t=new Sv,e=Tv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new jt,o=new jt;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,y=0,v=0,P=0,T=0,A=0;c.sort(Av);for(let E=0,b=c.length;E<b;E++){let D=c[E],k=D.color,F=D.intensity,B=D.distance,J=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*F,u+=k.g*F,d+=k.b*F;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],F);A++}else if(D.isDirectionalLight){let G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,W=e.get(D);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=D.shadow.matrix,_++}n.directional[f]=G,f++}else if(D.isSpotLight){let G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(k).multiplyScalar(F),G.distance=B,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[x]=G;let tt=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,tt.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[x]=tt.matrix,D.castShadow){let W=e.get(D);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=J,v++}x++}else if(D.isRectAreaLight){let G=t.get(D);G.color.copy(k).multiplyScalar(F),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=G,m++}else if(D.isPointLight){let G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){let tt=D.shadow,W=e.get(D);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,W.shadowCameraNear=tt.camera.near,W.shadowCameraFar=tt.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=D.shadow.matrix,y++}n.point[g]=G,g++}else if(D.isHemisphereLight){let G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(F),G.groundColor.copy(D.groundColor).multiplyScalar(F),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==P||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=P,C.numLightProbes=A,n.version=wv++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function id(i){let t=new Rv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Cv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new id(i),t.set(s,[a])):r>=o.length?(a=new id(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vc=class extends Fn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gc=class extends Fn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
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
}`;function Dv(i,t,e){let n=new hr,s=new $,r=new $,o=new ce,a=new Vc({depthPacking:Op}),l=new Gc,c={},h=e.maxTextureSize,u={[vi]:Ke,[Ke]:vi,[ze]:ze},d=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:Iv,fragmentShader:Pv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ae;g.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bd;let p=this.type;this.render=function(T,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let E=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Nn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=p!==Jn&&this.type===Jn,B=p===Jn&&this.type!==Jn;for(let J=0,G=T.length;J<G;J++){let tt=T[J],W=tt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ot=W.getFrameExtents();if(s.multiply(ot),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y)),W.map===null||F===!0||B===!0){let _t=this.type!==Jn?{minFilter:Re,magFilter:Re}:{};W.map!==null&&W.map.dispose(),W.map=new Ee(s.x,s.y,_t),W.map.texture.name=tt.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ht=W.getViewportCount();for(let _t=0;_t<ht;_t++){let st=W.getViewport(_t);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),k.viewport(o),W.updateMatrices(tt,_t),n=W.getFrustum(),v(A,C,W.camera,tt,this.type)}W.isPointLightShadow!==!0&&this.type===Jn&&_(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,b,D)};function _(T,A){let C=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ee(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,C,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,C,f,x,null)}function y(T,A,C,E){let b=null,D=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)b=D;else if(b=C.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=b.uuid,F=A.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let J=B[F];J===void 0&&(J=b.clone(),B[F]=J,A.addEventListener("dispose",P)),b=J}if(b.visible=A.visible,b.wireframe=A.wireframe,E===Jn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let k=i.properties.get(b);k.light=C}return b}function v(T,A,C,E,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Jn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let F=t.update(T),B=T.material;if(Array.isArray(B)){let J=F.groups;for(let G=0,tt=J.length;G<tt;G++){let W=J[G],ot=B[W.materialIndex];if(ot&&ot.visible){let ht=y(T,ot,E,b);T.onBeforeShadow(i,T,A,C,F,ht,W),i.renderBufferDirect(C,null,F,ht,T,W),T.onAfterShadow(i,T,A,C,F,ht,W)}}}else if(B.visible){let J=y(T,B,E,b);T.onBeforeShadow(i,T,A,C,F,J,null),i.renderBufferDirect(C,null,F,J,T,null),T.onAfterShadow(i,T,A,C,F,J,null)}}let k=T.children;for(let F=0,B=k.length;F<B;F++)v(k[F],A,C,E,b)}function P(T){T.target.removeEventListener("dispose",P);for(let C in c){let E=c[C],b=T.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var Lv={[Xl]:ql,[Yl]:Jl,[Zl]:Kl,[ys]:$l,[ql]:Xl,[Jl]:Yl,[Kl]:Zl,[$l]:ys};function Uv(i,t){function e(){let L=!1,ft=new ce,X=null,Q=new ce(0,0,0,0);return{setMask:function(vt){X!==vt&&!L&&(i.colorMask(vt,vt,vt,vt),X=vt)},setLocked:function(vt){L=vt},setClear:function(vt,mt,Wt,be,Oe){Oe===!0&&(vt*=be,mt*=be,Wt*=be),ft.set(vt,mt,Wt,be),Q.equals(ft)===!1&&(i.clearColor(vt,mt,Wt,be),Q.copy(ft))},reset:function(){L=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let L=!1,ft=!1,X=null,Q=null,vt=null;return{setReversed:function(mt){if(ft!==mt){let Wt=t.get("EXT_clip_control");ft?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let be=vt;vt=null,this.setClear(be)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?nt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(mt){X!==mt&&!L&&(i.depthMask(mt),X=mt)},setFunc:function(mt){if(ft&&(mt=Lv[mt]),Q!==mt){switch(mt){case Xl:i.depthFunc(i.NEVER);break;case ql:i.depthFunc(i.ALWAYS);break;case Yl:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Zl:i.depthFunc(i.EQUAL);break;case $l:i.depthFunc(i.GEQUAL);break;case Jl:i.depthFunc(i.GREATER);break;case Kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=mt}},setLocked:function(mt){L=mt},setClear:function(mt){vt!==mt&&(ft&&(mt=1-mt),i.clearDepth(mt),vt=mt)},reset:function(){L=!1,X=null,Q=null,vt=null,ft=!1}}}function s(){let L=!1,ft=null,X=null,Q=null,vt=null,mt=null,Wt=null,be=null,Oe=null;return{setTest:function(re){L||(re?nt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(re){ft!==re&&!L&&(i.stencilMask(re),ft=re)},setFunc:function(re,vn,Gn){(X!==re||Q!==vn||vt!==Gn)&&(i.stencilFunc(re,vn,Gn),X=re,Q=vn,vt=Gn)},setOp:function(re,vn,Gn){(mt!==re||Wt!==vn||be!==Gn)&&(i.stencilOp(re,vn,Gn),mt=re,Wt=vn,be=Gn)},setLocked:function(re){L=re},setClear:function(re){Oe!==re&&(i.clearStencil(re),Oe=re)},reset:function(){L=!1,ft=null,X=null,Q=null,vt=null,mt=null,Wt=null,be=null,Oe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,P=null,T=null,A=new pt(0,0,0),C=0,E=!1,b=null,D=null,k=null,F=null,B=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=tt>=2);let ot=null,ht={},_t=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),Mt=new ce().fromArray(_t),H=new ce().fromArray(st);function K(L,ft,X,Q){let vt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(L,mt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<X;Wt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ft+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return mt}let ct={};ct[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(ys),et(!1),yt(au),nt(i.CULL_FACE),I(Nn);function nt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function At(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Lt(L,ft){return u[L]!==ft?(i.bindFramebuffer(L,ft),u[L]=ft,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ft),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ut(L,ft){let X=f,Q=!1;if(L){X=d.get(ft),X===void 0&&(X=[],d.set(ft,X));let vt=L.textures;if(X.length!==vt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Wt=vt.length;mt<Wt;mt++)X[mt]=i.COLOR_ATTACHMENT0+mt;X.length=vt.length,Q=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,Q=!0);Q&&i.drawBuffers(X)}function zt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let q={[Ni]:i.FUNC_ADD,[gp]:i.FUNC_SUBTRACT,[xp]:i.FUNC_REVERSE_SUBTRACT};q[vp]=i.MIN,q[yp]=i.MAX;let it={[_p]:i.ZERO,[bp]:i.ONE,[Mp]:i.SRC_COLOR,[Gl]:i.SRC_ALPHA,[Rp]:i.SRC_ALPHA_SATURATE,[wp]:i.DST_COLOR,[Sp]:i.DST_ALPHA,[Ep]:i.ONE_MINUS_SRC_COLOR,[Wl]:i.ONE_MINUS_SRC_ALPHA,[Ap]:i.ONE_MINUS_DST_COLOR,[Tp]:i.ONE_MINUS_DST_ALPHA,[Cp]:i.CONSTANT_COLOR,[Ip]:i.ONE_MINUS_CONSTANT_COLOR,[Pp]:i.CONSTANT_ALPHA,[Dp]:i.ONE_MINUS_CONSTANT_ALPHA};function I(L,ft,X,Q,vt,mt,Wt,be,Oe,re){if(L===Nn){x===!0&&(At(i.BLEND),x=!1);return}if(x===!1&&(nt(i.BLEND),x=!0),L!==mp){if(L!==m||re!==E){if((p!==Ni||v!==Ni)&&(i.blendEquation(i.FUNC_ADD),p=Ni,v=Ni),re)switch(L){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,y=null,P=null,T=null,A.set(0,0,0),C=0,m=L,E=re}return}vt=vt||ft,mt=mt||X,Wt=Wt||Q,(ft!==p||vt!==v)&&(i.blendEquationSeparate(q[ft],q[vt]),p=ft,v=vt),(X!==_||Q!==y||mt!==P||Wt!==T)&&(i.blendFuncSeparate(it[X],it[Q],it[mt],it[Wt]),_=X,y=Q,P=mt,T=Wt),(be.equals(A)===!1||Oe!==C)&&(i.blendColor(be.r,be.g,be.b,Oe),A.copy(be),C=Oe),m=L,E=!1}function Et(L,ft){L.side===ze?At(i.CULL_FACE):nt(i.CULL_FACE);let X=L.side===Ke;ft&&(X=!X),et(X),L.blending===gi&&L.transparent===!1?I(Nn):I(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Q=L.stencilWrite;a.setTest(Q),Q&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Dt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(L){b!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),b=L)}function yt(L){L!==fp?(nt(i.CULL_FACE),L!==D&&(L===au?i.cullFace(i.BACK):L===pp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),D=L}function lt(L){L!==k&&(G&&i.lineWidth(L),k=L)}function Dt(L,ft,X){L?(nt(i.POLYGON_OFFSET_FILL),(F!==ft||B!==X)&&(i.polygonOffset(ft,X),F=ft,B=X)):At(i.POLYGON_OFFSET_FILL)}function xt(L){L?nt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function w(L){L===void 0&&(L=i.TEXTURE0+J-1),ot!==L&&(i.activeTexture(L),ot=L)}function M(L,ft,X){X===void 0&&(ot===null?X=i.TEXTURE0+J-1:X=ot);let Q=ht[X];Q===void 0&&(Q={type:void 0,texture:void 0},ht[X]=Q),(Q.type!==L||Q.texture!==ft)&&(ot!==X&&(i.activeTexture(X),ot=X),i.bindTexture(L,ft||ct[L]),Q.type=L,Q.texture=ft)}function O(){let L=ht[ot];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function kt(L){Mt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Mt.copy(L))}function Tt(L){H.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),H.copy(L))}function te(L,ft){let X=c.get(ft);X===void 0&&(X=new WeakMap,c.set(ft,X));let Q=X.get(L);Q===void 0&&(Q=i.getUniformBlockIndex(ft,L.name),X.set(L,Q))}function Yt(L,ft){let Q=c.get(ft).get(L);l.get(ft)!==Q&&(i.uniformBlockBinding(ft,Q,L.__bindingPointIndex),l.set(ft,Q))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,ht={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,P=null,T=null,A=new pt(0,0,0),C=0,E=!1,b=null,D=null,k=null,F=null,B=null,Mt.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:At,bindFramebuffer:Lt,drawBuffers:Ut,useProgram:zt,setBlending:I,setMaterial:Et,setFlipSided:et,setCullFace:yt,setLineWidth:lt,setPolygonOffset:Dt,setScissorTest:xt,activeTexture:w,bindTexture:M,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:j,texImage2D:St,texImage3D:Ft,updateUBOMapping:te,uniformBlockBinding:Yt,texStorage2D:Kt,texStorage3D:rt,texSubImage2D:Z,texSubImage3D:wt,compressedTexSubImage2D:dt,compressedTexSubImage3D:bt,scissor:kt,viewport:Tt,reset:ue}}function sd(i,t,e,n){let s=Nv(n);switch(e){case Ad:return i*t;case Cd:return i*t;case Id:return i*t*2;case Eh:return i*t/s.components*s.byteLength;case Sh:return i*t/s.components*s.byteLength;case Pd:return i*t*2/s.components*s.byteLength;case Th:return i*t*2/s.components*s.byteLength;case Rd:return i*t*3/s.components*s.byteLength;case sn:return i*t*4/s.components*s.byteLength;case wh:return i*t*4/s.components*s.byteLength;case Mo:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(t,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(t,8)/2;case oc:case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wo:case Ec:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dd:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nv(i){switch(i){case ti:case Sd:return{byteLength:1,components:1};case ar:case Td:case Ye:return{byteLength:2,components:1};case bh:case Mh:return{byteLength:2,components:4};case ki:case _h:case Un:return{byteLength:4,components:1};case wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Fv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return f?new OffscreenCanvas(w,M):Co("canvas")}function x(w,M,O){let Y=1,j=xt(w);if((j.width>O||j.height>O)&&(Y=O/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Z=Math.floor(Y*j.width),wt=Math.floor(Y*j.height);u===void 0&&(u=g(Z,wt));let dt=M?g(Z,wt):u;return dt.width=Z,dt.height=wt,dt.getContext("2d").drawImage(w,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+wt+")."),dt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function _(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,M,O,Y,j=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=M;if(M===i.RED&&(O===i.FLOAT&&(Z=i.R32F),O===i.HALF_FLOAT&&(Z=i.R16F),O===i.UNSIGNED_BYTE&&(Z=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.R8UI),O===i.UNSIGNED_SHORT&&(Z=i.R16UI),O===i.UNSIGNED_INT&&(Z=i.R32UI),O===i.BYTE&&(Z=i.R8I),O===i.SHORT&&(Z=i.R16I),O===i.INT&&(Z=i.R32I)),M===i.RG&&(O===i.FLOAT&&(Z=i.RG32F),O===i.HALF_FLOAT&&(Z=i.RG16F),O===i.UNSIGNED_BYTE&&(Z=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RG8UI),O===i.UNSIGNED_SHORT&&(Z=i.RG16UI),O===i.UNSIGNED_INT&&(Z=i.RG32UI),O===i.BYTE&&(Z=i.RG8I),O===i.SHORT&&(Z=i.RG16I),O===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),O===i.UNSIGNED_INT&&(Z=i.RGB32UI),O===i.BYTE&&(Z=i.RGB8I),O===i.SHORT&&(Z=i.RGB16I),O===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),O===i.UNSIGNED_INT&&(Z=i.RGBA32UI),O===i.BYTE&&(Z=i.RGBA8I),O===i.SHORT&&(Z=i.RGBA16I),O===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),M===i.RGBA){let wt=j?la:Qt.getTransfer(Y);O===i.FLOAT&&(Z=i.RGBA32F),O===i.HALF_FLOAT&&(Z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Z=wt===se?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(w,M){let O;return w?M===null||M===ki||M===Ms?O=i.DEPTH24_STENCIL8:M===Un?O=i.DEPTH32F_STENCIL8:M===ar&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ki||M===Ms?O=i.DEPTH_COMPONENT24:M===Un?O=i.DEPTH_COMPONENT32F:M===ar&&(O=i.DEPTH_COMPONENT16),O}function P(w,M){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Re&&w.minFilter!==Ln?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function T(w){let M=w.target;M.removeEventListener("dispose",T),C(M),M.isVideoTexture&&h.delete(M)}function A(w){let M=w.target;M.removeEventListener("dispose",A),b(M)}function C(w){let M=n.get(w);if(M.__webglInit===void 0)return;let O=w.source,Y=d.get(O);if(Y){let j=Y[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&E(w),Object.keys(Y).length===0&&d.delete(O)}n.remove(w)}function E(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let O=w.source,Y=d.get(O);delete Y[M.__cacheKey],o.memory.textures--}function b(w){let M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let j=0;j<M.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(M.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let O=w.textures;for(let Y=0,j=O.length;Y<j;Y++){let Z=n.get(O[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(O[Y])}n.remove(w)}let D=0;function k(){D=0}function F(){let w=D;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),D+=1,w}function B(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function J(w,M){let O=n.get(w);if(w.isVideoTexture&&lt(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){let Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(O,w,M);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function G(w,M){let O=n.get(w);if(w.version>0&&O.__version!==w.version){H(O,w,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function tt(w,M){let O=n.get(w);if(w.version>0&&O.__version!==w.version){H(O,w,M);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function W(w,M){let O=n.get(w);if(w.version>0&&O.__version!==w.version){K(O,w,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}let ot={[tc]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},ht={[Re]:i.NEAREST,[Fp]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[al]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},_t={[Hp]:i.NEVER,[qp]:i.ALWAYS,[zp]:i.LESS,[Ld]:i.LEQUAL,[Vp]:i.EQUAL,[Xp]:i.GEQUAL,[Gp]:i.GREATER,[Wp]:i.NOTEQUAL};function st(w,M){if(M.type===Un&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ln||M.magFilter===al||M.magFilter===Wr||M.magFilter===Oi||M.minFilter===Ln||M.minFilter===al||M.minFilter===Wr||M.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ot[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ot[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ot[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ht[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ht[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Re||M.minFilter!==Wr&&M.minFilter!==Oi||M.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Mt(w,M){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",T));let Y=M.source,j=d.get(Y);j===void 0&&(j={},d.set(Y,j));let Z=B(M);if(Z!==w.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),j[Z].usedTimes++;let wt=j[w.__cacheKey];wt!==void 0&&(j[w.__cacheKey].usedTimes--,wt.usedTimes===0&&E(M)),w.__cacheKey=Z,w.__webglTexture=j[Z].texture}return O}function H(w,M,O){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);let j=Mt(w,M),Z=M.source;e.bindTexture(Y,w.__webglTexture,i.TEXTURE0+O);let wt=n.get(Z);if(Z.version!==wt.__version||j===!0){e.activeTexture(i.TEXTURE0+O);let dt=Qt.getPrimaries(Qt.workingColorSpace),bt=M.colorSpace===pi?null:Qt.getPrimaries(M.colorSpace),Kt=M.colorSpace===pi||dt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let rt=x(M.image,!1,s.maxTextureSize);rt=Dt(M,rt);let St=r.convert(M.format,M.colorSpace),Ft=r.convert(M.type),kt=y(M.internalFormat,St,Ft,M.colorSpace,M.isVideoTexture);st(Y,M);let Tt,te=M.mipmaps,Yt=M.isVideoTexture!==!0,ue=wt.__version===void 0||j===!0,L=Z.dataReady,ft=P(M,rt);if(M.isDepthTexture)kt=v(M.format===Es,M.type),ue&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,kt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,kt,rt.width,rt.height,0,St,Ft,null));else if(M.isDataTexture)if(te.length>0){Yt&&ue&&e.texStorage2D(i.TEXTURE_2D,ft,kt,te[0].width,te[0].height);for(let X=0,Q=te.length;X<Q;X++)Tt=te[X],Yt?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Tt.width,Tt.height,St,Ft,Tt.data):e.texImage2D(i.TEXTURE_2D,X,kt,Tt.width,Tt.height,0,St,Ft,Tt.data);M.generateMipmaps=!1}else Yt?(ue&&e.texStorage2D(i.TEXTURE_2D,ft,kt,rt.width,rt.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,St,Ft,rt.data)):e.texImage2D(i.TEXTURE_2D,0,kt,rt.width,rt.height,0,St,Ft,rt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Yt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,kt,te[0].width,te[0].height,rt.depth);for(let X=0,Q=te.length;X<Q;X++)if(Tt=te[X],M.format!==sn)if(St!==null)if(Yt){if(L)if(M.layerUpdates.size>0){let vt=sd(Tt.width,Tt.height,M.format,M.type);for(let mt of M.layerUpdates){let Wt=Tt.data.subarray(mt*vt/Tt.data.BYTES_PER_ELEMENT,(mt+1)*vt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,mt,Tt.width,Tt.height,1,St,Wt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Tt.width,Tt.height,rt.depth,St,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,kt,Tt.width,Tt.height,rt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Tt.width,Tt.height,rt.depth,St,Ft,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,kt,Tt.width,Tt.height,rt.depth,0,St,Ft,Tt.data)}else{Yt&&ue&&e.texStorage2D(i.TEXTURE_2D,ft,kt,te[0].width,te[0].height);for(let X=0,Q=te.length;X<Q;X++)Tt=te[X],M.format!==sn?St!==null?Yt?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Tt.width,Tt.height,St,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Tt.width,Tt.height,St,Ft,Tt.data):e.texImage2D(i.TEXTURE_2D,X,kt,Tt.width,Tt.height,0,St,Ft,Tt.data)}else if(M.isDataArrayTexture)if(Yt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,kt,rt.width,rt.height,rt.depth),L)if(M.layerUpdates.size>0){let X=sd(rt.width,rt.height,M.format,M.type);for(let Q of M.layerUpdates){let vt=rt.data.subarray(Q*X/rt.data.BYTES_PER_ELEMENT,(Q+1)*X/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,St,Ft,vt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,St,Ft,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,rt.width,rt.height,rt.depth,0,St,Ft,rt.data);else if(M.isData3DTexture)Yt?(ue&&e.texStorage3D(i.TEXTURE_3D,ft,kt,rt.width,rt.height,rt.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,St,Ft,rt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,rt.width,rt.height,rt.depth,0,St,Ft,rt.data);else if(M.isFramebufferTexture){if(ue)if(Yt)e.texStorage2D(i.TEXTURE_2D,ft,kt,rt.width,rt.height);else{let X=rt.width,Q=rt.height;for(let vt=0;vt<ft;vt++)e.texImage2D(i.TEXTURE_2D,vt,kt,X,Q,0,St,Ft,null),X>>=1,Q>>=1}}else if(te.length>0){if(Yt&&ue){let X=xt(te[0]);e.texStorage2D(i.TEXTURE_2D,ft,kt,X.width,X.height)}for(let X=0,Q=te.length;X<Q;X++)Tt=te[X],Yt?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,St,Ft,Tt):e.texImage2D(i.TEXTURE_2D,X,kt,St,Ft,Tt);M.generateMipmaps=!1}else if(Yt){if(ue){let X=xt(rt);e.texStorage2D(i.TEXTURE_2D,ft,kt,X.width,X.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ft,rt)}else e.texImage2D(i.TEXTURE_2D,0,kt,St,Ft,rt);m(M)&&p(Y),wt.__version=Z.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function K(w,M,O){if(M.image.length!==6)return;let Y=Mt(w,M),j=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);let Z=n.get(j);if(j.version!==Z.__version||Y===!0){e.activeTexture(i.TEXTURE0+O);let wt=Qt.getPrimaries(Qt.workingColorSpace),dt=M.colorSpace===pi?null:Qt.getPrimaries(M.colorSpace),bt=M.colorSpace===pi||wt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Kt=M.isCompressedTexture||M.image[0].isCompressedTexture,rt=M.image[0]&&M.image[0].isDataTexture,St=[];for(let Q=0;Q<6;Q++)!Kt&&!rt?St[Q]=x(M.image[Q],!0,s.maxCubemapSize):St[Q]=rt?M.image[Q].image:M.image[Q],St[Q]=Dt(M,St[Q]);let Ft=St[0],kt=r.convert(M.format,M.colorSpace),Tt=r.convert(M.type),te=y(M.internalFormat,kt,Tt,M.colorSpace),Yt=M.isVideoTexture!==!0,ue=Z.__version===void 0||Y===!0,L=j.dataReady,ft=P(M,Ft);st(i.TEXTURE_CUBE_MAP,M);let X;if(Kt){Yt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,te,Ft.width,Ft.height);for(let Q=0;Q<6;Q++){X=St[Q].mipmaps;for(let vt=0;vt<X.length;vt++){let mt=X[vt];M.format!==sn?kt!==null?Yt?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,mt.width,mt.height,kt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,te,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,mt.width,mt.height,kt,Tt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,te,mt.width,mt.height,0,kt,Tt,mt.data)}}}else{if(X=M.mipmaps,Yt&&ue){X.length>0&&ft++;let Q=xt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,te,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){Yt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,St[Q].width,St[Q].height,kt,Tt,St[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,te,St[Q].width,St[Q].height,0,kt,Tt,St[Q].data);for(let vt=0;vt<X.length;vt++){let Wt=X[vt].image[Q].image;Yt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,Wt.width,Wt.height,kt,Tt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,te,Wt.width,Wt.height,0,kt,Tt,Wt.data)}}else{Yt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,kt,Tt,St[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,te,kt,Tt,St[Q]);for(let vt=0;vt<X.length;vt++){let mt=X[vt];Yt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,kt,Tt,mt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,te,kt,Tt,mt.image[Q])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Z.__version=j.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ct(w,M,O,Y,j,Z){let wt=r.convert(O.format,O.colorSpace),dt=r.convert(O.type),bt=y(O.internalFormat,wt,dt,O.colorSpace),Kt=n.get(M),rt=n.get(O);if(rt.__renderTarget=M,!Kt.__hasExternalTextures){let St=Math.max(1,M.width>>Z),Ft=Math.max(1,M.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,Z,bt,St,Ft,M.depth,0,wt,dt,null):e.texImage2D(j,Z,bt,St,Ft,0,wt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),yt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,rt.__webglTexture,0,et(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,rt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(w,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let Y=M.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,Z=v(M.stencilBuffer,j),wt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=et(M);yt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,Z,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,w)}else{let Y=M.textures;for(let j=0;j<Y.length;j++){let Z=Y[j],wt=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),bt=y(Z.internalFormat,wt,dt,Z.colorSpace),Kt=et(M);O&&yt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,bt,M.width,M.height):yt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,bt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,bt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let j=Y.__webglTexture,Z=et(M);if(M.depthTexture.format===gs)yt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(M.depthTexture.format===Es)yt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Lt(w){let M=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let Y=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=Y}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");At(M.__webglFramebuffer,w)}else if(O){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),nt(M.__webglDepthbuffer[Y],w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),nt(M.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(w,M,O){let Y=n.get(w);M!==void 0&&ct(Y.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Lt(w)}function zt(w){let M=w.texture,O=n.get(w),Y=n.get(M);w.addEventListener("dispose",A);let j=w.textures,Z=w.isWebGLCubeRenderTarget===!0,wt=j.length>1;if(wt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,o.memory.textures++),Z){O.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[dt]=[];for(let bt=0;bt<M.mipmaps.length;bt++)O.__webglFramebuffer[dt][bt]=i.createFramebuffer()}else O.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let dt=0;dt<M.mipmaps.length;dt++)O.__webglFramebuffer[dt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(wt)for(let dt=0,bt=j.length;dt<bt;dt++){let Kt=n.get(j[dt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&yt(w)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let dt=0;dt<j.length;dt++){let bt=j[dt];O.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[dt]);let Kt=r.convert(bt.format,bt.colorSpace),rt=r.convert(bt.type),St=y(bt.internalFormat,Kt,rt,bt.colorSpace,w.isXRRenderTarget===!0),Ft=et(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,St,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,O.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(O.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),st(i.TEXTURE_CUBE_MAP,M);for(let dt=0;dt<6;dt++)if(M.mipmaps&&M.mipmaps.length>0)for(let bt=0;bt<M.mipmaps.length;bt++)ct(O.__webglFramebuffer[dt][bt],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,bt);else ct(O.__webglFramebuffer[dt],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let dt=0,bt=j.length;dt<bt;dt++){let Kt=j[dt],rt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),st(i.TEXTURE_2D,Kt),ct(O.__webglFramebuffer,w,Kt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(dt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Y.__webglTexture),st(dt,M),M.mipmaps&&M.mipmaps.length>0)for(let bt=0;bt<M.mipmaps.length;bt++)ct(O.__webglFramebuffer[bt],w,M,i.COLOR_ATTACHMENT0,dt,bt);else ct(O.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,dt,0);m(M)&&p(dt),e.unbindTexture()}w.depthBuffer&&Lt(w)}function q(w){let M=w.textures;for(let O=0,Y=M.length;O<Y;O++){let j=M[O];if(m(j)){let Z=_(w),wt=n.get(j).__webglTexture;e.bindTexture(Z,wt),p(Z),e.unbindTexture()}}}let it=[],I=[];function Et(w){if(w.samples>0){if(yt(w)===!1){let M=w.textures,O=w.width,Y=w.height,j=i.COLOR_BUFFER_BIT,Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(w),dt=M.length>1;if(dt)for(let bt=0;bt<M.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<M.length;bt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let Kt=n.get(M[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,O,Y,0,0,O,Y,j,i.NEAREST),l===!0&&(it.length=0,I.length=0,it.push(i.COLOR_ATTACHMENT0+bt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(it.push(Z),I.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let bt=0;bt<M.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let Kt=n.get(M[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function et(w){return Math.min(s.maxSamples,w.samples)}function yt(w){let M=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function lt(w){let M=o.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function Dt(w,M){let O=w.colorSpace,Y=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Ps&&O!==pi&&(Qt.getTransfer(O)===se?(Y!==sn||j!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function xt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=J,this.setTexture2DArray=G,this.setTexture3D=tt,this.setTextureCube=W,this.rebindTextures=Ut,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=yt}function Bv(i,t){function e(n,s=pi){let r,o=Qt.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===bh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sd)return i.BYTE;if(n===Td)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===_h)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Ye)return i.HALF_FLOAT;if(n===Ad)return i.ALPHA;if(n===Rd)return i.RGB;if(n===sn)return i.RGBA;if(n===Cd)return i.LUMINANCE;if(n===Id)return i.LUMINANCE_ALPHA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===Eh)return i.RED;if(n===Sh)return i.RED_INTEGER;if(n===Pd)return i.RG;if(n===Th)return i.RG_INTEGER;if(n===wh)return i.RGBA_INTEGER;if(n===Mo||n===Eo||n===So||n===To)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===ac||n===lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===ac)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===vc||n===yc||n===_c||n===bc||n===Mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Ec||n===Sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dd||n===Tc||n===wc||n===Ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wc=class extends Te{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},we=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ov={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ov)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new he({vertexShader:kv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new Xc,m=e.getContextAttributes(),p=null,_=null,y=[],v=[],P=new $,T=null,A=new Te;A.viewport=new ce;let C=new Te;C.viewport=new ce;let E=[A,C],b=new Wc,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=y[H];return K===void 0&&(K=new ir,y[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=y[H];return K===void 0&&(K=new ir,y[H]=K),K.getGripSpace()},this.getHand=function(H){let K=y[H];return K===void 0&&(K=new ir,y[H]=K),K.getHandSpace()};function F(H){let K=v.indexOf(H.inputSource);if(K===-1)return;let ct=y[K];ct!==void 0&&(ct.update(H.inputSource,H.frame,c||o),ct.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let H=0;H<y.length;H++){let K=v[H];K!==null&&(v[H]=null,y[H].disconnect(K))}D=null,k=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ee(f.framebufferWidth,f.framebufferHeight,{format:sn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,ct=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=m.stencil?Es:gs,ct=m.stencil?Ms:ki);let At={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ee(d.textureWidth,d.textureHeight,{format:sn,type:ti,depthTexture:new Ts(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(H){for(let K=0;K<H.removed.length;K++){let ct=H.removed[K],nt=v.indexOf(ct);nt>=0&&(v[nt]=null,y[nt].disconnect(ct))}for(let K=0;K<H.added.length;K++){let ct=H.added[K],nt=v.indexOf(ct);if(nt===-1){for(let Lt=0;Lt<y.length;Lt++)if(Lt>=v.length){v.push(ct),nt=Lt;break}else if(v[Lt]===null){v[Lt]=ct,nt=Lt;break}if(nt===-1)break}let At=y[nt];At&&At.connect(ct)}}let G=new R,tt=new R;function W(H,K,ct){G.setFromMatrixPosition(K.matrixWorld),tt.setFromMatrixPosition(ct.matrixWorld);let nt=G.distanceTo(tt),At=K.projectionMatrix.elements,Lt=ct.projectionMatrix.elements,Ut=At[14]/(At[10]-1),zt=At[14]/(At[10]+1),q=(At[9]+1)/At[5],it=(At[9]-1)/At[5],I=(At[8]-1)/At[0],Et=(Lt[8]+1)/Lt[0],et=Ut*I,yt=Ut*Et,lt=nt/(-I+Et),Dt=lt*-I;if(K.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Dt),H.translateZ(lt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),At[10]===-1)H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let xt=Ut+lt,w=zt+lt,M=et-Dt,O=yt+(nt-Dt),Y=q*zt/w*xt,j=it*zt/w*xt;H.projectionMatrix.makePerspective(M,O,Y,j,xt,w),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ot(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let K=H.near,ct=H.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(ct=x.depthFar)),b.near=C.near=A.near=K,b.far=C.far=A.far=ct,(D!==b.near||k!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,k=b.far),A.layers.mask=H.layers.mask|2,C.layers.mask=H.layers.mask|4,b.layers.mask=A.layers.mask|C.layers.mask;let nt=H.parent,At=b.cameras;ot(b,nt);for(let Lt=0;Lt<At.length;Lt++)ot(At[Lt],nt);At.length===2?W(b,A,C):b.projectionMatrix.copy(A.projectionMatrix),ht(H,b,nt)};function ht(H,K,ct){ct===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(ct.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ic*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let _t=null;function st(H,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let nt=!1;ct.length!==b.cameras.length&&(b.cameras.length=0,nt=!0);for(let Lt=0;Lt<ct.length;Lt++){let Ut=ct[Lt],zt=null;if(f!==null)zt=f.getViewport(Ut);else{let it=u.getViewSubImage(d,Ut);zt=it.viewport,Lt===0&&(t.setRenderTargetTextures(_,it.colorTexture,d.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(_))}let q=E[Lt];q===void 0&&(q=new Te,q.layers.enable(Lt),q.viewport=new ce,E[Lt]=q),q.matrix.fromArray(Ut.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Ut.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(zt.x,zt.y,zt.width,zt.height),Lt===0&&(b.matrix.copy(q.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),nt===!0&&b.cameras.push(q)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){let Lt=u.getDepthInformation(ct[0]);Lt&&Lt.isValid&&Lt.texture&&x.init(t,Lt,s.renderState)}}for(let ct=0;ct<y.length;ct++){let nt=v[ct],At=y[ct];nt!==null&&At!==void 0&&At.update(nt,K,c||o)}_t&&_t(H,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Mt=new Bd;Mt.setAnimationLoop(st),this.setAnimationLoop=function(H){_t=H},this.dispose=function(){}}},Li=new je,zv=new jt;function Vv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,Li.copy(v),Li.x*=-1,Li.y*=-1,Li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(Li)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));let P=y.program;n.updateUBOMapping(_,P);let T=t.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),P=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],v=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,A=v.length;T<A;T++){let C=Array.isArray(v[T])?v[T]:[v[T]];for(let E=0,b=C.length;E<b;E++){let D=C[E];if(f(D,T,E,P)===!0){let k=D.__offset,F=Array.isArray(D.value)?D.value:[D.value],B=0;for(let J=0;J<F.length;J++){let G=F[J],tt=x(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,k+B,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,B),B+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,v,P){let T=_.value,A=y+"_"+v;if(P[A]===void 0)return typeof T=="number"||typeof T=="boolean"?P[A]=T:P[A]=T.clone(),!0;{let C=P[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return P[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(_){let y=_.uniforms,v=0,P=16;for(let A=0,C=y.length;A<C;A++){let E=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,D=E.length;b<D;b++){let k=E[b],F=Array.isArray(k.value)?k.value:[k.value];for(let B=0,J=F.length;B<J;B++){let G=F[B],tt=x(G),W=v%P,ot=W%tt.boundary,ht=W+ot;v+=ot,ht!==0&&P-ht<tt.storage&&(v+=P-ht),k.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=tt.storage}}}let T=v%P;return T>0&&(v+=P-T),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Bo=class{constructor(t={}){let{canvas:e=Zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fe,this.toneMapping=xi,this.toneMappingExposure=1;let v=this,P=!1,T=0,A=0,C=null,E=-1,b=null,D=new ce,k=new ce,F=null,B=new pt(0),J=0,G=e.width,tt=e.height,W=1,ot=null,ht=null,_t=new ce(0,0,G,tt),st=new ce(0,0,G,tt),Mt=!1,H=new hr,K=!1,ct=!1,nt=new jt,At=new jt,Lt=new R,Ut=new ce,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function it(){return C===null?W:1}let I=n;function Et(S,U){return e.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fh}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),I===null){let U="webgl2";if(I=Et(U,S),I===null)throw Et(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let et,yt,lt,Dt,xt,w,M,O,Y,j,Z,wt,dt,bt,Kt,rt,St,Ft,kt,Tt,te,Yt,ue,L;function ft(){et=new rx(I),et.init(),Yt=new Bv(I,et),yt=new jg(I,et,t,Yt),lt=new Uv(I,et),yt.reverseDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),Dt=new lx(I),xt=new bv,w=new Fv(I,et,lt,xt,yt,Yt,Dt),M=new ex(v),O=new sx(v),Y=new mm(I),ue=new Kg(I,Y),j=new ox(I,Y,Dt,ue),Z=new hx(I,j,Y,Dt),kt=new cx(I,yt,w),rt=new tx(xt),wt=new _v(v,M,O,et,yt,ue,rt),dt=new Vv(v,xt),bt=new Ev,Kt=new Cv(et),Ft=new Jg(v,M,O,lt,Z,f,l),St=new Dv(v,Z,yt),L=new Gv(I,Dt,yt,lt),Tt=new Qg(I,et,Dt),te=new ax(I,et,Dt),Dt.programs=wt.programs,v.capabilities=yt,v.extensions=et,v.properties=xt,v.renderLists=bt,v.shadowMap=St,v.state=lt,v.info=Dt}ft();let X=new qc(v,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(G,tt,!1))},this.getSize=function(S){return S.set(G,tt)},this.setSize=function(S,U,z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,tt=U,e.width=Math.floor(S*W),e.height=Math.floor(U*W),z===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(G*W,tt*W).floor()},this.setDrawingBufferSize=function(S,U,z){G=S,tt=U,W=z,e.width=Math.floor(S*z),e.height=Math.floor(U*z),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(_t)},this.setViewport=function(S,U,z,V){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,U,z,V),lt.viewport(D.copy(_t).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(st)},this.setScissor=function(S,U,z,V){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,U,z,V),lt.scissor(k.copy(st).multiplyScalar(W).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(S){lt.setScissorTest(Mt=S)},this.setOpaqueSort=function(S){ot=S},this.setTransparentSort=function(S){ht=S},this.getClearColor=function(S){return S.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(S=!0,U=!0,z=!0){let V=0;if(S){let N=!1;if(C!==null){let at=C.texture.format;N=at===wh||at===Th||at===Sh}if(N){let at=C.texture.type,gt=at===ti||at===ki||at===ar||at===Ms||at===bh||at===Mh,Rt=Ft.getClearColor(),Ct=Ft.getClearAlpha(),Ht=Rt.r,Xt=Rt.g,It=Rt.b;gt?(g[0]=Ht,g[1]=Xt,g[2]=It,g[3]=Ct,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Ht,x[1]=Xt,x[2]=It,x[3]=Ct,I.clearBufferiv(I.COLOR,0,x))}else V|=I.COLOR_BUFFER_BIT}U&&(V|=I.DEPTH_BUFFER_BIT),z&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),bt.dispose(),Kt.dispose(),xt.dispose(),M.dispose(),O.dispose(),Z.dispose(),ue.dispose(),L.dispose(),wt.dispose(),X.dispose(),X.removeEventListener("sessionstart",jh),X.removeEventListener("sessionend",tu),Ai.stop()};function Q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let S=Dt.autoReset,U=St.enabled,z=St.autoUpdate,V=St.needsUpdate,N=St.type;ft(),Dt.autoReset=S,St.enabled=U,St.autoUpdate=z,St.needsUpdate=V,St.type=N}function mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Wt(S){let U=S.target;U.removeEventListener("dispose",Wt),be(U)}function be(S){Oe(S),xt.remove(S)}function Oe(S){let U=xt.get(S).programs;U!==void 0&&(U.forEach(function(z){wt.releaseProgram(z)}),S.isShaderMaterial&&wt.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,z,V,N,at){U===null&&(U=zt);let gt=N.isMesh&&N.matrixWorld.determinant()<0,Rt=hp(S,U,z,V,N);lt.setMaterial(V,gt);let Ct=z.index,Ht=1;if(V.wireframe===!0){if(Ct=j.getWireframeAttribute(z),Ct===void 0)return;Ht=2}let Xt=z.drawRange,It=z.attributes.position,ee=Xt.start*Ht,de=(Xt.start+Xt.count)*Ht;at!==null&&(ee=Math.max(ee,at.start*Ht),de=Math.min(de,(at.start+at.count)*Ht)),Ct!==null?(ee=Math.max(ee,0),de=Math.min(de,Ct.count)):It!=null&&(ee=Math.max(ee,0),de=Math.min(de,It.count));let me=de-ee;if(me<0||me===1/0)return;ue.setup(N,V,Rt,z,Ct);let Je,ne=Tt;if(Ct!==null&&(Je=Y.get(Ct),ne=te,ne.setIndex(Je)),N.isMesh)V.wireframe===!0?(lt.setLineWidth(V.wireframeLinewidth*it()),ne.setMode(I.LINES)):ne.setMode(I.TRIANGLES);else if(N.isLine){let Pt=V.linewidth;Pt===void 0&&(Pt=1),lt.setLineWidth(Pt*it()),N.isLineSegments?ne.setMode(I.LINES):N.isLineLoop?ne.setMode(I.LINE_LOOP):ne.setMode(I.LINE_STRIP)}else N.isPoints?ne.setMode(I.POINTS):N.isSprite&&ne.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ne.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ne.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Pt=N._multiDrawStarts,Wn=N._multiDrawCounts,ie=N._multiDrawCount,yn=Ct?Y.get(Ct).bytesPerElement:1,Zi=xt.get(V).currentProgram.getUniforms();for(let tn=0;tn<ie;tn++)Zi.setValue(I,"_gl_DrawID",tn),ne.render(Pt[tn]/yn,Wn[tn])}else if(N.isInstancedMesh)ne.renderInstances(ee,me,N.count);else if(z.isInstancedBufferGeometry){let Pt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Wn=Math.min(z.instanceCount,Pt);ne.renderInstances(ee,me,Wn)}else ne.render(ee,me)};function re(S,U,z){S.transparent===!0&&S.side===ze&&S.forceSinglePass===!1?(S.side=Ke,S.needsUpdate=!0,Gr(S,U,z),S.side=vi,S.needsUpdate=!0,Gr(S,U,z),S.side=ze):Gr(S,U,z)}this.compile=function(S,U,z=null){z===null&&(z=S),p=Kt.get(z),p.init(U),y.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==z&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let V=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let at=N.material;if(at)if(Array.isArray(at))for(let gt=0;gt<at.length;gt++){let Rt=at[gt];re(Rt,z,N),V.add(Rt)}else re(at,z,N),V.add(at)}),y.pop(),p=null,V},this.compileAsync=function(S,U,z=null){let V=this.compile(S,U,z);return new Promise(N=>{function at(){if(V.forEach(function(gt){xt.get(gt).currentProgram.isReady()&&V.delete(gt)}),V.size===0){N(S);return}setTimeout(at,10)}et.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let vn=null;function Gn(S){vn&&vn(S)}function jh(){Ai.stop()}function tu(){Ai.start()}let Ai=new Bd;Ai.setAnimationLoop(Gn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(S){vn=S,X.setAnimationLoop(S),S===null?Ai.stop():Ai.start()},X.addEventListener("sessionstart",jh),X.addEventListener("sessionend",tu),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,U,C),p=Kt.get(S,y.length),p.init(U),y.push(p),At.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),H.setFromProjectionMatrix(At),ct=this.localClippingEnabled,K=rt.init(this.clippingPlanes,ct),m=bt.get(S,_.length),m.init(),_.push(m),X.enabled===!0&&X.isPresenting===!0){let at=v.xr.getDepthSensingMesh();at!==null&&ol(at,U,-1/0,v.sortObjects)}ol(S,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ot,ht),q=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,q&&Ft.addToRenderList(m,S),this.info.render.frame++,K===!0&&rt.beginShadows();let z=p.state.shadowsArray;St.render(z,S,U),K===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let at=U.cameras;if(N.length>0)for(let gt=0,Rt=at.length;gt<Rt;gt++){let Ct=at[gt];nu(V,N,S,Ct)}q&&Ft.render(S);for(let gt=0,Rt=at.length;gt<Rt;gt++){let Ct=at[gt];eu(m,S,Ct,Ct.viewport)}}else N.length>0&&nu(V,N,S,U),q&&Ft.render(S),eu(m,S,U);C!==null&&(w.updateMultisampleRenderTarget(C),w.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(v,S,U),ue.resetDefaultState(),E=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],K===!0&&rt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ol(S,U,z,V){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||H.intersectsSprite(S)){V&&Ut.setFromMatrixPosition(S.matrixWorld).applyMatrix4(At);let gt=Z.update(S),Rt=S.material;Rt.visible&&m.push(S,gt,Rt,z,Ut.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||H.intersectsObject(S))){let gt=Z.update(S),Rt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ut.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ut.copy(gt.boundingSphere.center)),Ut.applyMatrix4(S.matrixWorld).applyMatrix4(At)),Array.isArray(Rt)){let Ct=gt.groups;for(let Ht=0,Xt=Ct.length;Ht<Xt;Ht++){let It=Ct[Ht],ee=Rt[It.materialIndex];ee&&ee.visible&&m.push(S,gt,ee,z,Ut.z,It)}}else Rt.visible&&m.push(S,gt,Rt,z,Ut.z,null)}}let at=S.children;for(let gt=0,Rt=at.length;gt<Rt;gt++)ol(at[gt],U,z,V)}function eu(S,U,z,V){let N=S.opaque,at=S.transmissive,gt=S.transparent;p.setupLightsView(z),K===!0&&rt.setGlobalState(v.clippingPlanes,z),V&&lt.viewport(D.copy(V)),N.length>0&&Vr(N,U,z),at.length>0&&Vr(at,U,z),gt.length>0&&Vr(gt,U,z),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function nu(S,U,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Ee(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Ye:ti,minFilter:Oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let at=p.state.transmissionRenderTarget[V.id],gt=V.viewport||D;at.setSize(gt.z,gt.w);let Rt=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(B),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),q&&Ft.render(z);let Ct=v.toneMapping;v.toneMapping=xi;let Ht=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),K===!0&&rt.setGlobalState(v.clippingPlanes,V),Vr(S,z,V),w.updateMultisampleRenderTarget(at),w.updateRenderTargetMipmap(at),et.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let It=0,ee=U.length;It<ee;It++){let de=U[It],me=de.object,Je=de.geometry,ne=de.material,Pt=de.group;if(ne.side===ze&&me.layers.test(V.layers)){let Wn=ne.side;ne.side=Ke,ne.needsUpdate=!0,iu(me,z,V,Je,ne,Pt),ne.side=Wn,ne.needsUpdate=!0,Xt=!0}}Xt===!0&&(w.updateMultisampleRenderTarget(at),w.updateRenderTargetMipmap(at))}v.setRenderTarget(Rt),v.setClearColor(B,J),Ht!==void 0&&(V.viewport=Ht),v.toneMapping=Ct}function Vr(S,U,z){let V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,at=S.length;N<at;N++){let gt=S[N],Rt=gt.object,Ct=gt.geometry,Ht=V===null?gt.material:V,Xt=gt.group;Rt.layers.test(z.layers)&&iu(Rt,U,z,Ct,Ht,Xt)}}function iu(S,U,z,V,N,at){S.onBeforeRender(v,U,z,V,N,at),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(v,U,z,V,S,at),N.transparent===!0&&N.side===ze&&N.forceSinglePass===!1?(N.side=Ke,N.needsUpdate=!0,v.renderBufferDirect(z,U,V,N,S,at),N.side=vi,N.needsUpdate=!0,v.renderBufferDirect(z,U,V,N,S,at),N.side=ze):v.renderBufferDirect(z,U,V,N,S,at),S.onAfterRender(v,U,z,V,N,at)}function Gr(S,U,z){U.isScene!==!0&&(U=zt);let V=xt.get(S),N=p.state.lights,at=p.state.shadowsArray,gt=N.state.version,Rt=wt.getParameters(S,N.state,at,U,z),Ct=wt.getProgramCacheKey(Rt),Ht=V.programs;V.environment=S.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(S.isMeshStandardMaterial?O:M).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ht===void 0&&(S.addEventListener("dispose",Wt),Ht=new Map,V.programs=Ht);let Xt=Ht.get(Ct);if(Xt!==void 0){if(V.currentProgram===Xt&&V.lightsStateVersion===gt)return ru(S,Rt),Xt}else Rt.uniforms=wt.getUniforms(S),S.onBeforeCompile(Rt,v),Xt=wt.acquireProgram(Rt,Ct),Ht.set(Ct,Xt),V.uniforms=Rt.uniforms;let It=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(It.clippingPlanes=rt.uniform),ru(S,Rt),V.needsLights=dp(S),V.lightsStateVersion=gt,V.needsLights&&(It.ambientLightColor.value=N.state.ambient,It.lightProbe.value=N.state.probe,It.directionalLights.value=N.state.directional,It.directionalLightShadows.value=N.state.directionalShadow,It.spotLights.value=N.state.spot,It.spotLightShadows.value=N.state.spotShadow,It.rectAreaLights.value=N.state.rectArea,It.ltc_1.value=N.state.rectAreaLTC1,It.ltc_2.value=N.state.rectAreaLTC2,It.pointLights.value=N.state.point,It.pointLightShadows.value=N.state.pointShadow,It.hemisphereLights.value=N.state.hemi,It.directionalShadowMap.value=N.state.directionalShadowMap,It.directionalShadowMatrix.value=N.state.directionalShadowMatrix,It.spotShadowMap.value=N.state.spotShadowMap,It.spotLightMatrix.value=N.state.spotLightMatrix,It.spotLightMap.value=N.state.spotLightMap,It.pointShadowMap.value=N.state.pointShadowMap,It.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Xt,V.uniformsList=null,Xt}function su(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=vs.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function ru(S,U){let z=xt.get(S);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function hp(S,U,z,V,N){U.isScene!==!0&&(U=zt),w.resetTextureUnits();let at=U.fog,gt=V.isMeshStandardMaterial?U.environment:null,Rt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ps,Ct=(V.isMeshStandardMaterial?O:M).get(V.envMap||gt),Ht=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Xt=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),It=!!z.morphAttributes.position,ee=!!z.morphAttributes.normal,de=!!z.morphAttributes.color,me=xi;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(me=v.toneMapping);let Je=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ne=Je!==void 0?Je.length:0,Pt=xt.get(V),Wn=p.state.lights;if(K===!0&&(ct===!0||S!==b)){let ln=S===b&&V.id===E;rt.setState(V,S,ln)}let ie=!1;V.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Wn.state.version||Pt.outputColorSpace!==Rt||N.isBatchedMesh&&Pt.batching===!1||!N.isBatchedMesh&&Pt.batching===!0||N.isBatchedMesh&&Pt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Pt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Pt.instancing===!1||!N.isInstancedMesh&&Pt.instancing===!0||N.isSkinnedMesh&&Pt.skinning===!1||!N.isSkinnedMesh&&Pt.skinning===!0||N.isInstancedMesh&&Pt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Pt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Pt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Pt.instancingMorph===!1&&N.morphTexture!==null||Pt.envMap!==Ct||V.fog===!0&&Pt.fog!==at||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==Ht||Pt.vertexTangents!==Xt||Pt.morphTargets!==It||Pt.morphNormals!==ee||Pt.morphColors!==de||Pt.toneMapping!==me||Pt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Pt.__version=V.version);let yn=Pt.currentProgram;ie===!0&&(yn=Gr(V,U,N));let Zi=!1,tn=!1,Gs=!1,ge=yn.getUniforms(),In=Pt.uniforms;if(lt.useProgram(yn.program)&&(Zi=!0,tn=!0,Gs=!0),V.id!==E&&(E=V.id,tn=!0),Zi||b!==S){lt.buffers.depth.getReversed()?(nt.copy(S.projectionMatrix),Jp(nt),Kp(nt),ge.setValue(I,"projectionMatrix",nt)):ge.setValue(I,"projectionMatrix",S.projectionMatrix),ge.setValue(I,"viewMatrix",S.matrixWorldInverse);let oi=ge.map.cameraPosition;oi!==void 0&&oi.setValue(I,Lt.setFromMatrixPosition(S.matrixWorld)),yt.logarithmicDepthBuffer&&ge.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ge.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,tn=!0,Gs=!0)}if(N.isSkinnedMesh){ge.setOptional(I,N,"bindMatrix"),ge.setOptional(I,N,"bindMatrixInverse");let ln=N.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ge.setValue(I,"boneTexture",ln.boneTexture,w))}N.isBatchedMesh&&(ge.setOptional(I,N,"batchingTexture"),ge.setValue(I,"batchingTexture",N._matricesTexture,w),ge.setOptional(I,N,"batchingIdTexture"),ge.setValue(I,"batchingIdTexture",N._indirectTexture,w),ge.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&ge.setValue(I,"batchingColorTexture",N._colorsTexture,w));let Ws=z.morphAttributes;if((Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0)&&kt.update(N,z,yn),(tn||Pt.receiveShadow!==N.receiveShadow)&&(Pt.receiveShadow=N.receiveShadow,ge.setValue(I,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(In.envMap.value=Ct,In.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(In.envMapIntensity.value=U.environmentIntensity),tn&&(ge.setValue(I,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&up(In,Gs),at&&V.fog===!0&&dt.refreshFogUniforms(In,at),dt.refreshMaterialUniforms(In,V,W,tt,p.state.transmissionRenderTarget[S.id]),vs.upload(I,su(Pt),In,w)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vs.upload(I,su(Pt),In,w),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ge.setValue(I,"center",N.center),ge.setValue(I,"modelViewMatrix",N.modelViewMatrix),ge.setValue(I,"normalMatrix",N.normalMatrix),ge.setValue(I,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let ln=V.uniformsGroups;for(let oi=0,ai=ln.length;oi<ai;oi++){let ou=ln[oi];L.update(ou,yn),L.bind(ou,yn)}}return yn}function up(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function dp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,U,z){xt.get(S.texture).__webglTexture=U,xt.get(S.depthTexture).__webglTexture=z;let V=xt.get(S);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){let z=xt.get(S);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,z=0){C=S,T=U,A=z;let V=!0,N=null,at=!1,gt=!1;if(S){let Ct=xt.get(S);if(Ct.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(Ct.__webglFramebuffer===void 0)w.setupRenderTarget(S);else if(Ct.__hasExternalTextures)w.rebindTextures(S,xt.get(S.texture).__webglTexture,xt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let It=S.depthTexture;if(Ct.__boundDepthTexture!==It){if(It!==null&&xt.has(It)&&(S.width!==It.image.width||S.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(S)}}let Ht=S.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(gt=!0);let Xt=xt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xt[U])?N=Xt[U][z]:N=Xt[U],at=!0):S.samples>0&&w.useMultisampledRTT(S)===!1?N=xt.get(S).__webglMultisampledFramebuffer:Array.isArray(Xt)?N=Xt[z]:N=Xt,D.copy(S.viewport),k.copy(S.scissor),F=S.scissorTest}else D.copy(_t).multiplyScalar(W).floor(),k.copy(st).multiplyScalar(W).floor(),F=Mt;if(lt.bindFramebuffer(I.FRAMEBUFFER,N)&&V&&lt.drawBuffers(S,N),lt.viewport(D),lt.scissor(k),lt.setScissorTest(F),at){let Ct=xt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ct.__webglTexture,z)}else if(gt){let Ct=xt.get(S.texture),Ht=U||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.__webglTexture,z||0,Ht)}E=-1},this.readRenderTargetPixels=function(S,U,z,V,N,at,gt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=xt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(Rt=Rt[gt]),Rt){lt.bindFramebuffer(I.FRAMEBUFFER,Rt);try{let Ct=S.texture,Ht=Ct.format,Xt=Ct.type;if(!yt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-V&&z>=0&&z<=S.height-N&&I.readPixels(U,z,V,N,Yt.convert(Ht),Yt.convert(Xt),at)}finally{let Ct=C!==null?xt.get(C).__webglFramebuffer:null;lt.bindFramebuffer(I.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(S,U,z,V,N,at,gt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=xt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(Rt=Rt[gt]),Rt){let Ct=S.texture,Ht=Ct.format,Xt=Ct.type;if(!yt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-V&&z>=0&&z<=S.height-N){lt.bindFramebuffer(I.FRAMEBUFFER,Rt);let It=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.bufferData(I.PIXEL_PACK_BUFFER,at.byteLength,I.STREAM_READ),I.readPixels(U,z,V,N,Yt.convert(Ht),Yt.convert(Xt),0);let ee=C!==null?xt.get(C).__webglFramebuffer:null;lt.bindFramebuffer(I.FRAMEBUFFER,ee);let de=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $p(I,de,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,at),I.deleteBuffer(It),I.deleteSync(de),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,z=0){S.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);let V=Math.pow(2,-z),N=Math.floor(S.image.width*V),at=Math.floor(S.image.height*V),gt=U!==null?U.x:0,Rt=U!==null?U.y:0;w.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,gt,Rt,N,at),lt.unbindTexture()},this.copyTextureToTexture=function(S,U,z=null,V=null,N=0){S.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1],U=arguments[2],N=arguments[3]||0,z=null);let at,gt,Rt,Ct,Ht,Xt,It,ee,de,me=S.isCompressedTexture?S.mipmaps[N]:S.image;z!==null?(at=z.max.x-z.min.x,gt=z.max.y-z.min.y,Rt=z.isBox3?z.max.z-z.min.z:1,Ct=z.min.x,Ht=z.min.y,Xt=z.isBox3?z.min.z:0):(at=me.width,gt=me.height,Rt=me.depth||1,Ct=0,Ht=0,Xt=0),V!==null?(It=V.x,ee=V.y,de=V.z):(It=0,ee=0,de=0);let Je=Yt.convert(U.format),ne=Yt.convert(U.type),Pt;U.isData3DTexture?(w.setTexture3D(U,0),Pt=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Pt=I.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Pt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let Wn=I.getParameter(I.UNPACK_ROW_LENGTH),ie=I.getParameter(I.UNPACK_IMAGE_HEIGHT),yn=I.getParameter(I.UNPACK_SKIP_PIXELS),Zi=I.getParameter(I.UNPACK_SKIP_ROWS),tn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ct),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ht),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xt);let Gs=S.isDataArrayTexture||S.isData3DTexture,ge=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let In=xt.get(S),Ws=xt.get(U),ln=xt.get(In.__renderTarget),oi=xt.get(Ws.__renderTarget);lt.bindFramebuffer(I.READ_FRAMEBUFFER,ln.__webglFramebuffer),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let ai=0;ai<Rt;ai++)Gs&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(S).__webglTexture,N,Xt+ai),S.isDepthTexture?(ge&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(U).__webglTexture,N,de+ai),I.blitFramebuffer(Ct,Ht,at,gt,It,ee,at,gt,I.DEPTH_BUFFER_BIT,I.NEAREST)):ge?I.copyTexSubImage3D(Pt,N,It,ee,de+ai,Ct,Ht,at,gt):I.copyTexSubImage2D(Pt,N,It,ee,de+ai,Ct,Ht,at,gt);lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ge?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Pt,N,It,ee,de,at,gt,Rt,Je,ne,me.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Pt,N,It,ee,de,at,gt,Rt,Je,me.data):I.texSubImage3D(Pt,N,It,ee,de,at,gt,Rt,Je,ne,me):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,N,It,ee,at,gt,Je,ne,me.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,N,It,ee,me.width,me.height,Je,me.data):I.texSubImage2D(I.TEXTURE_2D,N,It,ee,at,gt,Je,ne,me);I.pixelStorei(I.UNPACK_ROW_LENGTH,Wn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ie),I.pixelStorei(I.UNPACK_SKIP_PIXELS,yn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Zi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,tn),N===0&&U.generateMipmaps&&I.generateMipmap(Pt),lt.unbindTexture()},this.copyTextureToTexture3D=function(S,U,z=null,V=null,N=0){return S.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,S=arguments[2],U=arguments[3],N=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,z,V,N)},this.initRenderTarget=function(S){xt.get(S).__webglFramebuffer===void 0&&w.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?w.setTextureCube(S,0):S.isData3DTexture?w.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?w.setTexture2DArray(S,0):w.setTexture2D(S,0),lt.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,lt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var ws=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bn=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xe=new R,ur=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},dr=class extends Fn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cs,$s=new R,hs=new R,us=new R,ds=new $,Js=new $,Vd=new jt,uo=new R,Ks=new R,fo=new R,rd=new $,Bl=new $,od=new $,ko=class extends Ne{constructor(t=new dr){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oo(e,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new ur(n,3,0,!1)),cs.setAttribute("uv",new ur(n,2,3,!1))}this.geometry=cs,this.material=t,this.center=new $(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hs.setFromMatrixScale(this.matrixWorld),Vd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-us.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;po(uo.set(-.5,-.5,0),us,o,hs,s,r),po(Ks.set(.5,-.5,0),us,o,hs,s,r),po(fo.set(.5,.5,0),us,o,hs,s,r),rd.set(0,0),Bl.set(1,0),od.set(1,1);let a=t.ray.intersectTriangle(uo,Ks,fo,!1,$s);if(a===null&&(po(Ks.set(-.5,.5,0),us,o,hs,s,r),Bl.set(0,1),a=t.ray.intersectTriangle(uo,fo,Ks,!1,$s),a===null))return;let l=t.ray.origin.distanceTo($s);l<t.near||l>t.far||e.push({distance:l,point:$s.clone(),uv:mi.getInterpolation($s,uo,Ks,fo,rd,Bl,od,new $),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function po(i,t,e,n,s,r){ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Js.x=r*ds.x-s*ds.y,Js.y=s*ds.x+r*ds.y):Js.copy(ds),i.copy(t),i.x+=Js.x,i.y+=Js.y,i.applyMatrix4(Vd)}var fr=class extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Re,h=Re,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class extends oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new jt,ad=new jt,mo=[],ld=new ei,Wv=new jt,Qs=new $t,js=new _i,Tn=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ae(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),ld.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),js.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),ad.multiplyMatrices(n,fs),Qs.matrixWorld=ad,Qs.raycast(t,mo);for(let o=0,a=mo.length;o<a;o++){let l=mo[o];l.instanceId=r,l.object=this,e.push(l)}mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ae(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(s*this.count),s,this.count,Eh,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pr=class extends Fn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cd=new jt,Yc=new lr,go=new _i,xo=new R,Ho=class extends Ne{constructor(t=new ae,e=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;cd.copy(s).invert(),Yc.copy(t.ray).applyMatrix4(cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);xo.fromBufferAttribute(u,m),hd(xo,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)xo.fromBufferAttribute(u,g),hd(xo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hd(i,t,e,n,s,r,o){let a=Yc.distanceSqToPoint(i);if(a<e){let l=new R;Yc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var dn=class extends Qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new $:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new R,s=[],r=[],o=[],a=new R,l=new jt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},mr=class extends fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new $){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zc=class extends mr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var vo=new R,Ol=new Ch,kl=new Ch,Hl=new Ch,gr=class extends fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(vo.subVectors(s[0],s[1]).add(s[0]),c=vo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ol.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),kl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Hl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),kl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Hl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ol.calc(l),kl.calc(l),Hl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ud(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Xv(i,t){let e=1-i;return e*e*t}function qv(i,t){return 2*(1-i)*i*t}function Yv(i,t){return i*i*t}function sr(i,t,e,n){return Xv(i,t)+qv(i,e)+Yv(i,n)}function Zv(i,t){let e=1-i;return e*e*e*t}function $v(i,t){let e=1-i;return 3*e*e*i*t}function Jv(i,t){return 3*(1-i)*i*i*t}function Kv(i,t){return i*i*i*t}function rr(i,t,e,n,s){return Zv(i,t)+$v(i,e)+Jv(i,n)+Kv(i,s)}var zo=class extends fn{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rr(t,s.x,r.x,o.x,a.x),rr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$c=class extends fn{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rr(t,s.x,r.x,o.x,a.x),rr(t,s.y,r.y,o.y,a.y),rr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends fn{constructor(t=new $,e=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends fn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends fn{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(sr(t,s.x,r.x,o.x),sr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends fn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(sr(t,s.x,r.x,o.x),sr(t,s.y,r.y,o.y),sr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ud(a,l.x,c.x,h.x,u.x),ud(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this}},qo=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:gr,CubicBezierCurve:zo,CubicBezierCurve3:$c,EllipseCurve:mr,LineCurve:Vo,LineCurve3:Jc,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Wo,SplineCurve:Xo}),Kc=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new qo[s.type]().fromJSON(s))}return this}},xr=class extends Kc{constructor(t){super(),this.type="Path",this.currentPoint=new $,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vo(this.currentPoint.clone(),new $(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Go(this.currentPoint.clone(),new $(t,e),new $(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new zo(this.currentPoint.clone(),new $(t,e),new $(n,s),new $(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new mr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vr=class i extends ae{constructor(t=[new $(0,-.5),new $(.5,0),new $(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new R,d=new $,f=new R,g=new R,x=new R,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=e;_++){let y=n+_*h*s,v=Math.sin(y),P=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*P,o.push(u.x,u.y,u.z),d.x=_/e,d.y=T/(t.length-1),a.push(d.x,d.y);let A=l[3*T+0]*v,C=l[3*T+1],E=l[3*T+0]*P;c.push(A,C,E)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,P=v,T=v+t.length,A=v+t.length+1,C=v+1;r.push(P,T,C),r.push(A,C,T)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Yo=class i extends vr{constructor(t=1,e=1,n=4,s=8){let r=new xr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Zo=class i extends ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new R,h=new $;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ni=class i extends ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function _(){let v=new R,P=new R,T=0,A=(e-t)/n;for(let C=0;C<=r;C++){let E=[],b=C/r,D=b*(e-t)+t;for(let k=0;k<=s;k++){let F=k/s,B=F*l+a,J=Math.sin(B),G=Math.cos(B);P.x=D*J,P.y=-b*n+m,P.z=D*G,u.push(P.x,P.y,P.z),v.set(J,A,G).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-b),E.push(g++)}x.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){let b=x[E][C],D=x[E+1][C],k=x[E+1][C+1],F=x[E][C+1];(t>0||E!==0)&&(h.push(b,D,F),T+=3),(e>0||E!==r-1)&&(h.push(D,k,F),T+=3)}c.addGroup(p,T,0),p+=T}function y(v){let P=g,T=new $,A=new R,C=0,E=v===!0?t:e,b=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let D=g;for(let k=0;k<=s;k++){let B=k/s*l+a,J=Math.cos(B),G=Math.sin(B);A.x=E*G,A.y=m*b,A.z=E*J,u.push(A.x,A.y,A.z),d.push(0,b,0),T.x=J*.5+.5,T.y=G*.5*b+.5,f.push(T.x,T.y),g++}for(let k=0;k<s;k++){let F=P+k,B=D+k;v===!0?h.push(B,B+1,F):h.push(B+1,B,F),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$o=class i extends ni{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jo=class i extends ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new R,v=new R,P=new R;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],v),f(e[T+2],P),l(y,v,P,_)}function l(_,y,v,P){let T=P+1,A=[];for(let C=0;C<=T;C++){A[C]=[];let E=_.clone().lerp(v,C/T),b=y.clone().lerp(v,C/T),D=T-C;for(let k=0;k<=D;k++)k===0&&C===T?A[C][k]=E:A[C][k]=E.clone().lerp(b,k/D)}for(let C=0;C<T;C++)for(let E=0;E<2*(T-C)-1;E++){let b=Math.floor(E/2);E%2===0?(d(A[C][b+1]),d(A[C+1][b]),d(A[C][b])):(d(A[C][b+1]),d(A[C+1][b+1]),d(A[C+1][b]))}}function c(_){let y=new R;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new R;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=m(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;o.push(v,1-P)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],P=o[_+4],T=Math.max(y,v,P),A=Math.min(y,v,P);T>.9&&A<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),P<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let _=new R,y=new R,v=new R,P=new R,T=new $,A=new $,C=new $;for(let E=0,b=0;E<r.length;E+=9,b+=6){_.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),T.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),P.copy(_).add(y).add(v).divideScalar(3);let D=m(P);x(T,b+0,_,D),x(A,b+2,y,D),x(C,b+4,v,D)}}function x(_,y,v,P){P<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=P/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var yr=class extends xr{constructor(t){super(t),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new xr().fromJSON(s))}return this}},Qv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Gd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=iy(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return _r(r,o,e,a,l,f,0),o}};function Gd(i,t,e,n,s){let r,o;if(s===py(i,t,e,n)>0)for(r=t;r<e;r+=n)o=dd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=dd(r,i[r],i[r+1],o);return o&&ha(o,o.next)&&(Mr(o),o=o.next),o}function Hi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ha(e,e.next)||ye(e.prev,e,e.next)===0)){if(Mr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _r(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ly(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?ty(i,n,s,r):jv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Mr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ey(Hi(i),t,e),_r(i,t,e,n,s,r,2)):o===2&&ny(i,t,e,n,s,r):_r(Hi(i),t,e,n,s,r,1);break}}}function jv(i){let t=i.prev,e=i,n=i.next;if(ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ms(s,a,r,l,o,c,g.x,g.y)&&ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ty(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Qc(f,g,t,e,n),_=Qc(x,m,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ms(a,h,l,u,c,d,y.x,y.y)&&ye(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ms(a,h,l,u,c,d,v.x,v.y)&&ye(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ms(a,h,l,u,c,d,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ms(a,h,l,u,c,d,v.x,v.y)&&ye(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ey(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ha(s,r)&&Wd(s,n,n.next,r)&&br(s,r)&&br(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Mr(n),Mr(n.next),n=i=r),n=n.next}while(n!==i);return Hi(n)}function ny(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&uy(o,a)){let l=Xd(o,a);o=Hi(o,o.next),l=Hi(l,l.next),_r(o,t,e,n,s,r,0),_r(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function iy(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Gd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(hy(c));for(s.sort(sy),r=0;r<s.length;r++)e=ry(s[r],e);return e}function sy(i,t){return i.x-t.x}function ry(i,t){let e=oy(i,t);if(!e)return t;let n=Xd(e,i);return Hi(n,n.next),Hi(e,e.next)}function oy(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ms(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),br(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&ay(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function ay(i,t){return ye(i.prev,i,t.prev)<0&&ye(t.next,i,i.next)<0}function ly(i,t,e,n){let s=i;do s.z===0&&(s.z=Qc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cy(s)}function cy(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Qc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ms(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function uy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dy(i,t)&&(br(i,t)&&br(t,i)&&fy(i,t)&&(ye(i.prev,i,t.prev)||ye(i,t.prev,t))||ha(i,t)&&ye(i.prev,i,i.next)>0&&ye(t.prev,t,t.next)>0)}function ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ha(i,t){return i.x===t.x&&i.y===t.y}function Wd(i,t,e,n){let s=_o(ye(i,t,e)),r=_o(ye(i,t,n)),o=_o(ye(e,n,i)),a=_o(ye(e,n,t));return!!(s!==r&&o!==a||s===0&&yo(i,e,t)||r===0&&yo(i,n,t)||o===0&&yo(e,i,n)||a===0&&yo(e,t,n))}function yo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _o(i){return i>0?1:i<0?-1:0}function dy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function br(i,t){return ye(i.prev,i,i.next)<0?ye(i,t,i.next)>=0&&ye(i,i.prev,t)>=0:ye(i,t,i.prev)<0||ye(i,i.next,t)<0}function fy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xd(i,t){let e=new jc(i.i,i.x,i.y),n=new jc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function dd(i,t,e,n){let s=new jc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function py(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var or=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fd(t),pd(n,t);let o=t.length;e.forEach(fd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,pd(n,e[l]);let a=Qv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function fd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ko=class i extends ae{constructor(t=new yr([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:my,y,v=!1,P,T,A,C;p&&(y=p.getSpacedPoints(h),v=!0,d=!1,P=p.computeFrenetFrames(h,!1),T=new R,A=new R,C=new R),d||(m=0,f=0,g=0,x=0);let E=a.extractPoints(c),b=E.shape,D=E.holes;if(!or.isClockWise(b)){b=b.reverse();for(let q=0,it=D.length;q<it;q++){let I=D[q];or.isClockWise(I)&&(D[q]=I.reverse())}}let F=or.triangulateShape(b,D),B=b;for(let q=0,it=D.length;q<it;q++){let I=D[q];b=b.concat(I)}function J(q,it,I){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(it,I)}let G=b.length,tt=F.length;function W(q,it,I){let Et,et,yt,lt=q.x-it.x,Dt=q.y-it.y,xt=I.x-q.x,w=I.y-q.y,M=lt*lt+Dt*Dt,O=lt*w-Dt*xt;if(Math.abs(O)>Number.EPSILON){let Y=Math.sqrt(M),j=Math.sqrt(xt*xt+w*w),Z=it.x-Dt/Y,wt=it.y+lt/Y,dt=I.x-w/j,bt=I.y+xt/j,Kt=((dt-Z)*w-(bt-wt)*xt)/(lt*w-Dt*xt);Et=Z+lt*Kt-q.x,et=wt+Dt*Kt-q.y;let rt=Et*Et+et*et;if(rt<=2)return new $(Et,et);yt=Math.sqrt(rt/2)}else{let Y=!1;lt>Number.EPSILON?xt>Number.EPSILON&&(Y=!0):lt<-Number.EPSILON?xt<-Number.EPSILON&&(Y=!0):Math.sign(Dt)===Math.sign(w)&&(Y=!0),Y?(Et=-Dt,et=lt,yt=Math.sqrt(M)):(Et=lt,et=Dt,yt=Math.sqrt(M/2))}return new $(Et/yt,et/yt)}let ot=[];for(let q=0,it=B.length,I=it-1,Et=q+1;q<it;q++,I++,Et++)I===it&&(I=0),Et===it&&(Et=0),ot[q]=W(B[q],B[I],B[Et]);let ht=[],_t,st=ot.concat();for(let q=0,it=D.length;q<it;q++){let I=D[q];_t=[];for(let Et=0,et=I.length,yt=et-1,lt=Et+1;Et<et;Et++,yt++,lt++)yt===et&&(yt=0),lt===et&&(lt=0),_t[Et]=W(I[Et],I[yt],I[lt]);ht.push(_t),st=st.concat(_t)}for(let q=0;q<m;q++){let it=q/m,I=f*Math.cos(it*Math.PI/2),Et=g*Math.sin(it*Math.PI/2)+x;for(let et=0,yt=B.length;et<yt;et++){let lt=J(B[et],ot[et],Et);nt(lt.x,lt.y,-I)}for(let et=0,yt=D.length;et<yt;et++){let lt=D[et];_t=ht[et];for(let Dt=0,xt=lt.length;Dt<xt;Dt++){let w=J(lt[Dt],_t[Dt],Et);nt(w.x,w.y,-I)}}}let Mt=g+x;for(let q=0;q<G;q++){let it=d?J(b[q],st[q],Mt):b[q];v?(A.copy(P.normals[0]).multiplyScalar(it.x),T.copy(P.binormals[0]).multiplyScalar(it.y),C.copy(y[0]).add(A).add(T),nt(C.x,C.y,C.z)):nt(it.x,it.y,0)}for(let q=1;q<=h;q++)for(let it=0;it<G;it++){let I=d?J(b[it],st[it],Mt):b[it];v?(A.copy(P.normals[q]).multiplyScalar(I.x),T.copy(P.binormals[q]).multiplyScalar(I.y),C.copy(y[q]).add(A).add(T),nt(C.x,C.y,C.z)):nt(I.x,I.y,u/h*q)}for(let q=m-1;q>=0;q--){let it=q/m,I=f*Math.cos(it*Math.PI/2),Et=g*Math.sin(it*Math.PI/2)+x;for(let et=0,yt=B.length;et<yt;et++){let lt=J(B[et],ot[et],Et);nt(lt.x,lt.y,u+I)}for(let et=0,yt=D.length;et<yt;et++){let lt=D[et];_t=ht[et];for(let Dt=0,xt=lt.length;Dt<xt;Dt++){let w=J(lt[Dt],_t[Dt],Et);v?nt(w.x,w.y+y[h-1].y,y[h-1].x+I):nt(w.x,w.y,u+I)}}}H(),K();function H(){let q=s.length/3;if(d){let it=0,I=G*it;for(let Et=0;Et<tt;Et++){let et=F[Et];At(et[2]+I,et[1]+I,et[0]+I)}it=h+m*2,I=G*it;for(let Et=0;Et<tt;Et++){let et=F[Et];At(et[0]+I,et[1]+I,et[2]+I)}}else{for(let it=0;it<tt;it++){let I=F[it];At(I[2],I[1],I[0])}for(let it=0;it<tt;it++){let I=F[it];At(I[0]+G*h,I[1]+G*h,I[2]+G*h)}}n.addGroup(q,s.length/3-q,0)}function K(){let q=s.length/3,it=0;ct(B,it),it+=B.length;for(let I=0,Et=D.length;I<Et;I++){let et=D[I];ct(et,it),it+=et.length}n.addGroup(q,s.length/3-q,1)}function ct(q,it){let I=q.length;for(;--I>=0;){let Et=I,et=I-1;et<0&&(et=q.length-1);for(let yt=0,lt=h+m*2;yt<lt;yt++){let Dt=G*yt,xt=G*(yt+1),w=it+Et+Dt,M=it+et+Dt,O=it+et+xt,Y=it+Et+xt;Lt(w,M,O,Y)}}}function nt(q,it,I){l.push(q),l.push(it),l.push(I)}function At(q,it,I){Ut(q),Ut(it),Ut(I);let Et=s.length/3,et=_.generateTopUV(n,s,Et-3,Et-2,Et-1);zt(et[0]),zt(et[1]),zt(et[2])}function Lt(q,it,I,Et){Ut(q),Ut(it),Ut(Et),Ut(it),Ut(I),Ut(Et);let et=s.length/3,yt=_.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);zt(yt[0]),zt(yt[1]),zt(yt[3]),zt(yt[1]),zt(yt[2]),zt(yt[3])}function Ut(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function zt(q){r.push(q.x),r.push(q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new qo[s.type]().fromJSON(s)),new i(n,t.options)}},my={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new $(r,o),new $(a,l),new $(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new $(o,1-l),new $(c,1-u),new $(d,1-g),new $(x,1-p)]:[new $(a,1-l),new $(h,1-u),new $(f,1-g),new $(m,1-p)]}};function gy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var On=class i extends Jo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Qo=class i extends Jo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},As=class i extends ae{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new R,g=new $;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let _=p+m,y=_,v=_+n+1,P=_+n+2,T=_+1;a.push(y,v,T),a.push(v,P,T)}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Rs=class i extends ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,d=new R,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){let T=P/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+v,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let y=h[p][_+1],v=h[p][_],P=h[p+1][_],T=h[p+1][_+1];(p!==0||o>0)&&f.push(y,v,T),(p!==n-1||l<Math.PI)&&f.push(v,P,T)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jo=class i extends ae{constructor(t=new Wo(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new $,h=new R,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),p()}function m(y){h=t.getPointAt(y/e,h);let v=o.normals[y],P=o.binormals[y];for(let T=0;T<=s;T++){let A=T/s*Math.PI*2,C=Math.sin(A),E=-Math.cos(A);l.x=E*v.x+C*P.x,l.y=E*v.y+C*P.y,l.z=E*v.z+C*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let P=(s+1)*(y-1)+(v-1),T=(s+1)*y+(v-1),A=(s+1)*y+v,C=(s+1)*(y-1)+v;g.push(P,T,C),g.push(T,A,C)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new qo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ta=class extends he{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Pe=class extends Fn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ea=class extends Fn{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new pt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function bo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},th=class extends Cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uu:r=t,a=2*e-n;break;case du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:o=t,l=2*n-e;break;case du:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+_*o[c+P]+y*o[l+P]+v*o[u+P];return r}},eh=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},nh=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bo(e,this.TimeBufferType),this.values=bo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bo(t.times,Array),values:bo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new th(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ao:e=this.InterpolantFactoryMethodDiscrete;break;case Rc:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&xy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Rc;var zi=class extends wn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ao;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends wn{};ih.prototype.ValueTypeName="color";var sh=class extends wn{};sh.prototype.ValueTypeName="number";var rh=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},na=class extends wn{InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends wn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ao;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends wn{};oh.prototype.ValueTypeName="vector";var ah=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},vy=new ah,lh=class{constructor(t){this.manager=t!==void 0?t:vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Mi=class extends Er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zl=new jt,md=new R,gd=new R,ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;md.setFromMatrixPosition(t.matrixWorld),e.position.copy(md),gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gd),e.updateMatrixWorld(),zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xd=new jt,tr=new R,Vl=new R,ch=class extends ia{constructor(){super(new Te(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),Vl.copy(n.position),Vl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Vl),n.updateMatrixWorld(),s.makeTranslation(-tr.x,-tr.y,-tr.z),xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xd)}},sa=class extends Er{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},hh=class extends ia{constructor(){super(new bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ei=class extends Er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new hh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Is=class extends ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ra=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=vd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function vd(){return performance.now()}var Ih="\\[\\]\\.:\\/",yy=new RegExp("["+Ih+"]","g"),Ph="[^"+Ih+"]",_y="[^"+Ih.replace("\\.","")+"]",by=/((?:WC+[\/:])*)/.source.replace("WC",Ph),My=/(WCOD+)?/.source.replace("WCOD",_y),Ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),Sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),Ty=new RegExp("^"+by+My+Ey+Sy+"$"),wy=["material","materials","bones","map"],uh=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yy,"")}static parseTrackName(t){let e=Ty.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=uh;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $_=new Float32Array(1);var yd=new jt,oa=class{constructor(t,e,n=0,s=1/0){this.ray=new lr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yd),this}intersectObject(t,e=!0,n=[]){return dh(t,this,n,e),n.sort(_d),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)dh(t[s],this,n,e);return n.sort(_d),n}};function _d(i,t){return i.distance-t.distance}function dh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)dh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fh);var ua={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ay=new bi(-1,1,1,-1,0,1),Dh=class extends ae{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},Ry=new Dh,Si=class{constructor(t){this._mesh=new $t(Ry,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ay)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ls=class extends rn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof he?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=kn.clone(t.uniforms),this.material=new he({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Si(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Tr=class extends rn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},da=class extends rn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var fa=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new $);this._width=n.width,this._height=n.height,e=new Ee(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ye}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ls(ua),this.copyPass.material.blending=Nn,this.clock=new ra}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Tr!==void 0&&(o instanceof Tr?n=!0:o instanceof da&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new $);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var qd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var pa=class extends rn{constructor(){super();let t=qd;this.uniforms=kn.clone(t.uniforms),this.material=new ta({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Si(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Yd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Us=class i extends rn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new $(t.x,t.y):new $(256,256),this.clearColor=new pt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ee(r,o,{type:Ye}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ee(r,o,{type:Ye});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Ee(r,o,{type:Ye});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Yd;this.highPassUniforms=kn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new he({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new $(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ua;this.copyUniforms=kn.clone(h.uniforms),this.blendMaterial=new he({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:hn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pt,this.oldClearAlpha=1,this.basic=new Fe,this.fsQuad=new Si(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new $(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new he({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new $(.5,.5)},direction:{value:new $(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new he({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Us.BlurDirectionX=new $(1,0);Us.BlurDirectionY=new $(0,1);var ii=["drone","scout","crawler","flak"],_e={drone:{name:"Drone crew",cost:500,buildTicks:60,hp:30,speed:60,range:3e3,damage:3,cooldown:15,antiAir:!1},scout:{name:"Scout rover",cost:900,buildTicks:100,hp:60,speed:130,range:4e3,damage:4,cooldown:6,antiAir:!1},crawler:{name:"Crawler",cost:3e3,buildTicks:200,hp:300,speed:45,range:5e3,damage:30,cooldown:30,antiAir:!1},flak:{name:"Flak rover",cost:4e3,buildTicks:240,hp:120,speed:70,range:7e3,damage:16,cooldown:10,antiAir:!0}},ma=["hold","patrol","claim","defend","assault"],mn={hold:{name:"Hold",cost:100},patrol:{name:"Patrol",cost:500},claim:{name:"Claim nearest rig",cost:800},defend:{name:"Defend nearest rig",cost:500},assault:{name:"Assault enemy HQ",cost:3500}};function wr(i){return i==="drone"?Cy:Iy}var Cy=["hold","patrol","claim","assault"],Iy=["hold","patrol","defend","assault"];function Zd(i,t){return wr(i).includes(t)}var ga=1200,xa=5*1e3,Lh=5e3,$d=40,Jd=60,Kd=4,Ns=3e3,Bt={hp:400,maxPower:6e3,flySpeed:250,walkSpeed:80,drainFly:2,drainHaul:6,drainWalk:1,recharge:40,repair:3,repairDelay:40,serviceRadius:1500,pickupRadius:3e3,respawnTicks:100,fireCooldown:5,bulletSpeed:600,bulletTtl:12,flyDamage:6,walkDamage:20,hitRadius:900,assistCos:940},Uh=700,Ar=3e3,Nh=2,Rr=4*1e3,va=5*1e3,Mb=6*1e3;function Fh(i,t){return[63-i,47-t]}function ya(){let i=new Uint8Array(64*48),t=(l,c,h)=>{if(l<0||c<0||l>=64||c>=48)return;i[c*64+l]=h;let[u,d]=Fh(l,c);i[d*64+u]=h};for(let l=0;l<64;l++){let c=Math.round(9+l*30/63);for(let h=-1;h<=0;h++)t(l,c+h,3)}for(let l of[16,17,18]){let c=Math.round(9+l*30/63);for(let h=-2;h<=1;h++)t(l,c+h,0)}let e=[[10,20,2],[24,34,3],[40,12,2],[28,8,2],[6,33,1]];for(let[l,c,h]of e)for(let u=c-h;u<=c+h;u++)for(let d=l-h;d<=l+h;d++)(d-l)*(d-l)+(u-c)*(u-c)<=h*h+1&&t(d,u,1);let n=[[18,40,18,46],[8,26,15,26],[36,30,36,36],[44,20,50,20]];for(let[l,c,h,u]of n){let d=Math.max(Math.abs(h-l),Math.abs(u-c));for(let f=0;f<=d;f++)t(Math.round(l+(h-l)*f/d),Math.round(c+(u-c)*f/d),2)}let s=[4,43],r=Fh(s[0],s[1]),o=[[14,38],[30,42],[8,14]],a=[];for(let l of o)a.push(l,Fh(l[0],l[1]));for(let[l,c]of[s,r,...a])for(let h=-2;h<=2;h++)for(let u=-2;u<=2;u++)t(l+u,c+h,0);return{w:64,h:48,tiles:i,hq:[s,r],rigs:a}}function Ze(i,t,e){let n=Math.floor(t/1e3),s=Math.floor(e/1e3);return n<0||s<0||n>=i.w||s>=i.h?2:i.tiles[s*i.w+n]??2}function Ti(i){return i===0||i===3}function Ir(i){return i*1e3+1e3/2}var Qd="orehawk.music";function An(i){return 440*Math.pow(2,(i-69)/12)}function gn(i,t,e,n,s,r,o){let a=i.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(s,e+n),a.gain.setValueAtTime(s,e+n+r),a.gain.exponentialRampToValueAtTime(1e-4,e+n+r+o),a.connect(t),a}function on(i,t,e,n,s,r,o=0){let a=i.createOscillator();return a.type=t,a.frequency.setValueAtTime(e,n),a.detune.value=o,a.connect(r),a.start(n),a.stop(s),a}function Hh(i,t,e,n){let s=i.ctx.createBufferSource();s.buffer=i.noise,s.connect(n),s.start(t,Math.random()*.8),s.stop(t+e+.02)}function Bh(i,t,e,n,s,r){let{ctx:o}=i,a=o.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(700,e),a.frequency.linearRampToValueAtTime(1300,e+s*.5),a.frequency.linearRampToValueAtTime(800,e+s),a.Q.value=.4;let l=gn(o,t,e,1.6,r/n.length,Math.max(0,s-1.6),2.2);a.connect(l);let c=e+s+2.4;for(let h of n)on(o,"sawtooth",An(h),e,c,a,-9),on(o,"sawtooth",An(h),e,c,a,9)}function _a(i,t,e,n,s,r,o){let{ctx:a}=i,l=gn(a,t,n,.008,r,0,o);l.connect(e),on(a,"triangle",An(s),n,n+o+.1,l);let c=gn(a,t,n,.004,r*.25,0,o*.5);c.connect(e),on(a,"sine",An(s+12),n,n+o+.1,c)}function Oh(i,t,e,n,s,r){let o=gn(i.ctx,t,e,1,r,Math.max(0,s-1),1.5);on(i.ctx,"sine",An(n),e,e+s+1.7,o)}function jd(i,t,e,n,s){let{ctx:r}=i,o=r.createBiquadFilter();o.type="lowpass",o.Q.value=5,o.frequency.setValueAtTime(220,e),o.frequency.linearRampToValueAtTime(1400,e+.012),o.frequency.exponentialRampToValueAtTime(260,e+s);let a=gn(r,t,e,.005,.2,s*.5,s*.6);o.connect(a),on(r,"sawtooth",An(n),e,e+s*1.3,o),on(r,"square",An(n-12),e,e+s*1.3,o)}function ef(i,t,e){let{ctx:n}=i,s=gn(n,t,e,.002,.85,.02,.3);on(n,"sine",150,e,e+.4,s).frequency.exponentialRampToValueAtTime(42,e+.13);let o=n.createBiquadFilter();o.type="highpass",o.frequency.value=3e3,o.connect(gn(n,t,e,.001,.12,0,.015)),Hh(i,e,.03,o)}function tf(i,t,e,n=1){let{ctx:s}=i,r=s.createBiquadFilter();r.type="bandpass",r.frequency.value=1900,r.Q.value=.7,r.connect(gn(s,t,e,.002,.32*n,.01,.15)),Hh(i,e,.2,r),on(s,"triangle",210,e,e+.12,gn(s,t,e,.002,.16*n,0,.08)).frequency.exponentialRampToValueAtTime(150,e+.08)}function kh(i,t,e,n,s){let{ctx:r}=i,o=r.createBiquadFilter();o.type="highpass",o.frequency.value=7600,o.connect(gn(r,t,e,.001,s,0,n?.22:.04)),Hh(i,e,n?.26:.06,o)}function Py(i,t,e,n,s){let{ctx:r}=i,o=r.createBiquadFilter();o.type="lowpass",o.Q.value=2,o.frequency.setValueAtTime(3200,n),o.frequency.exponentialRampToValueAtTime(700,n+.2);let a=gn(r,t,n,.004,.11,.03,.18);a.connect(e),o.connect(a);for(let l of s)on(r,"square",An(l),n,n+.3,o,-6),on(r,"sawtooth",An(l),n,n+.3,o,6)}function nf(i,t,e,n,s,r){let{ctx:o}=i,a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=2600,a.Q.value=1;let l=gn(o,t,n,.01,.075,Math.max(0,r-.06),.12);l.connect(e),a.connect(l);let c=on(o,"square",An(s),n,n+r+.2,a),h=on(o,"sawtooth",An(s),n,n+r+.2,a,8);if(r>.3){let u=o.createOscillator();u.frequency.value=5.5;let d=o.createGain();d.gain.setValueAtTime(0,n),d.gain.linearRampToValueAtTime(12,n+r),u.connect(d),d.connect(c.detune),d.connect(h.detune),u.start(n),u.stop(n+r+.2)}}function zh(i,t,e,n,s){let r=i.createGain(),o=i.createDelay(2);o.delayTime.value=e;let a=i.createGain();a.gain.value=n;let l=i.createBiquadFilter();l.type="lowpass",l.frequency.value=2400;let c=i.createGain();return c.gain.value=s,r.connect(o),o.connect(l),l.connect(a),a.connect(o),l.connect(c),c.connect(t),r}function Dy(i,t){let n=.21428571428571427,s=zh(i.ctx,t,n*3,.42,.4),r=[{pad:[57,60,64,65],root:38,arp:[62,65,69,72,76,77]},{pad:[53,57,62,65],root:34,arp:[58,62,65,69,72,74]},{pad:[53,57,58,62],root:31,arp:[55,58,62,65,69,70]},{pad:[55,57,62,64],root:33,arp:[57,62,64,67,69,73]}],o=[0,2,4,2,3,1,2,-1,0,2,4,5,4,2,1,-1];return{bpm:70,steps:128,play(a,l){let c=r[Math.floor(a/32)%4];if(!c)return;let h=a%32;if(h===0&&(Bh(i,t,l,c.pad,n*32,.16),Oh(i,t,l,c.root,n*32,.1)),a%2===0){let u=o[h/2%16]??-1,d=c.arp[u];u>=0&&d!==void 0&&_a(i,t,s,l,d,.07,1.1)}a%64===40&&_a(i,t,s,l,(c.arp[5]??72)+12,.035,2.2)}}}function Ly(i,t){let s=zh(i.ctx,t,.375,.3,.28),r=i.ctx.createGain();r.gain.value=.9,r.connect(t);let o=[45,41,48,43,45,41,43,40],a=[[57,60,64],[57,60,65],[55,60,64],[55,59,62],[57,60,64],[57,60,65],[55,59,62],[56,59,64]],l=[0,0,12,0,0,12,0,7],c=[[0,76,2],[2,74,2],[4,72,2],[6,69,4],[12,72,2],[14,74,2],[16,77,4],[20,76,2],[22,72,2],[24,69,6],[30,72,2],[32,74,2],[34,71,2],[36,67,4],[40,74,2],[42,76,2],[44,79,4],[48,80,6],[54,76,2],[56,74,2],[58,71,2],[60,68,4]],h=new Map;for(let[u,d,f]of c)h.set(u,[d,f]);return{bpm:120,steps:128,play(u,d){let f=Math.floor(u/16),g=u%16,x=o[f]??45;(g===0||g===8||g===11&&f%2===1||g===14&&f===7)&&ef(i,r,d),(g===4||g===12)&&tf(i,r,d),f===7&&g>=13&&tf(i,r,d,.55+(g-13)*.2),g%2===0?kh(i,r,d,g===14&&f%2===0,.07):f>=4&&kh(i,r,d,!1,.035),g%2===0&&jd(i,t,d,x+(l[g/2]??0),.125*1.7),g===15&&f%2===1&&jd(i,t,d,x+12,.125*.9);let m=a[f];if(m&&(f<4?g===2||g===7||g===10:g===2)&&Py(i,t,s,d,m),f>=4){let p=h.get(u-64);p&&nf(i,t,s,d,p[0],p[1]*.125)}}}}var ba=class{ctx=null;bus=null;voices=null;want="none";insts=[];timer=null;endTimer=null;vol=.6;muted=!1;onChange=null;constructor(){try{let t=typeof localStorage>"u"?null:localStorage.getItem(Qd);if(t){let e=JSON.parse(t);typeof e.vol=="number"&&e.vol>=0&&e.vol<=1&&(this.vol=e.vol),typeof e.muted=="boolean"&&(this.muted=e.muted)}}catch{}}get enabled(){return!this.muted}get volume(){return this.vol}attach(t,e,n){if(this.ctx===t)return;this.ctx=t,this.bus=e,this.voices={ctx:t,noise:n},this.applyGain(0);let s=this.want;(s==="title"||s==="match")&&this.start(s)}toggleMute(){this.muted=!this.muted,this.changed()}setVolume(t){this.vol=Math.max(0,Math.min(1,Math.round(t*100)/100)),this.vol>0&&this.muted&&(this.muted=!1),this.changed()}changed(){this.applyGain(.05);try{localStorage.setItem(Qd,JSON.stringify({vol:this.vol,muted:this.muted}))}catch{}this.onChange?.()}applyGain(t){if(!this.ctx||!this.bus)return;let e=this.muted?0:this.vol*this.vol*.9;t>0?this.bus.gain.setTargetAtTime(e,this.ctx.currentTime,t):this.bus.gain.value=e}play(t){this.endTimer&&(clearTimeout(this.endTimer),this.endTimer=null),this.want!==t&&(this.want=t,this.ctx&&this.start(t))}jingle(t){if(this.endTimer&&clearTimeout(this.endTimer),!this.ctx||!this.voices||!this.bus){this.want="title";return}this.want="end",this.start("none");let e=this.voices,n=this.ctx.currentTime+.25,s=this.ctx.createGain();s.gain.value=1,s.connect(this.bus);let r=zh(this.ctx,s,.24,.35,.35);t?([72,76,79,84].forEach((o,a)=>nf(e,s,r,n+a*.11,o,a===3?.9:.1)),Bh(e,s,n+.33,[60,64,67,72,76],2.2,.22),Oh(e,s,n+.33,36,2.2,.14),ef(e,s,n+.33),kh(e,s,n+.33,!0,.08),_a(e,s,r,n+.9,88,.05,2.2)):([69,67,64].forEach((o,a)=>_a(e,s,r,n+a*.36,o,.09,1.2)),Bh(e,s,n+1,[57,60,64],2.6,.2),Oh(e,s,n+1,33,2.6,.14)),this.endTimer=setTimeout(()=>{this.endTimer=null,this.want==="end"&&(this.want="title",this.start("title"))},5200)}start(t){let e=this.ctx,n=this.voices,s=this.bus;if(!e||!n||!s)return;let r=e.currentTime;for(let o of this.insts)o.stopAt===1/0&&(o.gain.gain.cancelScheduledValues(r),o.gain.gain.setValueAtTime(o.gain.gain.value,r),o.gain.gain.linearRampToValueAtTime(1e-4,r+1.6),o.stopAt=r+1.6+.1);if(t!=="none"){let o=e.createGain();o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(t==="match"?.7:1,r+1.6),o.connect(s);let a=t==="title"?Dy(n,o):Ly(n,o);this.insts.push({name:t,track:a,gain:o,step:0,next:r+.1,stopAt:1/0})}this.timer||(this.timer=setInterval(()=>this.schedule(),40)),this.schedule()}schedule(){let t=this.ctx;if(!t)return;let e=t.currentTime,n=0;for(let s of this.insts){if(e>s.stopAt){let o=s.gain;setTimeout(()=>o.disconnect(),3e3);continue}this.insts[n++]=s,s.next<e-.1&&(s.next=e+.05);let r=15/s.track.bpm;for(;s.next<e+.25&&s.next<s.stopAt;)s.track.play(s.step%s.track.steps,s.next),s.step++,s.next+=r}this.insts.length=n,n===0&&this.timer&&(clearInterval(this.timer),this.timer=null)}};var Ma=class{ctx=null;main=null;master=null;musicBus=null;noise=null;music=new ba;engineOsc=null;engineOsc2=null;engineGain=null;engineFilter=null;last=new Map;on=!1;onChange=null;get enabled(){return this.on}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext??window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e,this.main=e.createGain(),this.main.gain.value=.5;let n=e.createDynamicsCompressor();this.main.connect(n).connect(e.destination),this.master=e.createGain(),this.master.connect(this.main),this.musicBus=e.createGain(),this.musicBus.connect(this.main);let s=e.sampleRate;this.noise=e.createBuffer(1,s,e.sampleRate);let r=this.noise.getChannelData(0),o=12345;for(let a=0;a<s;a++)o=o*16807%2147483647,r[a]=o/2147483647*2-1;this.on=!0,this.music.attach(e,this.musicBus,this.noise),this.onChange?.(!0)}toggle(){if(!this.ctx){this.unlock();return}this.on=!this.on,this.main&&this.main.gain.setTargetAtTime(this.on?.5:0,this.ctx.currentTime,.02),this.onChange?.(this.on)}ok(t,e){let n=this.ctx;if(!n||!this.on||!this.master)return null;let s=n.currentTime*1e3;return s-(this.last.get(t)??-1e9)<e?null:(this.last.set(t,s),n)}env(t,e,n,s,r=t.currentTime){let o=t.createGain();return o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),r+n),o.gain.exponentialRampToValueAtTime(1e-4,r+n+s),this.master&&o.connect(this.master),o}tone(t,e,n,s,r,o,a=0){let l=t.currentTime+a,c=t.createOscillator();c.type=e,c.frequency.setValueAtTime(n,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,s),l+o),c.connect(this.env(t,r,.005,o,l)),c.start(l),c.stop(l+o+.05)}burst(t,e,n,s,r,o="lowpass",a=0){if(!this.noise)return;let l=t.createBufferSource();l.buffer=this.noise;let c=t.createBiquadFilter();c.type=o,c.frequency.setValueAtTime(e,t.currentTime),a>0&&c.frequency.exponentialRampToValueAtTime(a,t.currentTime+r),c.Q.value=n,l.connect(c).connect(this.env(t,s,.004,r)),l.start(t.currentTime,Math.random()*.5),l.stop(t.currentTime+r+.05)}shot(t=1){let e=this.ok("shot",60);e&&(this.tone(e,"square",900,260,.08*t,.08),this.burst(e,3e3,.8,.05*t,.05,"highpass"))}laser(t=1){let e=this.ok("laser",45);e&&this.tone(e,"sawtooth",1500+Math.random()*300,500,.035*t,.09)}explosion(t,e=1){let n=this.ok("boom"+(t>1.2?"L":"S"),70);if(!n)return;let s=Math.min(1,e);this.burst(n,900*t,.7,.5*s*Math.min(1.3,t),.35+.35*t,"lowpass",80),this.tone(n,"sine",110,35,.4*s*Math.min(1.2,t),.3+.25*t)}flak(t=1){let e=this.ok("flak",60);if(!e)return;let n=Math.min(1,t);this.burst(e,1400,.8,.22*n,.16,"lowpass",200),this.tone(e,"sine",180,60,.18*n,.12)}pickup(){let t=this.ok("pick",80);t&&(this.tone(t,"triangle",440,660,.15,.09),this.tone(t,"triangle",660,990,.15,.12,.08))}drop(){let t=this.ok("drop",80);t&&(this.tone(t,"triangle",660,440,.15,.09),this.tone(t,"triangle",440,300,.15,.14,.08))}claim(t){let e=this.ok("claim",200);if(!e)return;(t?[523,659,784,1047]:[440,370,311]).forEach((s,r)=>this.tone(e,"triangle",s,s*1.01,.16,.16,r*.09))}alert(){let t=this.ok("alert",600);if(t)for(let e=0;e<2;e++)this.tone(t,"square",880,880,.08,.12,e*.28),this.tone(t,"square",660,660,.08,.12,e*.28+.14)}blip(t){let e=this.ok("blip"+t,150);e&&(t?this.tone(e,"sine",880,1320,.12,.12):this.tone(e,"square",200,150,.08,.15))}engine(t,e,n){let s=this.ctx;if(!s||!this.master)return;this.engineOsc||(this.engineOsc=s.createOscillator(),this.engineOsc2=s.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc2.type="triangle",this.engineFilter=s.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.Q.value=2,this.engineGain=s.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(this.engineFilter),this.engineOsc2.connect(this.engineFilter),this.engineFilter.connect(this.engineGain).connect(this.master),this.engineOsc.start(),this.engineOsc2.start());let r=s.currentTime,o=t==="fly"?70+e*30+(n?-8:0):45+e*10;this.engineOsc.frequency.setTargetAtTime(o,r,.1),this.engineOsc2?.frequency.setTargetAtTime(o*2.01,r,.1),this.engineFilter?.frequency.setTargetAtTime(t==="fly"?380+e*500:220,r,.1);let a=t==="off"?0:t==="fly"?.045+e*.03:.02+e*.03;this.engineGain?.gain.setTargetAtTime(this.on?a:0,r,.08)}};var sf=[[1,0,10],[-1,0,10],[0,1,10],[0,-1,10],[1,1,14],[1,-1,14],[-1,1,14],[-1,-1,14]],Hn=2147483647;function rf(i,t){return i===0?1:i===3?t?-1:8:-1}var Ea=class{constructor(t){this.map=t}cache=new Map;field(t,e,n=!1){let s=(e*this.map.w+t)*2+(n?1:0),r=this.cache.get(s);if(r)return r;this.cache.size>256&&this.cache.clear();let o=this.build(t,e,n);return this.cache.set(s,o),o}passable(t,e,n){let{w:s,h:r,tiles:o}=this.map;return t<0||e<0||t>=s||e>=r?!1:rf(o[e*s+t]??2,n)>=0}build(t,e,n){let{w:s,h:r,tiles:o}=this.map,a=new Int32Array(s*r).fill(Hn),l=e*s+t;a[l]=0;let c=[[l]];for(let h=0;h<c.length;h++){let u=c[h];if(u)for(let d of u){if(a[d]!==h)continue;let f=d%s,g=(d-f)/s;for(let[x,m,p]of sf){let _=f+x,y=g+m;if(_<0||y<0||_>=s||y>=r)continue;let v=y*s+_,P=rf(o[v]??2,n);if(P<0||x!==0&&m!==0&&(!this.passable(_,g,n)||!this.passable(f,y,n)))continue;let T=h+p*P;T<(a[v]??Hn)&&(a[v]=T,(c[T]??=[]).push(v))}}}return a}cost(t,e,n){let s=Math.floor(e/1e3),r=Math.floor(n/1e3);return s<0||r<0||s>=this.map.w||r>=this.map.h?Hn:t[r*this.map.w+s]??Hn}nextStep(t,e,n,s=!1){let{w:r,h:o}=this.map,a=Math.floor(e/1e3),l=Math.floor(n/1e3),c=t[l*r+a]??Hn;if(c===Hn)return null;let h=c,u=a,d=l;for(let[f,g]of sf){let x=a+f,m=l+g;if(x<0||m<0||x>=r||m>=o||f!==0&&g!==0&&(!this.passable(x,l,s)||!this.passable(a,m,s)))continue;let p=t[m*r+x]??Hn;p<h&&(h=p,u=x,d=m)}return[u*1e3+1e3/2,d*1e3+1e3/2]}};function of(i){let t=i+1831565813|0,e=Math.imul(t^t>>>15,1|t);e=e+Math.imul(e^e>>>7,61|e)^e;let n=(e^e>>>14)>>>0;return[t,n]}function af(i,t,e){return{side:i,x:t,y:e,fx:i===0?1:-1,fy:0,vx:0,vy:0,mode:"fly",hp:Bt.hp,power:Bt.maxPower,carrying:null,respawn:0,cooldown:0,repairWait:0,lastHp:Bt.hp}}function uf(i){let t=ya(),e=[],n=1;t.hq.forEach(([a,l],c)=>{e.push({id:n++,kind:"hq",side:c,x:Ir(a),y:Ir(l),hp:Ns,capture:[0,0]})});for(let[a,l]of t.rigs)e.push({id:n++,kind:"rig",side:null,x:Ir(a),y:Ir(l),hp:0,capture:[0,0]});let s=e[0],r=e[1];if(!s||!r)throw new Error("map has no HQs");let o={tick:0,rng:i|0,nextId:n,ore:[Lh,Lh],crafts:[af(0,s.x,s.y),af(1,r.x,r.y)],units:[],structures:e,jobs:[],bullets:[],shots:[],events:[],winner:null};return{map:t,flow:new Ea(t),state:o}}function lf(i,t){let[e,n]=of(i.rng);return i.rng=e,n%t}function Be(i,t,e,n){let s=i-e,r=t-n;return s*s+r*r}function Ra(i,t,e){let n=(e?i.w:i.h)*1e3-1;return t<0?0:t>n?n:t}function Dr(i,t){if(t.respawn>0||t.mode!=="fly"||t.carrying!==null)return null;let e=null,n=Bt.pickupRadius*Bt.pickupRadius;for(let s of i.units){if(s.side!==t.side||s.state==="carried")continue;let r=Be(s.x,s.y,t.x,t.y);(r<n||r===n&&(e===null||s.id<e.id))&&(e=s,n=r)}return e}function an(i,t){let e=i.structures.find(n=>n.kind==="hq"&&n.side===t);if(!e)throw new Error("missing HQ");return e}function Bs(i,t,e,n){let s=Bt.serviceRadius*Bt.serviceRadius;for(let r of i.structures)if(r.side===n&&Be(r.x,r.y,t,e)<=s)return r;return null}function Vh(i,t,e){return i.ore[t]<e?(i.events.push({kind:"noFunds",side:t}),!1):(i.ore[t]-=e,!0)}function cf(i,t,e){let{state:n,map:s}=i,r=t.side;if(e.buy){let u=_e[e.buy];if(Vh(n,r,u.cost)){let d=Bs(n,t.x,t.y,r)??an(n,r);n.jobs.push({side:r,type:e.buy,ticksLeft:u.buildTicks,structureId:d.id})}}if(t.respawn>0)return;let o=t.carrying===null?void 0:n.units.find(u=>u.id===t.carrying);if(e.order&&o&&Zd(o.type,e.order)&&Vh(n,r,mn[e.order].cost)&&(o.order=e.order),e.toggleMode&&!o&&(t.mode==="fly"?Ti(Ze(s,t.x,t.y))&&(t.mode="walker"):t.mode="fly"),e.pickupDrop&&t.mode==="fly")if(o)Ze(s,t.x,t.y)===0&&(o.order===null&&Vh(n,r,mn.hold.cost)&&(o.order="hold"),o.order!==null&&(o.state="active",o.x=t.x,o.y=t.y,o.homeX=t.x,o.homeY=t.y,o.wpX=t.x,o.wpY=t.y,delete o.guard,t.carrying=null));else{let u=Dr(n,t);u&&(u.state="carried",t.carrying=u.id)}let a=Math.sign(e.mx),l=Math.sign(e.my),c=t.x,h=t.y;if(a!==0||l!==0){t.fx=a,t.fy=l;let u=t.mode==="fly"?Bt.flySpeed:Bt.walkSpeed,f=a!==0&&l!==0?Math.trunc(u*707/1e3):u,g=Ra(s,t.x+a*f,!0),x=Ra(s,t.y+l*f,!1);t.mode==="fly"?(t.x=g,t.y=x):(Ti(Ze(s,g,t.y))&&(t.x=g),Ti(Ze(s,t.x,x))&&(t.y=x))}if(t.vx=t.x-c,t.vy=t.y-h,t.cooldown>0&&t.cooldown--,e.fire&&t.cooldown===0&&!o){t.cooldown=Bt.fireCooldown;let u,d,f=Uy(e);if(f)[u,d]=Ny(n,t,f[0],f[1]);else{let x=t.fx!==0&&t.fy!==0?Math.trunc(Bt.bulletSpeed*707/1e3):Bt.bulletSpeed;u=t.fx*x,d=t.fy*x}n.bullets.push({side:r,x:t.x,y:t.y,dx:u,dy:d,damage:t.mode==="fly"?Bt.flyDamage:Bt.walkDamage,ttl:Bt.bulletTtl})}}var Ta=1e6;function wa(i){return Math.trunc(Math.sqrt(i))}function Uy(i){let t=s=>{if(s===void 0||!Number.isFinite(s))return 0;let r=Math.trunc(s);return r>Ta?Ta:r<-Ta?-Ta:r},e=t(i.aimX),n=t(i.aimY);return e===0&&n===0?null:[e,n]}function Ny(i,t,e,n){let s=Bt.bulletSpeed,r=e,o=n,a=i.crafts[t.side===0?1:0];if(t.mode==="fly"&&a.respawn===0&&a.mode==="fly"){let c=a.x-t.x,h=a.y-t.y,u=wa(c*c+h*h),d=wa(e*e+n*n);if(u>0&&d>0&&u<=s*Bt.bulletTtl+Bt.hitRadius){let f=Math.trunc(e*1024/d),g=Math.trunc(n*1024/d);if((f*c+g*h)*1e3>=Bt.assistCos*1024*u){let x=c,m=h;for(let p=0;p<2;p++){let _=Math.trunc(wa(x*x+m*m)/s);x=c+a.vx*_,m=h+a.vy*_}r=x,o=m}}}let l=wa(r*r+o*o);return l===0?[t.fx*s,t.fy*s]:[Math.trunc(r*s/l),Math.trunc(o*s/l)]}function df(i,t){if(t.carrying!==null){let e=t.carrying;i.units=i.units.filter(n=>n.id!==e),t.carrying=null}t.respawn=Bt.respawnTicks,t.mode="fly",i.events.push({kind:"craftDown",side:t.side})}function hf(i,t){let{state:e,map:n}=i;if(t.respawn>0){if(t.respawn--,t.respawn===0){let a=an(e,t.side);t.x=a.x,t.y=a.y,t.hp=Bt.hp,t.lastHp=Bt.hp,t.repairWait=0,t.power=Math.trunc(Bt.maxPower/2),t.cooldown=0,t.vx=0,t.vy=0}return}t.hp<t.lastHp?t.repairWait=Bt.repairDelay:t.repairWait>0&&t.repairWait--;let s=t.carrying!==null?Bt.drainHaul:t.mode==="fly"?Bt.drainFly:Bt.drainWalk;if(t.power-=s,t.mode==="walker"&&Ze(n,t.x,t.y)===3&&(t.hp-=Nh),(t.mode==="fly"?Bs(e,t.x,t.y,t.side):null)&&(t.power=Math.min(Bt.maxPower,t.power+Bt.recharge),t.repairWait===0&&(t.hp=Math.min(Bt.hp,t.hp+Bt.repair)),t.carrying!==null)){let a=e.units.find(l=>l.id===t.carrying);a&&(a.power=Math.min(Ar,a.power+Bt.recharge),a.hp=Math.min(_e[a.type].hp,a.hp+Bt.repair))}(t.power<=0||t.hp<=0)&&(t.power=0,df(e,t));let o=t.carrying===null?void 0:e.units.find(a=>a.id===t.carrying);o&&(o.x=t.x,o.y=t.y),t.lastHp=t.hp}function ff(i,t){return t.respawn===0&&t.repairWait>0&&t.mode==="fly"&&t.hp<Bt.hp&&Bs(i,t.x,t.y,t.side)!==null}function Fy(i){let t=[];for(let e of i.jobs){if(e.ticksLeft--,e.ticksLeft>0){t.push(e);continue}let n=i.structures.find(h=>h.id===e.structureId);(!n||n.side!==e.side)&&(n=an(i,e.side));let s=i.units.filter(h=>h.state==="waiting"&&Math.abs(h.x-n.x)<2*1e3&&Math.abs(h.y-n.y)<2*1e3).length,r=(s%3-1)*600,o=Math.trunc(s/3)%3*600-600,a=_e[e.type],l=n.x+r,c=n.y+o;i.units.push({id:i.nextId++,side:e.side,type:e.type,x:l,y:c,hp:a.hp,power:Ar,state:"waiting",order:null,homeX:l,homeY:c,wpX:l,wpY:c,cooldown:0}),i.events.push({kind:"unitReady",side:e.side,type:e.type})}i.jobs=t}function By(i,t){let e=null,n=1/0;for(let s of i.structures){if(s.kind!=="rig"||s.side===t.side)continue;let r=Be(s.x,s.y,t.x,t.y);r<n&&(n=r,e=s)}return e}function Oy(i,t,e,n){let s=i.flow.field(Math.floor(e/1e3),Math.floor(n/1e3),!0),r=i.flow.cost(s,t.x,t.y);if(r===Hn)return!1;let o=Math.abs(Math.floor(e/1e3)-Math.floor(t.x/1e3)),a=Math.abs(Math.floor(n/1e3)-Math.floor(t.y/1e3));return r<=2*(10*Math.max(o,a)+4*Math.min(o,a))+20}function Fs(i,t,e,n){if(t.power<=0)return!1;let{flow:s,map:r}=i,o=Math.floor(e/1e3),a=Math.floor(n/1e3),l=Math.floor(t.x/1e3),c=Math.floor(t.y/1e3),h=e,u=n;if(l!==o||c!==a){let m=!0,p=s.field(o,a,!0);s.cost(p,t.x,t.y)===Hn&&(m=!1,p=s.field(o,a,!1));let _=s.nextStep(p,t.x,t.y,m);if(!_)return!1;[h,u]=_}let d=h-t.x,f=u-t.y,g=Math.trunc(Math.sqrt(d*d+f*f)),x=_e[t.type].speed;if(g<=x)Ti(Ze(r,h,u))&&(t.x=h,t.y=u);else{let m=Math.trunc(d*x/g),p=Math.trunc(f*x/g);Ti(Ze(r,t.x+m,t.y+p))?(t.x+=m,t.y+=p):m!==0&&Ti(Ze(r,t.x+Math.sign(m)*x,t.y))?t.x+=Math.sign(m)*Math.min(x,Math.abs(d)):p!==0&&Ti(Ze(r,t.x,t.y+Math.sign(p)*x))&&(t.y+=Math.sign(p)*Math.min(x,Math.abs(f)))}return i.state.tick%2===0&&t.power--,!0}function Pr(i,t,e){let n=_e[t.type],s=e*e;if(n.antiAir){let c=i.crafts[t.side===0?1:0];return c.respawn===0&&Be(c.x,c.y,t.x,t.y)<=s?{kind:"craft",c}:null}let r=null,o=s;for(let c of i.units){if(c.side===t.side||c.state!=="active")continue;let h=Be(c.x,c.y,t.x,t.y);h<=o&&(o=h,r=c)}if(r)return{kind:"unit",u:r};let a=i.crafts[t.side===0?1:0];if(a.respawn===0&&a.mode==="walker"&&Be(a.x,a.y,t.x,t.y)<=s)return{kind:"craft",c:a};let l=an(i,t.side===0?1:0);return Be(l.x,l.y,t.x,t.y)<=s?{kind:"hq",s:l}:null}function Aa(i){switch(i.kind){case"unit":return[i.u.x,i.u.y];case"craft":return[i.c.x,i.c.y];case"hq":return[i.s.x,i.s.y]}}function ky(i,t,e,n){switch(t.kind){case"unit":t.u.hp-=e;break;case"craft":t.c.hp-=e;break;case"hq":t.s.hp-=e,i.events.push({kind:"hqHit",side:n===0?1:0});break}}function Hy(i,t){let e=_e[t.type];if(t.cooldown>0)return!1;let n=Pr(i,t,e.range);if(!n)return!1;let[s,r]=Aa(n);return ky(i,n,e.damage,t.side),t.cooldown=e.cooldown,i.shots.push({side:t.side,x1:t.x,y1:t.y,x2:s,y2:r}),!0}function zy(i,t){let{state:e,map:n}=i;if(t.state!=="active")return;t.cooldown>0&&t.cooldown--,t.power<Ar&&Bs(e,t.x,t.y,t.side)&&(t.power=Math.min(Ar,t.power+10)),Ze(n,t.x,t.y)===3&&(t.hp-=Nh);let s=_e[t.type],r=Hy(e,t)||t.cooldown>0&&Pr(e,t,s.range)!==null;switch(t.order){case"hold":case null:break;case"patrol":{if(r)break;let o=Pr(e,t,va);if(o&&Be(t.homeX,t.homeY,t.x,t.y)<va*va){let[a,l]=Aa(o);Fs(i,t,a,l);break}if(Be(t.wpX,t.wpY,t.x,t.y)<300*300)for(let a=0;a<4;a++){let l=Ra(n,t.homeX+lf(e,2*Rr)-Rr,!0),c=Ra(n,t.homeY+lf(e,2*Rr)-Rr,!1);if(Ze(n,l,c)===0&&Oy(i,t,l,c)){t.wpX=l,t.wpY=c;break}}Fs(i,t,t.wpX,t.wpY)||(t.wpX=t.x,t.wpY=t.y);break}case"claim":{let o=By(e,t);if(t.type==="drone"){if(!o)break;Be(o.x,o.y,t.x,t.y)<=600*600?(o.capture[t.side]++,t.hp=0,o.capture[t.side]>=Kd&&(o.side=t.side,o.capture=[0,0],e.events.push({kind:"captured",side:t.side,structureId:o.id}))):Fs(i,t,o.x,o.y)}break}case"assault":{if(r)break;let o=an(e,t.side===0?1:0);Fs(i,t,o.x,o.y);break}case"defend":{let o=Vy(e,t),a=h=>{if(!h)return!1;let[u,d]=Aa(h);return Be(u,d,o.x,o.y)<=xa*xa};if(r&&a(Pr(e,t,s.range)))break;let l=xa+ga,c=Pr(e,t,l);if(c&&a(c)){let[h,u]=Aa(c);Fs(i,t,h,u);break}Be(o.x,o.y,t.x,t.y)>ga*ga&&Fs(i,t,o.x,o.y);break}}}function Vy(i,t){let e=t.guard===void 0?void 0:i.structures.find(l=>l.id===t.guard);if(e&&e.side===t.side)return e;let n=t.guard===void 0?t.homeX:t.x,s=t.guard===void 0?t.homeY:t.y,r=null,o=1/0;for(let l of i.structures){if(l.kind!=="rig"||l.side!==t.side)continue;let c=Be(l.x,l.y,n,s);(c<o||c===o&&r!==null&&l.id<r.id)&&(o=c,r=l)}let a=r??an(i,t.side);return t.guard=a.id,a}function Gy(i,t,e){let n=i.dx*i.dx+i.dy*i.dy,s=t.x-i.x,r=t.y-i.y,o=e+Math.abs(i.dx)+Math.abs(i.dy);if(Math.abs(s)>o||Math.abs(r)>o)return!1;let a=s*i.dx+r*i.dy;return n===0||a<=0?s*s+r*r<=e*e:a>=n?Be(t.x,t.y,i.x+i.dx,i.y+i.dy)<=e*e:(s*s+r*r)*n-a*a<=e*e*n}function Wy(i){let t=Uh*Uh,e=Bt.hitRadius*Bt.hitRadius,n=[];for(let s of i.bullets){s.x+=s.dx,s.y+=s.dy,s.ttl--;let r=!1,o=i.crafts[s.side===0?1:0];o.respawn===0&&Be(o.x,o.y,s.x,s.y)<=e&&(o.hp-=s.damage,r=!0);let a=null;if(!r){for(let h of i.units)if(!(h.side===s.side||h.state!=="active")&&Be(h.x,h.y,s.x,s.y)<=t){a=h;break}}let l=an(i,s.side===0?1:0),c=!r&&!a&&Be(l.x,l.y,s.x,s.y)<=1e3*1e3;(a||c)&&o.respawn===0&&Gy(s,o,Bt.hitRadius)?(o.hp-=s.damage,r=!0):a?(a.hp-=s.damage,r=!0):c&&(l.hp-=s.damage,i.events.push({kind:"hqHit",side:l.side??0}),r=!0),!r&&s.ttl>0&&n.push(s)}i.bullets=n}function Xy(i){if(i.tick%$d===0)for(let t of i.structures)t.side!==null&&(i.ore[t.side]+=Jd)}function pf(i,t){let{state:e}=i;if(e.winner===null){e.tick++,e.events=[],e.shots=[],cf(i,e.crafts[0],t[0]),cf(i,e.crafts[1],t[1]),hf(i,e.crafts[0]),hf(i,e.crafts[1]),Fy(e);for(let n of e.units)zy(i,n);Wy(e);for(let n of e.crafts)n.respawn===0&&n.hp<=0&&df(e,n);e.units=e.units.filter(n=>n.hp>0),Xy(e);for(let n of[0,1])an(e,n).hp<=0&&(e.winner=n===0?1:0)}}function Lr(i,t){return i.structures.filter(e=>e.kind==="rig"&&e.side===t).length}var Ur={mx:0,my:0,toggleMode:!1,fire:!1,pickupDrop:!1,buy:null,order:null};var qy=["KeyW","ArrowUp"],Yy=["KeyS","ArrowDown"],Zy=["KeyA","ArrowLeft"],$y=["KeyD","ArrowRight"],Ca=class{held=new Set;latched={...Ur};mouseFire=!1;aimSource=null;keyDown(t){this.held.add(t),t==="Space"?this.latched.toggleMode=!0:t==="KeyE"&&(this.latched.pickupDrop=!0)}keyUp(t){this.held.delete(t)}releaseAll(){this.held.clear(),this.mouseFire=!1}number(t,e,n){let s=e.state.crafts[0];if(s.carrying!==null){let r=e.state.units.find(a=>a.id===s.carrying),o=r?wr(r.type)[t]:void 0;o&&(this.latched.order=o)}else if(n){let r=ii[t];r&&(this.latched.buy=r)}}down(t){for(let e of t)if(this.held.has(e))return!0;return!1}next(t){let e={...this.latched,mx:(this.down($y)?1:0)-(this.down(Zy)?1:0),my:(this.down(Yy)?1:0)-(this.down(qy)?1:0),fire:this.held.has("KeyJ")||this.mouseFire};if(this.mouseFire){let n=this.aimSource?.(t);n&&(e.aimX=n[0],e.aimY=n[1])}return this.latched={...Ur},e}};var Jt=i=>i/1e3;function Os(i){return-1-i}var Ia=class{prev=new Map;curr=new Map;prevY=new Map;currY=new Map;clear(){this.prev.clear(),this.curr.clear(),this.prevY.clear(),this.currY.clear()}snapshot(t){[this.prev,this.curr]=[this.curr,this.prev],[this.prevY,this.currY]=[this.currY,this.prevY],this.curr.clear(),this.currY.clear(),t.crafts.forEach((e,n)=>{this.curr.set(Os(n),e.x),this.currY.set(Os(n),e.y)});for(let e of t.units)this.curr.set(e.id,e.x),this.currY.set(e.id,e.y)}get(t,e,n,s,r){let o=this.prev.get(t),a=this.curr.get(t),l=this.prevY.get(t),c=this.currY.get(t);return o===void 0||a===void 0||l===void 0||c===void 0?(r.x=Jt(e),r.z=Jt(n)):(r.x=Jt(o+(a-o)*s),r.z=Jt(l+(c-l)*s)),r}delta(t,e){let n=this.prev.get(t),s=this.curr.get(t),r=this.prevY.get(t),o=this.currY.get(t);return n===void 0||s===void 0||r===void 0||o===void 0?(e.x=0,e.z=0):(e.x=Jt(s-n),e.z=Jt(o-r)),e}};var Pa=class{constructor(t,e){this.side=t;this.difficulty=e}plan=null;refuelling=!1;buyIndex=0;think(t){let{state:e}=t,n=this.side,s=e.crafts[n],r={...Ur},o=this.difficulty==="easy"?80:30;if(e.tick%o===0&&(r.buy=this.chooseBuy(t)),s.respawn>0)return r;if(s.mode==="walker")return r.toggleMode=!0,r;let a=Bs(e,s.x,s.y,n);if(s.power<Bt.maxPower*.3&&(this.refuelling=!0),this.refuelling){if(a)return s.power>=Bt.maxPower*.9&&(this.refuelling=!1),r;let u=this.nearestOwnStructure(t,s.x,s.y);return this.steer(r,s.x,s.y,u.x,u.y),r}let l=s.carrying===null?void 0:e.units.find(u=>u.id===s.carrying);if(l){if(this.plan||(this.plan=this.makePlan(t,l)),l.order!==this.plan.order){if(e.ore[n]>=mn[this.plan.order].cost)r.order=this.plan.order;else if(!a){let d=this.nearestOwnStructure(t,s.x,s.y);this.steer(r,s.x,s.y,d.x,d.y)}return r}return Math.abs(s.x-this.plan.x)<500&&Math.abs(s.y-this.plan.y)<500&&Ze(t.map,s.x,s.y)===0?(r.pickupDrop=!0,this.plan=null):this.steer(r,s.x,s.y,this.plan.x,this.plan.y),r}let c=this.nearestWaiting(t,s.x,s.y);if(c)return Math.abs(c.x-s.x)<600&&Math.abs(c.y-s.y)<600?r.pickupDrop=!0:this.steer(r,s.x,s.y,c.x,c.y),r;let h=an(e,n);return this.steer(r,s.x,s.y,h.x,h.y),r}steer(t,e,n,s,r){t.mx=s-e>200?1:s-e<-200?-1:0,t.my=r-n>200?1:r-n<-200?-1:0}chooseBuy(t){let{state:e}=t,n=this.side,s=e.jobs.filter(u=>u.side===n).length,r=e.units.filter(u=>u.side===n&&u.state==="waiting").length;if(s>=2||r>=3)return null;let o=e.structures.some(u=>u.kind==="rig"&&u.side!==n),a=e.units.filter(u=>u.side===n&&u.type==="drone").length+e.jobs.filter(u=>u.side===n&&u.type==="drone").length,l=mn.claim.cost;if(o&&a<4&&e.ore[n]>=_e.drone.cost+l)return"drone";let c=this.difficulty==="easy"?["scout","drone","scout","crawler"]:["scout","crawler","drone","flak","crawler"],h=c[this.buyIndex%c.length]??"scout";return e.ore[n]>=_e[h].cost+l?(this.buyIndex++,h):null}makePlan(t,e){let{state:n}=t,s=this.side,r=an(n,s===0?1:0),o=an(n,s),a=n.units.filter(h=>h.side===s&&h.state==="active"&&h.type!=="drone").length,l=this.difficulty==="easy"?8:4,c=this.nearestRig(t,e.x,e.y);if(e.type==="drone"&&c)return{order:"claim",...this.dropNear(t,c.x,c.y,o)};if(a>=l&&e.type!=="flak"){let h=Math.trunc((r.x*2+o.x)/3),u=Math.trunc((r.y*2+o.y)/3);return{order:"assault",...this.dropNear(t,h,u,o)}}return c?{order:"patrol",...this.dropNear(t,c.x,c.y,o)}:{order:"patrol",...this.dropNear(t,o.x,o.y,r)}}dropNear(t,e,n,s){let r=Math.sign(s.x-e)*2*1e3,o=Math.sign(s.y-n)*2*1e3;for(let[a,l]of[[r,o],[r,0],[0,o],[0,0]])if(Ze(t.map,e+a,n+l)===0)return{x:e+a,y:n+l};return{x:e,y:n}}nearestRig(t,e,n){let s=null,r=1/0;for(let o of t.state.structures){if(o.kind!=="rig"||o.side===this.side)continue;let a=(o.x-e)**2+(o.y-n)**2+(o.side===null?0:400*1e3*1e3);a<r&&(r=a,s=o)}return s}nearestOwnStructure(t,e,n){let s=an(t.state,this.side),r=(s.x-e)**2+(s.y-n)**2;for(let o of t.state.structures){if(o.side!==this.side)continue;let a=(o.x-e)**2+(o.y-n)**2;a<r&&(r=a,s=o)}return s}nearestWaiting(t,e,n){for(let s of t.state.units)if(s.side===this.side&&s.state==="waiting")return s;return null}};var Gh=1e3/20,Da=class{cpu;constructor(t,e){this.cpu=new Pa(t,e)}next(t){return this.cpu.think(t)}},La=class{constructor(t,e,n){this.world=t;this.controllers=e;this.onTick=n}acc=0;tickOnce(){let t=this.world;pf(t,[this.controllers[0].next(t),this.controllers[1].next(t)]),this.onTick()}advance(t){for(this.acc+=Math.min(t,250);this.acc>=Gh&&this.world.state.winner===null;)this.acc-=Gh,this.tickOnce()}get alpha(){return this.acc/Gh}};var Ua=class{constructor(t,e,n,s,r={}){this.difficulty=t;this.view=e;this.hud=n;this.audio=s;this.world=uf(r.seed??Date.now()&2147483647|1),this.lastOre=this.world.state.ore[0],this.loop=new La(this.world,r.controllers??[this.keyboard,new Da(1,t)],()=>this.onTick()),e.reset(this.world),e.audio=s,e.playerAimYaw=null,this.keyboard.aimSource=o=>this.aimVector(o)}world;loop;keyboard=new Ca;interp=new Ia;ui={buyOpen:!1,paused:!1,soundOn:!1,musicOn:!0,toast:"",toastOn:!1,view:new Float32Array(8)};pointer={nx:0,ny:0,inside:!1};frozen=!1;clock=0;toastUntil=0;lastHqAlarm=-1e3;oreEarned=0;lastOre;ended=null;aimVector(t){if(!this.pointer.inside)return null;let e=this.view.aimPoint(this.pointer.nx,this.pointer.ny,t);if(!e)return null;let n=t.state.crafts[0],s=Math.round(e.x*1e3)-n.x,r=Math.round(e.z*1e3)-n.y;return s===0&&r===0?null:[s,r]}setMouseFire(t){this.keyboard.mouseFire=t&&!this.ui.paused}stepWith(t){let e=this.loop.controllers;this.loop.controllers=[{next:()=>t[0]},{next:()=>t[1]}],this.loop.tickOnce(),this.loop.controllers=e}onTick(){let{state:t}=this.world;this.interp.snapshot(t),this.view.onTick(this.world);for(let n of t.events)n.kind==="noFunds"&&n.side===0?(this.toast("Not enough ore"),this.audio.blip(!1)):n.kind==="unitReady"&&n.side===0?(this.toast(_e[n.type].name+" ready"),this.audio.blip(!0)):n.kind==="captured"?this.toast(n.side===0?"Rig claimed!":"Rival claimed a rig"):n.kind==="craftDown"&&n.side===0?this.toast("Your lifter went down. Rebuilding at HQ..."):n.kind==="craftDown"&&n.side===1?this.toast("Rival lifter destroyed"):n.kind==="hqHit"&&n.side===0&&t.tick-this.lastHqAlarm>20*5&&(this.lastHqAlarm=t.tick,this.toast("ALERT: your HQ is under attack!"));let e=t.ore[0];e>this.lastOre&&(this.oreEarned+=e-this.lastOre),this.lastOre=e,t.winner!==null&&!this.ended&&(this.ended={won:t.winner===0,seconds:Math.floor(t.tick/20),rigs:Lr(t,0),ore:this.oreEarned,difficulty:this.difficulty})}toast(t){this.ui.toast=t,this.toastUntil=this.clock+2.5}keyDown(t,e){if(t==="Escape")return e||(this.ui.paused=!this.ui.paused,this.keyboard.releaseAll(),this.view.playerAimYaw=null),null;if(t==="KeyQ"&&this.ui.paused)return"quit";if(this.ui.paused)return null;if(t==="KeyB")return e||(this.ui.buyOpen=!this.ui.buyOpen),null;let n=/^(?:Digit|Numpad)([1-4])$/.exec(t);return n?(e||this.keyboard.number(Number(n[1])-1,this.world,this.ui.buyOpen),null):(e&&(t==="Space"||t==="KeyE")||this.keyboard.keyDown(t),null)}keyUp(t){this.keyboard.keyUp(t)}update(t){this.clock+=t,!this.ui.paused&&!this.frozen&&this.loop.advance(t*1e3),this.ui.toastOn=this.clock<this.toastUntil,this.ui.soundOn=this.audio.enabled,this.ui.musicOn=this.audio.music.enabled}get alpha(){return this.frozen?1:this.loop.alpha}};var Jy="You pilot a hover-lifter for a mining company on a frontier moon. Buy units, carry them out, give each an order, and drop them. Drone crews claim mining rigs (4 crews per rig), and rigs pay ore. Destroy the rival HQ to win. Watch your power: it drains while flying. Hover over your HQ or a rig to recharge and repair.",Ky=[["WASD / arrows","fly"],["Space","land on legs / lift off"],["Left click (or J)","fire, aim with mouse"],["E","pick up / drop"],["B","buy menu, then 1-4"],["1-4 while carrying","choose order"],["Esc","pause"],["M","all sound on / off"],["N","music on / off"],["- / =","music volume"],["F","low effects (faster)"]],Qy=[["WASD / arrows","fly"],["Space","land / lift off"],["Click / J","fire at cursor"],["E","pick up / drop"],["B","buy, then 1-4"],["1-4 carrying","order"],["Esc","pause"],["M / N","sound / music"],["F","low effects"]],jy="Music and sound effects: original, generated in code for Orehawk.",t_='<svg class="mark" viewBox="0 0 140 48" aria-hidden="true"><defs><linearGradient id="hawkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3cf"/><stop offset="0.5" stop-color="#ffcf5a"/><stop offset="1" stop-color="#e0801e"/></linearGradient></defs><path d="M2 4 L58 31 L70 17 L82 31 L138 4 L85 45 L70 31 L55 45 Z" fill="url(#hawkg)"/></svg>';function Wh(){return'<label class="vol"><span>Music</span><input type="range" min="0" max="100" step="5"><em></em></label>'}function Xh(i,t){let e=i.querySelector(".vol input"),n=i.querySelector(".vol em"),s=()=>{let r=Math.round(t.volume*100);e&&(e.value=String(r)),n&&(n.textContent=t.enabled?r+"%":"muted (N)")};return e&&(e.addEventListener("input",()=>t.setVolume(Number(e.value)/100)),e.addEventListener("click",r=>r.stopPropagation()),e.addEventListener("keydown",r=>r.preventDefault())),s(),s}function ks(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;")}var Na=class{root;diffBtn;help;syncVolume;constructor(t,e,n){this.root=document.createElement("div"),this.root.className="layer",this.root.innerHTML=`
      <div class="vignette"></div>
      <div class="menu">
        ${t_}
        <div class="logo">OREHAWK</div>
        <div class="tagline">Strike fast. Claim the ore.</div>
        <div class="btns">
          <button class="btn primary" data-a="start">Play vs Computer &nbsp;(Enter)</button>
          <button class="btn" data-a="diff"></button>
          <button class="btn" data-a="help">How to play &nbsp;(H)</button>
        </div>
      </div>
      <div class="glass keys">${Qy.map(([r,o])=>`<span><b>${ks(r)}</b>${ks(o)}</span>`).join("")}</div>
      <div class="help hidden"><div class="glass box">
        <h3>HOW TO PLAY</h3><p>${ks(Jy)}</p>
        <h3>CONTROLS</h3>
        <div class="grid">${Ky.map(([r,o])=>`<div><span class="kbd">${ks(r)}</span>${ks(o)}</div>`).join("")}</div>
        ${Wh()}
        <h3>CREDITS</h3><p class="credits">${ks(jy)}</p>
        <div class="close">H or Esc to close</div>
      </div></div>`,t.appendChild(this.root);let s=r=>this.root.querySelector(`[data-a="${r}"]`);this.diffBtn=s("diff"),s("start").onclick=()=>e.start(),this.diffBtn.onclick=()=>e.toggleDifficulty(),s("help").onclick=()=>e.toggleHelp(),this.help=this.root.querySelector(".help"),this.help.onclick=r=>{r.target===this.help&&e.toggleHelp()},this.syncVolume=Xh(this.help,n)}syncMusic(){this.syncVolume()}setDifficulty(t){this.diffBtn.innerHTML="Difficulty: "+(t==="easy"?"Easy":"Normal")+" &nbsp;(D)"}setHelp(t){this.help.classList.toggle("hidden",!t)}destroy(){this.root.remove()}},Fa=class{root;constructor(t,e,n,s){let r=Math.floor(e.seconds/60),o=String(e.seconds%60).padStart(2,"0"),a=[["Time",r+":"+o,""],["Rigs held",e.rigs+"/6",""],["Ore earned",e.ore.toLocaleString(),"color: var(--ore)"],["Difficulty",e.difficulty==="easy"?"Easy":"Normal",""]];this.root=document.createElement("div"),this.root.className="layer",this.root.innerHTML=`
      <div class="vignette"></div>
      <div class="menu">
        <div class="logo ${e.won?"":"lost"}">${e.won?"VICTORY":"HQ LOST"}</div>
        <div class="sub">${e.won?"Rival HQ destroyed":"Your HQ was destroyed"}</div>
        <div class="glass stats">${a.map(([l,c,h])=>`<div><div class="lbl">${l}</div><div class="v" style="${h}">${c}</div></div>`).join("")}</div>
        <div class="btns row">
          <button class="btn primary" data-a="again">Play again &nbsp;(Enter)</button>
          <button class="btn" data-a="title">Title &nbsp;(T)</button>
        </div>
      </div>`,t.appendChild(this.root),this.root.querySelector('[data-a="again"]').onclick=n,this.root.querySelector('[data-a="title"]').onclick=s}destroy(){this.root.remove()}};function Ot(i,t="",e,n){let s=document.createElement(i);return t&&(s.className=t),n!==void 0&&(s.innerHTML=n),e?.appendChild(s),s}var zn=200,wi=150,Ba=class{constructor(t,e,n,s){this.music=s;this.root=Ot("div","layer",t),Ot("div","vignette",this.root);let r=Ot("div","glass top-left",this.root),o=Ot("div","ore",r);Ot("i","diamond",o),this.ore=Ot("span","",o,"0");let a=Ot("div","grp",r);Ot("div","lbl",a,"Power cells");let l=Ot("div","cells",a);for(let v=0;v<10;v++)this.cells.push(Ot("i","",l));let c=Ot("div","grp",r);Ot("div","lbl",c,"Hull"),this.hull=Ot("div","val",c,"100%");let h=Ot("div","grp",r);this.rigsLbl=Ot("div","lbl",h,"Rigs 0/6");let u=Ot("div","hexes",h);for(let v=0;v<6;v++)this.hexes.push(Ot("i","",u));let d=Ot("div","grp",r);Ot("div","lbl",d,"Status"),this.status=Ot("div","val",d,"Flying"),this.status.style.minWidth="96px",this.status.style.whiteSpace="nowrap";let f=Ot("div","glass top-right",this.root),g=Ot("div","row",f);Ot("div","lbl",g,"Rival HQ"),this.rivalRigs=Ot("div","lbl",g,"Rigs 0/6");let x=Ot("div","hqbar",f);this.hqFill=Ot("div","",x),this.sound=Ot("div","glass sound",this.root),this.toast=Ot("div","glass toast hidden",this.root),this.buy=Ot("div","glass buy",this.root),this.buyHead=Ot("div","lbl head",this.buy),this.cardsBox=Ot("div","cards",this.buy),ii.forEach((v,P)=>{let T=Ot("div","card",this.cardsBox),A=Ot("div","pic",T),C=Ot("img","",A);C.src=n[v],C.alt="",Ot("div","nm",T,P+1+"&nbsp;&nbsp;"+_e[v].name);let E=Ot("div","cost",T,'<i class="diamond sm"></i>'+_e[v].cost.toLocaleString());this.cards.push({root:T,cost:E})}),this.buyInfo=Ot("div","info",this.buy),this.carry=Ot("div","glass carry hidden",this.root),this.carryTitle=Ot("div","title",this.carry);let m=Ot("div","chips",this.carry);ma.forEach(v=>{let P=Ot("div","chip",m),T=Ot("div","nm",P,mn[v].name),A=Ot("div","cost",P,'<i class="diamond sm"></i>'+mn[v].cost.toLocaleString());this.chips.push({root:P,nm:T,cost:A})});let p=Ot("div","glass minimap",this.root);this.mm=Ot("canvas","",p);let _=Math.min(2,window.devicePixelRatio||1);this.mm.width=zn*_,this.mm.height=wi*_,this.mm.style.width=zn+"px",this.mm.style.height=wi+"px",this.mmCtx=this.mm.getContext("2d"),this.mmCtx?.scale(_,_),this.mmBg=n_(e,_),this.dot=e_(),this.pause=Ot("div","pause hidden",this.root);let y=Ot("div","glass box",this.pause);y.innerHTML="<b>PAUSED</b>Esc to resume &nbsp;\xB7&nbsp; Q to quit to title<br>Left click (or J) fire, aim with mouse<br>M sound &nbsp;\xB7&nbsp; N music &nbsp;\xB7&nbsp; F low effects"+Wh(),this.syncVolume=Xh(y,s)}root;ore;cells=[];hull;rigsLbl;hexes=[];status;rivalRigs;hqFill;sound;toast;buy;buyHead;cardsBox;cards=[];buyInfo;carry;carryTitle;chips=[];mm;mmCtx;mmBg;dot;pause;cache=new Map;syncVolume=()=>{};syncMusic(){this.syncVolume()}set(t,e,n){this.cache.get(t)!==e&&(this.cache.set(t,e),n())}cls(t,e,n){this.set(e,n,()=>t.className=n)}update(t,e){let{state:n}=t,s=n.crafts[0];this.set("ore",String(n.ore[0]),()=>this.ore.textContent=n.ore[0].toLocaleString());let r=Math.max(0,s.power)/Bt.maxPower,o=Math.ceil(r*10);this.cells.forEach((T,A)=>this.cls(T,"cell"+A,A<o?r<.25?"low":"on":""));let a=Math.max(0,Math.round(s.hp/Bt.hp*100));this.set("hull",String(a),()=>{this.hull.textContent=a+"%",this.hull.style.color=a<30?"var(--bad)":""});let l=Lr(n,0),c=Lr(n,1);this.set("rigs",l+"/"+c,()=>{this.rigsLbl.textContent="Rigs "+l+"/6",this.rivalRigs.textContent="Rigs "+c+"/6"}),this.hexes.forEach((T,A)=>this.cls(T,"hex"+A,A<l?"b":A>=6-c?"r":""));let h=ff(n,s),u=s.respawn>0?"Rebuilding "+Math.ceil(s.respawn/20)+"s":h?"Repair paused":s.mode==="fly"?s.carrying!==null?"Hauling":"Flying":"Walker";this.set("status",u,()=>{this.status.textContent=u,this.status.style.color=s.respawn>0?"var(--bad)":h?"var(--ore)":""});let d=n.structures.find(T=>T.kind==="hq"&&T.side===1),f=d?Math.max(0,d.hp)/Ns:0;this.set("hq",f.toFixed(3),()=>this.hqFill.style.width=(f*100).toFixed(1)+"%"),this.set("sound",String(e.soundOn)+e.musicOn,()=>this.sound.textContent=(e.soundOn?"Sound on (M)":"Sound off (M)")+"  \xB7  "+(e.musicOn?"Music on (N)":"Music off (N)")),this.set("toast",e.toastOn?e.toast:"",()=>{this.toast.textContent=e.toast,this.toast.classList.toggle("hidden",!e.toastOn)});let g=n.jobs.filter(T=>T.side===0),x=n.units.filter(T=>T.side===0&&T.state==="waiting").length,m=[];g.length&&m.push("Building: "+g.map(T=>_e[T.type].name+" "+Math.ceil(T.ticksLeft/20)+"s").join(", "));let p=Dr(n,s);p?m.push("<b>E</b>  pick up "+_e[p.type].name):x&&m.push("Ready to pick up: "+x+" (fly over, E)");let _=s.carrying===null?void 0:n.units.find(T=>T.id===s.carrying),y=e.buyOpen&&!_;this.set("buyHead",y?"open":_?"carry":"closed",()=>{this.buyHead.textContent=y?"Buy units  \xB7  press 1-4  \xB7  B to close":_?"B  Buy units (drop the unit first)":"B  Buy units",this.buyHead.className=y?"lbl head":"head",this.cardsBox.classList.toggle("hidden",!y)}),y&&ii.forEach((T,A)=>this.cls(this.cards[A].root,"card"+A,n.ore[0]>=_e[T].cost?"card":"card poor"));let v=m.join("<br>");this.set("buyInfo",v,()=>{this.buyInfo.innerHTML=v,this.buyInfo.classList.toggle("hidden",!v)}),this.set("carry",_?_.type+(_.order??""):"",()=>{if(this.carry.classList.toggle("hidden",!_),!_)return;let T=wr(_.type);ma.forEach((A,C)=>{let E=this.chips[C],b=T.indexOf(A);E.root.style.display=b<0?"none":"",E.root.style.order=String(b),b>=0&&(E.nm.innerHTML=b+1+"&nbsp;&nbsp;"+mn[A].name)}),this.carryTitle.textContent="Carrying "+_e[_.type].name+(_.order?"  \xB7  order: "+mn[_.order].name+"  \xB7  E to drop":"  \xB7  pick an order (1-4), then E to drop")}),_&&ma.forEach((T,A)=>this.cls(this.chips[A].root,"chip"+A,"chip"+(_.order===T?" sel":"")+(n.ore[0]<mn[T].cost?" poor":"")));let P=window.innerWidth>1180;this.set("carryPos",String(P)+y,()=>{this.carry.style.bottom=P?"16px":16+this.buy.offsetHeight+12+"px"}),this.set("pause",String(e.paused),()=>{this.pause.classList.toggle("hidden",!e.paused),e.paused&&this.syncVolume()}),this.drawMinimap(t,e)}drawMinimap(t,e){let n=this.mmCtx;if(!n)return;let{state:s,map:r}=t,o=zn/(r.w*1e3);n.clearRect(0,0,zn,wi),n.drawImage(this.mmBg,0,0,zn,wi);for(let c of s.units)c.state==="active"&&(n.fillStyle=c.side===0?"#3d8bff":"#ff3b30",n.fillRect(c.x*o-1.5,c.y*o-1.5,3,3));for(let c of s.structures){let h=c.x*o,u=c.y*o,d=c.kind==="hq"?6:4.5,f=c.side===0?"#3d8bff":c.side===1?"#ff3b30":"#c8c4cf";n.globalCompositeOperation="lighter",n.globalAlpha=.55,n.drawImage(this.dot,h-d*3,u-d*3,d*6,d*6),n.globalAlpha=1,n.globalCompositeOperation="source-over",n.fillStyle="rgba(11,11,18,0.7)",n.beginPath(),n.arc(h,u,d+1.5,0,Math.PI*2),n.fill(),n.fillStyle=f,n.beginPath(),n.arc(h,u,d,0,Math.PI*2),n.fill()}for(let c of s.crafts){if(c.respawn>0)continue;let h=c.x*o,u=c.y*o;n.globalCompositeOperation="lighter",n.drawImage(this.dot,h-9,u-9,18,18),n.globalCompositeOperation="source-over",n.fillStyle=c.side===0?"#ffffff":"#ffb0a8",n.beginPath(),n.arc(h,u,c.side===0?3.2:2.4,0,Math.PI*2),n.fill()}let a=zn/r.w,l=e.view;n.save(),n.beginPath(),n.rect(0,0,zn,wi),n.clip(),n.strokeStyle="rgba(255,255,255,0.75)",n.lineWidth=1.5,n.beginPath();for(let c=0;c<4;c++)n.lineTo((l[c*2]??0)*a,(l[c*2+1]??0)*a);n.closePath(),n.stroke(),n.restore()}destroy(){this.root.remove()}};function e_(){let i=document.createElement("canvas");i.width=i.height=32;let t=i.getContext("2d");if(t){let e=t.createRadialGradient(16,16,0,16,16,16);e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.4,"rgba(255,255,255,0.3)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32)}return i}function n_(i,t){let e=document.createElement("canvas");e.width=zn*t,e.height=wi*t;let n=e.getContext("2d");if(!n)return e;n.scale(t,t),n.fillStyle="#2f2e38",n.fillRect(0,0,zn,wi);let s=zn/i.w,r=wi/i.h;for(let o=0;o<i.h;o++)for(let a=0;a<i.w;a++){let l=i.tiles[o*i.w+a];n.fillStyle=l===2?"#6a6676":l===1?"#1c1b22":l===3?"#ff5a1f":(a*7+o*13)%5===0?"#36353f":"#33323c",l===3&&(n.shadowColor="#ff5a1f",n.shadowBlur=6),n.fillRect(a*s,o*r,s+.5,r+.5),n.shadowBlur=0}return e}var mf=`
:root {
  --blue: #3d8bff; --blue-hi: #9cc7ff; --red: #ff3b30; --red-hi: #ffa49c; --neutral: #c8c4cf; --ore: #ffcf5a;
  --text: #f2efe9; --dim: #a7a3b0; --bad: #ff8a7a;
  --font: system-ui, -apple-system, "Segoe UI", sans-serif;
}
#ui { position: fixed; inset: 0; pointer-events: none; font-family: var(--font); color: var(--text); user-select: none; }
#ui * { box-sizing: border-box; }
#ui .layer { position: absolute; inset: 0; }
#ui .hidden { display: none !important; }
.reticle { position: fixed; left: 0; top: 0; width: 0; height: 0; z-index: 50; pointer-events: none; --rc: rgba(220,236,255,0.85); }
.reticle i { position: absolute; background: var(--rc); box-shadow: 0 0 4px rgba(0,0,0,0.6); border-radius: 1px; transition: transform 0.08s; }
.reticle i:nth-child(1), .reticle i:nth-child(2) { width: 7px; height: 2px; top: -1px; }
.reticle i:nth-child(3), .reticle i:nth-child(4) { width: 2px; height: 7px; left: -1px; }
.reticle i:nth-child(1) { left: -13px; } .reticle i:nth-child(2) { left: 6px; }
.reticle i:nth-child(3) { top: -13px; } .reticle i:nth-child(4) { top: 6px; }
.reticle b { position: absolute; left: -2px; top: -2px; width: 4px; height: 4px; border-radius: 50%; background: var(--rc); box-shadow: 0 0 4px rgba(0,0,0,0.6); }
.reticle.hot { --rc: #ff8a6a; }
.reticle.hot i:nth-child(1) { transform: translateX(3px); } .reticle.hot i:nth-child(2) { transform: translateX(-3px); }
.reticle.hot i:nth-child(3) { transform: translateY(3px); } .reticle.hot i:nth-child(4) { transform: translateY(-3px); }
.reticle.firing b { background: var(--ore); box-shadow: 0 0 6px var(--ore); }
.glass {
  background: linear-gradient(180deg, rgba(40,42,54,0.9), rgba(18,18,26,0.92));
  border: 1px solid rgba(255,255,255,0.14); border-radius: 10px;
  box-shadow: 0 6px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.07);
  backdrop-filter: blur(4px);
}
.vignette { position: absolute; inset: 0; background: radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%); }
.hurt { position: fixed; inset: 0; opacity: 0; pointer-events: none; z-index: 40; background: radial-gradient(ellipse at center, rgba(255,40,20,0) 50%, rgba(255,40,20,0.35) 80%, rgba(200,10,0,0.7) 100%); }
.lbl { font-size: 11px; font-weight: 600; letter-spacing: 1px; color: var(--dim); text-transform: uppercase; }
.val { font-size: 16px; font-weight: 600; }
.top-left { position: absolute; left: 16px; top: 16px; height: 58px; display: flex; align-items: center; gap: 22px; padding: 0 18px 0 14px; }
.top-left .grp { display: flex; flex-direction: column; gap: 6px; }
.ore { display: flex; align-items: center; gap: 10px; font-size: 24px; font-weight: 600; min-width: 96px; }
.diamond { width: 18px; height: 28px; background: linear-gradient(135deg, #fff1c0 0%, var(--ore) 45%, #d99a2a 100%); clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); filter: drop-shadow(0 0 6px rgba(255,207,90,0.9)); }
.diamond.sm { width: 9px; height: 13px; display: inline-block; vertical-align: -1px; margin-right: 5px; filter: drop-shadow(0 0 3px rgba(255,207,90,0.8)); }
.cells { display: flex; gap: 3px; }
.cells i { width: 10px; height: 16px; background: #2c2b36; transform: skewX(-24deg); border-radius: 1px; }
.cells i.on { background: #6fe39a; box-shadow: 0 0 8px rgba(111,227,154,0.8); }
.cells i.low { background: #ff6a4a; box-shadow: 0 0 8px rgba(255,106,74,0.9); }
.hexes { display: flex; gap: 5px; }
.hexes i { width: 18px; height: 16px; background: #3d3c47; clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); }
.hexes i.b { background: linear-gradient(160deg, var(--blue-hi), var(--blue) 55%, #2a62c0); filter: drop-shadow(0 0 5px rgba(61,139,255,0.9)); }
.hexes i.r { background: linear-gradient(160deg, var(--red-hi), var(--red) 55%, #b8261e); filter: drop-shadow(0 0 5px rgba(255,59,48,0.9)); }
.top-right { position: absolute; right: 16px; top: 16px; width: 290px; height: 58px; padding: 12px 18px; }
.top-right .row { display: flex; justify-content: space-between; }
.hqbar { margin-top: 9px; height: 10px; background: #2c2b36; border-radius: 3px; overflow: hidden; }
.hqbar div { height: 100%; background: linear-gradient(90deg, #ff7a5a, var(--red)); box-shadow: 0 0 12px rgba(255,59,48,0.9); transition: width 0.2s; }
.sound { position: absolute; right: 18px; top: 82px; font-size: 12px; color: var(--dim); padding: 5px 10px; }
.toast { position: absolute; left: 50%; top: 86px; transform: translateX(-50%); padding: 9px 22px; font-size: 15px; font-weight: 600; color: var(--ore); white-space: nowrap; }
.buy { position: absolute; left: 16px; bottom: 16px; padding: 10px 14px; font-size: 14px; line-height: 1.5; }
.buy .head { margin-bottom: 8px; }
.cards { display: flex; gap: 8px; }
.card { width: 112px; padding: 4px 8px 8px; border-radius: 8px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06); position: relative; }
.card .pic { height: 64px; display: flex; align-items: center; justify-content: center; background: radial-gradient(ellipse at center, rgba(61,139,255,0.35), rgba(61,139,255,0) 70%); }
.card .pic img { width: 96px; height: 67px; }
.card .nm { font-size: 13px; font-weight: 600; margin-top: 2px; white-space: nowrap; }
.card .cost { font-size: 13px; font-weight: 600; color: var(--ore); }
.card.poor { opacity: 0.55; }
.card.poor .cost { color: var(--bad); }
.buy .info { margin-top: 6px; color: var(--text); font-size: 13px; }
.carry { position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%); padding: 10px 16px 14px; text-align: center; }
.carry .title { font-size: 14px; margin-bottom: 10px; white-space: nowrap; }
.chips { display: flex; gap: 8px; justify-content: center; }
.chip { padding: 6px 12px 7px; border-radius: 7px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12); text-align: left; min-width: 82px; }
.chip .nm { font-size: 14px; font-weight: 600; white-space: nowrap; }
.chip .cost { font-size: 12px; font-weight: 600; color: var(--ore); margin-top: 3px; }
.chip.sel { background: rgba(61,139,255,0.18); border: 2px solid var(--blue); box-shadow: 0 0 14px rgba(61,139,255,0.45); }
.chip.poor .cost { color: var(--bad); }
.minimap { position: absolute; right: 16px; bottom: 16px; padding: 12px; }
.minimap canvas { display: block; border-radius: 4px; }
.pause { position: absolute; inset: 0; background: rgba(0,0,0,0.55); display: flex; align-items: center; justify-content: center; pointer-events: auto; }
.pause .box { padding: 28px 44px; text-align: center; font-size: 15px; color: var(--dim); }
.pause .box b { display: block; font-size: 28px; color: var(--text); margin-bottom: 14px; letter-spacing: 3px; }
.menu { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; }
.logo { font-family: "Avenir Next", Futura, "Century Gothic", "Trebuchet MS", var(--font); font-style: italic; font-size: clamp(56px, 10vw, 116px); font-weight: 800; letter-spacing: 5px; line-height: 1.05; padding: 0 0.14em; background: linear-gradient(180deg, #fff6d8 0%, #ffd56a 42%, #f29a2e 78%, #d8691a 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 0 10px rgba(255,180,70,0.55)) drop-shadow(0 0 28px rgba(255,140,40,0.35)); }
.mark { width: clamp(90px, 11vw, 140px); height: auto; margin-bottom: 6px; filter: drop-shadow(0 0 10px rgba(255,180,70,0.7)); }
.logo.lost { background: linear-gradient(180deg, #ffd8d0 0%, #ff5a46 50%, #a8201a 100%); -webkit-background-clip: text; background-clip: text; filter: drop-shadow(0 0 24px rgba(255,70,50,0.55)); }
.tagline { font-family: "Avenir Next", Futura, "Century Gothic", var(--font); font-weight: 500; font-size: 22px; letter-spacing: 0.5px; color: #e2dde8; margin: 10px 0 34px; text-shadow: 0 2px 8px rgba(0,0,0,0.6); }
.btns { display: flex; flex-direction: column; gap: 12px; pointer-events: auto; }
.btns.row { flex-direction: row; }
.btn { width: 300px; height: 48px; border-radius: 8px; font: 600 18px var(--font); color: var(--text); cursor: pointer; background: linear-gradient(180deg, rgba(46,48,62,0.94), rgba(22,22,30,0.94)); border: 1px solid rgba(255,255,255,0.16); box-shadow: inset 0 1px 0 rgba(255,255,255,0.08); }
.btns.row .btn { width: 220px; }
.btn:hover { border-color: rgba(255,255,255,0.35); background: linear-gradient(180deg, rgba(58,60,78,0.94), rgba(28,28,38,0.94)); }
.btn.primary { border: 2px solid #f2b440; box-shadow: 0 0 18px rgba(255,180,60,0.4), inset 0 1px 0 rgba(255,255,255,0.08); }
.keys { position: absolute; left: 50%; bottom: 20px; transform: translateX(-50%); padding: 10px 14px; font-size: 12.5px; color: #d8d4de; white-space: nowrap; max-width: calc(100vw - 32px); overflow: hidden; text-overflow: ellipsis; }
.keys span { margin: 0 7px; }
.keys b { color: var(--text); font-weight: 600; margin-right: 5px; }
.help { position: absolute; inset: 0; background: rgba(0,0,0,0.55); display: flex; align-items: center; justify-content: center; pointer-events: auto; }
.help .box { width: min(640px, calc(100vw - 40px)); padding: 24px 28px; }
.help h3 { margin: 0 0 10px; font-size: 13px; letter-spacing: 2px; color: var(--ore); }
.help p { margin: 0 0 18px; font-size: 15px; line-height: 1.6; }
.help .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 20px; margin-bottom: 18px; font-size: 14px; color: #c9c5d2; }
.kbd { display: inline-block; padding: 2px 8px; margin-right: 8px; border-radius: 5px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18); color: var(--text); font-weight: 600; font-size: 13px; }
.help .close { text-align: center; font-size: 13px; color: var(--dim); }
.help p.credits { font-size: 14px; color: #c9c5d2; margin-bottom: 14px; }
.vol { display: flex; align-items: center; justify-content: center; gap: 12px; margin: 4px 0 16px; font-size: 14px; color: #c9c5d2; pointer-events: auto; }
.pause .vol { margin: 16px 0 0; }
.vol span { font-weight: 600; color: var(--text); }
.vol input { width: 180px; accent-color: var(--ore); cursor: pointer; }
.vol em { font-style: normal; min-width: 76px; text-align: left; color: var(--dim); }
.stats { display: flex; gap: 0; padding: 14px 6px; margin-bottom: 26px; }
.stats div { width: 140px; text-align: center; }
.stats .v { font-size: 22px; font-weight: 600; margin-top: 6px; }
.sub { font-size: 20px; color: #d8d4de; margin: 12px 0 24px; }
`;var Hs={value:1};function gf(i,t){let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d");n&&t(n,i);let s=new dn(e);return s.colorSpace=fe,s}function Va(){return gf(64,(i,t)=>{let e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.8)"),e.addColorStop(.45,"rgba(255,255,255,0.25)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)})}function xf(){return gf(64,(i,t)=>{let e=t/2;i.filter="blur(2px)",i.fillStyle="rgba(255,255,255,0.9)",i.beginPath();let n=7;for(let s=0;s<n;s++){let r=s/n*Math.PI*2,o=e*(.62+.18*Math.sin(s*2.7+1));i.lineTo(e+Math.cos(r)*o,e+Math.sin(r)*o)}i.closePath(),i.fill(),i.filter="none",i.globalCompositeOperation="destination-out",i.fillStyle="rgba(0,0,0,0.25)",i.beginPath(),i.moveTo(e,e),i.lineTo(e+e*.7,e+e*.2),i.lineTo(e+e*.2,e+e*.7),i.closePath(),i.fill()})}var i_=`
attribute vec3 offset;
attribute float size;
attribute float rot;
attribute vec4 tint;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  vUv = uv;
  vTint = tint;
  vec4 mv = modelViewMatrix * vec4(offset, 1.0);
  float c = cos(rot);
  float s = sin(rot);
  vec2 p = vec2(c * position.x - s * position.y, s * position.x + c * position.y);
  mv.xy += p * size;
  gl_Position = projectionMatrix * mv;
}`,s_=`
uniform sampler2D map;
uniform float uBoost;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  vec4 t = texture2D(map, vUv);
  gl_FragColor = vec4(t.rgb * vTint.rgb * vTint.a * t.a * uBoost, 1.0);
  #include <colorspace_fragment>
}`,r_=`
uniform sampler2D map;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  vec4 t = texture2D(map, vUv);
  float a = t.a * vTint.a;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vTint.rgb * mix(0.8, 1.0, t.r), a);
  #include <colorspace_fragment>
}`,Wi=class{mesh;cap;geo;aOff;aSize;aRot;aTint;px;vel;age;life;sz;col;phys;live=0;limit;attrs;imm=0;immCap;immData;tmpC=new pt;constructor(t,e,n,s=256){this.cap=t,this.limit=t,this.immCap=s;let r=t+s,o=new un(1,1);this.geo=new Is,this.geo.index=o.index,this.geo.setAttribute("position",o.getAttribute("position")),this.geo.setAttribute("uv",o.getAttribute("uv")),this.aOff=new Ae(new Float32Array(r*3),3).setUsage(Le),this.aSize=new Ae(new Float32Array(r),1).setUsage(Le),this.aRot=new Ae(new Float32Array(r),1).setUsage(Le),this.aTint=new Ae(new Float32Array(r*4),4).setUsage(Le),this.geo.setAttribute("offset",this.aOff),this.geo.setAttribute("size",this.aSize),this.geo.setAttribute("rot",this.aRot),this.geo.setAttribute("tint",this.aTint),this.attrs=[this.aOff,this.aSize,this.aRot,this.aTint],this.geo.instanceCount=0;let a=new he({uniforms:{map:{value:e},uBoost:Hs},vertexShader:i_,fragmentShader:n?s_:r_,transparent:!0,depthWrite:!1,blending:n?hn:gi});this.mesh=new $t(this.geo,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?5:4,this.px=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.age=new Float32Array(t),this.life=new Float32Array(t),this.sz=new Float32Array(t*3),this.col=new Float32Array(t*4),this.phys=new Float32Array(t*2),this.immData=new Float32Array(s*8)}emit(t,e,n,s){if(this.live>=this.limit)return;let r=this.live++;this.px[r*3]=t,this.px[r*3+1]=e,this.px[r*3+2]=n,this.vel[r*3]=s.vx??0,this.vel[r*3+1]=s.vy??0,this.vel[r*3+2]=s.vz??0,this.age[r]=-(s.delay??0),this.life[r]=s.life,this.sz[r*3]=s.s0,this.sz[r*3+1]=s.s1,this.sz[r*3+2]=s.spin??0,this.tmpC.setHex(s.color),this.col[r*4]=this.tmpC.r,this.col[r*4+1]=this.tmpC.g,this.col[r*4+2]=this.tmpC.b,this.col[r*4+3]=s.alpha??1,this.phys[r*2]=s.grav??0,this.phys[r*2+1]=s.drag??0}draw(t,e,n,s,r,o){if(this.imm>=this.immCap)return;let a=this.immData,l=this.imm++*8;this.tmpC.setHex(r),a[l]=t,a[l+1]=e,a[l+2]=n,a[l+3]=s,a[l+4]=this.tmpC.r,a[l+5]=this.tmpC.g,a[l+6]=this.tmpC.b,a[l+7]=o}clear(){this.live=0,this.imm=0}get alive(){return this.live}update(t){let e=0,n=this.aOff.array,s=this.aSize.array,r=this.aRot.array,o=this.aTint.array,a=0;for(let c=0;c<this.live;c++){let h=(this.age[c]??0)+t,u=this.life[c]??1;if(!(h>=u)){if(e!==c&&(this.px.copyWithin(e*3,c*3,c*3+3),this.vel.copyWithin(e*3,c*3,c*3+3),this.sz.copyWithin(e*3,c*3,c*3+3),this.col.copyWithin(e*4,c*4,c*4+4),this.phys.copyWithin(e*2,c*2,c*2+2),this.life[e]=u),this.age[e]=h,h>=0){let d=this.phys[e*2+1]??0,f=d>0?Math.max(0,1-d*t):1,g=(this.vel[e*3]??0)*f,x=(this.vel[e*3+1]??0)*f-(this.phys[e*2]??0)*t,m=(this.vel[e*3+2]??0)*f,p=(this.px[e*3]??0)+g*t,_=(this.px[e*3+1]??0)+x*t,y=(this.px[e*3+2]??0)+m*t;_<.02&&(_=.02,g*=.5,m*=.5,x=0),this.vel[e*3]=g,this.vel[e*3+1]=x,this.vel[e*3+2]=m,this.px[e*3]=p,this.px[e*3+1]=_,this.px[e*3+2]=y;let v=h/u,P=1-(1-v)*(1-v),T=v<.12?.35+v/.12*.65:1-(v-.12)/.88;n[a*3]=p,n[a*3+1]=_,n[a*3+2]=y,s[a]=(this.sz[e*3]??1)+((this.sz[e*3+1]??1)-(this.sz[e*3]??1))*P,r[a]=(this.sz[e*3+2]??0)*h+e,o[a*4]=this.col[e*4]??1,o[a*4+1]=this.col[e*4+1]??1,o[a*4+2]=this.col[e*4+2]??1,o[a*4+3]=(this.col[e*4+3]??1)*T,a++}e++}}this.live=e;let l=this.immData;for(let c=0;c<this.imm;c++){let h=c*8;n[a*3]=l[h]??0,n[a*3+1]=l[h+1]??0,n[a*3+2]=l[h+2]??0,s[a]=l[h+3]??1,r[a]=0,o[a*4]=l[h+4]??1,o[a*4+1]=l[h+5]??1,o[a*4+2]=l[h+6]??1,o[a*4+3]=l[h+7]??1,a++}this.imm=0,this.geo.instanceCount=a;for(let c of this.attrs)c.clearUpdateRanges(),c.addUpdateRange(0,a*c.itemSize),c.needsUpdate=!0}},o_=`
attribute vec3 aStart;
attribute vec3 aEnd;
attribute float aWidth;
attribute vec4 aTint;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  vTint = aTint;
  vec4 va = modelViewMatrix * vec4(aStart, 1.0);
  vec4 vb = modelViewMatrix * vec4(aEnd, 1.0);
  vec3 dir = (vb.xyz - va.xyz) + vec3(1e-5, 0.0, 0.0);
  dir /= max(length(dir), 1e-5);
  vec4 p = mix(va, vb, position.x);
  // Widen the beam across the screen: perpendicular to the beam and to the view ray.
  vec3 view = -p.xyz / max(length(p.xyz), 1e-5);
  vec3 side = cross(dir, view) + vec3(0.0, 1e-5, 0.0);
  side /= max(length(side), 1e-5);
  p.xyz += side * position.y * aWidth;
  vUv = vec2(position.x, position.y * 0.5 + 0.5);
  gl_Position = projectionMatrix * p;
}`,a_=`
uniform float uBoost;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  // With multisampling, varyings are extrapolated at samples just outside the quad,
  // so d can exceed 1. pow() of a negative base is NaN, and bloom would smear one
  // NaN pixel into a black block, so clamp first.
  float e = clamp(1.0 - abs(vUv.y - 0.5) * 2.0, 0.0, 1.0);
  float glow = pow(e, 2.2);
  float core = pow(e, 10.0);
  float u = clamp(vUv.x, 0.0, 1.0);
  float ends = smoothstep(0.0, 0.06, u) * smoothstep(1.0, 0.94, u);
  vec3 c = vTint.rgb * glow + vec3(1.0, 0.97, 0.88) * core * 1.2;
  gl_FragColor = vec4(c * vTint.a * ends * uBoost, 1.0);
  #include <colorspace_fragment>
}`,Oa=class{constructor(t){this.cap=t;this.geo=new Is,this.geo.setAttribute("position",new oe(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),this.geo.setIndex([0,1,2,0,2,3]),this.aS=new Ae(new Float32Array(t*3),3).setUsage(Le),this.aE=new Ae(new Float32Array(t*3),3).setUsage(Le),this.aW=new Ae(new Float32Array(t),1).setUsage(Le),this.aT=new Ae(new Float32Array(t*4),4).setUsage(Le),this.geo.setAttribute("aStart",this.aS),this.geo.setAttribute("aEnd",this.aE),this.geo.setAttribute("aWidth",this.aW),this.geo.setAttribute("aTint",this.aT),this.attrs=[this.aS,this.aE,this.aW,this.aT],this.geo.instanceCount=0;let e=new he({uniforms:{uBoost:Hs},vertexShader:o_,fragmentShader:a_,transparent:!0,depthWrite:!1,blending:hn,side:ze});this.mesh=new $t(this.geo,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}mesh;geo;aS;aE;aW;aT;attrs;n=0;c=new pt;add(t,e,n,s,r,o,a,l,c){this.c.setHex(l),this.addRGB(t,e,n,s,r,o,a,this.c.r,this.c.g,this.c.b,c)}addRGB(t,e,n,s,r,o,a,l,c,h,u){if(this.n>=this.cap)return;let d=this.n++,f=this.aS.array,g=this.aE.array;f[d*3]=t,f[d*3+1]=e,f[d*3+2]=n,g[d*3]=s,g[d*3+1]=r,g[d*3+2]=o,this.aW.array[d]=a;let x=this.aT.array;x[d*4]=l,x[d*4+1]=c,x[d*4+2]=h,x[d*4+3]=u}flush(){this.geo.instanceCount=this.n;for(let t of this.attrs)t.clearUpdateRanges(),t.addUpdateRange(0,Math.max(1,this.n)*t.itemSize),t.needsUpdate=!0;this.n=0}},l_=`
attribute vec3 aPos;
attribute vec4 aRect;
attribute vec4 aTint;
varying vec4 vTint;
void main() {
  vTint = aTint;
  vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
  mv.xy += aRect.xy + position.xy * aRect.zw;
  gl_Position = projectionMatrix * mv;
}`,c_=`
varying vec4 vTint;
void main() {
  gl_FragColor = vTint;
  #include <colorspace_fragment>
}`,ka=class{constructor(t){this.cap=t;this.geo=new Is,this.geo.setAttribute("position",new oe(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),this.geo.setIndex([0,1,2,0,2,3]),this.aP=new Ae(new Float32Array(t*3),3).setUsage(Le),this.aR=new Ae(new Float32Array(t*4),4).setUsage(Le),this.aT=new Ae(new Float32Array(t*4),4).setUsage(Le),this.geo.setAttribute("aPos",this.aP),this.geo.setAttribute("aRect",this.aR),this.geo.setAttribute("aTint",this.aT),this.attrs=[this.aP,this.aR,this.aT];let e=new he({vertexShader:l_,fragmentShader:c_,transparent:!0,depthTest:!1,depthWrite:!1});this.mesh=new $t(this.geo,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10}mesh;geo;aP;aR;aT;attrs;n=0;c=new pt;add(t,e,n,s,r,o,a,l,c=1){if(this.n>=this.cap)return;let h=this.n++,u=this.aP.array,d=this.aR.array;u[h*3]=t,u[h*3+1]=e,u[h*3+2]=n,d[h*4]=s,d[h*4+1]=r,d[h*4+2]=o,d[h*4+3]=a,this.c.setHex(l);let f=this.aT.array;f[h*4]=this.c.r,f[h*4+1]=this.c.g,f[h*4+2]=this.c.b,f[h*4+3]=c}bar(t,e,n,s,r,o){this.add(t,e,n,-s/2-.03,-.03,s+.06,.09+.06,723730,.85),this.add(t,e,n,-s/2,0,s*Math.max(0,Math.min(1,r)),.09,o,1)}flush(){this.geo.instanceCount=this.n;for(let t of this.attrs)t.clearUpdateRanges(),t.addUpdateRange(0,Math.max(1,this.n)*t.itemSize),t.needsUpdate=!0;this.n=0}},Ha=class{constructor(t){this.cap=t;this.limit=t,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.a=new Float32Array(t*4),this.c=new Float32Array(t*3)}p;v;a;c;n=0;limit;tmp=new pt;emit(t,e,n,s,r,o,a,l,c,h=.07){if(this.n>=this.limit)return;let u=this.n++;this.p[u*3]=t,this.p[u*3+1]=e,this.p[u*3+2]=n,this.v[u*3]=s,this.v[u*3+1]=r,this.v[u*3+2]=o,this.a[u*4]=0,this.a[u*4+1]=a,this.a[u*4+2]=c,this.a[u*4+3]=h,this.tmp.setHex(l),this.c[u*3]=this.tmp.r,this.c[u*3+1]=this.tmp.g,this.c[u*3+2]=this.tmp.b}burst(t,e,n,s,r,o,a,l,c=.4){for(let h=0;h<s;h++){let u=Math.random()*Math.PI*2,d=r*(.45+Math.random()*.75);this.emit(t,e,n,Math.cos(u)*d,o*(.3+Math.random()),Math.sin(u)*d,c*(.6+Math.random()*.6),a,l)}}clear(){this.n=0}get alive(){return this.n}update(t,e){let n=0,{p:s,v:r,a:o,c:a}=this;for(let l=0;l<this.n;l++){let c=(o[l*4]??0)+t,h=o[l*4+1]??1;if(c>=h)continue;n!==l&&(s.copyWithin(n*3,l*3,l*3+3),r.copyWithin(n*3,l*3,l*3+3),o.copyWithin(n*4,l*4,l*4+4),a.copyWithin(n*3,l*3,l*3+3)),o[n*4]=c;let u=Math.max(0,1-1.6*t),d=(r[n*3]??0)*u,f=(r[n*3+1]??0)*u-11*t,g=(r[n*3+2]??0)*u,x=(s[n*3]??0)+d*t,m=(s[n*3+1]??0)+f*t,p=(s[n*3+2]??0)+g*t,_=o[n*4+2]??0;m<_&&(m=_,f=Math.abs(f)*.3,d*=.55,g*=.55),r[n*3]=d,r[n*3+1]=f,r[n*3+2]=g,s[n*3]=x,s[n*3+1]=m,s[n*3+2]=p;let y=c/h,v=1-y*y,P=.028,T=d*P,A=f*P,C=g*P,E=Math.hypot(T,A,C);if(E<.05){let B=E>1e-4?.05/E:0;T*=B,A*=B,C=E>1e-4?C*B:.05}let b=Math.max(0,1-y*2.2),D=(a[n*3]??1)+(1-(a[n*3]??1))*b,k=(a[n*3+1]??1)+(1-(a[n*3+1]??1))*b,F=(a[n*3+2]??1)+(1-(a[n*3+2]??1))*b;x-=T*.5,m-=A*.5,p-=C*.5,e.addRGB(x-T,m-A,p-C,x+T,m+A,p+C,(o[n*4+3]??.07)*(.6+.4*v),D,k,F,v),n++}this.n=n}},za=class{constructor(t,e,n,s=!1){this.cap=t;this.glow=e;this.smoke=n;this.cubes=s;this.limit=t;let r;if(s)r=new Sn(1,1,1);else{r=new On(1,0);let a=r.getAttribute("position");for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getY(l),u=a.getZ(l),d=.75+.35*Math.abs(Math.sin(c*3.1+h*1.7+u*2.3));a.setXYZ(l,c*d,h*d*.7,u*d)}r.computeVertexNormals()}let o=new Pe({flatShading:!0,roughness:.75,metalness:.2});this.mesh=new Tn(r,o,t),this.mesh.setColorAt(0,this.col),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.instanceMatrix.setUsage(Le),this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.r=new Float32Array(t*6),this.s=new Float32Array(t*3),this.a=new Float32Array(t*5),this.cols=new Float32Array(t*3)}mesh;p;v;r;s;a;n=0;limit;m4=new jt;q=new Ve;e=new je;pos=new R;sc=new R;col=new pt;cols;emit(t,e,n,s,r,o,a,l,c,h){if(this.n>=this.limit)return;let u=this.n++;this.p[u*3]=t,this.p[u*3+1]=e,this.p[u*3+2]=n,this.v[u*3]=s,this.v[u*3+1]=r,this.v[u*3+2]=o;for(let d=0;d<3;d++)this.r[u*6+d]=Math.random()*6.28,this.r[u*6+3+d]=(Math.random()-.5)*16;if(this.cubes){let d=a*(.8+Math.random()*.4);this.s[u*3]=this.s[u*3+1]=this.s[u*3+2]=d}else this.s[u*3]=a*(.7+Math.random()*.6),this.s[u*3+1]=a*(.6+Math.random()*.5),this.s[u*3+2]=a*(.7+Math.random()*.6);this.a[u*5]=0,this.a[u*5+1]=1.6+Math.random()*1.1,this.a[u*5+2]=c,this.a[u*5+3]=h,this.a[u*5+4]=0,this.col.setHex(l),this.cols[u*3]=this.col.r,this.cols[u*3+1]=this.col.g,this.cols[u*3+2]=this.col.b}clear(){this.n=0,this.mesh.count=0}get alive(){return this.n}update(t){let{p:e,v:n,r:s,s:r,a:o,cols:a}=this,l=0;for(let h=0;h<this.n;h++){let u=(o[h*5]??0)+t,d=o[h*5+1]??1;if(u>=d)continue;l!==h&&(e.copyWithin(l*3,h*3,h*3+3),n.copyWithin(l*3,h*3,h*3+3),s.copyWithin(l*6,h*6,h*6+6),r.copyWithin(l*3,h*3,h*3+3),o.copyWithin(l*5,h*5,h*5+5),a.copyWithin(l*3,h*3,h*3+3)),o[l*5]=u;let f=n[l*3]??0,g=(n[l*3+1]??0)-15*t,x=n[l*3+2]??0,m=(e[l*3]??0)+f*t,p=(e[l*3+1]??0)+g*t,_=(e[l*3+2]??0)+x*t,y=r[l*3+1]??.1,v=(o[l*5+2]??0)+y*.6,P=1;p<v&&(p=v,g<-1.6?(g=-g*.32,f*=.55,x*=.55,P=.5):(g=0,f*=Math.max(0,1-8*t),x*=Math.max(0,1-8*t),P=Math.max(0,1-10*t))),n[l*3]=f,n[l*3+1]=g,n[l*3+2]=x,e[l*3]=m,e[l*3+1]=p,e[l*3+2]=_;for(let E=0;E<3;E++){let b=(s[l*6+3+E]??0)*P;s[l*6+3+E]=b,s[l*6+E]=(s[l*6+E]??0)+b*t}let T=(o[l*5+3]??0)-t;o[l*5+3]=T,T>0&&u-(o[l*5+4]??0)>.045&&(o[l*5+4]=u,this.glow.emit(m,p,_,{life:.35,s0:.32,s1:.06,color:16751162,alpha:.9}),u>.08&&this.smoke.emit(m,p,_,{vy:.4,life:.7,s0:.18,s1:.55,color:2894386,alpha:.55,spin:1}));let A=Math.min(1,(d-u)/.35);this.e.set(s[l*6]??0,s[l*6+1]??0,s[l*6+2]??0),this.q.setFromEuler(this.e),this.pos.set(m,p,_),this.sc.set((r[l*3]??.1)*A,y*A,(r[l*3+2]??.1)*A),this.m4.compose(this.pos,this.q,this.sc),this.mesh.setMatrixAt(l,this.m4);let C=Math.max(0,Math.min(1,T*1.5));this.col.setRGB((a[l*3]??.2)+1.6*C,(a[l*3+1]??.2)+.45*C,a[l*3+2]??.2),this.mesh.setColorAt(l,this.col),l++}this.n=l;let c=this.mesh;c.count=l,c.instanceMatrix.clearUpdateRanges(),c.instanceMatrix.addUpdateRange(0,Math.max(1,l)*16),c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.clearUpdateRanges(),c.instanceColor.addUpdateRange(0,Math.max(1,l)*3),c.instanceColor.needsUpdate=!0)}};var Nr=.065,h_={hull:14209732,hullD:10854291,steel:8159118,steelD:4869209,rubber:2368556,haz:15246138,glass:7329535,lamp:16773570},vf=[[1985184,4033535,10274815],[10099733,16726832,16753820]],u_=[5591646,9407386,13157583],d_=[vf[0],vf[1],u_],f_={glass:.2,lamp:.9,tip:1.4},$e=class{m=new Map;set(t,e,n,s){return this.m.set(`${t},${e},${n}`,s),this}del(t,e,n){return this.m.delete(`${t},${e},${n}`),this}get(t,e,n){return this.m.get(`${t},${e},${n}`)}box(t,e,n,s,r,o,a){for(let l=Math.min(t,s);l<=Math.max(t,s);l++)for(let c=Math.min(e,r);c<=Math.max(e,r);c++)for(let h=Math.min(n,o);h<=Math.max(n,o);h++)this.set(l,c,h,a);return this}boxM(t,e,n,s,r,o,a){return this.box(t,e,n,s,r,o,a),this.box(t,e,-1-n,s,r,-1-o,a)}setM(t,e,n,s){return this.set(t,e,n,s),this.set(t,e,-1-n,s)}delM(t,e,n){return this.del(t,e,n),this.del(t,e,-1-n)}get count(){return this.m.size}};function p_(i,t,e){let n=Math.imul(i+101,374761393)^Math.imul(t+211,668265263)^Math.imul(e+307,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var m_=[{d:[1,0,0],c:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],c:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{d:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{d:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],c:[[1,0,1],[1,1,1],[0,1,1],[0,0,1]]},{d:[0,0,-1],c:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}],g_={T0:[0,0],T1:[1,0],T2:[2,0],tip:[2,1.4],Tg:[2,.55],Tb:[1,.9]};function Vn(i,t={}){let e=t.size??Nr,[n,s,r]=t.offset??[0,0,0],o=[],a=[],l=[],c=[],h=[],u=new pt;for(let[f,g]of i.m){let[x,m,p]=f.split(",").map(Number),_=g_[g],y=16777215,v=-1,P=0;t.flat!==void 0?y=t.flat:_?(v=_[0],P=_[1]):g==="treadA"?y=2894901:g==="treadB"?y=4013384:(y=h_[g]??16711935,P=f_[g]??0);for(let T of m_){let[A,C,E]=T.d;if(i.get(x+A,m+C,p+E)!==void 0)continue;u.setHex(y),t.flat===void 0&&(u.multiplyScalar(.95+p_(x,m,p)*.08),C===1&&(!i.get(x+1,m,p)||!i.get(x-1,m,p)||!i.get(x,m,p+1)||!i.get(x,m,p-1))&&u.multiplyScalar(1.16),C===0&&!i.get(x,m-1,p)&&u.multiplyScalar(.85));let b=T.c.map(([D,k,F])=>[(x+D+n)*e,(m+k+s)*e,(p+F+r)*e]);for(let D of[0,1,2,0,2,3]){let k=b[D];o.push(k[0],k[1],k[2]),a.push(A,C,E),l.push(u.r,u.g,u.b),c.push(v),h.push(P)}}}let d=new ae;return d.setAttribute("position",new Vt(o,3)),d.setAttribute("normal",new Vt(a,3)),d.setAttribute("color",new Vt(l,3)),d.setAttribute("shade",new Vt(c,1)),d.setAttribute("emit",new Vt(h,1)),d}function Fr(i={}){let t={value:i.side??0},e={value:d_.flat().map(s=>new pt(s))},n=new ea({vertexColors:!0,gradientMap:x_()});return n.onBeforeCompile=s=>{s.uniforms.uSide=t,s.uniforms.uRamp=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float shade;
attribute float emit;
#ifdef USE_INSTANCING
attribute float iSide;
attribute float aFlash;
#else
uniform float uSide;
#endif
varying float vShade;
varying float vEmit;
varying float vSide;
varying float vFlash;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = shade;
vEmit = emit;
#ifdef USE_INSTANCING
vSide = iSide;
vFlash = aFlash;
#else
vSide = uSide;
vFlash = 0.0;
#endif`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRamp[9];
varying float vShade;
varying float vEmit;
varying float vSide;
varying float vFlash;`).replace("#include <color_fragment>",`#include <color_fragment>
if (vShade > -0.5) diffuseColor.rgb = uRamp[int(vSide + 0.5) * 3 + int(vShade + 0.5)] * vColor.rgb;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vEmit + mix(vec3(1.0, 0.18, 0.1), vec3(1.0, 0.95, 0.9), vFlash) * vFlash * 1.6;`)},n.customProgramCacheKey=()=>i.instanced?"voxteam-i":"voxteam",{material:n,setSide(s){t.value=s}}}var Xi=null;function x_(){if(Xi)return Xi;let i=new Uint8Array([90,90,90,255,170,170,170,255,255,255,255,255]);return Xi=new fr(i,3,1,sn),Xi.minFilter=Xi.magFilter=Re,Xi.needsUpdate=!0,Xi}var ve={WORLD:0,PIXEL:1,FX:2,PROXY:3},yf=new Fe({colorWrite:!1,depthWrite:!1});function ri(i,t,e=!0){let n=new $t(i,t);if(n.layers.set(ve.PIXEL),n.castShadow=!1,n.receiveShadow=!0,e){let s=new $t(i,yf);s.layers.set(ve.PROXY),s.castShadow=!0,n.add(s)}return n}function _f(i,t,e){let n=new Tn(i,t,e);n.layers.set(ve.PIXEL),n.castShadow=!1,n.receiveShadow=!0,n.frustumCulled=!1,n.instanceMatrix.setUsage(Le),n.count=0;let s=new Tn(i,yf,e);return s.instanceMatrix=n.instanceMatrix,s.layers.set(ve.PROXY),s.castShadow=!0,s.frustumCulled=!1,s.count=0,{mesh:n,proxy:s}}function Wa(...i){for(let t of i)t.layers.enableAll()}var v_="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",y_=`
uniform sampler2D map;
uniform sampler2D depthMap;
uniform vec2 texel;
uniform float outline;
uniform vec3 outlineColor;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(map, vUv);
  float d = texture2D(depthMap, vUv).r;
  if (c.a < 0.5) {
    if (outline < 0.5) discard;
    vec2 o[4];
    o[0] = vec2(texel.x, 0.0); o[1] = vec2(-texel.x, 0.0); o[2] = vec2(0.0, texel.y); o[3] = vec2(0.0, -texel.y);
    float hit = 0.0;
    float nd = 1.0;
    for (int i = 0; i < 4; i++) {
      float a = texture2D(map, vUv + o[i]).a;
      if (a > 0.5) { hit = 1.0; nd = min(nd, texture2D(depthMap, vUv + o[i]).r); }
    }
    if (hit < 0.5) discard;
    gl_FragColor = vec4(outlineColor, 1.0);
    gl_FragDepth = nd;
    return;
  }
  gl_FragColor = vec4(c.rgb, 1.0);
  gl_FragDepth = d;
}`,Ga=class extends rn{constructor(e,n){super();this.scene=e;this.camera=n;this.needsSwap=!1,this.mat=new he({uniforms:{map:{value:null},depthMap:{value:null},texel:{value:new $},outline:{value:1},outlineColor:{value:this.outlineColor}},vertexShader:v_,fragmentShader:y_,depthTest:!0,depthWrite:!0}),this.quad=new $t(new un(2,2),this.mat),this.quad.frustumCulled=!1,this.qScene.add(this.quad)}factor=2;outline=!0;outlineColor=new pt(.012,.01,.018);rt=null;depthOnly=new Fe({colorWrite:!1});quad;qScene=new Bn;qCam=new bi(-1,1,1,-1,0,1);mat;target(e,n){let s=Math.max(1,Math.ceil(e/this.factor)),r=Math.max(1,Math.ceil(n/this.factor));return(!this.rt||this.rt.width!==s||this.rt.height!==r)&&(this.rt?.dispose(),this.rt=new Ee(s,r,{type:Ye,minFilter:Re,magFilter:Re,depthBuffer:!0}),this.rt.depthTexture=new Ts(s,r),this.rt.depthTexture.minFilter=this.rt.depthTexture.magFilter=Re),this.rt}render(e,n,s){let{scene:r,camera:o}=this,a=o.layers.mask,l=e.autoClear,c=e.shadowMap.autoUpdate,h=e.getClearColor(new pt),u=e.getClearAlpha(),d=r.background;if(e.autoClear=!0,o.layers.set(ve.WORLD),o.layers.enable(ve.PROXY),e.setRenderTarget(this.renderToScreen?null:s),e.render(r,o),e.shadowMap.autoUpdate=!1,this.factor>1){let f=this.target(s.width,s.height);e.setRenderTarget(f),e.setClearColor(0,0),e.clear(),e.autoClear=!1,r.background=null,o.layers.set(ve.WORLD),r.overrideMaterial=this.depthOnly,e.render(r,o),r.overrideMaterial=null,o.layers.set(ve.PIXEL),e.render(r,o),this.mat.uniforms.map.value=f.texture,this.mat.uniforms.depthMap.value=f.depthTexture,this.mat.uniforms.texel.value.set(1/f.width,1/f.height),this.mat.uniforms.outline.value=this.outline?1:0,e.setRenderTarget(this.renderToScreen?null:s),e.render(this.qScene,this.qCam)}else e.autoClear=!1,r.background=null,o.layers.set(ve.PIXEL),e.render(r,o);o.layers.set(ve.FX),e.render(r,o),r.background=d,o.layers.mask=a,e.autoClear=l,e.shadowMap.autoUpdate=c,e.setClearColor(h,u)}dispose(){this.rt?.dispose(),this.mat.dispose()}};var pe=Nr*1.45;function __(){let i=new $e;i.boxM(-11,0,0,11,2,1,"hull"),i.boxM(-11,0,0,11,0,1,"hullD"),i.boxM(12,0,0,14,2,0,"hull"),i.boxM(12,0,1,13,1,1,"hull"),i.boxM(15,0,0,15,1,0,"hull"),i.boxM(16,1,0,17,1,0,"steel"),i.boxM(-8,3,0,5,3,0,"hull"),i.boxM(-8,3,0,-1,3,0,"T1"),i.boxM(6,3,0,11,3,0,"glass"),i.boxM(7,4,0,10,4,0,"glass"),i.boxM(11,3,0,11,3,0,"T2"),i.boxM(1,0,2,8,2,2,"steelD"),i.boxM(8,1,2,8,1,2,"rubber"),i.boxM(9,1,3,11,1,5,"hull"),i.boxM(9,1,5,9,1,5,"T2");let t=e=>Math.min(15,3+Math.floor((5-e)*.85));for(let e=-10;e<=4;e++){let n=t(e);for(let s=3;s<=n;s++){let r="T1";e===-10&&(r="T0"),(s>t(e+1)||e===4)&&(r="T2"),(s===8||s===9)&&(r=e===-10?"hullD":"hull"),i.setM(e,1,s,r)}}i.boxM(-10,1,15,-7,2,15,"hull"),i.setM(-7,2,15,"tip"),i.boxM(-12,0,0,-6,2,2,"steelD"),i.boxM(-13,0,1,-13,2,2,"rubber");for(let e=3;e<=7;e++){let n=-7-(e-3);i.boxM(-11,e,2,n,e,2,e===7?"T2":"T1")}return i.boxM(-1,-1,0,1,-1,0,"steelD"),i.boxM(0,-2,0,0,-2,0,"haz"),i}function b_(){let i=new $e;i.boxM(-8,7,0,8,11,4,"hull"),i.boxM(-8,7,0,8,7,4,"steelD"),i.boxM(-8,9,5,7,9,5,"T1"),i.boxM(-8,8,5,7,8,5,"hullD"),i.boxM(-8,10,5,7,10,5,"hullD"),i.boxM(9,7,0,11,10,2,"hull"),i.boxM(12,8,0,12,9,1,"hull"),i.boxM(13,8,0,14,8,0,"steel"),i.boxM(9,10,0,11,11,1,"glass"),i.boxM(7,11,0,8,12,1,"glass"),i.boxM(-7,12,0,5,12,3,"steel"),i.boxM(-7,12,0,-3,12,0,"T1");for(let t=12;t<=19;t++){let e=4-Math.floor((t-12)*1.1);for(let n=-8;n<=e;n++){let s="T1";t===12&&(s="T0"),(n===e||t===19)&&(s="T2"),t===15&&(s="hull"),i.setM(n,t,5,s)}}i.setM(-8,20,5,"tip"),i.boxM(-11,8,1,-9,10,3,"steelD"),i.boxM(-12,8,1,-12,10,3,"rubber");for(let t of[-7,3])i.boxM(t,7,5,t+3,9,5,"steelD");return i}function bf(i){let t=new $e,e=s=>i>0?s:-1-s,n=(s,r,o,a,l,c,h)=>{t.box(s,r,e(o),a,l,e(c),h)};return n(-1,-1,0,0,0,1,"steelD"),n(-1,1,2,0,2,4,"steel"),n(-1,0,2,0,0,2,"steel"),n(-1,2,5,0,3,6,"T1"),n(-1,3,5,0,3,5,"T2"),n(-1,-6,6,0,1,7,"steel"),n(-1,-3,7,0,-3,7,"steelD"),n(-2,-8,5,2,-7,8,"rubber"),n(1,-7,6,2,-7,7,"haz"),t}function M_(){let i=new $e;return i.boxM(-3,0,0,2,1,2,"steelD"),i.boxM(-2,2,0,1,2,1,"T1"),i.boxM(-2,2,0,-1,2,0,"T2"),i.boxM(3,1,1,12,1,1,"steel"),i.boxM(13,1,1,13,1,1,"rubber"),i}function E_(){let i=new $e;return i.boxM(-1,-1,0,0,-1,0,"steelD"),i.boxM(-2,-2,1,-2,-3,1,"haz"),i.boxM(1,-2,1,1,-3,1,"haz"),i.boxM(-2,-2,0,1,-2,0,"steelD"),i}function Mf(){return{dart:Vn(__(),{size:pe,offset:[0,-1.5,0]}),walker:Vn(b_(),{size:pe}),leg:Vn(bf(1),{size:pe}),legL:Vn(bf(-1),{size:pe}),gun:Vn(M_(),{size:pe}),hook:Vn(E_(),{size:pe})}}var S_=[[5*pe,6*pe],[-5*pe,6*pe],[5*pe,-6*pe],[-5*pe,-6*pe]];function Ef(i,t,e){let s=Fr({side:i}).material,r=new we,o=new we;o.add(ri(t.dart,s)),r.add(o);let a=new we;a.add(ri(t.walker,s));let l=[];for(let[g,x]of S_){let m=new we;m.position.set(g,8*pe,x),m.add(ri(x>0?t.leg:t.legL,s)),a.add(m),l.push(m)}let c=new we;c.position.set(0,13*pe,0),c.add(ri(t.gun,s)),a.add(c),a.visible=!1,r.add(a);let h=new $t(new ni(.016,.016,1,4),new Fe({color:1710624}));h.layers.set(ve.WORLD),h.visible=!1,r.add(h);let u=new we;u.visible=!1;let d=ri(t.hook,s,!1);d.name="hook",u.add(d);for(let g of ii){let x=e(g,s);x.name=g,x.visible=!1,u.add(x)}r.add(u);let f=[[-13*pe,0,1.5*pe],[-13*pe,0,-1.5*pe]];return{group:r,dart:o,walker:a,legs:l,gun:c,cable:h,carry:u,hook:d,material:s,nozzles:f}}var Br=new R;function xn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Br.copy(t),Br[n]=0,Br.normalize();let c=.5*o/(o+a),h=1-Br.angleTo(i)/l;return Math.sign(Br[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Xa=class extends Sn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new R,l=new R,c=new R(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new R,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=xn(g,l,"z","y",r,n),d[p+1]=1-xn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[p+0]=1-xn(g,l,"z","y",r,n),d[p+1]=1-xn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[p+0]=1-xn(g,l,"x","z",r,t),d[p+1]=xn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-xn(g,l,"x","z",r,t),d[p+1]=1-xn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-xn(g,l,"x","y",r,t),d[p+1]=1-xn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[p+0]=xn(g,l,"x","y",r,t),d[p+1]=1-xn(g,l,"y","x",r,e);break}}};function Tf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ae,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Sf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=Sf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Sf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new oe(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var zs=[4033535,16726832],Za=13157583,T_=16764762,Nt={white:15001323,panel:13225172,steel:8225422,dark:4080204,deck:9080473,asphalt:3093050,haz:15906352},w_=["body","team","glow","light","blink"],qa=new pt,$a=class{parts={body:[],team:[],glow:[],light:[],blink:[]};add(t,e,n=16777215,s=0,r=0,o=0,a=0){let l=e.index?e.toNonIndexed():e;for(let u of Object.keys(l.attributes))u!=="position"&&u!=="normal"&&l.deleteAttribute(u);a&&l.rotateY(a),l.translate(s,r,o),qa.setHex(n);let c=l.getAttribute("position").count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h[u*3]=qa.r,h[u*3+1]=qa.g,h[u*3+2]=qa.b;return l.setAttribute("color",new oe(h,3)),this.parts[t].push(l),this}build(){let t={};for(let e of w_){let n=this.parts[e];if(!n.length)continue;let s=Tf(n,!1);s&&(s.computeBoundingSphere(),t[e]=s)}return t}};function Rn(i,t,e=.02){let n=(i-e)/Math.cos(Math.PI/8),s=new yr;for(let o=0;o<8;o++){let a=Math.PI/8+o*Math.PI/4;o===0?s.moveTo(Math.cos(a)*n,Math.sin(a)*n):s.lineTo(Math.cos(a)*n,Math.sin(a)*n)}s.closePath();let r=new Ko(s,{depth:Math.max(.001,t-2*e),bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:1,curveSegments:1});return r.rotateX(-Math.PI/2),r.translate(0,e,0),r}function Cn(i,t,e,n=.03){return new Xa(i,t,e,2,Math.min(n,i/2-.001,t/2-.001,e/2-.001))}function Me(i,t,e){return new Sn(i,t,e)}function Ge(i,t,e=16,n=i){return new ni(n,i,t,e).translate(0,t/2,0)}function Or(i,t,e,n=6){let s=new R().subVectors(t,i),r=new ni(e,e,s.length(),n);r.applyQuaternion(new Ve().setFromUnitVectors(new R(0,1,0),s.normalize()));let o=i.clone().add(t).multiplyScalar(.5);return r.translate(o.x,o.y,o.z),r}function Ja(i,t){let e=new gr(i.map(n=>new R(...n)),!1,"catmullrom",.2);return new jo(e,16,t,8,!1)}function A_(i,t){let e=[new $(0,0),new $(i*.92,0),new $(i,.04)];e.push(new $(i,t-i*.6));for(let n=1;n<=6;n++){let s=n/6*(Math.PI/2);e.push(new $(Math.cos(s)*i,t-i*.6+Math.sin(s)*i*.6))}return new vr(e,20)}var wf=null,Af=null,Rf=new Map;function Lf(){return wf??=new Pe({vertexColors:!0,roughness:.48,metalness:.28}),wf}function R_(){return Af??=new Pe({color:1054752,emissive:10476799,emissiveIntensity:1.15,roughness:.2,metalness:.1}),Af}function Ya(i){let t=Rf.get(i);if(!t){let e=i===2?9277852:zs[i],n=i===2?Za:zs[i];t={team:new Pe({color:e,roughness:.38,metalness:.35}),glow:new Pe({color:0,emissive:n,emissiveIntensity:i===2?.55:1.5,roughness:.4})},Rf.set(i,t)}return t}function Uf(i){return new Pe({color:0,emissive:i,emissiveIntensity:3,roughness:.4})}function Nf(i,t,e=!0){if(!i)return null;let n=new $t(i,t);return n.castShadow=e,n.receiveShadow=!0,n.layers.set(ve.WORLD),n}var kr=null;function C_(){if(kr)return kr;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");if(t){let e=t.createRadialGradient(64,64,30,64,64,64);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.62,"rgba(255,255,255,0.08)"),e.addColorStop(.78,"rgba(255,255,255,0.75)"),e.addColorStop(.86,"rgba(255,255,255,0.3)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128)}return kr=new dn(i),kr.colorSpace=fe,kr}function Ff(i,t,e,n){let s=new Fe({color:Za,side:ze}),r=new $t(new As(t,e,64),s);r.rotation.x=-Math.PI/2,r.position.y=.06,i.add(r);let o=new Fe({map:C_(),color:Za,transparent:!0,depthWrite:!1,blending:hn,opacity:.9}),a=new $t(new un(n,n),o);return a.rotation.x=-Math.PI/2,a.position.y=.08,a.renderOrder=2,i.add(a),{ring:s,halo:o}}function I_(i){let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");if(n){let o=i===0?"#5aa2ff":"#ff5a4e";n.lineCap="butt",n.strokeStyle="rgba(235,238,245,0.95)",n.lineWidth=9,n.beginPath(),n.arc(256,256,236,0,Math.PI*2),n.stroke(),n.strokeStyle="#f2b630",n.lineWidth=14,n.setLineDash([26,18]),n.beginPath(),n.arc(256,256,212,0,Math.PI*2),n.stroke(),n.setLineDash([]),n.strokeStyle=o,n.lineWidth=12,n.beginPath(),n.arc(256,256,150,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(235,238,245,0.95)";for(let a=0;a<4;a++)n.save(),n.translate(256,256),n.rotate(Math.PI/4+a*Math.PI/2),n.fillRect(166,-22,14,44),n.fillRect(166,-5,32,10),n.restore();n.fillStyle="rgba(235,238,245,0.7)",n.fillRect(216,252,80,8),n.fillRect(252,216,8,80)}let s=new dn(e);return s.colorSpace=fe,s.anisotropy=8,s}function P_(){let i=new $a;i.add("body",Rn(2.3,.14,.035),Nt.dark),i.add("body",Rn(2.16,.025,.008),Nt.deck,0,.135,0),i.add("glow",Rn(2.33,.03,.006),16777215,0,.085,0);for(let o of[-1.5,1.5])i.add("body",Me(.012,.006,3.6),Nt.steel,o,.162,0),i.add("body",Me(3.6,.006,.012),Nt.steel,0,.162,o);for(let[o,a]of[[-1.55,1.25],[1.55,1.25]])i.add("body",Ge(.025,.42,6),Nt.steel,o,.16,a),i.add("body",Cn(.12,.05,.08,.015),Nt.dark,o,.6,a),i.add("glow",Me(.1,.012,.06),16777215,o,.57,a);i.add("body",Ge(1.08,.04,40),Nt.asphalt,0,.15,0);for(let o=0;o<12;o++){let a=o/12*Math.PI*2;i.add("glow",Ge(.03,.025,8),16777215,Math.cos(a)*1.15,.155,Math.sin(a)*1.15)}let t=-.15,e=-1.6;i.add("body",Cn(3,.82,.86,.06),Nt.white,t,.16+.41,e),i.add("team",Cn(3.04,.07,.9,.025),16777215,t,.98,e),i.add("glow",Me(3,.025,.012),16777215,t,.2,e+.437),i.add("body",Cn(2.1,.32,.62,.05),Nt.panel,t-.35,1.17,e-.06),i.add("team",Me(2.12,.035,.012),16777215,t-.35,1.26,e+.255);for(let o of[-1.05,-.35,.35])i.add("body",Me(.012,.7,.01),Nt.steel,t+o,.58,e+.433);i.add("light",Me(2.6,.1,.02),16777215,t-.05,.8,e+.432);for(let o of[-1.2,-.85,-.5,-.15])i.add("light",Me(.24,.13,.02),16777215,t+o,.47,e+.432);i.add("light",Me(1.7,.07,.02),16777215,t-.35,1.17,e+.25),i.add("body",Me(.86,.56,.02),Nt.haz,t+.85,.44,e+.432),i.add("body",Me(.74,.5,.03),Nt.dark,t+.85,.42,e+.437);for(let o=0;o<4;o++)i.add("body",Me(.72,.012,.035),Nt.steel,t+.85,.24+o*.12,e+.44);for(let o=0;o<3;o++){i.add("body",Cn(.2,.07,.24,.02),Nt.steel,t+.75+o*.27,1.05,e-.2);for(let a=0;a<4;a++)i.add("body",Me(.16,.012,.02),Nt.dark,t+.75+o*.27,1.095,e-.29+a*.06)}let n=new Rs(.2,18,8,0,Math.PI*2,0,Math.PI/2.6);n.rotateX(Math.PI*.85),i.add("body",n,Nt.white,t+.95,1.33,e+.12),i.add("body",Ge(.025,.2,8),Nt.steel,t+.95,1.05,e+.12),i.add("body",Ge(.012,.6,6),Nt.steel,t-1.25,1,e-.25),i.add("body",Ge(.012,.42,6),Nt.steel,t-1.12,1,e-.3);let s=-1.78,r=-.95;i.add("body",Rn(.34,1.5,.025),Nt.white,s,.15,r),i.add("team",Rn(.355,.06,.01),16777215,s,.62,r),i.add("light",Rn(.36,.2,.012),16777215,s,1.42,r),i.add("body",Rn(.4,.08,.02),Nt.panel,s,1.62,r),i.add("team",Rn(.41,.03,.008),16777215,s,1.66,r),i.add("body",Ge(.04,.12,8),Nt.dark,s,1.7,r),i.add("body",Ge(.022,.75,6,.012),Nt.steel,s,1.82,r);for(let o of[2,2.2,2.38])i.add("body",Me(.16-(o-2)*.2,.012,.012),Nt.steel,s,o,r);i.add("blink",new Rs(.05,10,8),16777215,s,2.6,r);for(let[o,a]of[[1.78,-.62],[1.78,.1]])i.add("body",A_(.24,.62),Nt.white,o,.15,a),i.add("team",Ge(.247,.06,20),16777215,o,.5,a),i.add("body",Ge(.27,.05,20),Nt.dark,o,.15,a);i.add("body",Ja([[1.78,.3,-.62],[1.6,.3,-1],[1.36,.36,-1.25]],.035),Nt.steel),i.add("body",Ja([[1.78,.25,.1],[1.55,.22,-.25],[1.55,.25,-.8],[1.36,.3,-1.25]],.03),Nt.steel),i.add("body",Cn(.5,.36,.56,.04),Nt.panel,-1.7,.15+.18,.45),i.add("team",Me(.52,.04,.58),16777215,-1.7,.42,.45);for(let o=0;o<5;o++)i.add("body",Me(.012,.22,.02),Nt.dark,-1.84+o*.07,.31,.735);for(let o of[-.5,.5])i.add("body",Ge(.045,.16,10),Nt.haz,o,.15,1.55),i.add("glow",Ge(.046,.03,10),16777215,o,.31,1.55);return i}var D_=new R(-1.78,2.62,-.95),Cf=null,If=[];function Bf(i){Cf??=P_().build();let t=Ya(i),e=new we,n=Uf(i===0?10274815:16753820);for(let[o,a]of[["body",Lf()],["team",t.team],["glow",t.glow],["light",R_()],["blink",n]]){let l=Nf(Cf[o],a,o==="body"||o==="team");l&&e.add(l)}If[i]??=I_(i);let s=new $t(new Zo(1.08,48).rotateX(-Math.PI/2),new Pe({map:If[i],transparent:!0,roughness:.7,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));s.position.y=.192,s.receiveShadow=!0,s.renderOrder=1,e.add(s);let r=Ff(e,2.62,2.78,6);return r.ring.color.setHex(zs[i]),r.halo.color.setHex(zs[i]),{group:e,beacon:D_.clone(),update(o){n.emissiveIntensity=o*.9%1<.14?5:.35}}}function L_(){let i=new $a;i.add("body",Rn(1.25,.12,.03),Nt.dark),i.add("body",Rn(1.13,.022,.007),Nt.deck,0,.115,0),i.add("glow",Rn(1.275,.026,.006),16777215,0,.07,0),i.add("body",Cn(.95,.4,.78,.06),Nt.white,0,.135+.2,0),i.add("team",Cn(.97,.06,.8,.025),16777215,0,.55,0),i.add("glow",Me(.7,.035,.012),16777215,0,.42,.392),i.add("body",Me(.3,.24,.02),Nt.dark,-.22,.27,.393),i.add("body",Me(.012,.36,.01),Nt.steel,.12,.33,.393);let t=.58,e=2.6,n=.36,s=.11,r=(h,u,d)=>{let f=(d-t)/(e-t),g=n+(s-n)*f;return new R(h*g,d,u*g)},o=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[h,u]of o)i.add("body",Or(r(h,u,t),r(h,u,e),.03,6),Nt.steel);let a=[.95,1.4,1.85,2.3];for(let h of a)for(let u=0;u<4;u++){let[d,f]=o[u],[g,x]=o[(u+1)%4];i.add("body",Or(r(d,f,h),r(g,x,h),.016,4),Nt.steel)}let l=[t,...a];for(let h=0;h+1<l.length;h++){let u=l[h],d=l[h+1];for(let f=0;f<4;f++){let[g,x]=o[f],[m,p]=o[(f+1)%4];i.add("body",Or(r(g,x,u),r(m,p,d),.011,4),Nt.steel)}}i.add("team",Me(.34,.26,.012),16777215,0,1.17,r(1,1,1.17).z+.01),i.add("team",Me(.012,.26,.34),16777215,r(1,1,1.17).x+.01,1.17,0),i.add("body",Ge(.045,2.05,10),Nt.panel,0,.58,0);for(let h of[.85,1.6,2.2])i.add("body",Ge(.06,.05,10),Nt.haz,0,h,0);i.add("body",Cn(.34,.12,.34,.03),Nt.dark,0,2.66,0),i.add("team",Cn(.36,.04,.36,.012),16777215,0,2.74,0);for(let[h,u]of o)i.add("blink",new Rs(.03,8,6),16777215,h*.16,2.79,u*.16);i.add("body",Or(new R(-.15,2.2,0),new R(-.85,2.05,0),.025,6),Nt.haz),i.add("body",Or(new R(-.85,2.05,0),new R(-.85,1.6,0),.006,4),Nt.dark),i.add("body",Cn(.08,.1,.08,.02),Nt.dark,-.85,1.56,0);let c=new Yo(.17,.5,6,16).rotateX(Math.PI/2);i.add("body",c,Nt.white,.82,.33,.05),i.add("team",new ni(.175,.175,.06,16).rotateX(Math.PI/2),16777215,.82,.33,.05);for(let h of[-.18,.28])i.add("body",Me(.26,.16,.05),Nt.dark,.82,.2,h);return i.add("body",Ja([[.82,.48,-.25],[.7,.62,-.32],[.48,.5,-.3]],.03),Nt.steel),i.add("body",Ja([[.65,.25,.3],[.55,.22,.42],[.3,.2,.42]],.025),Nt.steel),i.add("body",Ge(.22,.3,8,.28),Nt.dark,-.78,.13,-.25),i.add("body",Ge(.285,.04,8),Nt.haz,-.78,.43,-.25),i}var U_=2.95,Pf=null,Df=null;function Of(){Pf??=L_().build(),Df??=Uf(16730682);let i=Df,t=new we,e=(c,h)=>{let u=Nf(Pf?.[c],h,c==="body"||c==="team");return u&&t.add(u),u};e("body",Lf());let n=e("team",Ya(2).team),s=e("glow",Ya(2).glow);e("blink",i);let r=new $t(new Qo(.22,0),new Pe({color:0,emissive:T_,emissiveIntensity:2.2,flatShading:!0,roughness:1}));r.position.y=U_,r.scale.set(1,1.5,1),t.add(r);let o=Ff(t,1.55,1.68,4.3),a=[[],[]],l=new On(.1,0);for(let c of[0,1]){let h=new Pe({color:0,emissive:zs[c],emissiveIntensity:2,flatShading:!0});for(let u=0;u<4;u++){let d=Math.PI/2+(c===0?1:-1)*(.35+u*.22),f=new $t(l,h);f.position.set(Math.cos(d)*1.95,.22,Math.sin(d)*1.95),f.visible=!1,t.add(f),a[c]?.push(f)}}return{group:t,crystal:r,ring:o.ring,halo:o.halo,pips:a,setSide(c){let h=Ya(c===null?2:c);n&&(n.material=h.team),s&&(s.material=h.glow);let u=c===null?Za:zs[c];o.ring.color.setHex(u),o.halo.color.setHex(u)},update(c){i.emissiveIntensity=c*.7%1<.5?2.6:.25}}}function kf(i,t,e,n,s){i.box(t-1,0,e,t+1,2,n,"rubber"),i.del(t-1,0,e).del(t+1,0,e).del(t-1,2,e).del(t+1,2,e),i.del(t-1,0,n).del(t+1,0,n).del(t-1,2,n).del(t+1,2,n),i.set(t,1,s,"steel")}function qh(i,t,e,n){kf(i,t,e,n,n),kf(i,t,-1-e,-1-n,-1-n)}function N_(){let i=new $e;i.box(-2,0,-1,1,1,0,"steel"),i.box(-1,0,-2,0,1,1,"steel"),i.box(-2,2,-1,1,2,0,"T1"),i.box(-1,2,-2,0,2,1,"T1"),i.box(0,2,-1,0,2,0,"T2"),i.box(2,1,-1,2,1,0,"glass"),i.box(2,0,-1,2,0,0,"steelD"),i.box(-3,0,-1,-3,2,0,"hullD"),i.set(-3,3,-1,"lamp");for(let[t,e]of[[2,2],[-3,2]])i.boxM(t-1,2,e-1,t+1,2,e+1,"steelD"),i.delM(t,2,e),i.setM(t,1,e,"hull");return i.boxM(1,1,1,1,1,1,"steelD"),i.boxM(-2,1,1,-2,1,1,"steelD"),i.box(3,-1,-1,3,0,0,"haz"),i.box(4,-1,-1,4,-1,0,"haz"),i.set(4,0,-1,"haz"),i.set(5,-1,-1,"steel"),i.box(-1,-1,-1,0,-1,0,"steelD"),{body:i,hover:.42}}function F_(){let i=new $e;qh(i,3,3,4),qh(i,-3,3,4),i.boxM(-5,1,0,5,1,2,"steelD"),i.boxM(2,2,0,5,2,2,"T1"),i.boxM(3,3,0,4,3,1,"T1"),i.boxM(5,3,0,5,3,0,"T2"),i.boxM(6,1,0,6,1,2,"steel"),i.setM(6,2,2,"lamp"),i.boxM(2,3,2,4,3,3,"T0"),i.boxM(-2,2,0,1,2,2,"steelD"),i.box(-1,3,-1,-1,3,0,"T0"),i.box(-1,4,-1,-1,4,0,"hull"),i.box(0,4,-1,0,4,0,"glass");for(let t of[1,-2])i.boxM(t,3,2,t,4,2,"steel");return i.boxM(-2,5,2,1,5,2,"hull"),i.boxM(1,5,0,1,5,2,"hull"),i.boxM(-2,5,0,-2,5,2,"hull"),i.boxM(2,5,0,3,5,0,"steelD"),i.boxM(-5,2,0,-3,3,1,"steelD"),i.boxM(-4,4,0,-3,4,0,"steel"),i.boxM(-6,3,1,-6,3,1,"rubber"),i.boxM(-5,2,2,-3,2,2,"T0"),i.box(-4,3,-3,-4,9,-3,"steel"),i.set(-4,10,-3,"tip"),{body:i,hover:0}}function B_(){let i=new $e;for(let e=-8;e<=7;e++)for(let n=0;n<=3;n++)for(let s=4;s<=6;s++)(e===-8||e===7)&&(n===0||n===3)||i.setM(e,n,s,(e+n)%2?"treadA":"treadB");for(let e of[-6,-3,0,3,6])i.setM(e,1,6,"steel");i.boxM(-7,1,0,6,3,3,"steelD"),i.boxM(-8,4,0,4,4,6,"hull"),i.boxM(5,3,0,6,3,3,"hull"),i.boxM(7,2,0,7,2,2,"hullD"),i.boxM(5,4,4,6,4,6,"hullD"),i.boxM(-8,4,6,4,4,6,"T1"),i.boxM(-8,4,5,-7,4,5,"T1"),i.setM(5,3,2,"haz").setM(6,3,1,"haz"),i.setM(6,3,3,"lamp"),i.boxM(-8,5,0,-5,5,3,"steel");for(let e=-8;e<=-5;e+=2)i.boxM(e,5,0,e,5,2,"steelD");i.boxM(-7,5,5,-6,6,5,"steelD"),i.boxM(-3,5,4,-1,5,5,"hullD"),i.boxM(1,5,5,3,5,5,"steelD");let t=new $e;return t.boxM(-4,0,0,2,2,3,"hull"),t.delM(-4,2,3).delM(2,2,3),t.boxM(3,0,0,3,1,2,"hullD"),t.boxM(-3,3,0,1,3,2,"T1"),t.boxM(-3,3,0,-2,3,0,"T2"),t.box(-1,3,-3,0,4,-3,"steelD"),t.set(0,4,-3,"glass"),t.boxM(4,1,0,11,1,0,"steelD"),t.boxM(4,2,0,6,2,0,"steel"),t.boxM(12,0,0,13,2,1,"rubber"),t.boxM(12,1,0,13,1,0,"steelD"),t.box(-4,3,2,-4,7,2,"steel"),t.set(-4,8,2,"tip"),{body:i,top:t,topAt:[-1,5,0],hover:0}}function O_(){let i=new $e;for(let e of[4,-2,-5])qh(i,e,3,4);i.boxM(-7,1,0,7,1,2,"steelD"),i.boxM(3,2,0,7,4,2,"T1"),i.boxM(3,4,2,7,4,2,"T0"),i.boxM(4,5,0,6,5,2,"hull"),i.boxM(7,4,0,7,4,1,"glass"),i.boxM(6,5,0,6,5,1,"T2"),i.boxM(8,1,0,8,1,2,"steel"),i.setM(8,2,2,"lamp"),i.boxM(3,2,3,6,3,3,"T0"),i.boxM(-7,2,0,2,2,3,"steel"),i.boxM(-7,3,3,2,3,3,"hullD"),i.boxM(-7,3,3,-6,3,3,"T1");for(let e of[1,-7])i.boxM(e,2,4,e,2,5,"haz"),i.boxM(e,0,5,e,1,5,"steelD");i.box(-6,3,-2,-6,6,-2,"steel"),i.box(-7,7,-3,-5,7,-1,"hull"),i.box(-8,8,-3,-8,8,-1,"hull"),i.box(-6,8,-4,-6,8,-4,"hull"),i.box(-6,8,0,-6,8,0,"hull"),i.set(-6,8,-2,"lamp");let t=new $e;t.boxM(-2,0,0,1,0,2,"steelD"),t.boxM(-2,1,0,1,2,1,"T1"),t.boxM(-1,3,0,0,3,0,"T2"),t.boxM(-2,1,2,0,3,2,"T1"),t.boxM(-2,3,2,0,3,2,"T2"),t.boxM(-1,1,3,0,2,3,"T0");for(let e=0;e<=6;e++)t.setM(1+e,3+e,2,"steel"),t.setM(e,3+e,2,e<3?"hull":"steel");return t.setM(7,10,2,"steelD"),t.setM(8,10,2,"steelD"),t.setM(8,11,2,"rubber"),{body:i,top:t,topAt:[-2,3,0],hover:0}}function k_(){return{drone:N_(),scout:F_(),crawler:B_(),flak:O_()}}function Hf(){let i=k_(),t={},e={drone:0,scout:0,crawler:0,flak:0},n={drone:0,scout:0,crawler:0,flak:0},s={};for(let r of["drone","scout","crawler","flak"]){let o=i[r],a=o.topAt?[-o.topAt[0],0,-o.topAt[2]]:[0,0,0];t[r]=Vn(o.body,{offset:a}),n[r]=o.hover,o.top&&o.topAt&&(r==="crawler"||r==="flak")&&(s[r]=Vn(o.top),e[r]=o.topAt[1]*Nr)}return{body:t,top:s,topY:e,hover:n}}function Yh(i,t,e){let n=new we;if(n.add(ri(i.body[t],e)),t==="crawler"||t==="flak"){let s=ri(i.top[t],e);s.position.y=i.topY[t],s.name="top",n.add(s)}return n}var qi=[4033535,16726832],Hr=[10274815,16753820],Zh=16764762,Ka=1.45;function Vf(){return{...Hf(),craft:Mf()}}function Gf(){return Fr({instanced:!0}).material}var zf=[];function H_(i){return zf[i]??=Fr({side:i}),zf[i].material}function Wf(i,t,e){let n=Yh(i,t,H_(e));return n.scale.setScalar(Ka),n}function zr(i,t){return Ef(i,t.craft,(e,n)=>{let s=Yh(t,e,n);return s.scale.setScalar(Ka*.9),s})}var Xf=Bf,qf=Of;function Yf(){let i=new On(1,1),t=i.getAttribute("position"),e=new R;for(let n=0;n<t.count;n++){e.fromBufferAttribute(t,n);let s=1+.04*Math.sin(e.x*7+e.y*3)+.03*Math.cos(e.z*9);t.setXYZ(n,e.x*s,e.y*s,e.z*s)}return i.computeVertexNormals(),i}var Zf=55*Math.PI/180,$f=33,Yi=2.4,$h=1.6,Jf=13*pe,Kf=1.5*pe,z_=["drone","scout","crawler","flak"],Qf=.2,ja=class{constructor(t,e){this.terrain=t;this.geos=e;this.scene.background=new pt(1381403),this.scene.fog=new ws(1381403,42,85),this.camera=new Te(36,16/9,1,200);let n=new Mi(12897535,2893364,.7);this.scene.add(n),this.sun=new Ei(16773598,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let s=this.sun.shadow.camera;s.left=-28,s.right=28,s.top=24,s.bottom=-24,s.near=1,s.far=90,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target),this.flash=new sa(16751168,0,12,1.6),this.scene.add(this.flash),Wa(n,this.sun,this.flash);let r=Gf(),o=(c,h)=>{let u=c.clone();u.setAttribute("aFlash",new Ae(new Float32Array(h),1).setUsage(Le)),u.setAttribute("iSide",new Ae(new Float32Array(h),1).setUsage(Le));let{mesh:d,proxy:f}=_f(u,r,h);return np.set(d,f),this.scene.add(d,f),d};this.body={drone:o(e.body.drone,300),scout:o(e.body.scout,160),crawler:o(e.body.crawler,160),flak:o(e.body.flak,160)},this.tops={crawler:o(e.top.crawler,160),flak:o(e.top.flak,160)};let a=new Fe({transparent:!0,depthWrite:!1,blending:hn,side:ze});this.marks=new Tn(new As(.42,.52,24).rotateX(-Math.PI/2),a,160),this.marks.setColorAt(0,new pt),this.marks.count=0,this.marks.frustumCulled=!1,this.marks.renderOrder=3,this.scene.add(this.marks);let l=new pt(Hr[0]).multiplyScalar(2.2);this.pickRing=new $t(new un(2.4,2.4).rotateX(-Math.PI/2),new Fe({map:W_(),color:l,transparent:!0,depthTest:!1,depthWrite:!1,blending:hn,side:ze,toneMapped:!0})),this.pickRing.renderOrder=50,this.pickRing.visible=!1,this.pickRing.layers.set(ve.FX),this.pickKey=new ko(new dr({map:G_("E"),transparent:!0,depthTest:!1,depthWrite:!1})),this.pickKey.scale.set(1.05,1.05,1),this.pickKey.renderOrder=51,this.pickKey.visible=!1,this.pickKey.layers.set(ve.FX),this.scene.add(this.pickRing,this.pickKey),this.crafts=[zr(0,e),zr(1,e)];for(let c of this.crafts)this.scene.add(c.group);this.glow=new Wi(1400,Va(),!0,400),this.smoke=new Wi(900,xf(),!1,16),this.sparks=new Ha(700),this.debris=new za(260,this.glow,this.smoke,!0),this.debris.mesh.layers.set(ve.PIXEL),this.beams=new Oa(1100),this.bars=new ka(600);for(let c of[this.smoke.mesh,this.glow.mesh,this.beams.mesh,this.bars.mesh])c.layers.set(ve.FX);this.scene.add(this.debris.mesh,this.smoke.mesh,this.glow.mesh,this.beams.mesh,this.bars.mesh)}scene=new Bn;camera;target=new R(32,0,24);audio=null;sun;flash;flashLevel=0;body;tops;marks;pickRing;pickKey;structs=new Map;crafts;glow;smoke;sparks;debris;beams;fxScale=1;trauma=0;hurt=0;hitAt=new Map;craftHp=[0,0];craftHit=[-9,-9];camAt=new R;bars;known=new Map;face=new Map;aim=new Map;lastDust=new Map;bulletsSeen=new Map;playerAimYaw=null;shots=[];craftAlt=[Yi,Yi];craftYaw=[0,Math.PI];craftBank=[0,0];craftPos=[[0,0,0],[0,0,0]];craftMode=["fly","fly"];carrying=[null,null];lastHqSpark=[0,0];time=0;fxTime=0;snap=!0;v2={x:0,z:0};d2={x:0,z:0};m4=new jt;q=new Ve;pos=new R;sc=new R;up=new R(0,1,0);markColor=new pt;sunOffset=new R(-13,24,-9);ray=new oa;ndc=new $;plane=new En(new R(0,1,0),0);hit=new R;quad=new Float32Array(8);bx0=0;bx1=64;bz0=0;bz1=48;setLowEffects(t){this.fxScale=t?.35:1,this.glow.limit=Math.round(1400*(t?.4:1)),this.smoke.limit=Math.round(900*(t?.4:1)),this.sparks.limit=Math.round(700*(t?.3:1)),this.debris.limit=Math.round(260*(t?.25:1))}n(t){return Math.max(1,Math.round(t*this.fxScale))}shake(t,e,n){let s=Math.hypot(e-this.target.x,n-this.target.z),r=Math.max(0,1-s/24);this.trauma=Math.min(1,this.trauma+t*r)}dustRing(t,e,n,s){let r=this.ground(t,e),o=this.n(n);for(let a=0;a<o;a++){let l=a/o*Math.PI*2+Math.random()*.3,c=s*(.8+Math.random()*.4);this.smoke.emit(t+Math.cos(l)*.3,r+.12,e+Math.sin(l)*.3,{vx:Math.cos(l)*c,vy:.25+Math.random()*.2,vz:Math.sin(l)*c,life:.8+Math.random()*.4,s0:.35,s1:1.25,color:11051698,alpha:.5,drag:2.6,spin:(Math.random()-.5)*2})}}attachTerrain(){this.scene.add(this.terrain.group)}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}reset(t){for(let e of this.structs.values())this.scene.remove(e.group);this.structs.clear(),this.known.clear(),this.face.clear(),this.aim.clear(),this.lastDust.clear(),this.bulletsSeen.clear(),this.shots=[],this.glow.clear(),this.smoke.clear(),this.sparks.clear(),this.debris.clear(),this.hitAt.clear(),this.trauma=0,this.hurt=0,this.craftHp=[t.state.crafts[0].hp,t.state.crafts[1].hp],this.craftHit=[-9,-9],this.craftAlt=[Yi,Yi],this.craftMode=["fly","fly"],this.carrying=[null,null],this.snap=!0;for(let e of t.state.units)this.known.set(e.id,{x:Jt(e.x),z:Jt(e.y),type:e.type,side:e.side,carried:e.state==="carried",hp:e.hp})}viewQuad(t){this.camera.updateMatrixWorld(),V_.forEach(([e,n],s)=>{this.ndc.set(e,n),this.ray.setFromCamera(this.ndc,this.camera),this.ray.ray.intersectPlane(this.plane,this.hit)&&(t[s*2]=this.hit.x,t[s*2+1]=this.hit.z)})}ground(t,e){return this.terrain.field.ground(t,e)}aimPoint(t,e,n){this.camera.updateMatrixWorld(),this.ndc.set(t,e),this.ray.setFromCamera(this.ndc,this.camera);let s=this.ray.ray,r=n.state.crafts[1],o=this.craftPos[1];if(r.respawn===0&&r.mode==="fly"&&o&&(this.plane.constant=-o[1],s.intersectPlane(this.plane,this.hit)&&Math.hypot(this.hit.x-o[0],this.hit.z-o[2])<1.4))return this.plane.constant=0,{x:o[0],z:o[2],onCraft:!0};let a=0,l=!1;for(let c=0;c<4&&(this.plane.constant=-a,!!s.intersectPlane(this.plane,this.hit));c++)l=!0,a=this.ground(this.hit.x,this.hit.z);return this.plane.constant=0,l?{x:this.hit.x,z:this.hit.z,onCraft:!1}:null}inView(t,e,n=2){return t>this.bx0-n&&t<this.bx1+n&&e>this.bz0-n-2&&e<this.bz1+n}updateBounds(){let t=this.quad;this.viewQuad(t),this.bx0=Math.min(t[0]??0,t[6]??0),this.bx1=Math.max(t[2]??0,t[4]??0),this.bz0=Math.min(t[5]??0,t[7]??0),this.bz1=Math.max(t[1]??0,t[3]??0)}vol(t,e){let n=Math.hypot(t-this.target.x,e-this.target.z);return Math.max(0,1-n/26)}explode(t,e,n,s,r=!0,o=4867922){if(r&&this.audio?.explosion(s,this.vol(t,n)),this.shake(.14*s,t,n),!this.inView(t,n,6))return;let a=this.glow,l=this.ground(t,n);a.emit(t,e+.2,n,{life:.16,s0:1.8*s,s1:3.2*s,color:16774358,alpha:.6});let c=this.n(4+Math.round(s*5));for(let d=0;d<c;d++){let f=Math.random()*Math.PI*2,g=(1.6+Math.random()*3.2)*Math.min(1.4,s);this.debris.emit(t,e+.35,n,Math.cos(f)*g,4+Math.random()*4.5,Math.sin(f)*g,(.08+Math.random()*.06)*Math.min(1.5,s),d%3===0?o:d%3===1?14209732:3815490,l,d%2===0?.5+Math.random()*.5:0)}let h=this.n(8+s*8);for(let d=0;d<h;d++){let f=Math.random()*Math.PI*2,g=(.6+Math.random()*1.8)*s;a.emit(t,e+.4,n,{vx:Math.cos(f)*g,vy:1.5+Math.random()*2.5,vz:Math.sin(f)*g,life:.9+Math.random()*.9,s0:.16,s1:.05,color:d%3?16751162:16765562,grav:2.6,drag:1.4,delay:.05+Math.random()*.1})}this.sparks.burst(t,e+.3,n,this.n(12+s*10),7*Math.min(1.5,s),6,16756800,l+.03,.55);for(let d=0;d<6;d++){let f=Math.random()*Math.PI*2,g=Math.random()*.35*s;a.emit(t+Math.cos(f)*g,e+.2+Math.random()*.3,n+Math.sin(f)*g,{vx:Math.cos(f)*.6,vy:.8+Math.random()*.8,vz:Math.sin(f)*.6,life:.45+Math.random()*.3,s0:.6*s,s1:(1.6+Math.random()*.6)*s,color:d%2?16742948:16760906,alpha:.95,delay:d*.03,drag:2})}let u=this.n(4+Math.round(s*3));for(let d=0;d<u;d++)this.smoke.emit(t+(Math.random()-.5)*.6*s,e+.3+Math.random()*.3,n+(Math.random()-.5)*.6*s,{vx:.25+Math.random()*.3,vy:.9+Math.random()*.8,vz:-.1-Math.random()*.2,life:1.6+Math.random()*.9,s0:.5*s,s1:(1.8+Math.random()*.8)*s,color:d%2?2039333:3420732,alpha:.85,delay:.05+d*.04,spin:(Math.random()-.5)*1.5,drag:.6});this.flash.position.set(t,e+1.2,n),this.flashLevel=Math.max(this.flashLevel,20*s)}onTick(t){let{state:e}=t,n=new Set;for(let r of e.units){n.add(r.id);let o=Jt(r.x),a=Jt(r.y),l=this.known.get(r.id);!l&&this.inView(o,a)&&this.glow.emit(o,this.ground(o,a)+.5,a,{life:.6,s0:.4,s1:2.2,color:Hr[r.side],alpha:.9}),l&&r.hp<l.hp&&(this.hitAt.set(r.id,this.fxTime),r.type==="crawler"&&this.shake(.08,o,a)),l?(l.x=o,l.z=a,l.carried=r.state==="carried",l.hp=r.hp):this.known.set(r.id,{x:o,z:a,type:r.type,side:r.side,carried:r.state==="carried",hp:r.hp})}for(let[r,o]of this.known){if(n.has(r)||(this.known.delete(r),this.face.delete(r),this.aim.delete(r),this.lastDust.delete(r),this.hitAt.delete(r),o.carried))continue;let a=this.ground(o.x,o.z),l=e.structures.find(c=>c.kind==="rig"&&Math.abs(Jt(c.x)-o.x)<.9&&Math.abs(Jt(c.y)-o.z)<.9);if(o.type==="drone"&&l){if(!this.inView(o.x,o.z))continue;this.glow.emit(o.x,a+.5,o.z,{life:.5,s0:.4,s1:1.6,color:qi[o.side],alpha:.9});for(let c=0;c<6;c++)this.glow.emit(o.x,a+.4,o.z,{vx:(Math.random()-.5)*.8,vy:2+Math.random()*1.5,vz:(Math.random()-.5)*.8,life:.6,s0:.22,s1:.06,color:Hr[o.side],delay:c*.04})}else this.explode(o.x,a+.3,o.z,o.type==="drone"?.6:o.type==="scout"?.8:1.15,!0,qi[o.side])}for(let r of e.shots){let o=e.units.find(x=>x.x===r.x1&&x.y===r.y1&&x.side===r.side);o&&this.aim.set(o.id,Math.atan2(-(r.y2-r.y1),r.x2-r.x1));let a=Jt(r.x2),l=Jt(r.y2),c=this.ground(a,l)+.4,h=!1;for(let x=0;x<2;x++){let m=e.crafts[x],p=this.craftPos[x];m&&p&&m.side!==r.side&&m.respawn===0&&Math.abs(m.x-r.x2)<200&&Math.abs(m.y-r.y2)<200&&(c=p[1]+.1,h=!0)}let u=o?.type==="flak";o?.type==="crawler"&&this.shake(.06,Jt(r.x1),Jt(r.y1));let d=Jt(r.x1),f=Jt(r.y1),g=this.ground(d,f)+(u?1.15:.5);if(u&&h&&(a+=(Math.random()-.5)*.9,c+=(Math.random()-.3)*.7,l+=(Math.random()-.5)*.9),this.shots.push({x1:d,y1:g,z1:f,x2:a,z2:l,y2:c,side:r.side,born:this.fxTime,flak:u}),!(!this.inView(a,l)&&!this.inView(d,f)))if(u)this.flakBurst(d,g,f,a,c,l);else{this.glow.emit(a,c,l,{life:.16,s0:.7,s1:.2,color:16773826});let x=o?.type==="crawler";this.sparks.burst(a,c,l,this.n(x?9:4),x?5:3.5,3.5,r.side===0?9225471:16752752,h?c-3:this.ground(a,l)+.03,.32),this.audio?.laser(this.vol(a,l)*.8)}}let s=new Set(e.bullets);for(let[r,{x:o,z:a,ttl:l,y:c}]of this.bulletsSeen)if(!s.has(r)&&(this.bulletsSeen.delete(r),l>1&&this.inView(o,a))){let h=this.ground(o,a),u=Math.max(h+.3,c);this.glow.emit(o,u,a,{life:.18,s0:.8,s1:.2,color:16764762}),this.sparks.burst(o,u,a,this.n(6),4,3.5,16760896,h+.03,.35)}for(let r of e.bullets){let o=this.bulletsSeen.get(r);if(o){let a=this.craftPos[r.side===0?1:0],l=o.air&&a?a[1]:this.ground(Jt(r.x),Jt(r.y))+.35;o.x=Jt(r.x),o.z=Jt(r.y),o.ttl=r.ttl,o.y+=(l-o.y)*(o.air?.4:.22)}else{let a=r.side,l=(this.craftPos[a]?.[1]??1)-.1;r.side===0&&this.audio?.shot(.9),this.bulletsSeen.set(r,{x:Jt(r.x),z:Jt(r.y),ttl:r.ttl,y:l,air:this.aimedAtCraft(t,r)})}}for(let r of e.events)if(r.kind==="craftDown"){let o=this.craftPos[r.side]??[0,0,0];this.explode(o[0],o[1],o[2],1.7,!0,qi[r.side]);let a=this.ground(o[0],o[2]);for(let l=0;l<this.n(5);l++){let c=Math.random()*Math.PI*2;this.debris.emit(o[0],o[1],o[2],Math.cos(c)*2.2,1+Math.random()*2,Math.sin(c)*2.2,.17+Math.random()*.08,l%2?qi[r.side]:2763574,a,1.6)}r.side===0?(this.trauma=Math.min(1,this.trauma+.85),this.hurt=1):this.shake(.5,o[0],o[2])}else if(r.kind==="captured"){let o=e.structures.find(a=>a.id===r.structureId);if(o){let a=Jt(o.x),l=Jt(o.y);this.audio?.claim(r.side===0),this.inView(a,l,4)&&(this.glow.emit(a,.4,l,{life:.9,s0:1,s1:7,color:qi[r.side],alpha:.8}),this.glow.emit(a,2.95,l,{life:.8,s0:1,s1:3.5,color:Zh,alpha:.9}))}}else if(r.kind==="hqHit"&&this.fxTime-(this.lastHqSpark[r.side]??0)>.14){this.lastHqSpark[r.side]=this.fxTime;let o=e.structures.find(a=>a.kind==="hq"&&a.side===r.side);if(o){let a=Jt(o.x)+(Math.random()-.5)*2,l=Jt(o.y)+(Math.random()-.5)*1.4;this.inView(a,l)&&(this.glow.emit(a,1.1+Math.random()*.4,l,{life:.3,s0:.4,s1:1.2,color:16751162}),this.smoke.emit(a,1.3,l,{vx:.2,vy:1,life:1.2,s0:.4,s1:1.3,color:2762800,alpha:.7,delay:.05}))}}else r.kind==="hqHit"&&r.side===0&&this.audio?.alert();e.crafts.forEach((r,o)=>{let a=r.respawn>0?"down":r.mode,l=this.craftPos[o]??[0,0,0];a!==this.craftMode[o]&&a!=="down"&&this.craftMode[o]!=="down"&&this.inView(l[0],l[2])&&this.dustRing(l[0],l[2],12,2.4),this.craftMode[o]=a;let c=this.carrying[o],h=r.carrying===null&&c!==null&&c!==void 0&&a!=="down";o===0&&(r.carrying!==null&&c===null?this.audio?.pickup():h&&this.audio?.drop()),h&&this.inView(l[0],l[2])&&this.dustRing(l[0],l[2],9,1.8),this.carrying[o]=r.carrying,r.respawn===0&&r.hp<(this.craftHp[o]??0)&&(this.craftHit[o]=this.fxTime,this.inView(l[0],l[2])&&this.sparks.burst(l[0],l[1],l[2],this.n(5),4,2.5,16765056,this.ground(l[0],l[2])+.03,.35),o===0&&(this.trauma=Math.min(1,this.trauma+.2),this.hurt=Math.min(1,this.hurt+.55))),this.craftHp[o]=r.respawn>0?Bt.hp:r.hp})}aimedAtCraft(t,e){let n=t.state.crafts[e.side],s=t.state.crafts[e.side===0?1:0];if(n.mode!=="fly"||s.respawn>0||s.mode!=="fly")return!1;let r=s.x-e.x,o=s.y-e.y,a=Math.hypot(r,o),l=Math.hypot(e.dx,e.dy);return a>9e3||l===0?!1:a<1200||(r*e.dx+o*e.dy)/(a*l)>.9}flakBurst(t,e,n,s,r,o){let a=this.glow;a.emit(t,e+.1,n,{life:.12,s0:.9,s1:.3,color:16767120});let l=.05;a.emit(s,r,o,{life:.35,s0:1,s1:3.4,color:16752704,alpha:.95,delay:l}),a.emit(s,r,o,{life:.12,s0:1.3,s1:.5,color:16777215,delay:l});for(let h=0;h<8;h++){let u=Math.random()*Math.PI*2,d=2+Math.random()*2.5;a.emit(s,r,o,{vx:Math.cos(u)*d,vy:(Math.random()-.3)*3,vz:Math.sin(u)*d,life:.3+Math.random()*.2,s0:.16,s1:.05,color:16765562,grav:6,delay:l})}let c=this.n(4);for(let h=1;h<=c;h++){let u=h/(c+1);this.smoke.emit(t+(s-t)*u,e+(r-e)*u,n+(o-n)*u,{vy:.25,life:.6+u*.3,s0:.12,s1:.45,color:9078164,alpha:.4,delay:u*l})}for(let h=0;h<this.n(3);h++)this.smoke.emit(s+(Math.random()-.5)*.5,r+(Math.random()-.5)*.3,o+(Math.random()-.5)*.5,{vx:.2,vy:.15,life:1.1+Math.random()*.5,s0:.6,s1:1.7,color:h?2499628:3815234,alpha:.8,delay:l+h*.03,spin:(Math.random()-.5)*2,drag:1.5});this.audio?.flak(this.vol(s,o)*.9)}emitTrail(t,e,n,s,r,o,a){if(this.fxTime-(this.lastDust.get(t)??-1e9)<o)return;this.lastDust.set(t,this.fxTime);let l=Math.cos(r),c=-Math.sin(r);this.smoke.emit(e-l*.4+(Math.random()-.5)*.2,n+.1,s-c*.4+(Math.random()-.5)*.2,{vx:-l*.3,vy:.35,vz:-c*.3,life:.8,s0:.25*a,s1:.9*a,color:11709628,alpha:.5,spin:1})}frame(t,e,n,s){let{state:r}=t;this.time+=s,this.fxTime+=s;let o=this.time;this.terrain.update(o);let a=r.crafts[0],l=r.structures.find(f=>f.kind==="hq"&&f.side===0),c,h;a.respawn>0?(c=Jt(l?.x??0),h=Jt(l?.y??0)):(e.get(Os(0),a.x,a.y,n,this.v2),c=this.v2.x,h=this.v2.z);let u=this.terrain.field;if(c=Math.max(10,Math.min(u.W-10,c)),h=Math.max(6,Math.min(u.H-3,h)),this.snap)this.target.set(c,0,h),this.snap=!1;else{let f=1-Math.exp(-s*7);this.target.x+=(c-this.target.x)*f,this.target.z+=(h-this.target.z)*f}let d=this.camera;if(d.position.set(this.target.x,$f*Math.sin(Zf),this.target.z+$f*Math.cos(Zf)),d.lookAt(this.target),this.updateBounds(),this.sun.position.copy(this.target).add(this.sunOffset),this.sun.target.position.set(this.target.x,0,this.target.z-3),this.sun.target.updateMatrixWorld(),this.trauma=Math.max(0,this.trauma-s*1.5),this.hurt=Math.max(0,this.hurt-s*2.2),this.trauma>0){let f=this.trauma*this.trauma*.55,g=this.fxTime,x=f*(Math.sin(g*53.1)*.6+Math.sin(g*21.7+1.3)*.4),m=f*.5*(Math.sin(g*47.3+2.1)*.6+Math.sin(g*17.9)*.4),p=f*(Math.sin(g*41.9+.7)*.6+Math.sin(g*25.3+2.9)*.4);d.position.x+=x,d.position.y+=m,d.position.z+=p,this.camAt.copy(this.target),this.camAt.x+=x*.8,this.camAt.z+=p*.8,d.lookAt(this.camAt)}this.flashLevel*=Math.exp(-s*9),this.flash.intensity=this.flashLevel,this.renderStructures(t,o),this.renderUnits(t,e,n,o),this.renderShots(t,n),r.crafts.forEach((f,g)=>this.renderCraft(t,e,g,n,s,o)),this.debris.update(s),this.glow.update(s),this.smoke.update(s),this.sparks.update(s,this.beams),this.beams.flush(),this.bars.flush()}renderStructures(t,e){for(let n of t.state.structures){let s=Jt(n.x),r=Jt(n.y),o=this.structs.get(n.id);if(!o){if(n.kind==="hq"){let c=Xf(n.side??0);c.group.position.set(s,0,r),o={kind:"hq",side:n.side,hq:c,group:c.group}}else{let c=qf();c.group.position.set(s,0,r),o={kind:"rig",side:null,rig:c,group:c.group},c.setSide(n.side),o.side=n.side}this.scene.add(o.group),this.structs.set(n.id,o)}let a=this.inView(s,r,4);if(o.group.visible=a,!a)continue;let l=.5+.5*Math.sin(e*3+n.id);if(o.hq){let c=n.side??0,h=o.hq.beacon;o.hq.update(e),this.glow.draw(s+h.x,h.y,r+h.z,.6+.3*l,Hr[c],.7),this.glow.draw(s+h.x,h.y,r+h.z,.22,16777215,1);let u=Math.max(0,n.hp)/Ns;this.bars.bar(s,3.5,r,2.2,u,u>.3?6479994:16738890)}else if(o.rig){o.side!==n.side&&(o.rig.setSide(n.side),o.side=n.side);let c=o.rig;c.update(e+n.id*.37),c.crystal.rotation.y=e*1.2+n.id,c.crystal.position.y=2.95+Math.sin(e*2+n.id)*.06,this.glow.draw(s,c.crystal.position.y,r,1+.4*l,Zh,.75),c.halo.opacity=.65+.3*l;for(let h of[0,1]){let u=c.pips[h]??[];for(let d=0;d<u.length;d++){let f=u[d];f&&(f.visible=d<n.capture[h])}}}}}renderUnits(t,e,n,s){let r={drone:0,scout:0,crawler:0,flak:0},o={crawler:0,flak:0},a=0,l=t.state.crafts[0],c=l?Dr(t.state,l):null;this.pickRing.visible=!1,this.pickKey.visible=!1;for(let h of t.state.units){if(h.state==="carried")continue;let u=e.get(h.id,h.x,h.y,n,this.v2),d=u.x,f=u.z;if(!this.inView(d,f,1))continue;let g=e.delta(h.id,this.d2),x=Math.abs(g.x)+Math.abs(g.z)>.004,m=this.face.get(h.id);if(x){let C=Math.atan2(-g.z,g.x);m=m===void 0?C:m+jf(m,C)*.25,this.face.set(h.id,m)}m===void 0&&(m=h.side===0?0:Math.PI);let p=this.ground(d,f),_=p+this.geos.hover[h.type];h.type==="drone"&&(_+=Math.sin(s*5+h.id)*.05);let y=this.body[h.type],v=r[h.type]++;if(v>=y.instanceMatrix.count)continue;let P=this.hitAt.get(h.id),T=P===void 0?0:Math.max(0,1-(this.fxTime-P)/Qf);tp(y)[v]=T,this.q.setFromAxisAngle(this.up,m),this.pos.set(d,_,f);let A=Ka*(h.state==="waiting"?.92+.05*Math.sin(s*4):1);if(this.sc.set(A,A,A),this.m4.compose(this.pos,this.q,this.sc),y.setMatrixAt(v,this.m4),ep(y)[v]=h.side,h.type==="crawler"||h.type==="flak"){let C=this.tops[h.type],E=o[h.type]++;this.q.setFromAxisAngle(this.up,this.aim.get(h.id)??m),this.pos.set(d,_+this.geos.topY[h.type]*A,f),this.sc.set(A,A,A),this.m4.compose(this.pos,this.q,this.sc),C.setMatrixAt(E,this.m4),ep(C)[E]=h.side,tp(C)[E]=T}if(x&&h.type!=="drone"&&this.emitTrail(h.id,d,p,f,m,h.type==="scout"?.07:.12,h.type==="scout"?.8:1.1),h===c){let C=.5+.5*Math.sin(s*6);this.pickRing.visible=!0,this.pickRing.position.set(d,p+.08,f),this.pickRing.scale.setScalar(1.1-.2*C),this.pickRing.rotation.y=s*.8,this.pickRing.material.opacity=.55+.45*C,this.pickKey.visible=!0,this.pickKey.position.set(d,_+1.55+.12*Math.sin(s*4),f)}if(h.state==="waiting"&&h.side===0&&a<160){this.pos.set(d,p+.06,f);let C=1.3+.15*Math.sin(s*5);this.sc.set(C,1,C),this.q.identity(),this.m4.compose(this.pos,this.q,this.sc),this.marks.setMatrixAt(a,this.m4),this.markColor.setHex(qi[0]).multiplyScalar(.7+.3*Math.sin(s*5)),this.marks.setColorAt(a++,this.markColor)}if(h.state==="active"&&h.power<=0&&a<160&&(this.pos.set(d,p+.06,f),this.sc.set(1.2,1,1.2),this.q.identity(),this.m4.compose(this.pos,this.q,this.sc),this.marks.setMatrixAt(a,this.m4),this.markColor.setRGB(.5,.5,.5),this.marks.setColorAt(a++,this.markColor)),h.state==="active"&&h.hp<_e[h.type].hp){let C=h.hp/_e[h.type].hp;this.bars.bar(d,_+(h.type==="drone"?.7:1.35),f,.8,C,C>.35?6479994:16738890)}}for(let h of z_)Qa(this.body[h],r[h]);Qa(this.tops.crawler,o.crawler),Qa(this.tops.flak,o.flak),Qa(this.marks,a)}renderShots(t,e){let n=this.fxTime,s=0;for(let r of this.shots){let o=n-r.born;if(o>(r.flak?.22:.17)||(this.shots[s++]=r,!this.inView(r.x1,r.z1,4)&&!this.inView(r.x2,r.z2,4)))continue;let a=1-o/(r.flak?.22:.17);if(r.flak){let l=Math.min(1,o/.05),c=Math.min(.85,Math.max(0,l-.6)+o*2.5),h=(u,d,f)=>u+(d-u)*f;this.beams.add(h(r.x1,r.x2,c),h(r.y1,r.y2,c),h(r.z1,r.z2,c),h(r.x1,r.x2,l),h(r.y1,r.y2,l),h(r.z1,r.z2,l),.2,16767120,a)}else this.beams.add(r.x1,r.y1,r.z1,r.x2,r.y2,r.z2,.16,r.side===0?4888319:16730682,a)}this.shots.length=s;for(let r of t.state.bullets){let o=Jt(r.x+r.dx*e),a=Jt(r.y+r.dy*e);if(!this.inView(o,a))continue;let l=this.bulletsSeen.get(r)?.y??1,c=o-Jt(r.dx)*.9,h=a-Jt(r.dy)*.9;this.beams.add(c,l+.05,h,o,l,a,.14,16758858,.9),this.glow.draw(o,l,a,.6,16764762,.9)}}renderCraft(t,e,n,s,r,o){let a=t.state.crafts[n],l=this.crafts[n];if(!a||!l)return;if(a.respawn>0){l.group.visible=!1,this.craftAlt[n]=Yi,n===0&&this.audio?.engine("off",0,!1);return}let c=e.get(Os(n),a.x,a.y,s,this.v2),h=c.x,u=c.z,d=Math.max(0,1-(this.fxTime-(this.craftHit[n]??-9))/Qf);l.material.emissive.setRGB(d*(.7+d*.4),d*d*.8,d*d*.75);let f=e.delta(Os(n),this.d2),g=Math.hypot(f.x,f.z)/Jt(Bt.flySpeed),m=(n===0?this.playerAimYaw:null)??Math.atan2(-a.fy,a.fx),p=this.craftYaw[n]??0,_=jf(p,m),y=p+_*Math.min(1,r*12);this.craftYaw[n]=y;let v=a.mode==="fly"?Yi:0,P=this.craftAlt[n]??Yi,T=P+(v-P)*Math.min(1,r*5);this.craftAlt[n]=T;let A=this.ground(h,u),E=(a.mode==="fly"?Math.max(A,0):A)+T;if(this.craftPos[n]=[h,E+.2,u],n===0&&this.audio?.engine(a.mode,Math.min(1,g),a.carrying!==null),!this.inView(h,u,4)){l.group.visible=!1;return}l.group.visible=!0,l.group.position.set(h,E,u);let b=T>.8;l.dart.visible=b,l.walker.visible=!b;let D=Math.cos(y),k=-Math.sin(y);if(b){let B=Math.sin(o*2.4+n)*.08;l.dart.position.y=B;let J=this.craftBank[n]??0,G=J+(Math.max(-.5,Math.min(.5,-_*2))-J)*Math.min(1,r*6);this.craftBank[n]=G,l.dart.rotation.set(G,y,g>.2?-.08:0,"YXZ");let tt=g>.2,W=h-D*Jf,ot=u-k*Jf,ht=E+B,_t=tt?1.4+Math.random()*.3:.55+Math.random()*.15,st=n===0?7325951:16747114;for(let Mt of[-Kf,Kf]){let H=-k*Mt,K=D*Mt;this.beams.add(W+H,ht,ot+K,W+H-D*_t,ht,ot+K-k*_t,.22,st,.95),this.glow.draw(W+H,ht,ot+K,.75,st,.9)}tt&&this.emitTrailGlow(n,W-D*.6,ht,ot-k*.6,st),this.damageSmoke(n,a.hp/Bt.hp,W,ht+.1,ot)}else{let B=g>.05;l.walker.rotation.y=y,l.legs.forEach((J,G)=>{let tt=G===0||G===3?0:Math.PI;J.rotation.z=B?Math.sin(o*11+tt)*.45:0}),l.walker.position.y=B?Math.abs(Math.sin(o*11))*.05:0,l.walker.position.y+=Math.max(0,T),B&&this.emitTrail(-10-n,h,A,u,y,.12,1.1)}let F=a.carrying===null?void 0:t.state.units.find(B=>B.id===a.carrying);if(l.cable.visible=!!F&&b,l.carry.visible=!!F&&b,F&&b){l.cable.position.set(0,-$h/2-.1,0),l.cable.scale.set(1,$h-.15,1),l.carry.position.set(0,-$h-.45,0),l.carry.rotation.y=y,l.hook.position.y=.47;for(let B of l.carry.children)B.visible=B.name===F.type||B===l.hook}}damageSmoke(t,e,n,s,r){if(e>=.5)return;let o=-30-t,a=(.03+e*.12)/Math.max(.35,this.fxScale);if(this.fxTime-(this.lastDust.get(o)??-1e9)<a)return;this.lastDust.set(o,this.fxTime);let l=e<.25;this.smoke.emit(n+(Math.random()-.5)*.2,s,r+(Math.random()-.5)*.2,{vx:.15,vy:.6,life:1.1+Math.random()*.5,s0:.25,s1:l?1.2:.9,color:l?1907746:4867922,alpha:l?.8:.6,spin:(Math.random()-.5)*2,drag:.6}),l&&Math.random()<.5&&this.glow.emit(n,s,r,{vy:.5,life:.3,s0:.35,s1:.1,color:16742948,alpha:.9})}emitTrailGlow(t,e,n,s,r){let o=-20-t;this.fxTime-(this.lastDust.get(o)??-1e9)<.03||(this.lastDust.set(o,this.fxTime),this.glow.emit(e,n,s,{life:.3,s0:.45,s1:.1,color:r,alpha:.7}))}},V_=[[-1,-1],[1,-1],[1,1],[-1,1]];function jf(i,t){let e=t-i;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function G_(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e&&(e.fillStyle="rgba(6,8,14,0.9)",e.beginPath(),e.roundRect(6,10,116,112,24),e.fill(),e.fillStyle="#ffd23f",e.beginPath(),e.roundRect(14,14,100,96,18),e.fill(),e.fillStyle="#fff2b0",e.fillRect(28,20,72,6),e.fillStyle="#14161c",e.font="bold 74px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,66));let n=new dn(t);return n.colorSpace=fe,n}function W_(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");if(e){let r=e.createRadialGradient(128,128,0,128,128,128);r.addColorStop(.55,"rgba(255,255,255,0)"),r.addColorStop(.72,"rgba(255,255,255,0.35)"),r.addColorStop(.76,"rgba(255,255,255,1)"),r.addColorStop(.82,"rgba(255,255,255,1)"),r.addColorStop(.86,"rgba(255,255,255,0.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,256,256),e.fillStyle="rgba(255,255,255,1)";for(let o=0;o<4;o++)e.save(),e.translate(128,128),e.rotate(o*Math.PI/2),e.beginPath(),e.moveTo(0,-128*.56),e.lineTo(-14,-128*.7),e.lineTo(14,-128*.7),e.closePath(),e.fill(),e.restore()}let n=new dn(t);return n.colorSpace=fe,n}var np=new Map;function tp(i){return i.geometry.getAttribute("aFlash").array}function ep(i){return i.geometry.getAttribute("iSide").array}function Qa(i,t){i.count=t;let e=np.get(i);e&&(e.count=t);for(let n of["aFlash","iSide"]){let s=i.geometry.getAttribute(n);s&&(s.clearUpdateRanges(),s.addUpdateRange(0,Math.max(1,t)),s.needsUpdate=!0)}i.instanceMatrix.clearUpdateRanges(),i.instanceMatrix.addUpdateRange(0,Math.max(1,t)*16),i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.clearUpdateRanges(),i.instanceColor.addUpdateRange(0,Math.max(1,t)*3),i.instanceColor.needsUpdate=!0)}function ip(i,t,e=160,n=112){let s=e*2,r=n*2,o=new Bn,a=new Mi(13687039,4208712,1.4),l=new Ei(16777215,2.6);l.position.set(-2,4,3),o.add(a,l),a.layers.enableAll(),l.layers.enableAll();let c=new Te(30,s/r,.1,50);c.layers.set(ve.PIXEL);let h=new Ee(s,r,{colorSpace:fe}),u=new Uint8Array(s*r*4),d=document.createElement("canvas");d.width=s,d.height=r;let f=d.getContext("2d"),g=document.createElement("canvas");g.width=e,g.height=n;let x=g.getContext("2d"),m={},p=i.getRenderTarget(),_=i.getClearColor(new pt),y=i.getClearAlpha();i.setClearColor(0,0);for(let v of ii){let P=Wf(t,v,0);P.rotation.y=.65,o.add(P);let T=v==="drone"?.95:1.55,A=v==="drone"?0:.25;if(c.position.set(T*1.6,A+T*1.25,T*2.2),c.lookAt(0,A,0),i.setRenderTarget(h),i.clear(),i.render(o,c),i.readRenderTargetPixels(h,0,0,s,r,u),o.remove(P),f&&x){let C=f.createImageData(s,r);for(let E=0;E<r;E++)C.data.set(u.subarray((r-1-E)*s*4,(r-E)*s*4),E*s*4);f.putImageData(C,0,0),x.clearRect(0,0,e,n),x.drawImage(d,0,0,e,n),m[v]=g.toDataURL()}else m[v]=""}return i.setRenderTarget(p),i.setClearColor(_,y),h.dispose(),m}var We=16,tl=.5,Jh=-.2;function el(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function nl(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=el(e,n),c=el(e+1,n),h=el(e,n+1),u=el(e+1,n+1);return l+(c-l)*o+(h-l)*a+(l-c-h+u)*o*a}function Qh(i){let t=i%2147483647||1;return()=>(t=t*16807%2147483647)/2147483647}function sp(i,t,e){let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function rp(i,t){let e=new Uint8Array(i.w*i.h),n=[];for(let s=0;s<i.tiles.length;s++){if(e[s]||i.tiles[s]!==t)continue;let r=[],o=[s];for(e[s]=1;o.length;){let a=o.pop()??0,l=a%i.w,c=(a-l)/i.w;r.push([l,c]);for(let[h,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=l+h,f=c+u;if(d<0||f<0||d>=i.w||f>=i.h)continue;let g=f*i.w+d;!e[g]&&i.tiles[g]===t&&(e[g]=1,o.push(g))}}n.push(r)}return n}function X_(i){let t=[],e=[];for(let n=0;n<i.w;n++){let s=-1,r=-1;for(let o=0;o<i.h;o++)i.tiles[o*i.w+n]===3&&(s<0&&(s=o),r=o);s<0?(e.length&&t.push(e),e=[]):e.push({x:n,top:s,bot:r})}return e.length&&t.push(e),t.map(n=>{let s=n.length,r=0,o=0,a=0,l=0,c=0;for(let p of n){let _=p.x+.5,y=(p.top+p.bot+1)/2;r+=_,o+=y,a+=_*_,l+=_*y,c+=p.bot+1-p.top}let h=s*a-r*r,u=s>1&&h!==0?(s*l-r*o)/h:0,d=(o-u*r)/s,f=n[0],g=n[s-1],x=(f?.x??0)===0?-We-2:(f?.x??0)+.15,m=(g?.x??0)===i.w-1?i.w+We+2:(g?.x??0)+.85;return{x0:x,x1:m,a:d,b:u,half:c/s/2*.82}})}var Kh=class{constructor(t){this.map=t;this.W=t.w,this.H=t.h;for(let e of rp(t,1)){let n=0,s=0;for(let[r,o]of e)n+=r+.5,s+=o+.5;this.craters.push({x:n/e.length,z:s/e.length,r:Math.sqrt(e.length/Math.PI)+.25})}for(let e of rp(t,2)){let n=1/0,s=-1/0,r=1/0,o=-1/0;for(let[h,u]of e)n=Math.min(n,h),s=Math.max(s,h),r=Math.min(r,u),o=Math.max(o,u);let a=s-n>=o-r,l=(r+o)/2+.5,c=(n+s)/2+.5;this.ridges.push(a?{ax:n+.3,az:l,bx:s+.7,bz:l}:{ax:c,az:r+.3,bx:c,bz:o+.7})}this.lava=X_(t),t.hq.forEach(([e,n])=>this.pads.push({x:e+.5,z:n+.5,r:2.4}));for(let[e,n]of t.rigs)this.pads.push({x:e+.5,z:n+.5,r:1.6});this.gw=Math.round((this.W+2*We)*4)+1,this.gh=Math.round((this.H+2*We)*4)+1,this.grid=new Float32Array(this.gw*this.gh);for(let e=0;e<this.gh;e++)for(let n=0;n<this.gw;n++)this.grid[e*this.gw+n]=this.raw(n/4-We,e/4-We)}craters=[];ridges=[];lava;pads=[];W;H;grid;gw;gh;outside(t,e){let n=Math.max(-t,t-this.W,0),s=Math.max(-e,e-this.H,0);return Math.hypot(n,s)}lavaDist(t,e){let n=1/0;for(let s of this.lava){let r=Math.max(s.x0,Math.min(s.x1,t)),o=1/Math.sqrt(1+s.b*s.b),a=Math.abs(e-(s.a+s.b*t))*o,l=Math.abs(t-r)/o,c=Math.hypot(a,l)-s.half;c<n&&(n=c)}return n}ridgeAmount(t,e){let n=0;for(let s of this.ridges){let r=s.bx-s.ax,o=s.bz-s.az,a=r*r+o*o,l=Math.max(0,Math.min(1,((t-s.ax)*r+(e-s.az)*o)/a)),c=Math.hypot(t-(s.ax+r*l),e-(s.az+o*l)),h=.95;if(c<h){let u=l*Math.sqrt(a),d=1.25+.45*nl(u*.9+s.ax,s.az);n=Math.max(n,d*(1-c/h))}}return n}craterAt(t,e){let n=0;for(let s of this.craters){let r=Math.hypot(t-s.x,e-s.z);r<s.r&&(n=Math.max(n,1-r/s.r))}return n}raw(t,e){let n=.28*nl(t*.3+11,e*.3+7)+.12*nl(t*1.2,e*1.2)-.18,s=this.outside(t,e);s>0&&(n+=s*.2+s*.16*nl(t*.22+3,e*.22)+Math.max(0,s-6)*.25);for(let o of this.craters){let a=Math.hypot(t-o.x,e-o.z);if(a>o.r*2+1)continue;let l=.9+.35*o.r;a<o.r&&(n-=l*(1-a/o.r*(a/o.r)));let c=(a-o.r)/(.28*o.r+.35);n+=(.4+.12*o.r)*Math.exp(-c*c)}n+=this.ridgeAmount(t,e);for(let o of this.pads){let a=Math.hypot(t-o.x,e-o.z);if(a<o.r+.8){let l=sp(o.r+.8,o.r,a);n=n*(1-l)}}let r=this.lavaDist(t,e);if(r<.7){let o=sp(.7,-.1,r);n=n*(1-o)-.45*o}return n}height(t,e){let n=Math.max(0,Math.min(this.gw-1.001,(t+We)*4)),s=Math.max(0,Math.min(this.gh-1.001,(e+We)*4)),r=Math.floor(n),o=Math.floor(s),a=n-r,l=s-o,c=this.grid,h=c[o*this.gw+r]??0,u=c[o*this.gw+r+1]??0,d=c[(o+1)*this.gw+r]??0,f=c[(o+1)*this.gw+r+1]??0;return h+(u-h)*a+(d-h)*l+(h-u-d+f)*a*l}ground(t,e){return Math.max(this.height(t,e),Jh)}};function q_(){return new he({uniforms:kn.merge([ut.fog,{uTime:{value:0}}]),fog:!0,vertexShader:`
      varying vec2 vUv;
      #include <fog_pars_vertex>
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform float uTime;
      uniform float uBoost;
      varying vec2 vUv;
      #include <fog_pars_fragment>
      void main() {
        float u = vUv.x;
        float v = vUv.y;
        float fu = u - uTime * 0.35;
        float w = sin(fu * 0.9 + sin(v * 5.0 + fu * 0.4) * 1.6) + sin(fu * 2.3 + v * 3.0 + sin(fu * 1.1) * 1.2) * 0.6;
        float n = w * 0.3 + 0.5;
        float vein = (1.0 - smoothstep(0.0, 0.09, abs(w - 0.55))) + (1.0 - smoothstep(0.0, 0.07, abs(w + 0.75))) * 0.6;
        float center = 1.0 - abs(v - 0.5) * 2.0;
        vec3 col = mix(vec3(0.7, 0.09, 0.01), vec3(1.0, 0.38, 0.05), clamp(n, 0.0, 1.0) * smoothstep(0.0, 0.55, center));
        float hot = vein * smoothstep(0.15, 0.7, center);
        col += vec3(1.0, 0.7, 0.3) * hot * 0.55;
        // Bright veins cross the bloom threshold and glow; the crust stays crisp.
        col *= 1.0 + (uBoost - 1.0) * (hot * 1.1 + smoothstep(0.6, 1.0, n) * center * 0.35);
        float edge = smoothstep(0.0, 0.2, v) * smoothstep(1.0, 0.8, v);
        col = mix(vec3(0.16, 0.025, 0.01), col, edge);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`})}function op(i){let t=new Kh(i),e=Qh(4711),n=-We,s=-We,r=Math.round((t.W+2*We)/tl),o=Math.round((t.H+2*We)/tl),a=new Float32Array((r+1)*(o+1)),l=new Float32Array((r+1)*(o+1)),c=new Float32Array((r+1)*(o+1));for(let st=0;st<=o;st++)for(let Mt=0;Mt<=r;Mt++){let H=st*(r+1)+Mt,K=n+Mt*tl,ct=s+st*tl;if(!(Mt===0||st===0||Mt===r||st===o)){let Lt=t.outside(K,ct)>0?.2:.11;K+=(e()-.5)*Lt,ct+=(e()-.5)*Lt}a[H]=K,l[H]=ct,c[H]=t.raw(K,ct)}let h=r*o*2,u=new Float32Array(h*9),d=new Float32Array(h*9),f=new Float32Array(h*3),g=0,x=0,m=new pt(6249577),p=new pt(9275797),_=new pt(4078662),y=new pt(5913910),v=new pt,P=(st,Mt,H)=>{let K=a[st]??0,ct=l[st]??0,nt=a[Mt]??0,At=l[Mt]??0,Lt=a[H]??0,Ut=l[H]??0,zt=(K+nt+Lt)/3,q=(ct+At+Ut)/3,it=.9+e()*.16;v.copy(m);let I=t.ridgeAmount(zt,q);I>.15&&v.lerp(p,Math.min(1,I));let Et=t.craterAt(zt,q);Et>0&&v.lerp(_,Math.min(1,Et*1.6));let et=t.lavaDist(zt,q);et<1.8&&v.lerp(y,Math.max(0,1-et/1.8)*.8);let yt=t.outside(zt,q),lt=yt>0?1-.45*Math.min(1,yt/8):1;v.multiplyScalar(it*lt);for(let Dt of[st,Mt,H]){u[g]=a[Dt]??0,u[g+1]=c[Dt]??0,u[g+2]=l[Dt]??0,d[g]=v.r,d[g+1]=v.g,d[g+2]=v.b,g+=3;let xt=t.lavaDist(a[Dt]??0,l[Dt]??0);f[x++]=xt<0?.6:Math.pow(Math.max(0,1-xt/1.3),2)*.45}};for(let st=0;st<o;st++)for(let Mt=0;Mt<r;Mt++){let H=st*(r+1)+Mt,K=H+1,ct=H+r+1,nt=ct+1;(Mt+st)%2?(P(H,ct,K),P(K,ct,nt)):(P(H,ct,nt),P(H,nt,K))}let T=new ae;T.setAttribute("position",new oe(u,3)),T.setAttribute("color",new oe(d,3)),T.setAttribute("glow",new oe(f,1)),T.computeVertexNormals();let A={value:1},C=new Pe({vertexColors:!0,flatShading:!0,roughness:.95,metalness:0});C.onBeforeCompile=st=>{st.uniforms.uGlow=A,st.vertexShader=st.vertexShader.replace("#include <common>",`#include <common>
attribute float glow;
varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = glow;`),st.fragmentShader=st.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;
uniform float uGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.28, 0.05) * vGlow * uGlow;`)};let E=new $t(T,C);E.receiveShadow=!0,E.castShadow=!0;let b=new we;b.add(E);let D=q_();D.uniforms.uBoost=Hs;for(let st of t.lava){let Mt=Math.max(2,Math.round((st.x1-st.x0)/.5)),H=1/Math.sqrt(1+st.b*st.b),K=-st.b*H,ct=H,nt=st.half+.42,At=new Float32Array((Mt+1)*2*3),Lt=new Float32Array((Mt+1)*2*2),Ut=[];for(let q=0;q<=Mt;q++){let it=st.x0+(st.x1-st.x0)*q/Mt,I=st.a+st.b*it,Et=(it-st.x0)/H;At.set([it-K*nt,Jh,I-ct*nt,it+K*nt,Jh,I+ct*nt],q*6),Lt.set([Et,0,Et,1],q*4),q<Mt&&Ut.push(q*2,q*2+1,q*2+2,q*2+1,q*2+3,q*2+2)}let zt=new ae;zt.setAttribute("position",new oe(At,3)),zt.setAttribute("uv",new oe(Lt,2)),zt.setIndex(Ut),b.add(new $t(zt,D))}let k=new On(1,0),F=new Pe({color:8025731,flatShading:!0,roughness:.9}),B=new Tn(k,F,520),J=new jt,G=new Ve,tt=new je,W=new R,ot=new R,ht=0,_t=(st,Mt)=>t.pads.some(H=>Math.hypot(H.x-st,H.z-Mt)<H.r+.8);for(let st=0;st<4e3&&ht<520;st++){let Mt=-We+e()*(t.W+2*We),H=-We+e()*(t.H+2*We),K=t.outside(Mt,H);if(K===0&&(i.tiles[Math.floor(H)*i.w+Math.floor(Mt)]!==0||_t(Mt,H)||t.lavaDist(Mt,H)<.8||ht>380))continue;let ct=K>0?.15+e()*.45:e()<.85?.05+e()*.1:.14+e()*.12;tt.set(e()*6,e()*6,e()*6),G.setFromEuler(tt),W.set(ct*(.8+e()*.5),ct*(.6+e()*.4),ct*(.8+e()*.5)),ot.set(Mt,t.raw(Mt,H)+ct*.15,H),J.compose(ot,G,W),B.setMatrixAt(ht++,J)}return B.count=ht,B.castShadow=!0,B.receiveShadow=!0,b.add(B),{group:b,field:t,update(st){D.uniforms.uTime.value=st,A.value=.85+.15*Math.sin(st*1.7)}}}var Vs=13*pe,ap=1.5*pe,il=class{constructor(t,e){this.terrain=t;let n=document.createElement("canvas");n.width=4,n.height=256;let s=n.getContext("2d");if(s){let f=s.createLinearGradient(0,0,0,256);f.addColorStop(0,"#05060a"),f.addColorStop(.55,"#121119"),f.addColorStop(1,"#2a2632"),s.fillStyle=f,s.fillRect(0,0,4,256)}let r=new dn(n);r.colorSpace=fe,this.scene.background=r,this.scene.fog=new ws(1841700,26,70),this.hemi=new Mi(12108031,3156536,.8),this.sun=new Ei(16770764,2.4),this.sun.position.set(-30,30,-40),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024);let o=this.sun.shadow.camera;o.left=-20,o.right=20,o.top=20,o.bottom=-20,o.far=120,this.sun.shadow.bias=-.001,this.sun.shadow.normalBias=.04,this.scene.add(this.hemi,this.sun,this.sun.target),Wa(this.hemi,this.sun);let a=Qh(99),l=new Float32Array(900*3);for(let f=0;f<900;f++){let g=a()*Math.PI*2,x=.04+a()*1.2,m=300;l.set([Math.cos(g)*Math.cos(x)*m,Math.sin(x)*m,Math.sin(g)*Math.cos(x)*m],f*3)}let c=new ae;c.setAttribute("position",new oe(l,3));let h=new Ho(c,new pr({color:16777215,size:1.6,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.85}));h.layers.set(ve.FX),this.scene.add(h),this.planet=new $t(Yf(),new Pe({color:11568234,flatShading:!0,roughness:.9,fog:!1})),this.planet.scale.setScalar(26),this.scene.add(this.planet);let u=new $o(1,1,5,1),d=new Pe({color:3815492,flatShading:!0,roughness:1});for(let f=0;f<46;f++){let g=f/46*Math.PI*2+a()*.1,x=70+a()*25,m=new $t(u,d),p=8+a()*16;m.scale.set(10+a()*12,p,10+a()*12),m.position.set(32+Math.cos(g)*x,p/2-2,24+Math.sin(g)*x),m.rotation.y=a()*6,this.scene.add(m)}this.craft=zr(0,e),this.scene.add(this.craft.group),this.glow=new Wi(200,Va(),!0,32),this.glow.mesh.layers.set(ve.FX),this.scene.add(this.glow.mesh)}scene=new Bn;camera=new Te(42,16/9,.5,400);craft;glow;planet;time=0;mood="title";sun;hemi;attachTerrain(){this.scene.add(this.terrain.group)}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}frame(t){this.time+=t;let e=this.time;this.terrain.update(e);let n=e*.025+(this.mood==="title"?0:2.2),s=30+Math.cos(n)*18,r=30+Math.sin(n)*12,o=this.camera;o.position.set(s,6.5+Math.sin(e*.2)*.4,r);let a=s+Math.cos(n+2.2)*30,l=r+Math.sin(n+2.2)*30;o.lookAt(a,5.5,l);let c=new R(a-s,0,l-r).normalize(),h=new R(-c.z,0,c.x),u=c.clone().multiplyScalar(260).addScaledVector(h,70);this.planet.position.set(s+u.x,85,r+u.z),this.planet.rotation.y=e*.03,this.sun.position.set(s-30,30,r-40),this.sun.target.position.set(s+c.x*10,0,r+c.z*10),this.sun.target.updateMatrixWorld();let d=s+c.x*9+h.x*3.2,f=r+c.z*9+h.z*3.2,g=5.3+Math.sin(e*1.6)*.18,x=Math.atan2(-(h.z*.6+c.z*-.4),h.x*.6+c.x*-.4);this.craft.group.position.set(d,g,f),this.craft.dart.rotation.set(Math.sin(e*.9)*.08,x,-.05,"YXZ"),this.craft.group.visible=this.mood!=="lost";let m=Math.cos(x),p=-Math.sin(x);if(this.mood!=="lost"){for(let _ of[-ap,ap]){let y=-p*_,v=m*_;this.glow.draw(d-m*Vs+y,g,f-p*Vs+v,.7,7325951,.9),this.glow.draw(d-m*(Vs+.3)+y,g,f-p*(Vs+.3)+v,.45,4033535,.7)}Math.random()<.6&&this.glow.emit(d-m*(Vs+.35),g,f-p*(Vs+.35),{vx:-m*2,vz:-p*2,life:.35,s0:.35,s1:.05,color:7325951,alpha:.6})}this.glow.update(t),this.hemi.color.setHex(this.mood==="lost"?16756896:12108031)}};var lp="orehawk.lowfx",sl={strength:.85,radius:.3,threshold:1,boost:1.8},Y_={name:"SanitizeShader",uniforms:{tDiffuse:{value:null}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      // Written so a compiler can't fold the checks away: NaN fails every comparison.
      bvec4 ok = bvec4(c.r == c.r && abs(c.r) < 1e4, c.g == c.g && abs(c.g) < 1e4, c.b == c.b && abs(c.b) < 1e4, c.a == c.a && abs(c.a) < 1e4);
      if (!all(ok)) c = vec4(0.0, 0.0, 0.0, 1.0);
      gl_FragColor = clamp(c, 0.0, 64.0);
    }`};function Z_(i){try{return localStorage.getItem(i)==="1"}catch{return!1}}var rl=class{renderer;ui;sfx=new Ma;terrain;geos;gameView;titleView;icons=null;screen=null;difficulty="normal";help=!1;last=0;reticle;hurtEl;hurtShown="";mouse={x:0,y:0};composer;renderPass;sanitize;bloom;lowFx=Z_(lp);constructor(t,e={}){let n=document.createElement("style");n.textContent=mf,document.head.appendChild(n),this.renderer=new Bo({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ph,this.renderer.toneMapping=Sr,this.renderer.toneMappingExposure=1.1,this.renderer.outputColorSpace=fe,t.appendChild(this.renderer.domElement),this.ui=document.createElement("div"),this.ui.id="ui",t.appendChild(this.ui),this.reticle=document.createElement("div"),this.reticle.className="reticle hidden",this.reticle.innerHTML="<i></i><i></i><i></i><i></i><b></b>",this.ui.appendChild(this.reticle),this.hurtEl=document.createElement("div"),this.hurtEl.className="hurt",this.ui.appendChild(this.hurtEl);let s=ya();this.terrain=op(s),this.geos=Vf(),this.gameView=new ja(this.terrain,this.geos),this.titleView=new il(this.terrain,this.geos);let r=new Ee(1,1,{type:Ye,samples:4});this.composer=new fa(this.renderer,r),this.renderPass=new Ga(this.titleView.scene,this.titleView.camera),this.bloom=new Us(new $(256,256),sl.strength,sl.radius,sl.threshold),this.sanitize=new Ls(Y_),this.composer.addPass(this.renderPass),this.composer.addPass(this.sanitize),this.composer.addPass(this.bloom),this.composer.addPass(new pa),this.applyLowFx(),this.resize(),window.addEventListener("resize",()=>this.resize()),window.addEventListener("keydown",l=>this.onKey(l,!0)),window.addEventListener("keyup",l=>this.onKey(l,!1)),window.addEventListener("pointerdown",()=>this.sfx.unlock()),window.addEventListener("blur",()=>{this.screen?.kind==="game"&&this.screen.session.keyboard.releaseAll()});let o=this.renderer.domElement;window.addEventListener("pointermove",l=>this.onPointer(l)),o.addEventListener("pointerdown",l=>{this.onPointer(l),!(l.button!==0||this.screen?.kind!=="game")&&(l.preventDefault(),o.setPointerCapture(l.pointerId),this.screen.session.setMouseFire(!0))});let a=l=>{l.button===0&&this.screen?.kind==="game"&&this.screen.session.setMouseFire(!1)};window.addEventListener("pointerup",a),window.addEventListener("pointercancel",a),o.addEventListener("contextmenu",l=>l.preventDefault()),this.sfx.onChange=()=>{this.screen?.kind==="game"&&(this.screen.session.ui.soundOn=this.sfx.enabled)},this.sfx.music.onChange=()=>{this.screen?.kind==="game"?this.screen.session.hud.syncMusic():this.screen?.kind==="title"&&this.screen.menu.syncMusic()},e.manual||(this.showTitle(),this.renderer.setAnimationLoop(l=>this.tick(l)))}onPointer(t){if(this.mouse.x=t.clientX,this.mouse.y=t.clientY,this.screen?.kind!=="game")return;let e=this.renderer.domElement.getBoundingClientRect(),n=this.screen.session.pointer;n.nx=(t.clientX-e.left)/Math.max(1,e.width)*2-1,n.ny=-((t.clientY-e.top)/Math.max(1,e.height))*2+1,n.inside=t.target===this.renderer.domElement}updateAim(t){let e=t.pointer,n=e.inside&&!t.ui.paused;if(this.reticle.classList.toggle("hidden",!n),this.renderer.domElement.style.cursor=n?"none":"",this.gameView.playerAimYaw=null,!n)return;this.reticle.style.transform=`translate(${this.mouse.x}px, ${this.mouse.y}px)`;let s=this.gameView.aimPoint(e.nx,e.ny,t.world);this.reticle.classList.toggle("hot",!!s?.onCraft),this.reticle.classList.toggle("firing",t.keyboard.mouseFire);let r=t.world.state.crafts[0];if(s&&t.keyboard.mouseFire&&r.respawn===0&&r.carrying===null){let o=s.x-r.x/1e3,a=s.z-r.y/1e3;Math.abs(o)+Math.abs(a)>.05&&(this.gameView.playerAimYaw=Math.atan2(-a,o))}}resize(){let t=window.innerWidth,e=window.innerHeight,n=Math.min(2,window.devicePixelRatio||1);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e);let s=n>=1.5?0:4;for(let r of[this.composer.renderTarget1,this.composer.renderTarget2])r.samples!==s&&(r.samples=s,r.dispose());this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.renderPass.factor=Math.max(1,Math.round(2*n)),this.bloom.setSize(t,e),this.gameView.resize(t,e),this.titleView.resize(t,e)}applyLowFx(){Hs.value=this.lowFx?1:sl.boost,this.bloom.enabled=!this.lowFx,this.sanitize.enabled=!this.lowFx,this.gameView.setLowEffects(this.lowFx)}toggleLowFx(){this.lowFx=!this.lowFx;try{localStorage.setItem(lp,this.lowFx?"1":"0")}catch{}this.applyLowFx(),this.screen?.kind==="game"&&this.screen.session.toast(this.lowFx?"Low effects on (F)":"Full effects on (F)")}render(t,e){this.renderPass.scene=t,this.renderPass.camera=e,this.composer.render()}clearScreen(){let t=this.screen;t&&(t.kind==="game"?(t.session.hud.destroy(),this.sfx.engine("off",0,!1),this.reticle.classList.add("hidden"),this.renderer.domElement.style.cursor="",this.gameView.playerAimYaw=null):t.menu.destroy(),this.screen=null)}showTitle(){this.clearScreen(),this.help=!1,this.titleView.mood="title",this.titleView.attachTerrain(),this.sfx.music.play("title");let t=new Na(this.ui,{start:()=>this.startGame(this.difficulty),toggleDifficulty:()=>this.toggleDifficulty(),toggleHelp:()=>this.toggleHelp()},this.sfx.music);t.setDifficulty(this.difficulty),this.screen={kind:"title",menu:t}}toggleDifficulty(){this.difficulty=this.difficulty==="easy"?"normal":"easy",this.screen?.kind==="title"&&this.screen.menu.setDifficulty(this.difficulty)}toggleHelp(){this.help=!this.help,this.screen?.kind==="title"&&this.screen.menu.setHelp(this.help)}startGame(t,e={}){this.clearScreen(),this.difficulty=t,this.icons||(this.icons=ip(this.renderer,this.geos)),this.gameView.attachTerrain(),this.sfx.music.play("match");let n=new Ba(this.ui,this.terrain.field.map,this.icons,this.sfx.music),s=new Ua(t,this.gameView,n,this.sfx,e);return this.screen={kind:"game",session:s},s}showEnd(t){this.clearScreen(),this.titleView.mood=t.won?"won":"lost",this.titleView.attachTerrain(),this.sfx.music.jingle(t.won);let e=new Fa(this.ui,t,()=>this.startGame(t.difficulty),()=>this.showTitle());this.screen={kind:"end",menu:e,data:t}}onKey(t,e){let n=t.code;e&&this.sfx.unlock(),(n==="Space"||n.startsWith("Arrow"))&&t.preventDefault();let s=this.screen;if(s){if(e&&n==="KeyM"&&!t.repeat){this.sfx.toggle();return}if(e&&n==="KeyN"&&!t.repeat){this.sfx.music.toggleMute();return}if(e&&n==="KeyF"&&!t.repeat){this.toggleLowFx();return}if(e&&(n==="Minus"||n==="NumpadSubtract"||n==="Equal"||n==="NumpadAdd")){let r=n==="Equal"||n==="NumpadAdd";this.sfx.music.setVolume(this.sfx.music.volume+(r?.1:-.1));return}if(s.kind==="game"){if(!e){s.session.keyUp(n);return}s.session.keyDown(n,t.repeat)==="quit"&&this.showTitle();return}!e||t.repeat||(s.kind==="title"?n==="Enter"||n==="NumpadEnter"?this.startGame(this.difficulty):n==="KeyD"?this.toggleDifficulty():n==="KeyH"?this.toggleHelp():n==="Escape"&&this.help&&this.toggleHelp():s.kind==="end"&&(n==="Enter"||n==="NumpadEnter"?this.startGame(s.data.difficulty):n==="KeyT"&&this.showTitle()))}}tick(t){let e=this.last?Math.min(.1,(t-this.last)/1e3):.016666666666666666;this.last=t,this.frame(e)}frame(t){let e=this.screen;if(e)if(e.kind==="game"){let n=e.session;if(n.update(t),n.ended){this.showEnd(n.ended),this.frame(0);return}this.updateAim(n),this.gameView.frame(n.world,n.interp,n.alpha,n.ui.paused?0:t),this.gameView.viewQuad(n.ui.view),n.hud.update(n.world,n.ui),this.setHurt(this.gameView.hurt),this.render(this.gameView.scene,this.gameView.camera)}else this.setHurt(0),this.titleView.frame(t),this.render(this.titleView.scene,this.titleView.camera)}setHurt(t){let e=t<.01?"0":(t*.85).toFixed(2);e!==this.hurtShown&&(this.hurtShown=e,this.hurtEl.style.opacity=e)}};var cp=document.getElementById("game");if(!cp)throw new Error("missing #game");new rl(cp);
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# sourceMappingURL=main.js.map
