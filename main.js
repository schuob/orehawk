var Dg=Object.create;var Bl=Object.defineProperty;var Lg=Object.getOwnPropertyDescriptor;var Ug=Object.getOwnPropertyNames;var kg=Object.getPrototypeOf,Ng=Object.prototype.hasOwnProperty;var Fg=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),Oo=(i,e)=>{for(var t in e)Bl(i,t,{get:e[t],enumerable:!0})},Og=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Ug(e))!Ng.call(i,s)&&s!==t&&Bl(i,s,{get:()=>e[s],enumerable:!(n=Lg(e,s))||n.enumerable});return i};var $f=(i,e,t)=>(t=i!=null?Dg(kg(i)):{},Og(e||!i||!i.__esModule?Bl(t,"default",{value:i,enumerable:!0}):t,i));var Ef=Fg((MA,Tf)=>{"use strict";var se={};se.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};se.localCName=se.generateIdentifier();se.splitLines=function(i){return i.trim().split(`
`).map(e=>e.trim())};se.splitSections=function(i){return i.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};se.getDescription=function(i){let e=se.splitSections(i);return e&&e[0]};se.getMediaSections=function(i){let e=se.splitSections(i);return e.shift(),e};se.matchPrefix=function(i,e){return se.splitLines(i).filter(t=>t.indexOf(e)===0)};se.parseCandidate=function(i){let e;i.indexOf("a=candidate:")===0?e=i.substring(12).split(" "):e=i.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};se.writeCandidate=function(i){let e=[];e.push(i.foundation);let t=i.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(i.protocol.toUpperCase()),e.push(i.priority),e.push(i.address||i.ip),e.push(i.port);let n=i.type;return e.push("typ"),e.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(e.push("raddr"),e.push(i.relatedAddress),e.push("rport"),e.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(e.push("ufrag"),e.push(i.usernameFragment||i.ufrag)),"candidate:"+e.join(" ")};se.parseIceOptions=function(i){return i.substring(14).split(" ")};se.parseRtpMap=function(i){let e=i.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};se.writeRtpMap=function(i){let e=i.payloadType;i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType);let t=i.channels||i.numChannels||1;return"a=rtpmap:"+e+" "+i.name+"/"+i.clockRate+(t!==1?"/"+t:"")+`\r
`};se.parseExtmap=function(i){let e=i.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};se.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};se.parseFmtp=function(i){let e={},t=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[s,...r]=t[n].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};se.writeFmtp=function(i){let e="",t=i.payloadType;if(i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};se.parseRtcpFb=function(i){let e=i.substring(i.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};se.writeRtcpFb=function(i){let e="",t=i.payloadType;return i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};se.parseSsrcMedia=function(i){let e=i.indexOf(" "),t={ssrc:parseInt(i.substring(7,e),10)},n=i.indexOf(":",e);return n>-1?(t.attribute=i.substring(e+1,n),t.value=i.substring(n+1)):t.attribute=i.substring(e+1),t};se.parseSsrcGroup=function(i){let e=i.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};se.getMid=function(i){let e=se.matchPrefix(i,"a=mid:")[0];if(e)return e.substring(6)};se.parseFingerprint=function(i){let e=i.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};se.getDtlsParameters=function(i,e){return{role:"auto",fingerprints:se.matchPrefix(i+e,"a=fingerprint:").map(se.parseFingerprint)}};se.writeDtlsParameters=function(i,e){let t="a=setup:"+e+`\r
`;return i.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};se.parseCryptoLine=function(i){let e=i.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};se.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?se.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};se.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let e=i.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};se.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};se.getCryptoParameters=function(i,e){return se.matchPrefix(i+e,"a=crypto:").map(se.parseCryptoLine)};se.getIceParameters=function(i,e){let t=se.matchPrefix(i+e,"a=ice-ufrag:")[0],n=se.matchPrefix(i+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};se.writeIceParameters=function(i){let e="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(e+=`a=ice-lite\r
`),e};se.parseRtpParameters=function(i){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=se.splitLines(i)[0].split(" ");e.profile=n[2];for(let r=3;r<n.length;r++){let o=n[r],a=se.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let c=se.parseRtpMap(a),l=se.matchPrefix(i,"a=fmtp:"+o+" ");switch(c.parameters=l.length?se.parseFmtp(l[0]):{},c.rtcpFeedback=se.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(se.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}se.matchPrefix(i,"a=extmap:").forEach(r=>{e.headerExtensions.push(se.parseExtmap(r))});let s=se.matchPrefix(i,"a=rtcp-fb:* ").map(se.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};se.writeRtpDescription=function(i,e){let t="";t+="m="+i+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=se.writeRtpMap(s),t+=se.writeFmtp(s),t+=se.writeRtcpFb(s)});let n=0;return e.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=se.writeExtmap(s)}),t};se.parseRtpEncodingParameters=function(i){let e=[],t=se.parseRtpParameters(i),n=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=se.matchPrefix(i,"a=ssrc:").map(h=>se.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=se.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let l=se.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-50*40*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};se.parseRtcpParameters=function(i){let e={},t=se.matchPrefix(i,"a=ssrc:").map(r=>se.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=se.matchPrefix(i,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let s=se.matchPrefix(i,"a=rtcp-mux");return e.mux=s.length>0,e};se.writeRtcpParameters=function(i){let e="";return i.reducedSize&&(e+=`a=rtcp-rsize\r
`),i.mux&&(e+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(e+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),e};se.parseMsid=function(i){let e,t=se.matchPrefix(i,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=se.matchPrefix(i,"a=ssrc:").map(s=>se.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};se.parseSctpDescription=function(i){let e=se.parseMLine(i),t=se.matchPrefix(i,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let s=se.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let r=se.matchPrefix(i,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};se.writeSctpDescription=function(i,e){let t=[];return i.protocol!=="DTLS/SCTP"?t=["m="+i.kind+" 9 "+i.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+i.kind+" 9 "+i.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};se.generateSessionId=function(){return Math.random().toString().substr(2,22)};se.writeSessionBoilerplate=function(i,e,t){let n,s=e!==void 0?e:2;return i?n=i:n=se.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};se.getDirection=function(i,e){let t=se.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?se.getDirection(e):"sendrecv"};se.getKind=function(i){return se.splitLines(i)[0].split(" ")[0].substring(2)};se.isRejected=function(i){return i.split(" ",2)[1]==="0"};se.parseMLine=function(i){let t=se.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};se.parseOLine=function(i){let t=se.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};se.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=se.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Tf=="object"&&(Tf.exports=se)});var Vu="170";var Bg=0,Zf=1,Hg=2;var hm=1,Gu=2,ai=3,Ii=0,rn=1,Xt=2,Wn=0,Ci=1,bn=2,Jf=3,Kf=4,zg=5,es=100,Vg=101,Gg=102,Wg=103,Xg=104,qg=200,Yg=201,$g=202,Zg=203,bh=204,_h=205,Jg=206,Kg=207,jg=208,Qg=209,ex=210,tx=211,nx=212,ix=213,sx=214,Mh=0,Sh=1,Th=2,Gs=3,Eh=4,wh=5,Ah=6,Rh=7,um=0,rx=1,ox=2,Pi=0,Wu=1,Xu=2,qu=3,to=4,ax=5,Yu=6,$u=7;var dm=300,Ws=301,Xs=302,Fr=303,Ch=304,ec=306,Ph=1e3,ns=1001,Ih=1002,Lt=1003,cx=1004;var Bo=1005;var fn=1006,Hl=1007;var li=1008;var di=1009,fm=1010,pm=1011,Or=1012,Zu=1013,is=1014,Gn=1015,Ht=1016,Ju=1017,Ku=1018,qs=1020,mm=35902,gm=1021,xm=1022,Qt=1023,vm=1024,ym=1025,Hs=1026,Ys=1027,ju=1028,Qu=1029,bm=1030,ed=1031;var td=1033,ga=33776,xa=33777,va=33778,ya=33779,Dh=35840,Lh=35841,Uh=35842,kh=35843,Nh=36196,Fh=37492,Oh=37496,Bh=37808,Hh=37809,zh=37810,Vh=37811,Gh=37812,Wh=37813,Xh=37814,qh=37815,Yh=37816,$h=37817,Zh=37818,Jh=37819,Kh=37820,jh=37821,ba=36492,Qh=36494,eu=36495,_m=36283,tu=36284,nu=36285,iu=36286;var _a=2300,su=2301,zl=2302,jf=2400,Qf=2401,ep=2402;var lx=3200,hx=3201;var nd=0,ux=1,Ai="",mt="srgb",Fi="srgb-linear",tc="linear",at="srgb";var ys=7680;var tp=519,dx=512,fx=513,px=514,Mm=515,mx=516,gx=517,xx=518,vx=519,ru=35044,Et=35048;var np="300 es",hi=2e3,Ma=2001,Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ip=1234567,Ir=Math.PI/180,Br=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function id(i,e){return(i%e+e)%e}function yx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function bx(i,e,t){return i!==e?(t-i)/(e-i):0}function Dr(i,e,t){return(1-t)*i+t*e}function _x(i,e,t,n){return Dr(i,e,1-Math.exp(-t*n))}function Mx(i,e=1){return e-Math.abs(id(i,e*2)-e)}function Sx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ex(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wx(i,e){return i+Math.random()*(e-i)}function Ax(i){return i*(.5-Math.random())}function Rx(i){i!==void 0&&(ip=i);let e=ip+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cx(i){return i*Ir}function Px(i){return i*Br}function Ix(i){return(i&i-1)===0&&i!==0}function Dx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ux(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Sm={DEG2RAD:Ir,RAD2DEG:Br,generateUUID:Xn,clamp:Dt,euclideanModulo:id,mapLinear:yx,inverseLerp:bx,lerp:Dr,damp:_x,pingpong:Mx,smoothstep:Sx,smootherstep:Tx,randInt:Ex,randFloat:wx,randFloatSpread:Ax,seededRandom:Rx,degToRad:Cx,radToDeg:Px,isPowerOfTwo:Ix,ceilPowerOfTwo:Dx,floorPowerOfTwo:Lx,setQuaternionFromProperEuler:Ux,normalize:lt,denormalize:Ln},K=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],_=s[1],y=s[4],v=s[7],P=s[2],E=s[5],A=s[8];return r[0]=o*x+a*_+c*P,r[3]=o*g+a*y+c*E,r[6]=o*p+a*v+c*A,r[1]=l*x+h*_+u*P,r[4]=l*g+h*y+u*E,r[7]=l*p+h*v+u*A,r[2]=d*x+f*_+m*P,r[5]=d*g+f*y+m*E,r[8]=d*p+f*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vl.makeScale(e,t)),this}rotate(e){return this.premultiply(Vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vl=new $e;function Tm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kx(){let i=Sa("canvas");return i.style.display="block",i}var sp={};function Cr(i){i in sp||(sp[i]=!0,console.warn(i))}function Nx(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Fx(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ox(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var et={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ai?tc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rp=[.64,.33,.3,.6,.15,.06],op=[.2126,.7152,.0722],ap=[.3127,.329],cp=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lp=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[Fi]:{primaries:rp,whitePoint:ap,transfer:tc,toXYZ:cp,fromXYZ:lp,luminanceCoefficients:op,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:rp,whitePoint:ap,transfer:at,toXYZ:cp,fromXYZ:lp,luminanceCoefficients:op,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}});var bs,ou=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bs===void 0&&(bs=Sa("canvas")),bs.width=e.width,bs.height=e.height;let n=bs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bx=0,Ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gl(s[o].image)):r.push(Gl(s[o]))}else r=Gl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ou.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hx=0,on=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ns,s=ns,r=fn,o=li,a=Qt,c=di,l=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Xn(),this.name="",this.source=new Ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ph:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ph:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=dm;on.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,P=(p+1)/2,E=(h+d)/4,A=(u+x)/4,C=(m+g)/4;return y>v&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=A/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=C/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},au=class extends Di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new on(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ta(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends au{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ea=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cu=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let P=Math.sqrt(y),E=Math.atan2(P,p*_);g=Math.sin(g*E)/P,a=Math.sin(a*E)/P}let v=a*_;if(c=c*g+d*v,l=l*g+f*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new R,hp=new qt,fi=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),zo.subVectors(this.max,yr),_s.subVectors(e.a,yr),Ms.subVectors(e.b,yr),Ss.subVectors(e.c,yr),_i.subVectors(Ms,_s),Mi.subVectors(Ss,Ms),Yi.subVectors(_s,Ss);let t=[0,-_i.z,_i.y,0,-Mi.z,Mi.y,0,-Yi.z,Yi.y,_i.z,0,-_i.x,Mi.z,0,-Mi.x,Yi.z,0,-Yi.x,-_i.y,_i.x,0,-Mi.y,Mi.x,0,-Yi.y,Yi.x,0];return!Xl(t,_s,Ms,Ss,zo)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,_s,Ms,Ss,zo))?!1:(Vo.crossVectors(_i,Mi),t=[Vo.x,Vo.y,Vo.z],Xl(t,_s,Ms,Ss,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ni=[new R,new R,new R,new R,new R,new R,new R,new R],Cn=new R,Ho=new fi,_s=new R,Ms=new R,Ss=new R,_i=new R,Mi=new R,Yi=new R,yr=new R,zo=new R,Vo=new R,$i=new R;function Xl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$i.fromArray(i,r);let a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=e.dot($i),l=t.dot($i),h=n.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var zx=new fi,br=new R,ql=new R,Li=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(ql)),this.expandByPoint(br.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new R,Yl=new R,Go=new R,Si=new R,$l=new R,Wo=new R,Zl=new R,Hr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yl.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(Yl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Go),a=Si.dot(this.direction),c=-Si.dot(Go),l=Si.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yl).addScaledVector(Go,d),f}intersectSphere(e,t){ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){$l.subVectors(t,e),Wo.subVectors(n,e),Zl.crossVectors($l,Wo);let o=this.direction.dot(Zl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,e);let c=a*this.direction.dot(Wo.crossVectors(Si,Wo));if(c<0)return null;let l=a*this.direction.dot($l.cross(Si));if(l<0||c+l>o)return null;let h=-a*Si.dot(Zl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,x,g)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),o=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vx,e,Gx)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Ti.crossVectors(n,un),Ti.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ti.crossVectors(n,un)),Ti.normalize(),Xo.crossVectors(un,Ti),s[0]=Ti.x,s[4]=Xo.x,s[8]=un.x,s[1]=Ti.y,s[5]=Xo.y,s[9]=un.y,s[2]=Ti.z,s[6]=Xo.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],y=n[7],v=n[11],P=n[15],E=s[0],A=s[4],C=s[8],M=s[12],b=s[1],D=s[5],F=s[9],N=s[13],O=s[2],q=s[6],z=s[10],ee=s[14],W=s[3],oe=s[7],le=s[11],ge=s[15];return r[0]=o*E+a*b+c*O+l*W,r[4]=o*A+a*D+c*q+l*oe,r[8]=o*C+a*F+c*z+l*le,r[12]=o*M+a*N+c*ee+l*ge,r[1]=h*E+u*b+d*O+f*W,r[5]=h*A+u*D+d*q+f*oe,r[9]=h*C+u*F+d*z+f*le,r[13]=h*M+u*N+d*ee+f*ge,r[2]=m*E+x*b+g*O+p*W,r[6]=m*A+x*D+g*q+p*oe,r[10]=m*C+x*F+g*z+p*le,r[14]=m*M+x*N+g*ee+p*ge,r[3]=_*E+y*b+v*O+P*W,r[7]=_*A+y*D+v*q+P*oe,r[11]=_*C+y*F+v*z+P*le,r[15]=_*M+y*N+v*ee+P*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,y=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,v=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,P=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,E=t*_+n*y+s*v+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=_*A,e[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*A,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*A,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*A,e[4]=y*A,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*A,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*A,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*A,e[8]=v*A,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*A,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*A,e[12]=P*A,e[13]=(h*x*s-m*u*s+m*n*d-t*x*d-h*n*g+t*u*g)*A,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,_=c*l,y=c*h,v=c*u,P=n.x,E=n.y,A=n.z;return s[0]=(1-(x+p))*P,s[1]=(f+v)*P,s[2]=(m-y)*P,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+p))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(m+y)*A,s[9]=(g-_)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),a=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);let l=1/r,h=1/o,u=1/a;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=hi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,m;if(a===hi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ma)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=hi){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,f=(n+s)*h,m,x;if(a===hi)m=(o+r)*u,x=-2*u;else if(a===Ma)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ts=new R,Pn=new tt,Vx=new R(0,0,0),Gx=new R(1,1,1),Ti=new R,Xo=new R,un=new R,up=new tt,dp=new qt,an=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return up.makeRotationFromQuaternion(e),this.setFromRotationMatrix(up,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dp.setFromEuler(this),this.setFromQuaternion(dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wx=0,fp=new R,Es=new qt,si=new tt,qo=new R,_r=new R,Xx=new R,qx=new qt,pp=new R(1,0,0),mp=new R(0,1,0),gp=new R(0,0,1),xp={type:"added"},Yx={type:"removed"},ws={type:"childadded",child:null},Jl={type:"childremoved",child:null},Ot=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new an,n=new qt,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new $e}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(pp,e)}rotateY(e){return this.rotateOnAxis(mp,e)}rotateZ(e){return this.rotateOnAxis(gp,e)}translateOnAxis(e,t){return fp.copy(e).applyQuaternion(this.quaternion),this.position.add(fp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pp,e)}translateY(e){return this.translateOnAxis(mp,e)}translateZ(e){return this.translateOnAxis(gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qo.copy(e):qo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(_r,qo,this.up):si.lookAt(qo,_r,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(si),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xp),ws.child=e,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yx),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xp),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Xx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,qx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ot.DEFAULT_UP=new R(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new R,ri=new R,Kl=new R,oi=new R,As=new R,Rs=new R,vp=new R,jl=new R,Ql=new R,eh=new R,th=new dt,nh=new dt,ih=new dt,Ri=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),ri.subVectors(n,t),Kl.subVectors(e,t);let o=In.dot(In),a=In.dot(ri),c=In.dot(Kl),l=ri.dot(ri),h=ri.dot(Kl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(o,oi.y),c.addScaledVector(a,oi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),ri.subVectors(e,t),In.cross(ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),In.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;As.subVectors(s,n),Rs.subVectors(r,n),jl.subVectors(e,n);let c=As.dot(jl),l=Rs.dot(jl);if(c<=0&&l<=0)return t.copy(n);Ql.subVectors(e,s);let h=As.dot(Ql),u=Rs.dot(Ql);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(As,o);eh.subVectors(e,r);let f=As.dot(eh),m=Rs.dot(eh);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Rs,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return vp.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(vp,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function sh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=id(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=sh(o,r,e+1/3),this.g=sh(o,r,e),this.b=sh(o,r,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=Em[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return et.fromWorkingColorSpace(Wt.copy(this),e),Math.round(Dt(Wt.r*255,0,255))*65536+Math.round(Dt(Wt.g*255,0,255))*256+Math.round(Dt(Wt.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=mt){et.fromWorkingColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(Yo);let n=Dr(Ei.h,Yo.h,t),s=Dr(Ei.s,Yo.s,t),r=Dr(Ei.l,Yo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new fe;fe.NAMES=Em;var $x=0,qn=class extends Di{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Xn(),this.name="",this.blending=Ci,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=_h,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bh&&(n.blendSrc=this.blendSrc),this.blendDst!==_h&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bt=class extends qn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=um,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=Zx();function Zx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Jx(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Dt(i,-65504,65504),ci.floatView[0]=i;let e=ci.uint32View[0],t=e>>23&511;return ci.baseTable[t]+((e&8388607)>>ci.shiftTable[t])}function Kx(i){let e=i>>10;return ci.uint32View[0]=ci.mantissaTable[ci.offsetTable[e]+(i&1023)]+ci.exponentTable[e],ci.floatView[0]}var wm={toHalfFloat:Jx,fromHalfFloat:Kx},Rt=new R,$o=new K,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ru,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$o.fromBufferAttribute(this,t),$o.applyMatrix3(e),this.setXY(t,$o.x,$o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ru&&(e.usage=this.usage),e}};var wa=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Aa=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},jx=0,yn=new tt,rh=new Ot,Cs=new R,dn=new fi,Mr=new fi,Ft=new R,ht=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tm(e)?Aa:wa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(dn.min,Mr.min),dn.expandByPoint(Ft),Ft.addVectors(dn.max,Mr.max),dn.expandByPoint(Ft)):(dn.expandByPoint(Mr.min),dn.expandByPoint(Mr.max))}dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ft.fromBufferAttribute(a,l),c&&(Cs.fromBufferAttribute(e,l),Ft.add(Cs)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new R,c[C]=new R;let l=new R,h=new R,u=new R,d=new K,f=new K,m=new K,x=new R,g=new R;function p(C,M,b){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),a[C].add(x),a[M].add(x),a[b].add(x),c[C].add(g),c[M].add(g),c[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,M=_.length;C<M;++C){let b=_[C],D=b.start,F=b.count;for(let N=D,O=D+F;N<O;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new R,v=new R,P=new R,E=new R;function A(C){P.fromBufferAttribute(s,C),E.copy(P);let M=a[C];y.copy(M),y.sub(P.multiplyScalar(P.dot(M))).normalize(),v.crossVectors(E,M);let D=v.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,M=_.length;C<M;++C){let b=_[C],D=b.start,F=b.count;for(let N=D,O=D+F;N<O;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new st(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yp=new tt,Zi=new Hr,Zo=new Li,bp=new R,Jo=new R,Ko=new R,jo=new R,oh=new R,Qo=new R,_p=new R,ea=new R,We=class extends Ot{constructor(e=new ht,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(oh.fromBufferAttribute(u,e),o?Qo.addScaledVector(oh,h):Qo.addScaledVector(oh.sub(t),h))}t.add(Qo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(Zo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Zo,bp)===null||Zi.origin.distanceToSquared(bp)>(e.far-e.near)**2))&&(yp.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(yp),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,P=y;v<P;v+=3){let E=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);s=ta(this,p,e,n,l,h,u,E,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=ta(this,o,e,n,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,P=y;v<P;v+=3){let E=v,A=v+1,C=v+2;s=ta(this,p,e,n,l,h,u,E,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,v=g+2;s=ta(this,o,e,n,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Qx(i,e,t,n,s,r,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ii,a),c===null)return null;ea.copy(a),ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ea);return l<t.near||l>t.far?null:{distance:l,point:ea.clone(),object:i}}function ta(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Jo),i.getVertexPosition(c,Ko),i.getVertexPosition(l,jo);let h=Qx(i,e,t,n,Jo,Ko,jo,_p);if(h){let u=new R;Ri.getBarycoord(_p,Jo,Ko,jo,u),s&&(h.uv=Ri.getInterpolatedAttribute(s,a,c,l,u,new K)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,a,c,l,u,new K)),o&&(h.normal=Ri.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new R,materialIndex:0};Ri.getNormal(Jo,Ko,jo,d.normal),h.face=d,h.barycoord=u}return h}var Un=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function m(x,g,p,_,y,v,P,E,A,C,M){let b=v/A,D=P/C,F=v/2,N=P/2,O=E/2,q=A+1,z=C+1,ee=0,W=0,oe=new R;for(let le=0;le<z;le++){let ge=le*D-N;for(let Fe=0;Fe<q;Fe++){let de=Fe*b-F;oe[x]=de*_,oe[g]=ge*y,oe[p]=O,l.push(oe.x,oe.y,oe.z),oe[x]=0,oe[g]=0,oe[p]=E>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Fe/A),u.push(1-le/C),ee+=1}}for(let le=0;le<C;le++)for(let ge=0;ge<A;ge++){let Fe=d+ge+q*le,de=d+ge+q*(le+1),H=d+(ge+1)+q*(le+1),Y=d+(ge+1)+q*le;c.push(Fe,de,Y),c.push(de,H,Y),W+=6}a.addGroup(f,W,M),f+=W,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=$s(i[t]);for(let s in n)e[s]=n[s]}return e}function ev(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Am(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Jn={clone:$s,merge:jt},tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends qn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tv,this.fragmentShader=nv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=ev(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ra=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new R,Mp=new K,Sp=new K,Ct=class extends Ra{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,Mp,Sp),t.subVectors(Sp,Mp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ps=-90,Is=1,lu=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(Ps,Is,e,t);s.layers=this.layers,this.add(s);let r=new Ct(Ps,Is,e,t);r.layers=this.layers,this.add(r);let o=new Ct(Ps,Is,e,t);o.layers=this.layers,this.add(o);let a=new Ct(Ps,Is,e,t);a.layers=this.layers,this.add(a);let c=new Ct(Ps,Is,e,t);c.layers=this.layers,this.add(c);let l=new Ct(Ps,Is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ca=class extends on{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ws,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hu=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ca(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new ut({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Wn});r.uniforms.tEquirect.value=t;let o=new We(s,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=fn),new lu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ah=new R,iv=new R,sv=new $e,Dn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ah.subVectors(n,t).cross(iv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ah),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sv.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Li,na=new R,Vr=class{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],_=s[13],y=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,g-f,v-p).normalize(),n[1].setComponents(c+r,d+l,g+f,v+p).normalize(),n[2].setComponents(c+o,d+h,g+m,v+_).normalize(),n[3].setComponents(c-o,d-h,g-m,v-_).normalize(),n[4].setComponents(c-a,d-u,g-x,v-y).normalize(),t===hi)n[5].setComponents(c+a,d+u,g+x,v+y).normalize();else if(t===Ma)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(na.x=s.normal.x>0?e.max.x:e.min.x,na.y=s.normal.y>0?e.max.y:e.min.y,na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rv(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var _n=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*d-o;for(let y=0;y<l;y++){let v=y*u-r;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,v=_+l*(p+1),P=_+1+l*(p+1),E=_+1+l*p;f.push(y,v,E),f.push(v,P,E)}this.setIndex(f),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ov=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,av=`#ifdef USE_ALPHAHASH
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
#endif`,cv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dv=`#ifdef USE_AOMAP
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
#endif`,fv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pv=`#ifdef USE_BATCHING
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
#endif`,mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yv=`#ifdef USE_IRIDESCENCE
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
#endif`,bv=`#ifdef USE_BUMPMAP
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
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ev=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Av=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cv=`#define PI 3.141592653589793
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
} // validated`,Pv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Iv=`vec3 transformedNormal = objectNormal;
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
#endif`,Dv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hv=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yv=`#ifdef USE_GRADIENTMAP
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
}`,$v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kv=`uniform bool receiveShadow;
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
#endif`,jv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iy=`PhysicalMaterial material;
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
#endif`,sy=`struct PhysicalMaterial {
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
}`,ry=`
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
#endif`,oy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ay=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ly=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,my=`#if defined( USE_POINTS_UV )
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
#endif`,gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,by=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_y=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ty=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ry=`#ifdef USE_NORMALMAP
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
#endif`,Cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ky=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wy=`float getShadowMask() {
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
}`,Xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,Yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,eb=`#ifdef USE_TRANSMISSION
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ob=`uniform sampler2D t2D;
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ub=`#include <common>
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
}`,db=`#if DEPTH_PACKING == 3200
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
}`,fb=`#define DISTANCE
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
}`,pb=`#define DISTANCE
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`uniform float scale;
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
}`,vb=`uniform vec3 diffuse;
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
}`,yb=`#include <common>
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
}`,bb=`uniform vec3 diffuse;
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
}`,_b=`#define LAMBERT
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
}`,Mb=`#define LAMBERT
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
}`,Sb=`#define MATCAP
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
}`,Tb=`#define MATCAP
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
}`,Eb=`#define NORMAL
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
}`,wb=`#define NORMAL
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
}`,Ab=`#define PHONG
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
}`,Rb=`#define PHONG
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
}`,Cb=`#define STANDARD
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
}`,Pb=`#define STANDARD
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
}`,Ib=`#define TOON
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
}`,Db=`#define TOON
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
}`,Lb=`uniform float size;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,kb=`#include <common>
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
}`,Nb=`uniform vec3 color;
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
}`,Fb=`uniform float rotation;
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
}`,Ob=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:ov,alphahash_pars_fragment:av,alphamap_fragment:cv,alphamap_pars_fragment:lv,alphatest_fragment:hv,alphatest_pars_fragment:uv,aomap_fragment:dv,aomap_pars_fragment:fv,batching_pars_vertex:pv,batching_vertex:mv,begin_vertex:gv,beginnormal_vertex:xv,bsdfs:vv,iridescence_fragment:yv,bumpmap_pars_fragment:bv,clipping_planes_fragment:_v,clipping_planes_pars_fragment:Mv,clipping_planes_pars_vertex:Sv,clipping_planes_vertex:Tv,color_fragment:Ev,color_pars_fragment:wv,color_pars_vertex:Av,color_vertex:Rv,common:Cv,cube_uv_reflection_fragment:Pv,defaultnormal_vertex:Iv,displacementmap_pars_vertex:Dv,displacementmap_vertex:Lv,emissivemap_fragment:Uv,emissivemap_pars_fragment:kv,colorspace_fragment:Nv,colorspace_pars_fragment:Fv,envmap_fragment:Ov,envmap_common_pars_fragment:Bv,envmap_pars_fragment:Hv,envmap_pars_vertex:zv,envmap_physical_pars_fragment:jv,envmap_vertex:Vv,fog_vertex:Gv,fog_pars_vertex:Wv,fog_fragment:Xv,fog_pars_fragment:qv,gradientmap_pars_fragment:Yv,lightmap_pars_fragment:$v,lights_lambert_fragment:Zv,lights_lambert_pars_fragment:Jv,lights_pars_begin:Kv,lights_toon_fragment:Qv,lights_toon_pars_fragment:ey,lights_phong_fragment:ty,lights_phong_pars_fragment:ny,lights_physical_fragment:iy,lights_physical_pars_fragment:sy,lights_fragment_begin:ry,lights_fragment_maps:oy,lights_fragment_end:ay,logdepthbuf_fragment:cy,logdepthbuf_pars_fragment:ly,logdepthbuf_pars_vertex:hy,logdepthbuf_vertex:uy,map_fragment:dy,map_pars_fragment:fy,map_particle_fragment:py,map_particle_pars_fragment:my,metalnessmap_fragment:gy,metalnessmap_pars_fragment:xy,morphinstance_vertex:vy,morphcolor_vertex:yy,morphnormal_vertex:by,morphtarget_pars_vertex:_y,morphtarget_vertex:My,normal_fragment_begin:Sy,normal_fragment_maps:Ty,normal_pars_fragment:Ey,normal_pars_vertex:wy,normal_vertex:Ay,normalmap_pars_fragment:Ry,clearcoat_normal_fragment_begin:Cy,clearcoat_normal_fragment_maps:Py,clearcoat_pars_fragment:Iy,iridescence_pars_fragment:Dy,opaque_fragment:Ly,packing:Uy,premultiplied_alpha_fragment:ky,project_vertex:Ny,dithering_fragment:Fy,dithering_pars_fragment:Oy,roughnessmap_fragment:By,roughnessmap_pars_fragment:Hy,shadowmap_pars_fragment:zy,shadowmap_pars_vertex:Vy,shadowmap_vertex:Gy,shadowmask_pars_fragment:Wy,skinbase_vertex:Xy,skinning_pars_vertex:qy,skinning_vertex:Yy,skinnormal_vertex:$y,specularmap_fragment:Zy,specularmap_pars_fragment:Jy,tonemapping_fragment:Ky,tonemapping_pars_fragment:jy,transmission_fragment:Qy,transmission_pars_fragment:eb,uv_pars_fragment:tb,uv_pars_vertex:nb,uv_vertex:ib,worldpos_vertex:sb,background_vert:rb,background_frag:ob,backgroundCube_vert:ab,backgroundCube_frag:cb,cube_vert:lb,cube_frag:hb,depth_vert:ub,depth_frag:db,distanceRGBA_vert:fb,distanceRGBA_frag:pb,equirect_vert:mb,equirect_frag:gb,linedashed_vert:xb,linedashed_frag:vb,meshbasic_vert:yb,meshbasic_frag:bb,meshlambert_vert:_b,meshlambert_frag:Mb,meshmatcap_vert:Sb,meshmatcap_frag:Tb,meshnormal_vert:Eb,meshnormal_frag:wb,meshphong_vert:Ab,meshphong_frag:Rb,meshphysical_vert:Cb,meshphysical_frag:Pb,meshtoon_vert:Ib,meshtoon_frag:Db,points_vert:Lb,points_frag:Ub,shadow_vert:kb,shadow_frag:Nb,sprite_vert:Fb,sprite_frag:Ob},ue={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Vn={basic:{uniforms:jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new fe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:jt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:jt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new fe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:jt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:jt([ue.points,ue.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:jt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:jt([ue.common,ue.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:jt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:jt([ue.sprite,ue.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:jt([ue.common,ue.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:jt([ue.lights,ue.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Vn.physical={uniforms:jt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var ia={r:0,b:0,g:0},Ki=new an,Bb=new tt;function Hb(i,e,t,n,s,r,o){let a=new fe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,v=m(_);v===null?p(a,c):v&&v.isColor&&(p(v,1),y=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){let v=m(y);v&&(v.isCubeTexture||v.mapping===ec)?(h===void 0&&(h=new We(new Un(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:$s(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ki.copy(y.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(Ki)),h.material.toneMapped=et.getTransfer(v.colorSpace)!==at,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new We(new _n(2,2),new ut({name:"BackgroundMaterial",uniforms:$s(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=et.getTransfer(v.colorSpace)!==at,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(ia,Am(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g}}function zb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,D,F,N,O){let q=!1,z=u(N,F,D);r!==z&&(r=z,l(r.object)),q=f(b,N,F,O),q&&m(b,N,F,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(b,D,F,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,F){let N=F.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let q=O[D.id];q===void 0&&(q={},O[D.id]=q);let z=q[N];return z===void 0&&(z=d(c()),q[N]=z),z}function d(b){let D=[],F=[],N=[];for(let O=0;O<t;O++)D[O]=0,F[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:N,object:b,attributes:{},index:null}}function f(b,D,F,N){let O=r.attributes,q=D.attributes,z=0,ee=F.getAttributes();for(let W in ee)if(ee[W].location>=0){let le=O[W],ge=q[W];if(ge===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(ge=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(ge=b.instanceColor)),le===void 0||le.attribute!==ge||ge&&le.data!==ge.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function m(b,D,F,N){let O={},q=D.attributes,z=0,ee=F.getAttributes();for(let W in ee)if(ee[W].location>=0){let le=q[W];le===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(le=b.instanceColor));let ge={};ge.attribute=le,le&&le.data&&(ge.data=le.data),O[W]=ge,z++}r.attributes=O,r.attributesNum=z,r.index=N}function x(){let b=r.newAttributes;for(let D=0,F=b.length;D<F;D++)b[D]=0}function g(b){p(b,0)}function p(b,D){let F=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;F[b]=1,N[b]===0&&(i.enableVertexAttribArray(b),N[b]=1),O[b]!==D&&(i.vertexAttribDivisor(b,D),O[b]=D)}function _(){let b=r.newAttributes,D=r.enabledAttributes;for(let F=0,N=D.length;F<N;F++)D[F]!==b[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function y(b,D,F,N,O,q,z){z===!0?i.vertexAttribIPointer(b,D,F,O,q):i.vertexAttribPointer(b,D,F,N,O,q)}function v(b,D,F,N){x();let O=N.attributes,q=F.getAttributes(),z=D.defaultAttributeValues;for(let ee in q){let W=q[ee];if(W.location>=0){let oe=O[ee];if(oe===void 0&&(ee==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),ee==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor)),oe!==void 0){let le=oe.normalized,ge=oe.itemSize,Fe=e.get(oe);if(Fe===void 0)continue;let de=Fe.buffer,H=Fe.type,Y=Fe.bytesPerElement,he=H===i.INT||H===i.UNSIGNED_INT||oe.gpuType===Zu;if(oe.isInterleavedBufferAttribute){let te=oe.data,Se=te.stride,Ne=oe.offset;if(te.isInstancedInterleavedBuffer){for(let Le=0;Le<W.locationSize;Le++)p(W.location+Le,te.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Le=0;Le<W.locationSize;Le++)g(W.location+Le);i.bindBuffer(i.ARRAY_BUFFER,de);for(let Le=0;Le<W.locationSize;Le++)y(W.location+Le,ge/W.locationSize,H,le,Se*Y,(Ne+ge/W.locationSize*Le)*Y,he)}else{if(oe.isInstancedBufferAttribute){for(let te=0;te<W.locationSize;te++)p(W.location+te,oe.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let te=0;te<W.locationSize;te++)g(W.location+te);i.bindBuffer(i.ARRAY_BUFFER,de);for(let te=0;te<W.locationSize;te++)y(W.location+te,ge/W.locationSize,H,le,ge*Y,ge/W.locationSize*te*Y,he)}}else if(z!==void 0){let le=z[ee];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(W.location,le);break;case 3:i.vertexAttrib3fv(W.location,le);break;case 4:i.vertexAttrib4fv(W.location,le);break;default:i.vertexAttrib1fv(W.location,le)}}}}_()}function P(){C();for(let b in n){let D=n[b];for(let F in D){let N=D[F];for(let O in N)h(N[O].object),delete N[O];delete D[F]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let F in D){let N=D[F];for(let O in N)h(N[O].object),delete N[O];delete D[F]}delete n[b.id]}function A(b){for(let D in n){let F=n[D];if(F[b.id]===void 0)continue;let N=F[b.id];for(let O in N)h(N[O].object),delete N[O];delete F[b.id]}}function C(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Vb(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Qt&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Ht&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==di&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Gn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:P,maxSamples:E}}function Wb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Dn,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,y=_*4,v=p.clippingState||null;c.value=v,v=h(m,d,y,f);for(let P=0;P!==y;++P)v[P]=t[P];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Xb(i){let e=new WeakMap;function t(o,a){return a===Fr?o.mapping=Ws:a===Ch&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fr||a===Ch)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new hu(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ui=class extends Ra{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Os=4,Tp=[.125,.215,.35,.446,.526,.582],ts=20,ch=new Ui,Ep=new fe,lh=null,hh=0,uh=0,dh=!1,Qi=(1+Math.sqrt(5))/2,Ds=1/Qi,wp=[new R(-Qi,Ds,0),new R(Qi,Ds,0),new R(-Ds,0,Qi),new R(Ds,0,Qi),new R(0,Qi,-Ds),new R(0,Qi,Ds),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Zs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){lh=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lh,hh,uh),this._renderer.xr.enabled=dh,e.scissorTest=!1,sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lh=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Ht,format:Qt,colorSpace:Fi,depthBuffer:!1},s=Ap(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ap(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qb(r)),this._blurMaterial=Yb(r,e,t)}return s}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,ch)}_sceneToCubeUV(e,t,n,s){let a=new Ct(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ep),h.toneMapping=Pi,h.autoClear=!1;let f=new Bt({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new We(new Un,f),x=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy(Ep),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let y=this._cubeSize;sa(s,_*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ws||e.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;sa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ch)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wp[(s-r-1)%wp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new We(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ts-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ts;g>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ts}`);let p=[],_=0;for(let A=0;A<ts;++A){let C=A/x,M=Math.exp(-C*C/2);p.push(M),A===0?_+=M:A<g&&(_+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let v=this._sizeLods[s],P=3*v*(s>y-Os?s-y+Os:0),E=4*(this._cubeSize-v);sa(t,P,E,3*v,2*v),c.setRenderTarget(t),c.render(u,ch)}};function qb(i){let e=[],t=[],n=[],s=i,r=i-Os+1+Tp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Os?c=Tp[o-i+Os-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,C=E>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(M,x*m*E),y.set(d,g*m*E);let b=[E,E,E,E,E,E];v.set(b,p*m*E)}let P=new ht;P.setAttribute("position",new st(_,x)),P.setAttribute("uv",new st(y,g)),P.setAttribute("faceIndex",new st(v,p)),e.push(P),s>Os&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ap(i,e,t){let n=new At(i,e,t);return n.texture.mapping=ec,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Yb(i,e,t){let n=new Float32Array(ts),s=new R(0,1,0);return new ut({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sd(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Rp(){return new ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sd(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Cp(){return new ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function sd(){return`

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
	`}function $b(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Fr||c===Ch,h=c===Ws||c===Xs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Zs(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Zs(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Zb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jb(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let P=_[y+0],E=_[y+1],A=_[y+2];d.push(P,E,E,A,A,P)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let P=y+0,E=y+1,A=y+2;d.push(P,E,E,A,A,P)}}else return;let g=new(Tm(d)?Aa:wa)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Kb(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qb(i,e,t){let n=new WeakMap,s=new dt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,P=1;v>e.maxTextureSize&&(P=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*P*4*u),A=new Ea(E,v,P,u);A.type=Gn,A.needsUpdate=!0;let C=y*4;for(let b=0;b<u;b++){let D=g[b],F=p[b],N=_[b],O=v*P*4*b;for(let q=0;q<D.count;q++){let z=q*C;f===!0&&(s.fromBufferAttribute(D,q),E[O+z+0]=s.x,E[O+z+1]=s.y,E[O+z+2]=s.z,E[O+z+3]=0),m===!0&&(s.fromBufferAttribute(F,q),E[O+z+4]=s.x,E[O+z+5]=s.y,E[O+z+6]=s.z,E[O+z+7]=0),x===!0&&(s.fromBufferAttribute(N,q),E[O+z+8]=s.x,E[O+z+9]=s.y,E[O+z+10]=s.z,E[O+z+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new K(v,P)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function e_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Js=class extends on{constructor(e,t,n,s,r,o,a,c,l,h=Hs){if(h!==Hs&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hs&&(n=is),n===void 0&&h===Ys&&(n=qs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Lt,this.minFilter=c!==void 0?c:Lt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cm=new on,Pp=new Js(1,1),Pm=new Ea,Im=new cu,Dm=new Ca,Ip=[],Dp=[],Lp=new Float32Array(16),Up=new Float32Array(9),kp=new Float32Array(4);function tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ip[s];if(r===void 0&&(r=new Float32Array(s),Ip[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nc(i,e){let t=Dp[e];t===void 0&&(t=new Int32Array(e),Dp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function t_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function r_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,n))return;kp.set(n),i.uniformMatrix2fv(this.addr,!1,kp),kt(t,n)}}function o_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,n))return;Up.set(n),i.uniformMatrix3fv(this.addr,!1,Up),kt(t,n)}}function a_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,n))return;Lp.set(n),i.uniformMatrix4fv(this.addr,!1,Lp),kt(t,n)}}function c_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function d_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function g_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pp.compareFunction=Mm,r=Pp):r=Cm,t.setTexture2D(e||r,s)}function x_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Im,s)}function v_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Dm,s)}function y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Pm,s)}function b_(i){switch(i){case 5126:return t_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return c_;case 35667:case 35671:return l_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return y_}}function __(i,e){i.uniform1fv(this.addr,e)}function M_(i,e){let t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function S_(i,e){let t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function T_(i,e){let t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function E_(i,e){let t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function w_(i,e){let t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function A_(i,e){let t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function R_(i,e){i.uniform1iv(this.addr,e)}function C_(i,e){i.uniform2iv(this.addr,e)}function P_(i,e){i.uniform3iv(this.addr,e)}function I_(i,e){i.uniform4iv(this.addr,e)}function D_(i,e){i.uniform1uiv(this.addr,e)}function L_(i,e){i.uniform2uiv(this.addr,e)}function U_(i,e){i.uniform3uiv(this.addr,e)}function k_(i,e){i.uniform4uiv(this.addr,e)}function N_(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Cm,r[o])}function F_(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Im,r[o])}function O_(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Dm,r[o])}function B_(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Pm,r[o])}function H_(i){switch(i){case 5126:return __;case 35664:return M_;case 35665:return S_;case 35666:return T_;case 35674:return E_;case 35675:return w_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return P_;case 35669:case 35673:return I_;case 5125:return D_;case 36294:return L_;case 36295:return U_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}var uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b_(t.type)}},du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H_(t.type)}},fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function Np(i,e){i.seq.push(e),i.map[e.id]=e}function z_(i,e,t){let n=i.name,s=n.length;for(fh.lastIndex=0;;){let r=fh.exec(n),o=fh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Np(t,l===void 0?new uu(a,i,e):new du(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new fu(a),Np(t,u)),t=u}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);z_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Fp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var V_=37297,G_=0;function W_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Op=new $e;function X_(i){et._getMatrix(Op,et.workingColorSpace,i);let e=`mat3( ${Op.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case tc:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+W_(i.getShaderSource(e),o)}else return s}function q_(i,e){let t=X_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y_(i,e){let t;switch(e){case Wu:t="Linear";break;case Xu:t="Reinhard";break;case qu:t="Cineon";break;case to:t="ACESFilmic";break;case Yu:t="AgX";break;case $u:t="Neutral";break;case ax:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ra=new R;function $_(){et.getLuminanceCoefficients(ra);let i=ra.x.toFixed(4),e=ra.y.toFixed(4),t=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function J_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Pr(i){return i!==""}function Hp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(j_,eM)}var Q_=new Map;function eM(i,e){let t=Ke[e];if(t===void 0){let n=Q_.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pu(t)}var tM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(i){return i.replace(tM,nM)}function nM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function iM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function sM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ws:case Xs:e="ENVMAP_TYPE_CUBE";break;case ec:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xs:e="ENVMAP_MODE_REFRACTION";break}return e}function oM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case um:e="ENVMAP_BLENDING_MULTIPLY";break;case rx:e="ENVMAP_BLENDING_MIX";break;case ox:e="ENVMAP_BLENDING_ADD";break}return e}function aM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function cM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=iM(t),l=sM(t),h=rM(t),u=oM(t),d=aM(t),f=Z_(t),m=J_(r),x=s.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(g=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Pi?Y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,q_("linearToOutputTexel",t.outputColorSpace),$_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),o=pu(o),o=Hp(o,t),o=zp(o,t),a=pu(a),a=Hp(a,t),a=zp(a,t),o=Vp(o),a=Vp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===np?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===np?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,v=_+p+a,P=Fp(s,s.VERTEX_SHADER,y),E=Fp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,P),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(D){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(P).trim(),O=s.getShaderInfoLog(E).trim(),q=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,E);else{let ee=Bp(s,P,"vertex"),W=Bp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+ee+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||O==="")&&(z=!1);z&&(D.diagnostics={runnable:q,programLog:F,vertexShader:{log:N,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(P),s.deleteShader(E),C=new Vs(s,x),M=K_(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,V_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}var lM=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=lM++,this.code=e,this.usedTimes=0}};function hM(i,e,t,n,s,r,o){let a=new zr,c=new mu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,D,F,N){let O=F.fog,q=N.geometry,z=M.isMeshStandardMaterial?F.environment:null,ee=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),W=ee&&ee.mapping===ec?ee.image.height:null,oe=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let le=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ge=le!==void 0?le.length:0,Fe=0;q.morphAttributes.position!==void 0&&(Fe=1),q.morphAttributes.normal!==void 0&&(Fe=2),q.morphAttributes.color!==void 0&&(Fe=3);let de,H,Y,he;if(oe){let ct=Vn[oe];de=ct.vertexShader,H=ct.fragmentShader}else de=M.vertexShader,H=M.fragmentShader,c.update(M),Y=c.getVertexShaderID(M),he=c.getFragmentShaderID(M);let te=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ne=N.isInstancedMesh===!0,Le=N.isBatchedMesh===!0,je=!!M.map,$=!!M.matcap,j=!!ee,I=!!M.aoMap,Ae=!!M.lightMap,ie=!!M.bumpMap,be=!!M.normalMap,ce=!!M.displacementMap,Ue=!!M.emissiveMap,_e=!!M.metalnessMap,w=!!M.roughnessMap,S=M.anisotropy>0,B=M.clearcoat>0,Z=M.dispersion>0,ne=M.iridescence>0,J=M.sheen>0,Re=M.transmission>0,pe=S&&!!M.anisotropyMap,Me=B&&!!M.clearcoatMap,Qe=B&&!!M.clearcoatNormalMap,re=B&&!!M.clearcoatRoughnessMap,Te=ne&&!!M.iridescenceMap,Oe=ne&&!!M.iridescenceThicknessMap,ze=J&&!!M.sheenColorMap,Ee=J&&!!M.sheenRoughnessMap,nt=!!M.specularMap,Je=!!M.specularColorMap,ft=!!M.specularIntensityMap,L=Re&&!!M.transmissionMap,me=Re&&!!M.thicknessMap,X=!!M.gradientMap,Q=!!M.alphaMap,ye=M.alphaTest>0,xe=!!M.alphaHash,qe=!!M.extensions,Tt=Pi;M.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let Vt={shaderID:oe,shaderType:M.type,shaderName:M.name,vertexShader:de,fragmentShader:H,defines:M.defines,customVertexShaderID:Y,customFragmentShaderID:he,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Le,batchingColor:Le&&N._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&N.instanceColor!==null,instancingMorph:Ne&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Fi,alphaToCoverage:!!M.alphaToCoverage,map:je,matcap:$,envMap:j,envMapMode:j&&ee.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:Ae,bumpMap:ie,normalMap:be,displacementMap:d&&ce,emissiveMap:Ue,normalMapObjectSpace:be&&M.normalMapType===ux,normalMapTangentSpace:be&&M.normalMapType===nd,metalnessMap:_e,roughnessMap:w,anisotropy:S,anisotropyMap:pe,clearcoat:B,clearcoatMap:Me,clearcoatNormalMap:Qe,clearcoatRoughnessMap:re,dispersion:Z,iridescence:ne,iridescenceMap:Te,iridescenceThicknessMap:Oe,sheen:J,sheenColorMap:ze,sheenRoughnessMap:Ee,specularMap:nt,specularColorMap:Je,specularIntensityMap:ft,transmission:Re,transmissionMap:L,thicknessMap:me,gradientMap:X,opaque:M.transparent===!1&&M.blending===Ci&&M.alphaToCoverage===!1,alphaMap:Q,alphaTest:ye,alphaHash:xe,combine:M.combine,mapUv:je&&x(M.map.channel),aoMapUv:I&&x(M.aoMap.channel),lightMapUv:Ae&&x(M.lightMap.channel),bumpMapUv:ie&&x(M.bumpMap.channel),normalMapUv:be&&x(M.normalMap.channel),displacementMapUv:ce&&x(M.displacementMap.channel),emissiveMapUv:Ue&&x(M.emissiveMap.channel),metalnessMapUv:_e&&x(M.metalnessMap.channel),roughnessMapUv:w&&x(M.roughnessMap.channel),anisotropyMapUv:pe&&x(M.anisotropyMap.channel),clearcoatMapUv:Me&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&x(M.sheenRoughnessMap.channel),specularMapUv:nt&&x(M.specularMap.channel),specularColorMapUv:Je&&x(M.specularColorMap.channel),specularIntensityMapUv:ft&&x(M.specularIntensityMap.channel),transmissionMapUv:L&&x(M.transmissionMap.channel),thicknessMapUv:me&&x(M.thicknessMap.channel),alphaMapUv:Q&&x(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(be||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(je||Q),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Se,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Fe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:je&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===at,decodeVideoTextureEmissive:Ue&&M.emissiveMap.isVideoTexture===!0&&et.getTransfer(M.emissiveMap.colorSpace)===at,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xt,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&M.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(_(b,M),y(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=m[M.type],D;if(b){let F=Vn[b];D=Jn.clone(F.uniforms)}else D=M.uniforms;return D}function P(M,b){let D;for(let F=0,N=h.length;F<N;F++){let O=h[F];if(O.cacheKey===b){D=O,++D.usedTimes;break}}return D===void 0&&(D=new cM(i,b,M,r),h.push(D)),D}function E(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function uM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||dM),n.length>1&&n.sort(d||Wp),s.length>1&&s.sort(d||Wp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function fM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Xp,i.set(n,[o])):s>=r.length?(o=new Xp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function pM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new fe};break;case"SpotLight":t={position:new R,direction:new R,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":t={color:new fe,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function mM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var gM=0;function xM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vM(i){let e=new pM,t=mM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new tt,o=new tt;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,P=0,E=0,A=0;l.sort(xM);for(let M=0,b=l.length;M<b;M++){let D=l[M],F=D.color,N=D.intensity,O=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*N,u+=F.g*N,d+=F.b*N;else if(D.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(D.sh.coefficients[z],N);A++}else if(D.isDirectionalLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,W=t.get(D);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=D.shadow.matrix,_++}n.directional[f]=z,f++}else if(D.isSpotLight){let z=e.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(F).multiplyScalar(N),z.distance=O,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,n.spot[x]=z;let ee=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,ee.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[x]=ee.matrix,D.castShadow){let W=t.get(D);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=q,v++}x++}else if(D.isRectAreaLight){let z=e.get(D);z.color.copy(F).multiplyScalar(N),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=z,g++}else if(D.isPointLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){let ee=D.shadow,W=t.get(D);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=D.shadow.matrix,y++}n.point[m]=z,m++}else if(D.isHemisphereLight){let z=e.get(D);z.skyColor.copy(D.color).multiplyScalar(N),z.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[p]=z,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==P||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=f,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=P,C.numLightProbes=A,n.version=gM++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function qp(i){let e=new vM(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function yM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new qp(i),e.set(s,[a])):r>=o.length?(a=new qp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xu=class extends qn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vu=class extends qn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},bM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_M=`uniform sampler2D shadow_pass;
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
}`;function MM(i,e,t){let n=new Vr,s=new K,r=new K,o=new dt,a=new xu({depthPacking:hx}),c=new vu,l={},h=t.maxTextureSize,u={[Ii]:rn,[rn]:Ii,[Xt]:Xt},d=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:bM,fragmentShader:_M}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ht;m.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hm;let p=this.type;this.render=function(E,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Wn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=p!==ai&&this.type===ai,O=p===ai&&this.type!==ai;for(let q=0,z=E.length;q<z;q++){let ee=E[q],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let oe=W.getFrameExtents();if(s.multiply(oe),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,W.mapSize.y=r.y)),W.map===null||N===!0||O===!0){let ge=this.type!==ai?{minFilter:Lt,magFilter:Lt}:{};W.map!==null&&W.map.dispose(),W.map=new At(s.x,s.y,ge),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let le=W.getViewportCount();for(let ge=0;ge<le;ge++){let Fe=W.getViewport(ge);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),F.viewport(o),W.updateMatrices(ee,ge),n=W.getFrustum(),v(A,C,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===ai&&_(W,C),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,D)};function _(E,A){let C=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new At(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,C,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,C,f,x,null)}function y(E,A,C,M){let b=null,D=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)b=D;else if(b=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let F=b.uuid,N=A.uuid,O=l[F];O===void 0&&(O={},l[F]=O);let q=O[N];q===void 0&&(q=b.clone(),O[N]=q,A.addEventListener("dispose",P)),b=q}if(b.visible=A.visible,b.wireframe=A.wireframe,M===ai?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=i.properties.get(b);F.light=C}return b}function v(E,A,C,M,b){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===ai)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let N=e.update(E),O=E.material;if(Array.isArray(O)){let q=N.groups;for(let z=0,ee=q.length;z<ee;z++){let W=q[z],oe=O[W.materialIndex];if(oe&&oe.visible){let le=y(E,oe,M,b);E.onBeforeShadow(i,E,A,C,N,le,W),i.renderBufferDirect(C,null,N,le,E,W),E.onAfterShadow(i,E,A,C,N,le,W)}}}else if(O.visible){let q=y(E,O,M,b);E.onBeforeShadow(i,E,A,C,N,q,null),i.renderBufferDirect(C,null,N,q,E,null),E.onAfterShadow(i,E,A,C,N,q,null)}}let F=E.children;for(let N=0,O=F.length;N<O;N++)v(F[N],A,C,M,b)}function P(E){E.target.removeEventListener("dispose",P);for(let C in l){let M=l[C],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var SM={[Mh]:Sh,[Th]:Ah,[Eh]:Rh,[Gs]:wh,[Sh]:Mh,[Ah]:Th,[Rh]:Eh,[wh]:Gs};function TM(i,e){function t(){let L=!1,me=new dt,X=null,Q=new dt(0,0,0,0);return{setMask:function(ye){X!==ye&&!L&&(i.colorMask(ye,ye,ye,ye),X=ye)},setLocked:function(ye){L=ye},setClear:function(ye,xe,qe,Tt,Vt){Vt===!0&&(ye*=Tt,xe*=Tt,qe*=Tt),me.set(ye,xe,qe,Tt),Q.equals(me)===!1&&(i.clearColor(ye,xe,qe,Tt),Q.copy(me))},reset:function(){L=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let L=!1,me=!1,X=null,Q=null,ye=null;return{setReversed:function(xe){if(me!==xe){let qe=e.get("EXT_clip_control");me?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let Tt=ye;ye=null,this.setClear(Tt)}me=xe},getReversed:function(){return me},setTest:function(xe){xe?te(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(xe){X!==xe&&!L&&(i.depthMask(xe),X=xe)},setFunc:function(xe){if(me&&(xe=SM[xe]),Q!==xe){switch(xe){case Mh:i.depthFunc(i.NEVER);break;case Sh:i.depthFunc(i.ALWAYS);break;case Th:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case Eh:i.depthFunc(i.EQUAL);break;case wh:i.depthFunc(i.GEQUAL);break;case Ah:i.depthFunc(i.GREATER);break;case Rh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=xe}},setLocked:function(xe){L=xe},setClear:function(xe){ye!==xe&&(me&&(xe=1-xe),i.clearDepth(xe),ye=xe)},reset:function(){L=!1,X=null,Q=null,ye=null,me=!1}}}function s(){let L=!1,me=null,X=null,Q=null,ye=null,xe=null,qe=null,Tt=null,Vt=null;return{setTest:function(ct){L||(ct?te(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(ct){me!==ct&&!L&&(i.stencilMask(ct),me=ct)},setFunc:function(ct,An,ei){(X!==ct||Q!==An||ye!==ei)&&(i.stencilFunc(ct,An,ei),X=ct,Q=An,ye=ei)},setOp:function(ct,An,ei){(xe!==ct||qe!==An||Tt!==ei)&&(i.stencilOp(ct,An,ei),xe=ct,qe=An,Tt=ei)},setLocked:function(ct){L=ct},setClear:function(ct){Vt!==ct&&(i.clearStencil(ct),Vt=ct)},reset:function(){L=!1,me=null,X=null,Q=null,ye=null,xe=null,qe=null,Tt=null,Vt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,P=null,E=null,A=new fe(0,0,0),C=0,M=!1,b=null,D=null,F=null,N=null,O=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=ee>=2);let oe=null,le={},ge=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),de=new dt().fromArray(ge),H=new dt().fromArray(Fe);function Y(L,me,X,Q){let ye=new Uint8Array(4),xe=i.createTexture();i.bindTexture(L,xe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<X;qe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(me+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return xe}let he={};he[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(Gs),ie(!1),be(Zf),te(i.CULL_FACE),I(Wn);function te(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Se(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ne(L,me){return u[L]!==me?(i.bindFramebuffer(L,me),u[L]=me,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Le(L,me){let X=f,Q=!1;if(L){X=d.get(me),X===void 0&&(X=[],d.set(me,X));let ye=L.textures;if(X.length!==ye.length||X[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,qe=ye.length;xe<qe;xe++)X[xe]=i.COLOR_ATTACHMENT0+xe;X.length=ye.length,Q=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,Q=!0);Q&&i.drawBuffers(X)}function je(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let $={[es]:i.FUNC_ADD,[Vg]:i.FUNC_SUBTRACT,[Gg]:i.FUNC_REVERSE_SUBTRACT};$[Wg]=i.MIN,$[Xg]=i.MAX;let j={[qg]:i.ZERO,[Yg]:i.ONE,[$g]:i.SRC_COLOR,[bh]:i.SRC_ALPHA,[ex]:i.SRC_ALPHA_SATURATE,[jg]:i.DST_COLOR,[Jg]:i.DST_ALPHA,[Zg]:i.ONE_MINUS_SRC_COLOR,[_h]:i.ONE_MINUS_SRC_ALPHA,[Qg]:i.ONE_MINUS_DST_COLOR,[Kg]:i.ONE_MINUS_DST_ALPHA,[tx]:i.CONSTANT_COLOR,[nx]:i.ONE_MINUS_CONSTANT_COLOR,[ix]:i.CONSTANT_ALPHA,[sx]:i.ONE_MINUS_CONSTANT_ALPHA};function I(L,me,X,Q,ye,xe,qe,Tt,Vt,ct){if(L===Wn){x===!0&&(Se(i.BLEND),x=!1);return}if(x===!1&&(te(i.BLEND),x=!0),L!==zg){if(L!==g||ct!==M){if((p!==es||v!==es)&&(i.blendEquation(i.FUNC_ADD),p=es,v=es),ct)switch(L){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case Jf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,y=null,P=null,E=null,A.set(0,0,0),C=0,g=L,M=ct}return}ye=ye||me,xe=xe||X,qe=qe||Q,(me!==p||ye!==v)&&(i.blendEquationSeparate($[me],$[ye]),p=me,v=ye),(X!==_||Q!==y||xe!==P||qe!==E)&&(i.blendFuncSeparate(j[X],j[Q],j[xe],j[qe]),_=X,y=Q,P=xe,E=qe),(Tt.equals(A)===!1||Vt!==C)&&(i.blendColor(Tt.r,Tt.g,Tt.b,Vt),A.copy(Tt),C=Vt),g=L,M=!1}function Ae(L,me){L.side===Xt?Se(i.CULL_FACE):te(i.CULL_FACE);let X=L.side===rn;me&&(X=!X),ie(X),L.blending===Ci&&L.transparent===!1?I(Wn):I(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Q=L.stencilWrite;a.setTest(Q),Q&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ue(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(L){b!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),b=L)}function be(L){L!==Bg?(te(i.CULL_FACE),L!==D&&(L===Zf?i.cullFace(i.BACK):L===Hg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),D=L}function ce(L){L!==F&&(z&&i.lineWidth(L),F=L)}function Ue(L,me,X){L?(te(i.POLYGON_OFFSET_FILL),(N!==me||O!==X)&&(i.polygonOffset(me,X),N=me,O=X)):Se(i.POLYGON_OFFSET_FILL)}function _e(L){L?te(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function w(L){L===void 0&&(L=i.TEXTURE0+q-1),oe!==L&&(i.activeTexture(L),oe=L)}function S(L,me,X){X===void 0&&(oe===null?X=i.TEXTURE0+q-1:X=oe);let Q=le[X];Q===void 0&&(Q={type:void 0,texture:void 0},le[X]=Q),(Q.type!==L||Q.texture!==me)&&(oe!==X&&(i.activeTexture(X),oe=X),i.bindTexture(L,me||he[L]),Q.type=L,Q.texture=me)}function B(){let L=le[oe];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ze(L){de.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),de.copy(L))}function Ee(L){H.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),H.copy(L))}function nt(L,me){let X=l.get(me);X===void 0&&(X=new WeakMap,l.set(me,X));let Q=X.get(L);Q===void 0&&(Q=i.getUniformBlockIndex(me,L.name),X.set(L,Q))}function Je(L,me){let Q=l.get(me).get(L);c.get(me)!==Q&&(i.uniformBlockBinding(me,Q,L.__bindingPointIndex),c.set(me,Q))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,le={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,P=null,E=null,A=new fe(0,0,0),C=0,M=!1,b=null,D=null,F=null,N=null,O=null,de.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:Se,bindFramebuffer:Ne,drawBuffers:Le,useProgram:je,setBlending:I,setMaterial:Ae,setFlipSided:ie,setCullFace:be,setLineWidth:ce,setPolygonOffset:Ue,setScissorTest:_e,activeTexture:w,bindTexture:S,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:ne,texImage2D:Te,texImage3D:Oe,updateUBOMapping:nt,uniformBlockBinding:Je,texStorage2D:Qe,texStorage3D:re,texSubImage2D:J,texSubImage3D:Re,compressedTexSubImage2D:pe,compressedTexSubImage3D:Me,scissor:ze,viewport:Ee,reset:ft}}function Yp(i,e,t,n){let s=EM(n);switch(t){case gm:return i*e;case vm:return i*e;case ym:return i*e*2;case ju:return i*e/s.components*s.byteLength;case Qu:return i*e/s.components*s.byteLength;case bm:return i*e*2/s.components*s.byteLength;case ed:return i*e*2/s.components*s.byteLength;case xm:return i*e*3/s.components*s.byteLength;case Qt:return i*e*4/s.components*s.byteLength;case td:return i*e*4/s.components*s.byteLength;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lh:case kh:return Math.max(i,16)*Math.max(e,8)/4;case Dh:case Uh:return Math.max(i,8)*Math.max(e,8)/2;case Nh:case Fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $h:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ba:case Qh:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _m:case tu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nu:case iu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function EM(i){switch(i){case di:case fm:return{byteLength:1,components:1};case Or:case pm:case Ht:return{byteLength:2,components:1};case Ju:case Ku:return{byteLength:2,components:4};case is:case Zu:case Gn:return{byteLength:4,components:1};case mm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function wM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,S){return f?new OffscreenCanvas(w,S):Sa("canvas")}function x(w,S,B){let Z=1,ne=_e(w);if((ne.width>B||ne.height>B)&&(Z=B/Math.max(ne.width,ne.height)),Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let J=Math.floor(Z*ne.width),Re=Math.floor(Z*ne.height);u===void 0&&(u=m(J,Re));let pe=S?m(J,Re):u;return pe.width=J,pe.height=Re,pe.getContext("2d").drawImage(w,0,0,J,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+J+"x"+Re+")."),pe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function _(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,S,B,Z,ne=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let J=S;if(S===i.RED&&(B===i.FLOAT&&(J=i.R32F),B===i.HALF_FLOAT&&(J=i.R16F),B===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.R8UI),B===i.UNSIGNED_SHORT&&(J=i.R16UI),B===i.UNSIGNED_INT&&(J=i.R32UI),B===i.BYTE&&(J=i.R8I),B===i.SHORT&&(J=i.R16I),B===i.INT&&(J=i.R32I)),S===i.RG&&(B===i.FLOAT&&(J=i.RG32F),B===i.HALF_FLOAT&&(J=i.RG16F),B===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RG8UI),B===i.UNSIGNED_SHORT&&(J=i.RG16UI),B===i.UNSIGNED_INT&&(J=i.RG32UI),B===i.BYTE&&(J=i.RG8I),B===i.SHORT&&(J=i.RG16I),B===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGB8UI),B===i.UNSIGNED_SHORT&&(J=i.RGB16UI),B===i.UNSIGNED_INT&&(J=i.RGB32UI),B===i.BYTE&&(J=i.RGB8I),B===i.SHORT&&(J=i.RGB16I),B===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),B===i.UNSIGNED_INT&&(J=i.RGBA32UI),B===i.BYTE&&(J=i.RGBA8I),B===i.SHORT&&(J=i.RGBA16I),B===i.INT&&(J=i.RGBA32I)),S===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),S===i.RGBA){let Re=ne?tc:et.getTransfer(Z);B===i.FLOAT&&(J=i.RGBA32F),B===i.HALF_FLOAT&&(J=i.RGBA16F),B===i.UNSIGNED_BYTE&&(J=Re===at?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(w,S){let B;return w?S===null||S===is||S===qs?B=i.DEPTH24_STENCIL8:S===Gn?B=i.DEPTH32F_STENCIL8:S===Or&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===is||S===qs?B=i.DEPTH_COMPONENT24:S===Gn?B=i.DEPTH_COMPONENT32F:S===Or&&(B=i.DEPTH_COMPONENT16),B}function P(w,S){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==Lt&&w.minFilter!==fn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function E(w){let S=w.target;S.removeEventListener("dispose",E),C(S),S.isVideoTexture&&h.delete(S)}function A(w){let S=w.target;S.removeEventListener("dispose",A),b(S)}function C(w){let S=n.get(w);if(S.__webglInit===void 0)return;let B=w.source,Z=d.get(B);if(Z){let ne=Z[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(w),Object.keys(Z).length===0&&d.delete(B)}n.remove(w)}function M(w){let S=n.get(w);i.deleteTexture(S.__webglTexture);let B=w.source,Z=d.get(B);delete Z[S.__cacheKey],o.memory.textures--}function b(w){let S=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let ne=0;ne<S.__webglFramebuffer[Z].length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[Z][ne]);else i.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[Z]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=w.textures;for(let Z=0,ne=B.length;Z<ne;Z++){let J=n.get(B[Z]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(B[Z])}n.remove(w)}let D=0;function F(){D=0}function N(){let w=D;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),D+=1,w}function O(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function q(w,S){let B=n.get(w);if(w.isVideoTexture&&ce(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(B,w,S);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function z(w,S){let B=n.get(w);if(w.version>0&&B.__version!==w.version){H(B,w,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function ee(w,S){let B=n.get(w);if(w.version>0&&B.__version!==w.version){H(B,w,S);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function W(w,S){let B=n.get(w);if(w.version>0&&B.__version!==w.version){Y(B,w,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let oe={[Ph]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[Ih]:i.MIRRORED_REPEAT},le={[Lt]:i.NEAREST,[cx]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Hl]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},ge={[dx]:i.NEVER,[vx]:i.ALWAYS,[fx]:i.LESS,[Mm]:i.LEQUAL,[px]:i.EQUAL,[xx]:i.GEQUAL,[mx]:i.GREATER,[gx]:i.NOTEQUAL};function Fe(w,S){if(S.type===Gn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===fn||S.magFilter===Hl||S.magFilter===Bo||S.magFilter===li||S.minFilter===fn||S.minFilter===Hl||S.minFilter===Bo||S.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,oe[S.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,oe[S.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,oe[S.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,le[S.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,le[S.minFilter]),S.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ge[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Lt||S.minFilter!==Bo&&S.minFilter!==li||S.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function de(w,S){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",E));let Z=S.source,ne=d.get(Z);ne===void 0&&(ne={},d.set(Z,ne));let J=O(S);if(J!==w.__cacheKey){ne[J]===void 0&&(ne[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),ne[J].usedTimes++;let Re=ne[w.__cacheKey];Re!==void 0&&(ne[w.__cacheKey].usedTimes--,Re.usedTimes===0&&M(S)),w.__cacheKey=J,w.__webglTexture=ne[J].texture}return B}function H(w,S,B){let Z=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=i.TEXTURE_3D);let ne=de(w,S),J=S.source;t.bindTexture(Z,w.__webglTexture,i.TEXTURE0+B);let Re=n.get(J);if(J.version!==Re.__version||ne===!0){t.activeTexture(i.TEXTURE0+B);let pe=et.getPrimaries(et.workingColorSpace),Me=S.colorSpace===Ai?null:et.getPrimaries(S.colorSpace),Qe=S.colorSpace===Ai||pe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let re=x(S.image,!1,s.maxTextureSize);re=Ue(S,re);let Te=r.convert(S.format,S.colorSpace),Oe=r.convert(S.type),ze=y(S.internalFormat,Te,Oe,S.colorSpace,S.isVideoTexture);Fe(Z,S);let Ee,nt=S.mipmaps,Je=S.isVideoTexture!==!0,ft=Re.__version===void 0||ne===!0,L=J.dataReady,me=P(S,re);if(S.isDepthTexture)ze=v(S.format===Ys,S.type),ft&&(Je?t.texStorage2D(i.TEXTURE_2D,1,ze,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ze,re.width,re.height,0,Te,Oe,null));else if(S.isDataTexture)if(nt.length>0){Je&&ft&&t.texStorage2D(i.TEXTURE_2D,me,ze,nt[0].width,nt[0].height);for(let X=0,Q=nt.length;X<Q;X++)Ee=nt[X],Je?L&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Te,Oe,Ee.data):t.texImage2D(i.TEXTURE_2D,X,ze,Ee.width,Ee.height,0,Te,Oe,Ee.data);S.generateMipmaps=!1}else Je?(ft&&t.texStorage2D(i.TEXTURE_2D,me,ze,re.width,re.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,Te,Oe,re.data)):t.texImage2D(i.TEXTURE_2D,0,ze,re.width,re.height,0,Te,Oe,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Je&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ze,nt[0].width,nt[0].height,re.depth);for(let X=0,Q=nt.length;X<Q;X++)if(Ee=nt[X],S.format!==Qt)if(Te!==null)if(Je){if(L)if(S.layerUpdates.size>0){let ye=Yp(Ee.width,Ee.height,S.format,S.type);for(let xe of S.layerUpdates){let qe=Ee.data.subarray(xe*ye/Ee.data.BYTES_PER_ELEMENT,(xe+1)*ye/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,xe,Ee.width,Ee.height,1,Te,qe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Ee.width,Ee.height,re.depth,Te,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,ze,Ee.width,Ee.height,re.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Ee.width,Ee.height,re.depth,Te,Oe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,ze,Ee.width,Ee.height,re.depth,0,Te,Oe,Ee.data)}else{Je&&ft&&t.texStorage2D(i.TEXTURE_2D,me,ze,nt[0].width,nt[0].height);for(let X=0,Q=nt.length;X<Q;X++)Ee=nt[X],S.format!==Qt?Te!==null?Je?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Te,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,X,ze,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?L&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Te,Oe,Ee.data):t.texImage2D(i.TEXTURE_2D,X,ze,Ee.width,Ee.height,0,Te,Oe,Ee.data)}else if(S.isDataArrayTexture)if(Je){if(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ze,re.width,re.height,re.depth),L)if(S.layerUpdates.size>0){let X=Yp(re.width,re.height,S.format,S.type);for(let Q of S.layerUpdates){let ye=re.data.subarray(Q*X/re.data.BYTES_PER_ELEMENT,(Q+1)*X/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,Te,Oe,ye)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Te,Oe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,re.width,re.height,re.depth,0,Te,Oe,re.data);else if(S.isData3DTexture)Je?(ft&&t.texStorage3D(i.TEXTURE_3D,me,ze,re.width,re.height,re.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Te,Oe,re.data)):t.texImage3D(i.TEXTURE_3D,0,ze,re.width,re.height,re.depth,0,Te,Oe,re.data);else if(S.isFramebufferTexture){if(ft)if(Je)t.texStorage2D(i.TEXTURE_2D,me,ze,re.width,re.height);else{let X=re.width,Q=re.height;for(let ye=0;ye<me;ye++)t.texImage2D(i.TEXTURE_2D,ye,ze,X,Q,0,Te,Oe,null),X>>=1,Q>>=1}}else if(nt.length>0){if(Je&&ft){let X=_e(nt[0]);t.texStorage2D(i.TEXTURE_2D,me,ze,X.width,X.height)}for(let X=0,Q=nt.length;X<Q;X++)Ee=nt[X],Je?L&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Te,Oe,Ee):t.texImage2D(i.TEXTURE_2D,X,ze,Te,Oe,Ee);S.generateMipmaps=!1}else if(Je){if(ft){let X=_e(re);t.texStorage2D(i.TEXTURE_2D,me,ze,X.width,X.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Oe,re)}else t.texImage2D(i.TEXTURE_2D,0,ze,Te,Oe,re);g(S)&&p(Z),Re.__version=J.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Y(w,S,B){if(S.image.length!==6)return;let Z=de(w,S),ne=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let J=n.get(ne);if(ne.version!==J.__version||Z===!0){t.activeTexture(i.TEXTURE0+B);let Re=et.getPrimaries(et.workingColorSpace),pe=S.colorSpace===Ai?null:et.getPrimaries(S.colorSpace),Me=S.colorSpace===Ai||Re===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Qe=S.isCompressedTexture||S.image[0].isCompressedTexture,re=S.image[0]&&S.image[0].isDataTexture,Te=[];for(let Q=0;Q<6;Q++)!Qe&&!re?Te[Q]=x(S.image[Q],!0,s.maxCubemapSize):Te[Q]=re?S.image[Q].image:S.image[Q],Te[Q]=Ue(S,Te[Q]);let Oe=Te[0],ze=r.convert(S.format,S.colorSpace),Ee=r.convert(S.type),nt=y(S.internalFormat,ze,Ee,S.colorSpace),Je=S.isVideoTexture!==!0,ft=J.__version===void 0||Z===!0,L=ne.dataReady,me=P(S,Oe);Fe(i.TEXTURE_CUBE_MAP,S);let X;if(Qe){Je&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,nt,Oe.width,Oe.height);for(let Q=0;Q<6;Q++){X=Te[Q].mipmaps;for(let ye=0;ye<X.length;ye++){let xe=X[ye];S.format!==Qt?ze!==null?Je?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,xe.width,xe.height,ze,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,nt,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,xe.width,xe.height,ze,Ee,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,nt,xe.width,xe.height,0,ze,Ee,xe.data)}}}else{if(X=S.mipmaps,Je&&ft){X.length>0&&me++;let Q=_e(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,nt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){Je?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Te[Q].width,Te[Q].height,ze,Ee,Te[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,nt,Te[Q].width,Te[Q].height,0,ze,Ee,Te[Q].data);for(let ye=0;ye<X.length;ye++){let qe=X[ye].image[Q].image;Je?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,qe.width,qe.height,ze,Ee,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,nt,qe.width,qe.height,0,ze,Ee,qe.data)}}else{Je?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ze,Ee,Te[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,nt,ze,Ee,Te[Q]);for(let ye=0;ye<X.length;ye++){let xe=X[ye];Je?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,ze,Ee,xe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,nt,ze,Ee,xe.image[Q])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),J.__version=ne.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function he(w,S,B,Z,ne,J){let Re=r.convert(B.format,B.colorSpace),pe=r.convert(B.type),Me=y(B.internalFormat,Re,pe,B.colorSpace),Qe=n.get(S),re=n.get(B);if(re.__renderTarget=S,!Qe.__hasExternalTextures){let Te=Math.max(1,S.width>>J),Oe=Math.max(1,S.height>>J);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,J,Me,Te,Oe,S.depth,0,Re,pe,null):t.texImage2D(ne,J,Me,Te,Oe,0,Re,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),be(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ne,re.__webglTexture,0,ie(S)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ne,re.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(w,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),S.depthBuffer){let Z=S.depthTexture,ne=Z&&Z.isDepthTexture?Z.type:null,J=v(S.stencilBuffer,ne),Re=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=ie(S);be(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,J,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,w)}else{let Z=S.textures;for(let ne=0;ne<Z.length;ne++){let J=Z[ne],Re=r.convert(J.format,J.colorSpace),pe=r.convert(J.type),Me=y(J.internalFormat,Re,pe,J.colorSpace),Qe=ie(S);B&&be(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,Me,S.width,S.height):be(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,Me,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Me,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let ne=Z.__webglTexture,J=ie(S);if(S.depthTexture.format===Hs)be(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(S.depthTexture.format===Ys)be(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ne(w){let S=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",ne)};Z.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=Z}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Se(S.__webglFramebuffer,w)}else if(B){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=i.createRenderbuffer(),te(S.__webglDepthbuffer[Z],w,!1);else{let ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),te(S.__webglDepthbuffer,w,!1);else{let Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(w,S,B){let Z=n.get(w);S!==void 0&&he(Z.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ne(w)}function je(w){let S=w.texture,B=n.get(w),Z=n.get(S);w.addEventListener("dispose",A);let ne=w.textures,J=w.isWebGLCubeRenderTarget===!0,Re=ne.length>1;if(Re||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=S.version,o.memory.textures++),J){B.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[pe]=[];for(let Me=0;Me<S.mipmaps.length;Me++)B.__webglFramebuffer[pe][Me]=i.createFramebuffer()}else B.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)B.__webglFramebuffer[pe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Re)for(let pe=0,Me=ne.length;pe<Me;pe++){let Qe=n.get(ne[pe]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&be(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pe=0;pe<ne.length;pe++){let Me=ne[pe];B.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[pe]);let Qe=r.convert(Me.format,Me.colorSpace),re=r.convert(Me.type),Te=y(Me.internalFormat,Qe,re,Me.colorSpace,w.isXRRenderTarget===!0),Oe=ie(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Te,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,B.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),te(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)he(B.__webglFramebuffer[pe][Me],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Me);else he(B.__webglFramebuffer[pe],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let pe=0,Me=ne.length;pe<Me;pe++){let Qe=ne[pe],re=n.get(Qe);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),Fe(i.TEXTURE_2D,Qe),he(B.__webglFramebuffer,w,Qe,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),g(Qe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,Z.__webglTexture),Fe(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)he(B.__webglFramebuffer[Me],w,S,i.COLOR_ATTACHMENT0,pe,Me);else he(B.__webglFramebuffer,w,S,i.COLOR_ATTACHMENT0,pe,0);g(S)&&p(pe),t.unbindTexture()}w.depthBuffer&&Ne(w)}function $(w){let S=w.textures;for(let B=0,Z=S.length;B<Z;B++){let ne=S[B];if(g(ne)){let J=_(w),Re=n.get(ne).__webglTexture;t.bindTexture(J,Re),p(J),t.unbindTexture()}}}let j=[],I=[];function Ae(w){if(w.samples>0){if(be(w)===!1){let S=w.textures,B=w.width,Z=w.height,ne=i.COLOR_BUFFER_BIT,J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(w),pe=S.length>1;if(pe)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Me]);let Qe=n.get(S[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,B,Z,0,0,B,Z,ne,i.NEAREST),c===!0&&(j.length=0,I.length=0,j.push(i.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.resolveDepthBuffer===!1&&(j.push(J),I.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Me]);let Qe=n.get(S[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let S=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ie(w){return Math.min(s.maxSamples,w.samples)}function be(w){let S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ce(w){let S=o.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function Ue(w,S){let B=w.colorSpace,Z=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Fi&&B!==Ai&&(et.getTransfer(B)===at?(Z!==Qt||ne!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function _e(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=z,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=Le,this.setupRenderTarget=je,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=he,this.useMultisampledRTT=be}function AM(i,e){function t(n,s=Ai){let r,o=et.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===Ju)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ku)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fm)return i.BYTE;if(n===pm)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Zu)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Ht)return i.HALF_FLOAT;if(n===gm)return i.ALPHA;if(n===xm)return i.RGB;if(n===Qt)return i.RGBA;if(n===vm)return i.LUMINANCE;if(n===ym)return i.LUMINANCE_ALPHA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===ju)return i.RED;if(n===Qu)return i.RED_INTEGER;if(n===bm)return i.RG;if(n===ed)return i.RG_INTEGER;if(n===td)return i.RGBA_INTEGER;if(n===ga||n===xa||n===va||n===ya)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dh||n===Lh||n===Uh||n===kh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nh||n===Fh||n===Oh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nh||n===Fh)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bh||n===Hh||n===zh||n===Vh||n===Gh||n===Wh||n===Xh||n===qh||n===Yh||n===$h||n===Zh||n===Jh||n===Kh||n===jh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$h)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jh)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===Qh||n===eu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ba)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_m||n===tu||n===nu||n===iu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===iu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yu=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},RM={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(RM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},CM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PM=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new on,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:CM,fragmentShader:PM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends Di{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new bu,g=t.getContextAttributes(),p=null,_=null,y=[],v=[],P=new K,E=null,A=new Ct;A.viewport=new dt;let C=new Ct;C.viewport=new dt;let M=[A,C],b=new yu,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=y[H];return Y===void 0&&(Y=new Lr,y[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=y[H];return Y===void 0&&(Y=new Lr,y[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=y[H];return Y===void 0&&(Y=new Lr,y[H]=Y),Y.getHandSpace()};function N(H){let Y=v.indexOf(H.inputSource);if(Y===-1)return;let he=y[Y];he!==void 0&&(he.update(H.inputSource,H.frame,l||o),he.dispatchEvent({type:H.type,data:H.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let H=0;H<y.length;H++){let Y=v[H];Y!==null&&(v[H]=null,y[H].disconnect(Y))}D=null,F=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let Y={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new At(f.framebufferWidth,f.framebufferHeight,{format:Qt,type:di,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Y=null,he=null,te=null;g.depth&&(te=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=g.stencil?Ys:Hs,he=g.stencil?qs:is);let Se={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new At(d.textureWidth,d.textureHeight,{format:Qt,type:di,depthTexture:new Js(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(H){for(let Y=0;Y<H.removed.length;Y++){let he=H.removed[Y],te=v.indexOf(he);te>=0&&(v[te]=null,y[te].disconnect(he))}for(let Y=0;Y<H.added.length;Y++){let he=H.added[Y],te=v.indexOf(he);if(te===-1){for(let Ne=0;Ne<y.length;Ne++)if(Ne>=v.length){v.push(he),te=Ne;break}else if(v[Ne]===null){v[Ne]=he,te=Ne;break}if(te===-1)break}let Se=y[te];Se&&Se.connect(he)}}let z=new R,ee=new R;function W(H,Y,he){z.setFromMatrixPosition(Y.matrixWorld),ee.setFromMatrixPosition(he.matrixWorld);let te=z.distanceTo(ee),Se=Y.projectionMatrix.elements,Ne=he.projectionMatrix.elements,Le=Se[14]/(Se[10]-1),je=Se[14]/(Se[10]+1),$=(Se[9]+1)/Se[5],j=(Se[9]-1)/Se[5],I=(Se[8]-1)/Se[0],Ae=(Ne[8]+1)/Ne[0],ie=Le*I,be=Le*Ae,ce=te/(-I+Ae),Ue=ce*-I;if(Y.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ue),H.translateZ(ce),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Se[10]===-1)H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let _e=Le+ce,w=je+ce,S=ie-Ue,B=be+(te-Ue),Z=$*je/w*_e,ne=j*je/w*_e;H.projectionMatrix.makePerspective(S,B,Z,ne,_e,w),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function oe(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Y=H.near,he=H.far;x.texture!==null&&(x.depthNear>0&&(Y=x.depthNear),x.depthFar>0&&(he=x.depthFar)),b.near=C.near=A.near=Y,b.far=C.far=A.far=he,(D!==b.near||F!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,F=b.far),A.layers.mask=H.layers.mask|2,C.layers.mask=H.layers.mask|4,b.layers.mask=A.layers.mask|C.layers.mask;let te=H.parent,Se=b.cameras;oe(b,te);for(let Ne=0;Ne<Se.length;Ne++)oe(Se[Ne],te);Se.length===2?W(b,A,C):b.projectionMatrix.copy(A.projectionMatrix),le(H,b,te)};function le(H,Y,he){he===null?H.matrix.copy(Y.matrixWorld):(H.matrix.copy(he.matrixWorld),H.matrix.invert(),H.matrix.multiply(Y.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Br*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let ge=null;function Fe(H,Y){if(h=Y.getViewerPose(l||o),m=Y,h!==null){let he=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let te=!1;he.length!==b.cameras.length&&(b.cameras.length=0,te=!0);for(let Ne=0;Ne<he.length;Ne++){let Le=he[Ne],je=null;if(f!==null)je=f.getViewport(Le);else{let j=u.getViewSubImage(d,Le);je=j.viewport,Ne===0&&(e.setRenderTargetTextures(_,j.colorTexture,d.ignoreDepthValues?void 0:j.depthStencilTexture),e.setRenderTarget(_))}let $=M[Ne];$===void 0&&($=new Ct,$.layers.enable(Ne),$.viewport=new dt,M[Ne]=$),$.matrix.fromArray(Le.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Le.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(je.x,je.y,je.width,je.height),Ne===0&&(b.matrix.copy($.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),te===!0&&b.cameras.push($)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let Ne=u.getDepthInformation(he[0]);Ne&&Ne.isValid&&Ne.texture&&x.init(e,Ne,s.renderState)}}for(let he=0;he<y.length;he++){let te=v[he],Se=y[he];te!==null&&Se!==void 0&&Se.update(te,Y,l||o)}ge&&ge(H,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let de=new Rm;de.setAnimationLoop(Fe),this.setAnimationLoop=function(H){ge=H},this.dispose=function(){}}},ji=new an,IM=new tt;function DM(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Am(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,ji.copy(v),ji.x*=-1,ji.y*=-1,ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),g.envMapRotation.value.setFromMatrix4(IM.makeRotationFromEuler(ji)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function LM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=s[_.id];v===void 0&&(m(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));let P=y.program;n.updateUBOMapping(_,P);let E=e.render.frame;r[_.id]!==E&&(d(_),r[_.id]=E)}function h(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),P=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],v=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,A=v.length;E<A;E++){let C=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,b=C.length;M<b;M++){let D=C[M];if(f(D,E,M,P)===!0){let F=D.__offset,N=Array.isArray(D.value)?D.value:[D.value],O=0;for(let q=0;q<N.length;q++){let z=N[q],ee=x(z);typeof z=="number"||typeof z=="boolean"?(D.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,F+O,D.__data)):z.isMatrix3?(D.__data[0]=z.elements[0],D.__data[1]=z.elements[1],D.__data[2]=z.elements[2],D.__data[3]=0,D.__data[4]=z.elements[3],D.__data[5]=z.elements[4],D.__data[6]=z.elements[5],D.__data[7]=0,D.__data[8]=z.elements[6],D.__data[9]=z.elements[7],D.__data[10]=z.elements[8],D.__data[11]=0):(z.toArray(D.__data,O),O+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,v,P){let E=_.value,A=y+"_"+v;if(P[A]===void 0)return typeof E=="number"||typeof E=="boolean"?P[A]=E:P[A]=E.clone(),!0;{let C=P[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return P[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(_){let y=_.uniforms,v=0,P=16;for(let A=0,C=y.length;A<C;A++){let M=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,D=M.length;b<D;b++){let F=M[b],N=Array.isArray(F.value)?F.value:[F.value];for(let O=0,q=N.length;O<q;O++){let z=N[O],ee=x(z),W=v%P,oe=W%ee.boundary,le=W+oe;v+=oe,le!==0&&P-le<ee.storage&&(v+=P-le),F.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=ee.storage}}}let E=v%P;return E>0&&(v+=P-E),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Pa=class{constructor(e={}){let{canvas:t=kx(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this.toneMapping=Pi,this.toneMappingExposure=1;let v=this,P=!1,E=0,A=0,C=null,M=-1,b=null,D=new dt,F=new dt,N=null,O=new fe(0),q=0,z=t.width,ee=t.height,W=1,oe=null,le=null,ge=new dt(0,0,z,ee),Fe=new dt(0,0,z,ee),de=!1,H=new Vr,Y=!1,he=!1,te=new tt,Se=new tt,Ne=new R,Le=new dt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function j(){return C===null?W:1}let I=n;function Ae(T,U){return t.getContext(T,U)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vu}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",xe,!1),I===null){let U="webgl2";if(I=Ae(U,T),I===null)throw Ae(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ie,be,ce,Ue,_e,w,S,B,Z,ne,J,Re,pe,Me,Qe,re,Te,Oe,ze,Ee,nt,Je,ft,L;function me(){ie=new Zb(I),ie.init(),Je=new AM(I,ie),be=new Gb(I,ie,e,Je),ce=new TM(I,ie),be.reverseDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),Ue=new jb(I),_e=new uM,w=new wM(I,ie,ce,_e,be,Je,Ue),S=new Xb(v),B=new $b(v),Z=new rv(I),ft=new zb(I,Z),ne=new Jb(I,Z,Ue,ft),J=new e_(I,ne,Z,Ue),ze=new Qb(I,be,w),re=new Wb(_e),Re=new hM(v,S,B,ie,be,ft,re),pe=new DM(v,_e),Me=new fM,Qe=new yM(ie),Oe=new Hb(v,S,B,ce,J,f,c),Te=new MM(v,J,be),L=new LM(I,Ue,be,ce),Ee=new Vb(I,ie,Ue),nt=new Kb(I,ie,Ue),Ue.programs=Re.programs,v.capabilities=be,v.extensions=ie,v.properties=_e,v.renderLists=Me,v.shadowMap=Te,v.state=ce,v.info=Ue}me();let X=new _u(v,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=ie.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ie.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(z,ee,!1))},this.getSize=function(T){return T.set(z,ee)},this.setSize=function(T,U,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,ee=U,t.width=Math.floor(T*W),t.height=Math.floor(U*W),V===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(z*W,ee*W).floor()},this.setDrawingBufferSize=function(T,U,V){z=T,ee=U,W=V,t.width=Math.floor(T*V),t.height=Math.floor(U*V),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(ge)},this.setViewport=function(T,U,V,G){T.isVector4?ge.set(T.x,T.y,T.z,T.w):ge.set(T,U,V,G),ce.viewport(D.copy(ge).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Fe)},this.setScissor=function(T,U,V,G){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,U,V,G),ce.scissor(F.copy(Fe).multiplyScalar(W).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){ce.setScissorTest(de=T)},this.setOpaqueSort=function(T){oe=T},this.setTransparentSort=function(T){le=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(T=!0,U=!0,V=!0){let G=0;if(T){let k=!1;if(C!==null){let ae=C.texture.format;k=ae===td||ae===ed||ae===Qu}if(k){let ae=C.texture.type,ve=ae===di||ae===is||ae===Or||ae===qs||ae===Ju||ae===Ku,Ce=Oe.getClearColor(),Pe=Oe.getClearAlpha(),Ve=Ce.r,Ye=Ce.g,Ie=Ce.b;ve?(m[0]=Ve,m[1]=Ye,m[2]=Ie,m[3]=Pe,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Ve,x[1]=Ye,x[2]=Ie,x[3]=Pe,I.clearBufferiv(I.COLOR,0,x))}else G|=I.COLOR_BUFFER_BIT}U&&(G|=I.DEPTH_BUFFER_BIT),V&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Me.dispose(),Qe.dispose(),_e.dispose(),S.dispose(),B.dispose(),J.dispose(),ft.dispose(),L.dispose(),Re.dispose(),X.dispose(),X.removeEventListener("sessionstart",Hf),X.removeEventListener("sessionend",zf),qi.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=Ue.autoReset,U=Te.enabled,V=Te.autoUpdate,G=Te.needsUpdate,k=Te.type;me(),Ue.autoReset=T,Te.enabled=U,Te.autoUpdate=V,Te.needsUpdate=G,Te.type=k}function xe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qe(T){let U=T.target;U.removeEventListener("dispose",qe),Tt(U)}function Tt(T){Vt(T),_e.remove(T)}function Vt(T){let U=_e.get(T).programs;U!==void 0&&(U.forEach(function(V){Re.releaseProgram(V)}),T.isShaderMaterial&&Re.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,V,G,k,ae){U===null&&(U=je);let ve=k.isMesh&&k.matrixWorld.determinant()<0,Ce=Cg(T,U,V,G,k);ce.setMaterial(G,ve);let Pe=V.index,Ve=1;if(G.wireframe===!0){if(Pe=ne.getWireframeAttribute(V),Pe===void 0)return;Ve=2}let Ye=V.drawRange,Ie=V.attributes.position,it=Ye.start*Ve,pt=(Ye.start+Ye.count)*Ve;ae!==null&&(it=Math.max(it,ae.start*Ve),pt=Math.min(pt,(ae.start+ae.count)*Ve)),Pe!==null?(it=Math.max(it,0),pt=Math.min(pt,Pe.count)):Ie!=null&&(it=Math.max(it,0),pt=Math.min(pt,Ie.count));let xt=pt-it;if(xt<0||xt===1/0)return;ft.setup(k,G,Ce,V,Pe);let sn,rt=Ee;if(Pe!==null&&(sn=Z.get(Pe),rt=nt,rt.setIndex(sn)),k.isMesh)G.wireframe===!0?(ce.setLineWidth(G.wireframeLinewidth*j()),rt.setMode(I.LINES)):rt.setMode(I.TRIANGLES);else if(k.isLine){let De=G.linewidth;De===void 0&&(De=1),ce.setLineWidth(De*j()),k.isLineSegments?rt.setMode(I.LINES):k.isLineLoop?rt.setMode(I.LINE_LOOP):rt.setMode(I.LINE_STRIP)}else k.isPoints?rt.setMode(I.POINTS):k.isSprite&&rt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)rt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))rt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let De=k._multiDrawStarts,ti=k._multiDrawCounts,ot=k._multiDrawCount,Rn=Pe?Z.get(Pe).bytesPerElement:1,vs=_e.get(G).currentProgram.getUniforms();for(let hn=0;hn<ot;hn++)vs.setValue(I,"_gl_DrawID",hn),rt.render(De[hn]/Rn,ti[hn])}else if(k.isInstancedMesh)rt.renderInstances(it,xt,k.count);else if(V.isInstancedBufferGeometry){let De=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ti=Math.min(V.instanceCount,De);rt.renderInstances(it,xt,ti)}else rt.render(it,xt)};function ct(T,U,V){T.transparent===!0&&T.side===Xt&&T.forceSinglePass===!1?(T.side=rn,T.needsUpdate=!0,Fo(T,U,V),T.side=Ii,T.needsUpdate=!0,Fo(T,U,V),T.side=Xt):Fo(T,U,V)}this.compile=function(T,U,V=null){V===null&&(V=T),p=Qe.get(V),p.init(U),y.push(p),V.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==V&&T.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let G=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ae=k.material;if(ae)if(Array.isArray(ae))for(let ve=0;ve<ae.length;ve++){let Ce=ae[ve];ct(Ce,V,k),G.add(Ce)}else ct(ae,V,k),G.add(ae)}),y.pop(),p=null,G},this.compileAsync=function(T,U,V=null){let G=this.compile(T,U,V);return new Promise(k=>{function ae(){if(G.forEach(function(ve){_e.get(ve).currentProgram.isReady()&&G.delete(ve)}),G.size===0){k(T);return}setTimeout(ae,10)}ie.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let An=null;function ei(T){An&&An(T)}function Hf(){qi.stop()}function zf(){qi.start()}let qi=new Rm;qi.setAnimationLoop(ei),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(T){An=T,X.setAnimationLoop(T),T===null?qi.stop():qi.start()},X.addEventListener("sessionstart",Hf),X.addEventListener("sessionend",zf),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,U,C),p=Qe.get(T,y.length),p.init(U),y.push(p),Se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),H.setFromProjectionMatrix(Se),he=this.localClippingEnabled,Y=re.init(this.clippingPlanes,he),g=Me.get(T,_.length),g.init(),_.push(g),X.enabled===!0&&X.isPresenting===!0){let ae=v.xr.getDepthSensingMesh();ae!==null&&Ol(ae,U,-1/0,v.sortObjects)}Ol(T,U,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(oe,le),$=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,$&&Oe.addToRenderList(g,T),this.info.render.frame++,Y===!0&&re.beginShadows();let V=p.state.shadowsArray;Te.render(V,T,U),Y===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,k=g.transmissive;if(p.setupLights(),U.isArrayCamera){let ae=U.cameras;if(k.length>0)for(let ve=0,Ce=ae.length;ve<Ce;ve++){let Pe=ae[ve];Gf(G,k,T,Pe)}$&&Oe.render(T);for(let ve=0,Ce=ae.length;ve<Ce;ve++){let Pe=ae[ve];Vf(g,T,Pe,Pe.viewport)}}else k.length>0&&Gf(G,k,T,U),$&&Oe.render(T),Vf(g,T,U);C!==null&&(w.updateMultisampleRenderTarget(C),w.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,U),ft.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],Y===!0&&re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ol(T,U,V,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||H.intersectsSprite(T)){G&&Le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);let ve=J.update(T),Ce=T.material;Ce.visible&&g.push(T,ve,Ce,V,Le.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||H.intersectsObject(T))){let ve=J.update(T),Ce=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Le.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Le.copy(ve.boundingSphere.center)),Le.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(Ce)){let Pe=ve.groups;for(let Ve=0,Ye=Pe.length;Ve<Ye;Ve++){let Ie=Pe[Ve],it=Ce[Ie.materialIndex];it&&it.visible&&g.push(T,ve,it,V,Le.z,Ie)}}else Ce.visible&&g.push(T,ve,Ce,V,Le.z,null)}}let ae=T.children;for(let ve=0,Ce=ae.length;ve<Ce;ve++)Ol(ae[ve],U,V,G)}function Vf(T,U,V,G){let k=T.opaque,ae=T.transmissive,ve=T.transparent;p.setupLightsView(V),Y===!0&&re.setGlobalState(v.clippingPlanes,V),G&&ce.viewport(D.copy(G)),k.length>0&&No(k,U,V),ae.length>0&&No(ae,U,V),ve.length>0&&No(ve,U,V),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Gf(T,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new At(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Ht:di,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let ae=p.state.transmissionRenderTarget[G.id],ve=G.viewport||D;ae.setSize(ve.z,ve.w);let Ce=v.getRenderTarget();v.setRenderTarget(ae),v.getClearColor(O),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),$&&Oe.render(V);let Pe=v.toneMapping;v.toneMapping=Pi;let Ve=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Y===!0&&re.setGlobalState(v.clippingPlanes,G),No(T,V,G),w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Ie=0,it=U.length;Ie<it;Ie++){let pt=U[Ie],xt=pt.object,sn=pt.geometry,rt=pt.material,De=pt.group;if(rt.side===Xt&&xt.layers.test(G.layers)){let ti=rt.side;rt.side=rn,rt.needsUpdate=!0,Wf(xt,V,G,sn,rt,De),rt.side=ti,rt.needsUpdate=!0,Ye=!0}}Ye===!0&&(w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae))}v.setRenderTarget(Ce),v.setClearColor(O,q),Ve!==void 0&&(G.viewport=Ve),v.toneMapping=Pe}function No(T,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let k=0,ae=T.length;k<ae;k++){let ve=T[k],Ce=ve.object,Pe=ve.geometry,Ve=G===null?ve.material:G,Ye=ve.group;Ce.layers.test(V.layers)&&Wf(Ce,U,V,Pe,Ve,Ye)}}function Wf(T,U,V,G,k,ae){T.onBeforeRender(v,U,V,G,k,ae),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(v,U,V,G,T,ae),k.transparent===!0&&k.side===Xt&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,v.renderBufferDirect(V,U,G,k,T,ae),k.side=Ii,k.needsUpdate=!0,v.renderBufferDirect(V,U,G,k,T,ae),k.side=Xt):v.renderBufferDirect(V,U,G,k,T,ae),T.onAfterRender(v,U,V,G,k,ae)}function Fo(T,U,V){U.isScene!==!0&&(U=je);let G=_e.get(T),k=p.state.lights,ae=p.state.shadowsArray,ve=k.state.version,Ce=Re.getParameters(T,k.state,ae,U,V),Pe=Re.getProgramCacheKey(Ce),Ve=G.programs;G.environment=T.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(T.isMeshStandardMaterial?B:S).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",qe),Ve=new Map,G.programs=Ve);let Ye=Ve.get(Pe);if(Ye!==void 0){if(G.currentProgram===Ye&&G.lightsStateVersion===ve)return qf(T,Ce),Ye}else Ce.uniforms=Re.getUniforms(T),T.onBeforeCompile(Ce,v),Ye=Re.acquireProgram(Ce,Pe),Ve.set(Pe,Ye),G.uniforms=Ce.uniforms;let Ie=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=re.uniform),qf(T,Ce),G.needsLights=Ig(T),G.lightsStateVersion=ve,G.needsLights&&(Ie.ambientLightColor.value=k.state.ambient,Ie.lightProbe.value=k.state.probe,Ie.directionalLights.value=k.state.directional,Ie.directionalLightShadows.value=k.state.directionalShadow,Ie.spotLights.value=k.state.spot,Ie.spotLightShadows.value=k.state.spotShadow,Ie.rectAreaLights.value=k.state.rectArea,Ie.ltc_1.value=k.state.rectAreaLTC1,Ie.ltc_2.value=k.state.rectAreaLTC2,Ie.pointLights.value=k.state.point,Ie.pointLightShadows.value=k.state.pointShadow,Ie.hemisphereLights.value=k.state.hemi,Ie.directionalShadowMap.value=k.state.directionalShadowMap,Ie.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ie.spotShadowMap.value=k.state.spotShadowMap,Ie.spotLightMatrix.value=k.state.spotLightMatrix,Ie.spotLightMap.value=k.state.spotLightMap,Ie.pointShadowMap.value=k.state.pointShadowMap,Ie.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Ye,G.uniformsList=null,Ye}function Xf(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Vs.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function qf(T,U){let V=_e.get(T);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Cg(T,U,V,G,k){U.isScene!==!0&&(U=je),w.resetTextureUnits();let ae=U.fog,ve=G.isMeshStandardMaterial?U.environment:null,Ce=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Fi,Pe=(G.isMeshStandardMaterial?B:S).get(G.envMap||ve),Ve=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ye=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!V.morphAttributes.position,it=!!V.morphAttributes.normal,pt=!!V.morphAttributes.color,xt=Pi;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xt=v.toneMapping);let sn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,rt=sn!==void 0?sn.length:0,De=_e.get(G),ti=p.state.lights;if(Y===!0&&(he===!0||T!==b)){let vn=T===b&&G.id===M;re.setState(G,T,vn)}let ot=!1;G.version===De.__version?(De.needsLights&&De.lightsStateVersion!==ti.state.version||De.outputColorSpace!==Ce||k.isBatchedMesh&&De.batching===!1||!k.isBatchedMesh&&De.batching===!0||k.isBatchedMesh&&De.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&De.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&De.instancing===!1||!k.isInstancedMesh&&De.instancing===!0||k.isSkinnedMesh&&De.skinning===!1||!k.isSkinnedMesh&&De.skinning===!0||k.isInstancedMesh&&De.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&De.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&De.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&De.instancingMorph===!1&&k.morphTexture!==null||De.envMap!==Pe||G.fog===!0&&De.fog!==ae||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==re.numPlanes||De.numIntersection!==re.numIntersection)||De.vertexAlphas!==Ve||De.vertexTangents!==Ye||De.morphTargets!==Ie||De.morphNormals!==it||De.morphColors!==pt||De.toneMapping!==xt||De.morphTargetsCount!==rt)&&(ot=!0):(ot=!0,De.__version=G.version);let Rn=De.currentProgram;ot===!0&&(Rn=Fo(G,U,k));let vs=!1,hn=!1,xr=!1,vt=Rn.getUniforms(),zn=De.uniforms;if(ce.useProgram(Rn.program)&&(vs=!0,hn=!0,xr=!0),G.id!==M&&(M=G.id,hn=!0),vs||b!==T){ce.buffers.depth.getReversed()?(te.copy(T.projectionMatrix),Fx(te),Ox(te),vt.setValue(I,"projectionMatrix",te)):vt.setValue(I,"projectionMatrix",T.projectionMatrix),vt.setValue(I,"viewMatrix",T.matrixWorldInverse);let yi=vt.map.cameraPosition;yi!==void 0&&yi.setValue(I,Ne.setFromMatrixPosition(T.matrixWorld)),be.logarithmicDepthBuffer&&vt.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&vt.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,hn=!0,xr=!0)}if(k.isSkinnedMesh){vt.setOptional(I,k,"bindMatrix"),vt.setOptional(I,k,"bindMatrixInverse");let vn=k.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),vt.setValue(I,"boneTexture",vn.boneTexture,w))}k.isBatchedMesh&&(vt.setOptional(I,k,"batchingTexture"),vt.setValue(I,"batchingTexture",k._matricesTexture,w),vt.setOptional(I,k,"batchingIdTexture"),vt.setValue(I,"batchingIdTexture",k._indirectTexture,w),vt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&vt.setValue(I,"batchingColorTexture",k._colorsTexture,w));let vr=V.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&ze.update(k,V,Rn),(hn||De.receiveShadow!==k.receiveShadow)&&(De.receiveShadow=k.receiveShadow,vt.setValue(I,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(zn.envMap.value=Pe,zn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(zn.envMapIntensity.value=U.environmentIntensity),hn&&(vt.setValue(I,"toneMappingExposure",v.toneMappingExposure),De.needsLights&&Pg(zn,xr),ae&&G.fog===!0&&pe.refreshFogUniforms(zn,ae),pe.refreshMaterialUniforms(zn,G,W,ee,p.state.transmissionRenderTarget[T.id]),Vs.upload(I,Xf(De),zn,w)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Vs.upload(I,Xf(De),zn,w),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&vt.setValue(I,"center",k.center),vt.setValue(I,"modelViewMatrix",k.modelViewMatrix),vt.setValue(I,"normalMatrix",k.normalMatrix),vt.setValue(I,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let vn=G.uniformsGroups;for(let yi=0,bi=vn.length;yi<bi;yi++){let Yf=vn[yi];L.update(Yf,Rn),L.bind(Yf,Rn)}}return Rn}function Pg(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Ig(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,U,V){_e.get(T.texture).__webglTexture=U,_e.get(T.depthTexture).__webglTexture=V;let G=_e.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){let V=_e.get(T);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,V=0){C=T,E=U,A=V;let G=!0,k=null,ae=!1,ve=!1;if(T){let Pe=_e.get(T);if(Pe.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(Pe.__webglFramebuffer===void 0)w.setupRenderTarget(T);else if(Pe.__hasExternalTextures)w.rebindTextures(T,_e.get(T.texture).__webglTexture,_e.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ie=T.depthTexture;if(Pe.__boundDepthTexture!==Ie){if(Ie!==null&&_e.has(Ie)&&(T.width!==Ie.image.width||T.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(T)}}let Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ve=!0);let Ye=_e.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ye[U])?k=Ye[U][V]:k=Ye[U],ae=!0):T.samples>0&&w.useMultisampledRTT(T)===!1?k=_e.get(T).__webglMultisampledFramebuffer:Array.isArray(Ye)?k=Ye[V]:k=Ye,D.copy(T.viewport),F.copy(T.scissor),N=T.scissorTest}else D.copy(ge).multiplyScalar(W).floor(),F.copy(Fe).multiplyScalar(W).floor(),N=de;if(ce.bindFramebuffer(I.FRAMEBUFFER,k)&&G&&ce.drawBuffers(T,k),ce.viewport(D),ce.scissor(F),ce.setScissorTest(N),ae){let Pe=_e.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pe.__webglTexture,V)}else if(ve){let Pe=_e.get(T.texture),Ve=U||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pe.__webglTexture,V||0,Ve)}M=-1},this.readRenderTargetPixels=function(T,U,V,G,k,ae,ve){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Ce=Ce[ve]),Ce){ce.bindFramebuffer(I.FRAMEBUFFER,Ce);try{let Pe=T.texture,Ve=Pe.format,Ye=Pe.type;if(!be.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&V>=0&&V<=T.height-k&&I.readPixels(U,V,G,k,Je.convert(Ve),Je.convert(Ye),ae)}finally{let Pe=C!==null?_e.get(C).__webglFramebuffer:null;ce.bindFramebuffer(I.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(T,U,V,G,k,ae,ve){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Ce=Ce[ve]),Ce){let Pe=T.texture,Ve=Pe.format,Ye=Pe.type;if(!be.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-G&&V>=0&&V<=T.height-k){ce.bindFramebuffer(I.FRAMEBUFFER,Ce);let Ie=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ie),I.bufferData(I.PIXEL_PACK_BUFFER,ae.byteLength,I.STREAM_READ),I.readPixels(U,V,G,k,Je.convert(Ve),Je.convert(Ye),0);let it=C!==null?_e.get(C).__webglFramebuffer:null;ce.bindFramebuffer(I.FRAMEBUFFER,it);let pt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Nx(I,pt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ie),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ae),I.deleteBuffer(Ie),I.deleteSync(pt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,V=0){T.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);let G=Math.pow(2,-V),k=Math.floor(T.image.width*G),ae=Math.floor(T.image.height*G),ve=U!==null?U.x:0,Ce=U!==null?U.y:0;w.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,ve,Ce,k,ae),ce.unbindTexture()},this.copyTextureToTexture=function(T,U,V=null,G=null,k=0){T.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],U=arguments[2],k=arguments[3]||0,V=null);let ae,ve,Ce,Pe,Ve,Ye,Ie,it,pt,xt=T.isCompressedTexture?T.mipmaps[k]:T.image;V!==null?(ae=V.max.x-V.min.x,ve=V.max.y-V.min.y,Ce=V.isBox3?V.max.z-V.min.z:1,Pe=V.min.x,Ve=V.min.y,Ye=V.isBox3?V.min.z:0):(ae=xt.width,ve=xt.height,Ce=xt.depth||1,Pe=0,Ve=0,Ye=0),G!==null?(Ie=G.x,it=G.y,pt=G.z):(Ie=0,it=0,pt=0);let sn=Je.convert(U.format),rt=Je.convert(U.type),De;U.isData3DTexture?(w.setTexture3D(U,0),De=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),De=I.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),De=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let ti=I.getParameter(I.UNPACK_ROW_LENGTH),ot=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Rn=I.getParameter(I.UNPACK_SKIP_PIXELS),vs=I.getParameter(I.UNPACK_SKIP_ROWS),hn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,xt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ve),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ye);let xr=T.isDataArrayTexture||T.isData3DTexture,vt=U.isDataArrayTexture||U.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let zn=_e.get(T),vr=_e.get(U),vn=_e.get(zn.__renderTarget),yi=_e.get(vr.__renderTarget);ce.bindFramebuffer(I.READ_FRAMEBUFFER,vn.__webglFramebuffer),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let bi=0;bi<Ce;bi++)xr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(T).__webglTexture,k,Ye+bi),T.isDepthTexture?(vt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(U).__webglTexture,k,pt+bi),I.blitFramebuffer(Pe,Ve,ae,ve,Ie,it,ae,ve,I.DEPTH_BUFFER_BIT,I.NEAREST)):vt?I.copyTexSubImage3D(De,k,Ie,it,pt+bi,Pe,Ve,ae,ve):I.copyTexSubImage2D(De,k,Ie,it,pt+bi,Pe,Ve,ae,ve);ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else vt?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(De,k,Ie,it,pt,ae,ve,Ce,sn,rt,xt.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(De,k,Ie,it,pt,ae,ve,Ce,sn,xt.data):I.texSubImage3D(De,k,Ie,it,pt,ae,ve,Ce,sn,rt,xt):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,Ie,it,ae,ve,sn,rt,xt.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,Ie,it,xt.width,xt.height,sn,xt.data):I.texSubImage2D(I.TEXTURE_2D,k,Ie,it,ae,ve,sn,rt,xt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ti),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ot),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Rn),I.pixelStorei(I.UNPACK_SKIP_ROWS,vs),I.pixelStorei(I.UNPACK_SKIP_IMAGES,hn),k===0&&U.generateMipmaps&&I.generateMipmap(De),ce.unbindTexture()},this.copyTextureToTexture3D=function(T,U,V=null,G=null,k=0){return T.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,T=arguments[2],U=arguments[3],k=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,V,G,k)},this.initRenderTarget=function(T){_e.get(T).__webglFramebuffer===void 0&&w.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),ce.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,ce.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Ks=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yn=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ia=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ru,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kt=new R,Gr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wr=class extends qn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ls,Sr=new R,Us=new R,ks=new R,Ns=new K,Tr=new K,Lm=new tt,oa=new R,Er=new R,aa=new R,$p=new K,ph=new K,Zp=new K,Da=class extends Ot{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ia(t,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new Gr(n,3,0,!1)),Ls.setAttribute("uv",new Gr(n,2,3,!1))}this.geometry=Ls,this.material=e,this.center=new K(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),Lm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ca(oa.set(-.5,-.5,0),ks,o,Us,s,r),ca(Er.set(.5,-.5,0),ks,o,Us,s,r),ca(aa.set(.5,.5,0),ks,o,Us,s,r),$p.set(0,0),ph.set(1,0),Zp.set(1,1);let a=e.ray.intersectTriangle(oa,Er,aa,!1,Sr);if(a===null&&(ca(Er.set(-.5,.5,0),ks,o,Us,s,r),ph.set(0,1),a=e.ray.intersectTriangle(oa,aa,Er,!1,Sr),a===null))return;let c=e.ray.origin.distanceTo(Sr);c<e.near||c>e.far||t.push({distance:c,point:Sr.clone(),uv:Ri.getInterpolation(Sr,oa,Er,aa,$p,ph,Zp,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ca(i,e,t,n,s,r){Ns.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Tr.x=r*Ns.x-s*Ns.y,Tr.y=s*Ns.x+r*Ns.y):Tr.copy(Ns),i.copy(e),i.x+=Tr.x,i.y+=Tr.y,i.applyMatrix4(Lm)}var ss=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Lt,h=Lt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mt=class extends st{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new tt,Jp=new tt,la=[],Kp=new fi,UM=new tt,wr=new We,Ar=new Li,kn=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,UM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Kp.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Kp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Ar.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),e.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Jp.multiplyMatrices(n,Fs),wr.matrixWorld=Jp,wr.raycast(e,la);for(let o=0,a=la.length;o<a;o++){let c=la[o];c.instanceId=r,c.object=this,t.push(c)}la.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(s*this.count),s,this.count,ju,Gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Xr=class extends qn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jp=new tt,Mu=new Hr,ha=new Li,ua=new R,La=class extends Ot{constructor(e=new ht,t=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,e.ray.intersectsSphere(ha)===!1)return;jp.copy(s).invert(),Mu.copy(e.ray).applyMatrix4(jp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);ua.fromBufferAttribute(u,g),Qp(ua,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)ua.fromBufferAttribute(u,m),Qp(ua,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qp(i,e,t,n,s,r,o){let a=Mu.distanceSqToPoint(i);if(a<t){let c=new R;Mu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Mn=class extends on{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new K:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,s=[],r=[],o=[],a=new R,c=new tt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qr=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new K){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Su=class extends qr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rd(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var da=new R,mh=new rd,gh=new rd,xh=new rd,Yr=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(da.subVectors(s[0],s[1]).add(s[0]),l=da);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(da.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=da),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),mh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),gh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),xh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(mh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),gh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),xh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(mh.calc(c),gh.calc(c),xh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function em(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function kM(i,e){let t=1-i;return t*t*e}function NM(i,e){return 2*(1-i)*i*e}function FM(i,e){return i*i*e}function Ur(i,e,t,n){return kM(i,e)+NM(i,t)+FM(i,n)}function OM(i,e){let t=1-i;return t*t*t*e}function BM(i,e){let t=1-i;return 3*t*t*i*e}function HM(i,e){return 3*(1-i)*i*i*e}function zM(i,e){return i*i*i*e}function kr(i,e,t,n,s){return OM(i,e)+BM(i,t)+HM(i,n)+zM(i,s)}var Ua=class extends Sn{constructor(e=new K,t=new K,n=new K,s=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new K){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(e,s.x,r.x,o.x,a.x),kr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tu=class extends Sn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(e,s.x,r.x,o.x,a.x),kr(e,s.y,r.y,o.y,a.y),kr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends Sn{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends Sn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends Sn{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(e,s.x,r.x,o.x),Ur(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Sn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(e,s.x,r.x,o.x),Ur(e,s.y,r.y,o.y),Ur(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new K){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(em(a,c.x,l.x,h.x,u.x),em(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new K().fromArray(s))}return this}},Ba=Object.freeze({__proto__:null,ArcCurve:Su,CatmullRomCurve3:Yr,CubicBezierCurve:Ua,CubicBezierCurve3:Tu,EllipseCurve:qr,LineCurve:ka,LineCurve3:Eu,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Fa,SplineCurve:Oa}),wu=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ba[s.type]().fromJSON(s))}return this}},$r=class extends wu{constructor(e){super(),this.type="Path",this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ka(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Na(this.currentPoint.clone(),new K(e,t),new K(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ua(this.currentPoint.clone(),new K(e,t),new K(n,s),new K(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Oa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new qr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zr=class i extends ht{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new R,d=new K,f=new R,m=new R,x=new R,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let _=0;_<=t;_++){let y=n+_*h*s,v=Math.sin(y),P=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*v,u.y=e[E].y,u.z=e[E].x*P,o.push(u.x,u.y,u.z),d.x=_/t,d.y=E/(e.length-1),a.push(d.x,d.y);let A=c[3*E+0]*v,C=c[3*E+1],M=c[3*E+0]*P;l.push(A,C,M)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,P=v,E=v+e.length,A=v+e.length+1,C=v+1;r.push(P,E,C),r.push(A,C,E)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ha=class i extends Zr{constructor(e=1,t=1,n=4,s=8){let r=new $r;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},za=class i extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new R,h=new K;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pi=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function _(){let v=new R,P=new R,E=0,A=(t-e)/n;for(let C=0;C<=r;C++){let M=[],b=C/r,D=b*(t-e)+e;for(let F=0;F<=s;F++){let N=F/s,O=N*c+a,q=Math.sin(O),z=Math.cos(O);P.x=D*q,P.y=-b*n+g,P.z=D*z,u.push(P.x,P.y,P.z),v.set(q,A,z).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-b),M.push(m++)}x.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let b=x[M][C],D=x[M+1][C],F=x[M+1][C+1],N=x[M][C+1];(e>0||M!==0)&&(h.push(b,D,N),E+=3),(t>0||M!==r-1)&&(h.push(D,F,N),E+=3)}l.addGroup(p,E,0),p+=E}function y(v){let P=m,E=new K,A=new R,C=0,M=v===!0?e:t,b=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let D=m;for(let F=0;F<=s;F++){let O=F/s*c+a,q=Math.cos(O),z=Math.sin(O);A.x=M*z,A.y=g*b,A.z=M*q,u.push(A.x,A.y,A.z),d.push(0,b,0),E.x=q*.5+.5,E.y=z*.5*b+.5,f.push(E.x,E.y),m++}for(let F=0;F<s;F++){let N=P+F,O=D+F;v===!0?h.push(O,O+1,N):h.push(O+1,O,N),C+=3}l.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Va=class i extends pi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ga=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new R,v=new R,P=new R;for(let E=0;E<t.length;E+=3)f(t[E+0],y),f(t[E+1],v),f(t[E+2],P),c(y,v,P,_)}function c(_,y,v,P){let E=P+1,A=[];for(let C=0;C<=E;C++){A[C]=[];let M=_.clone().lerp(v,C/E),b=y.clone().lerp(v,C/E),D=E-C;for(let F=0;F<=D;F++)F===0&&C===E?A[C][F]=M:A[C][F]=M.clone().lerp(b,F/D)}for(let C=0;C<E;C++)for(let M=0;M<2*(E-C)-1;M++){let b=Math.floor(M/2);M%2===0?(d(A[C][b+1]),d(A[C+1][b]),d(A[C][b])):(d(A[C][b+1]),d(A[C+1][b+1]),d(A[C+1][b]))}}function l(_){let y=new R;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new R;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;o.push(v,1-P)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],P=o[_+4],E=Math.max(y,v,P),A=Math.min(y,v,P);E>.9&&A<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),P<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function m(){let _=new R,y=new R,v=new R,P=new R,E=new K,A=new K,C=new K;for(let M=0,b=0;M<r.length;M+=9,b+=6){_.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),E.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),P.copy(_).add(y).add(v).divideScalar(3);let D=g(P);x(E,b+0,_,D),x(A,b+2,y,D),x(C,b+4,v,D)}}function x(_,y,v,P){P<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=P/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Jr=class extends $r{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $r().fromJSON(s))}return this}},VM={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Um(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=YM(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let m=t;m<s;m+=t)u=i[m],d=i[m+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Kr(r,o,t,a,c,f,0),o}};function Um(i,e,t,n,s){let r,o;if(s===s1(i,e,t,n)>0)for(r=e;r<t;r+=n)o=tm(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=tm(r,i[r],i[r+1],o);return o&&ic(o,o.next)&&(Qr(o),o=o.next),o}function rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ic(t,t.next)||St(t.prev,t,t.next)===0)){if(Qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Kr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&jM(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?WM(i,n,s,r):GM(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Qr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=XM(rs(i),e,t),Kr(i,e,t,n,s,r,2)):o===2&&qM(i,e,t,n,s,r):Kr(rs(i),e,t,n,s,r,1);break}}}function GM(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Bs(s,a,r,c,o,l,m.x,m.y)&&St(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function WM(i,e,t,n){let s=i.prev,r=i,o=i.next;if(St(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,p=Au(f,m,e,t,n),_=Au(x,g,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Bs(a,h,c,u,l,d,y.x,y.y)&&St(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Bs(a,h,c,u,l,d,v.x,v.y)&&St(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Bs(a,h,c,u,l,d,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Bs(a,h,c,u,l,d,v.x,v.y)&&St(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function XM(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ic(s,r)&&km(s,n,n.next,r)&&jr(s,r)&&jr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Qr(n),Qr(n.next),n=i=r),n=n.next}while(n!==i);return rs(n)}function qM(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t1(o,a)){let c=Nm(o,a);o=rs(o,o.next),c=rs(c,c.next),Kr(o,e,t,n,s,r,0),Kr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function YM(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Um(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(e1(l));for(s.sort($M),r=0;r<s.length;r++)t=ZM(s[r],t);return t}function $M(i,e){return i.x-e.x}function ZM(i,e){let t=JM(i,e);if(!t)return e;let n=Nm(t,i);return rs(n,n.next),rs(t,t.next)}function JM(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Bs(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),jr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&KM(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function KM(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function jM(i,e,t,n){let s=i;do s.z===0&&(s.z=Au(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,QM(s)}function QM(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Au(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function e1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bs(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function t1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!n1(i,e)&&(jr(i,e)&&jr(e,i)&&i1(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||ic(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ic(i,e){return i.x===e.x&&i.y===e.y}function km(i,e,t,n){let s=pa(St(i,e,t)),r=pa(St(i,e,n)),o=pa(St(t,n,i)),a=pa(St(t,n,e));return!!(s!==r&&o!==a||s===0&&fa(i,t,e)||r===0&&fa(i,n,e)||o===0&&fa(t,i,n)||a===0&&fa(t,e,n))}function fa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function pa(i){return i>0?1:i<0?-1:0}function n1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&km(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jr(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function i1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nm(i,e){let t=new Ru(i.i,i.x,i.y),n=new Ru(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function tm(i,e,t,n){let s=new Ru(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ru(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function s1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];nm(e),im(n,e);let o=e.length;t.forEach(nm);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,im(n,t[c]);let a=VM.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function nm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function im(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Wa=class i extends ht{constructor(e=new Jr([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:r1,y,v=!1,P,E,A,C;p&&(y=p.getSpacedPoints(h),v=!0,d=!1,P=p.computeFrenetFrames(h,!1),E=new R,A=new R,C=new R),d||(g=0,f=0,m=0,x=0);let M=a.extractPoints(l),b=M.shape,D=M.holes;if(!Nr.isClockWise(b)){b=b.reverse();for(let $=0,j=D.length;$<j;$++){let I=D[$];Nr.isClockWise(I)&&(D[$]=I.reverse())}}let N=Nr.triangulateShape(b,D),O=b;for(let $=0,j=D.length;$<j;$++){let I=D[$];b=b.concat(I)}function q($,j,I){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(j,I)}let z=b.length,ee=N.length;function W($,j,I){let Ae,ie,be,ce=$.x-j.x,Ue=$.y-j.y,_e=I.x-$.x,w=I.y-$.y,S=ce*ce+Ue*Ue,B=ce*w-Ue*_e;if(Math.abs(B)>Number.EPSILON){let Z=Math.sqrt(S),ne=Math.sqrt(_e*_e+w*w),J=j.x-Ue/Z,Re=j.y+ce/Z,pe=I.x-w/ne,Me=I.y+_e/ne,Qe=((pe-J)*w-(Me-Re)*_e)/(ce*w-Ue*_e);Ae=J+ce*Qe-$.x,ie=Re+Ue*Qe-$.y;let re=Ae*Ae+ie*ie;if(re<=2)return new K(Ae,ie);be=Math.sqrt(re/2)}else{let Z=!1;ce>Number.EPSILON?_e>Number.EPSILON&&(Z=!0):ce<-Number.EPSILON?_e<-Number.EPSILON&&(Z=!0):Math.sign(Ue)===Math.sign(w)&&(Z=!0),Z?(Ae=-Ue,ie=ce,be=Math.sqrt(S)):(Ae=ce,ie=Ue,be=Math.sqrt(S/2))}return new K(Ae/be,ie/be)}let oe=[];for(let $=0,j=O.length,I=j-1,Ae=$+1;$<j;$++,I++,Ae++)I===j&&(I=0),Ae===j&&(Ae=0),oe[$]=W(O[$],O[I],O[Ae]);let le=[],ge,Fe=oe.concat();for(let $=0,j=D.length;$<j;$++){let I=D[$];ge=[];for(let Ae=0,ie=I.length,be=ie-1,ce=Ae+1;Ae<ie;Ae++,be++,ce++)be===ie&&(be=0),ce===ie&&(ce=0),ge[Ae]=W(I[Ae],I[be],I[ce]);le.push(ge),Fe=Fe.concat(ge)}for(let $=0;$<g;$++){let j=$/g,I=f*Math.cos(j*Math.PI/2),Ae=m*Math.sin(j*Math.PI/2)+x;for(let ie=0,be=O.length;ie<be;ie++){let ce=q(O[ie],oe[ie],Ae);te(ce.x,ce.y,-I)}for(let ie=0,be=D.length;ie<be;ie++){let ce=D[ie];ge=le[ie];for(let Ue=0,_e=ce.length;Ue<_e;Ue++){let w=q(ce[Ue],ge[Ue],Ae);te(w.x,w.y,-I)}}}let de=m+x;for(let $=0;$<z;$++){let j=d?q(b[$],Fe[$],de):b[$];v?(A.copy(P.normals[0]).multiplyScalar(j.x),E.copy(P.binormals[0]).multiplyScalar(j.y),C.copy(y[0]).add(A).add(E),te(C.x,C.y,C.z)):te(j.x,j.y,0)}for(let $=1;$<=h;$++)for(let j=0;j<z;j++){let I=d?q(b[j],Fe[j],de):b[j];v?(A.copy(P.normals[$]).multiplyScalar(I.x),E.copy(P.binormals[$]).multiplyScalar(I.y),C.copy(y[$]).add(A).add(E),te(C.x,C.y,C.z)):te(I.x,I.y,u/h*$)}for(let $=g-1;$>=0;$--){let j=$/g,I=f*Math.cos(j*Math.PI/2),Ae=m*Math.sin(j*Math.PI/2)+x;for(let ie=0,be=O.length;ie<be;ie++){let ce=q(O[ie],oe[ie],Ae);te(ce.x,ce.y,u+I)}for(let ie=0,be=D.length;ie<be;ie++){let ce=D[ie];ge=le[ie];for(let Ue=0,_e=ce.length;Ue<_e;Ue++){let w=q(ce[Ue],ge[Ue],Ae);v?te(w.x,w.y+y[h-1].y,y[h-1].x+I):te(w.x,w.y,u+I)}}}H(),Y();function H(){let $=s.length/3;if(d){let j=0,I=z*j;for(let Ae=0;Ae<ee;Ae++){let ie=N[Ae];Se(ie[2]+I,ie[1]+I,ie[0]+I)}j=h+g*2,I=z*j;for(let Ae=0;Ae<ee;Ae++){let ie=N[Ae];Se(ie[0]+I,ie[1]+I,ie[2]+I)}}else{for(let j=0;j<ee;j++){let I=N[j];Se(I[2],I[1],I[0])}for(let j=0;j<ee;j++){let I=N[j];Se(I[0]+z*h,I[1]+z*h,I[2]+z*h)}}n.addGroup($,s.length/3-$,0)}function Y(){let $=s.length/3,j=0;he(O,j),j+=O.length;for(let I=0,Ae=D.length;I<Ae;I++){let ie=D[I];he(ie,j),j+=ie.length}n.addGroup($,s.length/3-$,1)}function he($,j){let I=$.length;for(;--I>=0;){let Ae=I,ie=I-1;ie<0&&(ie=$.length-1);for(let be=0,ce=h+g*2;be<ce;be++){let Ue=z*be,_e=z*(be+1),w=j+Ae+Ue,S=j+ie+Ue,B=j+ie+_e,Z=j+Ae+_e;Ne(w,S,B,Z)}}}function te($,j,I){c.push($),c.push(j),c.push(I)}function Se($,j,I){Le($),Le(j),Le(I);let Ae=s.length/3,ie=_.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);je(ie[0]),je(ie[1]),je(ie[2])}function Ne($,j,I,Ae){Le($),Le(j),Le(Ae),Le(j),Le(I),Le(Ae);let ie=s.length/3,be=_.generateSideWallUV(n,s,ie-6,ie-3,ie-2,ie-1);je(be[0]),je(be[1]),je(be[3]),je(be[1]),je(be[2]),je(be[3])}function Le($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function je($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return o1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ba[s.type]().fromJSON(s)),new i(n,e.options)}},r1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new K(r,o),new K(a,c),new K(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-u),new K(d,1-m),new K(x,1-p)]:[new K(a,1-c),new K(h,1-u),new K(f,1-m),new K(g,1-p)]}};function o1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $n=class i extends Ga{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xa=class i extends Ga{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},js=class i extends ht{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new R,m=new K;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let _=p+g,y=_,v=_+n+1,P=_+n+2,E=_+1;a.push(y,v,E),a.push(v,P,E)}}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qs=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new R,d=new R,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){let E=P/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(E+v,1-y),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=h[p][_+1],v=h[p][_],P=h[p+1][_],E=h[p+1][_+1];(p!==0||o>0)&&f.push(y,v,E),(p!==n-1||c<Math.PI)&&f.push(v,P,E)}this.setIndex(f),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qa=class i extends ht{constructor(e=new Fa(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,c=new R,l=new K,h=new R,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),p()}function g(y){h=e.getPointAt(y/t,h);let v=o.normals[y],P=o.binormals[y];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,C=Math.sin(A),M=-Math.cos(A);c.x=M*v.x+C*P.x,c.y=M*v.y+C*P.y,c.z=M*v.z+C*P.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let P=(s+1)*(y-1)+(v-1),E=(s+1)*y+(v-1),A=(s+1)*y+v,C=(s+1)*(y-1)+v;m.push(P,E,C),m.push(E,A,C)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)l.x=y/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ya=class extends ut{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Nt=class extends qn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $a=class extends qn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new fe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function ma(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function a1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var er=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cu=class extends er{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jf,endingEnd:jf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qf:r=e,a=2*t-n;break;case ep:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qf:o=e,c=2*n-t;break;case ep:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+_*o[l+P]+y*o[c+P]+v*o[u+P];return r}},Pu=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Iu=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ma(t,this.TimeBufferType),this.values=ma(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ma(e.times,Array),values:ma(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _a:t=this.InterpolantFactoryMethodDiscrete;break;case su:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return su;case this.InterpolantFactoryMethodSmooth:return zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&a1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=su;var os=class extends Nn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=_a;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Du=class extends Nn{};Du.prototype.ValueTypeName="color";var Lu=class extends Nn{};Lu.prototype.ValueTypeName="number";var Uu=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)qt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Za=class extends Nn{InterpolantFactoryMethodLinear(e){return new Uu(this.times,this.values,this.getValueSize(),e)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Nn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=_a;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var ku=class extends Nn{};ku.prototype.ValueTypeName="vector";var Nu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},c1=new Nu,Fu=class{constructor(e){this.manager=e!==void 0?e:c1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fu.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ki=class extends eo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vh=new tt,sm=new R,rm=new R,Ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sm.setFromMatrixPosition(e.matrixWorld),t.position.copy(sm),rm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rm),t.updateMatrixWorld(),vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var om=new tt,Rr=new R,yh=new R,Ou=class extends Ja{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new K(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Rr),yh.copy(n.position),yh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yh),n.updateMatrixWorld(),s.makeTranslation(-Rr.x,-Rr.y,-Rr.z),om.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(om)}},Ka=class extends eo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bu=class extends Ja{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zn=class extends eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Bu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ni=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ja=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=am(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=am();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function am(){return performance.now()}var od="\\[\\]\\.:\\/",l1=new RegExp("["+od+"]","g"),ad="[^"+od+"]",h1="[^"+od.replace("\\.","")+"]",u1=/((?:WC+[\/:])*)/.source.replace("WC",ad),d1=/(WCOD+)?/.source.replace("WCOD",h1),f1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),p1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),m1=new RegExp("^"+u1+d1+f1+p1+"$"),g1=["material","materials","bones","map"],Hu=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l1,"")}static parseTrackName(e){let t=m1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Hu;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PT=new Float32Array(1);var cm=new tt,Qa=class{constructor(e,t,n=0,s=1/0){this.ray=new Hr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cm),this}intersectObject(e,t=!0,n=[]){return zu(e,this,n,t),n.sort(lm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zu(e[s],this,n,t);return n.sort(lm),n}};function lm(i,e){return i.distance-e.distance}function zu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)zu(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vu);var sc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var pn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},x1=new Ui(-1,1,1,-1,0,1),cd=class extends ht{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},v1=new cd,Oi=class{constructor(e){this._mesh=new We(v1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,x1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var cs=class extends pn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Jn.clone(e.uniforms),this.material=new ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Oi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var no=class extends pn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rc=class extends pn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var oc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new K);this._width=n.width,this._height=n.height,t=new At(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ht}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cs(sc),this.copyPass.material.blending=Wn,this.clock=new ja}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}no!==void 0&&(o instanceof no?n=!0:o instanceof rc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new K);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ac=class extends pn{constructor(){super();let e=Fm;this.uniforms=Jn.clone(e.uniforms),this.material=new Ya({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Oi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},et.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===to?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$u&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Om={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var nr=class i extends pn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new K(e.x,e.y):new K(256,256),this.clearColor=new fe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new At(r,o,{type:Ht}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new At(r,o,{type:Ht});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new At(r,o,{type:Ht});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Om;this.highPassUniforms=Jn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ut({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new K(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=sc;this.copyUniforms=Jn.clone(h.uniforms),this.blendMaterial=new ut({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new fe,this.oldClearAlpha=1,this.basic=new Bt,this.fsQuad=new Oi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new K(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ut({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new K(.5,.5)},direction:{value:new K(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};nr.BlurDirectionX=new K(1,0);nr.BlurDirectionY=new K(0,1);var mn=["drone","scout","crawler","flak"],yt={drone:{name:"Drone crew",cost:500,buildTicks:60,hp:30,speed:60,range:3e3,damage:3,cooldown:15,antiAir:!1},scout:{name:"Scout rover",cost:900,buildTicks:100,hp:60,speed:130,range:4e3,damage:4,cooldown:6,antiAir:!1},crawler:{name:"Crawler",cost:3e3,buildTicks:200,hp:300,speed:45,range:5e3,damage:30,cooldown:30,antiAir:!1},flak:{name:"Flak rover",cost:4e3,buildTicks:240,hp:120,speed:70,range:7e3,damage:16,cooldown:10,antiAir:!0}},Bi=["hold","patrol","claim","defend","assault"],Tn={hold:{name:"Hold",cost:100},patrol:{name:"Patrol",cost:500},claim:{name:"Claim nearest rig",cost:800},defend:{name:"Defend nearest rig",cost:500},assault:{name:"Assault enemy HQ",cost:3500}};function io(i){return i==="drone"?y1:b1}var y1=["hold","patrol","claim","assault"],b1=["hold","patrol","defend","assault"];function Bm(i,e){return io(i).includes(e)}var cc=1200,lc=5*1e3,ld=5e3,Hm=40,zm=60,hc=4,ir=3e3,Be={hp:400,maxPower:6e3,flySpeed:250,walkSpeed:80,drainFly:2,drainHaul:6,drainWalk:1,recharge:40,repair:3,repairDelay:40,serviceRadius:1500,pickupRadius:3e3,respawnTicks:100,fireCooldown:5,bulletSpeed:600,bulletTtl:12,flyDamage:6,walkDamage:20,hitRadius:900,assistCos:940},hd=700,so=3e3,ud=2,ro=4*1e3,uc=5*1e3,iE=6*1e3;function dd(i,e){return[63-i,47-e]}function ao(){let i=new Uint8Array(64*48),e=(c,l,h)=>{if(c<0||l<0||c>=64||l>=48)return;i[l*64+c]=h;let[u,d]=dd(c,l);i[d*64+u]=h};for(let c=0;c<64;c++){let l=Math.round(9+c*30/63);for(let h=-1;h<=0;h++)e(c,l+h,3)}for(let c of[16,17,18]){let l=Math.round(9+c*30/63);for(let h=-2;h<=1;h++)e(c,l+h,0)}let t=[[10,20,2],[24,34,3],[40,12,2],[28,8,2],[6,33,1]];for(let[c,l,h]of t)for(let u=l-h;u<=l+h;u++)for(let d=c-h;d<=c+h;d++)(d-c)*(d-c)+(u-l)*(u-l)<=h*h+1&&e(d,u,1);let n=[[18,40,18,46],[8,26,15,26],[36,30,36,36],[44,20,50,20]];for(let[c,l,h,u]of n){let d=Math.max(Math.abs(h-c),Math.abs(u-l));for(let f=0;f<=d;f++)e(Math.round(c+(h-c)*f/d),Math.round(l+(u-l)*f/d),2)}let s=[4,43],r=dd(s[0],s[1]),o=[[14,38],[30,42],[8,14]],a=[];for(let c of o)a.push(c,dd(c[0],c[1]));for(let[c,l]of[s,r,...a])for(let h=-2;h<=2;h++)for(let u=-2;u<=2;u++)e(c+u,l+h,0);return{w:64,h:48,tiles:i,hq:[s,r],rigs:a}}function en(i,e,t){let n=Math.floor(e/1e3),s=Math.floor(t/1e3);return n<0||s<0||n>=i.w||s>=i.h?2:i.tiles[s*i.w+n]??2}function Hi(i){return i===0||i===3}function co(i){return i*1e3+1e3/2}var Vm=[[1,0,10],[-1,0,10],[0,1,10],[0,-1,10],[1,1,14],[1,-1,14],[-1,1,14],[-1,-1,14]],Kn=2147483647;function Gm(i,e){return i===0?1:i===3?e?-1:8:-1}var dc=class{constructor(e){this.map=e}cache=new Map;field(e,t,n=!1){let s=(t*this.map.w+e)*2+(n?1:0),r=this.cache.get(s);if(r)return r;this.cache.size>256&&this.cache.clear();let o=this.build(e,t,n);return this.cache.set(s,o),o}passable(e,t,n){let{w:s,h:r,tiles:o}=this.map;return e<0||t<0||e>=s||t>=r?!1:Gm(o[t*s+e]??2,n)>=0}build(e,t,n){let{w:s,h:r,tiles:o}=this.map,a=new Int32Array(s*r).fill(Kn),c=t*s+e;a[c]=0;let l=[[c]];for(let h=0;h<l.length;h++){let u=l[h];if(u)for(let d of u){if(a[d]!==h)continue;let f=d%s,m=(d-f)/s;for(let[x,g,p]of Vm){let _=f+x,y=m+g;if(_<0||y<0||_>=s||y>=r)continue;let v=y*s+_,P=Gm(o[v]??2,n);if(P<0||x!==0&&g!==0&&(!this.passable(_,m,n)||!this.passable(f,y,n)))continue;let E=h+p*P;E<(a[v]??Kn)&&(a[v]=E,(l[E]??=[]).push(v))}}}return a}cost(e,t,n){let s=Math.floor(t/1e3),r=Math.floor(n/1e3);return s<0||r<0||s>=this.map.w||r>=this.map.h?Kn:e[r*this.map.w+s]??Kn}nextStep(e,t,n,s=!1){let{w:r,h:o}=this.map,a=Math.floor(t/1e3),c=Math.floor(n/1e3),l=e[c*r+a]??Kn;if(l===Kn)return null;let h=l,u=a,d=c;for(let[f,m]of Vm){let x=a+f,g=c+m;if(x<0||g<0||x>=r||g>=o||f!==0&&m!==0&&(!this.passable(x,c,s)||!this.passable(a,g,s)))continue;let p=e[g*r+x]??Kn;p<h&&(h=p,u=x,d=g)}return[u*1e3+1e3/2,d*1e3+1e3/2]}};function Wm(i){let e=i+1831565813|0,t=Math.imul(e^e>>>15,1|e);t=t+Math.imul(t^t>>>7,61|t)^t;let n=(t^t>>>14)>>>0;return[e,n]}function Xm(i,e,t){return{side:i,x:e,y:t,fx:i===0?1:-1,fy:0,vx:0,vy:0,mode:"fly",hp:Be.hp,power:Be.maxPower,carrying:null,respawn:0,cooldown:0,repairWait:0,lastHp:Be.hp}}function rr(i){let e=ao(),t=[],n=1;e.hq.forEach(([a,c],l)=>{t.push({id:n++,kind:"hq",side:l,x:co(a),y:co(c),hp:ir,capture:[0,0]})});for(let[a,c]of e.rigs)t.push({id:n++,kind:"rig",side:null,x:co(a),y:co(c),hp:0,capture:[0,0]});let s=t[0],r=t[1];if(!s||!r)throw new Error("map has no HQs");let o={tick:0,rng:i|0,nextId:n,ore:[ld,ld],crafts:[Xm(0,s.x,s.y),Xm(1,r.x,r.y)],units:[],structures:t,jobs:[],bullets:[],shots:[],events:[],winner:null};return{map:e,flow:new dc(e),state:o}}function qm(i,e){let[t,n]=Wm(i.rng);return i.rng=t,n%e}function zt(i,e,t,n){let s=i-t,r=e-n;return s*s+r*r}function xc(i,e,t){let n=(t?i.w:i.h)*1e3-1;return e<0?0:e>n?n:e}function ho(i,e){if(e.respawn>0||e.mode!=="fly"||e.carrying!==null)return null;let t=null,n=Be.pickupRadius*Be.pickupRadius;for(let s of i.units){if(s.side!==e.side||s.state==="carried")continue;let r=zt(s.x,s.y,e.x,e.y);(r<n||r===n&&(t===null||s.id<t.id))&&(t=s,n=r)}return t}function gn(i,e){let t=i.structures.find(n=>n.kind==="hq"&&n.side===e);if(!t)throw new Error("missing HQ");return t}function or(i,e,t,n){let s=Be.serviceRadius*Be.serviceRadius;for(let r of i.structures)if(r.side===n&&zt(r.x,r.y,e,t)<=s)return r;return null}function fd(i,e,t){return i.ore[e]<t?(i.events.push({kind:"noFunds",side:e}),!1):(i.ore[e]-=t,!0)}function Ym(i,e,t){let{state:n,map:s}=i,r=e.side;if(t.buy){let u=yt[t.buy];if(fd(n,r,u.cost)){let d=or(n,e.x,e.y,r)??gn(n,r);n.jobs.push({side:r,type:t.buy,ticksLeft:u.buildTicks,structureId:d.id})}}if(e.respawn>0)return;let o=e.carrying===null?void 0:n.units.find(u=>u.id===e.carrying);if(t.order&&o&&Bm(o.type,t.order)&&fd(n,r,Tn[t.order].cost)&&(o.order=t.order),t.toggleMode&&!o&&(e.mode==="fly"?Hi(en(s,e.x,e.y))&&(e.mode="walker"):e.mode="fly"),t.pickupDrop&&e.mode==="fly")if(o)en(s,e.x,e.y)===0&&(o.order===null&&fd(n,r,Tn.hold.cost)&&(o.order="hold"),o.order!==null&&(o.state="active",o.x=e.x,o.y=e.y,o.homeX=e.x,o.homeY=e.y,o.wpX=e.x,o.wpY=e.y,delete o.guard,e.carrying=null));else{let u=ho(n,e);u&&(u.state="carried",e.carrying=u.id)}let a=Math.sign(t.mx),c=Math.sign(t.my),l=e.x,h=e.y;if(a!==0||c!==0){e.fx=a,e.fy=c;let u=e.mode==="fly"?Be.flySpeed:Be.walkSpeed,f=a!==0&&c!==0?Math.trunc(u*707/1e3):u,m=xc(s,e.x+a*f,!0),x=xc(s,e.y+c*f,!1);e.mode==="fly"?(e.x=m,e.y=x):(Hi(en(s,m,e.y))&&(e.x=m),Hi(en(s,e.x,x))&&(e.y=x))}if(e.vx=e.x-l,e.vy=e.y-h,e.cooldown>0&&e.cooldown--,t.fire&&e.cooldown===0&&!o){e.cooldown=Be.fireCooldown;let u,d,f=_1(t);if(f)[u,d]=M1(n,e,f[0],f[1]);else{let x=e.fx!==0&&e.fy!==0?Math.trunc(Be.bulletSpeed*707/1e3):Be.bulletSpeed;u=e.fx*x,d=e.fy*x}n.bullets.push({side:r,x:e.x,y:e.y,dx:u,dy:d,damage:e.mode==="fly"?Be.flyDamage:Be.walkDamage,ttl:Be.bulletTtl})}}var pc=1e6;function mc(i){return Math.trunc(Math.sqrt(i))}function _1(i){let e=s=>{if(s===void 0||!Number.isFinite(s))return 0;let r=Math.trunc(s);return r>pc?pc:r<-pc?-pc:r},t=e(i.aimX),n=e(i.aimY);return t===0&&n===0?null:[t,n]}function M1(i,e,t,n){let s=Be.bulletSpeed,r=t,o=n,a=i.crafts[e.side===0?1:0];if(e.mode==="fly"&&a.respawn===0&&a.mode==="fly"){let l=a.x-e.x,h=a.y-e.y,u=mc(l*l+h*h),d=mc(t*t+n*n);if(u>0&&d>0&&u<=s*Be.bulletTtl+Be.hitRadius){let f=Math.trunc(t*1024/d),m=Math.trunc(n*1024/d);if((f*l+m*h)*1e3>=Be.assistCos*1024*u){let x=l,g=h;for(let p=0;p<2;p++){let _=Math.trunc(mc(x*x+g*g)/s);x=l+a.vx*_,g=h+a.vy*_}r=x,o=g}}}let c=mc(r*r+o*o);return c===0?[e.fx*s,e.fy*s]:[Math.trunc(r*s/c),Math.trunc(o*s/c)]}function Zm(i,e){if(e.carrying!==null){let t=e.carrying;i.units=i.units.filter(n=>n.id!==t),e.carrying=null}e.respawn=Be.respawnTicks,e.mode="fly",i.events.push({kind:"craftDown",side:e.side})}function $m(i,e){let{state:t,map:n}=i;if(e.respawn>0){if(e.respawn--,e.respawn===0){let a=gn(t,e.side);e.x=a.x,e.y=a.y,e.hp=Be.hp,e.lastHp=Be.hp,e.repairWait=0,e.power=Math.trunc(Be.maxPower/2),e.cooldown=0,e.vx=0,e.vy=0}return}e.hp<e.lastHp?e.repairWait=Be.repairDelay:e.repairWait>0&&e.repairWait--;let s=e.carrying!==null?Be.drainHaul:e.mode==="fly"?Be.drainFly:Be.drainWalk;if(e.power-=s,e.mode==="walker"&&en(n,e.x,e.y)===3&&(e.hp-=ud),(e.mode==="fly"?or(t,e.x,e.y,e.side):null)&&(e.power=Math.min(Be.maxPower,e.power+Be.recharge),e.repairWait===0&&(e.hp=Math.min(Be.hp,e.hp+Be.repair)),e.carrying!==null)){let a=t.units.find(c=>c.id===e.carrying);a&&(a.power=Math.min(so,a.power+Be.recharge),a.hp=Math.min(yt[a.type].hp,a.hp+Be.repair))}(e.power<=0||e.hp<=0)&&(e.power=0,Zm(t,e));let o=e.carrying===null?void 0:t.units.find(a=>a.id===e.carrying);o&&(o.x=e.x,o.y=e.y),e.lastHp=e.hp}function Jm(i,e){return e.respawn===0&&e.repairWait>0&&e.mode==="fly"&&e.hp<Be.hp&&or(i,e.x,e.y,e.side)!==null}function S1(i){let e=[];for(let t of i.jobs){if(t.ticksLeft--,t.ticksLeft>0){e.push(t);continue}let n=i.structures.find(h=>h.id===t.structureId);(!n||n.side!==t.side)&&(n=gn(i,t.side));let s=i.units.filter(h=>h.state==="waiting"&&Math.abs(h.x-n.x)<2*1e3&&Math.abs(h.y-n.y)<2*1e3).length,r=(s%3-1)*600,o=Math.trunc(s/3)%3*600-600,a=yt[t.type],c=n.x+r,l=n.y+o;i.units.push({id:i.nextId++,side:t.side,type:t.type,x:c,y:l,hp:a.hp,power:so,state:"waiting",order:null,homeX:c,homeY:l,wpX:c,wpY:l,cooldown:0}),i.events.push({kind:"unitReady",side:t.side,type:t.type})}i.jobs=e}function T1(i,e){let t=null,n=1/0;for(let s of i.structures){if(s.kind!=="rig"||s.side===e.side)continue;let r=zt(s.x,s.y,e.x,e.y);r<n&&(n=r,t=s)}return t}function E1(i,e,t,n){let s=i.flow.field(Math.floor(t/1e3),Math.floor(n/1e3),!0),r=i.flow.cost(s,e.x,e.y);if(r===Kn)return!1;let o=Math.abs(Math.floor(t/1e3)-Math.floor(e.x/1e3)),a=Math.abs(Math.floor(n/1e3)-Math.floor(e.y/1e3));return r<=2*(10*Math.max(o,a)+4*Math.min(o,a))+20}function sr(i,e,t,n){if(e.power<=0)return!1;let{flow:s,map:r}=i,o=Math.floor(t/1e3),a=Math.floor(n/1e3),c=Math.floor(e.x/1e3),l=Math.floor(e.y/1e3),h=t,u=n;if(c!==o||l!==a){let g=!0,p=s.field(o,a,!0);s.cost(p,e.x,e.y)===Kn&&(g=!1,p=s.field(o,a,!1));let _=s.nextStep(p,e.x,e.y,g);if(!_)return!1;[h,u]=_}let d=h-e.x,f=u-e.y,m=Math.trunc(Math.sqrt(d*d+f*f)),x=yt[e.type].speed;if(m<=x)Hi(en(r,h,u))&&(e.x=h,e.y=u);else{let g=Math.trunc(d*x/m),p=Math.trunc(f*x/m);Hi(en(r,e.x+g,e.y+p))?(e.x+=g,e.y+=p):g!==0&&Hi(en(r,e.x+Math.sign(g)*x,e.y))?e.x+=Math.sign(g)*Math.min(x,Math.abs(d)):p!==0&&Hi(en(r,e.x,e.y+Math.sign(p)*x))&&(e.y+=Math.sign(p)*Math.min(x,Math.abs(f)))}return i.state.tick%2===0&&e.power--,!0}function lo(i,e,t){let n=yt[e.type],s=t*t;if(n.antiAir){let l=i.crafts[e.side===0?1:0];return l.respawn===0&&zt(l.x,l.y,e.x,e.y)<=s?{kind:"craft",c:l}:null}let r=null,o=s;for(let l of i.units){if(l.side===e.side||l.state!=="active")continue;let h=zt(l.x,l.y,e.x,e.y);h<=o&&(o=h,r=l)}if(r)return{kind:"unit",u:r};let a=i.crafts[e.side===0?1:0];if(a.respawn===0&&a.mode==="walker"&&zt(a.x,a.y,e.x,e.y)<=s)return{kind:"craft",c:a};let c=gn(i,e.side===0?1:0);return zt(c.x,c.y,e.x,e.y)<=s?{kind:"hq",s:c}:null}function gc(i){switch(i.kind){case"unit":return[i.u.x,i.u.y];case"craft":return[i.c.x,i.c.y];case"hq":return[i.s.x,i.s.y]}}function w1(i,e,t,n){switch(e.kind){case"unit":e.u.hp-=t;break;case"craft":e.c.hp-=t;break;case"hq":e.s.hp-=t,i.events.push({kind:"hqHit",side:n===0?1:0});break}}function A1(i,e){let t=yt[e.type];if(e.cooldown>0)return!1;let n=lo(i,e,t.range);if(!n)return!1;let[s,r]=gc(n);return w1(i,n,t.damage,e.side),e.cooldown=t.cooldown,i.shots.push({side:e.side,x1:e.x,y1:e.y,x2:s,y2:r}),!0}function R1(i,e){let{state:t,map:n}=i;if(e.state!=="active")return;e.cooldown>0&&e.cooldown--,e.power<so&&or(t,e.x,e.y,e.side)&&(e.power=Math.min(so,e.power+10)),en(n,e.x,e.y)===3&&(e.hp-=ud);let s=yt[e.type],r=A1(t,e)||e.cooldown>0&&lo(t,e,s.range)!==null;switch(e.order){case"hold":case null:break;case"patrol":{if(r)break;let o=lo(t,e,uc);if(o&&zt(e.homeX,e.homeY,e.x,e.y)<uc*uc){let[a,c]=gc(o);sr(i,e,a,c);break}if(zt(e.wpX,e.wpY,e.x,e.y)<300*300)for(let a=0;a<4;a++){let c=xc(n,e.homeX+qm(t,2*ro)-ro,!0),l=xc(n,e.homeY+qm(t,2*ro)-ro,!1);if(en(n,c,l)===0&&E1(i,e,c,l)){e.wpX=c,e.wpY=l;break}}sr(i,e,e.wpX,e.wpY)||(e.wpX=e.x,e.wpY=e.y);break}case"claim":{let o=T1(t,e);if(e.type==="drone"){if(!o)break;zt(o.x,o.y,e.x,e.y)<=600*600?(o.capture[e.side]++,e.hp=0,o.capture[e.side]>=hc&&(o.side=e.side,o.capture=[0,0],t.events.push({kind:"captured",side:e.side,structureId:o.id}))):sr(i,e,o.x,o.y)}break}case"assault":{if(r)break;let o=gn(t,e.side===0?1:0);sr(i,e,o.x,o.y);break}case"defend":{let o=C1(t,e),a=h=>{if(!h)return!1;let[u,d]=gc(h);return zt(u,d,o.x,o.y)<=lc*lc};if(r&&a(lo(t,e,s.range)))break;let c=lc+cc,l=lo(t,e,c);if(l&&a(l)){let[h,u]=gc(l);sr(i,e,h,u);break}zt(o.x,o.y,e.x,e.y)>cc*cc&&sr(i,e,o.x,o.y);break}}}function C1(i,e){let t=e.guard===void 0?void 0:i.structures.find(c=>c.id===e.guard);if(t&&t.side===e.side)return t;let n=e.guard===void 0?e.homeX:e.x,s=e.guard===void 0?e.homeY:e.y,r=null,o=1/0;for(let c of i.structures){if(c.kind!=="rig"||c.side!==e.side)continue;let l=zt(c.x,c.y,n,s);(l<o||l===o&&r!==null&&c.id<r.id)&&(o=l,r=c)}let a=r??gn(i,e.side);return e.guard=a.id,a}function P1(i,e,t){let n=i.dx*i.dx+i.dy*i.dy,s=e.x-i.x,r=e.y-i.y,o=t+Math.abs(i.dx)+Math.abs(i.dy);if(Math.abs(s)>o||Math.abs(r)>o)return!1;let a=s*i.dx+r*i.dy;return n===0||a<=0?s*s+r*r<=t*t:a>=n?zt(e.x,e.y,i.x+i.dx,i.y+i.dy)<=t*t:(s*s+r*r)*n-a*a<=t*t*n}function I1(i){let e=hd*hd,t=Be.hitRadius*Be.hitRadius,n=[];for(let s of i.bullets){s.x+=s.dx,s.y+=s.dy,s.ttl--;let r=!1,o=i.crafts[s.side===0?1:0];o.respawn===0&&zt(o.x,o.y,s.x,s.y)<=t&&(o.hp-=s.damage,r=!0);let a=null;if(!r){for(let h of i.units)if(!(h.side===s.side||h.state!=="active")&&zt(h.x,h.y,s.x,s.y)<=e){a=h;break}}let c=gn(i,s.side===0?1:0),l=!r&&!a&&zt(c.x,c.y,s.x,s.y)<=1e3*1e3;(a||l)&&o.respawn===0&&P1(s,o,Be.hitRadius)?(o.hp-=s.damage,r=!0):a?(a.hp-=s.damage,r=!0):l&&(c.hp-=s.damage,i.events.push({kind:"hqHit",side:c.side??0}),r=!0),!r&&s.ttl>0&&n.push(s)}i.bullets=n}function D1(i){if(i.tick%Hm===0)for(let e of i.structures)e.side!==null&&(i.ore[e.side]+=zm)}function ar(i,e){let{state:t}=i;if(t.winner===null){t.tick++,t.events=[],t.shots=[],Ym(i,t.crafts[0],e[0]),Ym(i,t.crafts[1],e[1]),$m(i,t.crafts[0]),$m(i,t.crafts[1]),S1(t);for(let n of t.units)R1(i,n);I1(t);for(let n of t.crafts)n.respawn===0&&n.hp<=0&&Zm(t,n);t.units=t.units.filter(n=>n.hp>0),D1(t);for(let n of[0,1])gn(t,n).hp<=0&&(t.winner=n===0?1:0)}}function uo(i,e){return i.structures.filter(t=>t.kind==="rig"&&t.side===e).length}function L1(i,e,t,n){let s=vc(e),r=vc(t),o=i==="fly",a=n?1:0,c=o?340+s*320+r*80-a*25:230+s*30,l=o?350+s*800+r*300:260,h=o?42+s*16-a*4:36+s*6,u=i!=="off";return{whineHz:c,rushHz:l,rumbleHz:h,whineGain:u?o?.012+s*.012+r*.006:.008:0,rushGain:u?o?.03+s*.06+r*.03:.01+s*.015:0,rumbleGain:u?o?.05+s*.02+a*.015:.035+s*.015:0}}function vc(i){return Number.isFinite(i)?Math.max(0,Math.min(1,i)):0}var fo=.18,U1=.12,k1=.3,yc=class{constructor(e,t){this.ctx=e;this.out=e.createGain(),this.out.gain.value=.85,this.out.connect(t);let n=Math.floor(e.sampleRate*2),s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0),o=987654321;for(let u=0;u<n;u++)o=o*16807%2147483647,r[u]=o/2147483647*2-1;let a=e.createBufferSource();a.buffer=s,a.loop=!0,this.rush=e.createBiquadFilter(),this.rush.type="bandpass",this.rush.Q.value=.8,this.rush.frequency.value=400;let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=2400,c.Q.value=.5,this.rushGain=e.createGain(),this.rushGain.gain.value=0,a.connect(this.rush).connect(c).connect(this.rushGain).connect(this.out),this.whineA=e.createOscillator(),this.whineB=e.createOscillator(),this.whineSub=e.createOscillator(),this.whineA.type="sine",this.whineB.type="sine",this.whineSub.type="triangle",this.whineA.frequency.value=300,this.whineB.frequency.value=300,this.whineSub.frequency.value=150,this.whineB.detune.value=3;let l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=1800,l.Q.value=.5;let h=e.createGain();h.gain.value=.6,this.whineGain=e.createGain(),this.whineGain.gain.value=0,this.whineA.connect(l),this.whineB.connect(l),this.whineSub.connect(h).connect(l),l.connect(this.whineGain).connect(this.out),this.rumble=e.createOscillator(),this.rumble.type="sine",this.rumble.frequency.value=42,this.rumbleGain=e.createGain(),this.rumbleGain.gain.value=0,this.rumble.connect(this.rumbleGain).connect(this.out),a.start(),this.whineA.start(),this.whineB.start(),this.whineSub.start(),this.rumble.start()}out;whineA;whineB;whineSub;whineGain;rush;rushGain;rumble;rumbleGain;fast=0;slow=0;lastT=-1;set(e,t,n,s){let r=this.ctx.currentTime,o=this.lastT<0?0:Math.min(.25,Math.max(0,r-this.lastT));this.lastT=r;let a=e==="off"?0:vc(t);this.fast+=(a-this.fast)*Math.min(1,o*10),this.slow+=(a-this.slow)*Math.min(1,o*1.5);let c=vc((this.fast-this.slow)*4),l=L1(s?e:"off",this.fast,c,n),h=l.rumbleGain===0?k1:U1;this.whineA.frequency.setTargetAtTime(l.whineHz,r,fo),this.whineB.frequency.setTargetAtTime(l.whineHz,r,fo),this.whineSub.frequency.setTargetAtTime(l.whineHz/2,r,fo),this.rush.frequency.setTargetAtTime(l.rushHz,r,fo),this.rumble.frequency.setTargetAtTime(l.rumbleHz,r,fo),this.whineGain.gain.setTargetAtTime(l.whineGain,r,h),this.rushGain.gain.setTargetAtTime(l.rushGain,r,h),this.rumbleGain.gain.setTargetAtTime(l.rumbleGain,r,h)}};var Km="orehawk.music";function Fn(i){return 440*Math.pow(2,(i-69)/12)}function En(i,e,t,n,s,r,o){let a=i.createGain();return a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(s,t+n),a.gain.setValueAtTime(s,t+n+r),a.gain.exponentialRampToValueAtTime(1e-4,t+n+r+o),a.connect(e),a}function xn(i,e,t,n,s,r,o=0){let a=i.createOscillator();return a.type=e,a.frequency.setValueAtTime(t,n),a.detune.value=o,a.connect(r),a.start(n),a.stop(s),a}function xd(i,e,t,n){let s=i.ctx.createBufferSource();s.buffer=i.noise,s.connect(n),s.start(e,Math.random()*.8),s.stop(e+t+.02)}function pd(i,e,t,n,s,r){let{ctx:o}=i,a=o.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(700,t),a.frequency.linearRampToValueAtTime(1300,t+s*.5),a.frequency.linearRampToValueAtTime(800,t+s),a.Q.value=.4;let c=En(o,e,t,1.6,r/n.length,Math.max(0,s-1.6),2.2);a.connect(c);let l=t+s+2.4;for(let h of n)xn(o,"sawtooth",Fn(h),t,l,a,-9),xn(o,"sawtooth",Fn(h),t,l,a,9)}function bc(i,e,t,n,s,r,o){let{ctx:a}=i,c=En(a,e,n,.008,r,0,o);c.connect(t),xn(a,"triangle",Fn(s),n,n+o+.1,c);let l=En(a,e,n,.004,r*.25,0,o*.5);l.connect(t),xn(a,"sine",Fn(s+12),n,n+o+.1,l)}function md(i,e,t,n,s,r){let o=En(i.ctx,e,t,1,r,Math.max(0,s-1),1.5);xn(i.ctx,"sine",Fn(n),t,t+s+1.7,o)}function jm(i,e,t,n,s){let{ctx:r}=i,o=r.createBiquadFilter();o.type="lowpass",o.Q.value=5,o.frequency.setValueAtTime(220,t),o.frequency.linearRampToValueAtTime(1400,t+.012),o.frequency.exponentialRampToValueAtTime(260,t+s);let a=En(r,e,t,.005,.2,s*.5,s*.6);o.connect(a),xn(r,"sawtooth",Fn(n),t,t+s*1.3,o),xn(r,"square",Fn(n-12),t,t+s*1.3,o)}function e0(i,e,t){let{ctx:n}=i,s=En(n,e,t,.002,.85,.02,.3);xn(n,"sine",150,t,t+.4,s).frequency.exponentialRampToValueAtTime(42,t+.13);let o=n.createBiquadFilter();o.type="highpass",o.frequency.value=3e3,o.connect(En(n,e,t,.001,.12,0,.015)),xd(i,t,.03,o)}function Qm(i,e,t,n=1){let{ctx:s}=i,r=s.createBiquadFilter();r.type="bandpass",r.frequency.value=1900,r.Q.value=.7,r.connect(En(s,e,t,.002,.32*n,.01,.15)),xd(i,t,.2,r),xn(s,"triangle",210,t,t+.12,En(s,e,t,.002,.16*n,0,.08)).frequency.exponentialRampToValueAtTime(150,t+.08)}function gd(i,e,t,n,s){let{ctx:r}=i,o=r.createBiquadFilter();o.type="highpass",o.frequency.value=7600,o.connect(En(r,e,t,.001,s,0,n?.22:.04)),xd(i,t,n?.26:.06,o)}function N1(i,e,t,n,s){let{ctx:r}=i,o=r.createBiquadFilter();o.type="lowpass",o.Q.value=2,o.frequency.setValueAtTime(3200,n),o.frequency.exponentialRampToValueAtTime(700,n+.2);let a=En(r,e,n,.004,.11,.03,.18);a.connect(t),o.connect(a);for(let c of s)xn(r,"square",Fn(c),n,n+.3,o,-6),xn(r,"sawtooth",Fn(c),n,n+.3,o,6)}function t0(i,e,t,n,s,r){let{ctx:o}=i,a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=2600,a.Q.value=1;let c=En(o,e,n,.01,.075,Math.max(0,r-.06),.12);c.connect(t),a.connect(c);let l=xn(o,"square",Fn(s),n,n+r+.2,a),h=xn(o,"sawtooth",Fn(s),n,n+r+.2,a,8);if(r>.3){let u=o.createOscillator();u.frequency.value=5.5;let d=o.createGain();d.gain.setValueAtTime(0,n),d.gain.linearRampToValueAtTime(12,n+r),u.connect(d),d.connect(l.detune),d.connect(h.detune),u.start(n),u.stop(n+r+.2)}}function vd(i,e,t,n,s){let r=i.createGain(),o=i.createDelay(2);o.delayTime.value=t;let a=i.createGain();a.gain.value=n;let c=i.createBiquadFilter();c.type="lowpass",c.frequency.value=2400;let l=i.createGain();return l.gain.value=s,r.connect(o),o.connect(c),c.connect(a),a.connect(o),c.connect(l),l.connect(e),r}function F1(i,e){let n=.21428571428571427,s=vd(i.ctx,e,n*3,.42,.4),r=[{pad:[57,60,64,65],root:38,arp:[62,65,69,72,76,77]},{pad:[53,57,62,65],root:34,arp:[58,62,65,69,72,74]},{pad:[53,57,58,62],root:31,arp:[55,58,62,65,69,70]},{pad:[55,57,62,64],root:33,arp:[57,62,64,67,69,73]}],o=[0,2,4,2,3,1,2,-1,0,2,4,5,4,2,1,-1];return{bpm:70,steps:128,play(a,c){let l=r[Math.floor(a/32)%4];if(!l)return;let h=a%32;if(h===0&&(pd(i,e,c,l.pad,n*32,.16),md(i,e,c,l.root,n*32,.1)),a%2===0){let u=o[h/2%16]??-1,d=l.arp[u];u>=0&&d!==void 0&&bc(i,e,s,c,d,.07,1.1)}a%64===40&&bc(i,e,s,c,(l.arp[5]??72)+12,.035,2.2)}}}function O1(i,e){let s=vd(i.ctx,e,.375,.3,.28),r=i.ctx.createGain();r.gain.value=.9,r.connect(e);let o=[45,41,48,43,45,41,43,40],a=[[57,60,64],[57,60,65],[55,60,64],[55,59,62],[57,60,64],[57,60,65],[55,59,62],[56,59,64]],c=[0,0,12,0,0,12,0,7],l=[[0,76,2],[2,74,2],[4,72,2],[6,69,4],[12,72,2],[14,74,2],[16,77,4],[20,76,2],[22,72,2],[24,69,6],[30,72,2],[32,74,2],[34,71,2],[36,67,4],[40,74,2],[42,76,2],[44,79,4],[48,80,6],[54,76,2],[56,74,2],[58,71,2],[60,68,4]],h=new Map;for(let[u,d,f]of l)h.set(u,[d,f]);return{bpm:120,steps:128,play(u,d){let f=Math.floor(u/16),m=u%16,x=o[f]??45;(m===0||m===8||m===11&&f%2===1||m===14&&f===7)&&e0(i,r,d),(m===4||m===12)&&Qm(i,r,d),f===7&&m>=13&&Qm(i,r,d,.55+(m-13)*.2),m%2===0?gd(i,r,d,m===14&&f%2===0,.07):f>=4&&gd(i,r,d,!1,.035),m%2===0&&jm(i,e,d,x+(c[m/2]??0),.125*1.7),m===15&&f%2===1&&jm(i,e,d,x+12,.125*.9);let g=a[f];if(g&&(f<4?m===2||m===7||m===10:m===2)&&N1(i,e,s,d,g),f>=4){let p=h.get(u-64);p&&t0(i,e,s,d,p[0],p[1]*.125)}}}}var _c=class{ctx=null;bus=null;voices=null;want="none";insts=[];timer=null;endTimer=null;vol=.6;muted=!1;onChange=null;constructor(){try{let e=typeof localStorage>"u"?null:localStorage.getItem(Km);if(e){let t=JSON.parse(e);typeof t.vol=="number"&&t.vol>=0&&t.vol<=1&&(this.vol=t.vol),typeof t.muted=="boolean"&&(this.muted=t.muted)}}catch{}}get enabled(){return!this.muted}get volume(){return this.vol}attach(e,t,n){if(this.ctx===e)return;this.ctx=e,this.bus=t,this.voices={ctx:e,noise:n},this.applyGain(0);let s=this.want;(s==="title"||s==="match")&&this.start(s)}toggleMute(){this.muted=!this.muted,this.changed()}setVolume(e){this.vol=Math.max(0,Math.min(1,Math.round(e*100)/100)),this.vol>0&&this.muted&&(this.muted=!1),this.changed()}changed(){this.applyGain(.05);try{localStorage.setItem(Km,JSON.stringify({vol:this.vol,muted:this.muted}))}catch{}this.onChange?.()}applyGain(e){if(!this.ctx||!this.bus)return;let t=this.muted?0:this.vol*this.vol*.9;e>0?this.bus.gain.setTargetAtTime(t,this.ctx.currentTime,e):this.bus.gain.value=t}play(e){this.endTimer&&(clearTimeout(this.endTimer),this.endTimer=null),this.want!==e&&(this.want=e,this.ctx&&this.start(e))}jingle(e){if(this.endTimer&&clearTimeout(this.endTimer),!this.ctx||!this.voices||!this.bus){this.want="title";return}this.want="end",this.start("none");let t=this.voices,n=this.ctx.currentTime+.25,s=this.ctx.createGain();s.gain.value=1,s.connect(this.bus);let r=vd(this.ctx,s,.24,.35,.35);e?([72,76,79,84].forEach((o,a)=>t0(t,s,r,n+a*.11,o,a===3?.9:.1)),pd(t,s,n+.33,[60,64,67,72,76],2.2,.22),md(t,s,n+.33,36,2.2,.14),e0(t,s,n+.33),gd(t,s,n+.33,!0,.08),bc(t,s,r,n+.9,88,.05,2.2)):([69,67,64].forEach((o,a)=>bc(t,s,r,n+a*.36,o,.09,1.2)),pd(t,s,n+1,[57,60,64],2.6,.2),md(t,s,n+1,33,2.6,.14)),this.endTimer=setTimeout(()=>{this.endTimer=null,this.want==="end"&&(this.want="title",this.start("title"))},5200)}start(e){let t=this.ctx,n=this.voices,s=this.bus;if(!t||!n||!s)return;let r=t.currentTime;for(let o of this.insts)o.stopAt===1/0&&(o.gain.gain.cancelScheduledValues(r),o.gain.gain.setValueAtTime(o.gain.gain.value,r),o.gain.gain.linearRampToValueAtTime(1e-4,r+1.6),o.stopAt=r+1.6+.1);if(e!=="none"){let o=t.createGain();o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(e==="match"?.7:1,r+1.6),o.connect(s);let a=e==="title"?F1(n,o):O1(n,o);this.insts.push({name:e,track:a,gain:o,step:0,next:r+.1,stopAt:1/0})}this.timer||(this.timer=setInterval(()=>this.schedule(),40)),this.schedule()}schedule(){let e=this.ctx;if(!e)return;let t=e.currentTime,n=0;for(let s of this.insts){if(t>s.stopAt){let o=s.gain;setTimeout(()=>o.disconnect(),3e3);continue}this.insts[n++]=s,s.next<t-.1&&(s.next=t+.05);let r=15/s.track.bpm;for(;s.next<t+.25&&s.next<s.stopAt;)s.track.play(s.step%s.track.steps,s.next),s.step++,s.next+=r}this.insts.length=n,n===0&&this.timer&&(clearInterval(this.timer),this.timer=null)}};var Mc={cannon:{gap:.06,max:3,dur:.16,level:.34,pitchVar:.05,own:!0},rival:{gap:.08,max:2,dur:.16,level:.3,pitchVar:.05},drone:{gap:.09,max:2,dur:.08,level:.28,pitchVar:.08},scout:{gap:.07,max:3,dur:.07,level:.42,pitchVar:.08},crawler:{gap:.14,max:2,dur:.4,level:.75,pitchVar:.06},flak:{gap:.1,max:3,dur:.42,level:.3,pitchVar:.07}},B1=8,H1=.03;function n0(i){if(!Number.isFinite(i))return 0;let e=Math.abs(i),t=1/(1+(e/10)**2),n=Math.max(0,Math.min(1,(30-e)/10));return t*n*n*(3-2*n)}function i0(i){return Number.isFinite(i)?Math.max(-1,Math.min(1,i/18))*.5:0}function z1(i,e,t,n){let s=Mc[i],r=Number.isFinite(e)?Math.max(0,Math.min(1,e)):0,o=Number.isFinite(t)?Math.max(0,Math.min(1,t)):.5,a=Number.isFinite(n)?Math.max(0,Math.min(1,n)):.5;return{gain:s.level*r*(.88+.24*a),pitch:1+(o*2-1)*s.pitchVar}}var yd=class{ends=new Map;last=new Map;admit(e,t){if(!Number.isFinite(t))return!1;let n=Mc[e];if(t-(this.last.get(e)??Number.NEGATIVE_INFINITY)<n.gap)return!1;this.prune(t);let s=this.ends.get(e)??[];return s.length>=n.max||!n.own&&this.shared(t)>=B1?!1:(s.push(t+n.dur),this.ends.set(e,s),this.last.set(e,t),!0)}active(e,t){return this.prune(t),this.ends.get(e)?.length??0}shared(e){this.prune(e);let t=0;for(let[n,s]of this.ends)Mc[n].own||(t+=s.length);return t}prune(e){for(let[t,n]of this.ends){let s=n.filter(r=>r>e);s.length!==n.length&&this.ends.set(t,s)}}},Sc=class{constructor(e,t,n,s=Math.random){this.ctx=e;this.noise=n;this.rand=s;this.bus=e.createGain(),this.bus.gain.value=.2;let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=5e3,r.Q.value=.5;let o=e.createDynamicsCompressor();o.threshold.value=-20,o.knee.value=12,o.ratio.value=3,o.attack.value=.003,o.release.value=.15,this.bus.connect(r).connect(o).connect(t)}enabled=!0;bus;gate=new yd;fire(e,t,n=0){if(!this.enabled)return!1;let{gain:s,pitch:r}=z1(e,t,this.rand(),this.rand());if(!(s>=Mc[e].level*H1))return!1;let o=this.ctx.currentTime;if(!this.gate.admit(e,o))return!1;let a=this.ctx.createGain();a.gain.value=s;let c=a,l=Number.isFinite(n)?Math.max(-1,Math.min(1,n)):0;if(l!==0&&"createStereoPanner"in this.ctx){let d=this.ctx.createStereoPanner();d.pan.value=l,a.connect(d),c=d}c.connect(this.bus);let h={out:a,tail:c,parts:0},u=o+.005;switch(e){case"cannon":case"rival":{let d=e==="rival"?r*.85:r;this.tone(h,"sine",u,260*d,85*d,.07,1,.002,.03),this.puff(h,u,"bandpass",1100*d,480*d,.8,.07,.55,.001,.018);break}case"drone":this.tone(h,"triangle",u,1150*r,760*r,.04,.7,.002,.012),this.puff(h,u,"bandpass",2300*r,2300*r,1.4,.02,.35,.001,.006);break;case"scout":this.puff(h,u,"bandpass",2100*r,1700*r,2.2,.03,1,.001,.008),this.tone(h,"sine",u,1500*r,1050*r,.03,.35,.001,.01);break;case"crawler":this.tone(h,"sine",u,135*r,42*r,.18,1,.003,.07),this.tone(h,"triangle",u,68*r,36*r,.2,.3,.004,.08),this.tone(h,"triangle",u,260*r,120*r,.06,.8,.002,.035),this.puff(h,u,"lowpass",900*r,140,.25,.7,.55,.003,.07);break;case"flak":this.puff(h,u,"bandpass",700*r,450*r,1,.05,.4,.002,.02),this.puff(h,u+.05,"lowpass",2200*r,320,.25,.7,1,.004,.06),this.tone(h,"sine",u+.05,170*r,62*r,.14,.6,.003,.05);break}return!0}ended(e,t){t.disconnect(),!(--e.parts>0)&&(e.out.disconnect(),e.tail!==e.out&&e.tail.disconnect())}tone(e,t,n,s,r,o,a,c,l){let h=this.ctx.createOscillator();h.type=t,h.frequency.setValueAtTime(Math.max(20,s),n),h.frequency.exponentialRampToValueAtTime(Math.max(20,r),n+o);let u=this.env(n,a,c,l);h.connect(u).connect(e.out),e.parts++,h.onended=()=>this.ended(e,u),h.start(n),h.stop(n+c+l*6)}puff(e,t,n,s,r,o,a,c,l,h){let u=this.ctx.createBufferSource();u.buffer=this.noise;let d=this.ctx.createBiquadFilter();d.type=n,d.Q.value=o,d.frequency.setValueAtTime(Math.max(20,s),t),d.frequency.exponentialRampToValueAtTime(Math.max(20,r),t+a);let f=this.env(t,c,l,h);u.connect(d).connect(f).connect(e.out),e.parts++,u.onended=()=>this.ended(e,f);let m=Math.max(0,(this.noise.duration||1)-.5);u.start(t,this.rand()*m),u.stop(t+l+h*6)}env(e,t,n,s){let r=this.ctx.createGain();return r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(t,e+n),r.gain.setTargetAtTime(0,e+n,s),r}};var Tc=class{ctx=null;main=null;master=null;musicBus=null;noise=null;music=new _c;jet=null;weapons=null;last=new Map;on=!1;onChange=null;get enabled(){return this.on}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.main=t.createGain(),this.main.gain.value=.5;let n=t.createDynamicsCompressor();this.main.connect(n).connect(t.destination),this.master=t.createGain(),this.master.connect(this.main),this.musicBus=t.createGain(),this.musicBus.connect(this.main);let s=t.sampleRate;this.noise=t.createBuffer(1,s,t.sampleRate);let r=this.noise.getChannelData(0),o=12345;for(let a=0;a<s;a++)o=o*16807%2147483647,r[a]=o/2147483647*2-1;this.on=!0,this.music.attach(t,this.musicBus,this.noise),this.onChange?.(!0)}toggle(){if(!this.ctx){this.unlock();return}this.on=!this.on,this.weapons&&(this.weapons.enabled=this.on),this.main&&this.main.gain.setTargetAtTime(this.on?.5:0,this.ctx.currentTime,.02),this.onChange?.(this.on)}ok(e,t){let n=this.ctx;if(!n||!this.on||!this.master)return null;let s=n.currentTime*1e3;return s-(this.last.get(e)??-1e9)<t?null:(this.last.set(e,s),n)}env(e,t,n,s,r=e.currentTime){let o=e.createGain();return o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),r+n),o.gain.exponentialRampToValueAtTime(1e-4,r+n+s),this.master&&o.connect(this.master),o}tone(e,t,n,s,r,o,a=0){let c=e.currentTime+a,l=e.createOscillator();l.type=t,l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,s),c+o),l.connect(this.env(e,r,.005,o,c)),l.start(c),l.stop(c+o+.05)}burst(e,t,n,s,r,o="lowpass",a=0){if(!this.noise)return;let c=e.createBufferSource();c.buffer=this.noise;let l=e.createBiquadFilter();l.type=o,l.frequency.setValueAtTime(t,e.currentTime),a>0&&l.frequency.exponentialRampToValueAtTime(a,e.currentTime+r),l.Q.value=n,c.connect(l).connect(this.env(e,s,.004,r)),c.start(e.currentTime,Math.random()*.5),c.stop(e.currentTime+r+.05)}weapon(e,t,n=0){let s=this.ctx;!s||!this.on||!this.master||!this.noise||(this.weapons||(this.weapons=new Sc(s,this.master,this.noise)),this.weapons.enabled=this.on,this.weapons.fire(e,t,n))}explosion(e,t=1){let n=this.ok("boom"+(e>1.2?"L":"S"),70);if(!n)return;let s=Math.min(1,t);this.burst(n,900*e,.7,.5*s*Math.min(1.3,e),.35+.35*e,"lowpass",80),this.tone(n,"sine",110,35,.4*s*Math.min(1.2,e),.3+.25*e)}pickup(){let e=this.ok("pick",80);e&&(this.tone(e,"triangle",440,660,.15,.09),this.tone(e,"triangle",660,990,.15,.12,.08))}drop(){let e=this.ok("drop",80);e&&(this.tone(e,"triangle",660,440,.15,.09),this.tone(e,"triangle",440,300,.15,.14,.08))}claim(e){let t=this.ok("claim",200);if(!t)return;(e?[523,659,784,1047]:[440,370,311]).forEach((s,r)=>this.tone(t,"triangle",s,s*1.01,.16,.16,r*.09))}alert(){let e=this.ok("alert",600);if(e)for(let t=0;t<2;t++)this.tone(e,"square",880,880,.08,.12,t*.28),this.tone(e,"square",660,660,.08,.12,t*.28+.14)}blip(e){let t=this.ok("blip"+e,150);t&&(e?this.tone(t,"sine",880,1320,.12,.12):this.tone(t,"square",200,150,.08,.15))}engine(e,t,n){let s=this.ctx;if(!(!s||!this.master)){if(!this.jet){if(e==="off")return;this.jet=new yc(s,this.master)}this.jet.set(e,t,n,this.on)}}};var ls={mx:0,my:0,toggleMode:!1,fire:!1,pickupDrop:!1,buy:null,order:null};var V1=["KeyW","ArrowUp"],G1=["KeyS","ArrowDown"],W1=["KeyA","ArrowLeft"],X1=["KeyD","ArrowRight"],Ec=class{held=new Set;latched={...ls};mouseFire=!1;aimSource=null;side=0;flip=!1;keyDown(e){this.held.add(e),e==="Space"?this.latched.toggleMode=!0:e==="KeyE"&&(this.latched.pickupDrop=!0)}keyUp(e){this.held.delete(e)}releaseAll(){this.held.clear(),this.mouseFire=!1}number(e,t,n){let s=t.state.crafts[this.side];if(s.carrying!==null){let r=t.state.units.find(a=>a.id===s.carrying),o=r?io(r.type)[e]:void 0;o&&(this.latched.order=o)}else if(n){let r=mn[e];r&&(this.latched.buy=r)}}down(e){for(let t of e)if(this.held.has(t))return!0;return!1}next(e){let t=this.flip?-1:1,n={...this.latched,mx:t*((this.down(X1)?1:0)-(this.down(W1)?1:0)),my:t*((this.down(G1)?1:0)-(this.down(V1)?1:0)),fire:this.held.has("KeyJ")||this.mouseFire};if(this.mouseFire){let s=this.aimSource?.(e);s&&(n.aimX=s[0],n.aimY=s[1])}return this.latched={...ls},n}};var Ze=i=>i/1e3;function cr(i){return-1-i}var lr=class{prev=new Map;curr=new Map;prevY=new Map;currY=new Map;clear(){this.prev.clear(),this.curr.clear(),this.prevY.clear(),this.currY.clear()}snapshot(e){[this.prev,this.curr]=[this.curr,this.prev],[this.prevY,this.currY]=[this.currY,this.prevY],this.curr.clear(),this.currY.clear(),e.crafts.forEach((t,n)=>{this.curr.set(cr(n),t.x),this.currY.set(cr(n),t.y)});for(let t of e.units)this.curr.set(t.id,t.x),this.currY.set(t.id,t.y)}get(e,t,n,s,r){let o=this.prev.get(e),a=this.curr.get(e),c=this.prevY.get(e),l=this.currY.get(e);return o===void 0||a===void 0||c===void 0||l===void 0?(r.x=Ze(t),r.z=Ze(n)):(r.x=Ze(o+(a-o)*s),r.z=Ze(c+(l-c)*s)),r}delta(e,t){let n=this.prev.get(e),s=this.curr.get(e),r=this.prevY.get(e),o=this.currY.get(e);return n===void 0||s===void 0||r===void 0||o===void 0?(t.x=0,t.z=0):(t.x=Ze(s-n),t.z=Ze(o-r)),t}};var wc=class{constructor(e,t){this.side=e;this.difficulty=t}plan=null;refuelling=!1;buyIndex=0;think(e){let{state:t}=e,n=this.side,s=t.crafts[n],r={...ls},o=this.difficulty==="easy"?80:30;if(t.tick%o===0&&(r.buy=this.chooseBuy(e)),s.respawn>0)return r;if(s.mode==="walker")return r.toggleMode=!0,r;let a=or(t,s.x,s.y,n);if(s.power<Be.maxPower*.3&&(this.refuelling=!0),this.refuelling){if(a)return s.power>=Be.maxPower*.9&&(this.refuelling=!1),r;let u=this.nearestOwnStructure(e,s.x,s.y);return this.steer(r,s.x,s.y,u.x,u.y),r}let c=s.carrying===null?void 0:t.units.find(u=>u.id===s.carrying);if(c){if(this.plan||(this.plan=this.makePlan(e,c)),c.order!==this.plan.order){if(t.ore[n]>=Tn[this.plan.order].cost)r.order=this.plan.order;else if(!a){let d=this.nearestOwnStructure(e,s.x,s.y);this.steer(r,s.x,s.y,d.x,d.y)}return r}return Math.abs(s.x-this.plan.x)<500&&Math.abs(s.y-this.plan.y)<500&&en(e.map,s.x,s.y)===0?(r.pickupDrop=!0,this.plan=null):this.steer(r,s.x,s.y,this.plan.x,this.plan.y),r}let l=this.nearestWaiting(e,s.x,s.y);if(l)return Math.abs(l.x-s.x)<600&&Math.abs(l.y-s.y)<600?r.pickupDrop=!0:this.steer(r,s.x,s.y,l.x,l.y),r;let h=gn(t,n);return this.steer(r,s.x,s.y,h.x,h.y),r}steer(e,t,n,s,r){e.mx=s-t>200?1:s-t<-200?-1:0,e.my=r-n>200?1:r-n<-200?-1:0}chooseBuy(e){let{state:t}=e,n=this.side,s=t.jobs.filter(u=>u.side===n).length,r=t.units.filter(u=>u.side===n&&u.state==="waiting").length;if(s>=2||r>=3)return null;let o=t.structures.some(u=>u.kind==="rig"&&u.side!==n),a=t.units.filter(u=>u.side===n&&u.type==="drone").length+t.jobs.filter(u=>u.side===n&&u.type==="drone").length,c=Tn.claim.cost;if(o&&a<4&&t.ore[n]>=yt.drone.cost+c)return"drone";let l=this.difficulty==="easy"?["scout","drone","scout","crawler"]:["scout","crawler","drone","flak","crawler"],h=l[this.buyIndex%l.length]??"scout";return t.ore[n]>=yt[h].cost+c?(this.buyIndex++,h):null}makePlan(e,t){let{state:n}=e,s=this.side,r=gn(n,s===0?1:0),o=gn(n,s),a=n.units.filter(h=>h.side===s&&h.state==="active"&&h.type!=="drone").length,c=this.difficulty==="easy"?8:4,l=this.nearestRig(e,t.x,t.y);if(t.type==="drone"&&l)return{order:"claim",...this.dropNear(e,l.x,l.y,o)};if(a>=c&&t.type!=="flak"){let h=Math.trunc((r.x*2+o.x)/3),u=Math.trunc((r.y*2+o.y)/3);return{order:"assault",...this.dropNear(e,h,u,o)}}return l?{order:"patrol",...this.dropNear(e,l.x,l.y,o)}:{order:"patrol",...this.dropNear(e,o.x,o.y,r)}}dropNear(e,t,n,s){let r=Math.sign(s.x-t)*2*1e3,o=Math.sign(s.y-n)*2*1e3;for(let[a,c]of[[r,o],[r,0],[0,o],[0,0]])if(en(e.map,t+a,n+c)===0)return{x:t+a,y:n+c};return{x:t,y:n}}nearestRig(e,t,n){let s=null,r=1/0;for(let o of e.state.structures){if(o.kind!=="rig"||o.side===this.side)continue;let a=(o.x-t)**2+(o.y-n)**2+(o.side===null?0:400*1e3*1e3);a<r&&(r=a,s=o)}return s}nearestOwnStructure(e,t,n){let s=gn(e.state,this.side),r=(s.x-t)**2+(s.y-n)**2;for(let o of e.state.structures){if(o.side!==this.side)continue;let a=(o.x-t)**2+(o.y-n)**2;a<r&&(r=a,s=o)}return s}nearestWaiting(e,t,n){for(let s of e.state.units)if(s.side===this.side&&s.state==="waiting")return s;return null}};var bd=1e3/20,Ac=class{cpu;constructor(e,t){this.cpu=new wc(e,t)}next(e){return this.cpu.think(e)}},Rc=class{constructor(e,t,n){this.world=e;this.controllers=t;this.onTick=n}acc=0;tickOnce(){let e=this.world;ar(e,[this.controllers[0].next(e),this.controllers[1].next(e)]),this.onTick()}advance(e){for(this.acc+=Math.min(e,250);this.acc>=bd&&this.world.state.winner===null;)this.acc-=bd,this.tickOnce()}get alpha(){return this.acc/bd}};var Cc=class{constructor(e,t,n,s,r={}){this.difficulty=e;this.view=t;this.hud=n;this.audio=s;this.net=r.net??null,this.me=this.net?this.net.side:r.side??0,this.world=this.net?this.net.world:rr(r.seed??Date.now()&2147483647|1),this.lastOre=this.world.state.ore[this.me],this.loop=new Rc(this.world,r.controllers??[this.keyboard,new Ac(1,e)],()=>this.onTick()),this.net?.setOnTick(()=>this.onTick());let o=r.flip??!1;t.setPlayer(this.me,o),t.reset(this.world),t.audio=s,t.playerAimYaw=null,n.me=this.me,n.flip=o,this.net&&n.setOnlineMenu(),this.keyboard.side=this.me,this.keyboard.flip=o,this.keyboard.aimSource=a=>this.aimVector(a)}world;loop;keyboard=new Ec;interp=new lr;ui={buyOpen:!1,paused:!1,soundOn:!1,musicOn:!0,toast:"",toastOn:!1,view:new Float32Array(8)};pointer={nx:0,ny:0,inside:!1};me;net;frozen=!1;clock=0;toastUntil=0;lastHqAlarm=-1e3;oreEarned=0;lastOre;ended=null;aimVector(e){if(!this.pointer.inside)return null;let t=this.view.aimPoint(this.pointer.nx,this.pointer.ny,e);if(!t)return null;let n=e.state.crafts[this.me],s=Math.round(t.x*1e3)-n.x,r=Math.round(t.z*1e3)-n.y;return s===0&&r===0?null:[s,r]}setMouseFire(e){this.keyboard.mouseFire=e&&!this.ui.paused}stepWith(e){let t=this.loop.controllers;this.loop.controllers=[{next:()=>e[0]},{next:()=>e[1]}],this.loop.tickOnce(),this.loop.controllers=t}onTick(){let{state:e}=this.world,t=this.me;this.interp.snapshot(e),this.view.onTick(this.world);for(let s of e.events)s.kind==="noFunds"&&s.side===t?(this.toast("Not enough ore"),this.audio.blip(!1)):s.kind==="unitReady"&&s.side===t?(this.toast(yt[s.type].name+" ready"),this.audio.blip(!0)):s.kind==="captured"?this.toast(s.side===t?"Rig claimed!":"Rival claimed a rig"):s.kind==="craftDown"&&s.side===t?this.toast("Your lifter went down. Rebuilding at HQ..."):s.kind==="craftDown"&&s.side!==t?this.toast("Rival lifter destroyed"):s.kind==="hqHit"&&s.side===t&&e.tick-this.lastHqAlarm>20*5&&(this.lastHqAlarm=e.tick,this.toast("ALERT: your HQ is under attack!"));let n=e.ore[t];n>this.lastOre&&(this.oreEarned+=n-this.lastOre),this.lastOre=n,e.winner!==null&&!this.ended&&(this.ended=this.endData(e.winner===t))}endData(e,t){let{state:n}=this.world,s={won:e,seconds:Math.floor(n.tick/20),rigs:uo(n,this.me),ore:this.oreEarned,difficulty:this.difficulty};return this.net&&(s.online=!0),t&&(s.note=t),s}toast(e){this.ui.toast=e,this.toastUntil=this.clock+2.5}keyDown(e,t){if(e==="Escape")return t||(this.ui.paused=!this.ui.paused,this.keyboard.releaseAll(),this.view.playerAimYaw=null),null;if(e==="KeyQ"&&this.ui.paused)return"quit";if(this.ui.paused)return null;if(e==="KeyB")return t||(this.ui.buyOpen=!this.ui.buyOpen),null;let n=/^(?:Digit|Numpad)([1-4])$/.exec(e);return n?(t||this.keyboard.number(Number(n[1])-1,this.world,this.ui.buyOpen),null):(t&&(e==="Space"||e==="KeyE")||this.keyboard.keyDown(e),null)}keyUp(e){this.keyboard.keyUp(e)}update(e){this.clock+=e,this.net?this.frozen||this.net.advance(e*1e3,t=>this.keyboard.next(t)):!this.ui.paused&&!this.frozen&&this.loop.advance(e*1e3),this.ui.toastOn=this.clock<this.toastUntil,this.ui.soundOn=this.audio.enabled,this.ui.musicOn=this.audio.music.enabled}get alpha(){return this.frozen?1:this.net?this.net.alpha:this.loop.alpha}};var q1="You pilot a hover-lifter for a mining company on a frontier moon. Buy units, carry them out, give each an order, and drop them. Drone crews claim mining rigs (4 crews per rig), and rigs pay ore. Destroy the rival HQ to win. Watch your power: it drains while flying. Hover over your HQ or a rig to recharge and repair.",Y1=[["WASD / arrows","fly"],["Space","land on legs / lift off"],["Left click (or J)","fire, aim with mouse"],["E","pick up / drop"],["B","buy menu, then 1-4"],["1-4 while carrying","choose order"],["Esc","pause"],["M","all sound on / off"],["N","music on / off"],["- / =","music volume"],["F","low effects (faster)"]],$1=[["WASD / arrows","fly"],["Space","land / lift off"],["Click / J","fire at cursor"],["E","pick up / drop"],["B","buy, then 1-4"],["1-4 carrying","order"],["Esc","pause"],["M / N","sound / music"],["F","low effects"]],Z1="Music and sound effects: original, generated in code for Orehawk.",J1='<svg class="mark" viewBox="0 0 140 48" aria-hidden="true"><defs><linearGradient id="hawkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3cf"/><stop offset="0.5" stop-color="#ffcf5a"/><stop offset="1" stop-color="#e0801e"/></linearGradient></defs><path d="M2 4 L58 31 L70 17 L82 31 L138 4 L85 45 L70 31 L55 45 Z" fill="url(#hawkg)"/></svg>';function Dc(){return'<label class="vol"><span>Music</span><input type="range" min="0" max="100" step="5"><em></em></label>'}function Lc(i,e){let t=i.querySelector(".vol input"),n=i.querySelector(".vol em"),s=()=>{let r=Math.round(e.volume*100);t&&(t.value=String(r)),n&&(n.textContent=e.enabled?r+"%":"muted (N)")};return t&&(t.addEventListener("input",()=>e.setVolume(Number(t.value)/100)),t.addEventListener("click",r=>r.stopPropagation()),t.addEventListener("keydown",r=>r.preventDefault())),s(),s}function hs(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;")}var Pc=class{root;diffBtn;help;syncVolume;constructor(e,t,n){this.root=document.createElement("div"),this.root.className="layer",this.root.innerHTML=`
      <div class="vignette"></div>
      <div class="menu">
        ${J1}
        <div class="logo">OREHAWK</div>
        <div class="tagline">Strike fast. Claim the ore.</div>
        <div class="btns">
          <button class="btn primary" data-a="start">Play vs Computer &nbsp;(Enter)</button>
          <button class="btn" data-a="online">Play online &nbsp;(O)</button>
          <button class="btn" data-a="diff"></button>
          <button class="btn" data-a="help">How to play &nbsp;(H)</button>
        </div>
      </div>
      <div class="glass keys">${$1.map(([r,o])=>`<span><b>${hs(r)}</b>${hs(o)}</span>`).join("")}</div>
      <div class="help hidden"><div class="glass box">
        <h3>HOW TO PLAY</h3><p>${hs(q1)}</p>
        <h3>CONTROLS</h3>
        <div class="grid">${Y1.map(([r,o])=>`<div><span class="kbd">${hs(r)}</span>${hs(o)}</div>`).join("")}</div>
        ${Dc()}
        <h3>CREDITS</h3><p class="credits">${hs(Z1)}</p>
        <div class="close">H or Esc to close</div>
      </div></div>`,e.appendChild(this.root);let s=r=>this.root.querySelector(`[data-a="${r}"]`);this.diffBtn=s("diff"),s("start").onclick=()=>t.start(),s("online").onclick=()=>t.online(),this.diffBtn.onclick=()=>t.toggleDifficulty(),s("help").onclick=()=>t.toggleHelp(),this.help=this.root.querySelector(".help"),this.help.onclick=r=>{r.target===this.help&&t.toggleHelp()},this.syncVolume=Lc(this.help,n)}syncMusic(){this.syncVolume()}setDifficulty(e){this.diffBtn.innerHTML="Difficulty: "+(e==="easy"?"Easy":"Normal")+" &nbsp;(D)"}setHelp(e){this.help.classList.toggle("hidden",!e)}destroy(){this.root.remove()}},Ic=class{root;constructor(e,t,n,s){let r=Math.floor(t.seconds/60),o=String(t.seconds%60).padStart(2,"0"),a=[["Time",r+":"+o,""],["Rigs held",t.rigs+"/6",""],["Ore earned",t.ore.toLocaleString(),"color: var(--ore)"],t.online?["Mode","Online",""]:["Difficulty",t.difficulty==="easy"?"Easy":"Normal",""]],c=t.note??(t.won?"Rival HQ destroyed":"Your HQ was destroyed"),l=t.online?"":'<button class="btn primary" data-a="again">Play again &nbsp;(Enter)</button>';this.root=document.createElement("div"),this.root.className="layer",this.root.innerHTML=`
      <div class="vignette"></div>
      <div class="menu">
        <div class="logo ${t.won?"":"lost"}">${t.won?"VICTORY":"HQ LOST"}</div>
        <div class="sub">${hs(c)}</div>
        <div class="glass stats">${a.map(([u,d,f])=>`<div><div class="lbl">${u}</div><div class="v" style="${f}">${d}</div></div>`).join("")}</div>
        <div class="btns row">
          ${l}
          <button class="btn${t.online?" primary":""}" data-a="title">Title &nbsp;(T)</button>
        </div>
      </div>`,e.appendChild(this.root);let h=this.root.querySelector('[data-a="again"]');h&&(h.onclick=n),this.root.querySelector('[data-a="title"]').onclick=s}destroy(){this.root.remove()}};function He(i,e="",t,n){let s=document.createElement(i);return e&&(s.className=e),n!==void 0&&(s.innerHTML=n),t?.appendChild(s),s}var On=200,xi=150,Uc=class{constructor(e,t,n,s){this.music=s;this.root=He("div","layer",e),He("div","vignette",this.root);let r=He("div","glass top-left",this.root),o=He("div","ore",r);He("i","diamond",o),this.ore=He("span","",o,"0");let a=He("div","grp",r);He("div","lbl",a,"Power cells");let c=He("div","cells",a);for(let v=0;v<10;v++)this.cells.push(He("i","",c));let l=He("div","grp",r);He("div","lbl",l,"Hull"),this.hull=He("div","val",l,"100%");let h=He("div","grp",r);this.rigsLbl=He("div","lbl",h,"Rigs 0/6");let u=He("div","hexes",h);for(let v=0;v<6;v++)this.hexes.push(He("i","",u));let d=He("div","grp",r);He("div","lbl",d,"Status"),this.status=He("div","val",d,"Flying"),this.status.style.minWidth="96px",this.status.style.whiteSpace="nowrap";let f=He("div","glass top-right",this.root),m=He("div","row",f);He("div","lbl",m,"Rival HQ"),this.rivalRigs=He("div","lbl",m,"Rigs 0/6");let x=He("div","hqbar",f);this.hqFill=He("div","",x),this.sound=He("div","glass sound",this.root),this.toast=He("div","glass toast hidden",this.root),this.buy=He("div","glass buy",this.root),this.buyHead=He("div","lbl head",this.buy),this.cardsBox=He("div","cards",this.buy),mn.forEach((v,P)=>{let E=He("div","card",this.cardsBox),A=He("div","pic",E),C=He("img","",A);C.src=n[v],C.alt="",He("div","nm",E,P+1+"&nbsp;&nbsp;"+yt[v].name);let M=He("div","cost",E,'<i class="diamond sm"></i>'+yt[v].cost.toLocaleString());this.cards.push({root:E,cost:M})}),this.buyInfo=He("div","info",this.buy),this.carry=He("div","glass carry hidden",this.root),this.carryTitle=He("div","title",this.carry);let g=He("div","chips",this.carry);Bi.forEach(v=>{let P=He("div","chip",g),E=He("div","nm",P,Tn[v].name),A=He("div","cost",P,'<i class="diamond sm"></i>'+Tn[v].cost.toLocaleString());this.chips.push({root:P,nm:E,cost:A})});let p=He("div","glass minimap",this.root);this.mm=He("canvas","",p);let _=Math.min(2,window.devicePixelRatio||1);this.mm.width=On*_,this.mm.height=xi*_,this.mm.style.width=On+"px",this.mm.style.height=xi+"px",this.mmCtx=this.mm.getContext("2d"),this.mmCtx?.scale(_,_),this.mmBg=j1(t,_),this.dot=K1(),this.pause=He("div","pause hidden",this.root);let y=He("div","glass box",this.pause);this.pauseBox=y,y.innerHTML="<b>PAUSED</b>Esc to resume &nbsp;\xB7&nbsp; Q to quit to title<br>Left click (or J) fire, aim with mouse<br>M sound &nbsp;\xB7&nbsp; N music &nbsp;\xB7&nbsp; F low effects"+Dc(),this.syncVolume=Lc(y,s)}root;ore;cells=[];hull;rigsLbl;hexes=[];status;rivalRigs;hqFill;sound;toast;buy;buyHead;cardsBox;cards=[];buyInfo;carry;carryTitle;chips=[];mm;mmCtx;mmBg;dot;pause;cache=new Map;syncVolume=()=>{};me=0;flip=!1;pauseBox;syncMusic(){this.syncVolume()}setOnlineMenu(){this.pauseBox.innerHTML="<b>MENU</b>The match keeps running. Esc to close &nbsp;\xB7&nbsp; Q to leave the match<br>Left click (or J) fire, aim with mouse<br>M sound &nbsp;\xB7&nbsp; N music &nbsp;\xB7&nbsp; F low effects"+Dc(),this.syncVolume=Lc(this.pauseBox,this.music)}set(e,t,n){this.cache.get(e)!==t&&(this.cache.set(e,t),n())}cls(e,t,n){this.set(t,n,()=>e.className=n)}update(e,t){let{state:n}=e,s=this.me,r=s===0?1:0,o=n.crafts[s],a=n.ore[s];this.set("ore",String(a),()=>this.ore.textContent=a.toLocaleString());let c=Math.max(0,o.power)/Be.maxPower,l=Math.ceil(c*10);this.cells.forEach((M,b)=>this.cls(M,"cell"+b,b<l?c<.25?"low":"on":""));let h=Math.max(0,Math.round(o.hp/Be.hp*100));this.set("hull",String(h),()=>{this.hull.textContent=h+"%",this.hull.style.color=h<30?"var(--bad)":""});let u=uo(n,s),d=uo(n,r);this.set("rigs",u+"/"+d,()=>{this.rigsLbl.textContent="Rigs "+u+"/6",this.rivalRigs.textContent="Rigs "+d+"/6"}),this.hexes.forEach((M,b)=>this.cls(M,"hex"+b,b<u?"b":b>=6-d?"r":""));let f=Jm(n,o),m=o.respawn>0?"Rebuilding "+Math.ceil(o.respawn/20)+"s":f?"Repair paused":o.mode==="fly"?o.carrying!==null?"Hauling":"Flying":"Walker";this.set("status",m,()=>{this.status.textContent=m,this.status.style.color=o.respawn>0?"var(--bad)":f?"var(--ore)":""});let x=n.structures.find(M=>M.kind==="hq"&&M.side===r),g=x?Math.max(0,x.hp)/ir:0;this.set("hq",g.toFixed(3),()=>this.hqFill.style.width=(g*100).toFixed(1)+"%"),this.set("sound",String(t.soundOn)+t.musicOn,()=>this.sound.textContent=(t.soundOn?"Sound on (M)":"Sound off (M)")+"  \xB7  "+(t.musicOn?"Music on (N)":"Music off (N)")),this.set("toast",t.toastOn?t.toast:"",()=>{this.toast.textContent=t.toast,this.toast.classList.toggle("hidden",!t.toastOn)});let p=n.jobs.filter(M=>M.side===s),_=n.units.filter(M=>M.side===s&&M.state==="waiting").length,y=[];p.length&&y.push("Building: "+p.map(M=>yt[M.type].name+" "+Math.ceil(M.ticksLeft/20)+"s").join(", "));let v=ho(n,o);v?y.push("<b>E</b>  pick up "+yt[v.type].name):_&&y.push("Ready to pick up: "+_+" (fly over, E)");let P=o.carrying===null?void 0:n.units.find(M=>M.id===o.carrying),E=t.buyOpen&&!P;this.set("buyHead",E?"open":P?"carry":"closed",()=>{this.buyHead.textContent=E?"Buy units  \xB7  press 1-4  \xB7  B to close":P?"B  Buy units (drop the unit first)":"B  Buy units",this.buyHead.className=E?"lbl head":"head",this.cardsBox.classList.toggle("hidden",!E)}),E&&mn.forEach((M,b)=>this.cls(this.cards[b].root,"card"+b,a>=yt[M].cost?"card":"card poor"));let A=y.join("<br>");this.set("buyInfo",A,()=>{this.buyInfo.innerHTML=A,this.buyInfo.classList.toggle("hidden",!A)}),this.set("carry",P?P.type+(P.order??""):"",()=>{if(this.carry.classList.toggle("hidden",!P),!P)return;let M=io(P.type);Bi.forEach((b,D)=>{let F=this.chips[D],N=M.indexOf(b);F.root.style.display=N<0?"none":"",F.root.style.order=String(N),N>=0&&(F.nm.innerHTML=N+1+"&nbsp;&nbsp;"+Tn[b].name)}),this.carryTitle.textContent="Carrying "+yt[P.type].name+(P.order?"  \xB7  order: "+Tn[P.order].name+"  \xB7  E to drop":"  \xB7  pick an order (1-4), then E to drop")}),P&&Bi.forEach((M,b)=>this.cls(this.chips[b].root,"chip"+b,"chip"+(P.order===M?" sel":"")+(a<Tn[M].cost?" poor":"")));let C=window.innerWidth>1180;this.set("carryPos",String(C)+E,()=>{this.carry.style.bottom=C?"16px":16+this.buy.offsetHeight+12+"px"}),this.set("pause",String(t.paused),()=>{this.pause.classList.toggle("hidden",!t.paused),t.paused&&this.syncVolume()}),this.drawMinimap(e,t)}drawMinimap(e,t){let n=this.mmCtx;if(!n)return;let{state:s,map:r}=e,o=On/(r.w*1e3),a=this.me;n.clearRect(0,0,On,xi),n.save(),this.flip&&(n.translate(On,xi),n.rotate(Math.PI)),n.drawImage(this.mmBg,0,0,On,xi);for(let h of s.units)h.state==="active"&&(n.fillStyle=h.side===a?"#3d8bff":"#ff3b30",n.fillRect(h.x*o-1.5,h.y*o-1.5,3,3));for(let h of s.structures){let u=h.x*o,d=h.y*o,f=h.kind==="hq"?6:4.5,m=h.side===a?"#3d8bff":h.side!==null?"#ff3b30":"#c8c4cf";n.globalCompositeOperation="lighter",n.globalAlpha=.55,n.drawImage(this.dot,u-f*3,d-f*3,f*6,f*6),n.globalAlpha=1,n.globalCompositeOperation="source-over",n.fillStyle="rgba(11,11,18,0.7)",n.beginPath(),n.arc(u,d,f+1.5,0,Math.PI*2),n.fill(),n.fillStyle=m,n.beginPath(),n.arc(u,d,f,0,Math.PI*2),n.fill()}for(let h of s.crafts){if(h.respawn>0)continue;let u=h.x*o,d=h.y*o;n.globalCompositeOperation="lighter",n.drawImage(this.dot,u-9,d-9,18,18),n.globalCompositeOperation="source-over",n.fillStyle=h.side===a?"#ffffff":"#ffb0a8",n.beginPath(),n.arc(u,d,h.side===a?3.2:2.4,0,Math.PI*2),n.fill()}let c=On/r.w,l=t.view;n.save(),n.beginPath(),n.rect(0,0,On,xi),n.clip(),n.strokeStyle="rgba(255,255,255,0.75)",n.lineWidth=1.5,n.beginPath();for(let h=0;h<4;h++)n.lineTo((l[h*2]??0)*c,(l[h*2+1]??0)*c);n.closePath(),n.stroke(),n.restore(),n.restore()}destroy(){this.root.remove()}};function K1(){let i=document.createElement("canvas");i.width=i.height=32;let e=i.getContext("2d");if(e){let t=e.createRadialGradient(16,16,0,16,16,16);t.addColorStop(0,"rgba(255,255,255,0.9)"),t.addColorStop(.4,"rgba(255,255,255,0.3)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,32,32)}return i}function j1(i,e){let t=document.createElement("canvas");t.width=On*e,t.height=xi*e;let n=t.getContext("2d");if(!n)return t;n.scale(e,e),n.fillStyle="#3a2c2a",n.fillRect(0,0,On,xi);let s=On/i.w,r=xi/i.h;for(let o=0;o<i.h;o++)for(let a=0;a<i.w;a++){let c=i.tiles[o*i.w+a];n.fillStyle=c===2?"#7d6456":c===1?"#1f171d":c===3?"#ff5a1f":(a*7+o*13)%5===0?"#45332f":"#40302c",c===3&&(n.shadowColor="#ff5a1f",n.shadowBlur=6),n.fillRect(a*s,o*r,s+.5,r+.5),n.shadowBlur=0}return t}var s0=`
:root {
  --blue: #3d8bff; --blue-hi: #9cc7ff; --red: #ff3b30; --red-hi: #ffa49c; --neutral: #c8c4cf; --ore: #ffcf5a;
  --text: #f6f3ff; --dim: #b9b2d8; --bad: #ff8a7a; --ink: #120f22; --rim: rgba(255,255,255,0.88);
  --font: "SF Pro Rounded", ui-rounded, "Arial Rounded MT Bold", "Avenir Next", system-ui, -apple-system, "Segoe UI", sans-serif;
  --mono: ui-monospace, "SF Mono", Menlo, monospace;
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
/* Chunky rounded panels: white rim, a dark drop "ledge" underneath, and stroked text on top. */
.glass {
  background: linear-gradient(180deg, rgba(58,52,96,0.93), rgba(24,20,44,0.95));
  border: 3px solid var(--rim); border-radius: 18px;
  box-shadow: 0 5px 0 rgba(10,8,24,0.55), 0 10px 26px rgba(0,0,0,0.4), inset 0 2px 0 rgba(255,255,255,0.12);
}
.stroke, .val, .ore, .toast, .card .nm, .chip .nm, .buy .head, .room, .count, .stats .v, .pause .box b, .netov .box b, .carry .title { paint-order: stroke fill; -webkit-text-stroke: 0.16em var(--ink); }
.vignette { position: absolute; inset: 0; background: radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%); }
.hurt { position: fixed; inset: 0; opacity: 0; pointer-events: none; z-index: 40; background: radial-gradient(ellipse at center, rgba(255,40,20,0) 50%, rgba(255,40,20,0.35) 80%, rgba(200,10,0,0.7) 100%); }
.lbl { font-size: 11px; font-weight: 800; letter-spacing: 1.5px; color: #cfc8ff; text-transform: uppercase; }
.val { font-size: 18px; font-weight: 800; }
.top-left { position: absolute; left: 16px; top: 16px; height: 66px; display: flex; align-items: center; gap: 22px; padding: 0 18px 0 14px; }
.top-left .grp { display: flex; flex-direction: column; gap: 6px; }
.ore { display: flex; align-items: center; gap: 10px; font-size: 28px; font-weight: 800; min-width: 104px; }
.diamond { width: 18px; height: 28px; background: linear-gradient(135deg, #fff1c0 0%, var(--ore) 45%, #d99a2a 100%); clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); filter: drop-shadow(0 0 6px rgba(255,207,90,0.9)); }
.diamond.sm { width: 9px; height: 13px; display: inline-block; vertical-align: -1px; margin-right: 5px; filter: drop-shadow(0 0 3px rgba(255,207,90,0.8)); }
.cells { display: flex; gap: 3px; }
.cells i { width: 10px; height: 18px; background: #2a2544; transform: skewX(-24deg); border-radius: 3px; }
.cells i.on { background: #6fe39a; box-shadow: 0 0 8px rgba(111,227,154,0.8); }
.cells i.low { background: #ff6a4a; box-shadow: 0 0 8px rgba(255,106,74,0.9); }
.hexes { display: flex; gap: 5px; }
.hexes i { width: 18px; height: 16px; background: #3c3658; clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); }
.hexes i.b { background: linear-gradient(160deg, var(--blue-hi), var(--blue) 55%, #2a62c0); filter: drop-shadow(0 0 5px rgba(61,139,255,0.9)); }
.hexes i.r { background: linear-gradient(160deg, var(--red-hi), var(--red) 55%, #b8261e); filter: drop-shadow(0 0 5px rgba(255,59,48,0.9)); }
.top-right { position: absolute; right: 16px; top: 16px; width: 290px; height: 66px; padding: 12px 18px; }
.top-right .row { display: flex; justify-content: space-between; }
.hqbar { margin-top: 8px; height: 14px; background: #2a2544; border-radius: 999px; border: 2px solid rgba(255,255,255,0.8); overflow: hidden; }
.hqbar div { height: 100%; background: linear-gradient(90deg, #ff7a5a, var(--red)); box-shadow: 0 0 12px rgba(255,59,48,0.9); transition: width 0.2s; }
.sound { position: absolute; right: 18px; top: 94px; font-size: 12px; font-weight: 700; color: var(--text); padding: 5px 12px; border-radius: 999px; border-width: 2px; }
.toast { position: absolute; left: 50%; top: 94px; transform: translateX(-50%); padding: 9px 26px; font-size: 17px; font-weight: 800; color: #ffd84a; white-space: nowrap; border-radius: 999px; }
.buy { position: absolute; left: 16px; bottom: 16px; padding: 10px 14px; font-size: 14px; line-height: 1.5; }
.buy .head { margin-bottom: 8px; font-weight: 800; }
.cards { display: flex; gap: 8px; }
.card { width: 112px; padding: 4px 8px 8px; border-radius: 14px; background: linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0.03)); border: 2px solid rgba(255,255,255,0.3); box-shadow: 0 3px 0 rgba(10,8,24,0.5); position: relative; }
.card .pic { height: 64px; display: flex; align-items: center; justify-content: center; background: radial-gradient(ellipse at center, rgba(61,139,255,0.35), rgba(61,139,255,0) 70%); }
.card .pic img { width: 96px; height: 67px; }
.card .nm { font-size: 14px; font-weight: 800; margin-top: 2px; white-space: nowrap; }
.card .cost { font-size: 13px; font-weight: 800; color: var(--ore); }
.card.poor { opacity: 0.55; }
.card.poor .cost { color: var(--bad); }
.buy .info { margin-top: 6px; color: var(--text); font-size: 13px; font-weight: 600; }
.carry { position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%); padding: 10px 16px 14px; text-align: center; }
.carry .title { font-size: 15px; font-weight: 800; margin-bottom: 10px; white-space: nowrap; }
.chips { display: flex; gap: 8px; justify-content: center; }
.chip { padding: 6px 14px 7px; border-radius: 14px; background: linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0.03)); border: 2px solid rgba(255,255,255,0.3); box-shadow: 0 3px 0 rgba(10,8,24,0.5); text-align: left; min-width: 82px; }
.chip .nm { font-size: 14px; font-weight: 800; white-space: nowrap; }
.chip .cost { font-size: 12px; font-weight: 800; color: var(--ore); margin-top: 3px; }
.chip.sel { background: linear-gradient(180deg, rgba(90,160,255,0.45), rgba(61,139,255,0.2)); border: 2px solid #fff; box-shadow: 0 3px 0 #1d3f80, 0 0 16px rgba(61,139,255,0.6); }
.chip.poor .cost { color: var(--bad); }
.minimap { position: absolute; right: 16px; bottom: 16px; padding: 12px; }
.minimap canvas { display: block; border-radius: 10px; }
.pause { position: absolute; inset: 0; background: rgba(0,0,0,0.55); display: flex; align-items: center; justify-content: center; pointer-events: auto; }
.pause .box { padding: 28px 44px; text-align: center; font-size: 15px; color: var(--dim); }
.pause .box b { display: block; font-size: 30px; font-weight: 900; color: var(--text); margin-bottom: 14px; letter-spacing: 3px; }
.menu { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; }
/* Tilted logo with a thick white outline and a dark ledge, built from stacked drop shadows. */
.logo { font-family: var(--font); font-style: italic; font-size: clamp(56px, 10vw, 116px); font-weight: 900; letter-spacing: 3px; line-height: 1.05; padding: 0 0.14em; background: linear-gradient(180deg, #fff6d8 0%, #ffd56a 42%, #f29a2e 78%, #d8691a 100%); -webkit-background-clip: text; background-clip: text; color: transparent; transform: rotate(-3deg); filter: drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(0 0.07em 0 var(--ink)) drop-shadow(0 0 24px rgba(255,150,40,0.5)); }
.mark { width: clamp(90px, 11vw, 140px); height: auto; margin-bottom: 6px; filter: drop-shadow(0 0 10px rgba(255,180,70,0.7)); }
.logo.lost { background: linear-gradient(180deg, #ffd8d0 0%, #ff5a46 50%, #a8201a 100%); -webkit-background-clip: text; background-clip: text; filter: drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(0 0.07em 0 var(--ink)) drop-shadow(0 0 24px rgba(255,70,50,0.55)); }
.tagline { font-family: var(--font); font-weight: 800; font-size: 18px; letter-spacing: 3px; text-transform: uppercase; color: #f2ecff; margin: 14px 0 32px; paint-order: stroke fill; -webkit-text-stroke: 0.18em var(--ink); }
.btns { display: flex; flex-direction: column; gap: 12px; pointer-events: auto; }
.btns.row { flex-direction: row; }
/* Pill buttons: white rim, dark ledge, stroked caps; the primary one is a hot gold pill. */
.btn { width: 360px; height: 56px; border-radius: 999px; font: 800 19px var(--font); letter-spacing: 1.5px; text-transform: uppercase; white-space: nowrap; color: var(--text); cursor: pointer; background: linear-gradient(180deg, #5a5196, #2c2752); border: 3px solid var(--rim); box-shadow: 0 5px 0 rgba(10,8,24,0.6), inset 0 2px 0 rgba(255,255,255,0.18); paint-order: stroke fill; -webkit-text-stroke: 0.14em var(--ink); transition: transform 0.08s, filter 0.08s; }
.btns.row .btn { width: auto; min-width: 240px; padding: 0 28px; }
.btn:hover { filter: brightness(1.15); transform: translateY(-1px); }
.btn:active { transform: translateY(3px); box-shadow: 0 2px 0 rgba(10,8,24,0.6), inset 0 2px 0 rgba(255,255,255,0.18); }
.btn.primary { color: #1b1230; -webkit-text-stroke: 0; border: 3px solid #fff; background: linear-gradient(180deg, #ffe56a, #ffb02e 60%, #ff8a1a); box-shadow: 0 5px 0 #9a4a10, 0 0 24px rgba(255,180,60,0.45), inset 0 2px 0 rgba(255,255,255,0.6); }
.btn.primary:active { box-shadow: 0 2px 0 #9a4a10, 0 0 24px rgba(255,180,60,0.45), inset 0 2px 0 rgba(255,255,255,0.6); }
.keys { position: absolute; left: 50%; bottom: 20px; transform: translateX(-50%); padding: 10px 16px; font-size: 12.5px; color: #e2dcf2; white-space: nowrap; max-width: calc(100vw - 32px); overflow: hidden; text-overflow: ellipsis; border-radius: 999px; border-width: 2px; }
.keys span { margin: 0 7px; }
.keys b { color: var(--text); font-weight: 800; margin-right: 5px; }
.help { position: absolute; inset: 0; background: rgba(0,0,0,0.55); display: flex; align-items: center; justify-content: center; pointer-events: auto; }
.help .box { width: min(640px, calc(100vw - 40px)); padding: 24px 28px; }
.help .box { border-radius: 24px; }
.help h3 { margin: 0 0 10px; font-size: 14px; font-weight: 900; letter-spacing: 2px; color: var(--ore); }
.help p { margin: 0 0 18px; font-size: 15px; line-height: 1.6; }
.help .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 20px; margin-bottom: 18px; font-size: 14px; color: #c9c5d2; }
.kbd { display: inline-block; padding: 2px 9px; margin-right: 8px; border-radius: 8px; background: linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08)); border: 2px solid rgba(255,255,255,0.55); box-shadow: 0 2px 0 rgba(10,8,24,0.6); color: var(--text); font-weight: 800; font-size: 13px; }
.help .close { text-align: center; font-size: 13px; color: var(--dim); }
.help p.credits { font-size: 14px; color: #c9c5d2; margin-bottom: 14px; }
.vol { display: flex; align-items: center; justify-content: center; gap: 12px; margin: 4px 0 16px; font-size: 14px; color: #c9c5d2; pointer-events: auto; }
.pause .vol { margin: 16px 0 0; }
.vol span { font-weight: 800; color: var(--text); }
.vol input { width: 180px; accent-color: var(--ore); cursor: pointer; }
.vol em { font-style: normal; min-width: 76px; text-align: left; color: var(--dim); }
.stats { display: flex; gap: 0; padding: 14px 6px; margin-bottom: 26px; }
.stats div { width: 140px; text-align: center; }
.stats .v { font-size: 24px; font-weight: 800; margin-top: 6px; }
.sub { font-size: 20px; font-weight: 700; color: #eee8fa; margin: 18px 0 24px; text-shadow: 0 2px 6px rgba(0,0,0,0.6); }
.logo.small { font-size: clamp(40px, 6vw, 72px); }
.lobby .tagline { max-width: min(720px, calc(100vw - 40px)); text-align: center; }
.lobby .note { margin-top: 22px; font-size: 14px; font-weight: 700; color: #e2dcf2; paint-order: stroke fill; -webkit-text-stroke: 0.22em var(--ink); text-shadow: 0 1px 4px rgba(0,0,0,0.8); text-align: center; max-width: min(620px, calc(100vw - 40px)); }
.lobby .lbl { font-size: 13px; }
.room { font-family: var(--font); font-size: clamp(48px, 8vw, 88px); font-weight: 900; letter-spacing: 6px; color: var(--ore); text-shadow: 0 0.06em 0 var(--ink), 0 0 24px rgba(255,207,90,0.45); margin: 4px 0 18px; }
.linkbox { display: flex; gap: 10px; align-items: center; padding: 10px; pointer-events: auto; border-radius: 999px; }
.linkbox input, .joinrow input { font: 600 16px var(--mono); color: var(--text); background: rgba(10,8,24,0.55); border: 3px solid rgba(255,255,255,0.45); border-radius: 999px; padding: 0 18px; height: 56px; user-select: text; pointer-events: auto; outline: none; }
.linkbox input { width: min(440px, 52vw); }
.linkbox .btn { width: 160px; }
.joinrow { display: flex; gap: 10px; }
.joinrow input { width: 220px; text-transform: uppercase; letter-spacing: 2px; }
.joinrow input:focus, .linkbox input:focus { border-color: #ffd84a; box-shadow: 0 0 14px rgba(255,200,70,0.45); }
.joinrow input.bad { border-color: var(--bad); box-shadow: 0 0 10px rgba(255,106,74,0.5); }
.joinrow .btn { width: 130px; }
.count { font-family: var(--font); font-size: clamp(96px, 16vw, 180px); font-weight: 900; font-style: italic; color: var(--ore); -webkit-text-stroke: 0.08em var(--ink); text-shadow: 0 0.05em 0 var(--ink), 0 0 40px rgba(255,207,90,0.6); line-height: 1.1; transform: rotate(-3deg); }
.errbox { max-width: min(560px, calc(100vw - 40px)); padding: 16px 22px; margin: 22px 0 26px; font-size: 16px; font-weight: 600; line-height: 1.5; text-align: center; }
.dots::after { content: ''; display: inline-block; width: 1.2em; text-align: left; animation: dots 1.2s steps(4) infinite; }
@keyframes dots { 0% { content: ''; } 25% { content: '.'; } 50% { content: '..'; } 75% { content: '...'; } }
.netov { position: absolute; left: 0; right: 0; top: 140px; display: flex; justify-content: center; pointer-events: none; z-index: 30; }
.netov.block { inset: 0; top: 0; align-items: center; background: rgba(0,0,0,0.55); pointer-events: auto; }
.netov .box { padding: 20px 30px; text-align: center; font-size: 15px; color: #d8d4de; max-width: min(620px, calc(100vw - 40px)); pointer-events: auto; }
.netov .box b { display: block; font-size: 24px; font-weight: 900; color: var(--text); margin-bottom: 10px; letter-spacing: 2px; }
.netov .box .btns { margin-top: 16px; justify-content: center; }
.netov .dim { margin-top: 8px; font-size: 13px; color: var(--dim); }
`;var hr={value:1};function r0(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");n&&e(n,i);let s=new Mn(t);return s.colorSpace=mt,s}function Bc(){return r0(64,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.2,"rgba(255,255,255,0.8)"),t.addColorStop(.45,"rgba(255,255,255,0.25)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)})}function o0(){return r0(64,(i,e)=>{let t=e/2;i.filter="blur(2px)",i.fillStyle="rgba(255,255,255,0.9)",i.beginPath();let n=7;for(let s=0;s<n;s++){let r=s/n*Math.PI*2,o=t*(.62+.18*Math.sin(s*2.7+1));i.lineTo(t+Math.cos(r)*o,t+Math.sin(r)*o)}i.closePath(),i.fill(),i.filter="none",i.globalCompositeOperation="destination-out",i.fillStyle="rgba(0,0,0,0.25)",i.beginPath(),i.moveTo(t,t),i.lineTo(t+t*.7,t+t*.2),i.lineTo(t+t*.2,t+t*.7),i.closePath(),i.fill()})}var Q1=`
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
}`,eS=`
uniform sampler2D map;
uniform float uBoost;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  vec4 t = texture2D(map, vUv);
  gl_FragColor = vec4(t.rgb * vTint.rgb * vTint.a * t.a * uBoost, 1.0);
  #include <colorspace_fragment>
}`,tS=`
uniform sampler2D map;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  vec4 t = texture2D(map, vUv);
  float a = t.a * vTint.a;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vTint.rgb * mix(0.8, 1.0, t.r), a);
  #include <colorspace_fragment>
}`,us=class{mesh;cap;geo;aOff;aSize;aRot;aTint;px;vel;age;life;sz;col;phys;live=0;limit;attrs;imm=0;immCap;immData;tmpC=new fe;constructor(e,t,n,s=256){this.cap=e,this.limit=e,this.immCap=s;let r=e+s,o=new _n(1,1);this.geo=new Ni,this.geo.index=o.index,this.geo.setAttribute("position",o.getAttribute("position")),this.geo.setAttribute("uv",o.getAttribute("uv")),this.aOff=new Mt(new Float32Array(r*3),3).setUsage(Et),this.aSize=new Mt(new Float32Array(r),1).setUsage(Et),this.aRot=new Mt(new Float32Array(r),1).setUsage(Et),this.aTint=new Mt(new Float32Array(r*4),4).setUsage(Et),this.geo.setAttribute("offset",this.aOff),this.geo.setAttribute("size",this.aSize),this.geo.setAttribute("rot",this.aRot),this.geo.setAttribute("tint",this.aTint),this.attrs=[this.aOff,this.aSize,this.aRot,this.aTint],this.geo.instanceCount=0;let a=new ut({uniforms:{map:{value:t},uBoost:hr},vertexShader:Q1,fragmentShader:n?eS:tS,transparent:!0,depthWrite:!1,blending:n?bn:Ci});this.mesh=new We(this.geo,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?5:4,this.px=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.age=new Float32Array(e),this.life=new Float32Array(e),this.sz=new Float32Array(e*3),this.col=new Float32Array(e*4),this.phys=new Float32Array(e*2),this.immData=new Float32Array(s*8)}emit(e,t,n,s){if(this.live>=this.limit)return;let r=this.live++;this.px[r*3]=e,this.px[r*3+1]=t,this.px[r*3+2]=n,this.vel[r*3]=s.vx??0,this.vel[r*3+1]=s.vy??0,this.vel[r*3+2]=s.vz??0,this.age[r]=-(s.delay??0),this.life[r]=s.life,this.sz[r*3]=s.s0,this.sz[r*3+1]=s.s1,this.sz[r*3+2]=s.spin??0,this.tmpC.setHex(s.color),this.col[r*4]=this.tmpC.r,this.col[r*4+1]=this.tmpC.g,this.col[r*4+2]=this.tmpC.b,this.col[r*4+3]=s.alpha??1,this.phys[r*2]=s.grav??0,this.phys[r*2+1]=s.drag??0}draw(e,t,n,s,r,o){if(this.imm>=this.immCap)return;let a=this.immData,c=this.imm++*8;this.tmpC.setHex(r),a[c]=e,a[c+1]=t,a[c+2]=n,a[c+3]=s,a[c+4]=this.tmpC.r,a[c+5]=this.tmpC.g,a[c+6]=this.tmpC.b,a[c+7]=o}clear(){this.live=0,this.imm=0}get alive(){return this.live}update(e){let t=0,n=this.aOff.array,s=this.aSize.array,r=this.aRot.array,o=this.aTint.array,a=0;for(let l=0;l<this.live;l++){let h=(this.age[l]??0)+e,u=this.life[l]??1;if(!(h>=u)){if(t!==l&&(this.px.copyWithin(t*3,l*3,l*3+3),this.vel.copyWithin(t*3,l*3,l*3+3),this.sz.copyWithin(t*3,l*3,l*3+3),this.col.copyWithin(t*4,l*4,l*4+4),this.phys.copyWithin(t*2,l*2,l*2+2),this.life[t]=u),this.age[t]=h,h>=0){let d=this.phys[t*2+1]??0,f=d>0?Math.max(0,1-d*e):1,m=(this.vel[t*3]??0)*f,x=(this.vel[t*3+1]??0)*f-(this.phys[t*2]??0)*e,g=(this.vel[t*3+2]??0)*f,p=(this.px[t*3]??0)+m*e,_=(this.px[t*3+1]??0)+x*e,y=(this.px[t*3+2]??0)+g*e;_<.02&&(_=.02,m*=.5,g*=.5,x=0),this.vel[t*3]=m,this.vel[t*3+1]=x,this.vel[t*3+2]=g,this.px[t*3]=p,this.px[t*3+1]=_,this.px[t*3+2]=y;let v=h/u,P=1-(1-v)*(1-v),E=v<.12?.35+v/.12*.65:1-(v-.12)/.88;n[a*3]=p,n[a*3+1]=_,n[a*3+2]=y,s[a]=(this.sz[t*3]??1)+((this.sz[t*3+1]??1)-(this.sz[t*3]??1))*P,r[a]=(this.sz[t*3+2]??0)*h+t,o[a*4]=this.col[t*4]??1,o[a*4+1]=this.col[t*4+1]??1,o[a*4+2]=this.col[t*4+2]??1,o[a*4+3]=(this.col[t*4+3]??1)*E,a++}t++}}this.live=t;let c=this.immData;for(let l=0;l<this.imm;l++){let h=l*8;n[a*3]=c[h]??0,n[a*3+1]=c[h+1]??0,n[a*3+2]=c[h+2]??0,s[a]=c[h+3]??1,r[a]=0,o[a*4]=c[h+4]??1,o[a*4+1]=c[h+5]??1,o[a*4+2]=c[h+6]??1,o[a*4+3]=c[h+7]??1,a++}this.imm=0,this.geo.instanceCount=a;for(let l of this.attrs)l.clearUpdateRanges(),l.addUpdateRange(0,a*l.itemSize),l.needsUpdate=!0}},nS=`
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
}`,iS=`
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
}`,kc=class{constructor(e){this.cap=e;this.geo=new Ni,this.geo.setAttribute("position",new st(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),this.geo.setIndex([0,1,2,0,2,3]),this.aS=new Mt(new Float32Array(e*3),3).setUsage(Et),this.aE=new Mt(new Float32Array(e*3),3).setUsage(Et),this.aW=new Mt(new Float32Array(e),1).setUsage(Et),this.aT=new Mt(new Float32Array(e*4),4).setUsage(Et),this.geo.setAttribute("aStart",this.aS),this.geo.setAttribute("aEnd",this.aE),this.geo.setAttribute("aWidth",this.aW),this.geo.setAttribute("aTint",this.aT),this.attrs=[this.aS,this.aE,this.aW,this.aT],this.geo.instanceCount=0;let t=new ut({uniforms:{uBoost:hr},vertexShader:nS,fragmentShader:iS,transparent:!0,depthWrite:!1,blending:bn,side:Xt});this.mesh=new We(this.geo,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}mesh;geo;aS;aE;aW;aT;attrs;n=0;c=new fe;add(e,t,n,s,r,o,a,c,l){this.c.setHex(c),this.addRGB(e,t,n,s,r,o,a,this.c.r,this.c.g,this.c.b,l)}addRGB(e,t,n,s,r,o,a,c,l,h,u){if(this.n>=this.cap)return;let d=this.n++,f=this.aS.array,m=this.aE.array;f[d*3]=e,f[d*3+1]=t,f[d*3+2]=n,m[d*3]=s,m[d*3+1]=r,m[d*3+2]=o,this.aW.array[d]=a;let x=this.aT.array;x[d*4]=c,x[d*4+1]=l,x[d*4+2]=h,x[d*4+3]=u}flush(){this.geo.instanceCount=this.n;for(let e of this.attrs)e.clearUpdateRanges(),e.addUpdateRange(0,Math.max(1,this.n)*e.itemSize),e.needsUpdate=!0;this.n=0}},sS=`
attribute vec3 aPos;
attribute vec4 aRect;
attribute vec4 aTint;
varying vec4 vTint;
void main() {
  vTint = aTint;
  vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
  mv.xy += aRect.xy + position.xy * aRect.zw;
  gl_Position = projectionMatrix * mv;
}`,rS=`
varying vec4 vTint;
void main() {
  gl_FragColor = vTint;
  #include <colorspace_fragment>
}`,Nc=class{constructor(e){this.cap=e;this.geo=new Ni,this.geo.setAttribute("position",new st(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),this.geo.setIndex([0,1,2,0,2,3]),this.aP=new Mt(new Float32Array(e*3),3).setUsage(Et),this.aR=new Mt(new Float32Array(e*4),4).setUsage(Et),this.aT=new Mt(new Float32Array(e*4),4).setUsage(Et),this.geo.setAttribute("aPos",this.aP),this.geo.setAttribute("aRect",this.aR),this.geo.setAttribute("aTint",this.aT),this.attrs=[this.aP,this.aR,this.aT];let t=new ut({vertexShader:sS,fragmentShader:rS,transparent:!0,depthTest:!1,depthWrite:!1});this.mesh=new We(this.geo,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10}mesh;geo;aP;aR;aT;attrs;n=0;c=new fe;add(e,t,n,s,r,o,a,c,l=1){if(this.n>=this.cap)return;let h=this.n++,u=this.aP.array,d=this.aR.array;u[h*3]=e,u[h*3+1]=t,u[h*3+2]=n,d[h*4]=s,d[h*4+1]=r,d[h*4+2]=o,d[h*4+3]=a,this.c.setHex(c);let f=this.aT.array;f[h*4]=this.c.r,f[h*4+1]=this.c.g,f[h*4+2]=this.c.b,f[h*4+3]=l}bar(e,t,n,s,r,o){this.add(e,t,n,-s/2-.03,-.03,s+.06,.09+.06,723730,.85),this.add(e,t,n,-s/2,0,s*Math.max(0,Math.min(1,r)),.09,o,1)}flush(){this.geo.instanceCount=this.n;for(let e of this.attrs)e.clearUpdateRanges(),e.addUpdateRange(0,Math.max(1,this.n)*e.itemSize),e.needsUpdate=!0;this.n=0}},Fc=class{constructor(e){this.cap=e;this.limit=e,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.a=new Float32Array(e*4),this.c=new Float32Array(e*3)}p;v;a;c;n=0;limit;tmp=new fe;emit(e,t,n,s,r,o,a,c,l,h=.07){if(this.n>=this.limit)return;let u=this.n++;this.p[u*3]=e,this.p[u*3+1]=t,this.p[u*3+2]=n,this.v[u*3]=s,this.v[u*3+1]=r,this.v[u*3+2]=o,this.a[u*4]=0,this.a[u*4+1]=a,this.a[u*4+2]=l,this.a[u*4+3]=h,this.tmp.setHex(c),this.c[u*3]=this.tmp.r,this.c[u*3+1]=this.tmp.g,this.c[u*3+2]=this.tmp.b}burst(e,t,n,s,r,o,a,c,l=.4){for(let h=0;h<s;h++){let u=Math.random()*Math.PI*2,d=r*(.45+Math.random()*.75);this.emit(e,t,n,Math.cos(u)*d,o*(.3+Math.random()),Math.sin(u)*d,l*(.6+Math.random()*.6),a,c)}}clear(){this.n=0}get alive(){return this.n}update(e,t){let n=0,{p:s,v:r,a:o,c:a}=this;for(let c=0;c<this.n;c++){let l=(o[c*4]??0)+e,h=o[c*4+1]??1;if(l>=h)continue;n!==c&&(s.copyWithin(n*3,c*3,c*3+3),r.copyWithin(n*3,c*3,c*3+3),o.copyWithin(n*4,c*4,c*4+4),a.copyWithin(n*3,c*3,c*3+3)),o[n*4]=l;let u=Math.max(0,1-1.6*e),d=(r[n*3]??0)*u,f=(r[n*3+1]??0)*u-11*e,m=(r[n*3+2]??0)*u,x=(s[n*3]??0)+d*e,g=(s[n*3+1]??0)+f*e,p=(s[n*3+2]??0)+m*e,_=o[n*4+2]??0;g<_&&(g=_,f=Math.abs(f)*.3,d*=.55,m*=.55),r[n*3]=d,r[n*3+1]=f,r[n*3+2]=m,s[n*3]=x,s[n*3+1]=g,s[n*3+2]=p;let y=l/h,v=1-y*y,P=.028,E=d*P,A=f*P,C=m*P,M=Math.hypot(E,A,C);if(M<.05){let O=M>1e-4?.05/M:0;E*=O,A*=O,C=M>1e-4?C*O:.05}let b=Math.max(0,1-y*2.2),D=(a[n*3]??1)+(1-(a[n*3]??1))*b,F=(a[n*3+1]??1)+(1-(a[n*3+1]??1))*b,N=(a[n*3+2]??1)+(1-(a[n*3+2]??1))*b;x-=E*.5,g-=A*.5,p-=C*.5,t.addRGB(x-E,g-A,p-C,x+E,g+A,p+C,(o[n*4+3]??.07)*(.6+.4*v),D,F,N,v),n++}this.n=n}},Oc=class{constructor(e,t,n,s=!1){this.cap=e;this.glow=t;this.smoke=n;this.cubes=s;this.limit=e;let r;if(s)r=new Un(1,1,1);else{r=new $n(1,0);let a=r.getAttribute("position");for(let c=0;c<a.count;c++){let l=a.getX(c),h=a.getY(c),u=a.getZ(c),d=.75+.35*Math.abs(Math.sin(l*3.1+h*1.7+u*2.3));a.setXYZ(c,l*d,h*d*.7,u*d)}r.computeVertexNormals()}let o=new Nt({flatShading:!0,roughness:.75,metalness:.2});this.mesh=new kn(r,o,e),this.mesh.setColorAt(0,this.col),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.instanceMatrix.setUsage(Et),this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.r=new Float32Array(e*6),this.s=new Float32Array(e*3),this.a=new Float32Array(e*5),this.cols=new Float32Array(e*3)}mesh;p;v;r;s;a;n=0;limit;m4=new tt;q=new qt;e=new an;pos=new R;sc=new R;col=new fe;cols;emit(e,t,n,s,r,o,a,c,l,h){if(this.n>=this.limit)return;let u=this.n++;this.p[u*3]=e,this.p[u*3+1]=t,this.p[u*3+2]=n,this.v[u*3]=s,this.v[u*3+1]=r,this.v[u*3+2]=o;for(let d=0;d<3;d++)this.r[u*6+d]=Math.random()*6.28,this.r[u*6+3+d]=(Math.random()-.5)*16;if(this.cubes){let d=a*(.8+Math.random()*.4);this.s[u*3]=this.s[u*3+1]=this.s[u*3+2]=d}else this.s[u*3]=a*(.7+Math.random()*.6),this.s[u*3+1]=a*(.6+Math.random()*.5),this.s[u*3+2]=a*(.7+Math.random()*.6);this.a[u*5]=0,this.a[u*5+1]=1.6+Math.random()*1.1,this.a[u*5+2]=l,this.a[u*5+3]=h,this.a[u*5+4]=0,this.col.setHex(c),this.cols[u*3]=this.col.r,this.cols[u*3+1]=this.col.g,this.cols[u*3+2]=this.col.b}clear(){this.n=0,this.mesh.count=0}get alive(){return this.n}update(e){let{p:t,v:n,r:s,s:r,a:o,cols:a}=this,c=0;for(let h=0;h<this.n;h++){let u=(o[h*5]??0)+e,d=o[h*5+1]??1;if(u>=d)continue;c!==h&&(t.copyWithin(c*3,h*3,h*3+3),n.copyWithin(c*3,h*3,h*3+3),s.copyWithin(c*6,h*6,h*6+6),r.copyWithin(c*3,h*3,h*3+3),o.copyWithin(c*5,h*5,h*5+5),a.copyWithin(c*3,h*3,h*3+3)),o[c*5]=u;let f=n[c*3]??0,m=(n[c*3+1]??0)-15*e,x=n[c*3+2]??0,g=(t[c*3]??0)+f*e,p=(t[c*3+1]??0)+m*e,_=(t[c*3+2]??0)+x*e,y=r[c*3+1]??.1,v=(o[c*5+2]??0)+y*.6,P=1;p<v&&(p=v,m<-1.6?(m=-m*.32,f*=.55,x*=.55,P=.5):(m=0,f*=Math.max(0,1-8*e),x*=Math.max(0,1-8*e),P=Math.max(0,1-10*e))),n[c*3]=f,n[c*3+1]=m,n[c*3+2]=x,t[c*3]=g,t[c*3+1]=p,t[c*3+2]=_;for(let M=0;M<3;M++){let b=(s[c*6+3+M]??0)*P;s[c*6+3+M]=b,s[c*6+M]=(s[c*6+M]??0)+b*e}let E=(o[c*5+3]??0)-e;o[c*5+3]=E,E>0&&u-(o[c*5+4]??0)>.045&&(o[c*5+4]=u,this.glow.emit(g,p,_,{life:.35,s0:.32,s1:.06,color:16751162,alpha:.9}),u>.08&&this.smoke.emit(g,p,_,{vy:.4,life:.7,s0:.18,s1:.55,color:2894386,alpha:.55,spin:1}));let A=Math.min(1,(d-u)/.35);this.e.set(s[c*6]??0,s[c*6+1]??0,s[c*6+2]??0),this.q.setFromEuler(this.e),this.pos.set(g,p,_),this.sc.set((r[c*3]??.1)*A,y*A,(r[c*3+2]??.1)*A),this.m4.compose(this.pos,this.q,this.sc),this.mesh.setMatrixAt(c,this.m4);let C=Math.max(0,Math.min(1,E*1.5));this.col.setRGB((a[c*3]??.2)+1.6*C,(a[c*3+1]??.2)+.45*C,a[c*3+2]??.2),this.mesh.setColorAt(c,this.col),c++}this.n=c;let l=this.mesh;l.count=c,l.instanceMatrix.clearUpdateRanges(),l.instanceMatrix.addUpdateRange(0,Math.max(1,c)*16),l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.clearUpdateRanges(),l.instanceColor.addUpdateRange(0,Math.max(1,c)*3),l.instanceColor.needsUpdate=!0)}};var zi=hc,_d=64+zi*48,po=80,zc=2*(zi+1)+1,Md=zc-1;function Sd(i,e){let t=Number.isFinite(e)?Math.max(0,Math.min(zi,Math.round(e))):0;return i*(zi+1)+t}var oS=_d/po,aS=["#3d8bff","#ff3b30"],a0=["#9cc7ff","#ffa49c"],cS="#120f22",lS="#c8c4cf";function c0(i,e,t,n){let r=e+10,o=_d-12,a=po-24,c=a/2;i.fillStyle="rgba(10,8,24,0.55)",i.beginPath(),i.roundRect(6,r+5,o,a,c),i.fill();let l=i.createLinearGradient(0,r,0,r+a);l.addColorStop(0,"rgba(58,52,96,0.95)"),l.addColorStop(1,"rgba(24,20,44,0.96)"),i.fillStyle=l,i.beginPath(),i.roundRect(6,r,o,a,c),i.fill(),i.lineWidth=5,i.strokeStyle="rgba(255,255,255,0.9)",i.stroke();let h=r+a/2;for(let u=0;u<zi;u++){let d=56+u*48,f=15;t!==null&&u<n?(i.fillStyle=aS[t],i.beginPath(),i.arc(d,h,f,0,Math.PI*2),i.fill(),i.lineWidth=5,i.strokeStyle=cS,i.stroke(),i.fillStyle=a0[t],i.beginPath(),i.ellipse(d-2,h-6,7,4,-.3,0,Math.PI*2),i.fill()):(i.fillStyle="rgba(8,6,18,0.7)",i.beginPath(),i.arc(d,h,f-2,0,Math.PI*2),i.fill(),i.lineWidth=4,i.strokeStyle=t===null?lS:a0[t],i.globalAlpha=.8,i.stroke(),i.globalAlpha=1)}}function hS(){let i=document.createElement("canvas");i.width=_d,i.height=po*zc;let e=i.getContext("2d");if(e){for(let n of[0,1])for(let s=0;s<=zi;s++)c0(e,Sd(n,s)*po,n,s);c0(e,Md*po,null,0)}let t=new Mn(i);return t.colorSpace=mt,t.minFilter=li,t}var uS=`
attribute vec3 aPos;
attribute vec4 aRect;
attribute vec2 aCell;
varying vec2 vUv;
varying float vAlpha;
void main() {
  vUv = vec2(position.x, 1.0 - (aCell.x + 1.0 - position.y) / ${zc.toFixed(1)});
  vAlpha = aCell.y;
  vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
  mv.xy += aRect.xy + position.xy * aRect.zw;
  gl_Position = projectionMatrix * mv;
}`,dS=`
uniform sampler2D map;
varying vec2 vUv;
varying float vAlpha;
void main() {
  vec4 c = texture2D(map, vUv);
  gl_FragColor = vec4(c.rgb, c.a * vAlpha);
  #include <colorspace_fragment>
}`,Hc=class{constructor(e){this.cap=e;this.geo=new Ni,this.geo.setAttribute("position",new st(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),this.geo.setIndex([0,1,2,0,2,3]),this.aP=new Mt(new Float32Array(e*3),3).setUsage(Et),this.aR=new Mt(new Float32Array(e*4),4).setUsage(Et),this.aC=new Mt(new Float32Array(e*2),2).setUsage(Et),this.geo.setAttribute("aPos",this.aP),this.geo.setAttribute("aRect",this.aR),this.geo.setAttribute("aCell",this.aC);let t=new ut({uniforms:{map:{value:hS()}},vertexShader:uS,fragmentShader:dS,transparent:!0,depthTest:!1,depthWrite:!1});this.mesh=new We(this.geo,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}mesh;geo;aP;aR;aC;n=0;add(e,t,n,s,r,o,a=1){if(this.n>=this.cap||!Number.isFinite(e+t+n+s+r+a))return;let c=this.n++,l=r*oS,h=this.aP.array;h[c*3]=e,h[c*3+1]=t,h[c*3+2]=n;let u=this.aR.array;u[c*4]=-l/2,u[c*4+1]=s-r/2,u[c*4+2]=l,u[c*4+3]=r;let d=this.aC.array;d[c*2]=Math.max(0,Math.min(zc-1,Math.round(o))),d[c*2+1]=Math.max(0,Math.min(1,a))}flush(){this.geo.instanceCount=this.n;for(let e of[this.aP,this.aR,this.aC])e.clearUpdateRanges(),e.addUpdateRange(0,Math.max(1,this.n)*e.itemSize),e.needsUpdate=!0;this.n=0}};var mo=.065,fS={hull:14209732,hullD:10854291,steel:8159118,steelD:4869209,rubber:2368556,haz:15246138,glass:7329535,lamp:16773570},l0=[[1985184,4033535,10274815],[10099733,16726832,16753820]],pS=[5591646,9407386,13157583],mS=[l0[0],l0[1],pS],gS={glass:.2,lamp:.9,tip:1.4},tn=class{m=new Map;set(e,t,n,s){return this.m.set(`${e},${t},${n}`,s),this}del(e,t,n){return this.m.delete(`${e},${t},${n}`),this}get(e,t,n){return this.m.get(`${e},${t},${n}`)}box(e,t,n,s,r,o,a){for(let c=Math.min(e,s);c<=Math.max(e,s);c++)for(let l=Math.min(t,r);l<=Math.max(t,r);l++)for(let h=Math.min(n,o);h<=Math.max(n,o);h++)this.set(c,l,h,a);return this}boxM(e,t,n,s,r,o,a){return this.box(e,t,n,s,r,o,a),this.box(e,t,-1-n,s,r,-1-o,a)}setM(e,t,n,s){return this.set(e,t,n,s),this.set(e,t,-1-n,s)}delM(e,t,n){return this.del(e,t,n),this.del(e,t,-1-n)}get count(){return this.m.size}};function xS(i,e,t){let n=Math.imul(i+101,374761393)^Math.imul(e+211,668265263)^Math.imul(t+307,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var vS=[{d:[1,0,0],c:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],c:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{d:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{d:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],c:[[1,0,1],[1,1,1],[0,1,1],[0,0,1]]},{d:[0,0,-1],c:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}],yS={T0:[0,0],T1:[1,0],T2:[2,0],tip:[2,1.4],Tg:[2,.55],Tb:[1,.9]};function jn(i,e={}){let t=e.size??mo,[n,s,r]=e.offset??[0,0,0],o=[],a=[],c=[],l=[],h=[],u=new fe;for(let[f,m]of i.m){let[x,g,p]=f.split(",").map(Number),_=yS[m],y=16777215,v=-1,P=0;e.flat!==void 0?y=e.flat:_?(v=_[0],P=_[1]):m==="treadA"?y=2894901:m==="treadB"?y=4013384:(y=fS[m]??16711935,P=gS[m]??0);for(let E of vS){let[A,C,M]=E.d;if(i.get(x+A,g+C,p+M)!==void 0)continue;u.setHex(y),e.flat===void 0&&(u.multiplyScalar(.95+xS(x,g,p)*.08),C===1&&(!i.get(x+1,g,p)||!i.get(x-1,g,p)||!i.get(x,g,p+1)||!i.get(x,g,p-1))&&u.multiplyScalar(1.16),C===0&&!i.get(x,g-1,p)&&u.multiplyScalar(.85));let b=E.c.map(([D,F,N])=>[(x+D+n)*t,(g+F+s)*t,(p+N+r)*t]);for(let D of[0,1,2,0,2,3]){let F=b[D];o.push(F[0],F[1],F[2]),a.push(A,C,M),c.push(u.r,u.g,u.b),l.push(v),h.push(P)}}}let d=new ht;return d.setAttribute("position",new Xe(o,3)),d.setAttribute("normal",new Xe(a,3)),d.setAttribute("color",new Xe(c,3)),d.setAttribute("shade",new Xe(l,1)),d.setAttribute("emit",new Xe(h,1)),d}function go(i={}){let e={value:i.side??0},t={value:mS.flat().map(s=>new fe(s))},n=new $a({vertexColors:!0,gradientMap:bS()});return n.onBeforeCompile=s=>{s.uniforms.uSide=e,s.uniforms.uRamp=t,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += diffuseColor.rgb * vEmit + mix(vec3(1.0, 0.18, 0.1), vec3(1.0, 0.95, 0.9), vFlash) * vFlash * 1.6;`)},n.customProgramCacheKey=()=>i.instanced?"voxteam-i":"voxteam",{material:n,setSide(s){e.value=s}}}var ds=null;function bS(){if(ds)return ds;let i=new Uint8Array([90,90,90,255,170,170,170,255,255,255,255,255]);return ds=new ss(i,3,1,Qt),ds.minFilter=ds.magFilter=Lt,ds.needsUpdate=!0,ds}var bt={WORLD:0,PIXEL:1,FX:2,PROXY:3},h0=new Bt({colorWrite:!1,depthWrite:!1});function vi(i,e,t=!0){let n=new We(i,e);if(n.layers.set(bt.PIXEL),n.castShadow=!1,n.receiveShadow=!0,t){let s=new We(i,h0);s.layers.set(bt.PROXY),s.castShadow=!0,n.add(s)}return n}function u0(i,e,t){let n=new kn(i,e,t);n.layers.set(bt.PIXEL),n.castShadow=!1,n.receiveShadow=!0,n.frustumCulled=!1,n.instanceMatrix.setUsage(Et),n.count=0;let s=new kn(i,h0,t);return s.instanceMatrix=n.instanceMatrix,s.layers.set(bt.PROXY),s.castShadow=!0,s.frustumCulled=!1,s.count=0,{mesh:n,proxy:s}}function Gc(...i){for(let e of i)e.layers.enableAll()}var _S="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",MS=`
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
}`,Vc=class extends pn{constructor(t,n){super();this.scene=t;this.camera=n;this.needsSwap=!1,this.mat=new ut({uniforms:{map:{value:null},depthMap:{value:null},texel:{value:new K},outline:{value:1},outlineColor:{value:this.outlineColor}},vertexShader:_S,fragmentShader:MS,depthTest:!0,depthWrite:!0}),this.quad=new We(new _n(2,2),this.mat),this.quad.frustumCulled=!1,this.qScene.add(this.quad)}factor=2;outline=!0;outlineColor=new fe(.012,.01,.018);rt=null;depthOnly=new Bt({colorWrite:!1});quad;qScene=new Yn;qCam=new Ui(-1,1,1,-1,0,1);mat;target(t,n){let s=Math.max(1,Math.ceil(t/this.factor)),r=Math.max(1,Math.ceil(n/this.factor));return(!this.rt||this.rt.width!==s||this.rt.height!==r)&&(this.rt?.dispose(),this.rt=new At(s,r,{type:Ht,minFilter:Lt,magFilter:Lt,depthBuffer:!0}),this.rt.depthTexture=new Js(s,r),this.rt.depthTexture.minFilter=this.rt.depthTexture.magFilter=Lt),this.rt}render(t,n,s){let{scene:r,camera:o}=this,a=o.layers.mask,c=t.autoClear,l=t.shadowMap.autoUpdate,h=t.getClearColor(new fe),u=t.getClearAlpha(),d=r.background;if(t.autoClear=!0,o.layers.set(bt.WORLD),o.layers.enable(bt.PROXY),t.setRenderTarget(this.renderToScreen?null:s),t.render(r,o),t.shadowMap.autoUpdate=!1,this.factor>1){let f=this.target(s.width,s.height);t.setRenderTarget(f),t.setClearColor(0,0),t.clear(),t.autoClear=!1,r.background=null,o.layers.set(bt.WORLD),r.overrideMaterial=this.depthOnly,t.render(r,o),r.overrideMaterial=null,o.layers.set(bt.PIXEL),t.render(r,o),this.mat.uniforms.map.value=f.texture,this.mat.uniforms.depthMap.value=f.depthTexture,this.mat.uniforms.texel.value.set(1/f.width,1/f.height),this.mat.uniforms.outline.value=this.outline?1:0,t.setRenderTarget(this.renderToScreen?null:s),t.render(this.qScene,this.qCam)}else t.autoClear=!1,r.background=null,o.layers.set(bt.PIXEL),t.render(r,o);o.layers.set(bt.FX),t.render(r,o),r.background=d,o.layers.mask=a,t.autoClear=c,t.shadowMap.autoUpdate=l,t.setClearColor(h,u)}dispose(){this.rt?.dispose(),this.mat.dispose()}};var gt=mo*1.45;function SS(){let i=new tn;i.boxM(-11,0,0,11,2,1,"hull"),i.boxM(-11,0,0,11,0,1,"hullD"),i.boxM(12,0,0,14,2,0,"hull"),i.boxM(12,0,1,13,1,1,"hull"),i.boxM(15,0,0,15,1,0,"hull"),i.boxM(16,1,0,17,1,0,"steel"),i.boxM(-8,3,0,5,3,0,"hull"),i.boxM(-8,3,0,-1,3,0,"T1"),i.boxM(6,3,0,11,3,0,"glass"),i.boxM(7,4,0,10,4,0,"glass"),i.boxM(11,3,0,11,3,0,"T2"),i.boxM(1,0,2,8,2,2,"steelD"),i.boxM(8,1,2,8,1,2,"rubber"),i.boxM(9,1,3,11,1,5,"hull"),i.boxM(9,1,5,9,1,5,"T2");let e=t=>Math.min(15,3+Math.floor((5-t)*.85));for(let t=-10;t<=4;t++){let n=e(t);for(let s=3;s<=n;s++){let r="T1";t===-10&&(r="T0"),(s>e(t+1)||t===4)&&(r="T2"),(s===8||s===9)&&(r=t===-10?"hullD":"hull"),i.setM(t,1,s,r)}}i.boxM(-10,1,15,-7,2,15,"hull"),i.setM(-7,2,15,"tip"),i.boxM(-12,0,0,-6,2,2,"steelD"),i.boxM(-13,0,1,-13,2,2,"rubber");for(let t=3;t<=7;t++){let n=-7-(t-3);i.boxM(-11,t,2,n,t,2,t===7?"T2":"T1")}return i.boxM(-1,-1,0,1,-1,0,"steelD"),i.boxM(0,-2,0,0,-2,0,"haz"),i}function TS(){let i=new tn;i.boxM(-8,7,0,8,11,4,"hull"),i.boxM(-8,7,0,8,7,4,"steelD"),i.boxM(-8,9,5,7,9,5,"T1"),i.boxM(-8,8,5,7,8,5,"hullD"),i.boxM(-8,10,5,7,10,5,"hullD"),i.boxM(9,7,0,11,10,2,"hull"),i.boxM(12,8,0,12,9,1,"hull"),i.boxM(13,8,0,14,8,0,"steel"),i.boxM(9,10,0,11,11,1,"glass"),i.boxM(7,11,0,8,12,1,"glass"),i.boxM(-7,12,0,5,12,3,"steel"),i.boxM(-7,12,0,-3,12,0,"T1");for(let e=12;e<=19;e++){let t=4-Math.floor((e-12)*1.1);for(let n=-8;n<=t;n++){let s="T1";e===12&&(s="T0"),(n===t||e===19)&&(s="T2"),e===15&&(s="hull"),i.setM(n,e,5,s)}}i.setM(-8,20,5,"tip"),i.boxM(-11,8,1,-9,10,3,"steelD"),i.boxM(-12,8,1,-12,10,3,"rubber");for(let e of[-7,3])i.boxM(e,7,5,e+3,9,5,"steelD");return i}function d0(i){let e=new tn,t=s=>i>0?s:-1-s,n=(s,r,o,a,c,l,h)=>{e.box(s,r,t(o),a,c,t(l),h)};return n(-1,-1,0,0,0,1,"steelD"),n(-1,1,2,0,2,4,"steel"),n(-1,0,2,0,0,2,"steel"),n(-1,2,5,0,3,6,"T1"),n(-1,3,5,0,3,5,"T2"),n(-1,-6,6,0,1,7,"steel"),n(-1,-3,7,0,-3,7,"steelD"),n(-2,-8,5,2,-7,8,"rubber"),n(1,-7,6,2,-7,7,"haz"),e}function ES(){let i=new tn;return i.boxM(-3,0,0,2,1,2,"steelD"),i.boxM(-2,2,0,1,2,1,"T1"),i.boxM(-2,2,0,-1,2,0,"T2"),i.boxM(3,1,1,12,1,1,"steel"),i.boxM(13,1,1,13,1,1,"rubber"),i}function wS(){let i=new tn;return i.boxM(-1,-1,0,0,-1,0,"steelD"),i.boxM(-2,-2,1,-2,-3,1,"haz"),i.boxM(1,-2,1,1,-3,1,"haz"),i.boxM(-2,-2,0,1,-2,0,"steelD"),i}function f0(){return{dart:jn(SS(),{size:gt,offset:[0,-1.5,0]}),walker:jn(TS(),{size:gt}),leg:jn(d0(1),{size:gt}),legL:jn(d0(-1),{size:gt}),gun:jn(ES(),{size:gt}),hook:jn(wS(),{size:gt})}}var AS=[[5*gt,6*gt],[-5*gt,6*gt],[5*gt,-6*gt],[-5*gt,-6*gt]];function p0(i,e,t){let s=go({side:i}).material,r=new Pt,o=new Pt;o.add(vi(e.dart,s)),r.add(o);let a=new Pt;a.add(vi(e.walker,s));let c=[];for(let[m,x]of AS){let g=new Pt;g.position.set(m,8*gt,x),g.add(vi(x>0?e.leg:e.legL,s)),a.add(g),c.push(g)}let l=new Pt;l.position.set(0,13*gt,0),l.add(vi(e.gun,s)),a.add(l),a.visible=!1,r.add(a);let h=new We(new pi(.016,.016,1,4),new Bt({color:1710624}));h.layers.set(bt.WORLD),h.visible=!1,r.add(h);let u=new Pt;u.visible=!1;let d=vi(e.hook,s,!1);d.name="hook",u.add(d);for(let m of mn){let x=t(m,s);x.name=m,x.visible=!1,u.add(x)}r.add(u);let f=[[-13*gt,0,1.5*gt],[-13*gt,0,-1.5*gt]];return{group:r,dart:o,walker:a,legs:c,gun:l,cable:h,carry:u,hook:d,material:s,nozzles:f}}var xo=new R;function wn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;xo.copy(e),xo[n]=0,xo.normalize();let l=.5*o/(o+a),h=1-xo.angleTo(i)/c;return Math.sign(xo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Wc=class extends Un{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new R,c=new R,l=new R(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new R,x=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[p+0]=wn(m,c,"z","y",r,n),d[p+1]=1-wn(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),d[p+0]=1-wn(m,c,"z","y",r,n),d[p+1]=1-wn(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),d[p+0]=1-wn(m,c,"x","z",r,e),d[p+1]=wn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),d[p+0]=1-wn(m,c,"x","z",r,e),d[p+1]=1-wn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),d[p+0]=1-wn(m,c,"x","y",r,e),d[p+1]=1-wn(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),d[p+0]=wn(m,c,"x","y",r,e),d[p+1]=1-wn(m,c,"y","x",r,t);break}}};function g0(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ht,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=m0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=m0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function m0(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new st(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var ur=[4033535,16726832],Yc=13157583,RS=16764762,ke={white:15001323,panel:13225172,steel:8225422,dark:4080204,deck:9080473,asphalt:3093050,haz:15906352},CS=["body","team","glow","light","blink"],Xc=new fe,$c=class{parts={body:[],team:[],glow:[],light:[],blink:[]};add(e,t,n=16777215,s=0,r=0,o=0,a=0){let c=t.index?t.toNonIndexed():t;for(let u of Object.keys(c.attributes))u!=="position"&&u!=="normal"&&c.deleteAttribute(u);a&&c.rotateY(a),c.translate(s,r,o),Xc.setHex(n);let l=c.getAttribute("position").count,h=new Float32Array(l*3);for(let u=0;u<l;u++)h[u*3]=Xc.r,h[u*3+1]=Xc.g,h[u*3+2]=Xc.b;return c.setAttribute("color",new st(h,3)),this.parts[e].push(c),this}build(){let e={};for(let t of CS){let n=this.parts[t];if(!n.length)continue;let s=g0(n,!1);s&&(s.computeBoundingSphere(),e[t]=s)}return e}};function Bn(i,e,t=.02){let n=(i-t)/Math.cos(Math.PI/8),s=new Jr;for(let o=0;o<8;o++){let a=Math.PI/8+o*Math.PI/4;o===0?s.moveTo(Math.cos(a)*n,Math.sin(a)*n):s.lineTo(Math.cos(a)*n,Math.sin(a)*n)}s.closePath();let r=new Wa(s,{depth:Math.max(.001,e-2*t),bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelSegments:1,curveSegments:1});return r.rotateX(-Math.PI/2),r.translate(0,t,0),r}function Hn(i,e,t,n=.03){return new Wc(i,e,t,2,Math.min(n,i/2-.001,e/2-.001,t/2-.001))}function wt(i,e,t){return new Un(i,e,t)}function Yt(i,e,t=16,n=i){return new pi(n,i,e,t).translate(0,e/2,0)}function vo(i,e,t,n=6){let s=new R().subVectors(e,i),r=new pi(t,t,s.length(),n);r.applyQuaternion(new qt().setFromUnitVectors(new R(0,1,0),s.normalize()));let o=i.clone().add(e).multiplyScalar(.5);return r.translate(o.x,o.y,o.z),r}function Zc(i,e){let t=new Yr(i.map(n=>new R(...n)),!1,"catmullrom",.2);return new qa(t,16,e,8,!1)}function PS(i,e){let t=[new K(0,0),new K(i*.92,0),new K(i,.04)];t.push(new K(i,e-i*.6));for(let n=1;n<=6;n++){let s=n/6*(Math.PI/2);t.push(new K(Math.cos(s)*i,e-i*.6+Math.sin(s)*i*.6))}return new Zr(t,20)}var x0=null,v0=null,y0=new Map,Td=null,T0=[];function Ed(i,e){return T0.push([i,e]),Td&&(i.envMap=Td,i.envMapIntensity=e),i}function E0(i){Td=i;for(let[e,t]of T0)e.envMap=i,e.envMapIntensity=t,e.needsUpdate=!0}function w0(){return x0??=Ed(new Nt({vertexColors:!0,roughness:.42,metalness:.3}),.55),x0}function IS(){return v0??=Ed(new Nt({color:1054752,emissive:10476799,emissiveIntensity:1.15,roughness:.08,metalness:.6}),1.3),v0}function qc(i){let e=y0.get(i);if(!e){let t=i===2?9277852:ur[i],n=i===2?Yc:ur[i];e={team:Ed(new Nt({color:t,roughness:.3,metalness:.4}),.8),glow:new Nt({color:0,emissive:n,emissiveIntensity:i===2?.55:1.5,roughness:.4})},y0.set(i,e)}return e}function A0(i){return new Nt({color:0,emissive:i,emissiveIntensity:3,roughness:.4})}function R0(i,e,t=!0){if(!i)return null;let n=new We(i,e);return n.castShadow=t,n.receiveShadow=!0,n.layers.set(bt.WORLD),n}var yo=null;function DS(){if(yo)return yo;let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");if(e){let t=e.createRadialGradient(64,64,30,64,64,64);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.62,"rgba(255,255,255,0.08)"),t.addColorStop(.78,"rgba(255,255,255,0.75)"),t.addColorStop(.86,"rgba(255,255,255,0.3)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)}return yo=new Mn(i),yo.colorSpace=mt,yo}function C0(i,e,t,n){let s=new Bt({color:Yc,side:Xt}),r=new We(new js(e,t,64),s);r.rotation.x=-Math.PI/2,r.position.y=.06,i.add(r);let o=new Bt({map:DS(),color:Yc,transparent:!0,depthWrite:!1,blending:bn,opacity:.9}),a=new We(new _n(n,n),o);return a.rotation.x=-Math.PI/2,a.position.y=.08,a.renderOrder=2,i.add(a),{ring:s,halo:o}}function LS(i){let t=document.createElement("canvas");t.width=t.height=512;let n=t.getContext("2d");if(n){let o=i===0?"#5aa2ff":"#ff5a4e";n.lineCap="butt",n.strokeStyle="rgba(235,238,245,0.95)",n.lineWidth=9,n.beginPath(),n.arc(256,256,236,0,Math.PI*2),n.stroke(),n.strokeStyle="#f2b630",n.lineWidth=14,n.setLineDash([26,18]),n.beginPath(),n.arc(256,256,212,0,Math.PI*2),n.stroke(),n.setLineDash([]),n.strokeStyle=o,n.lineWidth=12,n.beginPath(),n.arc(256,256,150,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(235,238,245,0.95)";for(let a=0;a<4;a++)n.save(),n.translate(256,256),n.rotate(Math.PI/4+a*Math.PI/2),n.fillRect(166,-22,14,44),n.fillRect(166,-5,32,10),n.restore();n.fillStyle="rgba(235,238,245,0.7)",n.fillRect(216,252,80,8),n.fillRect(252,216,8,80)}let s=new Mn(t);return s.colorSpace=mt,s.anisotropy=8,s}function US(){let i=new $c;i.add("body",Bn(2.3,.14,.035),ke.dark),i.add("body",Bn(2.16,.025,.008),ke.deck,0,.135,0),i.add("glow",Bn(2.33,.03,.006),16777215,0,.085,0);for(let o of[-1.5,1.5])i.add("body",wt(.012,.006,3.6),ke.steel,o,.162,0),i.add("body",wt(3.6,.006,.012),ke.steel,0,.162,o);for(let[o,a]of[[-1.55,1.25],[1.55,1.25]])i.add("body",Yt(.025,.42,6),ke.steel,o,.16,a),i.add("body",Hn(.12,.05,.08,.015),ke.dark,o,.6,a),i.add("glow",wt(.1,.012,.06),16777215,o,.57,a);i.add("body",Yt(1.08,.04,40),ke.asphalt,0,.15,0);for(let o=0;o<12;o++){let a=o/12*Math.PI*2;i.add("glow",Yt(.03,.025,8),16777215,Math.cos(a)*1.15,.155,Math.sin(a)*1.15)}let e=-.15,t=-1.6;i.add("body",Hn(3,.82,.86,.06),ke.white,e,.16+.41,t),i.add("team",Hn(3.04,.07,.9,.025),16777215,e,.98,t),i.add("glow",wt(3,.025,.012),16777215,e,.2,t+.437),i.add("body",Hn(2.1,.32,.62,.05),ke.panel,e-.35,1.17,t-.06),i.add("team",wt(2.12,.035,.012),16777215,e-.35,1.26,t+.255);for(let o of[-1.05,-.35,.35])i.add("body",wt(.012,.7,.01),ke.steel,e+o,.58,t+.433);i.add("light",wt(2.6,.1,.02),16777215,e-.05,.8,t+.432);for(let o of[-1.2,-.85,-.5,-.15])i.add("light",wt(.24,.13,.02),16777215,e+o,.47,t+.432);i.add("light",wt(1.7,.07,.02),16777215,e-.35,1.17,t+.25),i.add("body",wt(.86,.56,.02),ke.haz,e+.85,.44,t+.432),i.add("body",wt(.74,.5,.03),ke.dark,e+.85,.42,t+.437);for(let o=0;o<4;o++)i.add("body",wt(.72,.012,.035),ke.steel,e+.85,.24+o*.12,t+.44);for(let o=0;o<3;o++){i.add("body",Hn(.2,.07,.24,.02),ke.steel,e+.75+o*.27,1.05,t-.2);for(let a=0;a<4;a++)i.add("body",wt(.16,.012,.02),ke.dark,e+.75+o*.27,1.095,t-.29+a*.06)}let n=new Qs(.2,18,8,0,Math.PI*2,0,Math.PI/2.6);n.rotateX(Math.PI*.85),i.add("body",n,ke.white,e+.95,1.33,t+.12),i.add("body",Yt(.025,.2,8),ke.steel,e+.95,1.05,t+.12),i.add("body",Yt(.012,.6,6),ke.steel,e-1.25,1,t-.25),i.add("body",Yt(.012,.42,6),ke.steel,e-1.12,1,t-.3);let s=-1.78,r=-.95;i.add("body",Bn(.34,1.5,.025),ke.white,s,.15,r),i.add("team",Bn(.355,.06,.01),16777215,s,.62,r),i.add("light",Bn(.36,.2,.012),16777215,s,1.42,r),i.add("body",Bn(.4,.08,.02),ke.panel,s,1.62,r),i.add("team",Bn(.41,.03,.008),16777215,s,1.66,r),i.add("body",Yt(.04,.12,8),ke.dark,s,1.7,r),i.add("body",Yt(.022,.75,6,.012),ke.steel,s,1.82,r);for(let o of[2,2.2,2.38])i.add("body",wt(.16-(o-2)*.2,.012,.012),ke.steel,s,o,r);i.add("blink",new Qs(.05,10,8),16777215,s,2.6,r);for(let[o,a]of[[1.78,-.62],[1.78,.1]])i.add("body",PS(.24,.62),ke.white,o,.15,a),i.add("team",Yt(.247,.06,20),16777215,o,.5,a),i.add("body",Yt(.27,.05,20),ke.dark,o,.15,a);i.add("body",Zc([[1.78,.3,-.62],[1.6,.3,-1],[1.36,.36,-1.25]],.035),ke.steel),i.add("body",Zc([[1.78,.25,.1],[1.55,.22,-.25],[1.55,.25,-.8],[1.36,.3,-1.25]],.03),ke.steel),i.add("body",Hn(.5,.36,.56,.04),ke.panel,-1.7,.15+.18,.45),i.add("team",wt(.52,.04,.58),16777215,-1.7,.42,.45);for(let o=0;o<5;o++)i.add("body",wt(.012,.22,.02),ke.dark,-1.84+o*.07,.31,.735);for(let o of[-.5,.5])i.add("body",Yt(.045,.16,10),ke.haz,o,.15,1.55),i.add("glow",Yt(.046,.03,10),16777215,o,.31,1.55);return i}var kS=new R(-1.78,2.62,-.95),b0=null,_0=[];function P0(i){b0??=US().build();let e=qc(i),t=new Pt,n=A0(i===0?10274815:16753820);for(let[o,a]of[["body",w0()],["team",e.team],["glow",e.glow],["light",IS()],["blink",n]]){let c=R0(b0[o],a,o==="body"||o==="team");c&&t.add(c)}_0[i]??=LS(i);let s=new We(new za(1.08,48).rotateX(-Math.PI/2),new Nt({map:_0[i],transparent:!0,roughness:.7,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));s.position.y=.192,s.receiveShadow=!0,s.renderOrder=1,t.add(s);let r=C0(t,2.62,2.78,6);return r.ring.color.setHex(ur[i]),r.halo.color.setHex(ur[i]),{group:t,beacon:kS.clone(),update(o){n.emissiveIntensity=o*.9%1<.14?5:.35}}}function NS(){let i=new $c;i.add("body",Bn(1.25,.12,.03),ke.dark),i.add("body",Bn(1.13,.022,.007),ke.deck,0,.115,0),i.add("glow",Bn(1.275,.026,.006),16777215,0,.07,0),i.add("body",Hn(.95,.4,.78,.06),ke.white,0,.135+.2,0),i.add("team",Hn(.97,.06,.8,.025),16777215,0,.55,0),i.add("glow",wt(.7,.035,.012),16777215,0,.42,.392),i.add("body",wt(.3,.24,.02),ke.dark,-.22,.27,.393),i.add("body",wt(.012,.36,.01),ke.steel,.12,.33,.393);let e=.58,t=2.6,n=.36,s=.11,r=(h,u,d)=>{let f=(d-e)/(t-e),m=n+(s-n)*f;return new R(h*m,d,u*m)},o=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[h,u]of o)i.add("body",vo(r(h,u,e),r(h,u,t),.03,6),ke.steel);let a=[.95,1.4,1.85,2.3];for(let h of a)for(let u=0;u<4;u++){let[d,f]=o[u],[m,x]=o[(u+1)%4];i.add("body",vo(r(d,f,h),r(m,x,h),.016,4),ke.steel)}let c=[e,...a];for(let h=0;h+1<c.length;h++){let u=c[h],d=c[h+1];for(let f=0;f<4;f++){let[m,x]=o[f],[g,p]=o[(f+1)%4];i.add("body",vo(r(m,x,u),r(g,p,d),.011,4),ke.steel)}}i.add("team",wt(.34,.26,.012),16777215,0,1.17,r(1,1,1.17).z+.01),i.add("team",wt(.012,.26,.34),16777215,r(1,1,1.17).x+.01,1.17,0),i.add("body",Yt(.045,2.05,10),ke.panel,0,.58,0);for(let h of[.85,1.6,2.2])i.add("body",Yt(.06,.05,10),ke.haz,0,h,0);i.add("body",Hn(.34,.12,.34,.03),ke.dark,0,2.66,0),i.add("team",Hn(.36,.04,.36,.012),16777215,0,2.74,0);for(let[h,u]of o)i.add("blink",new Qs(.03,8,6),16777215,h*.16,2.79,u*.16);i.add("body",vo(new R(-.15,2.2,0),new R(-.85,2.05,0),.025,6),ke.haz),i.add("body",vo(new R(-.85,2.05,0),new R(-.85,1.6,0),.006,4),ke.dark),i.add("body",Hn(.08,.1,.08,.02),ke.dark,-.85,1.56,0);let l=new Ha(.17,.5,6,16).rotateX(Math.PI/2);i.add("body",l,ke.white,.82,.33,.05),i.add("team",new pi(.175,.175,.06,16).rotateX(Math.PI/2),16777215,.82,.33,.05);for(let h of[-.18,.28])i.add("body",wt(.26,.16,.05),ke.dark,.82,.2,h);return i.add("body",Zc([[.82,.48,-.25],[.7,.62,-.32],[.48,.5,-.3]],.03),ke.steel),i.add("body",Zc([[.65,.25,.3],[.55,.22,.42],[.3,.2,.42]],.025),ke.steel),i.add("body",Yt(.22,.3,8,.28),ke.dark,-.78,.13,-.25),i.add("body",Yt(.285,.04,8),ke.haz,-.78,.43,-.25),i}var FS=2.95,M0=null,S0=null;function I0(){M0??=NS().build(),S0??=A0(16730682);let i=S0,e=new Pt,t=(l,h)=>{let u=R0(M0?.[l],h,l==="body"||l==="team");return u&&e.add(u),u};t("body",w0());let n=t("team",qc(2).team),s=t("glow",qc(2).glow);t("blink",i);let r=new We(new Xa(.22,0),new Nt({color:0,emissive:RS,emissiveIntensity:2.2,flatShading:!0,roughness:1}));r.position.y=FS,r.scale.set(1,1.5,1),e.add(r);let o=C0(e,1.55,1.68,4.3),a=[[],[]],c=new $n(.1,0);for(let l of[0,1]){let h=new Nt({color:0,emissive:ur[l],emissiveIntensity:2,flatShading:!0});for(let u=0;u<4;u++){let d=Math.PI/2+(l===0?1:-1)*(.35+u*.22),f=new We(c,h);f.position.set(Math.cos(d)*1.95,.22,Math.sin(d)*1.95),f.visible=!1,e.add(f),a[l]?.push(f)}}return{group:e,crystal:r,ring:o.ring,halo:o.halo,pips:a,setSide(l){let h=qc(l===null?2:l);n&&(n.material=h.team),s&&(s.material=h.glow);let u=l===null?Yc:ur[l];o.ring.color.setHex(u),o.halo.color.setHex(u)},update(l){i.emissiveIntensity=l*.7%1<.5?2.6:.25}}}function D0(i,e,t,n,s){i.box(e-1,0,t,e+1,2,n,"rubber"),i.del(e-1,0,t).del(e+1,0,t).del(e-1,2,t).del(e+1,2,t),i.del(e-1,0,n).del(e+1,0,n).del(e-1,2,n).del(e+1,2,n),i.set(e,1,s,"steel")}function wd(i,e,t,n){D0(i,e,t,n,n),D0(i,e,-1-t,-1-n,-1-n)}function OS(){let i=new tn;i.box(-2,0,-1,1,1,0,"steel"),i.box(-1,0,-2,0,1,1,"steel"),i.box(-2,2,-1,1,2,0,"T1"),i.box(-1,2,-2,0,2,1,"T1"),i.box(0,2,-1,0,2,0,"T2"),i.box(2,1,-1,2,1,0,"glass"),i.box(2,0,-1,2,0,0,"steelD"),i.box(-3,0,-1,-3,2,0,"hullD"),i.set(-3,3,-1,"lamp");for(let[e,t]of[[2,2],[-3,2]])i.boxM(e-1,2,t-1,e+1,2,t+1,"steelD"),i.delM(e,2,t),i.setM(e,1,t,"hull");return i.boxM(1,1,1,1,1,1,"steelD"),i.boxM(-2,1,1,-2,1,1,"steelD"),i.box(3,-1,-1,3,0,0,"haz"),i.box(4,-1,-1,4,-1,0,"haz"),i.set(4,0,-1,"haz"),i.set(5,-1,-1,"steel"),i.box(-1,-1,-1,0,-1,0,"steelD"),{body:i,hover:.42}}function BS(){let i=new tn;wd(i,3,3,4),wd(i,-3,3,4),i.boxM(-5,1,0,5,1,2,"steelD"),i.boxM(2,2,0,5,2,2,"T1"),i.boxM(3,3,0,4,3,1,"T1"),i.boxM(5,3,0,5,3,0,"T2"),i.boxM(6,1,0,6,1,2,"steel"),i.setM(6,2,2,"lamp"),i.boxM(2,3,2,4,3,3,"T0"),i.boxM(-2,2,0,1,2,2,"steelD"),i.box(-1,3,-1,-1,3,0,"T0"),i.box(-1,4,-1,-1,4,0,"hull"),i.box(0,4,-1,0,4,0,"glass");for(let e of[1,-2])i.boxM(e,3,2,e,4,2,"steel");return i.boxM(-2,5,2,1,5,2,"hull"),i.boxM(1,5,0,1,5,2,"hull"),i.boxM(-2,5,0,-2,5,2,"hull"),i.boxM(2,5,0,3,5,0,"steelD"),i.boxM(-5,2,0,-3,3,1,"steelD"),i.boxM(-4,4,0,-3,4,0,"steel"),i.boxM(-6,3,1,-6,3,1,"rubber"),i.boxM(-5,2,2,-3,2,2,"T0"),i.box(-4,3,-3,-4,9,-3,"steel"),i.set(-4,10,-3,"tip"),{body:i,hover:0}}function HS(){let i=new tn;for(let t=-8;t<=7;t++)for(let n=0;n<=3;n++)for(let s=4;s<=6;s++)(t===-8||t===7)&&(n===0||n===3)||i.setM(t,n,s,(t+n)%2?"treadA":"treadB");for(let t of[-6,-3,0,3,6])i.setM(t,1,6,"steel");i.boxM(-7,1,0,6,3,3,"steelD"),i.boxM(-8,4,0,4,4,6,"hull"),i.boxM(5,3,0,6,3,3,"hull"),i.boxM(7,2,0,7,2,2,"hullD"),i.boxM(5,4,4,6,4,6,"hullD"),i.boxM(-8,4,6,4,4,6,"T1"),i.boxM(-8,4,5,-7,4,5,"T1"),i.setM(5,3,2,"haz").setM(6,3,1,"haz"),i.setM(6,3,3,"lamp"),i.boxM(-8,5,0,-5,5,3,"steel");for(let t=-8;t<=-5;t+=2)i.boxM(t,5,0,t,5,2,"steelD");i.boxM(-7,5,5,-6,6,5,"steelD"),i.boxM(-3,5,4,-1,5,5,"hullD"),i.boxM(1,5,5,3,5,5,"steelD");let e=new tn;return e.boxM(-4,0,0,2,2,3,"hull"),e.delM(-4,2,3).delM(2,2,3),e.boxM(3,0,0,3,1,2,"hullD"),e.boxM(-3,3,0,1,3,2,"T1"),e.boxM(-3,3,0,-2,3,0,"T2"),e.box(-1,3,-3,0,4,-3,"steelD"),e.set(0,4,-3,"glass"),e.boxM(4,1,0,11,1,0,"steelD"),e.boxM(4,2,0,6,2,0,"steel"),e.boxM(12,0,0,13,2,1,"rubber"),e.boxM(12,1,0,13,1,0,"steelD"),e.box(-4,3,2,-4,7,2,"steel"),e.set(-4,8,2,"tip"),{body:i,top:e,topAt:[-1,5,0],hover:0}}function zS(){let i=new tn;for(let t of[4,-2,-5])wd(i,t,3,4);i.boxM(-7,1,0,7,1,2,"steelD"),i.boxM(3,2,0,7,4,2,"T1"),i.boxM(3,4,2,7,4,2,"T0"),i.boxM(4,5,0,6,5,2,"hull"),i.boxM(7,4,0,7,4,1,"glass"),i.boxM(6,5,0,6,5,1,"T2"),i.boxM(8,1,0,8,1,2,"steel"),i.setM(8,2,2,"lamp"),i.boxM(3,2,3,6,3,3,"T0"),i.boxM(-7,2,0,2,2,3,"steel"),i.boxM(-7,3,3,2,3,3,"hullD"),i.boxM(-7,3,3,-6,3,3,"T1");for(let t of[1,-7])i.boxM(t,2,4,t,2,5,"haz"),i.boxM(t,0,5,t,1,5,"steelD");i.box(-6,3,-2,-6,6,-2,"steel"),i.box(-7,7,-3,-5,7,-1,"hull"),i.box(-8,8,-3,-8,8,-1,"hull"),i.box(-6,8,-4,-6,8,-4,"hull"),i.box(-6,8,0,-6,8,0,"hull"),i.set(-6,8,-2,"lamp");let e=new tn;e.boxM(-2,0,0,1,0,2,"steelD"),e.boxM(-2,1,0,1,2,1,"T1"),e.boxM(-1,3,0,0,3,0,"T2"),e.boxM(-2,1,2,0,3,2,"T1"),e.boxM(-2,3,2,0,3,2,"T2"),e.boxM(-1,1,3,0,2,3,"T0");for(let t=0;t<=6;t++)e.setM(1+t,3+t,2,"steel"),e.setM(t,3+t,2,t<3?"hull":"steel");return e.setM(7,10,2,"steelD"),e.setM(8,10,2,"steelD"),e.setM(8,11,2,"rubber"),{body:i,top:e,topAt:[-2,3,0],hover:0}}function VS(){return{drone:OS(),scout:BS(),crawler:HS(),flak:zS()}}function L0(){let i=VS(),e={},t={drone:0,scout:0,crawler:0,flak:0},n={drone:0,scout:0,crawler:0,flak:0},s={};for(let r of["drone","scout","crawler","flak"]){let o=i[r],a=o.topAt?[-o.topAt[0],0,-o.topAt[2]]:[0,0,0];e[r]=jn(o.body,{offset:a}),n[r]=o.hover,o.top&&o.topAt&&(r==="crawler"||r==="flak")&&(s[r]=jn(o.top),t[r]=o.topAt[1]*mo)}return{body:e,top:s,topY:t,hover:n}}function Ad(i,e,t){let n=new Pt;if(n.add(vi(i.body[e],t)),e==="crawler"||e==="flak"){let s=vi(i.top[e],t);s.position.y=i.topY[e],s.name="top",n.add(s)}return n}var fs=[4033535,16726832],bo=[10274815,16753820],Rd=16764762,Jc=1.45;function Cd(){return{...L0(),craft:f0()}}function k0(){return go({instanced:!0}).material}var U0=[];function GS(i){return U0[i]??=go({side:i}),U0[i].material}function N0(i,e,t){let n=Ad(i,e,GS(t));return n.scale.setScalar(Jc),n}function _o(i,e){return p0(i,e.craft,(t,n)=>{let s=Ad(e,t,n);return s.scale.setScalar(Jc*.9),s})}var Kc=P0,F0=I0;function O0(){let i=new $n(1,1),e=i.getAttribute("position"),t=new R;for(let n=0;n<e.count;n++){t.fromBufferAttribute(e,n);let s=1+.04*Math.sin(t.x*7+t.y*3)+.03*Math.cos(t.z*9);e.setXYZ(n,t.x*s,t.y*s,t.z*s)}return i.computeVertexNormals(),i}var Pd=new R(-.6,.12,-.8).normalize(),H0=4860470,z0=3810864,B0=null,jc=null;function V0(i){if(jc)return jc;let e=new Zs(i),t=G0(256,128,.45,2.2);return jc=e.fromEquirectangular(t).texture,t.dispose(),e.dispose(),jc}function Qc(){return B0??=G0(1024,512,1,1),B0}function G0(i,e,t,n){let s=new Uint16Array(i*e*4),r=(y,v=1)=>new fe(y).multiplyScalar(v),o=r(460314),a=r(2758720),c=r(10508366),l=r(5910584),h=r(1708056),u=r(16751184),d=r(16773328),f=Pd.x,m=Pd.y,x=Pd.z,g=new fe,p=wm.toHalfFloat;for(let y=0;y<e;y++){let v=((y+.5)/e-.5)*Math.PI,P=Math.sin(v),E=Math.cos(v),A=P*t;if(A>=0)A<.28?g.copy(c).lerp(a,Math.pow(A/.28,.8)):g.copy(a).lerp(o,Math.pow((A-.28)/.72,.6));else{let D=Math.min(1,-A/.4);g.copy(l).lerp(h,D*D*(3-2*D))}g.multiplyScalar(n);let C=g.r,M=g.g,b=g.b;for(let D=0;D<i;D++){let F=((D+.5)/i-.5)*Math.PI*2,N=Math.max(0,E*Math.cos(F)*f+P*m+E*Math.sin(F)*x),O=Math.pow(N,2400)*12,q=Math.pow(N,160)*.3,z=Math.pow(N,8)*.32*n*Math.exp(-Math.abs(A)*5),ee=(D+y*i)*4;s[ee]=p(C+O*d.r+(q+z)*u.r),s[ee+1]=p(M+O*d.g+(q+z)*u.g),s[ee+2]=p(b+O*d.b+(q+z)*u.b),s[ee+3]=p(1)}}let _=new ss(s,i,e,Qt,Ht);return _.mapping=Fr,_.colorSpace=Fi,_.magFilter=fn,_.minFilter=fn,_.generateMipmaps=!1,_.needsUpdate=!0,_}var W0={name:"GradeShader",uniforms:{tDiffuse:{value:null},saturation:{value:1.3},contrast:{value:1.14},shadowTint:{value:new R(.88,.95,1.16)},highTint:{value:new R(1.1,1.02,.88)},vignette:{value:.4}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float saturation, contrast, vignette;
    uniform vec3 shadowTint, highTint;
    varying vec2 vUv;
    void main() {
      vec3 c = max(texture2D(tDiffuse, vUv).rgb, 0.0);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = max(mix(vec3(l), c, saturation), 0.0);
      // Contrast around mid-grey, in linear light.
      c = 0.18 * pow(c / 0.18, vec3(contrast));
      // Split tone: cool in the shadows, warm in the highlights.
      c *= mix(shadowTint, highTint, smoothstep(0.02, 0.6, l));
      // Vignette: 0 in the middle, 1 in the corners.
      float r = clamp(length(vUv - 0.5) * 1.414, 0.0, 1.0);
      c *= 1.0 - vignette * pow(r, 2.2);
      gl_FragColor = vec4(min(c, vec3(64.0)), 1.0);
    }`};var X0=55*Math.PI/180,q0=4.1,Y0=33,ps=2.4,Id=1.6,$0=13*gt,Z0=1.5*gt,WS=["drone","scout","crawler","flak"],J0=.2,tl=class{constructor(e,t){this.terrain=e;this.geos=t;this.scene.background=Qc(),this.scene.fog=new Ks(z0,34,100),this.camera=new Ct(36,16/9,1,200);let n=new ki(12897535,2893364,.7);this.scene.add(n),this.sun=new Zn(16773598,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let s=this.sun.shadow.camera;s.left=-28,s.right=28,s.top=24,s.bottom=-24,s.near=1,s.far=90,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target),this.flash=new Ka(16751168,0,12,1.6),this.scene.add(this.flash),Gc(n,this.sun,this.flash);let r=k0(),o=(l,h)=>{let u=l.clone();u.setAttribute("aFlash",new Mt(new Float32Array(h),1).setUsage(Et)),u.setAttribute("iSide",new Mt(new Float32Array(h),1).setUsage(Et));let{mesh:d,proxy:f}=u0(u,r,h);return eg.set(d,f),this.scene.add(d,f),d};this.body={drone:o(t.body.drone,300),scout:o(t.body.scout,160),crawler:o(t.body.crawler,160),flak:o(t.body.flak,160)},this.tops={crawler:o(t.top.crawler,160),flak:o(t.top.flak,160)};let a=new Bt({transparent:!0,depthWrite:!1,blending:bn,side:Xt});this.marks=new kn(new js(.42,.52,24).rotateX(-Math.PI/2),a,160),this.marks.setColorAt(0,new fe),this.marks.count=0,this.marks.frustumCulled=!1,this.marks.renderOrder=3,this.scene.add(this.marks);let c=new fe(bo[0]).multiplyScalar(2.2);this.pickRing=new We(new _n(2.4,2.4).rotateX(-Math.PI/2),new Bt({map:YS(),color:c,transparent:!0,depthTest:!1,depthWrite:!1,blending:bn,side:Xt,toneMapped:!0})),this.pickRing.renderOrder=50,this.pickRing.visible=!1,this.pickRing.layers.set(bt.FX),this.pickKey=new Da(new Wr({map:qS("E"),transparent:!0,depthTest:!1,depthWrite:!1})),this.pickKey.scale.set(1.05,1.05,1),this.pickKey.renderOrder=51,this.pickKey.visible=!1,this.pickKey.layers.set(bt.FX),this.scene.add(this.pickRing,this.pickKey),this.craftModels=[_o(0,t),_o(1,t)],this.crafts=this.craftModels.slice();for(let l of this.crafts)this.scene.add(l.group);this.glow=new us(1400,Bc(),!0,400),this.smoke=new us(900,o0(),!1,16),this.sparks=new Fc(700),this.debris=new Oc(260,this.glow,this.smoke,!0),this.debris.mesh.layers.set(bt.PIXEL),this.beams=new kc(1100),this.bars=new Nc(600),this.crew=new Hc(64);for(let l of[this.smoke.mesh,this.glow.mesh,this.beams.mesh,this.bars.mesh,this.crew.mesh])l.layers.set(bt.FX);this.scene.add(this.debris.mesh,this.smoke.mesh,this.glow.mesh,this.beams.mesh,this.bars.mesh,this.crew.mesh)}scene=new Yn;camera;target=new R(32,0,24);audio=null;sun;flash;flashLevel=0;body;tops;marks;pickRing;pickKey;structs=new Map;crafts;craftModels;me=0;flip=!1;glow;smoke;sparks;debris;beams;fxScale=1;trauma=0;hurt=0;hitAt=new Map;craftHp=[0,0];craftHit=[-9,-9];camAt=new R;bars;crew;crewSeen=new Map;crewPop=new Map;known=new Map;face=new Map;aim=new Map;lastDust=new Map;bulletsSeen=new Map;playerAimYaw=null;shots=[];craftAlt=[ps,ps];craftYaw=[0,Math.PI];craftBank=[0,0];craftPos=[[0,0,0],[0,0,0]];craftMode=["fly","fly"];carrying=[null,null];lastHqSpark=[0,0];time=0;fxTime=0;snap=!0;v2={x:0,z:0};d2={x:0,z:0};m4=new tt;q=new qt;pos=new R;sc=new R;up=new R(0,1,0);markColor=new fe;sunOffset=new R(-13,24,-9);ray=new Qa;ndc=new K;plane=new Dn(new R(0,1,0),0);hit=new R;quad=new Float32Array(8);bx0=0;bx1=64;bz0=0;bz1=48;setLowEffects(e){this.fxScale=e?.35:1,this.glow.limit=Math.round(1400*(e?.4:1)),this.smoke.limit=Math.round(900*(e?.4:1)),this.sparks.limit=Math.round(700*(e?.3:1)),this.debris.limit=Math.round(260*(e?.25:1))}n(e){return Math.max(1,Math.round(e*this.fxScale))}shake(e,t,n){let s=Math.hypot(t-this.target.x,n-this.target.z),r=Math.max(0,1-s/24);this.trauma=Math.min(1,this.trauma+e*r)}dustRing(e,t,n,s){let r=this.ground(e,t),o=this.n(n);for(let a=0;a<o;a++){let c=a/o*Math.PI*2+Math.random()*.3,l=s*(.8+Math.random()*.4);this.smoke.emit(e+Math.cos(c)*.3,r+.12,t+Math.sin(c)*.3,{vx:Math.cos(c)*l,vy:.25+Math.random()*.2,vz:Math.sin(c)*l,life:.8+Math.random()*.4,s0:.35,s1:1.25,color:11051698,alpha:.5,drag:2.6,spin:(Math.random()-.5)*2})}}attachTerrain(){this.scene.add(this.terrain.group)}setPlayer(e,t){this.me=e,this.flip=t;let[n,s]=this.craftModels;n&&s&&(this.crafts=e===0?[n,s]:[s,n]);for(let r of this.structs.values())this.scene.remove(r.group);this.structs.clear()}col(e){return e===this.me?0:1}resize(e,t){this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}reset(e){for(let t of this.structs.values())this.scene.remove(t.group);this.structs.clear(),this.known.clear(),this.face.clear(),this.aim.clear(),this.lastDust.clear(),this.bulletsSeen.clear(),this.shots=[],this.glow.clear(),this.smoke.clear(),this.sparks.clear(),this.debris.clear(),this.hitAt.clear(),this.trauma=0,this.hurt=0,this.craftHp=[e.state.crafts[0].hp,e.state.crafts[1].hp],this.craftHit=[-9,-9],this.craftAlt=[ps,ps],this.craftMode=["fly","fly"],this.carrying=[null,null],this.snap=!0;for(let t of e.state.units)this.known.set(t.id,{x:Ze(t.x),z:Ze(t.y),type:t.type,side:t.side,carried:t.state==="carried",hp:t.hp})}viewQuad(e){this.camera.updateMatrixWorld(),XS.forEach(([t,n],s)=>{this.ndc.set(t,n),this.ray.setFromCamera(this.ndc,this.camera),this.ray.ray.intersectPlane(this.plane,this.hit)&&(e[s*2]=this.hit.x,e[s*2+1]=this.hit.z)})}ground(e,t){return this.terrain.field.ground(e,t)}aimPoint(e,t,n){this.camera.updateMatrixWorld(),this.ndc.set(e,t),this.ray.setFromCamera(this.ndc,this.camera);let s=this.ray.ray,r=n.state.crafts[this.me===0?1:0],o=this.craftPos[this.me===0?1:0];if(r.respawn===0&&r.mode==="fly"&&o&&(this.plane.constant=-o[1],s.intersectPlane(this.plane,this.hit)&&Math.hypot(this.hit.x-o[0],this.hit.z-o[2])<1.4))return this.plane.constant=0,{x:o[0],z:o[2],onCraft:!0};let a=0,c=!1;for(let l=0;l<4&&(this.plane.constant=-a,!!s.intersectPlane(this.plane,this.hit));l++)c=!0,a=this.ground(this.hit.x,this.hit.z);return this.plane.constant=0,c?{x:this.hit.x,z:this.hit.z,onCraft:!1}:null}inView(e,t,n=2){return e>this.bx0-n&&e<this.bx1+n&&t>this.bz0-n-2&&t<this.bz1+n}updateBounds(){let e=this.quad;this.viewQuad(e);let t=[e[0]??0,e[2]??0,e[4]??0,e[6]??0],n=[e[1]??0,e[3]??0,e[5]??0,e[7]??0];this.bx0=Math.min(...t),this.bx1=Math.max(...t),this.bz0=Math.min(...n),this.bz1=Math.max(...n)}vol(e,t){let n=Math.hypot(e-this.target.x,t-this.target.z);return Math.max(0,1-n/26)}weaponSound(e,t,n){if(!this.audio)return;let s=t-this.target.x,r=n0(Math.hypot(s,n-this.target.z));r<=0||this.audio.weapon(e,r,i0(this.flip?-s:s))}explode(e,t,n,s,r=!0,o=4867922){if(r&&this.audio?.explosion(s,this.vol(e,n)),this.shake(.14*s,e,n),!this.inView(e,n,6))return;let a=this.glow,c=this.ground(e,n);a.emit(e,t+.2,n,{life:.16,s0:1.8*s,s1:3.2*s,color:16774358,alpha:.6});let l=this.n(4+Math.round(s*5));for(let d=0;d<l;d++){let f=Math.random()*Math.PI*2,m=(1.6+Math.random()*3.2)*Math.min(1.4,s);this.debris.emit(e,t+.35,n,Math.cos(f)*m,4+Math.random()*4.5,Math.sin(f)*m,(.08+Math.random()*.06)*Math.min(1.5,s),d%3===0?o:d%3===1?14209732:3815490,c,d%2===0?.5+Math.random()*.5:0)}let h=this.n(8+s*8);for(let d=0;d<h;d++){let f=Math.random()*Math.PI*2,m=(.6+Math.random()*1.8)*s;a.emit(e,t+.4,n,{vx:Math.cos(f)*m,vy:1.5+Math.random()*2.5,vz:Math.sin(f)*m,life:.9+Math.random()*.9,s0:.16,s1:.05,color:d%3?16751162:16765562,grav:2.6,drag:1.4,delay:.05+Math.random()*.1})}this.sparks.burst(e,t+.3,n,this.n(12+s*10),7*Math.min(1.5,s),6,16756800,c+.03,.55);for(let d=0;d<6;d++){let f=Math.random()*Math.PI*2,m=Math.random()*.35*s;a.emit(e+Math.cos(f)*m,t+.2+Math.random()*.3,n+Math.sin(f)*m,{vx:Math.cos(f)*.6,vy:.8+Math.random()*.8,vz:Math.sin(f)*.6,life:.45+Math.random()*.3,s0:.6*s,s1:(1.6+Math.random()*.6)*s,color:d%2?16742948:16760906,alpha:.95,delay:d*.03,drag:2})}let u=this.n(4+Math.round(s*3));for(let d=0;d<u;d++)this.smoke.emit(e+(Math.random()-.5)*.6*s,t+.3+Math.random()*.3,n+(Math.random()-.5)*.6*s,{vx:.25+Math.random()*.3,vy:.9+Math.random()*.8,vz:-.1-Math.random()*.2,life:1.6+Math.random()*.9,s0:.5*s,s1:(1.8+Math.random()*.8)*s,color:d%2?2039333:3420732,alpha:.85,delay:.05+d*.04,spin:(Math.random()-.5)*1.5,drag:.6});this.flash.position.set(e,t+1.2,n),this.flashLevel=Math.max(this.flashLevel,20*s)}onTick(e){let{state:t}=e,n=new Set;for(let r of t.units){n.add(r.id);let o=Ze(r.x),a=Ze(r.y),c=this.known.get(r.id);!c&&this.inView(o,a)&&this.glow.emit(o,this.ground(o,a)+.5,a,{life:.6,s0:.4,s1:2.2,color:bo[this.col(r.side)],alpha:.9}),c&&r.hp<c.hp&&(this.hitAt.set(r.id,this.fxTime),r.type==="crawler"&&this.shake(.08,o,a)),c?(c.x=o,c.z=a,c.carried=r.state==="carried",c.hp=r.hp):this.known.set(r.id,{x:o,z:a,type:r.type,side:r.side,carried:r.state==="carried",hp:r.hp})}for(let[r,o]of this.known){if(n.has(r)||(this.known.delete(r),this.face.delete(r),this.aim.delete(r),this.lastDust.delete(r),this.hitAt.delete(r),o.carried))continue;let a=this.ground(o.x,o.z),c=t.structures.find(l=>l.kind==="rig"&&Math.abs(Ze(l.x)-o.x)<.9&&Math.abs(Ze(l.y)-o.z)<.9);if(o.type==="drone"&&c){if(!this.inView(o.x,o.z))continue;this.glow.emit(o.x,a+.5,o.z,{life:.5,s0:.4,s1:1.6,color:fs[this.col(o.side)],alpha:.9});for(let l=0;l<6;l++)this.glow.emit(o.x,a+.4,o.z,{vx:(Math.random()-.5)*.8,vy:2+Math.random()*1.5,vz:(Math.random()-.5)*.8,life:.6,s0:.22,s1:.06,color:bo[this.col(o.side)],delay:l*.04})}else this.explode(o.x,a+.3,o.z,o.type==="drone"?.6:o.type==="scout"?.8:1.15,!0,fs[this.col(o.side)])}for(let r of t.shots){let o=t.units.find(g=>g.x===r.x1&&g.y===r.y1&&g.side===r.side);o&&this.aim.set(o.id,Math.atan2(-(r.y2-r.y1),r.x2-r.x1));let a=Ze(r.x2),c=Ze(r.y2),l=this.ground(a,c)+.4,h=!1;for(let g=0;g<2;g++){let p=t.crafts[g],_=this.craftPos[g];p&&_&&p.side!==r.side&&p.respawn===0&&Math.abs(p.x-r.x2)<200&&Math.abs(p.y-r.y2)<200&&(l=_[1]+.1,h=!0)}let u=o?.type==="flak";o?.type==="crawler"&&this.shake(.06,Ze(r.x1),Ze(r.y1));let d=Ze(r.x1),f=Ze(r.y1),m=this.ground(d,f)+(u?1.15:.5);u&&h&&(a+=(Math.random()-.5)*.9,l+=(Math.random()-.3)*.7,c+=(Math.random()-.5)*.9),this.shots.push({x1:d,y1:m,z1:f,x2:a,z2:c,y2:l,side:r.side,born:this.fxTime,flak:u});let x=u&&this.vol(a,c)>this.vol(d,f);if(this.weaponSound(o?.type??"scout",x?a:d,x?c:f),!(!this.inView(a,c)&&!this.inView(d,f)))if(u)this.flakBurst(d,m,f,a,l,c);else{this.glow.emit(a,l,c,{life:.16,s0:.7,s1:.2,color:16773826});let g=o?.type==="crawler";this.sparks.burst(a,l,c,this.n(g?9:4),g?5:3.5,3.5,this.col(r.side)===0?9225471:16752752,h?l-3:this.ground(a,c)+.03,.32)}}let s=new Set(t.bullets);for(let[r,{x:o,z:a,ttl:c,y:l}]of this.bulletsSeen)if(!s.has(r)&&(this.bulletsSeen.delete(r),c>1&&this.inView(o,a))){let h=this.ground(o,a),u=Math.max(h+.3,l);this.glow.emit(o,u,a,{life:.18,s0:.8,s1:.2,color:16764762}),this.sparks.burst(o,u,a,this.n(6),4,3.5,16760896,h+.03,.35)}for(let r of t.bullets){let o=this.bulletsSeen.get(r);if(o){let a=this.craftPos[r.side===0?1:0],c=o.air&&a?a[1]:this.ground(Ze(r.x),Ze(r.y))+.35;o.x=Ze(r.x),o.z=Ze(r.y),o.ttl=r.ttl,o.y+=(c-o.y)*(o.air?.4:.22)}else{let a=r.side,c=(this.craftPos[a]?.[1]??1)-.1;if(r.side===this.me)this.audio?.weapon("cannon",1,0);else{let l=this.craftPos[r.side];l&&this.weaponSound("rival",l[0],l[2])}this.bulletsSeen.set(r,{x:Ze(r.x),z:Ze(r.y),ttl:r.ttl,y:c,air:this.aimedAtCraft(e,r)})}}for(let r of t.events)if(r.kind==="craftDown"){let o=this.craftPos[r.side]??[0,0,0];this.explode(o[0],o[1],o[2],1.7,!0,fs[this.col(r.side)]);let a=this.ground(o[0],o[2]);for(let c=0;c<this.n(5);c++){let l=Math.random()*Math.PI*2;this.debris.emit(o[0],o[1],o[2],Math.cos(l)*2.2,1+Math.random()*2,Math.sin(l)*2.2,.17+Math.random()*.08,c%2?fs[this.col(r.side)]:2763574,a,1.6)}r.side===this.me?(this.trauma=Math.min(1,this.trauma+.85),this.hurt=1):this.shake(.5,o[0],o[2])}else if(r.kind==="captured"){let o=t.structures.find(a=>a.id===r.structureId);if(o){let a=Ze(o.x),c=Ze(o.y);this.audio?.claim(r.side===this.me),this.inView(a,c,4)&&(this.glow.emit(a,.4,c,{life:.9,s0:1,s1:7,color:fs[this.col(r.side)],alpha:.8}),this.glow.emit(a,2.95,c,{life:.8,s0:1,s1:3.5,color:Rd,alpha:.9}))}}else if(r.kind==="hqHit"&&this.fxTime-(this.lastHqSpark[r.side]??0)>.14){this.lastHqSpark[r.side]=this.fxTime;let o=t.structures.find(a=>a.kind==="hq"&&a.side===r.side);if(o){let a=Ze(o.x)+(Math.random()-.5)*2,c=Ze(o.y)+(Math.random()-.5)*1.4;this.inView(a,c)&&(this.glow.emit(a,1.1+Math.random()*.4,c,{life:.3,s0:.4,s1:1.2,color:16751162}),this.smoke.emit(a,1.3,c,{vx:.2,vy:1,life:1.2,s0:.4,s1:1.3,color:2762800,alpha:.7,delay:.05}))}}else r.kind==="hqHit"&&r.side===this.me&&this.audio?.alert();t.crafts.forEach((r,o)=>{let a=r.respawn>0?"down":r.mode,c=this.craftPos[o]??[0,0,0];a!==this.craftMode[o]&&a!=="down"&&this.craftMode[o]!=="down"&&this.inView(c[0],c[2])&&this.dustRing(c[0],c[2],12,2.4),this.craftMode[o]=a;let l=this.carrying[o],h=r.carrying===null&&l!==null&&l!==void 0&&a!=="down";o===this.me&&(r.carrying!==null&&l===null?this.audio?.pickup():h&&this.audio?.drop()),h&&this.inView(c[0],c[2])&&this.dustRing(c[0],c[2],9,1.8),this.carrying[o]=r.carrying,r.respawn===0&&r.hp<(this.craftHp[o]??0)&&(this.craftHit[o]=this.fxTime,this.inView(c[0],c[2])&&this.sparks.burst(c[0],c[1],c[2],this.n(5),4,2.5,16765056,this.ground(c[0],c[2])+.03,.35),o===this.me&&(this.trauma=Math.min(1,this.trauma+.2),this.hurt=Math.min(1,this.hurt+.55))),this.craftHp[o]=r.respawn>0?Be.hp:r.hp})}aimedAtCraft(e,t){let n=e.state.crafts[t.side],s=e.state.crafts[t.side===0?1:0];if(n.mode!=="fly"||s.respawn>0||s.mode!=="fly")return!1;let r=s.x-t.x,o=s.y-t.y,a=Math.hypot(r,o),c=Math.hypot(t.dx,t.dy);return a>9e3||c===0?!1:a<1200||(r*t.dx+o*t.dy)/(a*c)>.9}flakBurst(e,t,n,s,r,o){let a=this.glow;a.emit(e,t+.1,n,{life:.12,s0:.9,s1:.3,color:16767120});let c=.05;a.emit(s,r,o,{life:.35,s0:1,s1:3.4,color:16752704,alpha:.95,delay:c}),a.emit(s,r,o,{life:.12,s0:1.3,s1:.5,color:16777215,delay:c});for(let h=0;h<8;h++){let u=Math.random()*Math.PI*2,d=2+Math.random()*2.5;a.emit(s,r,o,{vx:Math.cos(u)*d,vy:(Math.random()-.3)*3,vz:Math.sin(u)*d,life:.3+Math.random()*.2,s0:.16,s1:.05,color:16765562,grav:6,delay:c})}let l=this.n(4);for(let h=1;h<=l;h++){let u=h/(l+1);this.smoke.emit(e+(s-e)*u,t+(r-t)*u,n+(o-n)*u,{vy:.25,life:.6+u*.3,s0:.12,s1:.45,color:9078164,alpha:.4,delay:u*c})}for(let h=0;h<this.n(3);h++)this.smoke.emit(s+(Math.random()-.5)*.5,r+(Math.random()-.5)*.3,o+(Math.random()-.5)*.5,{vx:.2,vy:.15,life:1.1+Math.random()*.5,s0:.6,s1:1.7,color:h?2499628:3815234,alpha:.8,delay:c+h*.03,spin:(Math.random()-.5)*2,drag:1.5})}emitTrail(e,t,n,s,r,o,a){if(this.fxTime-(this.lastDust.get(e)??-1e9)<o)return;this.lastDust.set(e,this.fxTime);let c=Math.cos(r),l=-Math.sin(r);this.smoke.emit(t-c*.4+(Math.random()-.5)*.2,n+.1,s-l*.4+(Math.random()-.5)*.2,{vx:-c*.3,vy:.35,vz:-l*.3,life:.8,s0:.25*a,s1:.9*a,color:11709628,alpha:.5,spin:1})}frame(e,t,n,s){let{state:r}=e;this.time+=s,this.fxTime+=s;let o=this.time;this.terrain.update(o);let a=r.crafts[this.me],c=r.structures.find(m=>m.kind==="hq"&&m.side===this.me),l,h;a.respawn>0?(l=Ze(c?.x??0),h=Ze(c?.y??0)):(t.get(cr(this.me),a.x,a.y,n,this.v2),l=this.v2.x,h=this.v2.z);let u=this.terrain.field;if(l=Math.max(10,Math.min(u.W-10,l)),h=this.flip?Math.max(3,Math.min(u.H-6,h)):Math.max(6,Math.min(u.H-3,h)),this.snap)this.target.set(l,0,h),this.snap=!1;else{let m=1-Math.exp(-s*7);this.target.x+=(l-this.target.x)*m,this.target.z+=(h-this.target.z)*m}let d=this.camera,f=this.flip?-1:1;if(d.position.set(this.target.x,Y0*Math.sin(X0),this.target.z+f*Y0*Math.cos(X0)),d.lookAt(this.target),this.updateBounds(),this.sun.position.set(this.target.x+f*this.sunOffset.x,this.target.y+this.sunOffset.y,this.target.z+f*this.sunOffset.z),this.sun.target.position.set(this.target.x,0,this.target.z-f*3),this.sun.target.updateMatrixWorld(),this.trauma=Math.max(0,this.trauma-s*1.5),this.hurt=Math.max(0,this.hurt-s*2.2),this.trauma>0){let m=this.trauma*this.trauma*.55,x=this.fxTime,g=m*(Math.sin(x*53.1)*.6+Math.sin(x*21.7+1.3)*.4),p=m*.5*(Math.sin(x*47.3+2.1)*.6+Math.sin(x*17.9)*.4),_=m*(Math.sin(x*41.9+.7)*.6+Math.sin(x*25.3+2.9)*.4);d.position.x+=g,d.position.y+=p,d.position.z+=_,this.camAt.copy(this.target),this.camAt.x+=g*.8,this.camAt.z+=_*.8,d.lookAt(this.camAt)}this.flashLevel*=Math.exp(-s*9),this.flash.intensity=this.flashLevel,this.renderStructures(e,o),this.renderUnits(e,t,n,o),this.renderShots(e,n),r.crafts.forEach((m,x)=>this.renderCraft(e,t,x,n,s,o)),this.debris.update(s),this.glow.update(s),this.smoke.update(s),this.sparks.update(s,this.beams),this.beams.flush(),this.bars.flush(),this.crew.flush()}renderStructures(e,t){for(let n of e.state.structures){let s=Ze(n.x),r=Ze(n.y),o=this.structs.get(n.id);if(!o){if(n.kind==="hq"){let l=Kc(this.col(n.side??0));l.group.position.set(s,0,r),this.flip&&(l.group.rotation.y=Math.PI),o={kind:"hq",side:n.side,hq:l,group:l.group}}else{let l=F0();l.group.position.set(s,0,r),this.flip&&(l.group.rotation.y=Math.PI),o={kind:"rig",side:null,rig:l,group:l.group},l.setSide(n.side===null?null:this.col(n.side)),o.side=n.side}this.scene.add(o.group),this.structs.set(n.id,o)}let a=this.inView(s,r,4);if(o.group.visible=a,!a)continue;let c=.5+.5*Math.sin(t*3+n.id);if(o.hq){let l=this.col(n.side??0),h=o.hq.beacon;o.hq.update(t),this.glow.draw(s+h.x,h.y,r+h.z,.6+.3*c,bo[l],.7),this.glow.draw(s+h.x,h.y,r+h.z,.22,16777215,1);let u=Math.max(0,n.hp)/ir;this.bars.bar(s,3.5,r,2.2,u,u>.3?6479994:16738890)}else if(o.rig){o.side!==n.side&&(o.rig.setSide(n.side===null?null:this.col(n.side)),o.side=n.side);let l=o.rig;l.update(t+n.id*.37),l.crystal.rotation.y=t*1.2+n.id,l.crystal.position.y=2.95+Math.sin(t*2+n.id)*.06,this.glow.draw(s,l.crystal.position.y,r,1+.4*c,Rd,.75),l.halo.opacity=.65+.3*c;for(let h of[0,1]){let u=l.pips[this.col(h)]??[];for(let d=0;d<u.length;d++){let f=u[d];f&&(f.visible=d<n.capture[h])}}this.crewPills(n.id,n.side,n.capture,s,r,t)}}}crewPills(e,t,n,s,r,o){let l=0;for(let h of[this.me,this.me===0?1:0]){let u=n[h],d=e*2+h,f=this.crewSeen.get(d)??0;if(u!==f&&(this.crewSeen.set(d,u),u>f&&this.crewPop.set(d,o)),!(u>0))continue;let m=o-(this.crewPop.get(d)??-10),x=m>=0&&m<.6?.35*Math.exp(-m*7):0,g=u<zi?.04*Math.sin(o*3.2+e):0;this.crew.add(s,q0,r,l++*1.08,.95*(1+x+g),Sd(this.col(h),u))}l===0&&t===null&&this.crew.add(s,q0,r,0,.95*.8,Md,.7)}renderUnits(e,t,n,s){let r={drone:0,scout:0,crawler:0,flak:0},o={crawler:0,flak:0},a=0,c=e.state.crafts[this.me],l=c?ho(e.state,c):null;this.pickRing.visible=!1,this.pickKey.visible=!1;for(let h of e.state.units){if(h.state==="carried")continue;let u=t.get(h.id,h.x,h.y,n,this.v2),d=u.x,f=u.z;if(!this.inView(d,f,1))continue;let m=t.delta(h.id,this.d2),x=Math.abs(m.x)+Math.abs(m.z)>.004,g=this.face.get(h.id);if(x){let C=Math.atan2(-m.z,m.x);g=g===void 0?C:g+K0(g,C)*.25,this.face.set(h.id,g)}g===void 0&&(g=h.side===0?0:Math.PI);let p=this.ground(d,f),_=p+this.geos.hover[h.type];h.type==="drone"&&(_+=Math.sin(s*5+h.id)*.05);let y=this.body[h.type],v=r[h.type]++;if(v>=y.instanceMatrix.count)continue;let P=this.hitAt.get(h.id),E=P===void 0?0:Math.max(0,1-(this.fxTime-P)/J0);j0(y)[v]=E,this.q.setFromAxisAngle(this.up,g),this.pos.set(d,_,f);let A=Jc*(h.state==="waiting"?.92+.05*Math.sin(s*4):1);if(this.sc.set(A,A,A),this.m4.compose(this.pos,this.q,this.sc),y.setMatrixAt(v,this.m4),Q0(y)[v]=this.col(h.side),h.type==="crawler"||h.type==="flak"){let C=this.tops[h.type],M=o[h.type]++;this.q.setFromAxisAngle(this.up,this.aim.get(h.id)??g),this.pos.set(d,_+this.geos.topY[h.type]*A,f),this.sc.set(A,A,A),this.m4.compose(this.pos,this.q,this.sc),C.setMatrixAt(M,this.m4),Q0(C)[M]=this.col(h.side),j0(C)[M]=E}if(x&&h.type!=="drone"&&this.emitTrail(h.id,d,p,f,g,h.type==="scout"?.07:.12,h.type==="scout"?.8:1.1),h===l){let C=.5+.5*Math.sin(s*6);this.pickRing.visible=!0,this.pickRing.position.set(d,p+.08,f),this.pickRing.scale.setScalar(1.1-.2*C),this.pickRing.rotation.y=s*.8,this.pickRing.material.opacity=.55+.45*C,this.pickKey.visible=!0,this.pickKey.position.set(d,_+1.55+.12*Math.sin(s*4),f)}if(h.state==="waiting"&&h.side===this.me&&a<160){this.pos.set(d,p+.06,f);let C=1.3+.15*Math.sin(s*5);this.sc.set(C,1,C),this.q.identity(),this.m4.compose(this.pos,this.q,this.sc),this.marks.setMatrixAt(a,this.m4),this.markColor.setHex(fs[0]).multiplyScalar(.7+.3*Math.sin(s*5)),this.marks.setColorAt(a++,this.markColor)}if(h.state==="active"&&h.power<=0&&a<160&&(this.pos.set(d,p+.06,f),this.sc.set(1.2,1,1.2),this.q.identity(),this.m4.compose(this.pos,this.q,this.sc),this.marks.setMatrixAt(a,this.m4),this.markColor.setRGB(.5,.5,.5),this.marks.setColorAt(a++,this.markColor)),h.state==="active"&&h.hp<yt[h.type].hp){let C=h.hp/yt[h.type].hp;this.bars.bar(d,_+(h.type==="drone"?.7:1.35),f,.8,C,C>.35?6479994:16738890)}}for(let h of WS)el(this.body[h],r[h]);el(this.tops.crawler,o.crawler),el(this.tops.flak,o.flak),el(this.marks,a)}renderShots(e,t){let n=this.fxTime,s=0;for(let r of this.shots){let o=n-r.born;if(o>(r.flak?.22:.17)||(this.shots[s++]=r,!this.inView(r.x1,r.z1,4)&&!this.inView(r.x2,r.z2,4)))continue;let a=1-o/(r.flak?.22:.17);if(r.flak){let c=Math.min(1,o/.05),l=Math.min(.85,Math.max(0,c-.6)+o*2.5),h=(u,d,f)=>u+(d-u)*f;this.beams.add(h(r.x1,r.x2,l),h(r.y1,r.y2,l),h(r.z1,r.z2,l),h(r.x1,r.x2,c),h(r.y1,r.y2,c),h(r.z1,r.z2,c),.2,16767120,a)}else this.beams.add(r.x1,r.y1,r.z1,r.x2,r.y2,r.z2,.16,this.col(r.side)===0?4888319:16730682,a)}this.shots.length=s;for(let r of e.state.bullets){let o=Ze(r.x+r.dx*t),a=Ze(r.y+r.dy*t);if(!this.inView(o,a))continue;let c=this.bulletsSeen.get(r)?.y??1,l=o-Ze(r.dx)*.9,h=a-Ze(r.dy)*.9;this.beams.add(l,c+.05,h,o,c,a,.14,16758858,.9),this.glow.draw(o,c,a,.6,16764762,.9)}}renderCraft(e,t,n,s,r,o){let a=e.state.crafts[n],c=this.crafts[n];if(!a||!c)return;if(a.respawn>0){c.group.visible=!1,this.craftAlt[n]=ps,n===this.me&&this.audio?.engine("off",0,!1);return}let l=t.get(cr(n),a.x,a.y,s,this.v2),h=l.x,u=l.z,d=Math.max(0,1-(this.fxTime-(this.craftHit[n]??-9))/J0);c.material.emissive.setRGB(d*(.7+d*.4),d*d*.8,d*d*.75);let f=t.delta(cr(n),this.d2),m=Math.hypot(f.x,f.z)/Ze(Be.flySpeed),g=(n===this.me?this.playerAimYaw:null)??Math.atan2(-a.fy,a.fx),p=this.craftYaw[n]??0,_=K0(p,g),y=p+_*Math.min(1,r*12);this.craftYaw[n]=y;let v=a.mode==="fly"?ps:0,P=this.craftAlt[n]??ps,E=P+(v-P)*Math.min(1,r*5);this.craftAlt[n]=E;let A=this.ground(h,u),M=(a.mode==="fly"?Math.max(A,0):A)+E;if(this.craftPos[n]=[h,M+.2,u],n===this.me&&this.audio?.engine(a.mode,Math.min(1,m),a.carrying!==null),!this.inView(h,u,4)){c.group.visible=!1;return}c.group.visible=!0,c.group.position.set(h,M,u);let b=E>.8;c.dart.visible=b,c.walker.visible=!b;let D=Math.cos(y),F=-Math.sin(y);if(b){let O=Math.sin(o*2.4+n)*.08;c.dart.position.y=O;let q=this.craftBank[n]??0,z=q+(Math.max(-.5,Math.min(.5,-_*2))-q)*Math.min(1,r*6);this.craftBank[n]=z,c.dart.rotation.set(z,y,m>.2?-.08:0,"YXZ");let ee=m>.2,W=h-D*$0,oe=u-F*$0,le=M+O,ge=ee?1.4+Math.random()*.3:.55+Math.random()*.15,Fe=this.col(n)===0?7325951:16747114;for(let de of[-Z0,Z0]){let H=-F*de,Y=D*de;this.beams.add(W+H,le,oe+Y,W+H-D*ge,le,oe+Y-F*ge,.22,Fe,.95),this.glow.draw(W+H,le,oe+Y,.75,Fe,.9)}ee&&this.emitTrailGlow(n,W-D*.6,le,oe-F*.6,Fe),this.damageSmoke(n,a.hp/Be.hp,W,le+.1,oe)}else{let O=m>.05;c.walker.rotation.y=y,c.legs.forEach((q,z)=>{let ee=z===0||z===3?0:Math.PI;q.rotation.z=O?Math.sin(o*11+ee)*.45:0}),c.walker.position.y=O?Math.abs(Math.sin(o*11))*.05:0,c.walker.position.y+=Math.max(0,E),O&&this.emitTrail(-10-n,h,A,u,y,.12,1.1)}let N=a.carrying===null?void 0:e.state.units.find(O=>O.id===a.carrying);if(c.cable.visible=!!N&&b,c.carry.visible=!!N&&b,N&&b){c.cable.position.set(0,-Id/2-.1,0),c.cable.scale.set(1,Id-.15,1),c.carry.position.set(0,-Id-.45,0),c.carry.rotation.y=y,c.hook.position.y=.47;for(let O of c.carry.children)O.visible=O.name===N.type||O===c.hook}}damageSmoke(e,t,n,s,r){if(t>=.5)return;let o=-30-e,a=(.03+t*.12)/Math.max(.35,this.fxScale);if(this.fxTime-(this.lastDust.get(o)??-1e9)<a)return;this.lastDust.set(o,this.fxTime);let c=t<.25;this.smoke.emit(n+(Math.random()-.5)*.2,s,r+(Math.random()-.5)*.2,{vx:.15,vy:.6,life:1.1+Math.random()*.5,s0:.25,s1:c?1.2:.9,color:c?1907746:4867922,alpha:c?.8:.6,spin:(Math.random()-.5)*2,drag:.6}),c&&Math.random()<.5&&this.glow.emit(n,s,r,{vy:.5,life:.3,s0:.35,s1:.1,color:16742948,alpha:.9})}emitTrailGlow(e,t,n,s,r){let o=-20-e;this.fxTime-(this.lastDust.get(o)??-1e9)<.03||(this.lastDust.set(o,this.fxTime),this.glow.emit(t,n,s,{life:.3,s0:.45,s1:.1,color:r,alpha:.7}))}},XS=[[-1,-1],[1,-1],[1,1],[-1,1]];function K0(i,e){let t=e-i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function qS(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t&&(t.fillStyle="rgba(6,8,14,0.9)",t.beginPath(),t.roundRect(6,10,116,112,24),t.fill(),t.fillStyle="#ffd23f",t.beginPath(),t.roundRect(14,14,100,96,18),t.fill(),t.fillStyle="#fff2b0",t.fillRect(28,20,72,6),t.fillStyle="#14161c",t.font="bold 74px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,64,66));let n=new Mn(e);return n.colorSpace=mt,n}function YS(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");if(t){let r=t.createRadialGradient(128,128,0,128,128,128);r.addColorStop(.55,"rgba(255,255,255,0)"),r.addColorStop(.72,"rgba(255,255,255,0.35)"),r.addColorStop(.76,"rgba(255,255,255,1)"),r.addColorStop(.82,"rgba(255,255,255,1)"),r.addColorStop(.86,"rgba(255,255,255,0.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,256,256),t.fillStyle="rgba(255,255,255,1)";for(let o=0;o<4;o++)t.save(),t.translate(128,128),t.rotate(o*Math.PI/2),t.beginPath(),t.moveTo(0,-128*.56),t.lineTo(-14,-128*.7),t.lineTo(14,-128*.7),t.closePath(),t.fill(),t.restore()}let n=new Mn(e);return n.colorSpace=mt,n}var eg=new Map;function j0(i){return i.geometry.getAttribute("aFlash").array}function Q0(i){return i.geometry.getAttribute("iSide").array}function el(i,e){i.count=e;let t=eg.get(i);t&&(t.count=e);for(let n of["aFlash","iSide"]){let s=i.geometry.getAttribute(n);s&&(s.clearUpdateRanges(),s.addUpdateRange(0,Math.max(1,e)),s.needsUpdate=!0)}i.instanceMatrix.clearUpdateRanges(),i.instanceMatrix.addUpdateRange(0,Math.max(1,e)*16),i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.clearUpdateRanges(),i.instanceColor.addUpdateRange(0,Math.max(1,e)*3),i.instanceColor.needsUpdate=!0)}function Dd(i,e,t=160,n=112){let s=t*2,r=n*2,o=new Yn,a=new ki(13687039,4208712,1.4),c=new Zn(16777215,2.6);c.position.set(-2,4,3),o.add(a,c),a.layers.enableAll(),c.layers.enableAll();let l=new Ct(30,s/r,.1,50);l.layers.set(bt.PIXEL);let h=new At(s,r,{colorSpace:mt}),u=new Uint8Array(s*r*4),d=document.createElement("canvas");d.width=s,d.height=r;let f=d.getContext("2d"),m=document.createElement("canvas");m.width=t,m.height=n;let x=m.getContext("2d"),g={},p=i.getRenderTarget(),_=i.getClearColor(new fe),y=i.getClearAlpha();i.setClearColor(0,0);for(let v of mn){let P=N0(e,v,0);P.rotation.y=.65,o.add(P);let E=v==="drone"?.95:1.55,A=v==="drone"?0:.25;if(l.position.set(E*1.6,A+E*1.25,E*2.2),l.lookAt(0,A,0),i.setRenderTarget(h),i.clear(),i.render(o,l),i.readRenderTargetPixels(h,0,0,s,r,u),o.remove(P),f&&x){let C=f.createImageData(s,r);for(let M=0;M<r;M++)C.data.set(u.subarray((r-1-M)*s*4,(r-M)*s*4),M*s*4);f.putImageData(C,0,0),x.clearRect(0,0,t,n),x.drawImage(d,0,0,t,n),g[v]=m.toDataURL()}else g[v]=""}return i.setRenderTarget(p),i.setClearColor(_,y),h.dispose(),g}var $t=16,nl=.5,Ld=-.2;function il(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function sl(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),c=il(t,n),l=il(t+1,n),h=il(t,n+1),u=il(t+1,n+1);return c+(l-c)*o+(h-c)*a+(c-l-h+u)*o*a}function kd(i){let e=i%2147483647||1;return()=>(e=e*16807%2147483647)/2147483647}function tg(i,e,t){let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function ng(i,e){let t=new Uint8Array(i.w*i.h),n=[];for(let s=0;s<i.tiles.length;s++){if(t[s]||i.tiles[s]!==e)continue;let r=[],o=[s];for(t[s]=1;o.length;){let a=o.pop()??0,c=a%i.w,l=(a-c)/i.w;r.push([c,l]);for(let[h,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=c+h,f=l+u;if(d<0||f<0||d>=i.w||f>=i.h)continue;let m=f*i.w+d;!t[m]&&i.tiles[m]===e&&(t[m]=1,o.push(m))}}n.push(r)}return n}function $S(i){let e=[],t=[];for(let n=0;n<i.w;n++){let s=-1,r=-1;for(let o=0;o<i.h;o++)i.tiles[o*i.w+n]===3&&(s<0&&(s=o),r=o);s<0?(t.length&&e.push(t),t=[]):t.push({x:n,top:s,bot:r})}return t.length&&e.push(t),e.map(n=>{let s=n.length,r=0,o=0,a=0,c=0,l=0;for(let p of n){let _=p.x+.5,y=(p.top+p.bot+1)/2;r+=_,o+=y,a+=_*_,c+=_*y,l+=p.bot+1-p.top}let h=s*a-r*r,u=s>1&&h!==0?(s*c-r*o)/h:0,d=(o-u*r)/s,f=n[0],m=n[s-1],x=(f?.x??0)===0?-$t-2:(f?.x??0)+.15,g=(m?.x??0)===i.w-1?i.w+$t+2:(m?.x??0)+.85;return{x0:x,x1:g,a:d,b:u,half:l/s/2*.82}})}var Ud=class{constructor(e){this.map=e;this.W=e.w,this.H=e.h;for(let t of ng(e,1)){let n=0,s=0;for(let[r,o]of t)n+=r+.5,s+=o+.5;this.craters.push({x:n/t.length,z:s/t.length,r:Math.sqrt(t.length/Math.PI)+.25})}for(let t of ng(e,2)){let n=1/0,s=-1/0,r=1/0,o=-1/0;for(let[h,u]of t)n=Math.min(n,h),s=Math.max(s,h),r=Math.min(r,u),o=Math.max(o,u);let a=s-n>=o-r,c=(r+o)/2+.5,l=(n+s)/2+.5;this.ridges.push(a?{ax:n+.3,az:c,bx:s+.7,bz:c}:{ax:l,az:r+.3,bx:l,bz:o+.7})}this.lava=$S(e),e.hq.forEach(([t,n])=>this.pads.push({x:t+.5,z:n+.5,r:2.4}));for(let[t,n]of e.rigs)this.pads.push({x:t+.5,z:n+.5,r:1.6});this.gw=Math.round((this.W+2*$t)*4)+1,this.gh=Math.round((this.H+2*$t)*4)+1,this.grid=new Float32Array(this.gw*this.gh);for(let t=0;t<this.gh;t++)for(let n=0;n<this.gw;n++)this.grid[t*this.gw+n]=this.raw(n/4-$t,t/4-$t)}craters=[];ridges=[];lava;pads=[];W;H;grid;gw;gh;outside(e,t){let n=Math.max(-e,e-this.W,0),s=Math.max(-t,t-this.H,0);return Math.hypot(n,s)}lavaDist(e,t){let n=1/0;for(let s of this.lava){let r=Math.max(s.x0,Math.min(s.x1,e)),o=1/Math.sqrt(1+s.b*s.b),a=Math.abs(t-(s.a+s.b*e))*o,c=Math.abs(e-r)/o,l=Math.hypot(a,c)-s.half;l<n&&(n=l)}return n}ridgeAmount(e,t){let n=0;for(let s of this.ridges){let r=s.bx-s.ax,o=s.bz-s.az,a=r*r+o*o,c=Math.max(0,Math.min(1,((e-s.ax)*r+(t-s.az)*o)/a)),l=Math.hypot(e-(s.ax+r*c),t-(s.az+o*c)),h=.95;if(l<h){let u=c*Math.sqrt(a),d=1.25+.45*sl(u*.9+s.ax,s.az);n=Math.max(n,d*(1-l/h))}}return n}craterAt(e,t){let n=0;for(let s of this.craters){let r=Math.hypot(e-s.x,t-s.z);r<s.r&&(n=Math.max(n,1-r/s.r))}return n}raw(e,t){let n=.28*sl(e*.3+11,t*.3+7)+.12*sl(e*1.2,t*1.2)-.18,s=this.outside(e,t);s>0&&(n+=s*.2+s*.16*sl(e*.22+3,t*.22)+Math.max(0,s-6)*.25);for(let o of this.craters){let a=Math.hypot(e-o.x,t-o.z);if(a>o.r*2+1)continue;let c=.9+.35*o.r;a<o.r&&(n-=c*(1-a/o.r*(a/o.r)));let l=(a-o.r)/(.28*o.r+.35);n+=(.4+.12*o.r)*Math.exp(-l*l)}n+=this.ridgeAmount(e,t);for(let o of this.pads){let a=Math.hypot(e-o.x,t-o.z);if(a<o.r+.8){let c=tg(o.r+.8,o.r,a);n=n*(1-c)}}let r=this.lavaDist(e,t);if(r<.7){let o=tg(.7,-.1,r);n=n*(1-o)-.45*o}return n}height(e,t){let n=Math.max(0,Math.min(this.gw-1.001,(e+$t)*4)),s=Math.max(0,Math.min(this.gh-1.001,(t+$t)*4)),r=Math.floor(n),o=Math.floor(s),a=n-r,c=s-o,l=this.grid,h=l[o*this.gw+r]??0,u=l[o*this.gw+r+1]??0,d=l[(o+1)*this.gw+r]??0,f=l[(o+1)*this.gw+r+1]??0;return h+(u-h)*a+(d-h)*c+(h-u-d+f)*a*c}ground(e,t){return Math.max(this.height(e,t),Ld)}};function ZS(){return new ut({uniforms:Jn.merge([ue.fog,{uTime:{value:0}}]),fog:!0,vertexShader:`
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
      }`})}function Nd(i){let e=new Ud(i),t=kd(4711),n=-$t,s=-$t,r=Math.round((e.W+2*$t)/nl),o=Math.round((e.H+2*$t)/nl),a=new Float32Array((r+1)*(o+1)),c=new Float32Array((r+1)*(o+1)),l=new Float32Array((r+1)*(o+1));for(let de=0;de<=o;de++)for(let H=0;H<=r;H++){let Y=de*(r+1)+H,he=n+H*nl,te=s+de*nl;if(!(H===0||de===0||H===r||de===o)){let Le=e.outside(he,te)>0?.2:.11;he+=(t()-.5)*Le,te+=(t()-.5)*Le}a[Y]=he,c[Y]=te,l[Y]=e.raw(he,te)}let h=r*o*2,u=new Float32Array(h*9),d=new Float32Array(h*9),f=new Float32Array(h*3),m=0,x=0,g=new fe(9070166),p=new fe(12754822),_=new fe(4863040),y=new fe(7220254),v=new fe(6972552),P=new fe,E=(de,H,Y)=>{let he=a[de]??0,te=c[de]??0,Se=a[H]??0,Ne=c[H]??0,Le=a[Y]??0,je=c[Y]??0,$=(he+Se+Le)/3,j=(te+Ne+je)/3,I=.9+t()*.16;P.copy(g);let Ae=Math.sin($*.11+Math.sin(j*.07)*2)*Math.sin(j*.13+$*.03);P.lerp(v,Math.max(0,Ae)*.75);let ie=e.ridgeAmount($,j);ie>.15&&P.lerp(p,Math.min(1,ie));let be=e.craterAt($,j);be>0&&P.lerp(_,Math.min(1,be*1.6));let ce=e.lavaDist($,j);ce<1.8&&P.lerp(y,Math.max(0,1-ce/1.8)*.8);let Ue=e.outside($,j),_e=Ue>0?1-.45*Math.min(1,Ue/8):1;P.multiplyScalar(I*_e);for(let w of[de,H,Y]){u[m]=a[w]??0,u[m+1]=l[w]??0,u[m+2]=c[w]??0,d[m]=P.r,d[m+1]=P.g,d[m+2]=P.b,m+=3;let S=e.lavaDist(a[w]??0,c[w]??0);f[x++]=S<0?.6:Math.pow(Math.max(0,1-S/1.3),2)*.45}};for(let de=0;de<o;de++)for(let H=0;H<r;H++){let Y=de*(r+1)+H,he=Y+1,te=Y+r+1,Se=te+1;(H+de)%2?(E(Y,te,he),E(he,te,Se)):(E(Y,te,Se),E(Y,Se,he))}let A=new ht;A.setAttribute("position",new st(u,3)),A.setAttribute("color",new st(d,3)),A.setAttribute("glow",new st(f,1)),A.computeVertexNormals();let C={value:1},M=new Nt({vertexColors:!0,flatShading:!0,roughness:.95,metalness:0});M.onBeforeCompile=de=>{de.uniforms.uGlow=C,de.vertexShader=de.vertexShader.replace("#include <common>",`#include <common>
attribute float glow;
varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = glow;`),de.fragmentShader=de.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;
uniform float uGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.28, 0.05) * vGlow * uGlow;`)};let b=new We(A,M);b.receiveShadow=!0,b.castShadow=!0;let D=new Pt;D.add(b);let F=ZS();F.uniforms.uBoost=hr;for(let de of e.lava){let H=Math.max(2,Math.round((de.x1-de.x0)/.5)),Y=1/Math.sqrt(1+de.b*de.b),he=-de.b*Y,te=Y,Se=de.half+.42,Ne=new Float32Array((H+1)*2*3),Le=new Float32Array((H+1)*2*2),je=[];for(let j=0;j<=H;j++){let I=de.x0+(de.x1-de.x0)*j/H,Ae=de.a+de.b*I,ie=(I-de.x0)/Y;Ne.set([I-he*Se,Ld,Ae-te*Se,I+he*Se,Ld,Ae+te*Se],j*6),Le.set([ie,0,ie,1],j*4),j<H&&je.push(j*2,j*2+1,j*2+2,j*2+1,j*2+3,j*2+2)}let $=new ht;$.setAttribute("position",new st(Ne,3)),$.setAttribute("uv",new st(Le,2)),$.setIndex(je),D.add(new We($,F))}let N=new $n(1,0),O=new Nt({color:10519668,flatShading:!0,roughness:.9}),q=new kn(N,O,520),z=new tt,ee=new qt,W=new an,oe=new R,le=new R,ge=0,Fe=(de,H)=>e.pads.some(Y=>Math.hypot(Y.x-de,Y.z-H)<Y.r+.8);for(let de=0;de<4e3&&ge<520;de++){let H=-$t+t()*(e.W+2*$t),Y=-$t+t()*(e.H+2*$t),he=e.outside(H,Y);if(he===0&&(i.tiles[Math.floor(Y)*i.w+Math.floor(H)]!==0||Fe(H,Y)||e.lavaDist(H,Y)<.8||ge>380))continue;let te=he>0?.15+t()*.45:t()<.85?.05+t()*.1:.14+t()*.12;W.set(t()*6,t()*6,t()*6),ee.setFromEuler(W),oe.set(te*(.8+t()*.5),te*(.6+t()*.4),te*(.8+t()*.5)),le.set(H,e.raw(H,Y)+te*.15,Y),z.compose(le,ee,oe),q.setMatrixAt(ge++,z)}return q.count=ge,q.castShadow=!0,q.receiveShadow=!0,D.add(q),{group:D,field:e,update(de){F.uniforms.uTime.value=de,C.value=.85+.15*Math.sin(de*1.7)}}}var dr=13*gt,ig=1.5*gt,Fd=4.5,Od=43.5,Bd=.19,JS=.95,KS=8.6,jS=2.5,QS=-.78,eT=.38,tT=.62,nT=.66,iT=Math.atan2(-.25,-.97),rl=class{constructor(e,t){this.terrain=e;this.scene.background=Qc(),this.scene.fog=new Ks(H0,26,70),this.hemi=new ki(12108031,3156536,.8),this.sun=new Zn(16770764,2.4),this.sun.position.set(-30,30,-40),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024);let n=this.sun.shadow.camera;n.left=-12,n.right=12,n.top=12,n.bottom=-12,n.far=120,this.sun.shadow.bias=-.001,this.sun.shadow.normalBias=.04,this.scene.add(this.hemi,this.sun,this.sun.target),Gc(this.hemi,this.sun),this.rim=new Zn(16753770,2.6),this.key=new Zn(14673663,.5);for(let h of[this.rim,this.key])h.layers.set(bt.PIXEL),this.scene.add(h,h.target);this.hq=Kc(0),this.hq.group.position.set(Fd,0,Od),this.scene.add(this.hq.group);let s=kd(99),r=new Float32Array(900*3);for(let h=0;h<900;h++){let u=s()*Math.PI*2,d=.22+s()*1.05,f=300;r.set([Math.cos(u)*Math.cos(d)*f,Math.sin(d)*f,Math.sin(u)*Math.cos(d)*f],h*3)}let o=new ht;o.setAttribute("position",new st(r,3));let a=new La(o,new Xr({color:16777215,size:1.6,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.85}));a.layers.set(bt.FX),this.scene.add(a),this.planet=new We(O0(),new Nt({color:11568234,flatShading:!0,roughness:.9,fog:!1})),this.planet.scale.setScalar(26),this.scene.add(this.planet);let c=new Va(1,1,5,1),l=new Nt({color:3815492,flatShading:!0,roughness:1});for(let h=0;h<46;h++){let u=h/46*Math.PI*2+s()*.1,d=70+s()*25,f=new We(c,l),m=8+s()*16;f.scale.set(10+s()*12,m,10+s()*12),f.position.set(Fd+Math.cos(u)*(d-12),m/2-2,Od+Math.sin(u)*(d-12)),f.rotation.y=s()*6,this.scene.add(f)}this.craft=_o(0,t),this.scene.add(this.craft.group),this.glow=new us(200,Bc(),!0,32),this.glow.mesh.layers.set(bt.FX),this.scene.add(this.glow.mesh)}scene=new Yn;camera=new Ct(42,16/9,.5,400);craft;glow;planet;time=0;mood="title";sun;hemi;rim;key;hq;attachTerrain(){this.scene.add(this.terrain.group)}resize(e,t){this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}frame(e){this.time+=e;let t=this.time;this.terrain.update(t),this.hq.update(t);let n=Fd,s=Od,r=Bd+JS+Math.sin(t*1.3)*.06,o=this.mood==="title"?QS+Math.sin(t*.042)*eT:tT+Math.sin(t*.03)*.12,a=this.camera,c=KS*Math.max(1,1.25/a.aspect),l=n+Math.sin(o)*c,h=s+Math.cos(o)*c;a.position.set(l,Bd+jS+Math.sin(t*.21)*.08,h);let u=new R(n-l,0,s-h).normalize(),d=new R(-u.z,0,u.x),m=Math.tan(Sm.degToRad(a.fov/2))*Math.min(a.aspect,2)*c*nT*Math.min(1,a.aspect/1.5);a.lookAt(n-d.x*m,r+.35,s-d.z*m);let x=u.clone().multiplyScalar(260).addScaledVector(d,70);this.planet.position.set(l+x.x,85,h+x.z),this.planet.rotation.y=t*.03,this.sun.position.set(n-30,30,s-40),this.sun.target.position.set(n,0,s),this.sun.target.updateMatrixWorld(),this.rim.position.set(n+u.x*10-d.x*3,r+4,s+u.z*10-d.z*3),this.rim.target.position.set(n,r,s),this.key.position.set(l+d.x*6,r+6,h+d.z*6),this.key.target.position.set(n,r,s),this.rim.target.updateMatrixWorld(),this.key.target.updateMatrixWorld();let g=iT;this.craft.group.position.set(n,r,s),this.craft.dart.rotation.set(Math.sin(t*.7)*.03,g,Math.sin(t*.9)*.025,"YXZ"),this.craft.group.visible=this.mood!=="lost";let p=Math.cos(g),_=-Math.sin(g);if(this.mood!=="lost"){this.glow.draw(n,Bd+.05,s,2.2,4033535,.22+Math.sin(t*5)*.03);for(let y of[-ig,ig]){let v=-_*y,P=p*y;this.glow.draw(n-p*dr+v,r,s-_*dr+P,.7,7325951,.9),this.glow.draw(n-p*(dr+.3)+v,r,s-_*(dr+.3)+P,.45,4033535,.7)}Math.random()<.6&&this.glow.emit(n-p*(dr+.35),r,s-_*(dr+.35),{vx:-p*2,vz:-_*2,life:.35,s0:.35,s1:.05,color:7325951,alpha:.6})}this.glow.update(e),this.hemi.color.setHex(this.mood==="lost"?16756896:12108031)}};var sT=1,al="p"+sT+"-da363f5",Gi=1e6,rT=8192;function sg(i){if(i===void 0||!Number.isFinite(i))return 0;let e=Math.trunc(i);return e>Gi?Gi:e<-Gi?-Gi:e}function Hd(i){let e=i.buy?mn.indexOf(i.buy)+1:0,t=i.order?Bi.indexOf(i.order)+1:0,n=Math.sign(i.mx||0)+1|Math.sign(i.my||0)+1<<2|(i.toggleMode?16:0)|(i.fire?32:0)|(i.pickupDrop?64:0)|Math.max(0,e)<<7|Math.max(0,t)<<10,s=sg(i.aimX),r=sg(i.aimY);return s===0&&r===0?n:[n,s,r]}function Vi(i,e,t){return typeof i=="number"&&Number.isInteger(i)&&i>=e&&i<=t}function cl(i){let e=i,t=0,n=0;if(Array.isArray(i)){if(i.length!==3||!Vi(i[1],-Gi,Gi)||!Vi(i[2],-Gi,Gi))return null;e=i[0],t=i[1],n=i[2]}if(!Vi(e,0,rT-1))return null;let s=e&3,r=e>>2&3,o=e>>7&7,a=e>>10&7;if(s>2||r>2||o>mn.length||a>Bi.length)return null;let c={mx:s-1,my:r-1,toggleMode:(e&16)!==0,fire:(e&32)!==0,pickupDrop:(e&64)!==0,buy:o?mn[o-1]??null:null,order:a?Bi[a-1]??null:null};return(t!==0||n!==0)&&(c.aimX=t,c.aimY=n),c}var So=Hd(ls),zd=64,Mo=2**31-1;function ll(i){let e=i;if(typeof i=="string"){if(i.length>8192)return null;try{e=JSON.parse(i)}catch{return null}}if(typeof e!="object"||e===null||Array.isArray(e))return null;let t=e;switch(t.t){case"hello":return typeof t.v!="string"||t.v.length>64||t.role!=="host"&&t.role!=="guest"?null:{t:"hello",v:t.v,role:t.role};case"start":return!Vi(t.seed,-Mo-1,Mo)||!Vi(t.delay,1,20)?null:{t:"start",seed:t.seed,delay:t.delay};case"full":return{t:"full"};case"i":{if(!Vi(t.a,0,Mo)||!Vi(t.s,1,Mo)||!Array.isArray(t.c)||t.c.length>zd)return null;for(let n of t.c)if(cl(n)===null)return null;return{t:"i",a:t.a,s:t.s,c:t.c}}case"h":return!Vi(t.k,1,Mo)||typeof t.h!="string"||!/^[0-9a-f]{8}$/.test(t.h)?null:{t:"h",k:t.k,h:t.h};case"bye":return{t:"bye"};default:return null}}function To(i,e){i(JSON.stringify(e))}var ol="23456789ABCDEFGHJKMNPQRSTUVWXYZ";function rg(i=Math.random){let e="";for(let t=0;t<4;t++)e+=ol[Math.floor(i()*ol.length)%ol.length];return"ORE-"+e}function Vd(i){let e=i.trim().toUpperCase().replace(/^ORE-?/,"");if(e.length!==4)return null;for(let t of e)if(!ol.includes(t))return null;return"ORE-"+e}function Gd(i){let e=/(?:^#|&)room=([^&]+)/.exec(i);return e?.[1]?Vd(decodeURIComponent(e[1])):null}function fr(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}var hl=class{constructor(e,t){this.actions=t;this.root=document.createElement("div"),this.root.className="layer",this.root.innerHTML='<div class="vignette"></div><div class="menu lobby"></div>',this.body=this.root.querySelector(".lobby"),e.appendChild(this.root)}root;body;copied=!1;show(e){this.copied=!1;let t=this.body;switch(e.kind){case"menu":t.innerHTML=`
          <div class="logo small">PLAY ONLINE</div>
          <div class="tagline">One of you creates a game and sends the link. The other opens it.</div>
          <div class="btns">
            <button class="btn primary" data-a="create">Create game &nbsp;(Enter)</button>
            <div class="joinrow"><input class="code" maxlength="8" placeholder="ORE-XXXX" spellcheck="false" autocomplete="off" aria-label="Room code"><button class="btn" data-a="join">Join</button></div>
            <button class="btn" data-a="title">Back &nbsp;(Esc)</button>
          </div>
          <div class="note">Direct connection between your two browsers. No account needed.</div>`;break;case"creating":t.innerHTML=`
          <div class="logo small">PLAY ONLINE</div>
          <div class="tagline wait">Creating a game<span class="dots"></span></div>
          <div class="btns"><button class="btn" data-a="back">Cancel &nbsp;(Esc)</button></div>`;break;case"hosting":t.innerHTML=`
          <div class="lbl">Your room</div>
          <div class="room">${fr(e.code)}</div>
          <div class="glass linkbox"><input class="link" readonly value="${fr(e.link)}" aria-label="Invite link"><button class="btn primary" data-a="copy">Copy link</button></div>
          <div class="tagline wait">Send the link to a friend. Waiting for them to join<span class="dots"></span></div>
          <div class="btns"><button class="btn" data-a="back">Cancel &nbsp;(Esc)</button></div>
          <div class="note">You play from the bottom-left base. Keep this tab open.</div>`;break;case"joining":t.innerHTML=`
          <div class="lbl">Room</div>
          <div class="room">${fr(e.code)}</div>
          <div class="tagline wait">Joining<span class="dots"></span></div>
          <div class="btns"><button class="btn" data-a="back">Cancel &nbsp;(Esc)</button></div>`;break;case"countdown":t.innerHTML=`
          <div class="tagline">Connected. Get ready!</div>
          <div class="count">${e.n}</div>
          <div class="note">Your team is blue on your screen. Esc opens the menu but doesn't pause online.</div>`;break;case"error":t.innerHTML=`
          <div class="logo small lost">${fr(e.title.toUpperCase())}</div>
          <div class="glass errbox">${fr(e.message)}</div>
          <div class="btns row">
            <button class="btn primary" data-a="back">Online menu &nbsp;(Enter)</button>
            <button class="btn" data-a="title">Title &nbsp;(Esc)</button>
          </div>`;break}let n=(o,a)=>{let c=t.querySelector(`[data-a="${o}"]`);c&&(c.onclick=a)};n("create",()=>this.actions.create()),n("join",()=>this.submitJoin()),n("back",()=>this.actions.back()),n("title",()=>this.actions.title()),n("copy",()=>this.copy());let s=this.codeInput();s&&s.addEventListener("keydown",o=>{o.stopPropagation(),o.key==="Enter"?this.submitJoin():o.key==="Escape"&&s.blur()});let r=t.querySelector(".link");r?.addEventListener("focus",()=>r.select())}codeInput(){return this.body.querySelector(".code")}submitJoin(){let e=this.codeInput();e&&this.actions.join(e.value)}badCode(){let e=this.codeInput();e&&(e.classList.add("bad"),e.focus())}copy(){let e=this.body.querySelector(".link"),t=this.body.querySelector('[data-a="copy"]');if(!e||!t)return;let n=()=>{this.copied=!0,t.textContent="Copied!"},s=()=>{e.focus(),e.select();try{document.execCommand("copy")?n():t.textContent="Press Ctrl/Cmd+C"}catch{t.textContent="Press Ctrl/Cmd+C"}};navigator.clipboard?.writeText?navigator.clipboard.writeText(e.value).then(n,s):s()}get linkCopied(){return this.copied}destroy(){this.root.remove()}},ul=class{constructor(e,t){this.actions=t;this.root=document.createElement("div"),this.root.className="netov hidden",e.appendChild(this.root)}root;shown="";show(e,t=0,n=!1,s=""){let r=e+":"+(e==="wait"?Math.floor(t)+String(n):s);if(r===this.shown)return;if(this.shown=r,this.root.classList.toggle("hidden",e===""),this.root.classList.toggle("block",e==="desync"||e==="error"),e===""){this.root.innerHTML="";return}if(e==="wait"){let a=t>=60;this.root.innerHTML=`<div class="glass box">
        <b>${n?"CONNECTION LOST":"WAITING FOR OPPONENT"}<span class="dots"></span></b>
        <div>${n?"The link to the other player dropped.":"Their moves stopped arriving."} ${Math.floor(t)}s</div>
        ${a?'<div class="btns row"><button class="btn primary" data-a="claim">Claim the win</button><button class="btn" data-a="title">Leave</button></div>':'<div class="dim">You can claim the win after 60s.</div>'}
      </div>`}else e==="desync"?this.root.innerHTML=`<div class="glass box">
        <b>OUT OF SYNC</b>
        <div>The two games stopped matching, so the match can't go on. Sorry! Downloading the match log helps fix the bug.</div>
        <div class="btns row"><button class="btn primary" data-a="download">Download match log</button><button class="btn" data-a="title">Title</button></div>
      </div>`:this.root.innerHTML=`<div class="glass box">
        <b>CONNECTION PROBLEM</b>
        <div>${fr(s)}</div>
        <div class="btns row"><button class="btn primary" data-a="download">Download match log</button><button class="btn" data-a="title">Title</button></div>
      </div>`;let o=(a,c)=>{let l=this.root.querySelector(`[data-a="${a}"]`);l&&(l.onclick=c)};o("claim",()=>this.actions.claim()),o("download",()=>this.actions.download()),o("title",()=>this.actions.title())}destroy(){this.root.remove()}};function og(i){let{events:e,shots:t,...n}=i,s=JSON.stringify(n),r=2166136261;for(let o=0;o<s.length;o++)r^=s.charCodeAt(o),r=Math.imul(r,16777619);return(r>>>0).toString(16).padStart(8,"0")}var dl=1e3/20,Wd=3,oT=20,aT=25,cT=200,ag=400,fl=class{constructor(e,t,n,s){this.world=e;this.side=t;this.transport=n;this.seed=s.seed,this.delay=s.delay??Wd,this.hashEvery=s.hashEvery??oT,this.onTick=s.onTick;for(let r=1;r<=this.delay;r++)this.local.set(r,So),this.remote.set(r,So);this.sentUpTo=this.delay,this.remoteUpTo=this.delay,this.peerAck=this.delay,n.onMessage=r=>this.receive(r),n.onClose=()=>{this.status==="running"&&(this.connectionLost=!0)}}delay;hashEvery;seed;status="running";error="";desyncTick=-1;connectionLost=!1;waitingMs=0;log=[];acc=0;clock=0;lastSend=-1e9;local=new Map;remote=new Map;sentUpTo;remoteUpTo;peerAck;myHashes=new Map;theirHashes=new Map;allMine={};allTheirs={};onTick;setOnTick(e){this.onTick=e}get tick(){return this.world.state.tick}get alpha(){return Math.min(1,this.acc/dl)}get running(){return this.status==="running"&&this.world.state.winner===null}advance(e,t){if(this.clock+=e,!this.running)return 0;this.acc+=Math.min(Math.max(0,e),1e3);let n=0,s=!1;for(;this.acc>=dl&&n<aT;){if(this.schedule(t),!this.ready()){s=!0;break}if(this.acc-=dl,this.stepOnce(),n++,!this.running)break}return s&&(this.acc=Math.min(this.acc,dl),n===0&&(this.waitingMs+=e),this.clock-this.lastSend>=cT&&this.flush()),n>0&&(this.waitingMs=0),n}ready(){let e=this.tick+1;return this.local.has(e)&&e<=this.remoteUpTo}schedule(e){let t=!1;for(;this.sentUpTo<this.tick+1+this.delay;)this.sentUpTo++,this.local.set(this.sentUpTo,Hd(e(this.world))),t=!0;t&&this.flush()}flush(){let e=[],t=this.peerAck+1;for(let n=t;n<=this.sentUpTo&&e.length<zd;n++){let s=this.local.get(n);if(s===void 0)break;e.push(s)}this.send({t:"i",a:this.remoteUpTo,s:t,c:e}),this.lastSend=this.clock}send(e){try{To(t=>this.transport.send(t),e)}catch{}}stepOnce(){let e=this.tick+1,t=this.local.get(e)??So,n=this.remote.get(e)??So,s=this.side===0?[t,n]:[n,t],r=cl(s[0]),o=cl(s[1]);if(!r||!o){this.fail("Bad input");return}if(ar(this.world,[r,o]),this.log.push(s),this.remote.delete(e),e<=this.peerAck&&this.local.delete(e),e%this.hashEvery===0){let a=og(this.world.state);this.myHashes.set(e,a),this.allMine[e]=a,this.send({t:"h",k:e,h:a}),this.check(e)}this.onTick?.()}check(e){let t=this.myHashes.get(e),n=this.theirHashes.get(e);t===void 0||n===void 0||(this.myHashes.delete(e),this.theirHashes.delete(e),t!==n&&this.status==="running"&&(this.status="desync",this.desyncTick=e))}fail(e){this.status==="running"&&(this.status="error",this.error=e)}receive(e){if(this.status==="left"||this.status==="error")return;let t=ll(e);if(!t){this.fail("Bad data from the other player");return}if(t.t==="i"){if(t.a>this.sentUpTo){this.fail("Bad acknowledgement from the other player");return}if(t.a>this.peerAck){this.peerAck=t.a;for(let n of this.local.keys())n<=this.peerAck&&n<=this.tick&&this.local.delete(n)}for(let n=0;n<t.c.length;n++){let s=t.s+n;if(s<=this.remoteUpTo)continue;if(s!==this.remoteUpTo+1)break;if(s>this.tick+ag){this.fail("The other player ran too far ahead");return}let r=t.c[n];if(r===void 0)break;this.remote.set(s,r),this.remoteUpTo=s}}else if(t.t==="h"){if(t.k>this.tick+ag)return;this.theirHashes.set(t.k,t.h),this.allTheirs[t.k]=t.h,this.check(t.k)}else t.t==="bye"&&this.status==="running"&&(this.status="left")}leave(){this.send({t:"bye"}),this.status==="running"&&(this.status="left"),this.transport.onClose=null,setTimeout(()=>this.transport.close(),300)}exportLog(){return{game:"orehawk",version:al,seed:this.seed,side:this.side,delay:this.delay,tick:this.tick,desyncTick:this.desyncTick,myHashes:{...this.allMine},theirHashes:{...this.allTheirs},inputs:this.log.slice()}}};var pl=class{constructor(e,t,n,s={}){this.transport=e;this.role=t;this.cb=n;this.opts=s;this.version=s.version??al,e.onMessage=r=>this.receive(r)}gotHello=!1;done=!1;version;begin(){To(e=>this.transport.send(e),{t:"hello",v:this.version,role:this.role})}finish(){this.done=!0,this.transport.onMessage=null}receive(e){if(this.done)return;let t=ll(e);if(!t){this.finish(),this.cb.onError("protocol","Unexpected data from the other player");return}if(t.t==="full"){this.finish(),this.cb.onError("full","That room already has two players.");return}if(t.t==="hello"){if(t.role===this.role){this.finish(),this.cb.onError("protocol","Both players tried to "+(this.role==="host"?"host":"join"));return}if(t.v!==this.version){this.finish(),this.cb.onError("version","You have "+this.version+", the other player has "+t.v+".");return}if(this.gotHello=!0,this.role==="host"){let n=(this.opts.seed??1)|0,s=this.opts.delay??Wd;To(r=>this.transport.send(r),{t:"start",seed:n,delay:s}),this.finish(),this.cb.onStart({seed:n,side:0,delay:s})}return}t.t==="start"&&this.role==="guest"&&this.gotHello&&(this.finish(),this.cb.onStart({seed:t.seed,side:1,delay:t.delay}))}};var lT=3;function hT(i){return location.origin+location.pathname+"#room="+i}function uT(i,e){return i==="version"?{kind:"error",title:"Different game versions",message:"You and the other player have different versions of Orehawk. Both reload the page, then try a new game. ("+e+")"}:i==="full"?{kind:"error",title:"Room full",message:e}:{kind:"error",title:"Connection problem",message:e}}var ml=class{constructor(e,t,n){this.onChange=e;this.onMatch=t;this.connector=n}state={kind:"menu"};pending=null;transport=null;net=null;timer=null;code="";set(e){this.state=e,this.onChange(e)}create(){this.reset(),this.set({kind:"creating"}),this.pending=this.connector.host({onReady:e=>{this.code=e,this.set({kind:"hosting",code:e,link:hT(e)})},onGuest:e=>this.connected(e,"host"),onError:e=>this.set({kind:"error",title:"Couldn't create a game",message:e})})}join(e){this.reset(),this.code=e,this.set({kind:"joining",code:e}),this.pending=this.connector.join(e,{onOpen:t=>this.connected(t,"guest"),onError:t=>this.set({kind:"error",title:"Couldn't join "+e,message:t})})}connected(e,t){this.transport=e,e.onClose=()=>{this.state.kind!=="error"&&this.fail("The other player left","The connection closed before the match started.")};let n=(crypto.getRandomValues(new Uint32Array(1))[0]??Date.now())|0||1;new pl(e,t,{onStart:r=>this.started(e,r),onError:(r,o)=>{this.set(uT(r,o)),this.dropTransport()}},{seed:n}).begin()}started(e,t){let n=new fl(rr(t.seed),t.side,e,{seed:t.seed,delay:t.delay});this.net=n;let s=lT;this.set({kind:"countdown",n:s,code:this.code});let r=()=>{if(n.status==="left"||n.connectionLost){this.fail("The other player left","They left before the match started.");return}if(n.status!=="running"){this.fail("Connection problem",n.error||"Something went wrong starting the match.");return}if(s--,s>0){this.set({kind:"countdown",n:s,code:this.code}),this.timer=setTimeout(r,1e3);return}this.timer=null,this.net=null,this.transport=null,this.pending=null,this.onMatch(n)};this.timer=setTimeout(r,1e3)}fail(e,t){this.set({kind:"error",title:e,message:t}),this.dropTransport()}dropTransport(){this.timer&&clearTimeout(this.timer),this.timer=null;let e=this.transport;this.transport=null,this.net=null,e&&(e.onClose=null,e.close())}reset(){this.pending?.cancel(),this.pending=null,this.net&&this.net.leave(),this.net=null,this.dropTransport(),this.state={kind:"menu"}}};var Xd=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return dT(e).buffer}};function dT(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function $d(i){return new qd(i).unpack()}function Zd(i){let e=new Yd,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var qd=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,s="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Yd=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Xd,this._textEncoder=new TextEncoder}};var lg=!0,hg=!0;function pr(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function Qn(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Eo("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function ug(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(lg=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function dg(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(hg=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Eo(){if(typeof window=="object"){if(lg)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function mr(i,e){hg&&console.warn(i+" is deprecated, please use "+e+" instead.")}function fg(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(pr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(pr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(pr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=pr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function cg(i){return Object.prototype.toString.call(i)==="[object Object]"}function Kd(i){return cg(i)?Object.keys(i).reduce(function(e,t){let n=cg(i[t]),s=n?Kd(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function Jd(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Jd(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{Jd(i,i.get(s),t)})}))}function jd(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Jd(i,a,s)})}),s}var vl={};Oo(vl,{fixNegotiationNeeded:()=>rf,shimAddTrackRemoveTrack:()=>sf,shimAddTrackRemoveTrackWithNative:()=>mg,shimGetSendersWithDtmf:()=>tf,shimGetUserMedia:()=>gl,shimMediaStream:()=>Qd,shimOnTrack:()=>ef,shimPeerConnection:()=>xl,shimSenderReceiverGetStats:()=>nf});var pg=Eo;function gl(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(m=>m.kind==="videoinput");let f=d.find(m=>u.some(x=>m.label.toLowerCase().includes(x)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),pg("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return pg("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Qd(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function ef(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Qn(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function tf(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function nf(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>jd(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Qn(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>jd(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function mg(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function sf(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return mg(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(x=>x===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[u.id];if(m)m.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new i.MediaStream([h]);this._streams[u.id]=x,this._reverseStreams[x.id]=u,this.addStream(x)}return this.getSenders().find(x=>x.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],m=l._streams[f.id];u=u.replace(new RegExp(m.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],m=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=i.RTCPeerConnection.prototype[l],u={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[m=>{let x=r(this,m);d[0].apply(null,[x])},m=>{d[1]&&d[1].apply(null,m)},arguments[2]]):h.apply(this,arguments).then(m=>r(this,m))}};i.RTCPeerConnection.prototype[l]=u[l]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(x=>h.track===x)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function xl(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function rf(i,e){e.version>102||Qn(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var _l={};Oo(_l,{shimAddTransceiver:()=>df,shimCreateAnswer:()=>mf,shimCreateOffer:()=>pf,shimGetDisplayMedia:()=>gg,shimGetParameters:()=>ff,shimGetStats:()=>af,shimGetUserMedia:()=>yl,shimOnTrack:()=>of,shimPeerConnection:()=>bl,shimRTCDataChannel:()=>uf,shimReceiverGetStats:()=>lf,shimRemoveStream:()=>hf,shimSenderGetStats:()=>cf});function yl(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){mr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function gg(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function of(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function bl(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function af(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function cf(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function lf(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Qn(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function hf(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){mr("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function uf(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function df(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function ff(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function pf(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function mf(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Ml={};Oo(Ml,{shimAudioContext:()=>Sf,shimCallbacksAPI:()=>vf,shimConstraints:()=>xg,shimCreateOfferLegacy:()=>Mf,shimGetUserMedia:()=>yf,shimLocalStreamsAPI:()=>gf,shimRTCIceServerUrls:()=>bf,shimRemoteStreamsAPI:()=>xf,shimTrackEventTransceiver:()=>_f});function gf(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function xf(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function vf(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function yf(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(xg(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}.bind(e))}function xg(i){return i&&i.video!==void 0?Object.assign({},i,{video:Kd(i.video)}):i}function bf(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(mr("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function _f(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Mf(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Sf(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var wf={};Oo(wf,{removeExtmapAllowMixed:()=>El,shimAddIceCandidateNullOrEmpty:()=>Co,shimConnectionState:()=>Tl,shimMaxMessageSize:()=>Ao,shimParameterlessSetLocalDescription:()=>Po,shimRTCIceCandidate:()=>wo,shimRTCIceCandidateRelayProtocol:()=>Sl,shimSendThrowTypeError:()=>Ro});var gr=$f(Ef());function wo(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new e(n),r=gr.default.parseCandidate(n.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,Qn(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Sl(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Qn(i,"icecandidate",e=>{if(e.candidate){let t=gr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Ao(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=gr.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=gr.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=gr.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=n(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function Ro(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return t(r,this),r},Qn(i,"datachannel",s=>(t(s.channel,s.target),s))}function Tl(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function El(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Co(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Po(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var fT=$f(Ef());function vg({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Eo,n=fg(i),s={browserDetails:n,commonShim:wf,extractVersion:pr,disableLog:ug,disableWarnings:dg,sdp:fT};switch(n.browser){case"chrome":if(!vl||!xl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=vl,Co(i,n),Po(i,n),gl(i,n),Qd(i,n),xl(i,n),ef(i,n),sf(i,n),tf(i,n),nf(i,n),rf(i,n),wo(i,n),Sl(i,n),Tl(i,n),Ao(i,n),Ro(i,n),El(i,n);break;case"firefox":if(!_l||!bl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=_l,Co(i,n),Po(i,n),yl(i,n),bl(i,n),af(i,n),of(i,n),hf(i,n),cf(i,n),lf(i,n),uf(i,n),df(i,n),ff(i,n),pf(i,n),mf(i,n),wo(i,n),Tl(i,n),Ao(i,n),Ro(i,n);break;case"safari":if(!Ml||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Ml,Co(i,n),Po(i,n),bf(i,n),Mf(i,n),vf(i,n),gf(i,n),xf(i,n),_f(i,n),yf(i,n),Sf(i,n),wo(i,n),Sl(i,n),Ao(i,n),Ro(i,n),El(i,n);break;default:t("Unsupported browser!");break}return s}var pT=vg({window:typeof window>"u"?void 0:window}),Af=pT;function gs(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var Al=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function mT(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.byteLength;return t}var Rf=Af.default||Af,Io=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Rf.browserDetails.browser}getVersion(){return Rf.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=Rf.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},gT=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),bg=()=>Math.random().toString(36).slice(2),yg={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Cf=class extends Al{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=yg,this.browser=Io.getBrowser(),this.browserVersion=Io.getVersion(),this.pack=Zd,this.unpack=$d,this.supports=function(){let t={browser:Io.isBrowserSupported(),webRTC:Io.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(yg),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Io.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t}(),this.validateId=gT,this.randomToken=bg}},ln=new Cf,xT="PeerJS: ";var Pf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[xT,...t];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},we=new Pf,Ff={},vT=Object.prototype.hasOwnProperty,nn="~";function Lo(){}Object.create&&(Lo.prototype=Object.create(null),new Lo().__proto__||(nn=!1));function yT(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function _g(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new yT(t,n||i,s),o=nn?nn+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function wl(i,e){--i._eventsCount===0?i._events=new Lo:delete i._events[e]}function Jt(){this._events=new Lo,this._eventsCount=0}Jt.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)vT.call(t,n)&&e.push(nn?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Jt.prototype.listeners=function(e){var t=nn?nn+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};Jt.prototype.listenerCount=function(e){var t=nn?nn+e:e,n=this._events[t];return n?n.fn?1:n.length:0};Jt.prototype.emit=function(e,t,n,s,r,o){var a=nn?nn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,s),!0;case 5:return c.fn.call(c.context,t,n,s,r),!0;case 6:return c.fn.call(c.context,t,n,s,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,n);break;case 4:c[u].fn.call(c[u].context,t,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};Jt.prototype.on=function(e,t,n){return _g(this,e,t,n,!1)};Jt.prototype.once=function(e,t,n){return _g(this,e,t,n,!0)};Jt.prototype.removeListener=function(e,t,n,s){var r=nn?nn+e:e;if(!this._events[r])return this;if(!t)return wl(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!n||o.context===n)&&wl(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:wl(this,r)}return this};Jt.prototype.removeAllListeners=function(e){var t;return e?(t=nn?nn+e:e,this._events[t]&&wl(this,t)):(this._events=new Lo,this._eventsCount=0),this};Jt.prototype.off=Jt.prototype.removeListener;Jt.prototype.addListener=Jt.prototype.on;Jt.prefixed=nn;Jt.EventEmitter=Jt;Ff=Jt;var xs={};gs(xs,"ConnectionType",()=>Xi);gs(xs,"PeerErrorType",()=>It);gs(xs,"BaseConnectionErrorType",()=>If);gs(xs,"DataConnectionErrorType",()=>Of);gs(xs,"SerializationType",()=>Ll);gs(xs,"SocketEventType",()=>Wi);gs(xs,"ServerMessageType",()=>Zt);var Xi=function(i){return i.Data="data",i.Media="media",i}({}),It=function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i}({}),If=function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i}({}),Of=function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i}({}),Ll=function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i}({}),Wi=function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i}({}),Zt=function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i}({}),Mg="1.5.5",Df=class extends Ff.EventEmitter{constructor(e,t,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Mg),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),we.log("Server message received:",r)}catch{we.log("Invalid server message",s.data);return}this.emit(Wi.Message,r)},this._socket.onclose=s=>{this._disconnected||(we.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Wi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),we.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){we.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:Zt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Wi.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Rl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Xi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){we.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;we.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(we.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:Zt.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":we.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(If.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":we.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(If.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":we.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},we.log("Listening for data channel"),e.ondatachannel=o=>{we.log("Received data channel");let a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},we.log("Listening for remote stream"),e.ontrack=o=>{we.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,n);if(c.type===Xi.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){we.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);we.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),we.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Xi.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:Zt.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(It.WebRTC,s),we.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(It.WebRTC,n),we.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();we.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),we.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:Zt.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(It.WebRTC,s),we.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(It.WebRTC,n),we.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,s=this.connection.provider;we.log("Setting remote description",t);let r=this;try{await n.setRemoteDescription(t),we.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(It.WebRTC,o),we.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){we.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),we.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(It.WebRTC,t),we.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(we.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return we.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){we.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Cl=class extends Ff.EventEmitter{emitError(e,t){we.error("Error:",t),this.emit("error",new Lf(`${e}`,t))}},Lf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Pl=class extends Cl{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},Il=class i extends Pl{static#e=this.ID_PREFIX="mc_";get type(){return Xi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||i.ID_PREFIX+ln.randomToken(),this._negotiator=new Rl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{we.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{we.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){we.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case Zt.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case Zt.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:we.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){we.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},Uf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Mg),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){we.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==ln.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===ln.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw we.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Dl=class i extends Pl{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Xi.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||i.ID_PREFIX+bg(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Rl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{we.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{we.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{we.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Of.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case Zt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Zt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:we.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},Uo=class extends Dl{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Dl.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return we.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Do=class extends Uo{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new Al,this.serialization=Ll.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=$d(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let s=mT(n.data);this._handleDataMessage({data:s})}}_send(e,t){let n=Zd(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);we.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},kf=class extends Uo{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Ll.None}},Nf=class extends Uo{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=ln.chunkedMTU){this.emitError(Of.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Ll.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var ko=class i extends Cl{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:kf,json:Nf,binary:Do,"binary-utf8":Do,default:Do},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:ln.CLOUD_HOST,port:ln.CLOUD_PORT,path:"/",key:i.DEFAULT_KEY,token:ln.randomToken(),config:ln.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==ln.CLOUD_HOST?this._options.secure=ln.isSecure():this._options.host==ln.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&we.setLogFunction(this._options.logFunction),we.logLevel=this._options.debug||0,this._api=new Uf(t),this._socket=this._createServerConnection(),!ln.supports.audioVideo&&!ln.supports.data){this._delayedAbort(It.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!ln.validateId(n)){this._delayedAbort(It.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(It.ServerError,s))}_createServerConnection(){let e=new Df(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Wi.Message,t=>{this._handleMessage(t)}),e.on(Wi.Error,t=>{this._abort(It.SocketError,t)}),e.on(Wi.Disconnected,()=>{this.disconnected||(this.emitError(It.Network,"Lost connection to server."),this.disconnect())}),e.on(Wi.Close,()=>{this.disconnected||this._abort(It.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,s=e.src;switch(t){case Zt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Zt.Error:this._abort(It.ServerError,n.msg);break;case Zt.IdTaken:this._abort(It.UnavailableID,`ID "${this.id}" is taken`);break;case Zt.InvalidKey:this._abort(It.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Zt.Leave:we.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Zt.Expire:this.emitError(It.PeerUnavailable,`Could not connect to peer ${s}`);break;case Zt.Offer:{let r=n.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),we.warn(`Offer received for existing Connection ID:${r}`)),n.type===Xi.Media){let c=new Il(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===Xi.Data){let c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{we.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!n){we.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):we.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){we.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(It.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){we.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(It.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){we.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Il(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){we.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){we.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(we.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;we.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)we.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)we.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(It.ServerError,t))}};var bT="orehawk-1-",_T=2e4;function Sg(i){return bT+i.toLowerCase()}var Ul=class{constructor(e,t){this.conn=e;this.peer=t;e.on("data",n=>{this.receiver?this.receiver(n):this.queue.length<1e3&&this.queue.push(n)}),e.on("close",()=>this.ended()),e.on("error",()=>this.ended())}onClose=null;receiver=null;queue=[];closed=!1;get onMessage(){return this.receiver}set onMessage(e){for(this.receiver=e;this.receiver&&this.queue.length;)this.receiver(this.queue.shift())}send(e){this.closed||!this.conn.open||this.conn.send(e)}ended(){this.closed||(this.closed=!0,this.onClose?.(),this.peer.destroy())}close(){if(!this.closed){try{this.conn.close()}catch{}this.ended()}}};function Tg(i){switch(i.type){case"browser-incompatible":return"This browser can't do direct connections (WebRTC). Try a recent Chrome, Firefox, Safari or Edge.";case"network":case"server-error":case"socket-error":case"socket-closed":case"unavailable-id":return"Couldn't reach the matchmaking server. Check your internet connection and try again.";case"webrtc":return"Couldn't open a direct connection. One of your networks may block it (some office or school networks do).";default:return"Connection problem ("+i.type+")."}}function MT(i){let e=null,t=0,n=!1,s=null,r=()=>{let o=rg(),a=new ko(Sg(o),{debug:1});e=a,a.on("open",()=>{n||i.onReady(o)}),a.on("connection",c=>{if(n||s){c.on("open",()=>{c.send(JSON.stringify({t:"full"})),setTimeout(()=>c.close(),1e3)});return}c.on("open",()=>{n||s||(s=new Ul(c,a),i.onGuest(s))})}),a.on("error",c=>{if(!(n||s)){if(c.type==="unavailable-id"&&t++<3){a.destroy(),r();return}n=!0,a.destroy(),i.onError(Tg(c))}})};return r(),{cancel(){n=!0,s||e?.destroy()}}}var Eg={host:i=>MT(i),join:(i,e)=>ST(i,e)};function ST(i,e){let t=!1,n=new ko({debug:1}),s=o=>{t||(t=!0,clearTimeout(r),n.destroy(),e.onError(o))},r=setTimeout(()=>s("Couldn't connect to the other player in time. Check the code, or ask them to create a new game."),_T);return n.on("open",()=>{if(t)return;let o=n.connect(Sg(i),{reliable:!0,serialization:"json"});o.on("open",()=>{t||(t=!0,clearTimeout(r),e.onOpen(new Ul(o,n)))}),o.on("error",()=>s("Couldn't open a direct connection. One of your networks may block it."))}),n.on("error",o=>{o.type==="peer-unavailable"?s("No game with the code "+i+". It may have ended, or the code is mistyped."):s(Tg(o))}),{cancel(){t||(t=!0,clearTimeout(r),n.destroy())}}}var wg=50;function TT(i){try{let e=`setInterval(() => postMessage(0), ${wg});`,t=new Worker(URL.createObjectURL(new Blob([e],{type:"text/javascript"})));t.onmessage=i}catch{setInterval(i,wg)}}var Ag="orehawk.lowfx",kl={strength:.85,radius:.3,threshold:1,boost:1.8},ET={name:"SanitizeShader",uniforms:{tDiffuse:{value:null}},vertexShader:`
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
    }`};function wT(i){try{return localStorage.getItem(i)==="1"}catch{return!1}}var Nl=class i{renderer;ui;sfx=new Tc;terrain;geos;gameView;titleView;icons=null;screen=null;difficulty="normal";help=!1;last=0;reticle;hurtEl;hurtShown="";mouse={x:0,y:0};lastRaf=0;lastSim=0;composer;renderPass;sanitize;grade;bloom;lowFx=wT(Ag);constructor(e,t={}){let n=document.createElement("style");n.textContent=s0,document.head.appendChild(n),this.renderer=new Pa({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Gu,this.renderer.toneMapping=to,this.renderer.toneMappingExposure=1.1,this.renderer.outputColorSpace=mt,e.appendChild(this.renderer.domElement),this.ui=document.createElement("div"),this.ui.id="ui",e.appendChild(this.ui),this.reticle=document.createElement("div"),this.reticle.className="reticle hidden",this.reticle.innerHTML="<i></i><i></i><i></i><i></i><b></b>",this.ui.appendChild(this.reticle),this.hurtEl=document.createElement("div"),this.hurtEl.className="hurt",this.ui.appendChild(this.hurtEl),this.terrain=t.assets?.terrain??Nd(ao()),this.geos=t.assets?.geos??Cd(),E0(V0(this.renderer)),this.gameView=new tl(this.terrain,this.geos),this.titleView=new rl(this.terrain,this.geos);let s=new At(1,1,{type:Ht,samples:4});this.composer=new oc(this.renderer,s),this.renderPass=new Vc(this.titleView.scene,this.titleView.camera),this.bloom=new nr(new K(256,256),kl.strength,kl.radius,kl.threshold),this.sanitize=new cs(ET),this.grade=new cs(W0),this.composer.addPass(this.renderPass),this.composer.addPass(this.sanitize),this.composer.addPass(this.bloom),this.composer.addPass(this.grade),this.composer.addPass(new ac),this.applyLowFx(),this.resize(),window.addEventListener("resize",()=>this.resize()),window.addEventListener("keydown",a=>this.onKey(a,!0)),window.addEventListener("keyup",a=>this.onKey(a,!1)),window.addEventListener("pointerdown",()=>this.sfx.unlock()),window.addEventListener("blur",()=>{this.screen?.kind==="game"&&this.screen.session.keyboard.releaseAll()}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.screen?.kind==="game"&&this.screen.session.keyboard.releaseAll()}),window.addEventListener("pagehide",()=>{this.screen?.kind==="game"&&this.screen.session.net?.leave()}),window.addEventListener("hashchange",()=>{let a=Gd(location.hash),c=this.screen?.kind;a&&(c==="title"||c==="end"||this.screen?.kind==="lobby"&&this.screen.lobby.state.kind!=="countdown")&&this.showLobby(a)});let r=this.renderer.domElement;window.addEventListener("pointermove",a=>this.onPointer(a)),r.addEventListener("pointerdown",a=>{this.onPointer(a),!(a.button!==0||this.screen?.kind!=="game")&&(a.preventDefault(),r.setPointerCapture(a.pointerId),this.screen.session.setMouseFire(!0))});let o=a=>{a.button===0&&this.screen?.kind==="game"&&this.screen.session.setMouseFire(!1)};window.addEventListener("pointerup",o),window.addEventListener("pointercancel",o),r.addEventListener("contextmenu",a=>a.preventDefault()),this.sfx.onChange=()=>{this.screen?.kind==="game"&&(this.screen.session.ui.soundOn=this.sfx.enabled)},this.sfx.music.onChange=()=>{this.screen?.kind==="game"?this.screen.session.hud.syncMusic():this.screen?.kind==="title"&&this.screen.menu.syncMusic()},t.manual||this.start()}static async boot(e,t){await t.step(.12,"Shaping the moon");let n=Nd(ao());await t.step(.3,"Building the fleet");let s=Cd();await t.step(.42,"Raising the bases");let r=new i(e,{manual:!0,assets:{terrain:n,geos:s}});return await r.warmUp((o,a)=>t.step(.5+o*.48,a)),r.start(),await t.step(1,"Ready"),r}start(){let e=Gd(location.hash);e?this.showLobby(e):this.showTitle(),this.renderer.setAnimationLoop(t=>this.tick(t)),TT(()=>this.pump())}async warmUp(e){await e(0,"Painting the unit cards"),this.icons??=Dd(this.renderer,this.geos),await e(.15,"Warming up the engines");let t=this.gameView,n=rr(1),s=n.state,r=s.crafts[0];["drone","scout","crawler","flak"].forEach((l,h)=>{for(let u of[0,1]){let d=r.x+(u?1.5:-1.5)*1e3,f=r.y+(h-1.5)*1.2*1e3;s.units.push({id:s.nextId++,side:u,type:l,x:d,y:f,hp:yt[l].hp,power:1e3,state:"active",order:"hold",homeX:d,homeY:f,wpX:d,wpY:f,cooldown:0})}}),t.reset(n),t.attachTerrain();let a={mx:0,my:0,toggleMode:!1,fire:!1,pickupDrop:!1,buy:null,order:null},c=new lr;for(let l=0;l<12;l++)ar(n,[{...a,fire:!0},a]),c.snapshot(s),t.frame(n,c,1,1/20);t.explode(Ze(r.x)+2,.5,Ze(r.y)+1,1.2,!1),t.frame(n,c,1,1/60),this.renderer.compile(t.scene,t.camera),await e(.55,"Warming up the engines"),this.render(t.scene,t.camera),this.render(t.scene,t.camera),await e(.8,"Fuelling the jet"),this.titleView.attachTerrain(),this.titleView.frame(0),this.renderer.compile(this.titleView.scene,this.titleView.camera),this.render(this.titleView.scene,this.titleView.camera),await e(1,"Ready")}pump(){let e=this.screen;if(e?.kind!=="game"||!e.session.net)return;let t=performance.now();if(t-this.lastRaf<200)return;let n=Math.min(1,(t-this.lastSim)/1e3);this.lastSim=t,e.session.update(n)}onPointer(e){if(this.mouse.x=e.clientX,this.mouse.y=e.clientY,this.screen?.kind!=="game")return;let t=this.renderer.domElement.getBoundingClientRect(),n=this.screen.session.pointer;n.nx=(e.clientX-t.left)/Math.max(1,t.width)*2-1,n.ny=-((e.clientY-t.top)/Math.max(1,t.height))*2+1,n.inside=e.target===this.renderer.domElement}updateAim(e){let t=e.pointer,n=t.inside&&!e.ui.paused;if(this.reticle.classList.toggle("hidden",!n),this.renderer.domElement.style.cursor=n?"none":"",this.gameView.playerAimYaw=null,!n)return;this.reticle.style.transform=`translate(${this.mouse.x}px, ${this.mouse.y}px)`;let s=this.gameView.aimPoint(t.nx,t.ny,e.world);this.reticle.classList.toggle("hot",!!s?.onCraft),this.reticle.classList.toggle("firing",e.keyboard.mouseFire);let r=e.world.state.crafts[e.me];if(s&&e.keyboard.mouseFire&&r.respawn===0&&r.carrying===null){let o=s.x-r.x/1e3,a=s.z-r.y/1e3;Math.abs(o)+Math.abs(a)>.05&&(this.gameView.playerAimYaw=Math.atan2(-a,o))}}resize(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(2,window.devicePixelRatio||1);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t);let s=n>=1.5?0:4;for(let r of[this.composer.renderTarget1,this.composer.renderTarget2])r.samples!==s&&(r.samples=s,r.dispose());this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.renderPass.factor=Math.max(1,Math.round(2*n)),this.bloom.setSize(e,t),this.gameView.resize(e,t),this.titleView.resize(e,t)}applyLowFx(){hr.value=this.lowFx?1:kl.boost,this.bloom.enabled=!this.lowFx,this.sanitize.enabled=!this.lowFx,this.grade.enabled=!this.lowFx,this.gameView.setLowEffects(this.lowFx)}toggleLowFx(){this.lowFx=!this.lowFx;try{localStorage.setItem(Ag,this.lowFx?"1":"0")}catch{}this.applyLowFx(),this.screen?.kind==="game"&&this.screen.session.toast(this.lowFx?"Low effects on (F)":"Full effects on (F)")}render(e,t){this.renderPass.scene=e,this.renderPass.camera=t,this.composer.render()}clearScreen(){let e=this.screen;e&&(e.kind==="game"?(e.session.net?.leave(),e.overlay?.destroy(),e.session.hud.destroy(),this.sfx.engine("off",0,!1),this.reticle.classList.add("hidden"),this.renderer.domElement.style.cursor="",this.gameView.playerAimYaw=null):(e.kind==="lobby"&&e.lobby.reset(),e.menu.destroy()),this.screen=null)}showLobby(e){this.clearScreen(),this.help=!1,this.titleView.mood="title",this.titleView.attachTerrain(),this.sfx.music.play("title");let t=new hl(this.ui,{create:()=>n.create(),join:s=>{let r=Vd(s);r?n.join(r):t.badCode()},back:()=>{n.reset(),t.show(n.state)},title:()=>this.leaveLobby()}),n=new ml(s=>t.show(s),s=>this.startOnline(s),Eg);this.screen={kind:"lobby",menu:t,lobby:n},e?n.join(e):t.show(n.state)}leaveLobby(){this.clearHash(),this.showTitle()}clearHash(){if(location.hash)try{history.replaceState(null,"",location.pathname+location.search)}catch{}}startOnline(e){this.clearHash();let t=this.startGame(this.difficulty,{net:e,flip:e.side===1}),n=new ul(this.ui,{claim:()=>{e.leave(),this.showEnd(t.endData(!0,"You claimed the win: your opponent stopped responding."))},download:()=>AT(e),title:()=>this.showTitle()});return this.screen?.kind==="game"&&(this.screen.overlay=n),this.lastSim=performance.now(),t}showTitle(){this.clearScreen(),this.help=!1,this.titleView.mood="title",this.titleView.attachTerrain(),this.sfx.music.play("title");let e=new Pc(this.ui,{start:()=>this.startGame(this.difficulty),online:()=>this.showLobby(),toggleDifficulty:()=>this.toggleDifficulty(),toggleHelp:()=>this.toggleHelp()},this.sfx.music);e.setDifficulty(this.difficulty),this.screen={kind:"title",menu:e}}toggleDifficulty(){this.difficulty=this.difficulty==="easy"?"normal":"easy",this.screen?.kind==="title"&&this.screen.menu.setDifficulty(this.difficulty)}toggleHelp(){this.help=!this.help,this.screen?.kind==="title"&&this.screen.menu.setHelp(this.help)}startGame(e,t={}){this.clearScreen(),this.difficulty=e,this.icons||(this.icons=Dd(this.renderer,this.geos)),this.gameView.attachTerrain(),this.sfx.music.play("match");let n=new Uc(this.ui,this.terrain.field.map,this.icons,this.sfx.music),s=new Cc(e,this.gameView,n,this.sfx,t);return this.screen={kind:"game",session:s,overlay:null},s}showEnd(e){this.clearScreen(),this.titleView.mood=e.won?"won":"lost",this.titleView.attachTerrain(),this.sfx.music.jingle(e.won);let t=new Ic(this.ui,e,()=>this.startGame(e.difficulty),()=>this.showTitle());this.screen={kind:"end",menu:t,data:e}}onKey(e,t){let n=e.code;t&&this.sfx.unlock(),(n==="Space"||n.startsWith("Arrow"))&&e.preventDefault();let s=this.screen;if(s){if(t&&n==="KeyM"&&!e.repeat){this.sfx.toggle();return}if(t&&n==="KeyN"&&!e.repeat){this.sfx.music.toggleMute();return}if(t&&n==="KeyF"&&!e.repeat){this.toggleLowFx();return}if(t&&(n==="Minus"||n==="NumpadSubtract"||n==="Equal"||n==="NumpadAdd")){let r=n==="Equal"||n==="NumpadAdd";this.sfx.music.setVolume(this.sfx.music.volume+(r?.1:-.1));return}if(s.kind==="game"){if(!t){s.session.keyUp(n);return}s.session.keyDown(n,e.repeat)==="quit"&&this.showTitle();return}if(!(!t||e.repeat)){if(s.kind==="lobby"){let r=s.lobby.state.kind;n==="Escape"?r==="menu"||r==="error"?this.leaveLobby():r!=="countdown"&&(s.lobby.reset(),s.menu.show(s.lobby.state)):(n==="Enter"||n==="NumpadEnter")&&(r==="menu"?s.lobby.create():r==="error"&&(s.lobby.reset(),s.menu.show(s.lobby.state)));return}s.kind==="title"?n==="Enter"||n==="NumpadEnter"?this.startGame(this.difficulty):n==="KeyO"?this.showLobby():n==="KeyD"?this.toggleDifficulty():n==="KeyH"?this.toggleHelp():n==="Escape"&&this.help&&this.toggleHelp():s.kind==="end"&&(n==="Enter"||n==="NumpadEnter"?this.startGame(s.data.difficulty):n==="KeyT"&&this.showTitle())}}}tick(e){let t=this.last?Math.min(.1,(e-this.last)/1e3):.016666666666666666;this.last=e,this.lastRaf=performance.now(),this.frame(t)}checkNet(e){let t=e.session,n=t.net;return n?n.status==="left"?(this.showEnd(t.endData(!0,"Your opponent left the match.")),!0):(n.status==="desync"?e.overlay?.show("desync"):n.status==="error"?e.overlay?.show("error",0,!1,n.error):n.running&&(n.waitingMs>500||n.connectionLost&&n.waitingMs>0)?e.overlay?.show("wait",n.waitingMs/1e3,n.connectionLost):e.overlay?.show(""),!1):!1}frame(e){let t=this.screen;if(t)if(t.kind==="game"){let n=t.session;if(n.net){let s=performance.now();if(n.update(Math.min(.25,Math.max(0,(s-this.lastSim)/1e3))),this.lastSim=s,this.checkNet(t)){this.frame(0);return}}else n.update(e);if(n.ended){this.showEnd(n.ended),this.frame(0);return}this.updateAim(n),this.gameView.frame(n.world,n.interp,n.alpha,n.ui.paused&&!n.net?0:e),this.gameView.viewQuad(n.ui.view),n.hud.update(n.world,n.ui),this.setHurt(this.gameView.hurt),this.render(this.gameView.scene,this.gameView.camera)}else this.setHurt(0),this.titleView.frame(e),this.render(this.titleView.scene,this.titleView.camera)}setHurt(e){let t=e<.01?"0":(e*.85).toFixed(2);t!==this.hurtShown&&(this.hurtShown=t,this.hurtEl.style.opacity=t)}};function AT(i){let e=i.exportLog(),t=new Blob([JSON.stringify(e)],{type:"application/json"}),n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=`orehawk-match-${e.side===0?"blue":"red"}-tick${e.tick}.json`,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)}var Fl=class{constructor(e){this.root=e;this.bar=e?.querySelector(".bar i")??null,this.label=e?.querySelector(".status")??null}bar;label;async step(e,t){this.bar&&(this.bar.style.width=Math.round(Math.max(0,Math.min(1,e))*100)+"%"),this.label&&(this.label.textContent=t),await RT()}done(){let e=this.root;e&&(e.classList.add("done"),setTimeout(()=>e.remove(),450))}fail(e){this.root?.classList.add("failed"),this.label&&(this.label.textContent="Could not start: "+(e instanceof Error?e.message:String(e)))}};function RT(){return new Promise(i=>{let e=!1,t=()=>{e||(e=!0,i())};requestAnimationFrame(()=>setTimeout(t,0)),setTimeout(t,100)})}var Rg=document.getElementById("game");if(!Rg)throw new Error("missing #game");var Bf=new Fl(document.getElementById("loader"));Nl.boot(Rg,Bf).then(()=>Bf.done(),i=>{throw Bf.fail(i),i});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# sourceMappingURL=main.js.map
