var X0=Object.create;var _l=Object.defineProperty;var q0=Object.getOwnPropertyDescriptor;var Y0=Object.getOwnPropertyNames;var $0=Object.getPrototypeOf,Z0=Object.prototype.hasOwnProperty;var J0=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),Eo=(i,e)=>{for(var t in e)_l(i,t,{get:e[t],enumerable:!0})},K0=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Y0(e))!Z0.call(i,s)&&s!==t&&_l(i,s,{get:()=>e[s],enumerable:!(n=q0(e,s))||n.enumerable});return i};var yf=(i,e,t)=>(t=i!=null?X0($0(i)):{},K0(e||!i||!i.__esModule?_l(t,"default",{value:i,enumerable:!0}):t,i));var Zd=J0((FE,$d)=>{"use strict";var ee={};ee.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ee.localCName=ee.generateIdentifier();ee.splitLines=function(i){return i.trim().split(`
`).map(e=>e.trim())};ee.splitSections=function(i){return i.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};ee.getDescription=function(i){let e=ee.splitSections(i);return e&&e[0]};ee.getMediaSections=function(i){let e=ee.splitSections(i);return e.shift(),e};ee.matchPrefix=function(i,e){return ee.splitLines(i).filter(t=>t.indexOf(e)===0)};ee.parseCandidate=function(i){let e;i.indexOf("a=candidate:")===0?e=i.substring(12).split(" "):e=i.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};ee.writeCandidate=function(i){let e=[];e.push(i.foundation);let t=i.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(i.protocol.toUpperCase()),e.push(i.priority),e.push(i.address||i.ip),e.push(i.port);let n=i.type;return e.push("typ"),e.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(e.push("raddr"),e.push(i.relatedAddress),e.push("rport"),e.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(e.push("ufrag"),e.push(i.usernameFragment||i.ufrag)),"candidate:"+e.join(" ")};ee.parseIceOptions=function(i){return i.substring(14).split(" ")};ee.parseRtpMap=function(i){let e=i.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ee.writeRtpMap=function(i){let e=i.payloadType;i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType);let t=i.channels||i.numChannels||1;return"a=rtpmap:"+e+" "+i.name+"/"+i.clockRate+(t!==1?"/"+t:"")+`\r
`};ee.parseExtmap=function(i){let e=i.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ee.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};ee.parseFmtp=function(i){let e={},t=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[s,...r]=t[n].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};ee.writeFmtp=function(i){let e="",t=i.payloadType;if(i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};ee.parseRtcpFb=function(i){let e=i.substring(i.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ee.writeRtcpFb=function(i){let e="",t=i.payloadType;return i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};ee.parseSsrcMedia=function(i){let e=i.indexOf(" "),t={ssrc:parseInt(i.substring(7,e),10)},n=i.indexOf(":",e);return n>-1?(t.attribute=i.substring(e+1,n),t.value=i.substring(n+1)):t.attribute=i.substring(e+1),t};ee.parseSsrcGroup=function(i){let e=i.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ee.getMid=function(i){let e=ee.matchPrefix(i,"a=mid:")[0];if(e)return e.substring(6)};ee.parseFingerprint=function(i){let e=i.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ee.getDtlsParameters=function(i,e){return{role:"auto",fingerprints:ee.matchPrefix(i+e,"a=fingerprint:").map(ee.parseFingerprint)}};ee.writeDtlsParameters=function(i,e){let t="a=setup:"+e+`\r
`;return i.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};ee.parseCryptoLine=function(i){let e=i.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ee.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?ee.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};ee.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let e=i.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ee.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};ee.getCryptoParameters=function(i,e){return ee.matchPrefix(i+e,"a=crypto:").map(ee.parseCryptoLine)};ee.getIceParameters=function(i,e){let t=ee.matchPrefix(i+e,"a=ice-ufrag:")[0],n=ee.matchPrefix(i+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};ee.writeIceParameters=function(i){let e="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(e+=`a=ice-lite\r
`),e};ee.parseRtpParameters=function(i){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=ee.splitLines(i)[0].split(" ");e.profile=n[2];for(let r=3;r<n.length;r++){let o=n[r],a=ee.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let c=ee.parseRtpMap(a),l=ee.matchPrefix(i,"a=fmtp:"+o+" ");switch(c.parameters=l.length?ee.parseFmtp(l[0]):{},c.rtcpFeedback=ee.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(ee.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}ee.matchPrefix(i,"a=extmap:").forEach(r=>{e.headerExtensions.push(ee.parseExtmap(r))});let s=ee.matchPrefix(i,"a=rtcp-fb:* ").map(ee.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};ee.writeRtpDescription=function(i,e){let t="";t+="m="+i+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=ee.writeRtpMap(s),t+=ee.writeFmtp(s),t+=ee.writeRtcpFb(s)});let n=0;return e.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=ee.writeExtmap(s)}),t};ee.parseRtpEncodingParameters=function(i){let e=[],t=ee.parseRtpParameters(i),n=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=ee.matchPrefix(i,"a=ssrc:").map(h=>ee.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=ee.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let l=ee.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-50*40*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};ee.parseRtcpParameters=function(i){let e={},t=ee.matchPrefix(i,"a=ssrc:").map(r=>ee.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=ee.matchPrefix(i,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let s=ee.matchPrefix(i,"a=rtcp-mux");return e.mux=s.length>0,e};ee.writeRtcpParameters=function(i){let e="";return i.reducedSize&&(e+=`a=rtcp-rsize\r
`),i.mux&&(e+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(e+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),e};ee.parseMsid=function(i){let e,t=ee.matchPrefix(i,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=ee.matchPrefix(i,"a=ssrc:").map(s=>ee.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};ee.parseSctpDescription=function(i){let e=ee.parseMLine(i),t=ee.matchPrefix(i,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let s=ee.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let r=ee.matchPrefix(i,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};ee.writeSctpDescription=function(i,e){let t=[];return i.protocol!=="DTLS/SCTP"?t=["m="+i.kind+" 9 "+i.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+i.kind+" 9 "+i.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ee.generateSessionId=function(){return Math.random().toString().substr(2,22)};ee.writeSessionBoilerplate=function(i,e,t){let n,s=e!==void 0?e:2;return i?n=i:n=ee.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ee.getDirection=function(i,e){let t=ee.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?ee.getDirection(e):"sendrecv"};ee.getKind=function(i){return ee.splitLines(i)[0].split(" ")[0].substring(2)};ee.isRejected=function(i){return i.split(" ",2)[1]==="0"};ee.parseMLine=function(i){let t=ee.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ee.parseOLine=function(i){let t=ee.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ee.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=ee.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof $d=="object"&&($d.exports=ee)});var Au="170";var j0=0,vf=1,Q0=2;var Lp=1,Cu=2,ri=3,Ci=0,sn=1,Wt=2,Wn=0,wi=1,yn=2,_f=3,bf=4,eg=5,Zi=100,tg=101,ng=102,ig=103,sg=104,rg=200,og=201,ag=202,cg=203,ih=204,sh=205,lg=206,hg=207,ug=208,dg=209,fg=210,pg=211,mg=212,gg=213,xg=214,rh=0,oh=1,ah=2,Os=3,ch=4,lh=5,hh=6,uh=7,Up=0,yg=1,vg=2,Ai=0,Ru=1,Pu=2,Iu=3,Xr=4,_g=5,Du=6,Lu=7;var kp=300,Fs=301,Bs=302,dh=303,fh=304,Va=306,ph=1e3,Ki=1001,mh=1002,It=1003,bg=1004;var wo=1005;var Vn=1006,bl=1007;var ji=1008;var li=1009,Np=1010,Op=1011,Cr=1012,Uu=1013,Qi=1014,Gn=1015,jt=1016,ku=1017,Nu=1018,Hs=1020,Fp=35902,Bp=1021,Hp=1022,un=1023,zp=1024,Vp=1025,Us=1026,zs=1027,Ou=1028,Fu=1029,Gp=1030,Bu=1031;var Hu=1033,ia=33776,sa=33777,ra=33778,oa=33779,gh=35840,xh=35841,yh=35842,vh=35843,_h=36196,bh=37492,Mh=37496,Sh=37808,Th=37809,Eh=37810,wh=37811,Ah=37812,Ch=37813,Rh=37814,Ph=37815,Ih=37816,Dh=37817,Lh=37818,Uh=37819,kh=37820,Nh=37821,aa=36492,Oh=36494,Fh=36495,Wp=36283,Bh=36284,Hh=36285,zh=36286;var ca=2300,Vh=2301,Ml=2302,Mf=2400,Sf=2401,Tf=2402;var Mg=3200,Sg=3201;var zu=0,Tg=1,Ti="",mt="srgb",Zs="srgb-linear",Ga="linear",ot="srgb";var fs=7680;var Ef=519,Eg=512,wg=513,Ag=514,Xp=515,Cg=516,Rg=517,Pg=518,Ig=519,Gh=35044,Nt=35048;var wf="300 es",oi=2e3,la=2001,Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sl=Math.PI/180,Wh=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function Dg(i,e){return(i%e+e)%e}function Tl(i,e,t){return(1-t)*i+t*e}function zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Z=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],M=s[1],v=s[4],y=s[7],I=s[2],E=s[5],A=s[8];return r[0]=o*x+a*M+c*I,r[3]=o*g+a*v+c*E,r[6]=o*p+a*y+c*A,r[1]=l*x+h*M+u*I,r[4]=l*g+h*v+u*E,r[7]=l*p+h*y+u*A,r[2]=d*x+f*M+m*I,r[5]=d*g+f*v+m*E,r[8]=d*p+f*y+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(El.makeScale(e,t)),this}rotate(e){return this.premultiply(El.makeRotation(-e)),this}translate(e,t){return this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},El=new $e;function qp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lg(){let i=ha("canvas");return i.style.display="block",i}var Af={};function Mr(i){i in Af||(Af[i]=!0,console.warn(i))}function Ug(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function kg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ng(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var et={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(i.r=ci(i.r),i.g=ci(i.g),i.b=ci(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?Ga:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cf=[.64,.33,.3,.6,.15,.06],Rf=[.2126,.7152,.0722],Pf=[.3127,.329],If=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Df=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[Zs]:{primaries:Cf,whitePoint:Pf,transfer:Ga,toXYZ:If,fromXYZ:Df,luminanceCoefficients:Rf,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:Cf,whitePoint:Pf,transfer:ot,toXYZ:If,fromXYZ:Df,luminanceCoefficients:Rf,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}});var ps,Xh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=ha("canvas")),ps.width=e.width,ps.height=e.height;let n=ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ha("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Og=0,ua=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fg=0,rn=class i extends Ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=Vn,o=ji,a=un,c=li,l=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=ai(),this.name="",this.source=new ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ph:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case mh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ph:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case mh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=kp;rn.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(f+1)/2,I=(p+1)/2,E=(h+d)/4,A=(u+x)/4,R=(m+g)/4;return v>y&&v>I?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=A/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=R/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=A/r,s=R/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qh=class extends Ri{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ua(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Et=class extends qh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yh=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let I=Math.sqrt(v),E=Math.atan2(I,p*M);g=Math.sin(g*E)/I,a=Math.sin(a*E)/I}let y=a*M;if(c=c*g+d*y,l=l*g+f*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new C,Lf=new Xt,hi=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),Co.subVectors(this.max,dr),ms.subVectors(e.a,dr),gs.subVectors(e.b,dr),xs.subVectors(e.c,dr),yi.subVectors(gs,ms),vi.subVectors(xs,gs),Vi.subVectors(ms,xs);let t=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-Vi.z,Vi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,Vi.z,0,-Vi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-Vi.y,Vi.x,0];return!Cl(t,ms,gs,xs,Co)||(t=[1,0,0,0,1,0,0,0,1],!Cl(t,ms,gs,xs,Co))?!1:(Ro.crossVectors(yi,vi),t=[Ro.x,Ro.y,Ro.z],Cl(t,ms,gs,xs,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ei=[new C,new C,new C,new C,new C,new C,new C,new C],Cn=new C,Ao=new hi,ms=new C,gs=new C,xs=new C,yi=new C,vi=new C,Vi=new C,dr=new C,Co=new C,Ro=new C,Gi=new C;function Cl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=e.dot(Gi),l=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Bg=new hi,fr=new C,Rl=new C,Pi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(Rl)),this.expandByPoint(fr.copy(e.center).sub(Rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new C,Pl=new C,Po=new C,_i=new C,Il=new C,Io=new C,Dl=new C,Rr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pl.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(Pl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Po),a=_i.dot(this.direction),c=-_i.dot(Po),l=_i.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pl).addScaledVector(Po,d),f}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,s,r){Il.subVectors(t,e),Io.subVectors(n,e),Dl.crossVectors(Il,Io);let o=this.direction.dot(Dl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,e);let c=a*this.direction.dot(Io.crossVectors(_i,Io));if(c<0)return null;let l=a*this.direction.dot(Il.cross(_i));if(l<0||c+l>o)return null;let h=-a*_i.dot(Dl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,x,g)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),r=1/ys.setFromMatrixColumn(e,1).length(),o=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hg,e,zg)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),bi.crossVectors(n,ln),bi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),bi.crossVectors(n,ln)),bi.normalize(),Do.crossVectors(ln,bi),s[0]=bi.x,s[4]=Do.x,s[8]=ln.x,s[1]=bi.y,s[5]=Do.y,s[9]=ln.y,s[2]=bi.z,s[6]=Do.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],v=n[7],y=n[11],I=n[15],E=s[0],A=s[4],R=s[8],b=s[12],_=s[1],D=s[5],F=s[9],N=s[13],O=s[2],J=s[6],G=s[10],te=s[14],W=s[3],ae=s[7],ue=s[11],be=s[15];return r[0]=o*E+a*_+c*O+l*W,r[4]=o*A+a*D+c*J+l*ae,r[8]=o*R+a*F+c*G+l*ue,r[12]=o*b+a*N+c*te+l*be,r[1]=h*E+u*_+d*O+f*W,r[5]=h*A+u*D+d*J+f*ae,r[9]=h*R+u*F+d*G+f*ue,r[13]=h*b+u*N+d*te+f*be,r[2]=m*E+x*_+g*O+p*W,r[6]=m*A+x*D+g*J+p*ae,r[10]=m*R+x*F+g*G+p*ue,r[14]=m*b+x*N+g*te+p*be,r[3]=M*E+v*_+y*O+I*W,r[7]=M*A+v*D+y*J+I*ae,r[11]=M*R+v*F+y*G+I*ue,r[15]=M*b+v*N+y*te+I*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],M=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,v=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,y=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,I=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,E=t*M+n*v+s*y+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=M*A,e[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*A,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*A,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*A,e[4]=v*A,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*A,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*A,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*A,e[8]=y*A,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*A,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*A,e[12]=I*A,e[13]=(h*x*s-m*u*s+m*n*d-t*x*d-h*n*g+t*u*g)*A,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,M=c*l,v=c*h,y=c*u,I=n.x,E=n.y,A=n.z;return s[0]=(1-(x+p))*I,s[1]=(f+y)*I,s[2]=(m-v)*I,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+p))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(m+v)*A,s[9]=(g-M)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);let l=1/r,h=1/o,u=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=oi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,m;if(a===oi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===la)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=oi){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,f=(n+s)*h,m,x;if(a===oi)m=(o+r)*u,x=-2*u;else if(a===la)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ys=new C,Rn=new tt,Hg=new C(0,0,0),zg=new C(1,1,1),bi=new C,Do=new C,ln=new C,Uf=new tt,kf=new Xt,on=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vg=0,Nf=new C,vs=new Xt,ni=new tt,Lo=new C,pr=new C,Gg=new C,Wg=new Xt,Of=new C(1,0,0),Ff=new C(0,1,0),Bf=new C(0,0,1),Hf={type:"added"},Xg={type:"removed"},_s={type:"childadded",child:null},Ll={type:"childremoved",child:null},Ft=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new on,n=new Xt,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new $e}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(Ff,e)}rotateZ(e){return this.rotateOnAxis(Bf,e)}translateOnAxis(e,t){return Nf.copy(e).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(Ff,e)}translateZ(e){return this.translateOnAxis(Bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lo.copy(e):Lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(pr,Lo,this.up):ni.lookAt(Lo,pr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(ni),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hf),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xg),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hf),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,Gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Wg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ft.DEFAULT_UP=new C(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new C,ii=new C,Ul=new C,si=new C,bs=new C,Ms=new C,zf=new C,kl=new C,Nl=new C,Ol=new C,Fl=new ut,Bl=new ut,Hl=new ut,Ei=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),ii.subVectors(n,t),Ul.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot(ii),c=Pn.dot(Ul),l=ii.dot(ii),h=ii.dot(Ul),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(o,si.y),c.addScaledVector(a,si.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Fl.setScalar(0),Bl.setScalar(0),Hl.setScalar(0),Fl.fromBufferAttribute(e,t),Bl.fromBufferAttribute(e,n),Hl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fl,r.x),o.addScaledVector(Bl,r.y),o.addScaledVector(Hl,r.z),o}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),ii.subVectors(e,t),Pn.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Pn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;bs.subVectors(s,n),Ms.subVectors(r,n),kl.subVectors(e,n);let c=bs.dot(kl),l=Ms.dot(kl);if(c<=0&&l<=0)return t.copy(n);Nl.subVectors(e,s);let h=bs.dot(Nl),u=Ms.dot(Nl);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(bs,o);Ol.subVectors(e,r);let f=bs.dot(Ol),m=Ms.dot(Ol);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ms,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return zf.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(zf,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(bs,o).addScaledVector(Ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function zl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=Dg(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=zl(o,r,e+1/3),this.g=zl(o,r,e),this.b=zl(o,r,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=Yp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return et.fromWorkingColorSpace(Gt.copy(this),e),Math.round(Ot(Gt.r*255,0,255))*65536+Math.round(Ot(Gt.g*255,0,255))*256+Math.round(Ot(Gt.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Gt.copy(this),t);let n=Gt.r,s=Gt.g,r=Gt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=mt){et.fromWorkingColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,s=Gt.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Uo);let n=Tl(Mi.h,Uo.h,t),s=Tl(Mi.s,Uo.s,t),r=Tl(Mi.l,Uo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new me;me.NAMES=Yp;var qg=0,Xn=class extends Ri{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=ai(),this.name="",this.blending=wi,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ih&&(n.blendSrc=this.blendSrc),this.blendDst!==sh&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ef&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bt=class extends Xn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new C,ko=new Z,ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ko.fromBufferAttribute(this,t),ko.applyMatrix3(e),this.setXY(t,ko.x,ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gh&&(e.usage=this.usage),e}};var fa=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pa=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yg=0,xn=new tt,Vl=new Ft,Ss=new C,hn=new hi,mr=new hi,kt=new C,lt=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qp(e)?pa:fa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(hn.min,mr.min),hn.expandByPoint(kt),kt.addVectors(hn.max,mr.max),hn.expandByPoint(kt)):(hn.expandByPoint(mr.min),hn.expandByPoint(mr.max))}hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)kt.fromBufferAttribute(a,l),c&&(Ss.fromBufferAttribute(e,l),kt.add(Ss)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new C,c[R]=new C;let l=new C,h=new C,u=new C,d=new Z,f=new Z,m=new Z,x=new C,g=new C;function p(R,b,_){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,_),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),a[R].add(x),a[b].add(x),a[_].add(x),c[R].add(g),c[b].add(g),c[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,b=M.length;R<b;++R){let _=M[R],D=_.start,F=_.count;for(let N=D,O=D+F;N<O;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new C,y=new C,I=new C,E=new C;function A(R){I.fromBufferAttribute(s,R),E.copy(I);let b=a[R];v.copy(b),v.sub(I.multiplyScalar(I.dot(b))).normalize(),y.crossVectors(E,b);let D=y.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,D)}for(let R=0,b=M.length;R<b;++R){let _=M[R],D=_.start,F=_.count;for(let N=D,O=D+F;N<O;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vf=new tt,Wi=new Rr,No=new Pi,Gf=new C,Oo=new C,Fo=new C,Bo=new C,Gl=new C,Ho=new C,Wf=new C,zo=new C,Ke=class extends Ft{constructor(e=new lt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Gl.fromBufferAttribute(u,e),o?Ho.addScaledVector(Gl,h):Ho.addScaledVector(Gl.sub(t),h))}t.add(Ho)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(No.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(No,Gf)===null||Wi.origin.distanceToSquared(Gf)>(e.far-e.near)**2))&&(Vf.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(Vf),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,I=v;y<I;y+=3){let E=a.getX(y),A=a.getX(y+1),R=a.getX(y+2);s=Vo(this,p,e,n,l,h,u,E,A,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let M=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=Vo(this,o,e,n,l,h,u,M,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,I=v;y<I;y+=3){let E=y,A=y+1,R=y+2;s=Vo(this,p,e,n,l,h,u,E,A,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let M=g,v=g+1,y=g+2;s=Vo(this,o,e,n,l,h,u,M,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function $g(i,e,t,n,s,r,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ci,a),c===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(zo);return l<t.near||l>t.far?null:{distance:l,point:zo.clone(),object:i}}function Vo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Oo),i.getVertexPosition(c,Fo),i.getVertexPosition(l,Bo);let h=$g(i,e,t,n,Oo,Fo,Bo,Wf);if(h){let u=new C;Ei.getBarycoord(Wf,Oo,Fo,Bo,u),s&&(h.uv=Ei.getInterpolatedAttribute(s,a,c,l,u,new Z)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,a,c,l,u,new Z)),o&&(h.normal=Ei.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new C,materialIndex:0};Ei.getNormal(Oo,Fo,Bo,d.normal),h.face=d,h.barycoord=u}return h}var Dn=class i extends lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function m(x,g,p,M,v,y,I,E,A,R,b){let _=y/A,D=I/R,F=y/2,N=I/2,O=E/2,J=A+1,G=R+1,te=0,W=0,ae=new C;for(let ue=0;ue<G;ue++){let be=ue*D-N;for(let re=0;re<J;re++){let Se=re*_-F;ae[x]=Se*M,ae[g]=be*v,ae[p]=O,l.push(ae.x,ae.y,ae.z),ae[x]=0,ae[g]=0,ae[p]=E>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(re/A),u.push(1-ue/R),te+=1}}for(let ue=0;ue<R;ue++)for(let be=0;be<A;be++){let re=d+be+J*ue,Se=d+be+J*(ue+1),H=d+(be+1)+J*(ue+1),K=d+(be+1)+J*ue;c.push(re,Se,K),c.push(Se,H,K),W+=6}a.addGroup(f,W,b),f+=W,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function Zg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $p(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var $n={clone:Vs,merge:Kt},Jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends Xn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=Zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ma=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new C,Xf=new Z,qf=new Z,At=class extends ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wh*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Xf,qf),t.subVectors(qf,Xf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ts=-90,Es=1,$h=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new At(Ts,Es,e,t);s.layers=this.layers,this.add(s);let r=new At(Ts,Es,e,t);r.layers=this.layers,this.add(r);let o=new At(Ts,Es,e,t);o.layers=this.layers,this.add(o);let a=new At(Ts,Es,e,t);a.layers=this.layers,this.add(a);let c=new At(Ts,Es,e,t);c.layers=this.layers,this.add(c);let l=new At(Ts,Es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ga=class extends rn{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zh=class extends Et{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ga(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Wn});r.uniforms.tEquirect.value=t;let o=new Ke(s,r),a=t.minFilter;return t.minFilter===ji&&(t.minFilter=Vn),new $h(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Wl=new C,jg=new C,Qg=new $e,In=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wl.subVectors(n,t).cross(jg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qg.getNormalMatrix(e),s=this.coplanarPoint(Wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Pi,Go=new C,Ir=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,o=new In){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],M=s[13],v=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,g-f,y-p).normalize(),n[1].setComponents(c+r,d+l,g+f,y+p).normalize(),n[2].setComponents(c+o,d+h,g+m,y+M).normalize(),n[3].setComponents(c-o,d-h,g-m,y-M).normalize(),n[4].setComponents(c-a,d-u,g-x,y-v).normalize(),t===oi)n[5].setComponents(c+a,d+u,g+x,y+v).normalize();else if(t===la)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Go.x=s.normal.x>0?e.max.x:e.min.x,Go.y=s.normal.y>0?e.max.y:e.min.y,Go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ex(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var vn=class i extends lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let M=p*d-o;for(let v=0;v<l;v++){let y=v*u-r;m.push(y,-M,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let v=M+l*p,y=M+l*(p+1),I=M+1+l*(p+1),E=M+1+l*p;f.push(v,y,E),f.push(y,I,E)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tx=`#define PI 3.141592653589793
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qx=`uniform bool receiveShadow;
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
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jx=`PhysicalMaterial material;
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
#endif`,Qx=`struct PhysicalMaterial {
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
}`,ey=`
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hy=`#if defined( USE_POINTS_UV )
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
#endif`,uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,py=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,my=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`#ifdef USE_MORPHTARGETS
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
#endif`,xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sy=`#ifdef USE_NORMALMAP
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
#endif`,Ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ry=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,By=`float getShadowMask() {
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
}`,Hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,Vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$y=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`#include <common>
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
}`,av=`#if DEPTH_PACKING == 3200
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
}`,cv=`#define DISTANCE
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
}`,lv=`#define DISTANCE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`uniform float scale;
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#define LAMBERT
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
}`,xv=`#define LAMBERT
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
}`,yv=`#define MATCAP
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
}`,vv=`#define MATCAP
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
}`,_v=`#define NORMAL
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
}`,bv=`#define NORMAL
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
}`,Mv=`#define PHONG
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
}`,Sv=`#define PHONG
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
}`,Tv=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
}`,wv=`#define TOON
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
}`,Av=`#define TOON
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
}`,Cv=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 color;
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
}`,Dv=`uniform float rotation;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:tx,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:sx,alphatest_fragment:rx,alphatest_pars_fragment:ox,aomap_fragment:ax,aomap_pars_fragment:cx,batching_pars_vertex:lx,batching_vertex:hx,begin_vertex:ux,beginnormal_vertex:dx,bsdfs:fx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:yx,clipping_planes_vertex:vx,color_fragment:_x,color_pars_fragment:bx,color_pars_vertex:Mx,color_vertex:Sx,common:Tx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:wx,displacementmap_pars_vertex:Ax,displacementmap_vertex:Cx,emissivemap_fragment:Rx,emissivemap_pars_fragment:Px,colorspace_fragment:Ix,colorspace_pars_fragment:Dx,envmap_fragment:Lx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:kx,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:Yx,envmap_vertex:Ox,fog_vertex:Fx,fog_pars_vertex:Bx,fog_fragment:Hx,fog_pars_fragment:zx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Gx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:Xx,lights_pars_begin:qx,lights_toon_fragment:$x,lights_toon_pars_fragment:Zx,lights_phong_fragment:Jx,lights_phong_pars_fragment:Kx,lights_physical_fragment:jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:ey,lights_fragment_maps:ty,lights_fragment_end:ny,logdepthbuf_fragment:iy,logdepthbuf_pars_fragment:sy,logdepthbuf_pars_vertex:ry,logdepthbuf_vertex:oy,map_fragment:ay,map_pars_fragment:cy,map_particle_fragment:ly,map_particle_pars_fragment:hy,metalnessmap_fragment:uy,metalnessmap_pars_fragment:dy,morphinstance_vertex:fy,morphcolor_vertex:py,morphnormal_vertex:my,morphtarget_pars_vertex:gy,morphtarget_vertex:xy,normal_fragment_begin:yy,normal_fragment_maps:vy,normal_pars_fragment:_y,normal_pars_vertex:by,normal_vertex:My,normalmap_pars_fragment:Sy,clearcoat_normal_fragment_begin:Ty,clearcoat_normal_fragment_maps:Ey,clearcoat_pars_fragment:wy,iridescence_pars_fragment:Ay,opaque_fragment:Cy,packing:Ry,premultiplied_alpha_fragment:Py,project_vertex:Iy,dithering_fragment:Dy,dithering_pars_fragment:Ly,roughnessmap_fragment:Uy,roughnessmap_pars_fragment:ky,shadowmap_pars_fragment:Ny,shadowmap_pars_vertex:Oy,shadowmap_vertex:Fy,shadowmask_pars_fragment:By,skinbase_vertex:Hy,skinning_pars_vertex:zy,skinning_vertex:Vy,skinnormal_vertex:Gy,specularmap_fragment:Wy,specularmap_pars_fragment:Xy,tonemapping_fragment:qy,tonemapping_pars_fragment:Yy,transmission_fragment:$y,transmission_pars_fragment:Zy,uv_pars_fragment:Jy,uv_pars_vertex:Ky,uv_vertex:jy,worldpos_vertex:Qy,background_vert:ev,background_frag:tv,backgroundCube_vert:nv,backgroundCube_frag:iv,cube_vert:sv,cube_frag:rv,depth_vert:ov,depth_frag:av,distanceRGBA_vert:cv,distanceRGBA_frag:lv,equirect_vert:hv,equirect_frag:uv,linedashed_vert:dv,linedashed_frag:fv,meshbasic_vert:pv,meshbasic_frag:mv,meshlambert_vert:gv,meshlambert_frag:xv,meshmatcap_vert:yv,meshmatcap_frag:vv,meshnormal_vert:_v,meshnormal_frag:bv,meshphong_vert:Mv,meshphong_frag:Sv,meshphysical_vert:Tv,meshphysical_frag:Ev,meshtoon_vert:wv,meshtoon_frag:Av,points_vert:Cv,points_frag:Rv,shadow_vert:Pv,shadow_frag:Iv,sprite_vert:Dv,sprite_frag:Lv},de={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Hn={basic:{uniforms:Kt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Kt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new me(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Kt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Kt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Kt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new me(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Kt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Kt([de.points,de.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Kt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Kt([de.common,de.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Kt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Kt([de.sprite,de.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Kt([de.common,de.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Kt([de.lights,de.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Hn.physical={uniforms:Kt([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Wo={r:0,b:0,g:0},qi=new on,Uv=new tt;function kv(i,e,t,n,s,r,o){let a=new me(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,y=m(M);y===null?p(a,c):y&&y.isColor&&(p(y,1),v=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===Va)?(h===void 0&&(h=new Ke(new Dn(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:Vs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(v.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(qi)),h.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ke(new vn(2,2),new dt({name:"BackgroundMaterial",uniforms:Vs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(Wo,$p(i)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:g}}function Nv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(_,D,F,N,O){let J=!1,G=u(N,F,D);r!==G&&(r=G,l(r.object)),J=f(_,N,F,O),J&&m(_,N,F,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(_,D,F,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,D,F){let N=F.wireframe===!0,O=n[_.id];O===void 0&&(O={},n[_.id]=O);let J=O[D.id];J===void 0&&(J={},O[D.id]=J);let G=J[N];return G===void 0&&(G=d(c()),J[N]=G),G}function d(_){let D=[],F=[],N=[];for(let O=0;O<t;O++)D[O]=0,F[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:N,object:_,attributes:{},index:null}}function f(_,D,F,N){let O=r.attributes,J=D.attributes,G=0,te=F.getAttributes();for(let W in te)if(te[W].location>=0){let ue=O[W],be=J[W];if(be===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(be=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(be=_.instanceColor)),ue===void 0||ue.attribute!==be||be&&ue.data!==be.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function m(_,D,F,N){let O={},J=D.attributes,G=0,te=F.getAttributes();for(let W in te)if(te[W].location>=0){let ue=J[W];ue===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor));let be={};be.attribute=ue,ue&&ue.data&&(be.data=ue.data),O[W]=be,G++}r.attributes=O,r.attributesNum=G,r.index=N}function x(){let _=r.newAttributes;for(let D=0,F=_.length;D<F;D++)_[D]=0}function g(_){p(_,0)}function p(_,D){let F=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;F[_]=1,N[_]===0&&(i.enableVertexAttribArray(_),N[_]=1),O[_]!==D&&(i.vertexAttribDivisor(_,D),O[_]=D)}function M(){let _=r.newAttributes,D=r.enabledAttributes;for(let F=0,N=D.length;F<N;F++)D[F]!==_[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function v(_,D,F,N,O,J,G){G===!0?i.vertexAttribIPointer(_,D,F,O,J):i.vertexAttribPointer(_,D,F,N,O,J)}function y(_,D,F,N){x();let O=N.attributes,J=F.getAttributes(),G=D.defaultAttributeValues;for(let te in J){let W=J[te];if(W.location>=0){let ae=O[te];if(ae===void 0&&(te==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),te==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor)),ae!==void 0){let ue=ae.normalized,be=ae.itemSize,re=e.get(ae);if(re===void 0)continue;let Se=re.buffer,H=re.type,K=re.bytesPerElement,he=H===i.INT||H===i.UNSIGNED_INT||ae.gpuType===Uu;if(ae.isInterleavedBufferAttribute){let ie=ae.data,Re=ie.stride,ke=ae.offset;if(ie.isInstancedInterleavedBuffer){for(let Ne=0;Ne<W.locationSize;Ne++)p(W.location+Ne,ie.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ne=0;Ne<W.locationSize;Ne++)g(W.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let Ne=0;Ne<W.locationSize;Ne++)v(W.location+Ne,be/W.locationSize,H,ue,Re*K,(ke+be/W.locationSize*Ne)*K,he)}else{if(ae.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)p(W.location+ie,ae.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ie=0;ie<W.locationSize;ie++)g(W.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let ie=0;ie<W.locationSize;ie++)v(W.location+ie,be/W.locationSize,H,ue,be*K,be/W.locationSize*ie*K,he)}}else if(G!==void 0){let ue=G[te];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(W.location,ue);break;case 3:i.vertexAttrib3fv(W.location,ue);break;case 4:i.vertexAttrib4fv(W.location,ue);break;default:i.vertexAttrib1fv(W.location,ue)}}}}M()}function I(){R();for(let _ in n){let D=n[_];for(let F in D){let N=D[F];for(let O in N)h(N[O].object),delete N[O];delete D[F]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let D=n[_.id];for(let F in D){let N=D[F];for(let O in N)h(N[O].object),delete N[O];delete D[F]}delete n[_.id]}function A(_){for(let D in n){let F=n[D];if(F[_.id]===void 0)continue;let N=F[_.id];for(let O in N)h(N[O].object),delete N[O];delete F[_.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Ov(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Fv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==li&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Gn&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:I,maxSamples:E}}function Bv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new In,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let M=r?0:n,v=M*4,y=p.clippingState||null;c.value=y,y=h(m,d,v,f);for(let I=0;I!==v;++I)y[I]=t[I];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Hv(i){let e=new WeakMap;function t(o,a){return a===dh?o.mapping=Fs:a===fh&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===dh||a===fh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Zh(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ii=class extends ma{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ds=4,Yf=[.125,.215,.35,.446,.526,.582],Ji=20,Xl=new Ii,$f=new me,ql=null,Yl=0,$l=0,Zl=!1,$i=(1+Math.sqrt(5))/2,ws=1/$i,Zf=[new C(-$i,ws,0),new C($i,ws,0),new C(-ws,0,$i),new C(ws,0,$i),new C(0,$i,-ws),new C(0,$i,ws),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ql,Yl,$l),this._renderer.xr.enabled=Zl,e.scissorTest=!1,Xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:jt,format:un,colorSpace:Zs,depthBuffer:!1},s=Jf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zv(r)),this._blurMaterial=Vv(r,e,t)}return s}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Xl)}_sceneToCubeUV(e,t,n,s){let a=new At(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor($f),h.toneMapping=Ai,h.autoClear=!1;let f=new Bt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new Ke(new Dn,f),x=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy($f),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;Xo(s,M*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Fs||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Xo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Xl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zf[(s-r-1)%Zf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ke(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ji-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Ji;g>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ji}`);let p=[],M=0;for(let A=0;A<Ji;++A){let R=A/x,b=Math.exp(-R*R/2);p.push(b),A===0?M+=b:A<g&&(M+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let y=this._sizeLods[s],I=3*y*(s>v-Ds?s-v+Ds:0),E=4*(this._cubeSize-y);Xo(t,I,E,3*y,2*y),c.setRenderTarget(t),c.render(u,Xl)}};function zv(i){let e=[],t=[],n=[],s=i,r=i-Ds+1+Yf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ds?c=Yf[o-i+Ds-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*f),v=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,R=E>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];M.set(b,x*m*E),v.set(d,g*m*E);let _=[E,E,E,E,E,E];y.set(_,p*m*E)}let I=new lt;I.setAttribute("position",new ct(M,x)),I.setAttribute("uv",new ct(v,g)),I.setAttribute("faceIndex",new ct(y,p)),e.push(I),s>Ds&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jf(i,e,t){let n=new Et(i,e,t);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vv(i,e,t){let n=new Float32Array(Ji),s=new C(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Kf(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function jf(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Vu(){return`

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
	`}function Gv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===dh||c===fh,h=c===Fs||c===Bs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new xa(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new xa(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Wv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xv(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let v=0,y=M.length;v<y;v+=3){let I=M[v+0],E=M[v+1],A=M[v+2];d.push(I,E,E,A,A,I)}}else if(m!==void 0){let M=m.array;x=m.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let I=v+0,E=v+1,A=v+2;d.push(I,E,E,A,A,I)}}else return;let g=new(qp(d)?pa:fa)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function qv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Yv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $v(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,I=1;y>e.maxTextureSize&&(I=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*I*4*u),A=new da(E,y,I,u);A.type=Gn,A.needsUpdate=!0;let R=v*4;for(let _=0;_<u;_++){let D=g[_],F=p[_],N=M[_],O=y*I*4*_;for(let J=0;J<D.count;J++){let G=J*R;f===!0&&(s.fromBufferAttribute(D,J),E[O+G+0]=s.x,E[O+G+1]=s.y,E[O+G+2]=s.z,E[O+G+3]=0),m===!0&&(s.fromBufferAttribute(F,J),E[O+G+4]=s.x,E[O+G+5]=s.y,E[O+G+6]=s.z,E[O+G+7]=0),x===!0&&(s.fromBufferAttribute(N,J),E[O+G+8]=s.x,E[O+G+9]=s.y,E[O+G+10]=s.z,E[O+G+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Z(y,I)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Gs=class extends rn{constructor(e,t,n,s,r,o,a,c,l,h=Us){if(h!==Us&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Us&&(n=Qi),n===void 0&&h===zs&&(n=Hs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:It,this.minFilter=c!==void 0?c:It,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jp=new rn,Qf=new Gs(1,1),Kp=new da,jp=new Yh,Qp=new ga,ep=[],tp=[],np=new Float32Array(16),ip=new Float32Array(9),sp=new Float32Array(4);function Js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ep[s];if(r===void 0&&(r=new Float32Array(s),ep[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wa(i,e){let t=tp[e];t===void 0&&(t=new Int32Array(e),tp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function e_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;sp.set(n),i.uniformMatrix2fv(this.addr,!1,sp),Lt(t,n)}}function t_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;ip.set(n),i.uniformMatrix3fv(this.addr,!1,ip),Lt(t,n)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;np.set(n),i.uniformMatrix4fv(this.addr,!1,np),Lt(t,n)}}function i_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function a_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function u_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qf.compareFunction=Xp,r=Qf):r=Jp,t.setTexture2D(e||r,s)}function d_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jp,s)}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Qp,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kp,s)}function m_(i){switch(i){case 5126:return Jv;case 35664:return Kv;case 35665:return jv;case 35666:return Qv;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return c_;case 36295:return l_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(i,e){i.uniform1fv(this.addr,e)}function x_(i,e){let t=Js(e,this.size,2);i.uniform2fv(this.addr,t)}function y_(i,e){let t=Js(e,this.size,3);i.uniform3fv(this.addr,t)}function v_(i,e){let t=Js(e,this.size,4);i.uniform4fv(this.addr,t)}function __(i,e){let t=Js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function b_(i,e){let t=Js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M_(i,e){let t=Js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function S_(i,e){i.uniform1iv(this.addr,e)}function T_(i,e){i.uniform2iv(this.addr,e)}function E_(i,e){i.uniform3iv(this.addr,e)}function w_(i,e){i.uniform4iv(this.addr,e)}function A_(i,e){i.uniform1uiv(this.addr,e)}function C_(i,e){i.uniform2uiv(this.addr,e)}function R_(i,e){i.uniform3uiv(this.addr,e)}function P_(i,e){i.uniform4uiv(this.addr,e)}function I_(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Jp,r[o])}function D_(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||jp,r[o])}function L_(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Qp,r[o])}function U_(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Kp,r[o])}function k_(i){switch(i){case 5126:return g_;case 35664:return x_;case 35665:return y_;case 35666:return v_;case 35674:return __;case 35675:return b_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return w_;case 5125:return A_;case 36294:return C_;case 36295:return R_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return U_}}var Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m_(t.type)}},Kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k_(t.type)}},jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function rp(i,e){i.seq.push(e),i.map[e.id]=e}function N_(i,e,t){let n=i.name,s=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),o=Jl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){rp(t,l===void 0?new Jh(a,i,e):new Kh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new jh(a),rp(t,u)),t=u}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);N_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var O_=37297,F_=0;function B_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ap=new $e;function H_(i){et._getMatrix(ap,et.workingColorSpace,i);let e=`mat3( ${ap.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case Ga:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+B_(i.getShaderSource(e),o)}else return s}function z_(i,e){let t=H_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function V_(i,e){let t;switch(e){case Ru:t="Linear";break;case Pu:t="Reinhard";break;case Iu:t="Cineon";break;case Xr:t="ACESFilmic";break;case Du:t="AgX";break;case Lu:t="Neutral";break;case _g:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qo=new C;function G_(){et.getLuminanceCoefficients(qo);let i=qo.x.toFixed(4),e=qo.y.toFixed(4),t=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function X_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Sr(i){return i!==""}function lp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(i){return i.replace(Y_,Z_)}var $_=new Map;function Z_(i,e){let t=Je[e];if(t===void 0){let n=$_.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qh(t)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function up(i){return i.replace(J_,K_)}function K_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function j_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function Q_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case Bs:e="ENVMAP_TYPE_CUBE";break;case Va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function eb(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function tb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Up:e="ENVMAP_BLENDING_MULTIPLY";break;case yg:e="ENVMAP_BLENDING_MIX";break;case vg:e="ENVMAP_BLENDING_ADD";break}return e}function nb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ib(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=j_(t),l=Q_(t),h=eb(t),u=tb(t),d=nb(t),f=W_(t),m=X_(r),x=s.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Sr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Sr).join(`
`),p.length>0&&(p+=`
`)):(g=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),p=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ai?V_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,z_("linearToOutputTexel",t.outputColorSpace),G_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sr).join(`
`)),o=Qh(o),o=lp(o,t),o=hp(o,t),a=Qh(a),a=lp(a,t),a=hp(a,t),o=up(o),a=up(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+g+o,y=M+p+a,I=op(s,s.VERTEX_SHADER,v),E=op(s,s.FRAGMENT_SHADER,y);s.attachShader(x,I),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(D){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(I).trim(),O=s.getShaderInfoLog(E).trim(),J=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,E);else{let te=cp(s,I,"vertex"),W=cp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+te+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||O==="")&&(G=!1);G&&(D.diagnostics={runnable:J,programLog:F,vertexShader:{log:N,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(I),s.deleteShader(E),R=new Ns(s,x),b=q_(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,O_)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=E,this}var sb=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=sb++,this.code=e,this.usedTimes=0}};function rb(i,e,t,n,s,r,o){let a=new Pr,c=new eu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,_,D,F,N){let O=F.fog,J=N.geometry,G=b.isMeshStandardMaterial?F.environment:null,te=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),W=te&&te.mapping===Va?te.image.height:null,ae=m[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ue=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,be=ue!==void 0?ue.length:0,re=0;J.morphAttributes.position!==void 0&&(re=1),J.morphAttributes.normal!==void 0&&(re=2),J.morphAttributes.color!==void 0&&(re=3);let Se,H,K,he;if(ae){let at=Hn[ae];Se=at.vertexShader,H=at.fragmentShader}else Se=b.vertexShader,H=b.fragmentShader,c.update(b),K=c.getVertexShaderID(b),he=c.getFragmentShaderID(b);let ie=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),ke=N.isInstancedMesh===!0,Ne=N.isBatchedMesh===!0,Ge=!!b.map,q=!!b.matcap,se=!!te,P=!!b.aoMap,Te=!!b.lightMap,ne=!!b.bumpMap,_e=!!b.normalMap,le=!!b.displacementMap,Ue=!!b.emissiveMap,ye=!!b.metalnessMap,w=!!b.roughnessMap,S=b.anisotropy>0,B=b.clearcoat>0,Y=b.dispersion>0,Q=b.iridescence>0,$=b.sheen>0,Ce=b.transmission>0,fe=S&&!!b.anisotropyMap,Me=B&&!!b.clearcoatMap,Qe=B&&!!b.clearcoatNormalMap,oe=B&&!!b.clearcoatRoughnessMap,Ee=Q&&!!b.iridescenceMap,Fe=Q&&!!b.iridescenceThicknessMap,ze=$&&!!b.sheenColorMap,we=$&&!!b.sheenRoughnessMap,nt=!!b.specularMap,Ze=!!b.specularColorMap,ft=!!b.specularIntensityMap,L=Ce&&!!b.transmissionMap,pe=Ce&&!!b.thicknessMap,X=!!b.gradientMap,j=!!b.alphaMap,ve=b.alphaTest>0,ge=!!b.alphaHash,qe=!!b.extensions,St=Ai;b.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(St=i.toneMapping);let zt={shaderID:ae,shaderType:b.type,shaderName:b.name,vertexShader:Se,fragmentShader:H,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:he,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ne,batchingColor:Ne&&N._colorsTexture!==null,instancing:ke,instancingColor:ke&&N.instanceColor!==null,instancingMorph:ke&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Zs,alphaToCoverage:!!b.alphaToCoverage,map:Ge,matcap:q,envMap:se,envMapMode:se&&te.mapping,envMapCubeUVHeight:W,aoMap:P,lightMap:Te,bumpMap:ne,normalMap:_e,displacementMap:d&&le,emissiveMap:Ue,normalMapObjectSpace:_e&&b.normalMapType===Tg,normalMapTangentSpace:_e&&b.normalMapType===zu,metalnessMap:ye,roughnessMap:w,anisotropy:S,anisotropyMap:fe,clearcoat:B,clearcoatMap:Me,clearcoatNormalMap:Qe,clearcoatRoughnessMap:oe,dispersion:Y,iridescence:Q,iridescenceMap:Ee,iridescenceThicknessMap:Fe,sheen:$,sheenColorMap:ze,sheenRoughnessMap:we,specularMap:nt,specularColorMap:Ze,specularIntensityMap:ft,transmission:Ce,transmissionMap:L,thicknessMap:pe,gradientMap:X,opaque:b.transparent===!1&&b.blending===wi&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:ve,alphaHash:ge,combine:b.combine,mapUv:Ge&&x(b.map.channel),aoMapUv:P&&x(b.aoMap.channel),lightMapUv:Te&&x(b.lightMap.channel),bumpMapUv:ne&&x(b.bumpMap.channel),normalMapUv:_e&&x(b.normalMap.channel),displacementMapUv:le&&x(b.displacementMap.channel),emissiveMapUv:Ue&&x(b.emissiveMap.channel),metalnessMapUv:ye&&x(b.metalnessMap.channel),roughnessMapUv:w&&x(b.roughnessMap.channel),anisotropyMapUv:fe&&x(b.anisotropyMap.channel),clearcoatMapUv:Me&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(b.sheenRoughnessMap.channel),specularMapUv:nt&&x(b.specularMap.channel),specularColorMapUv:Ze&&x(b.specularColorMap.channel),specularIntensityMapUv:ft&&x(b.specularIntensityMap.channel),transmissionMapUv:L&&x(b.transmissionMap.channel),thicknessMapUv:pe&&x(b.thicknessMap.channel),alphaMapUv:j&&x(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(_e||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!J.attributes.uv&&(Ge||j),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:N.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:re,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:Ge&&b.map.isVideoTexture===!0&&et.getTransfer(b.map.colorSpace)===ot,decodeVideoTextureEmissive:Ue&&b.emissiveMap.isVideoTexture===!0&&et.getTransfer(b.emissiveMap.colorSpace)===ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wt,flipSided:b.side===sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&b.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)_.push(D),_.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(M(_,b),v(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function v(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let _=m[b.type],D;if(_){let F=Hn[_];D=$n.clone(F.uniforms)}else D=b.uniforms;return D}function I(b,_){let D;for(let F=0,N=h.length;F<N;F++){let O=h[F];if(O.cacheKey===_){D=O,++D.usedTimes;break}}return D===void 0&&(D=new ib(i,_,b,r),h.push(D)),D}function E(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:R}}function ob(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ab(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||ab),n.length>1&&n.sort(d||fp),s.length>1&&s.sort(d||fp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function cb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new pp,i.set(n,[o])):s>=r.length?(o=new pp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function lb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new me};break;case"SpotLight":t={position:new C,direction:new C,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function hb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ub=0;function db(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fb(i){let e=new lb,t=hb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new tt,o=new tt;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,M=0,v=0,y=0,I=0,E=0,A=0;l.sort(db);for(let b=0,_=l.length;b<_;b++){let D=l[b],F=D.color,N=D.intensity,O=D.distance,J=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*N,u+=F.g*N,d+=F.b*N;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],N);A++}else if(D.isDirectionalLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,W=t.get(D);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=D.shadow.matrix,M++}n.directional[f]=G,f++}else if(D.isSpotLight){let G=e.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(F).multiplyScalar(N),G.distance=O,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[x]=G;let te=D.shadow;if(D.map&&(n.spotLightMap[I]=D.map,I++,te.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[x]=te.matrix,D.castShadow){let W=t.get(D);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=J,y++}x++}else if(D.isRectAreaLight){let G=e.get(D);G.color.copy(F).multiplyScalar(N),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=G,g++}else if(D.isPointLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){let te=D.shadow,W=t.get(D);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,W.shadowCameraNear=te.camera.near,W.shadowCameraFar=te.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=D.shadow.matrix,v++}n.point[m]=G,m++}else if(D.isHemisphereLight){let G=e.get(D);G.skyColor.copy(D.color).multiplyScalar(N),G.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[p]=G,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==I||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+I-E,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=I,R.numLightProbes=A,n.version=ub++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function mp(i){let e=new fb(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function pb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new mp(i),e.set(s,[a])):r>=o.length?(a=new mp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var nu=class extends Xn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},iu=class extends Xn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gb=`uniform sampler2D shadow_pass;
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
}`;function xb(i,e,t){let n=new Ir,s=new Z,r=new Z,o=new ut,a=new nu({depthPacking:Sg}),c=new iu,l={},h=t.maxTextureSize,u={[Ci]:sn,[sn]:Ci,[Wt]:Wt},d=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:mb,fragmentShader:gb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new lt;m.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ke(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lp;let p=this.type;this.render=function(E,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),_=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Wn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=p!==ri&&this.type===ri,O=p===ri&&this.type!==ri;for(let J=0,G=E.length;J<G;J++){let te=E[J],W=te.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ae=W.getFrameExtents();if(s.multiply(ae),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,W.mapSize.y=r.y)),W.map===null||N===!0||O===!0){let be=this.type!==ri?{minFilter:It,magFilter:It}:{};W.map!==null&&W.map.dispose(),W.map=new Et(s.x,s.y,be),W.map.texture.name=te.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ue=W.getViewportCount();for(let be=0;be<ue;be++){let re=W.getViewport(be);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),F.viewport(o),W.updateMatrices(te,be),n=W.getFrustum(),y(A,R,W.camera,te,this.type)}W.isPointLightShadow!==!0&&this.type===ri&&M(W,R),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,_,D)};function M(E,A){let R=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Et(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,R,f,x,null)}function v(E,A,R,b){let _=null,D=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)_=D;else if(_=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let F=_.uuid,N=A.uuid,O=l[F];O===void 0&&(O={},l[F]=O);let J=O[N];J===void 0&&(J=_.clone(),O[N]=J,A.addEventListener("dispose",I)),_=J}if(_.visible=A.visible,_.wireframe=A.wireframe,b===ri?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let F=i.properties.get(_);F.light=R}return _}function y(E,A,R,b,_){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===ri)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let N=e.update(E),O=E.material;if(Array.isArray(O)){let J=N.groups;for(let G=0,te=J.length;G<te;G++){let W=J[G],ae=O[W.materialIndex];if(ae&&ae.visible){let ue=v(E,ae,b,_);E.onBeforeShadow(i,E,A,R,N,ue,W),i.renderBufferDirect(R,null,N,ue,E,W),E.onAfterShadow(i,E,A,R,N,ue,W)}}}else if(O.visible){let J=v(E,O,b,_);E.onBeforeShadow(i,E,A,R,N,J,null),i.renderBufferDirect(R,null,N,J,E,null),E.onAfterShadow(i,E,A,R,N,J,null)}}let F=E.children;for(let N=0,O=F.length;N<O;N++)y(F[N],A,R,b,_)}function I(E){E.target.removeEventListener("dispose",I);for(let R in l){let b=l[R],_=E.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var yb={[rh]:oh,[ah]:hh,[ch]:uh,[Os]:lh,[oh]:rh,[hh]:ah,[uh]:ch,[lh]:Os};function vb(i,e){function t(){let L=!1,pe=new ut,X=null,j=new ut(0,0,0,0);return{setMask:function(ve){X!==ve&&!L&&(i.colorMask(ve,ve,ve,ve),X=ve)},setLocked:function(ve){L=ve},setClear:function(ve,ge,qe,St,zt){zt===!0&&(ve*=St,ge*=St,qe*=St),pe.set(ve,ge,qe,St),j.equals(pe)===!1&&(i.clearColor(ve,ge,qe,St),j.copy(pe))},reset:function(){L=!1,X=null,j.set(-1,0,0,0)}}}function n(){let L=!1,pe=!1,X=null,j=null,ve=null;return{setReversed:function(ge){if(pe!==ge){let qe=e.get("EXT_clip_control");pe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let St=ve;ve=null,this.setClear(St)}pe=ge},getReversed:function(){return pe},setTest:function(ge){ge?ie(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(ge){X!==ge&&!L&&(i.depthMask(ge),X=ge)},setFunc:function(ge){if(pe&&(ge=yb[ge]),j!==ge){switch(ge){case rh:i.depthFunc(i.NEVER);break;case oh:i.depthFunc(i.ALWAYS);break;case ah:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case ch:i.depthFunc(i.EQUAL);break;case lh:i.depthFunc(i.GEQUAL);break;case hh:i.depthFunc(i.GREATER);break;case uh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ge}},setLocked:function(ge){L=ge},setClear:function(ge){ve!==ge&&(pe&&(ge=1-ge),i.clearDepth(ge),ve=ge)},reset:function(){L=!1,X=null,j=null,ve=null,pe=!1}}}function s(){let L=!1,pe=null,X=null,j=null,ve=null,ge=null,qe=null,St=null,zt=null;return{setTest:function(at){L||(at?ie(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(at){pe!==at&&!L&&(i.stencilMask(at),pe=at)},setFunc:function(at,wn,jn){(X!==at||j!==wn||ve!==jn)&&(i.stencilFunc(at,wn,jn),X=at,j=wn,ve=jn)},setOp:function(at,wn,jn){(ge!==at||qe!==wn||St!==jn)&&(i.stencilOp(at,wn,jn),ge=at,qe=wn,St=jn)},setLocked:function(at){L=at},setClear:function(at){zt!==at&&(i.clearStencil(at),zt=at)},reset:function(){L=!1,pe=null,X=null,j=null,ve=null,ge=null,qe=null,St=null,zt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,v=null,y=null,I=null,E=null,A=new me(0,0,0),R=0,b=!1,_=null,D=null,F=null,N=null,O=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,te=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=te>=1):W.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=te>=2);let ae=null,ue={},be=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),Se=new ut().fromArray(be),H=new ut().fromArray(re);function K(L,pe,X,j){let ve=new Uint8Array(4),ge=i.createTexture();i.bindTexture(L,ge),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<X;qe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(pe+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return ge}let he={};he[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(Os),ne(!1),_e(vf),ie(i.CULL_FACE),P(Wn);function ie(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Re(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function ke(L,pe){return u[L]!==pe?(i.bindFramebuffer(L,pe),u[L]=pe,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ne(L,pe){let X=f,j=!1;if(L){X=d.get(pe),X===void 0&&(X=[],d.set(pe,X));let ve=L.textures;if(X.length!==ve.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,qe=ve.length;ge<qe;ge++)X[ge]=i.COLOR_ATTACHMENT0+ge;X.length=ve.length,j=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,j=!0);j&&i.drawBuffers(X)}function Ge(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let q={[Zi]:i.FUNC_ADD,[tg]:i.FUNC_SUBTRACT,[ng]:i.FUNC_REVERSE_SUBTRACT};q[ig]=i.MIN,q[sg]=i.MAX;let se={[rg]:i.ZERO,[og]:i.ONE,[ag]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[fg]:i.SRC_ALPHA_SATURATE,[ug]:i.DST_COLOR,[lg]:i.DST_ALPHA,[cg]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[dg]:i.ONE_MINUS_DST_COLOR,[hg]:i.ONE_MINUS_DST_ALPHA,[pg]:i.CONSTANT_COLOR,[mg]:i.ONE_MINUS_CONSTANT_COLOR,[gg]:i.CONSTANT_ALPHA,[xg]:i.ONE_MINUS_CONSTANT_ALPHA};function P(L,pe,X,j,ve,ge,qe,St,zt,at){if(L===Wn){x===!0&&(Re(i.BLEND),x=!1);return}if(x===!1&&(ie(i.BLEND),x=!0),L!==eg){if(L!==g||at!==b){if((p!==Zi||y!==Zi)&&(i.blendEquation(i.FUNC_ADD),p=Zi,y=Zi),at)switch(L){case wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.ONE,i.ONE);break;case _f:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _f:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,v=null,I=null,E=null,A.set(0,0,0),R=0,g=L,b=at}return}ve=ve||pe,ge=ge||X,qe=qe||j,(pe!==p||ve!==y)&&(i.blendEquationSeparate(q[pe],q[ve]),p=pe,y=ve),(X!==M||j!==v||ge!==I||qe!==E)&&(i.blendFuncSeparate(se[X],se[j],se[ge],se[qe]),M=X,v=j,I=ge,E=qe),(St.equals(A)===!1||zt!==R)&&(i.blendColor(St.r,St.g,St.b,zt),A.copy(St),R=zt),g=L,b=!1}function Te(L,pe){L.side===Wt?Re(i.CULL_FACE):ie(i.CULL_FACE);let X=L.side===sn;pe&&(X=!X),ne(X),L.blending===wi&&L.transparent===!1?P(Wn):P(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let j=L.stencilWrite;a.setTest(j),j&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ue(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(L){_!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),_=L)}function _e(L){L!==j0?(ie(i.CULL_FACE),L!==D&&(L===vf?i.cullFace(i.BACK):L===Q0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),D=L}function le(L){L!==F&&(G&&i.lineWidth(L),F=L)}function Ue(L,pe,X){L?(ie(i.POLYGON_OFFSET_FILL),(N!==pe||O!==X)&&(i.polygonOffset(pe,X),N=pe,O=X)):Re(i.POLYGON_OFFSET_FILL)}function ye(L){L?ie(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function w(L){L===void 0&&(L=i.TEXTURE0+J-1),ae!==L&&(i.activeTexture(L),ae=L)}function S(L,pe,X){X===void 0&&(ae===null?X=i.TEXTURE0+J-1:X=ae);let j=ue[X];j===void 0&&(j={type:void 0,texture:void 0},ue[X]=j),(j.type!==L||j.texture!==pe)&&(ae!==X&&(i.activeTexture(X),ae=X),i.bindTexture(L,pe||he[L]),j.type=L,j.texture=pe)}function B(){let L=ue[ae];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ze(L){Se.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Se.copy(L))}function we(L){H.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),H.copy(L))}function nt(L,pe){let X=l.get(pe);X===void 0&&(X=new WeakMap,l.set(pe,X));let j=X.get(L);j===void 0&&(j=i.getUniformBlockIndex(pe,L.name),X.set(L,j))}function Ze(L,pe){let j=l.get(pe).get(L);c.get(pe)!==j&&(i.uniformBlockBinding(pe,j,L.__bindingPointIndex),c.set(pe,j))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ae=null,ue={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,v=null,y=null,I=null,E=null,A=new me(0,0,0),R=0,b=!1,_=null,D=null,F=null,N=null,O=null,Se.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:Re,bindFramebuffer:ke,drawBuffers:Ne,useProgram:Ge,setBlending:P,setMaterial:Te,setFlipSided:ne,setCullFace:_e,setLineWidth:le,setPolygonOffset:Ue,setScissorTest:ye,activeTexture:w,bindTexture:S,unbindTexture:B,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:Ee,texImage3D:Fe,updateUBOMapping:nt,uniformBlockBinding:Ze,texStorage2D:Qe,texStorage3D:oe,texSubImage2D:$,texSubImage3D:Ce,compressedTexSubImage2D:fe,compressedTexSubImage3D:Me,scissor:ze,viewport:we,reset:ft}}function gp(i,e,t,n){let s=_b(n);switch(t){case Bp:return i*e;case zp:return i*e;case Vp:return i*e*2;case Ou:return i*e/s.components*s.byteLength;case Fu:return i*e/s.components*s.byteLength;case Gp:return i*e*2/s.components*s.byteLength;case Bu:return i*e*2/s.components*s.byteLength;case Hp:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case Hu:return i*e*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xh:case vh:return Math.max(i,16)*Math.max(e,8)/4;case gh:case yh:return Math.max(i,8)*Math.max(e,8)/2;case _h:case bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Th:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case aa:case Oh:case Fh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wp:case Bh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hh:case zh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _b(i){switch(i){case li:case Np:return{byteLength:1,components:1};case Cr:case Op:case jt:return{byteLength:2,components:1};case ku:case Nu:return{byteLength:2,components:4};case Qi:case Uu:case Gn:return{byteLength:4,components:1};case Fp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function bb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Z,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,S){return f?new OffscreenCanvas(w,S):ha("canvas")}function x(w,S,B){let Y=1,Q=ye(w);if((Q.width>B||Q.height>B)&&(Y=B/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let $=Math.floor(Y*Q.width),Ce=Math.floor(Y*Q.height);u===void 0&&(u=m($,Ce));let fe=S?m($,Ce):u;return fe.width=$,fe.height=Ce,fe.getContext("2d").drawImage(w,0,0,$,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Ce+")."),fe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(w,S,B,Y,Q=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let $=S;if(S===i.RED&&(B===i.FLOAT&&($=i.R32F),B===i.HALF_FLOAT&&($=i.R16F),B===i.UNSIGNED_BYTE&&($=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.R8UI),B===i.UNSIGNED_SHORT&&($=i.R16UI),B===i.UNSIGNED_INT&&($=i.R32UI),B===i.BYTE&&($=i.R8I),B===i.SHORT&&($=i.R16I),B===i.INT&&($=i.R32I)),S===i.RG&&(B===i.FLOAT&&($=i.RG32F),B===i.HALF_FLOAT&&($=i.RG16F),B===i.UNSIGNED_BYTE&&($=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RG8UI),B===i.UNSIGNED_SHORT&&($=i.RG16UI),B===i.UNSIGNED_INT&&($=i.RG32UI),B===i.BYTE&&($=i.RG8I),B===i.SHORT&&($=i.RG16I),B===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGB8UI),B===i.UNSIGNED_SHORT&&($=i.RGB16UI),B===i.UNSIGNED_INT&&($=i.RGB32UI),B===i.BYTE&&($=i.RGB8I),B===i.SHORT&&($=i.RGB16I),B===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGBA8UI),B===i.UNSIGNED_SHORT&&($=i.RGBA16UI),B===i.UNSIGNED_INT&&($=i.RGBA32UI),B===i.BYTE&&($=i.RGBA8I),B===i.SHORT&&($=i.RGBA16I),B===i.INT&&($=i.RGBA32I)),S===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),S===i.RGBA){let Ce=Q?Ga:et.getTransfer(Y);B===i.FLOAT&&($=i.RGBA32F),B===i.HALF_FLOAT&&($=i.RGBA16F),B===i.UNSIGNED_BYTE&&($=Ce===ot?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(w,S){let B;return w?S===null||S===Qi||S===Hs?B=i.DEPTH24_STENCIL8:S===Gn?B=i.DEPTH32F_STENCIL8:S===Cr&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qi||S===Hs?B=i.DEPTH_COMPONENT24:S===Gn?B=i.DEPTH_COMPONENT32F:S===Cr&&(B=i.DEPTH_COMPONENT16),B}function I(w,S){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==It&&w.minFilter!==Vn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function E(w){let S=w.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function A(w){let S=w.target;S.removeEventListener("dispose",A),_(S)}function R(w){let S=n.get(w);if(S.__webglInit===void 0)return;let B=w.source,Y=d.get(B);if(Y){let Q=Y[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(w),Object.keys(Y).length===0&&d.delete(B)}n.remove(w)}function b(w){let S=n.get(w);i.deleteTexture(S.__webglTexture);let B=w.source,Y=d.get(B);delete Y[S.__cacheKey],o.memory.textures--}function _(w){let S=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let Q=0;Q<S.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[Y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=w.textures;for(let Y=0,Q=B.length;Y<Q;Y++){let $=n.get(B[Y]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(B[Y])}n.remove(w)}let D=0;function F(){D=0}function N(){let w=D;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),D+=1,w}function O(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function J(w,S){let B=n.get(w);if(w.isVideoTexture&&le(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(B,w,S);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function G(w,S){let B=n.get(w);if(w.version>0&&B.__version!==w.version){H(B,w,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function te(w,S){let B=n.get(w);if(w.version>0&&B.__version!==w.version){H(B,w,S);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function W(w,S){let B=n.get(w);if(w.version>0&&B.__version!==w.version){K(B,w,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let ae={[ph]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[mh]:i.MIRRORED_REPEAT},ue={[It]:i.NEAREST,[bg]:i.NEAREST_MIPMAP_NEAREST,[wo]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[bl]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},be={[Eg]:i.NEVER,[Ig]:i.ALWAYS,[wg]:i.LESS,[Xp]:i.LEQUAL,[Ag]:i.EQUAL,[Pg]:i.GEQUAL,[Cg]:i.GREATER,[Rg]:i.NOTEQUAL};function re(w,S){if(S.type===Gn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Vn||S.magFilter===bl||S.magFilter===wo||S.magFilter===ji||S.minFilter===Vn||S.minFilter===bl||S.minFilter===wo||S.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ae[S.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ae[S.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ae[S.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ue[S.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ue[S.minFilter]),S.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===It||S.minFilter!==wo&&S.minFilter!==ji||S.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Se(w,S){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",E));let Y=S.source,Q=d.get(Y);Q===void 0&&(Q={},d.set(Y,Q));let $=O(S);if($!==w.__cacheKey){Q[$]===void 0&&(Q[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[$].usedTimes++;let Ce=Q[w.__cacheKey];Ce!==void 0&&(Q[w.__cacheKey].usedTimes--,Ce.usedTimes===0&&b(S)),w.__cacheKey=$,w.__webglTexture=Q[$].texture}return B}function H(w,S,B){let Y=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=Se(w,S),$=S.source;t.bindTexture(Y,w.__webglTexture,i.TEXTURE0+B);let Ce=n.get($);if($.version!==Ce.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let fe=et.getPrimaries(et.workingColorSpace),Me=S.colorSpace===Ti?null:et.getPrimaries(S.colorSpace),Qe=S.colorSpace===Ti||fe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let oe=x(S.image,!1,s.maxTextureSize);oe=Ue(S,oe);let Ee=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),ze=v(S.internalFormat,Ee,Fe,S.colorSpace,S.isVideoTexture);re(Y,S);let we,nt=S.mipmaps,Ze=S.isVideoTexture!==!0,ft=Ce.__version===void 0||Q===!0,L=$.dataReady,pe=I(S,oe);if(S.isDepthTexture)ze=y(S.format===zs,S.type),ft&&(Ze?t.texStorage2D(i.TEXTURE_2D,1,ze,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,ze,oe.width,oe.height,0,Ee,Fe,null));else if(S.isDataTexture)if(nt.length>0){Ze&&ft&&t.texStorage2D(i.TEXTURE_2D,pe,ze,nt[0].width,nt[0].height);for(let X=0,j=nt.length;X<j;X++)we=nt[X],Ze?L&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,we.width,we.height,Ee,Fe,we.data):t.texImage2D(i.TEXTURE_2D,X,ze,we.width,we.height,0,Ee,Fe,we.data);S.generateMipmaps=!1}else Ze?(ft&&t.texStorage2D(i.TEXTURE_2D,pe,ze,oe.width,oe.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,Ee,Fe,oe.data)):t.texImage2D(i.TEXTURE_2D,0,ze,oe.width,oe.height,0,Ee,Fe,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ze&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ze,nt[0].width,nt[0].height,oe.depth);for(let X=0,j=nt.length;X<j;X++)if(we=nt[X],S.format!==un)if(Ee!==null)if(Ze){if(L)if(S.layerUpdates.size>0){let ve=gp(we.width,we.height,S.format,S.type);for(let ge of S.layerUpdates){let qe=we.data.subarray(ge*ve/we.data.BYTES_PER_ELEMENT,(ge+1)*ve/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ge,we.width,we.height,1,Ee,qe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,we.width,we.height,oe.depth,Ee,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,ze,we.width,we.height,oe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,we.width,we.height,oe.depth,Ee,Fe,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,ze,we.width,we.height,oe.depth,0,Ee,Fe,we.data)}else{Ze&&ft&&t.texStorage2D(i.TEXTURE_2D,pe,ze,nt[0].width,nt[0].height);for(let X=0,j=nt.length;X<j;X++)we=nt[X],S.format!==un?Ee!==null?Ze?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,we.width,we.height,Ee,we.data):t.compressedTexImage2D(i.TEXTURE_2D,X,ze,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?L&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,we.width,we.height,Ee,Fe,we.data):t.texImage2D(i.TEXTURE_2D,X,ze,we.width,we.height,0,Ee,Fe,we.data)}else if(S.isDataArrayTexture)if(Ze){if(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ze,oe.width,oe.height,oe.depth),L)if(S.layerUpdates.size>0){let X=gp(oe.width,oe.height,S.format,S.type);for(let j of S.layerUpdates){let ve=oe.data.subarray(j*X/oe.data.BYTES_PER_ELEMENT,(j+1)*X/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,oe.width,oe.height,1,Ee,Fe,ve)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ee,Fe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,oe.width,oe.height,oe.depth,0,Ee,Fe,oe.data);else if(S.isData3DTexture)Ze?(ft&&t.texStorage3D(i.TEXTURE_3D,pe,ze,oe.width,oe.height,oe.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ee,Fe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,ze,oe.width,oe.height,oe.depth,0,Ee,Fe,oe.data);else if(S.isFramebufferTexture){if(ft)if(Ze)t.texStorage2D(i.TEXTURE_2D,pe,ze,oe.width,oe.height);else{let X=oe.width,j=oe.height;for(let ve=0;ve<pe;ve++)t.texImage2D(i.TEXTURE_2D,ve,ze,X,j,0,Ee,Fe,null),X>>=1,j>>=1}}else if(nt.length>0){if(Ze&&ft){let X=ye(nt[0]);t.texStorage2D(i.TEXTURE_2D,pe,ze,X.width,X.height)}for(let X=0,j=nt.length;X<j;X++)we=nt[X],Ze?L&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ee,Fe,we):t.texImage2D(i.TEXTURE_2D,X,ze,Ee,Fe,we);S.generateMipmaps=!1}else if(Ze){if(ft){let X=ye(oe);t.texStorage2D(i.TEXTURE_2D,pe,ze,X.width,X.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Fe,oe)}else t.texImage2D(i.TEXTURE_2D,0,ze,Ee,Fe,oe);g(S)&&p(Y),Ce.__version=$.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function K(w,S,B){if(S.image.length!==6)return;let Y=Se(w,S),Q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let $=n.get(Q);if(Q.version!==$.__version||Y===!0){t.activeTexture(i.TEXTURE0+B);let Ce=et.getPrimaries(et.workingColorSpace),fe=S.colorSpace===Ti?null:et.getPrimaries(S.colorSpace),Me=S.colorSpace===Ti||Ce===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Qe=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,Ee=[];for(let j=0;j<6;j++)!Qe&&!oe?Ee[j]=x(S.image[j],!0,s.maxCubemapSize):Ee[j]=oe?S.image[j].image:S.image[j],Ee[j]=Ue(S,Ee[j]);let Fe=Ee[0],ze=r.convert(S.format,S.colorSpace),we=r.convert(S.type),nt=v(S.internalFormat,ze,we,S.colorSpace),Ze=S.isVideoTexture!==!0,ft=$.__version===void 0||Y===!0,L=Q.dataReady,pe=I(S,Fe);re(i.TEXTURE_CUBE_MAP,S);let X;if(Qe){Ze&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,nt,Fe.width,Fe.height);for(let j=0;j<6;j++){X=Ee[j].mipmaps;for(let ve=0;ve<X.length;ve++){let ge=X[ve];S.format!==un?ze!==null?Ze?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,0,0,ge.width,ge.height,ze,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,nt,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,0,0,ge.width,ge.height,ze,we,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,nt,ge.width,ge.height,0,ze,we,ge.data)}}}else{if(X=S.mipmaps,Ze&&ft){X.length>0&&pe++;let j=ye(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,nt,j.width,j.height)}for(let j=0;j<6;j++)if(oe){Ze?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ee[j].width,Ee[j].height,ze,we,Ee[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,nt,Ee[j].width,Ee[j].height,0,ze,we,Ee[j].data);for(let ve=0;ve<X.length;ve++){let qe=X[ve].image[j].image;Ze?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,0,0,qe.width,qe.height,ze,we,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,nt,qe.width,qe.height,0,ze,we,qe.data)}}else{Ze?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ze,we,Ee[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,nt,ze,we,Ee[j]);for(let ve=0;ve<X.length;ve++){let ge=X[ve];Ze?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,0,0,ze,we,ge.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,nt,ze,we,ge.image[j])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),$.__version=Q.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function he(w,S,B,Y,Q,$){let Ce=r.convert(B.format,B.colorSpace),fe=r.convert(B.type),Me=v(B.internalFormat,Ce,fe,B.colorSpace),Qe=n.get(S),oe=n.get(B);if(oe.__renderTarget=S,!Qe.__hasExternalTextures){let Ee=Math.max(1,S.width>>$),Fe=Math.max(1,S.height>>$);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,Me,Ee,Fe,S.depth,0,Ce,fe,null):t.texImage2D(Q,$,Me,Ee,Fe,0,Ce,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),_e(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,oe.__webglTexture,0,ne(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,oe.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(w,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),S.depthBuffer){let Y=S.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,$=y(S.stencilBuffer,Q),Ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=ne(S);_e(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,$,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,w)}else{let Y=S.textures;for(let Q=0;Q<Y.length;Q++){let $=Y[Q],Ce=r.convert($.format,$.colorSpace),fe=r.convert($.type),Me=v($.internalFormat,Ce,fe,$.colorSpace),Qe=ne(S);B&&_e(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,Me,S.width,S.height):_e(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,Me,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Me,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J(S.depthTexture,0);let Q=Y.__webglTexture,$=ne(S);if(S.depthTexture.format===Us)_e(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(S.depthTexture.format===zs)_e(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ke(w){let S=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let Y=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=Y}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Re(S.__webglFramebuffer,w)}else if(B){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=i.createRenderbuffer(),ie(S.__webglDepthbuffer[Y],w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ie(S.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(w,S,B){let Y=n.get(w);S!==void 0&&he(Y.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ke(w)}function Ge(w){let S=w.texture,B=n.get(w),Y=n.get(S);w.addEventListener("dispose",A);let Q=w.textures,$=w.isWebGLCubeRenderTarget===!0,Ce=Q.length>1;if(Ce||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=S.version,o.memory.textures++),$){B.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[fe]=[];for(let Me=0;Me<S.mipmaps.length;Me++)B.__webglFramebuffer[fe][Me]=i.createFramebuffer()}else B.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)B.__webglFramebuffer[fe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let fe=0,Me=Q.length;fe<Me;fe++){let Qe=n.get(Q[fe]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&_e(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let fe=0;fe<Q.length;fe++){let Me=Q[fe];B.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[fe]);let Qe=r.convert(Me.format,Me.colorSpace),oe=r.convert(Me.type),Ee=v(Me.internalFormat,Qe,oe,Me.colorSpace,w.isXRRenderTarget===!0),Fe=ne(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,B.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),re(i.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)he(B.__webglFramebuffer[fe][Me],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Me);else he(B.__webglFramebuffer[fe],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let fe=0,Me=Q.length;fe<Me;fe++){let Qe=Q[fe],oe=n.get(Qe);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),re(i.TEXTURE_2D,Qe),he(B.__webglFramebuffer,w,Qe,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),g(Qe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(fe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Y.__webglTexture),re(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)he(B.__webglFramebuffer[Me],w,S,i.COLOR_ATTACHMENT0,fe,Me);else he(B.__webglFramebuffer,w,S,i.COLOR_ATTACHMENT0,fe,0);g(S)&&p(fe),t.unbindTexture()}w.depthBuffer&&ke(w)}function q(w){let S=w.textures;for(let B=0,Y=S.length;B<Y;B++){let Q=S[B];if(g(Q)){let $=M(w),Ce=n.get(Q).__webglTexture;t.bindTexture($,Ce),p($),t.unbindTexture()}}}let se=[],P=[];function Te(w){if(w.samples>0){if(_e(w)===!1){let S=w.textures,B=w.width,Y=w.height,Q=i.COLOR_BUFFER_BIT,$=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(w),fe=S.length>1;if(fe)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let Qe=n.get(S[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,Q,i.NEAREST),c===!0&&(se.length=0,P.length=0,se.push(i.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.resolveDepthBuffer===!1&&(se.push($),P.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let Qe=n.get(S[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let S=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ne(w){return Math.min(s.maxSamples,w.samples)}function _e(w){let S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function le(w){let S=o.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function Ue(w,S){let B=w.colorSpace,Y=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Zs&&B!==Ti&&(et.getTransfer(B)===ot?(Y!==un||Q!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function ye(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=J,this.setTexture2DArray=G,this.setTexture3D=te,this.setTextureCube=W,this.rebindTextures=Ne,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=he,this.useMultisampledRTT=_e}function Mb(i,e){function t(n,s=Ti){let r,o=et.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===ku)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Np)return i.BYTE;if(n===Op)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===Uu)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===jt)return i.HALF_FLOAT;if(n===Bp)return i.ALPHA;if(n===Hp)return i.RGB;if(n===un)return i.RGBA;if(n===zp)return i.LUMINANCE;if(n===Vp)return i.LUMINANCE_ALPHA;if(n===Us)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===Ou)return i.RED;if(n===Fu)return i.RED_INTEGER;if(n===Gp)return i.RG;if(n===Bu)return i.RG_INTEGER;if(n===Hu)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===oa)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gh||n===xh||n===yh||n===vh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_h||n===bh||n===Mh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_h||n===bh)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mh)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sh||n===Th||n===Eh||n===wh||n===Ah||n===Ch||n===Rh||n===Ph||n===Ih||n===Dh||n===Lh||n===Uh||n===kh||n===Nh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sh)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Th)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eh)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wh)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ah)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ch)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rh)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ph)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ih)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dh)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lh)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uh)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kh)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nh)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===aa||n===Oh||n===Fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===aa)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wp||n===Bh||n===Hh||n===zh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var su=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ct=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sb={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sb)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eb=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dt({vertexShader:Tb,fragmentShader:Eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends Ri{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new ru,g=t.getContextAttributes(),p=null,M=null,v=[],y=[],I=new Z,E=null,A=new At;A.viewport=new ut;let R=new At;R.viewport=new ut;let b=[A,R],_=new su,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=v[H];return K===void 0&&(K=new Tr,v[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=v[H];return K===void 0&&(K=new Tr,v[H]=K),K.getGripSpace()},this.getHand=function(H){let K=v[H];return K===void 0&&(K=new Tr,v[H]=K),K.getHandSpace()};function N(H){let K=y.indexOf(H.inputSource);if(K===-1)return;let he=v[K];he!==void 0&&(he.update(H.inputSource,H.frame,l||o),he.dispatchEvent({type:H.type,data:H.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",J);for(let H=0;H<v.length;H++){let K=y[H];K!==null&&(y[H]=null,v[H].disconnect(K))}D=null,F=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let K={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Et(f.framebufferWidth,f.framebufferHeight,{format:un,type:li,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,he=null,ie=null;g.depth&&(ie=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=g.stencil?zs:Us,he=g.stencil?Hs:Qi);let Re={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Et(d.textureWidth,d.textureHeight,{format:un,type:li,depthTexture:new Gs(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(H){for(let K=0;K<H.removed.length;K++){let he=H.removed[K],ie=y.indexOf(he);ie>=0&&(y[ie]=null,v[ie].disconnect(he))}for(let K=0;K<H.added.length;K++){let he=H.added[K],ie=y.indexOf(he);if(ie===-1){for(let ke=0;ke<v.length;ke++)if(ke>=y.length){y.push(he),ie=ke;break}else if(y[ke]===null){y[ke]=he,ie=ke;break}if(ie===-1)break}let Re=v[ie];Re&&Re.connect(he)}}let G=new C,te=new C;function W(H,K,he){G.setFromMatrixPosition(K.matrixWorld),te.setFromMatrixPosition(he.matrixWorld);let ie=G.distanceTo(te),Re=K.projectionMatrix.elements,ke=he.projectionMatrix.elements,Ne=Re[14]/(Re[10]-1),Ge=Re[14]/(Re[10]+1),q=(Re[9]+1)/Re[5],se=(Re[9]-1)/Re[5],P=(Re[8]-1)/Re[0],Te=(ke[8]+1)/ke[0],ne=Ne*P,_e=Ne*Te,le=ie/(-P+Te),Ue=le*-P;if(K.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ue),H.translateZ(le),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Re[10]===-1)H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ye=Ne+le,w=Ge+le,S=ne-Ue,B=_e+(ie-Ue),Y=q*Ge/w*ye,Q=se*Ge/w*ye;H.projectionMatrix.makePerspective(S,B,Y,Q,ye,w),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ae(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let K=H.near,he=H.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(he=x.depthFar)),_.near=R.near=A.near=K,_.far=R.far=A.far=he,(D!==_.near||F!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),D=_.near,F=_.far),A.layers.mask=H.layers.mask|2,R.layers.mask=H.layers.mask|4,_.layers.mask=A.layers.mask|R.layers.mask;let ie=H.parent,Re=_.cameras;ae(_,ie);for(let ke=0;ke<Re.length;ke++)ae(Re[ke],ie);Re.length===2?W(_,A,R):_.projectionMatrix.copy(A.projectionMatrix),ue(H,_,ie)};function ue(H,K,he){he===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(he.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Wh*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let be=null;function re(H,K){if(h=K.getViewerPose(l||o),m=K,h!==null){let he=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ie=!1;he.length!==_.cameras.length&&(_.cameras.length=0,ie=!0);for(let ke=0;ke<he.length;ke++){let Ne=he[ke],Ge=null;if(f!==null)Ge=f.getViewport(Ne);else{let se=u.getViewSubImage(d,Ne);Ge=se.viewport,ke===0&&(e.setRenderTargetTextures(M,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(M))}let q=b[ke];q===void 0&&(q=new At,q.layers.enable(ke),q.viewport=new ut,b[ke]=q),q.matrix.fromArray(Ne.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Ne.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),ke===0&&(_.matrix.copy(q.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ie===!0&&_.cameras.push(q)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let ke=u.getDepthInformation(he[0]);ke&&ke.isValid&&ke.texture&&x.init(e,ke,s.renderState)}}for(let he=0;he<v.length;he++){let ie=y[he],Re=v[he];ie!==null&&Re!==void 0&&Re.update(ie,K,l||o)}be&&be(H,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let Se=new Zp;Se.setAnimationLoop(re),this.setAnimationLoop=function(H){be=H},this.dispose=function(){}}},Yi=new on,wb=new tt;function Ab(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,$p(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===sn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===sn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),v=M.envMap,y=M.envMapRotation;v&&(g.envMap.value=v,Yi.copy(y),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),g.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(Yi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cb(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let y=v.program;n.uniformBlockBinding(M,y)}function l(M,v){let y=s[M.id];y===void 0&&(m(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",g));let I=v.program;n.updateUBOMapping(M,I);let E=e.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){let v=u();M.__bindingPointIndex=v;let y=i.createBuffer(),I=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=s[M.id],y=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,A=y.length;E<A;E++){let R=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,_=R.length;b<_;b++){let D=R[b];if(f(D,E,b,I)===!0){let F=D.__offset,N=Array.isArray(D.value)?D.value:[D.value],O=0;for(let J=0;J<N.length;J++){let G=N[J],te=x(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,F+O,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,O),O+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,y,I){let E=M.value,A=v+"_"+y;if(I[A]===void 0)return typeof E=="number"||typeof E=="boolean"?I[A]=E:I[A]=E.clone(),!0;{let R=I[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return I[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(M){let v=M.uniforms,y=0,I=16;for(let A=0,R=v.length;A<R;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let _=0,D=b.length;_<D;_++){let F=b[_],N=Array.isArray(F.value)?F.value:[F.value];for(let O=0,J=N.length;O<J;O++){let G=N[O],te=x(G),W=y%I,ae=W%te.boundary,ue=W+ae;y+=ae,ue!==0&&I-ue<te.storage&&(y+=I-ue),F.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=te.storage}}}let E=y%I;return E>0&&(y+=I-E),M.__size=y,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){let v=M.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ya=class{constructor(e={}){let{canvas:t=Lg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this.toneMapping=Ai,this.toneMappingExposure=1;let y=this,I=!1,E=0,A=0,R=null,b=-1,_=null,D=new ut,F=new ut,N=null,O=new me(0),J=0,G=t.width,te=t.height,W=1,ae=null,ue=null,be=new ut(0,0,G,te),re=new ut(0,0,G,te),Se=!1,H=new Ir,K=!1,he=!1,ie=new tt,Re=new tt,ke=new C,Ne=new ut,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function se(){return R===null?W:1}let P=n;function Te(T,U){return t.getContext(T,U)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Au}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ge,!1),P===null){let U="webgl2";if(P=Te(U,T),P===null)throw Te(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ne,_e,le,Ue,ye,w,S,B,Y,Q,$,Ce,fe,Me,Qe,oe,Ee,Fe,ze,we,nt,Ze,ft,L;function pe(){ne=new Wv(P),ne.init(),Ze=new Mb(P,ne),_e=new Fv(P,ne,e,Ze),le=new vb(P,ne),_e.reverseDepthBuffer&&d&&le.buffers.depth.setReversed(!0),Ue=new Yv(P),ye=new ob,w=new bb(P,ne,le,ye,_e,Ze,Ue),S=new Hv(y),B=new Gv(y),Y=new ex(P),ft=new Nv(P,Y),Q=new Xv(P,Y,Ue,ft),$=new Zv(P,Q,Y,Ue),ze=new $v(P,_e,w),oe=new Bv(ye),Ce=new rb(y,S,B,ne,_e,ft,oe),fe=new Ab(y,ye),Me=new cb,Qe=new pb(ne),Fe=new kv(y,S,B,le,$,f,c),Ee=new xb(y,$,_e),L=new Cb(P,Ue,_e,le),we=new Ov(P,ne,Ue),nt=new qv(P,ne,Ue),Ue.programs=Ce.programs,y.capabilities=_e,y.extensions=ne,y.properties=ye,y.renderLists=Me,y.shadowMap=Ee,y.state=le,y.info=Ue}pe();let X=new ou(y,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(G,te,!1))},this.getSize=function(T){return T.set(G,te)},this.setSize=function(T,U,z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,te=U,t.width=Math.floor(T*W),t.height=Math.floor(U*W),z===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(G*W,te*W).floor()},this.setDrawingBufferSize=function(T,U,z){G=T,te=U,W=z,t.width=Math.floor(T*z),t.height=Math.floor(U*z),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(be)},this.setViewport=function(T,U,z,V){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,U,z,V),le.viewport(D.copy(be).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,U,z,V){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,U,z,V),le.scissor(F.copy(re).multiplyScalar(W).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(T){le.setScissorTest(Se=T)},this.setOpaqueSort=function(T){ae=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(T=!0,U=!0,z=!0){let V=0;if(T){let k=!1;if(R!==null){let ce=R.texture.format;k=ce===Hu||ce===Bu||ce===Fu}if(k){let ce=R.texture.type,xe=ce===li||ce===Qi||ce===Cr||ce===Hs||ce===ku||ce===Nu,Pe=Fe.getClearColor(),Ie=Fe.getClearAlpha(),Ve=Pe.r,Ye=Pe.g,De=Pe.b;xe?(m[0]=Ve,m[1]=Ye,m[2]=De,m[3]=Ie,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=Ve,x[1]=Ye,x[2]=De,x[3]=Ie,P.clearBufferiv(P.COLOR,0,x))}else V|=P.COLOR_BUFFER_BIT}U&&(V|=P.DEPTH_BUFFER_BIT),z&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Me.dispose(),Qe.dispose(),ye.dispose(),S.dispose(),B.dispose(),$.dispose(),ft.dispose(),L.dispose(),Ce.dispose(),X.dispose(),X.removeEventListener("sessionstart",hf),X.removeEventListener("sessionend",uf),zi.stop()};function j(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=Ue.autoReset,U=Ee.enabled,z=Ee.autoUpdate,V=Ee.needsUpdate,k=Ee.type;pe(),Ue.autoReset=T,Ee.enabled=U,Ee.autoUpdate=z,Ee.needsUpdate=V,Ee.type=k}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qe(T){let U=T.target;U.removeEventListener("dispose",qe),St(U)}function St(T){zt(T),ye.remove(T)}function zt(T){let U=ye.get(T).programs;U!==void 0&&(U.forEach(function(z){Ce.releaseProgram(z)}),T.isShaderMaterial&&Ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,z,V,k,ce){U===null&&(U=Ge);let xe=k.isMesh&&k.matrixWorld.determinant()<0,Pe=V0(T,U,z,V,k);le.setMaterial(V,xe);let Ie=z.index,Ve=1;if(V.wireframe===!0){if(Ie=Q.getWireframeAttribute(z),Ie===void 0)return;Ve=2}let Ye=z.drawRange,De=z.attributes.position,it=Ye.start*Ve,pt=(Ye.start+Ye.count)*Ve;ce!==null&&(it=Math.max(it,ce.start*Ve),pt=Math.min(pt,(ce.start+ce.count)*Ve)),Ie!==null?(it=Math.max(it,0),pt=Math.min(pt,Ie.count)):De!=null&&(it=Math.max(it,0),pt=Math.min(pt,De.count));let xt=pt-it;if(xt<0||xt===1/0)return;ft.setup(k,V,Pe,z,Ie);let nn,st=we;if(Ie!==null&&(nn=Y.get(Ie),st=nt,st.setIndex(nn)),k.isMesh)V.wireframe===!0?(le.setLineWidth(V.wireframeLinewidth*se()),st.setMode(P.LINES)):st.setMode(P.TRIANGLES);else if(k.isLine){let Le=V.linewidth;Le===void 0&&(Le=1),le.setLineWidth(Le*se()),k.isLineSegments?st.setMode(P.LINES):k.isLineLoop?st.setMode(P.LINE_LOOP):st.setMode(P.LINE_STRIP)}else k.isPoints?st.setMode(P.POINTS):k.isSprite&&st.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)st.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))st.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Le=k._multiDrawStarts,Qn=k._multiDrawCounts,rt=k._multiDrawCount,An=Ie?Y.get(Ie).bytesPerElement:1,ds=ye.get(V).currentProgram.getUniforms();for(let cn=0;cn<rt;cn++)ds.setValue(P,"_gl_DrawID",cn),st.render(Le[cn]/An,Qn[cn])}else if(k.isInstancedMesh)st.renderInstances(it,xt,k.count);else if(z.isInstancedBufferGeometry){let Le=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Qn=Math.min(z.instanceCount,Le);st.renderInstances(it,xt,Qn)}else st.render(it,xt)};function at(T,U,z){T.transparent===!0&&T.side===Wt&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,To(T,U,z),T.side=Ci,T.needsUpdate=!0,To(T,U,z),T.side=Wt):To(T,U,z)}this.compile=function(T,U,z=null){z===null&&(z=T),p=Qe.get(z),p.init(U),v.push(p),z.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==z&&T.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let V=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ce=k.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){let Pe=ce[xe];at(Pe,z,k),V.add(Pe)}else at(ce,z,k),V.add(ce)}),v.pop(),p=null,V},this.compileAsync=function(T,U,z=null){let V=this.compile(T,U,z);return new Promise(k=>{function ce(){if(V.forEach(function(xe){ye.get(xe).currentProgram.isReady()&&V.delete(xe)}),V.size===0){k(T);return}setTimeout(ce,10)}ne.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let wn=null;function jn(T){wn&&wn(T)}function hf(){zi.stop()}function uf(){zi.start()}let zi=new Zp;zi.setAnimationLoop(jn),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(T){wn=T,X.setAnimationLoop(T),T===null?zi.stop():zi.start()},X.addEventListener("sessionstart",hf),X.addEventListener("sessionend",uf),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,U,R),p=Qe.get(T,v.length),p.init(U),v.push(p),Re.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),H.setFromProjectionMatrix(Re),he=this.localClippingEnabled,K=oe.init(this.clippingPlanes,he),g=Me.get(T,M.length),g.init(),M.push(g),X.enabled===!0&&X.isPresenting===!0){let ce=y.xr.getDepthSensingMesh();ce!==null&&vl(ce,U,-1/0,y.sortObjects)}vl(T,U,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ae,ue),q=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,q&&Fe.addToRenderList(g,T),this.info.render.frame++,K===!0&&oe.beginShadows();let z=p.state.shadowsArray;Ee.render(z,T,U),K===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,k=g.transmissive;if(p.setupLights(),U.isArrayCamera){let ce=U.cameras;if(k.length>0)for(let xe=0,Pe=ce.length;xe<Pe;xe++){let Ie=ce[xe];ff(V,k,T,Ie)}q&&Fe.render(T);for(let xe=0,Pe=ce.length;xe<Pe;xe++){let Ie=ce[xe];df(g,T,Ie,Ie.viewport)}}else k.length>0&&ff(V,k,T,U),q&&Fe.render(T),df(g,T,U);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(y,T,U),ft.resetDefaultState(),b=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],K===!0&&oe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function vl(T,U,z,V){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||H.intersectsSprite(T)){V&&Ne.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Re);let xe=$.update(T),Pe=T.material;Pe.visible&&g.push(T,xe,Pe,z,Ne.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||H.intersectsObject(T))){let xe=$.update(T),Pe=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ne.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ne.copy(xe.boundingSphere.center)),Ne.applyMatrix4(T.matrixWorld).applyMatrix4(Re)),Array.isArray(Pe)){let Ie=xe.groups;for(let Ve=0,Ye=Ie.length;Ve<Ye;Ve++){let De=Ie[Ve],it=Pe[De.materialIndex];it&&it.visible&&g.push(T,xe,it,z,Ne.z,De)}}else Pe.visible&&g.push(T,xe,Pe,z,Ne.z,null)}}let ce=T.children;for(let xe=0,Pe=ce.length;xe<Pe;xe++)vl(ce[xe],U,z,V)}function df(T,U,z,V){let k=T.opaque,ce=T.transmissive,xe=T.transparent;p.setupLightsView(z),K===!0&&oe.setGlobalState(y.clippingPlanes,z),V&&le.viewport(D.copy(V)),k.length>0&&So(k,U,z),ce.length>0&&So(ce,U,z),xe.length>0&&So(xe,U,z),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function ff(T,U,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Et(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?jt:li,minFilter:ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let ce=p.state.transmissionRenderTarget[V.id],xe=V.viewport||D;ce.setSize(xe.z,xe.w);let Pe=y.getRenderTarget();y.setRenderTarget(ce),y.getClearColor(O),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),q&&Fe.render(z);let Ie=y.toneMapping;y.toneMapping=Ai;let Ve=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),K===!0&&oe.setGlobalState(y.clippingPlanes,V),So(T,z,V),w.updateMultisampleRenderTarget(ce),w.updateRenderTargetMipmap(ce),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let De=0,it=U.length;De<it;De++){let pt=U[De],xt=pt.object,nn=pt.geometry,st=pt.material,Le=pt.group;if(st.side===Wt&&xt.layers.test(V.layers)){let Qn=st.side;st.side=sn,st.needsUpdate=!0,pf(xt,z,V,nn,st,Le),st.side=Qn,st.needsUpdate=!0,Ye=!0}}Ye===!0&&(w.updateMultisampleRenderTarget(ce),w.updateRenderTargetMipmap(ce))}y.setRenderTarget(Pe),y.setClearColor(O,J),Ve!==void 0&&(V.viewport=Ve),y.toneMapping=Ie}function So(T,U,z){let V=U.isScene===!0?U.overrideMaterial:null;for(let k=0,ce=T.length;k<ce;k++){let xe=T[k],Pe=xe.object,Ie=xe.geometry,Ve=V===null?xe.material:V,Ye=xe.group;Pe.layers.test(z.layers)&&pf(Pe,U,z,Ie,Ve,Ye)}}function pf(T,U,z,V,k,ce){T.onBeforeRender(y,U,z,V,k,ce),T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(y,U,z,V,T,ce),k.transparent===!0&&k.side===Wt&&k.forceSinglePass===!1?(k.side=sn,k.needsUpdate=!0,y.renderBufferDirect(z,U,V,k,T,ce),k.side=Ci,k.needsUpdate=!0,y.renderBufferDirect(z,U,V,k,T,ce),k.side=Wt):y.renderBufferDirect(z,U,V,k,T,ce),T.onAfterRender(y,U,z,V,k,ce)}function To(T,U,z){U.isScene!==!0&&(U=Ge);let V=ye.get(T),k=p.state.lights,ce=p.state.shadowsArray,xe=k.state.version,Pe=Ce.getParameters(T,k.state,ce,U,z),Ie=Ce.getProgramCacheKey(Pe),Ve=V.programs;V.environment=T.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(T.isMeshStandardMaterial?B:S).get(T.envMap||V.environment),V.envMapRotation=V.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",qe),Ve=new Map,V.programs=Ve);let Ye=Ve.get(Ie);if(Ye!==void 0){if(V.currentProgram===Ye&&V.lightsStateVersion===xe)return gf(T,Pe),Ye}else Pe.uniforms=Ce.getUniforms(T),T.onBeforeCompile(Pe,y),Ye=Ce.acquireProgram(Pe,Ie),Ve.set(Ie,Ye),V.uniforms=Pe.uniforms;let De=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=oe.uniform),gf(T,Pe),V.needsLights=W0(T),V.lightsStateVersion=xe,V.needsLights&&(De.ambientLightColor.value=k.state.ambient,De.lightProbe.value=k.state.probe,De.directionalLights.value=k.state.directional,De.directionalLightShadows.value=k.state.directionalShadow,De.spotLights.value=k.state.spot,De.spotLightShadows.value=k.state.spotShadow,De.rectAreaLights.value=k.state.rectArea,De.ltc_1.value=k.state.rectAreaLTC1,De.ltc_2.value=k.state.rectAreaLTC2,De.pointLights.value=k.state.point,De.pointLightShadows.value=k.state.pointShadow,De.hemisphereLights.value=k.state.hemi,De.directionalShadowMap.value=k.state.directionalShadowMap,De.directionalShadowMatrix.value=k.state.directionalShadowMatrix,De.spotShadowMap.value=k.state.spotShadowMap,De.spotLightMatrix.value=k.state.spotLightMatrix,De.spotLightMap.value=k.state.spotLightMap,De.pointShadowMap.value=k.state.pointShadowMap,De.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=Ye,V.uniformsList=null,Ye}function mf(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Ns.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function gf(T,U){let z=ye.get(T);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function V0(T,U,z,V,k){U.isScene!==!0&&(U=Ge),w.resetTextureUnits();let ce=U.fog,xe=V.isMeshStandardMaterial?U.environment:null,Pe=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Zs,Ie=(V.isMeshStandardMaterial?B:S).get(V.envMap||xe),Ve=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ye=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),De=!!z.morphAttributes.position,it=!!z.morphAttributes.normal,pt=!!z.morphAttributes.color,xt=Ai;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(xt=y.toneMapping);let nn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,st=nn!==void 0?nn.length:0,Le=ye.get(V),Qn=p.state.lights;if(K===!0&&(he===!0||T!==_)){let gn=T===_&&V.id===b;oe.setState(V,T,gn)}let rt=!1;V.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Qn.state.version||Le.outputColorSpace!==Pe||k.isBatchedMesh&&Le.batching===!1||!k.isBatchedMesh&&Le.batching===!0||k.isBatchedMesh&&Le.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Le.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Le.instancing===!1||!k.isInstancedMesh&&Le.instancing===!0||k.isSkinnedMesh&&Le.skinning===!1||!k.isSkinnedMesh&&Le.skinning===!0||k.isInstancedMesh&&Le.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Le.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Le.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Le.instancingMorph===!1&&k.morphTexture!==null||Le.envMap!==Ie||V.fog===!0&&Le.fog!==ce||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==Ve||Le.vertexTangents!==Ye||Le.morphTargets!==De||Le.morphNormals!==it||Le.morphColors!==pt||Le.toneMapping!==xt||Le.morphTargetsCount!==st)&&(rt=!0):(rt=!0,Le.__version=V.version);let An=Le.currentProgram;rt===!0&&(An=To(V,U,k));let ds=!1,cn=!1,hr=!1,yt=An.getUniforms(),Bn=Le.uniforms;if(le.useProgram(An.program)&&(ds=!0,cn=!0,hr=!0),V.id!==b&&(b=V.id,cn=!0),ds||_!==T){le.buffers.depth.getReversed()?(ie.copy(T.projectionMatrix),kg(ie),Ng(ie),yt.setValue(P,"projectionMatrix",ie)):yt.setValue(P,"projectionMatrix",T.projectionMatrix),yt.setValue(P,"viewMatrix",T.matrixWorldInverse);let gi=yt.map.cameraPosition;gi!==void 0&&gi.setValue(P,ke.setFromMatrixPosition(T.matrixWorld)),_e.logarithmicDepthBuffer&&yt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&yt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,cn=!0,hr=!0)}if(k.isSkinnedMesh){yt.setOptional(P,k,"bindMatrix"),yt.setOptional(P,k,"bindMatrixInverse");let gn=k.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),yt.setValue(P,"boneTexture",gn.boneTexture,w))}k.isBatchedMesh&&(yt.setOptional(P,k,"batchingTexture"),yt.setValue(P,"batchingTexture",k._matricesTexture,w),yt.setOptional(P,k,"batchingIdTexture"),yt.setValue(P,"batchingIdTexture",k._indirectTexture,w),yt.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&yt.setValue(P,"batchingColorTexture",k._colorsTexture,w));let ur=z.morphAttributes;if((ur.position!==void 0||ur.normal!==void 0||ur.color!==void 0)&&ze.update(k,z,An),(cn||Le.receiveShadow!==k.receiveShadow)&&(Le.receiveShadow=k.receiveShadow,yt.setValue(P,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Bn.envMap.value=Ie,Bn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(Bn.envMapIntensity.value=U.environmentIntensity),cn&&(yt.setValue(P,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&G0(Bn,hr),ce&&V.fog===!0&&fe.refreshFogUniforms(Bn,ce),fe.refreshMaterialUniforms(Bn,V,W,te,p.state.transmissionRenderTarget[T.id]),Ns.upload(P,mf(Le),Bn,w)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ns.upload(P,mf(Le),Bn,w),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&yt.setValue(P,"center",k.center),yt.setValue(P,"modelViewMatrix",k.modelViewMatrix),yt.setValue(P,"normalMatrix",k.normalMatrix),yt.setValue(P,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let gn=V.uniformsGroups;for(let gi=0,xi=gn.length;gi<xi;gi++){let xf=gn[gi];L.update(xf,An),L.bind(xf,An)}}return An}function G0(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function W0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,U,z){ye.get(T.texture).__webglTexture=U,ye.get(T.depthTexture).__webglTexture=z;let V=ye.get(T);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){let z=ye.get(T);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,z=0){R=T,E=U,A=z;let V=!0,k=null,ce=!1,xe=!1;if(T){let Ie=ye.get(T);if(Ie.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(Ie.__webglFramebuffer===void 0)w.setupRenderTarget(T);else if(Ie.__hasExternalTextures)w.rebindTextures(T,ye.get(T.texture).__webglTexture,ye.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let De=T.depthTexture;if(Ie.__boundDepthTexture!==De){if(De!==null&&ye.has(De)&&(T.width!==De.image.width||T.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(T)}}let Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(xe=!0);let Ye=ye.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ye[U])?k=Ye[U][z]:k=Ye[U],ce=!0):T.samples>0&&w.useMultisampledRTT(T)===!1?k=ye.get(T).__webglMultisampledFramebuffer:Array.isArray(Ye)?k=Ye[z]:k=Ye,D.copy(T.viewport),F.copy(T.scissor),N=T.scissorTest}else D.copy(be).multiplyScalar(W).floor(),F.copy(re).multiplyScalar(W).floor(),N=Se;if(le.bindFramebuffer(P.FRAMEBUFFER,k)&&V&&le.drawBuffers(T,k),le.viewport(D),le.scissor(F),le.setScissorTest(N),ce){let Ie=ye.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ie.__webglTexture,z)}else if(xe){let Ie=ye.get(T.texture),Ve=U||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.__webglTexture,z||0,Ve)}b=-1},this.readRenderTargetPixels=function(T,U,z,V,k,ce,xe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Pe=Pe[xe]),Pe){le.bindFramebuffer(P.FRAMEBUFFER,Pe);try{let Ie=T.texture,Ve=Ie.format,Ye=Ie.type;if(!_e.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-V&&z>=0&&z<=T.height-k&&P.readPixels(U,z,V,k,Ze.convert(Ve),Ze.convert(Ye),ce)}finally{let Ie=R!==null?ye.get(R).__webglFramebuffer:null;le.bindFramebuffer(P.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,U,z,V,k,ce,xe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Pe=Pe[xe]),Pe){let Ie=T.texture,Ve=Ie.format,Ye=Ie.type;if(!_e.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-V&&z>=0&&z<=T.height-k){le.bindFramebuffer(P.FRAMEBUFFER,Pe);let De=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,De),P.bufferData(P.PIXEL_PACK_BUFFER,ce.byteLength,P.STREAM_READ),P.readPixels(U,z,V,k,Ze.convert(Ve),Ze.convert(Ye),0);let it=R!==null?ye.get(R).__webglFramebuffer:null;le.bindFramebuffer(P.FRAMEBUFFER,it);let pt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ug(P,pt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,De),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ce),P.deleteBuffer(De),P.deleteSync(pt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,z=0){T.isTexture!==!0&&(Mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);let V=Math.pow(2,-z),k=Math.floor(T.image.width*V),ce=Math.floor(T.image.height*V),xe=U!==null?U.x:0,Pe=U!==null?U.y:0;w.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,xe,Pe,k,ce),le.unbindTexture()},this.copyTextureToTexture=function(T,U,z=null,V=null,k=0){T.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1],U=arguments[2],k=arguments[3]||0,z=null);let ce,xe,Pe,Ie,Ve,Ye,De,it,pt,xt=T.isCompressedTexture?T.mipmaps[k]:T.image;z!==null?(ce=z.max.x-z.min.x,xe=z.max.y-z.min.y,Pe=z.isBox3?z.max.z-z.min.z:1,Ie=z.min.x,Ve=z.min.y,Ye=z.isBox3?z.min.z:0):(ce=xt.width,xe=xt.height,Pe=xt.depth||1,Ie=0,Ve=0,Ye=0),V!==null?(De=V.x,it=V.y,pt=V.z):(De=0,it=0,pt=0);let nn=Ze.convert(U.format),st=Ze.convert(U.type),Le;U.isData3DTexture?(w.setTexture3D(U,0),Le=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Le=P.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Le=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Qn=P.getParameter(P.UNPACK_ROW_LENGTH),rt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),An=P.getParameter(P.UNPACK_SKIP_PIXELS),ds=P.getParameter(P.UNPACK_SKIP_ROWS),cn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ie),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ve),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ye);let hr=T.isDataArrayTexture||T.isData3DTexture,yt=U.isDataArrayTexture||U.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Bn=ye.get(T),ur=ye.get(U),gn=ye.get(Bn.__renderTarget),gi=ye.get(ur.__renderTarget);le.bindFramebuffer(P.READ_FRAMEBUFFER,gn.__webglFramebuffer),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let xi=0;xi<Pe;xi++)hr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(T).__webglTexture,k,Ye+xi),T.isDepthTexture?(yt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(U).__webglTexture,k,pt+xi),P.blitFramebuffer(Ie,Ve,ce,xe,De,it,ce,xe,P.DEPTH_BUFFER_BIT,P.NEAREST)):yt?P.copyTexSubImage3D(Le,k,De,it,pt+xi,Ie,Ve,ce,xe):P.copyTexSubImage2D(Le,k,De,it,pt+xi,Ie,Ve,ce,xe);le.bindFramebuffer(P.READ_FRAMEBUFFER,null),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else yt?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Le,k,De,it,pt,ce,xe,Pe,nn,st,xt.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Le,k,De,it,pt,ce,xe,Pe,nn,xt.data):P.texSubImage3D(Le,k,De,it,pt,ce,xe,Pe,nn,st,xt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,k,De,it,ce,xe,nn,st,xt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,k,De,it,xt.width,xt.height,nn,xt.data):P.texSubImage2D(P.TEXTURE_2D,k,De,it,ce,xe,nn,st,xt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,rt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,An),P.pixelStorei(P.UNPACK_SKIP_ROWS,ds),P.pixelStorei(P.UNPACK_SKIP_IMAGES,cn),k===0&&U.generateMipmaps&&P.generateMipmap(Le),le.unbindTexture()},this.copyTextureToTexture3D=function(T,U,z=null,V=null,k=0){return T.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,T=arguments[2],U=arguments[3],k=arguments[4]||0),Mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,z,V,k)},this.initRenderTarget=function(T){ye.get(T).__webglFramebuffer===void 0&&w.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),le.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,le.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Ws=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new me(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qn=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},va=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gh,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jt=new C,Dr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Lr=class extends Xn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As,gr=new C,Cs=new C,Rs=new C,Ps=new Z,xr=new Z,em=new tt,Yo=new C,yr=new C,$o=new C,xp=new Z,Kl=new Z,yp=new Z,_a=class extends Ft{constructor(e=new Lr){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new va(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Dr(n,3,0,!1)),As.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new Z(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),em.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Rs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Zo(Yo.set(-.5,-.5,0),Rs,o,Cs,s,r),Zo(yr.set(.5,-.5,0),Rs,o,Cs,s,r),Zo($o.set(.5,.5,0),Rs,o,Cs,s,r),xp.set(0,0),Kl.set(1,0),yp.set(1,1);let a=e.ray.intersectTriangle(Yo,yr,$o,!1,gr);if(a===null&&(Zo(yr.set(-.5,.5,0),Rs,o,Cs,s,r),Kl.set(0,1),a=e.ray.intersectTriangle(Yo,$o,yr,!1,gr),a===null))return;let c=e.ray.origin.distanceTo(gr);c<e.near||c>e.far||t.push({distance:c,point:gr.clone(),uv:Ei.getInterpolation(gr,Yo,yr,$o,xp,Kl,yp,new Z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Zo(i,e,t,n,s,r){Ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(xr.x=r*Ps.x-s*Ps.y,xr.y=s*Ps.x+r*Ps.y):xr.copy(Ps),i.copy(e),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4(em)}var Ur=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=It,h=It,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rt=class extends ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new tt,vp=new tt,Jo=[],_p=new hi,Rb=new tt,vr=new Ke,_r=new Pi,Ln=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),_p.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(_p)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),_r.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(_r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),e.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),vp.multiplyMatrices(n,Is),vr.matrixWorld=vp,vr.raycast(e,Jo);for(let o=0,a=Jo.length;o<a;o++){let c=Jo[o];c.instanceId=r,c.object=this,t.push(c)}Jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,Ou,Gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var kr=class extends Xn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bp=new tt,au=new Rr,Ko=new Pi,jo=new C,ba=class extends Ft{constructor(e=new lt,t=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,e.ray.intersectsSphere(Ko)===!1)return;bp.copy(s).invert(),au.copy(e.ray).applyMatrix4(bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);jo.fromBufferAttribute(u,g),Mp(jo,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)jo.fromBufferAttribute(u,m),Mp(jo,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mp(i,e,t,n,s,r,o){let a=au.distanceSqToPoint(i);if(a<t){let c=new C;au.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _n=class extends rn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Z:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,s=[],r=[],o=[],a=new C,c=new tt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ot(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ot(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Nr=class extends bn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Z){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cu=class extends Nr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Qo=new C,jl=new Gu,Ql=new Gu,eh=new Gu,Or=class extends bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Qo.subVectors(s[0],s[1]).add(s[0]),l=Qo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),jl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Ql.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),eh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ql.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),eh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(jl.calc(c),Ql.calc(c),eh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Pb(i,e){let t=1-i;return t*t*e}function Ib(i,e){return 2*(1-i)*i*e}function Db(i,e){return i*i*e}function Er(i,e,t,n){return Pb(i,e)+Ib(i,t)+Db(i,n)}function Lb(i,e){let t=1-i;return t*t*t*e}function Ub(i,e){let t=1-i;return 3*t*t*i*e}function kb(i,e){return 3*(1-i)*i*i*e}function Nb(i,e){return i*i*i*e}function wr(i,e,t,n,s){return Lb(i,e)+Ub(i,t)+kb(i,n)+Nb(i,s)}var Ma=class extends bn{constructor(e=new Z,t=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,s.x,r.x,o.x,a.x),wr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lu=class extends bn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,s.x,r.x,o.x,a.x),wr(e,s.y,r.y,o.y,a.y),wr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends bn{constructor(e=new Z,t=new Z){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hu=class extends bn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends bn{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends bn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y),Er(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Z){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Sp(a,c.x,l.x,h.x,u.x),Sp(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Z().fromArray(s))}return this}},Aa=Object.freeze({__proto__:null,ArcCurve:cu,CatmullRomCurve3:Or,CubicBezierCurve:Ma,CubicBezierCurve3:lu,EllipseCurve:Nr,LineCurve:Sa,LineCurve3:hu,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:Ea,SplineCurve:wa}),uu=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Aa[s.type]().fromJSON(s))}return this}},Fr=class extends uu{constructor(e){super(),this.type="Path",this.currentPoint=new Z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sa(this.currentPoint.clone(),new Z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ta(this.currentPoint.clone(),new Z(e,t),new Z(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ma(this.currentPoint.clone(),new Z(e,t),new Z(n,s),new Z(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Nr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Br=class i extends lt{constructor(e=[new Z(0,-.5),new Z(.5,0),new Z(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ot(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new C,d=new Z,f=new C,m=new C,x=new C,g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let M=0;M<=t;M++){let v=n+M*h*s,y=Math.sin(v),I=Math.cos(v);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*y,u.y=e[E].y,u.z=e[E].x*I,o.push(u.x,u.y,u.z),d.x=M/t,d.y=E/(e.length-1),a.push(d.x,d.y);let A=c[3*E+0]*y,R=c[3*E+1],b=c[3*E+0]*I;l.push(A,R,b)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let y=v+M*e.length,I=y,E=y+e.length,A=y+e.length+1,R=y+1;r.push(I,E,R),r.push(A,R,E)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ca=class i extends Br{constructor(e=1,t=1,n=4,s=8){let r=new Fr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ra=class i extends lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new C,h=new Z;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ui=class i extends lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2));function M(){let y=new C,I=new C,E=0,A=(t-e)/n;for(let R=0;R<=r;R++){let b=[],_=R/r,D=_*(t-e)+e;for(let F=0;F<=s;F++){let N=F/s,O=N*c+a,J=Math.sin(O),G=Math.cos(O);I.x=D*J,I.y=-_*n+g,I.z=D*G,u.push(I.x,I.y,I.z),y.set(J,A,G).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-_),b.push(m++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let _=x[b][R],D=x[b+1][R],F=x[b+1][R+1],N=x[b][R+1];(e>0||b!==0)&&(h.push(_,D,N),E+=3),(t>0||b!==r-1)&&(h.push(D,F,N),E+=3)}l.addGroup(p,E,0),p+=E}function v(y){let I=m,E=new Z,A=new C,R=0,b=y===!0?e:t,_=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*_,0),d.push(0,_,0),f.push(.5,.5),m++;let D=m;for(let F=0;F<=s;F++){let O=F/s*c+a,J=Math.cos(O),G=Math.sin(O);A.x=b*G,A.y=g*_,A.z=b*J,u.push(A.x,A.y,A.z),d.push(0,_,0),E.x=J*.5+.5,E.y=G*.5*_+.5,f.push(E.x,E.y),m++}for(let F=0;F<s;F++){let N=I+F,O=D+F;y===!0?h.push(O,O+1,N):h.push(O+1,O,N),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pa=class i extends ui{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ia=class i extends lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new C,y=new C,I=new C;for(let E=0;E<t.length;E+=3)f(t[E+0],v),f(t[E+1],y),f(t[E+2],I),c(v,y,I,M)}function c(M,v,y,I){let E=I+1,A=[];for(let R=0;R<=E;R++){A[R]=[];let b=M.clone().lerp(y,R/E),_=v.clone().lerp(y,R/E),D=E-R;for(let F=0;F<=D;F++)F===0&&R===E?A[R][F]=b:A[R][F]=b.clone().lerp(_,F/D)}for(let R=0;R<E;R++)for(let b=0;b<2*(E-R)-1;b++){let _=Math.floor(b/2);b%2===0?(d(A[R][_+1]),d(A[R+1][_]),d(A[R][_])):(d(A[R][_+1]),d(A[R+1][_+1]),d(A[R+1][_]))}}function l(M){let v=new C;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let M=new C;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=g(M)/2/Math.PI+.5,I=p(M)/Math.PI+.5;o.push(y,1-I)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],I=o[M+4],E=Math.max(v,y,I),A=Math.min(v,y,I);E>.9&&A<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),I<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){let y=M*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function m(){let M=new C,v=new C,y=new C,I=new C,E=new Z,A=new Z,R=new Z;for(let b=0,_=0;b<r.length;b+=9,_+=6){M.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),E.set(o[_+0],o[_+1]),A.set(o[_+2],o[_+3]),R.set(o[_+4],o[_+5]),I.copy(M).add(v).add(y).divideScalar(3);let D=g(I);x(E,_+0,M,D),x(A,_+2,v,D),x(R,_+4,y,D)}}function x(M,v,y,I){I<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=I/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Hr=class extends Fr{constructor(e){super(e),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fr().fromJSON(s))}return this}},Ob={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=tm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=Vb(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let m=t;m<s;m+=t)u=i[m],d=i[m+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return zr(r,o,t,a,c,f,0),o}};function tm(i,e,t,n,s){let r,o;if(s===Qb(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Tp(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Tp(r,i[r],i[r+1],o);return o&&Xa(o,o.next)&&(Gr(o),o=o.next),o}function es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xa(t,t.next)||bt(t.prev,t,t.next)===0)){if(Gr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Yb(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Bb(i,n,s,r):Fb(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Gr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Hb(es(i),e,t),zr(i,e,t,n,s,r,2)):o===2&&zb(i,e,t,n,s,r):zr(es(i),e,t,n,s,r,1);break}}}function Fb(i){let e=i.prev,t=i,n=i.next;if(bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ls(s,a,r,c,o,l,m.x,m.y)&&bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bb(i,e,t,n){let s=i.prev,r=i,o=i.next;if(bt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,p=du(f,m,e,t,n),M=du(x,g,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Ls(a,h,c,u,l,d,v.x,v.y)&&bt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ls(a,h,c,u,l,d,y.x,y.y)&&bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Ls(a,h,c,u,l,d,v.x,v.y)&&bt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ls(a,h,c,u,l,d,y.x,y.y)&&bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Hb(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Xa(s,r)&&nm(s,n,n.next,r)&&Vr(s,r)&&Vr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Gr(n),Gr(n.next),n=i=r),n=n.next}while(n!==i);return es(n)}function zb(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jb(o,a)){let c=im(o,a);o=es(o,o.next),c=es(c,c.next),zr(o,e,t,n,s,r,0),zr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Vb(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=tm(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Zb(l));for(s.sort(Gb),r=0;r<s.length;r++)t=Wb(s[r],t);return t}function Gb(i,e){return i.x-e.x}function Wb(i,e){let t=Xb(i,e);if(!t)return e;let n=im(t,i);return es(n,n.next),es(t,t.next)}function Xb(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Ls(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Vr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&qb(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function qb(i,e){return bt(i.prev,i,e.prev)<0&&bt(e.next,i,i.next)<0}function Yb(i,e,t,n){let s=i;do s.z===0&&(s.z=du(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$b(s)}function $b(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function du(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ls(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Jb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kb(i,e)&&(Vr(i,e)&&Vr(e,i)&&jb(i,e)&&(bt(i.prev,i,e.prev)||bt(i,e.prev,e))||Xa(i,e)&&bt(i.prev,i,i.next)>0&&bt(e.prev,e,e.next)>0)}function bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xa(i,e){return i.x===e.x&&i.y===e.y}function nm(i,e,t,n){let s=ta(bt(i,e,t)),r=ta(bt(i,e,n)),o=ta(bt(t,n,i)),a=ta(bt(t,n,e));return!!(s!==r&&o!==a||s===0&&ea(i,t,e)||r===0&&ea(i,n,e)||o===0&&ea(t,i,n)||a===0&&ea(t,e,n))}function ea(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ta(i){return i>0?1:i<0?-1:0}function Kb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&nm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Vr(i,e){return bt(i.prev,i,i.next)<0?bt(i,e,i.next)>=0&&bt(i,i.prev,e)>=0:bt(i,e,i.prev)<0||bt(i,i.next,e)<0}function jb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function im(i,e){let t=new fu(i.i,i.x,i.y),n=new fu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Tp(i,e,t,n){let s=new fu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qb(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ar=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ep(e),wp(n,e);let o=e.length;t.forEach(Ep);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,wp(n,t[c]);let a=Ob.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ep(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Da=class i extends lt{constructor(e=new Hr([new Z(.5,.5),new Z(-.5,.5),new Z(-.5,-.5),new Z(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:eM,v,y=!1,I,E,A,R;p&&(v=p.getSpacedPoints(h),y=!0,d=!1,I=p.computeFrenetFrames(h,!1),E=new C,A=new C,R=new C),d||(g=0,f=0,m=0,x=0);let b=a.extractPoints(l),_=b.shape,D=b.holes;if(!Ar.isClockWise(_)){_=_.reverse();for(let q=0,se=D.length;q<se;q++){let P=D[q];Ar.isClockWise(P)&&(D[q]=P.reverse())}}let N=Ar.triangulateShape(_,D),O=_;for(let q=0,se=D.length;q<se;q++){let P=D[q];_=_.concat(P)}function J(q,se,P){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(se,P)}let G=_.length,te=N.length;function W(q,se,P){let Te,ne,_e,le=q.x-se.x,Ue=q.y-se.y,ye=P.x-q.x,w=P.y-q.y,S=le*le+Ue*Ue,B=le*w-Ue*ye;if(Math.abs(B)>Number.EPSILON){let Y=Math.sqrt(S),Q=Math.sqrt(ye*ye+w*w),$=se.x-Ue/Y,Ce=se.y+le/Y,fe=P.x-w/Q,Me=P.y+ye/Q,Qe=((fe-$)*w-(Me-Ce)*ye)/(le*w-Ue*ye);Te=$+le*Qe-q.x,ne=Ce+Ue*Qe-q.y;let oe=Te*Te+ne*ne;if(oe<=2)return new Z(Te,ne);_e=Math.sqrt(oe/2)}else{let Y=!1;le>Number.EPSILON?ye>Number.EPSILON&&(Y=!0):le<-Number.EPSILON?ye<-Number.EPSILON&&(Y=!0):Math.sign(Ue)===Math.sign(w)&&(Y=!0),Y?(Te=-Ue,ne=le,_e=Math.sqrt(S)):(Te=le,ne=Ue,_e=Math.sqrt(S/2))}return new Z(Te/_e,ne/_e)}let ae=[];for(let q=0,se=O.length,P=se-1,Te=q+1;q<se;q++,P++,Te++)P===se&&(P=0),Te===se&&(Te=0),ae[q]=W(O[q],O[P],O[Te]);let ue=[],be,re=ae.concat();for(let q=0,se=D.length;q<se;q++){let P=D[q];be=[];for(let Te=0,ne=P.length,_e=ne-1,le=Te+1;Te<ne;Te++,_e++,le++)_e===ne&&(_e=0),le===ne&&(le=0),be[Te]=W(P[Te],P[_e],P[le]);ue.push(be),re=re.concat(be)}for(let q=0;q<g;q++){let se=q/g,P=f*Math.cos(se*Math.PI/2),Te=m*Math.sin(se*Math.PI/2)+x;for(let ne=0,_e=O.length;ne<_e;ne++){let le=J(O[ne],ae[ne],Te);ie(le.x,le.y,-P)}for(let ne=0,_e=D.length;ne<_e;ne++){let le=D[ne];be=ue[ne];for(let Ue=0,ye=le.length;Ue<ye;Ue++){let w=J(le[Ue],be[Ue],Te);ie(w.x,w.y,-P)}}}let Se=m+x;for(let q=0;q<G;q++){let se=d?J(_[q],re[q],Se):_[q];y?(A.copy(I.normals[0]).multiplyScalar(se.x),E.copy(I.binormals[0]).multiplyScalar(se.y),R.copy(v[0]).add(A).add(E),ie(R.x,R.y,R.z)):ie(se.x,se.y,0)}for(let q=1;q<=h;q++)for(let se=0;se<G;se++){let P=d?J(_[se],re[se],Se):_[se];y?(A.copy(I.normals[q]).multiplyScalar(P.x),E.copy(I.binormals[q]).multiplyScalar(P.y),R.copy(v[q]).add(A).add(E),ie(R.x,R.y,R.z)):ie(P.x,P.y,u/h*q)}for(let q=g-1;q>=0;q--){let se=q/g,P=f*Math.cos(se*Math.PI/2),Te=m*Math.sin(se*Math.PI/2)+x;for(let ne=0,_e=O.length;ne<_e;ne++){let le=J(O[ne],ae[ne],Te);ie(le.x,le.y,u+P)}for(let ne=0,_e=D.length;ne<_e;ne++){let le=D[ne];be=ue[ne];for(let Ue=0,ye=le.length;Ue<ye;Ue++){let w=J(le[Ue],be[Ue],Te);y?ie(w.x,w.y+v[h-1].y,v[h-1].x+P):ie(w.x,w.y,u+P)}}}H(),K();function H(){let q=s.length/3;if(d){let se=0,P=G*se;for(let Te=0;Te<te;Te++){let ne=N[Te];Re(ne[2]+P,ne[1]+P,ne[0]+P)}se=h+g*2,P=G*se;for(let Te=0;Te<te;Te++){let ne=N[Te];Re(ne[0]+P,ne[1]+P,ne[2]+P)}}else{for(let se=0;se<te;se++){let P=N[se];Re(P[2],P[1],P[0])}for(let se=0;se<te;se++){let P=N[se];Re(P[0]+G*h,P[1]+G*h,P[2]+G*h)}}n.addGroup(q,s.length/3-q,0)}function K(){let q=s.length/3,se=0;he(O,se),se+=O.length;for(let P=0,Te=D.length;P<Te;P++){let ne=D[P];he(ne,se),se+=ne.length}n.addGroup(q,s.length/3-q,1)}function he(q,se){let P=q.length;for(;--P>=0;){let Te=P,ne=P-1;ne<0&&(ne=q.length-1);for(let _e=0,le=h+g*2;_e<le;_e++){let Ue=G*_e,ye=G*(_e+1),w=se+Te+Ue,S=se+ne+Ue,B=se+ne+ye,Y=se+Te+ye;ke(w,S,B,Y)}}}function ie(q,se,P){c.push(q),c.push(se),c.push(P)}function Re(q,se,P){Ne(q),Ne(se),Ne(P);let Te=s.length/3,ne=M.generateTopUV(n,s,Te-3,Te-2,Te-1);Ge(ne[0]),Ge(ne[1]),Ge(ne[2])}function ke(q,se,P,Te){Ne(q),Ne(se),Ne(Te),Ne(se),Ne(P),Ne(Te);let ne=s.length/3,_e=M.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);Ge(_e[0]),Ge(_e[1]),Ge(_e[3]),Ge(_e[1]),Ge(_e[2]),Ge(_e[3])}function Ne(q){s.push(c[q*3+0]),s.push(c[q*3+1]),s.push(c[q*3+2])}function Ge(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Aa[s.type]().fromJSON(s)),new i(n,e.options)}},eM={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Z(r,o),new Z(a,c),new Z(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Z(o,1-c),new Z(l,1-u),new Z(d,1-m),new Z(x,1-p)]:[new Z(a,1-c),new Z(h,1-u),new Z(f,1-m),new Z(g,1-p)]}};function tM(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Yn=class i extends Ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},La=class i extends Ia{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xs=class i extends lt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new C,m=new Z;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let M=p+g,v=M,y=M+n+1,I=M+n+2,E=M+1;a.push(v,y,E),a.push(y,I,E)}}this.setIndex(a),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var qs=class i extends lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,d=new C,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let M=[],v=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let I=0;I<=t;I++){let E=I/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(E+y,1-v),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let v=h[p][M+1],y=h[p][M],I=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&f.push(v,y,E),(p!==n-1||c<Math.PI)&&f.push(y,I,E)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ua=class i extends lt{constructor(e=new Ea(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new Z,h=new C,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),M(),p()}function g(v){h=e.getPointAt(v/t,h);let y=o.normals[v],I=o.binormals[v];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,R=Math.sin(A),b=-Math.cos(A);c.x=b*y.x+R*I.x,c.y=b*y.y+R*I.y,c.z=b*y.z+R*I.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let I=(s+1)*(v-1)+(y-1),E=(s+1)*v+(y-1),A=(s+1)*v+y,R=(s+1)*(v-1)+y;m.push(I,E,R),m.push(E,A,R)}}function M(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)l.x=v/t,l.y=y/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Aa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ka=class extends dt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ut=class extends Xn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zu,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Na=class extends Xn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new me(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zu,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function na(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ys=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pu=class extends Ys{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mf,endingEnd:Mf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sf:r=e,a=2*t-n;break;case Tf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sf:o=e,c=2*n-t;break;case Tf:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+M*o[l+I]+v*o[c+I]+y*o[u+I];return r}},mu=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},gu=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=na(t,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:na(e.times,Array),values:na(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ca:t=this.InterpolantFactoryMethodDiscrete;break;case Vh:t=this.InterpolantFactoryMethodLinear;break;case Ml:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return Vh;case this.InterpolantFactoryMethodSmooth:return Ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&nM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ml,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Vh;var ts=class extends Un{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=ca;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var xu=class extends Un{};xu.prototype.ValueTypeName="color";var yu=class extends Un{};yu.prototype.ValueTypeName="number";var vu=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Xt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Oa=class extends Un{InterpolantFactoryMethodLinear(e){return new vu(this.times,this.values,this.getValueSize(),e)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Un{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ca;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var _u=class extends Un{};_u.prototype.ValueTypeName="vector";var bu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},iM=new bu,Mu=class{constructor(e){this.manager=e!==void 0?e:iM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Mu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Di=class extends Wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},th=new tt,Ap=new C,Cp=new C,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ap),Cp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cp),t.updateMatrixWorld(),th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Rp=new tt,br=new C,nh=new C,Su=class extends Fa{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Z(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),br.setFromMatrixPosition(e.matrixWorld),n.position.copy(br),nh.copy(n.position),nh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nh),n.updateMatrixWorld(),s.makeTranslation(-br.x,-br.y,-br.z),Rp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rp)}},Ba=class extends Wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Tu=class extends Fa{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Tu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var $s=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ha=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Pp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Pp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Pp(){return performance.now()}var Wu="\\[\\]\\.:\\/",sM=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",rM="[^"+Wu.replace("\\.","")+"]",oM=/((?:WC+[\/:])*)/.source.replace("WC",Xu),aM=/(WCOD+)?/.source.replace("WCOD",rM),cM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),lM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),hM=new RegExp("^"+oM+aM+cM+lM+"$"),uM=["material","materials","bones","map"],Eu=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sM,"")}static parseTrackName(e){let t=hM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Eu;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iS=new Float32Array(1);var Ip=new tt,za=class{constructor(e,t,n=0,s=1/0){this.ray=new Rr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ip.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ip),this}intersectObject(e,t=!0,n=[]){return wu(e,this,n,t),n.sort(Dp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)wu(e[s],this,n,t);return n.sort(Dp),n}};function Dp(i,e){return i.distance-e.distance}function wu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)wu(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Au}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Au);var qa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dM=new Ii(-1,1,1,-1,0,1),qu=class extends lt{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},fM=new qu,Ui=class{constructor(e){this._mesh=new Ke(fM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ks=class extends dn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$n.clone(e.uniforms),this.material=new dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ui(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var qr=class extends dn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ya=class extends dn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var $a=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Z);this._width=n.width,this._height=n.height,t=new Et(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ks(qa),this.copyPass.material.blending=Wn,this.clock=new Ha}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}qr!==void 0&&(o instanceof qr?n=!0:o instanceof Ya&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Za=class extends dn{constructor(){super();let e=sm;this.uniforms=$n.clone(e.uniforms),this.material=new ka({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ui(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},et.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ru?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Iu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Du?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var rm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var js=class i extends dn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Z(e.x,e.y):new Z(256,256),this.clearColor=new me(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Et(r,o,{type:jt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Et(r,o,{type:jt});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Et(r,o,{type:jt});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=rm;this.highPassUniforms=$n.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Z(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=qa;this.copyUniforms=$n.clone(h.uniforms),this.blendMaterial=new dt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:yn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new me,this.oldClearAlpha=1,this.basic=new Bt,this.fsQuad=new Ui(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Z(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Z(.5,.5)},direction:{value:new Z(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};js.BlurDirectionX=new Z(1,0);js.BlurDirectionY=new Z(0,1);var fn=["drone","scout","crawler","flak"],Mt={drone:{name:"Drone crew",cost:500,buildTicks:60,hp:30,speed:60,range:3e3,damage:3,cooldown:15,antiAir:!1},scout:{name:"Scout rover",cost:900,buildTicks:100,hp:60,speed:130,range:4e3,damage:4,cooldown:6,antiAir:!1},crawler:{name:"Crawler",cost:3e3,buildTicks:200,hp:300,speed:45,range:5e3,damage:30,cooldown:30,antiAir:!1},flak:{name:"Flak rover",cost:4e3,buildTicks:240,hp:120,speed:70,range:7e3,damage:16,cooldown:10,antiAir:!0}},ki=["hold","patrol","claim","defend","assault"],Sn={hold:{name:"Hold",cost:100},patrol:{name:"Patrol",cost:500},claim:{name:"Claim nearest rig",cost:800},defend:{name:"Defend nearest rig",cost:500},assault:{name:"Assault enemy HQ",cost:3500}};function Yr(i){return i==="drone"?pM:mM}var pM=["hold","patrol","claim","assault"],mM=["hold","patrol","defend","assault"];function om(i,e){return Yr(i).includes(e)}var Ja=1200,Ka=5*1e3,Yu=5e3,am=40,cm=60,lm=4,Qs=3e3,Be={hp:400,maxPower:6e3,flySpeed:250,walkSpeed:80,drainFly:2,drainHaul:6,drainWalk:1,recharge:40,repair:3,repairDelay:40,serviceRadius:1500,pickupRadius:3e3,respawnTicks:100,fireCooldown:5,bulletSpeed:600,bulletTtl:12,flyDamage:6,walkDamage:20,hitRadius:900,assistCos:940},$u=700,$r=3e3,Zu=2,Zr=4*1e3,ja=5*1e3,PS=6*1e3;function Ju(i,e){return[63-i,47-e]}function Qa(){let i=new Uint8Array(64*48),e=(c,l,h)=>{if(c<0||l<0||c>=64||l>=48)return;i[l*64+c]=h;let[u,d]=Ju(c,l);i[d*64+u]=h};for(let c=0;c<64;c++){let l=Math.round(9+c*30/63);for(let h=-1;h<=0;h++)e(c,l+h,3)}for(let c of[16,17,18]){let l=Math.round(9+c*30/63);for(let h=-2;h<=1;h++)e(c,l+h,0)}let t=[[10,20,2],[24,34,3],[40,12,2],[28,8,2],[6,33,1]];for(let[c,l,h]of t)for(let u=l-h;u<=l+h;u++)for(let d=c-h;d<=c+h;d++)(d-c)*(d-c)+(u-l)*(u-l)<=h*h+1&&e(d,u,1);let n=[[18,40,18,46],[8,26,15,26],[36,30,36,36],[44,20,50,20]];for(let[c,l,h,u]of n){let d=Math.max(Math.abs(h-c),Math.abs(u-l));for(let f=0;f<=d;f++)e(Math.round(c+(h-c)*f/d),Math.round(l+(u-l)*f/d),2)}let s=[4,43],r=Ju(s[0],s[1]),o=[[14,38],[30,42],[8,14]],a=[];for(let c of o)a.push(c,Ju(c[0],c[1]));for(let[c,l]of[s,r,...a])for(let h=-2;h<=2;h++)for(let u=-2;u<=2;u++)e(c+u,l+h,0);return{w:64,h:48,tiles:i,hq:[s,r],rigs:a}}function Qt(i,e,t){let n=Math.floor(e/1e3),s=Math.floor(t/1e3);return n<0||s<0||n>=i.w||s>=i.h?2:i.tiles[s*i.w+n]??2}function Ni(i){return i===0||i===3}function Kr(i){return i*1e3+1e3/2}var hm="orehawk.music";function kn(i){return 440*Math.pow(2,(i-69)/12)}function Tn(i,e,t,n,s,r,o){let a=i.createGain();return a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(s,t+n),a.gain.setValueAtTime(s,t+n+r),a.gain.exponentialRampToValueAtTime(1e-4,t+n+r+o),a.connect(e),a}function pn(i,e,t,n,s,r,o=0){let a=i.createOscillator();return a.type=e,a.frequency.setValueAtTime(t,n),a.detune.value=o,a.connect(r),a.start(n),a.stop(s),a}function ed(i,e,t,n){let s=i.ctx.createBufferSource();s.buffer=i.noise,s.connect(n),s.start(e,Math.random()*.8),s.stop(e+t+.02)}function Ku(i,e,t,n,s,r){let{ctx:o}=i,a=o.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(700,t),a.frequency.linearRampToValueAtTime(1300,t+s*.5),a.frequency.linearRampToValueAtTime(800,t+s),a.Q.value=.4;let c=Tn(o,e,t,1.6,r/n.length,Math.max(0,s-1.6),2.2);a.connect(c);let l=t+s+2.4;for(let h of n)pn(o,"sawtooth",kn(h),t,l,a,-9),pn(o,"sawtooth",kn(h),t,l,a,9)}function ec(i,e,t,n,s,r,o){let{ctx:a}=i,c=Tn(a,e,n,.008,r,0,o);c.connect(t),pn(a,"triangle",kn(s),n,n+o+.1,c);let l=Tn(a,e,n,.004,r*.25,0,o*.5);l.connect(t),pn(a,"sine",kn(s+12),n,n+o+.1,l)}function ju(i,e,t,n,s,r){let o=Tn(i.ctx,e,t,1,r,Math.max(0,s-1),1.5);pn(i.ctx,"sine",kn(n),t,t+s+1.7,o)}function um(i,e,t,n,s){let{ctx:r}=i,o=r.createBiquadFilter();o.type="lowpass",o.Q.value=5,o.frequency.setValueAtTime(220,t),o.frequency.linearRampToValueAtTime(1400,t+.012),o.frequency.exponentialRampToValueAtTime(260,t+s);let a=Tn(r,e,t,.005,.2,s*.5,s*.6);o.connect(a),pn(r,"sawtooth",kn(n),t,t+s*1.3,o),pn(r,"square",kn(n-12),t,t+s*1.3,o)}function fm(i,e,t){let{ctx:n}=i,s=Tn(n,e,t,.002,.85,.02,.3);pn(n,"sine",150,t,t+.4,s).frequency.exponentialRampToValueAtTime(42,t+.13);let o=n.createBiquadFilter();o.type="highpass",o.frequency.value=3e3,o.connect(Tn(n,e,t,.001,.12,0,.015)),ed(i,t,.03,o)}function dm(i,e,t,n=1){let{ctx:s}=i,r=s.createBiquadFilter();r.type="bandpass",r.frequency.value=1900,r.Q.value=.7,r.connect(Tn(s,e,t,.002,.32*n,.01,.15)),ed(i,t,.2,r),pn(s,"triangle",210,t,t+.12,Tn(s,e,t,.002,.16*n,0,.08)).frequency.exponentialRampToValueAtTime(150,t+.08)}function Qu(i,e,t,n,s){let{ctx:r}=i,o=r.createBiquadFilter();o.type="highpass",o.frequency.value=7600,o.connect(Tn(r,e,t,.001,s,0,n?.22:.04)),ed(i,t,n?.26:.06,o)}function gM(i,e,t,n,s){let{ctx:r}=i,o=r.createBiquadFilter();o.type="lowpass",o.Q.value=2,o.frequency.setValueAtTime(3200,n),o.frequency.exponentialRampToValueAtTime(700,n+.2);let a=Tn(r,e,n,.004,.11,.03,.18);a.connect(t),o.connect(a);for(let c of s)pn(r,"square",kn(c),n,n+.3,o,-6),pn(r,"sawtooth",kn(c),n,n+.3,o,6)}function pm(i,e,t,n,s,r){let{ctx:o}=i,a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=2600,a.Q.value=1;let c=Tn(o,e,n,.01,.075,Math.max(0,r-.06),.12);c.connect(t),a.connect(c);let l=pn(o,"square",kn(s),n,n+r+.2,a),h=pn(o,"sawtooth",kn(s),n,n+r+.2,a,8);if(r>.3){let u=o.createOscillator();u.frequency.value=5.5;let d=o.createGain();d.gain.setValueAtTime(0,n),d.gain.linearRampToValueAtTime(12,n+r),u.connect(d),d.connect(l.detune),d.connect(h.detune),u.start(n),u.stop(n+r+.2)}}function td(i,e,t,n,s){let r=i.createGain(),o=i.createDelay(2);o.delayTime.value=t;let a=i.createGain();a.gain.value=n;let c=i.createBiquadFilter();c.type="lowpass",c.frequency.value=2400;let l=i.createGain();return l.gain.value=s,r.connect(o),o.connect(c),c.connect(a),a.connect(o),c.connect(l),l.connect(e),r}function xM(i,e){let n=.21428571428571427,s=td(i.ctx,e,n*3,.42,.4),r=[{pad:[57,60,64,65],root:38,arp:[62,65,69,72,76,77]},{pad:[53,57,62,65],root:34,arp:[58,62,65,69,72,74]},{pad:[53,57,58,62],root:31,arp:[55,58,62,65,69,70]},{pad:[55,57,62,64],root:33,arp:[57,62,64,67,69,73]}],o=[0,2,4,2,3,1,2,-1,0,2,4,5,4,2,1,-1];return{bpm:70,steps:128,play(a,c){let l=r[Math.floor(a/32)%4];if(!l)return;let h=a%32;if(h===0&&(Ku(i,e,c,l.pad,n*32,.16),ju(i,e,c,l.root,n*32,.1)),a%2===0){let u=o[h/2%16]??-1,d=l.arp[u];u>=0&&d!==void 0&&ec(i,e,s,c,d,.07,1.1)}a%64===40&&ec(i,e,s,c,(l.arp[5]??72)+12,.035,2.2)}}}function yM(i,e){let s=td(i.ctx,e,.375,.3,.28),r=i.ctx.createGain();r.gain.value=.9,r.connect(e);let o=[45,41,48,43,45,41,43,40],a=[[57,60,64],[57,60,65],[55,60,64],[55,59,62],[57,60,64],[57,60,65],[55,59,62],[56,59,64]],c=[0,0,12,0,0,12,0,7],l=[[0,76,2],[2,74,2],[4,72,2],[6,69,4],[12,72,2],[14,74,2],[16,77,4],[20,76,2],[22,72,2],[24,69,6],[30,72,2],[32,74,2],[34,71,2],[36,67,4],[40,74,2],[42,76,2],[44,79,4],[48,80,6],[54,76,2],[56,74,2],[58,71,2],[60,68,4]],h=new Map;for(let[u,d,f]of l)h.set(u,[d,f]);return{bpm:120,steps:128,play(u,d){let f=Math.floor(u/16),m=u%16,x=o[f]??45;(m===0||m===8||m===11&&f%2===1||m===14&&f===7)&&fm(i,r,d),(m===4||m===12)&&dm(i,r,d),f===7&&m>=13&&dm(i,r,d,.55+(m-13)*.2),m%2===0?Qu(i,r,d,m===14&&f%2===0,.07):f>=4&&Qu(i,r,d,!1,.035),m%2===0&&um(i,e,d,x+(c[m/2]??0),.125*1.7),m===15&&f%2===1&&um(i,e,d,x+12,.125*.9);let g=a[f];if(g&&(f<4?m===2||m===7||m===10:m===2)&&gM(i,e,s,d,g),f>=4){let p=h.get(u-64);p&&pm(i,e,s,d,p[0],p[1]*.125)}}}}var tc=class{ctx=null;bus=null;voices=null;want="none";insts=[];timer=null;endTimer=null;vol=.6;muted=!1;onChange=null;constructor(){try{let e=typeof localStorage>"u"?null:localStorage.getItem(hm);if(e){let t=JSON.parse(e);typeof t.vol=="number"&&t.vol>=0&&t.vol<=1&&(this.vol=t.vol),typeof t.muted=="boolean"&&(this.muted=t.muted)}}catch{}}get enabled(){return!this.muted}get volume(){return this.vol}attach(e,t,n){if(this.ctx===e)return;this.ctx=e,this.bus=t,this.voices={ctx:e,noise:n},this.applyGain(0);let s=this.want;(s==="title"||s==="match")&&this.start(s)}toggleMute(){this.muted=!this.muted,this.changed()}setVolume(e){this.vol=Math.max(0,Math.min(1,Math.round(e*100)/100)),this.vol>0&&this.muted&&(this.muted=!1),this.changed()}changed(){this.applyGain(.05);try{localStorage.setItem(hm,JSON.stringify({vol:this.vol,muted:this.muted}))}catch{}this.onChange?.()}applyGain(e){if(!this.ctx||!this.bus)return;let t=this.muted?0:this.vol*this.vol*.9;e>0?this.bus.gain.setTargetAtTime(t,this.ctx.currentTime,e):this.bus.gain.value=t}play(e){this.endTimer&&(clearTimeout(this.endTimer),this.endTimer=null),this.want!==e&&(this.want=e,this.ctx&&this.start(e))}jingle(e){if(this.endTimer&&clearTimeout(this.endTimer),!this.ctx||!this.voices||!this.bus){this.want="title";return}this.want="end",this.start("none");let t=this.voices,n=this.ctx.currentTime+.25,s=this.ctx.createGain();s.gain.value=1,s.connect(this.bus);let r=td(this.ctx,s,.24,.35,.35);e?([72,76,79,84].forEach((o,a)=>pm(t,s,r,n+a*.11,o,a===3?.9:.1)),Ku(t,s,n+.33,[60,64,67,72,76],2.2,.22),ju(t,s,n+.33,36,2.2,.14),fm(t,s,n+.33),Qu(t,s,n+.33,!0,.08),ec(t,s,r,n+.9,88,.05,2.2)):([69,67,64].forEach((o,a)=>ec(t,s,r,n+a*.36,o,.09,1.2)),Ku(t,s,n+1,[57,60,64],2.6,.2),ju(t,s,n+1,33,2.6,.14)),this.endTimer=setTimeout(()=>{this.endTimer=null,this.want==="end"&&(this.want="title",this.start("title"))},5200)}start(e){let t=this.ctx,n=this.voices,s=this.bus;if(!t||!n||!s)return;let r=t.currentTime;for(let o of this.insts)o.stopAt===1/0&&(o.gain.gain.cancelScheduledValues(r),o.gain.gain.setValueAtTime(o.gain.gain.value,r),o.gain.gain.linearRampToValueAtTime(1e-4,r+1.6),o.stopAt=r+1.6+.1);if(e!=="none"){let o=t.createGain();o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(e==="match"?.7:1,r+1.6),o.connect(s);let a=e==="title"?xM(n,o):yM(n,o);this.insts.push({name:e,track:a,gain:o,step:0,next:r+.1,stopAt:1/0})}this.timer||(this.timer=setInterval(()=>this.schedule(),40)),this.schedule()}schedule(){let e=this.ctx;if(!e)return;let t=e.currentTime,n=0;for(let s of this.insts){if(t>s.stopAt){let o=s.gain;setTimeout(()=>o.disconnect(),3e3);continue}this.insts[n++]=s,s.next<t-.1&&(s.next=t+.05);let r=15/s.track.bpm;for(;s.next<t+.25&&s.next<s.stopAt;)s.track.play(s.step%s.track.steps,s.next),s.step++,s.next+=r}this.insts.length=n,n===0&&this.timer&&(clearInterval(this.timer),this.timer=null)}};var nc=class{ctx=null;main=null;master=null;musicBus=null;noise=null;music=new tc;engineOsc=null;engineOsc2=null;engineGain=null;engineFilter=null;last=new Map;on=!1;onChange=null;get enabled(){return this.on}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.main=t.createGain(),this.main.gain.value=.5;let n=t.createDynamicsCompressor();this.main.connect(n).connect(t.destination),this.master=t.createGain(),this.master.connect(this.main),this.musicBus=t.createGain(),this.musicBus.connect(this.main);let s=t.sampleRate;this.noise=t.createBuffer(1,s,t.sampleRate);let r=this.noise.getChannelData(0),o=12345;for(let a=0;a<s;a++)o=o*16807%2147483647,r[a]=o/2147483647*2-1;this.on=!0,this.music.attach(t,this.musicBus,this.noise),this.onChange?.(!0)}toggle(){if(!this.ctx){this.unlock();return}this.on=!this.on,this.main&&this.main.gain.setTargetAtTime(this.on?.5:0,this.ctx.currentTime,.02),this.onChange?.(this.on)}ok(e,t){let n=this.ctx;if(!n||!this.on||!this.master)return null;let s=n.currentTime*1e3;return s-(this.last.get(e)??-1e9)<t?null:(this.last.set(e,s),n)}env(e,t,n,s,r=e.currentTime){let o=e.createGain();return o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),r+n),o.gain.exponentialRampToValueAtTime(1e-4,r+n+s),this.master&&o.connect(this.master),o}tone(e,t,n,s,r,o,a=0){let c=e.currentTime+a,l=e.createOscillator();l.type=t,l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,s),c+o),l.connect(this.env(e,r,.005,o,c)),l.start(c),l.stop(c+o+.05)}burst(e,t,n,s,r,o="lowpass",a=0){if(!this.noise)return;let c=e.createBufferSource();c.buffer=this.noise;let l=e.createBiquadFilter();l.type=o,l.frequency.setValueAtTime(t,e.currentTime),a>0&&l.frequency.exponentialRampToValueAtTime(a,e.currentTime+r),l.Q.value=n,c.connect(l).connect(this.env(e,s,.004,r)),c.start(e.currentTime,Math.random()*.5),c.stop(e.currentTime+r+.05)}shot(e=1){let t=this.ok("shot",60);t&&(this.tone(t,"square",900,260,.08*e,.08),this.burst(t,3e3,.8,.05*e,.05,"highpass"))}laser(e=1){let t=this.ok("laser",45);t&&this.tone(t,"sawtooth",1500+Math.random()*300,500,.035*e,.09)}explosion(e,t=1){let n=this.ok("boom"+(e>1.2?"L":"S"),70);if(!n)return;let s=Math.min(1,t);this.burst(n,900*e,.7,.5*s*Math.min(1.3,e),.35+.35*e,"lowpass",80),this.tone(n,"sine",110,35,.4*s*Math.min(1.2,e),.3+.25*e)}flak(e=1){let t=this.ok("flak",60);if(!t)return;let n=Math.min(1,e);this.burst(t,1400,.8,.22*n,.16,"lowpass",200),this.tone(t,"sine",180,60,.18*n,.12)}pickup(){let e=this.ok("pick",80);e&&(this.tone(e,"triangle",440,660,.15,.09),this.tone(e,"triangle",660,990,.15,.12,.08))}drop(){let e=this.ok("drop",80);e&&(this.tone(e,"triangle",660,440,.15,.09),this.tone(e,"triangle",440,300,.15,.14,.08))}claim(e){let t=this.ok("claim",200);if(!t)return;(e?[523,659,784,1047]:[440,370,311]).forEach((s,r)=>this.tone(t,"triangle",s,s*1.01,.16,.16,r*.09))}alert(){let e=this.ok("alert",600);if(e)for(let t=0;t<2;t++)this.tone(e,"square",880,880,.08,.12,t*.28),this.tone(e,"square",660,660,.08,.12,t*.28+.14)}blip(e){let t=this.ok("blip"+e,150);t&&(e?this.tone(t,"sine",880,1320,.12,.12):this.tone(t,"square",200,150,.08,.15))}engine(e,t,n){let s=this.ctx;if(!s||!this.master)return;this.engineOsc||(this.engineOsc=s.createOscillator(),this.engineOsc2=s.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc2.type="triangle",this.engineFilter=s.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.Q.value=2,this.engineGain=s.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(this.engineFilter),this.engineOsc2.connect(this.engineFilter),this.engineFilter.connect(this.engineGain).connect(this.master),this.engineOsc.start(),this.engineOsc2.start());let r=s.currentTime,o=e==="fly"?70+t*30+(n?-8:0):45+t*10;this.engineOsc.frequency.setTargetAtTime(o,r,.1),this.engineOsc2?.frequency.setTargetAtTime(o*2.01,r,.1),this.engineFilter?.frequency.setTargetAtTime(e==="fly"?380+t*500:220,r,.1);let a=e==="off"?0:e==="fly"?.045+t*.03:.02+t*.03;this.engineGain?.gain.setTargetAtTime(this.on?a:0,r,.08)}};var mm=[[1,0,10],[-1,0,10],[0,1,10],[0,-1,10],[1,1,14],[1,-1,14],[-1,1,14],[-1,-1,14]],Zn=2147483647;function gm(i,e){return i===0?1:i===3?e?-1:8:-1}var ic=class{constructor(e){this.map=e}cache=new Map;field(e,t,n=!1){let s=(t*this.map.w+e)*2+(n?1:0),r=this.cache.get(s);if(r)return r;this.cache.size>256&&this.cache.clear();let o=this.build(e,t,n);return this.cache.set(s,o),o}passable(e,t,n){let{w:s,h:r,tiles:o}=this.map;return e<0||t<0||e>=s||t>=r?!1:gm(o[t*s+e]??2,n)>=0}build(e,t,n){let{w:s,h:r,tiles:o}=this.map,a=new Int32Array(s*r).fill(Zn),c=t*s+e;a[c]=0;let l=[[c]];for(let h=0;h<l.length;h++){let u=l[h];if(u)for(let d of u){if(a[d]!==h)continue;let f=d%s,m=(d-f)/s;for(let[x,g,p]of mm){let M=f+x,v=m+g;if(M<0||v<0||M>=s||v>=r)continue;let y=v*s+M,I=gm(o[y]??2,n);if(I<0||x!==0&&g!==0&&(!this.passable(M,m,n)||!this.passable(f,v,n)))continue;let E=h+p*I;E<(a[y]??Zn)&&(a[y]=E,(l[E]??=[]).push(y))}}}return a}cost(e,t,n){let s=Math.floor(t/1e3),r=Math.floor(n/1e3);return s<0||r<0||s>=this.map.w||r>=this.map.h?Zn:e[r*this.map.w+s]??Zn}nextStep(e,t,n,s=!1){let{w:r,h:o}=this.map,a=Math.floor(t/1e3),c=Math.floor(n/1e3),l=e[c*r+a]??Zn;if(l===Zn)return null;let h=l,u=a,d=c;for(let[f,m]of mm){let x=a+f,g=c+m;if(x<0||g<0||x>=r||g>=o||f!==0&&m!==0&&(!this.passable(x,c,s)||!this.passable(a,g,s)))continue;let p=e[g*r+x]??Zn;p<h&&(h=p,u=x,d=g)}return[u*1e3+1e3/2,d*1e3+1e3/2]}};function xm(i){let e=i+1831565813|0,t=Math.imul(e^e>>>15,1|e);t=t+Math.imul(t^t>>>7,61|t)^t;let n=(t^t>>>14)>>>0;return[e,n]}function ym(i,e,t){return{side:i,x:e,y:t,fx:i===0?1:-1,fy:0,vx:0,vy:0,mode:"fly",hp:Be.hp,power:Be.maxPower,carrying:null,respawn:0,cooldown:0,repairWait:0,lastHp:Be.hp}}function lc(i){let e=Qa(),t=[],n=1;e.hq.forEach(([a,c],l)=>{t.push({id:n++,kind:"hq",side:l,x:Kr(a),y:Kr(c),hp:Qs,capture:[0,0]})});for(let[a,c]of e.rigs)t.push({id:n++,kind:"rig",side:null,x:Kr(a),y:Kr(c),hp:0,capture:[0,0]});let s=t[0],r=t[1];if(!s||!r)throw new Error("map has no HQs");let o={tick:0,rng:i|0,nextId:n,ore:[Yu,Yu],crafts:[ym(0,s.x,s.y),ym(1,r.x,r.y)],units:[],structures:t,jobs:[],bullets:[],shots:[],events:[],winner:null};return{map:e,flow:new ic(e),state:o}}function vm(i,e){let[t,n]=xm(i.rng);return i.rng=t,n%e}function Ht(i,e,t,n){let s=i-t,r=e-n;return s*s+r*r}function cc(i,e,t){let n=(t?i.w:i.h)*1e3-1;return e<0?0:e>n?n:e}function Qr(i,e){if(e.respawn>0||e.mode!=="fly"||e.carrying!==null)return null;let t=null,n=Be.pickupRadius*Be.pickupRadius;for(let s of i.units){if(s.side!==e.side||s.state==="carried")continue;let r=Ht(s.x,s.y,e.x,e.y);(r<n||r===n&&(t===null||s.id<t.id))&&(t=s,n=r)}return t}function mn(i,e){let t=i.structures.find(n=>n.kind==="hq"&&n.side===e);if(!t)throw new Error("missing HQ");return t}function tr(i,e,t,n){let s=Be.serviceRadius*Be.serviceRadius;for(let r of i.structures)if(r.side===n&&Ht(r.x,r.y,e,t)<=s)return r;return null}function nd(i,e,t){return i.ore[e]<t?(i.events.push({kind:"noFunds",side:e}),!1):(i.ore[e]-=t,!0)}function _m(i,e,t){let{state:n,map:s}=i,r=e.side;if(t.buy){let u=Mt[t.buy];if(nd(n,r,u.cost)){let d=tr(n,e.x,e.y,r)??mn(n,r);n.jobs.push({side:r,type:t.buy,ticksLeft:u.buildTicks,structureId:d.id})}}if(e.respawn>0)return;let o=e.carrying===null?void 0:n.units.find(u=>u.id===e.carrying);if(t.order&&o&&om(o.type,t.order)&&nd(n,r,Sn[t.order].cost)&&(o.order=t.order),t.toggleMode&&!o&&(e.mode==="fly"?Ni(Qt(s,e.x,e.y))&&(e.mode="walker"):e.mode="fly"),t.pickupDrop&&e.mode==="fly")if(o)Qt(s,e.x,e.y)===0&&(o.order===null&&nd(n,r,Sn.hold.cost)&&(o.order="hold"),o.order!==null&&(o.state="active",o.x=e.x,o.y=e.y,o.homeX=e.x,o.homeY=e.y,o.wpX=e.x,o.wpY=e.y,delete o.guard,e.carrying=null));else{let u=Qr(n,e);u&&(u.state="carried",e.carrying=u.id)}let a=Math.sign(t.mx),c=Math.sign(t.my),l=e.x,h=e.y;if(a!==0||c!==0){e.fx=a,e.fy=c;let u=e.mode==="fly"?Be.flySpeed:Be.walkSpeed,f=a!==0&&c!==0?Math.trunc(u*707/1e3):u,m=cc(s,e.x+a*f,!0),x=cc(s,e.y+c*f,!1);e.mode==="fly"?(e.x=m,e.y=x):(Ni(Qt(s,m,e.y))&&(e.x=m),Ni(Qt(s,e.x,x))&&(e.y=x))}if(e.vx=e.x-l,e.vy=e.y-h,e.cooldown>0&&e.cooldown--,t.fire&&e.cooldown===0&&!o){e.cooldown=Be.fireCooldown;let u,d,f=vM(t);if(f)[u,d]=_M(n,e,f[0],f[1]);else{let x=e.fx!==0&&e.fy!==0?Math.trunc(Be.bulletSpeed*707/1e3):Be.bulletSpeed;u=e.fx*x,d=e.fy*x}n.bullets.push({side:r,x:e.x,y:e.y,dx:u,dy:d,damage:e.mode==="fly"?Be.flyDamage:Be.walkDamage,ttl:Be.bulletTtl})}}var rc=1e6;function oc(i){return Math.trunc(Math.sqrt(i))}function vM(i){let e=s=>{if(s===void 0||!Number.isFinite(s))return 0;let r=Math.trunc(s);return r>rc?rc:r<-rc?-rc:r},t=e(i.aimX),n=e(i.aimY);return t===0&&n===0?null:[t,n]}function _M(i,e,t,n){let s=Be.bulletSpeed,r=t,o=n,a=i.crafts[e.side===0?1:0];if(e.mode==="fly"&&a.respawn===0&&a.mode==="fly"){let l=a.x-e.x,h=a.y-e.y,u=oc(l*l+h*h),d=oc(t*t+n*n);if(u>0&&d>0&&u<=s*Be.bulletTtl+Be.hitRadius){let f=Math.trunc(t*1024/d),m=Math.trunc(n*1024/d);if((f*l+m*h)*1e3>=Be.assistCos*1024*u){let x=l,g=h;for(let p=0;p<2;p++){let M=Math.trunc(oc(x*x+g*g)/s);x=l+a.vx*M,g=h+a.vy*M}r=x,o=g}}}let c=oc(r*r+o*o);return c===0?[e.fx*s,e.fy*s]:[Math.trunc(r*s/c),Math.trunc(o*s/c)]}function Mm(i,e){if(e.carrying!==null){let t=e.carrying;i.units=i.units.filter(n=>n.id!==t),e.carrying=null}e.respawn=Be.respawnTicks,e.mode="fly",i.events.push({kind:"craftDown",side:e.side})}function bm(i,e){let{state:t,map:n}=i;if(e.respawn>0){if(e.respawn--,e.respawn===0){let a=mn(t,e.side);e.x=a.x,e.y=a.y,e.hp=Be.hp,e.lastHp=Be.hp,e.repairWait=0,e.power=Math.trunc(Be.maxPower/2),e.cooldown=0,e.vx=0,e.vy=0}return}e.hp<e.lastHp?e.repairWait=Be.repairDelay:e.repairWait>0&&e.repairWait--;let s=e.carrying!==null?Be.drainHaul:e.mode==="fly"?Be.drainFly:Be.drainWalk;if(e.power-=s,e.mode==="walker"&&Qt(n,e.x,e.y)===3&&(e.hp-=Zu),(e.mode==="fly"?tr(t,e.x,e.y,e.side):null)&&(e.power=Math.min(Be.maxPower,e.power+Be.recharge),e.repairWait===0&&(e.hp=Math.min(Be.hp,e.hp+Be.repair)),e.carrying!==null)){let a=t.units.find(c=>c.id===e.carrying);a&&(a.power=Math.min($r,a.power+Be.recharge),a.hp=Math.min(Mt[a.type].hp,a.hp+Be.repair))}(e.power<=0||e.hp<=0)&&(e.power=0,Mm(t,e));let o=e.carrying===null?void 0:t.units.find(a=>a.id===e.carrying);o&&(o.x=e.x,o.y=e.y),e.lastHp=e.hp}function Sm(i,e){return e.respawn===0&&e.repairWait>0&&e.mode==="fly"&&e.hp<Be.hp&&tr(i,e.x,e.y,e.side)!==null}function bM(i){let e=[];for(let t of i.jobs){if(t.ticksLeft--,t.ticksLeft>0){e.push(t);continue}let n=i.structures.find(h=>h.id===t.structureId);(!n||n.side!==t.side)&&(n=mn(i,t.side));let s=i.units.filter(h=>h.state==="waiting"&&Math.abs(h.x-n.x)<2*1e3&&Math.abs(h.y-n.y)<2*1e3).length,r=(s%3-1)*600,o=Math.trunc(s/3)%3*600-600,a=Mt[t.type],c=n.x+r,l=n.y+o;i.units.push({id:i.nextId++,side:t.side,type:t.type,x:c,y:l,hp:a.hp,power:$r,state:"waiting",order:null,homeX:c,homeY:l,wpX:c,wpY:l,cooldown:0}),i.events.push({kind:"unitReady",side:t.side,type:t.type})}i.jobs=e}function MM(i,e){let t=null,n=1/0;for(let s of i.structures){if(s.kind!=="rig"||s.side===e.side)continue;let r=Ht(s.x,s.y,e.x,e.y);r<n&&(n=r,t=s)}return t}function SM(i,e,t,n){let s=i.flow.field(Math.floor(t/1e3),Math.floor(n/1e3),!0),r=i.flow.cost(s,e.x,e.y);if(r===Zn)return!1;let o=Math.abs(Math.floor(t/1e3)-Math.floor(e.x/1e3)),a=Math.abs(Math.floor(n/1e3)-Math.floor(e.y/1e3));return r<=2*(10*Math.max(o,a)+4*Math.min(o,a))+20}function er(i,e,t,n){if(e.power<=0)return!1;let{flow:s,map:r}=i,o=Math.floor(t/1e3),a=Math.floor(n/1e3),c=Math.floor(e.x/1e3),l=Math.floor(e.y/1e3),h=t,u=n;if(c!==o||l!==a){let g=!0,p=s.field(o,a,!0);s.cost(p,e.x,e.y)===Zn&&(g=!1,p=s.field(o,a,!1));let M=s.nextStep(p,e.x,e.y,g);if(!M)return!1;[h,u]=M}let d=h-e.x,f=u-e.y,m=Math.trunc(Math.sqrt(d*d+f*f)),x=Mt[e.type].speed;if(m<=x)Ni(Qt(r,h,u))&&(e.x=h,e.y=u);else{let g=Math.trunc(d*x/m),p=Math.trunc(f*x/m);Ni(Qt(r,e.x+g,e.y+p))?(e.x+=g,e.y+=p):g!==0&&Ni(Qt(r,e.x+Math.sign(g)*x,e.y))?e.x+=Math.sign(g)*Math.min(x,Math.abs(d)):p!==0&&Ni(Qt(r,e.x,e.y+Math.sign(p)*x))&&(e.y+=Math.sign(p)*Math.min(x,Math.abs(f)))}return i.state.tick%2===0&&e.power--,!0}function jr(i,e,t){let n=Mt[e.type],s=t*t;if(n.antiAir){let l=i.crafts[e.side===0?1:0];return l.respawn===0&&Ht(l.x,l.y,e.x,e.y)<=s?{kind:"craft",c:l}:null}let r=null,o=s;for(let l of i.units){if(l.side===e.side||l.state!=="active")continue;let h=Ht(l.x,l.y,e.x,e.y);h<=o&&(o=h,r=l)}if(r)return{kind:"unit",u:r};let a=i.crafts[e.side===0?1:0];if(a.respawn===0&&a.mode==="walker"&&Ht(a.x,a.y,e.x,e.y)<=s)return{kind:"craft",c:a};let c=mn(i,e.side===0?1:0);return Ht(c.x,c.y,e.x,e.y)<=s?{kind:"hq",s:c}:null}function ac(i){switch(i.kind){case"unit":return[i.u.x,i.u.y];case"craft":return[i.c.x,i.c.y];case"hq":return[i.s.x,i.s.y]}}function TM(i,e,t,n){switch(e.kind){case"unit":e.u.hp-=t;break;case"craft":e.c.hp-=t;break;case"hq":e.s.hp-=t,i.events.push({kind:"hqHit",side:n===0?1:0});break}}function EM(i,e){let t=Mt[e.type];if(e.cooldown>0)return!1;let n=jr(i,e,t.range);if(!n)return!1;let[s,r]=ac(n);return TM(i,n,t.damage,e.side),e.cooldown=t.cooldown,i.shots.push({side:e.side,x1:e.x,y1:e.y,x2:s,y2:r}),!0}function wM(i,e){let{state:t,map:n}=i;if(e.state!=="active")return;e.cooldown>0&&e.cooldown--,e.power<$r&&tr(t,e.x,e.y,e.side)&&(e.power=Math.min($r,e.power+10)),Qt(n,e.x,e.y)===3&&(e.hp-=Zu);let s=Mt[e.type],r=EM(t,e)||e.cooldown>0&&jr(t,e,s.range)!==null;switch(e.order){case"hold":case null:break;case"patrol":{if(r)break;let o=jr(t,e,ja);if(o&&Ht(e.homeX,e.homeY,e.x,e.y)<ja*ja){let[a,c]=ac(o);er(i,e,a,c);break}if(Ht(e.wpX,e.wpY,e.x,e.y)<300*300)for(let a=0;a<4;a++){let c=cc(n,e.homeX+vm(t,2*Zr)-Zr,!0),l=cc(n,e.homeY+vm(t,2*Zr)-Zr,!1);if(Qt(n,c,l)===0&&SM(i,e,c,l)){e.wpX=c,e.wpY=l;break}}er(i,e,e.wpX,e.wpY)||(e.wpX=e.x,e.wpY=e.y);break}case"claim":{let o=MM(t,e);if(e.type==="drone"){if(!o)break;Ht(o.x,o.y,e.x,e.y)<=600*600?(o.capture[e.side]++,e.hp=0,o.capture[e.side]>=lm&&(o.side=e.side,o.capture=[0,0],t.events.push({kind:"captured",side:e.side,structureId:o.id}))):er(i,e,o.x,o.y)}break}case"assault":{if(r)break;let o=mn(t,e.side===0?1:0);er(i,e,o.x,o.y);break}case"defend":{let o=AM(t,e),a=h=>{if(!h)return!1;let[u,d]=ac(h);return Ht(u,d,o.x,o.y)<=Ka*Ka};if(r&&a(jr(t,e,s.range)))break;let c=Ka+Ja,l=jr(t,e,c);if(l&&a(l)){let[h,u]=ac(l);er(i,e,h,u);break}Ht(o.x,o.y,e.x,e.y)>Ja*Ja&&er(i,e,o.x,o.y);break}}}function AM(i,e){let t=e.guard===void 0?void 0:i.structures.find(c=>c.id===e.guard);if(t&&t.side===e.side)return t;let n=e.guard===void 0?e.homeX:e.x,s=e.guard===void 0?e.homeY:e.y,r=null,o=1/0;for(let c of i.structures){if(c.kind!=="rig"||c.side!==e.side)continue;let l=Ht(c.x,c.y,n,s);(l<o||l===o&&r!==null&&c.id<r.id)&&(o=l,r=c)}let a=r??mn(i,e.side);return e.guard=a.id,a}function CM(i,e,t){let n=i.dx*i.dx+i.dy*i.dy,s=e.x-i.x,r=e.y-i.y,o=t+Math.abs(i.dx)+Math.abs(i.dy);if(Math.abs(s)>o||Math.abs(r)>o)return!1;let a=s*i.dx+r*i.dy;return n===0||a<=0?s*s+r*r<=t*t:a>=n?Ht(e.x,e.y,i.x+i.dx,i.y+i.dy)<=t*t:(s*s+r*r)*n-a*a<=t*t*n}function RM(i){let e=$u*$u,t=Be.hitRadius*Be.hitRadius,n=[];for(let s of i.bullets){s.x+=s.dx,s.y+=s.dy,s.ttl--;let r=!1,o=i.crafts[s.side===0?1:0];o.respawn===0&&Ht(o.x,o.y,s.x,s.y)<=t&&(o.hp-=s.damage,r=!0);let a=null;if(!r){for(let h of i.units)if(!(h.side===s.side||h.state!=="active")&&Ht(h.x,h.y,s.x,s.y)<=e){a=h;break}}let c=mn(i,s.side===0?1:0),l=!r&&!a&&Ht(c.x,c.y,s.x,s.y)<=1e3*1e3;(a||l)&&o.respawn===0&&CM(s,o,Be.hitRadius)?(o.hp-=s.damage,r=!0):a?(a.hp-=s.damage,r=!0):l&&(c.hp-=s.damage,i.events.push({kind:"hqHit",side:c.side??0}),r=!0),!r&&s.ttl>0&&n.push(s)}i.bullets=n}function PM(i){if(i.tick%am===0)for(let e of i.structures)e.side!==null&&(i.ore[e.side]+=cm)}function hc(i,e){let{state:t}=i;if(t.winner===null){t.tick++,t.events=[],t.shots=[],_m(i,t.crafts[0],e[0]),_m(i,t.crafts[1],e[1]),bm(i,t.crafts[0]),bm(i,t.crafts[1]),bM(t);for(let n of t.units)wM(i,n);RM(t);for(let n of t.crafts)n.respawn===0&&n.hp<=0&&Mm(t,n);t.units=t.units.filter(n=>n.hp>0),PM(t);for(let n of[0,1])mn(t,n).hp<=0&&(t.winner=n===0?1:0)}}function eo(i,e){return i.structures.filter(t=>t.kind==="rig"&&t.side===e).length}var is={mx:0,my:0,toggleMode:!1,fire:!1,pickupDrop:!1,buy:null,order:null};var IM=["KeyW","ArrowUp"],DM=["KeyS","ArrowDown"],LM=["KeyA","ArrowLeft"],UM=["KeyD","ArrowRight"],uc=class{held=new Set;latched={...is};mouseFire=!1;aimSource=null;side=0;flip=!1;keyDown(e){this.held.add(e),e==="Space"?this.latched.toggleMode=!0:e==="KeyE"&&(this.latched.pickupDrop=!0)}keyUp(e){this.held.delete(e)}releaseAll(){this.held.clear(),this.mouseFire=!1}number(e,t,n){let s=t.state.crafts[this.side];if(s.carrying!==null){let r=t.state.units.find(a=>a.id===s.carrying),o=r?Yr(r.type)[e]:void 0;o&&(this.latched.order=o)}else if(n){let r=fn[e];r&&(this.latched.buy=r)}}down(e){for(let t of e)if(this.held.has(t))return!0;return!1}next(e){let t=this.flip?-1:1,n={...this.latched,mx:t*((this.down(UM)?1:0)-(this.down(LM)?1:0)),my:t*((this.down(DM)?1:0)-(this.down(IM)?1:0)),fire:this.held.has("KeyJ")||this.mouseFire};if(this.mouseFire){let s=this.aimSource?.(e);s&&(n.aimX=s[0],n.aimY=s[1])}return this.latched={...is},n}};var je=i=>i/1e3;function nr(i){return-1-i}var dc=class{prev=new Map;curr=new Map;prevY=new Map;currY=new Map;clear(){this.prev.clear(),this.curr.clear(),this.prevY.clear(),this.currY.clear()}snapshot(e){[this.prev,this.curr]=[this.curr,this.prev],[this.prevY,this.currY]=[this.currY,this.prevY],this.curr.clear(),this.currY.clear(),e.crafts.forEach((t,n)=>{this.curr.set(nr(n),t.x),this.currY.set(nr(n),t.y)});for(let t of e.units)this.curr.set(t.id,t.x),this.currY.set(t.id,t.y)}get(e,t,n,s,r){let o=this.prev.get(e),a=this.curr.get(e),c=this.prevY.get(e),l=this.currY.get(e);return o===void 0||a===void 0||c===void 0||l===void 0?(r.x=je(t),r.z=je(n)):(r.x=je(o+(a-o)*s),r.z=je(c+(l-c)*s)),r}delta(e,t){let n=this.prev.get(e),s=this.curr.get(e),r=this.prevY.get(e),o=this.currY.get(e);return n===void 0||s===void 0||r===void 0||o===void 0?(t.x=0,t.z=0):(t.x=je(s-n),t.z=je(o-r)),t}};var fc=class{constructor(e,t){this.side=e;this.difficulty=t}plan=null;refuelling=!1;buyIndex=0;think(e){let{state:t}=e,n=this.side,s=t.crafts[n],r={...is},o=this.difficulty==="easy"?80:30;if(t.tick%o===0&&(r.buy=this.chooseBuy(e)),s.respawn>0)return r;if(s.mode==="walker")return r.toggleMode=!0,r;let a=tr(t,s.x,s.y,n);if(s.power<Be.maxPower*.3&&(this.refuelling=!0),this.refuelling){if(a)return s.power>=Be.maxPower*.9&&(this.refuelling=!1),r;let u=this.nearestOwnStructure(e,s.x,s.y);return this.steer(r,s.x,s.y,u.x,u.y),r}let c=s.carrying===null?void 0:t.units.find(u=>u.id===s.carrying);if(c){if(this.plan||(this.plan=this.makePlan(e,c)),c.order!==this.plan.order){if(t.ore[n]>=Sn[this.plan.order].cost)r.order=this.plan.order;else if(!a){let d=this.nearestOwnStructure(e,s.x,s.y);this.steer(r,s.x,s.y,d.x,d.y)}return r}return Math.abs(s.x-this.plan.x)<500&&Math.abs(s.y-this.plan.y)<500&&Qt(e.map,s.x,s.y)===0?(r.pickupDrop=!0,this.plan=null):this.steer(r,s.x,s.y,this.plan.x,this.plan.y),r}let l=this.nearestWaiting(e,s.x,s.y);if(l)return Math.abs(l.x-s.x)<600&&Math.abs(l.y-s.y)<600?r.pickupDrop=!0:this.steer(r,s.x,s.y,l.x,l.y),r;let h=mn(t,n);return this.steer(r,s.x,s.y,h.x,h.y),r}steer(e,t,n,s,r){e.mx=s-t>200?1:s-t<-200?-1:0,e.my=r-n>200?1:r-n<-200?-1:0}chooseBuy(e){let{state:t}=e,n=this.side,s=t.jobs.filter(u=>u.side===n).length,r=t.units.filter(u=>u.side===n&&u.state==="waiting").length;if(s>=2||r>=3)return null;let o=t.structures.some(u=>u.kind==="rig"&&u.side!==n),a=t.units.filter(u=>u.side===n&&u.type==="drone").length+t.jobs.filter(u=>u.side===n&&u.type==="drone").length,c=Sn.claim.cost;if(o&&a<4&&t.ore[n]>=Mt.drone.cost+c)return"drone";let l=this.difficulty==="easy"?["scout","drone","scout","crawler"]:["scout","crawler","drone","flak","crawler"],h=l[this.buyIndex%l.length]??"scout";return t.ore[n]>=Mt[h].cost+c?(this.buyIndex++,h):null}makePlan(e,t){let{state:n}=e,s=this.side,r=mn(n,s===0?1:0),o=mn(n,s),a=n.units.filter(h=>h.side===s&&h.state==="active"&&h.type!=="drone").length,c=this.difficulty==="easy"?8:4,l=this.nearestRig(e,t.x,t.y);if(t.type==="drone"&&l)return{order:"claim",...this.dropNear(e,l.x,l.y,o)};if(a>=c&&t.type!=="flak"){let h=Math.trunc((r.x*2+o.x)/3),u=Math.trunc((r.y*2+o.y)/3);return{order:"assault",...this.dropNear(e,h,u,o)}}return l?{order:"patrol",...this.dropNear(e,l.x,l.y,o)}:{order:"patrol",...this.dropNear(e,o.x,o.y,r)}}dropNear(e,t,n,s){let r=Math.sign(s.x-t)*2*1e3,o=Math.sign(s.y-n)*2*1e3;for(let[a,c]of[[r,o],[r,0],[0,o],[0,0]])if(Qt(e.map,t+a,n+c)===0)return{x:t+a,y:n+c};return{x:t,y:n}}nearestRig(e,t,n){let s=null,r=1/0;for(let o of e.state.structures){if(o.kind!=="rig"||o.side===this.side)continue;let a=(o.x-t)**2+(o.y-n)**2+(o.side===null?0:400*1e3*1e3);a<r&&(r=a,s=o)}return s}nearestOwnStructure(e,t,n){let s=mn(e.state,this.side),r=(s.x-t)**2+(s.y-n)**2;for(let o of e.state.structures){if(o.side!==this.side)continue;let a=(o.x-t)**2+(o.y-n)**2;a<r&&(r=a,s=o)}return s}nearestWaiting(e,t,n){for(let s of e.state.units)if(s.side===this.side&&s.state==="waiting")return s;return null}};var id=1e3/20,pc=class{cpu;constructor(e,t){this.cpu=new fc(e,t)}next(e){return this.cpu.think(e)}},mc=class{constructor(e,t,n){this.world=e;this.controllers=t;this.onTick=n}acc=0;tickOnce(){let e=this.world;hc(e,[this.controllers[0].next(e),this.controllers[1].next(e)]),this.onTick()}advance(e){for(this.acc+=Math.min(e,250);this.acc>=id&&this.world.state.winner===null;)this.acc-=id,this.tickOnce()}get alpha(){return this.acc/id}};var gc=class{constructor(e,t,n,s,r={}){this.difficulty=e;this.view=t;this.hud=n;this.audio=s;this.net=r.net??null,this.me=this.net?this.net.side:r.side??0,this.world=this.net?this.net.world:lc(r.seed??Date.now()&2147483647|1),this.lastOre=this.world.state.ore[this.me],this.loop=new mc(this.world,r.controllers??[this.keyboard,new pc(1,e)],()=>this.onTick()),this.net?.setOnTick(()=>this.onTick());let o=r.flip??!1;t.setPlayer(this.me,o),t.reset(this.world),t.audio=s,t.playerAimYaw=null,n.me=this.me,n.flip=o,this.net&&n.setOnlineMenu(),this.keyboard.side=this.me,this.keyboard.flip=o,this.keyboard.aimSource=a=>this.aimVector(a)}world;loop;keyboard=new uc;interp=new dc;ui={buyOpen:!1,paused:!1,soundOn:!1,musicOn:!0,toast:"",toastOn:!1,view:new Float32Array(8)};pointer={nx:0,ny:0,inside:!1};me;net;frozen=!1;clock=0;toastUntil=0;lastHqAlarm=-1e3;oreEarned=0;lastOre;ended=null;aimVector(e){if(!this.pointer.inside)return null;let t=this.view.aimPoint(this.pointer.nx,this.pointer.ny,e);if(!t)return null;let n=e.state.crafts[this.me],s=Math.round(t.x*1e3)-n.x,r=Math.round(t.z*1e3)-n.y;return s===0&&r===0?null:[s,r]}setMouseFire(e){this.keyboard.mouseFire=e&&!this.ui.paused}stepWith(e){let t=this.loop.controllers;this.loop.controllers=[{next:()=>e[0]},{next:()=>e[1]}],this.loop.tickOnce(),this.loop.controllers=t}onTick(){let{state:e}=this.world,t=this.me;this.interp.snapshot(e),this.view.onTick(this.world);for(let s of e.events)s.kind==="noFunds"&&s.side===t?(this.toast("Not enough ore"),this.audio.blip(!1)):s.kind==="unitReady"&&s.side===t?(this.toast(Mt[s.type].name+" ready"),this.audio.blip(!0)):s.kind==="captured"?this.toast(s.side===t?"Rig claimed!":"Rival claimed a rig"):s.kind==="craftDown"&&s.side===t?this.toast("Your lifter went down. Rebuilding at HQ..."):s.kind==="craftDown"&&s.side!==t?this.toast("Rival lifter destroyed"):s.kind==="hqHit"&&s.side===t&&e.tick-this.lastHqAlarm>20*5&&(this.lastHqAlarm=e.tick,this.toast("ALERT: your HQ is under attack!"));let n=e.ore[t];n>this.lastOre&&(this.oreEarned+=n-this.lastOre),this.lastOre=n,e.winner!==null&&!this.ended&&(this.ended=this.endData(e.winner===t))}endData(e,t){let{state:n}=this.world,s={won:e,seconds:Math.floor(n.tick/20),rigs:eo(n,this.me),ore:this.oreEarned,difficulty:this.difficulty};return this.net&&(s.online=!0),t&&(s.note=t),s}toast(e){this.ui.toast=e,this.toastUntil=this.clock+2.5}keyDown(e,t){if(e==="Escape")return t||(this.ui.paused=!this.ui.paused,this.keyboard.releaseAll(),this.view.playerAimYaw=null),null;if(e==="KeyQ"&&this.ui.paused)return"quit";if(this.ui.paused)return null;if(e==="KeyB")return t||(this.ui.buyOpen=!this.ui.buyOpen),null;let n=/^(?:Digit|Numpad)([1-4])$/.exec(e);return n?(t||this.keyboard.number(Number(n[1])-1,this.world,this.ui.buyOpen),null):(t&&(e==="Space"||e==="KeyE")||this.keyboard.keyDown(e),null)}keyUp(e){this.keyboard.keyUp(e)}update(e){this.clock+=e,this.net?this.frozen||this.net.advance(e*1e3,t=>this.keyboard.next(t)):!this.ui.paused&&!this.frozen&&this.loop.advance(e*1e3),this.ui.toastOn=this.clock<this.toastUntil,this.ui.soundOn=this.audio.enabled,this.ui.musicOn=this.audio.music.enabled}get alpha(){return this.frozen?1:this.net?this.net.alpha:this.loop.alpha}};var kM="You pilot a hover-lifter for a mining company on a frontier moon. Buy units, carry them out, give each an order, and drop them. Drone crews claim mining rigs (4 crews per rig), and rigs pay ore. Destroy the rival HQ to win. Watch your power: it drains while flying. Hover over your HQ or a rig to recharge and repair.",NM=[["WASD / arrows","fly"],["Space","land on legs / lift off"],["Left click (or J)","fire, aim with mouse"],["E","pick up / drop"],["B","buy menu, then 1-4"],["1-4 while carrying","choose order"],["Esc","pause"],["M","all sound on / off"],["N","music on / off"],["- / =","music volume"],["F","low effects (faster)"]],OM=[["WASD / arrows","fly"],["Space","land / lift off"],["Click / J","fire at cursor"],["E","pick up / drop"],["B","buy, then 1-4"],["1-4 carrying","order"],["Esc","pause"],["M / N","sound / music"],["F","low effects"]],FM="Music and sound effects: original, generated in code for Orehawk.",BM='<svg class="mark" viewBox="0 0 140 48" aria-hidden="true"><defs><linearGradient id="hawkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3cf"/><stop offset="0.5" stop-color="#ffcf5a"/><stop offset="1" stop-color="#e0801e"/></linearGradient></defs><path d="M2 4 L58 31 L70 17 L82 31 L138 4 L85 45 L70 31 L55 45 Z" fill="url(#hawkg)"/></svg>';function vc(){return'<label class="vol"><span>Music</span><input type="range" min="0" max="100" step="5"><em></em></label>'}function _c(i,e){let t=i.querySelector(".vol input"),n=i.querySelector(".vol em"),s=()=>{let r=Math.round(e.volume*100);t&&(t.value=String(r)),n&&(n.textContent=e.enabled?r+"%":"muted (N)")};return t&&(t.addEventListener("input",()=>e.setVolume(Number(t.value)/100)),t.addEventListener("click",r=>r.stopPropagation()),t.addEventListener("keydown",r=>r.preventDefault())),s(),s}function ss(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;")}var xc=class{root;diffBtn;help;syncVolume;constructor(e,t,n){this.root=document.createElement("div"),this.root.className="layer",this.root.innerHTML=`
      <div class="vignette"></div>
      <div class="menu">
        ${BM}
        <div class="logo">OREHAWK</div>
        <div class="tagline">Strike fast. Claim the ore.</div>
        <div class="btns">
          <button class="btn primary" data-a="start">Play vs Computer &nbsp;(Enter)</button>
          <button class="btn" data-a="online">Play online &nbsp;(O)</button>
          <button class="btn" data-a="diff"></button>
          <button class="btn" data-a="help">How to play &nbsp;(H)</button>
        </div>
      </div>
      <div class="glass keys">${OM.map(([r,o])=>`<span><b>${ss(r)}</b>${ss(o)}</span>`).join("")}</div>
      <div class="help hidden"><div class="glass box">
        <h3>HOW TO PLAY</h3><p>${ss(kM)}</p>
        <h3>CONTROLS</h3>
        <div class="grid">${NM.map(([r,o])=>`<div><span class="kbd">${ss(r)}</span>${ss(o)}</div>`).join("")}</div>
        ${vc()}
        <h3>CREDITS</h3><p class="credits">${ss(FM)}</p>
        <div class="close">H or Esc to close</div>
      </div></div>`,e.appendChild(this.root);let s=r=>this.root.querySelector(`[data-a="${r}"]`);this.diffBtn=s("diff"),s("start").onclick=()=>t.start(),s("online").onclick=()=>t.online(),this.diffBtn.onclick=()=>t.toggleDifficulty(),s("help").onclick=()=>t.toggleHelp(),this.help=this.root.querySelector(".help"),this.help.onclick=r=>{r.target===this.help&&t.toggleHelp()},this.syncVolume=_c(this.help,n)}syncMusic(){this.syncVolume()}setDifficulty(e){this.diffBtn.innerHTML="Difficulty: "+(e==="easy"?"Easy":"Normal")+" &nbsp;(D)"}setHelp(e){this.help.classList.toggle("hidden",!e)}destroy(){this.root.remove()}},yc=class{root;constructor(e,t,n,s){let r=Math.floor(t.seconds/60),o=String(t.seconds%60).padStart(2,"0"),a=[["Time",r+":"+o,""],["Rigs held",t.rigs+"/6",""],["Ore earned",t.ore.toLocaleString(),"color: var(--ore)"],t.online?["Mode","Online",""]:["Difficulty",t.difficulty==="easy"?"Easy":"Normal",""]],c=t.note??(t.won?"Rival HQ destroyed":"Your HQ was destroyed"),l=t.online?"":'<button class="btn primary" data-a="again">Play again &nbsp;(Enter)</button>';this.root=document.createElement("div"),this.root.className="layer",this.root.innerHTML=`
      <div class="vignette"></div>
      <div class="menu">
        <div class="logo ${t.won?"":"lost"}">${t.won?"VICTORY":"HQ LOST"}</div>
        <div class="sub">${ss(c)}</div>
        <div class="glass stats">${a.map(([u,d,f])=>`<div><div class="lbl">${u}</div><div class="v" style="${f}">${d}</div></div>`).join("")}</div>
        <div class="btns row">
          ${l}
          <button class="btn${t.online?" primary":""}" data-a="title">Title &nbsp;(T)</button>
        </div>
      </div>`,e.appendChild(this.root);let h=this.root.querySelector('[data-a="again"]');h&&(h.onclick=n),this.root.querySelector('[data-a="title"]').onclick=s}destroy(){this.root.remove()}};function He(i,e="",t,n){let s=document.createElement(i);return e&&(s.className=e),n!==void 0&&(s.innerHTML=n),t?.appendChild(s),s}var Nn=200,pi=150,bc=class{constructor(e,t,n,s){this.music=s;this.root=He("div","layer",e),He("div","vignette",this.root);let r=He("div","glass top-left",this.root),o=He("div","ore",r);He("i","diamond",o),this.ore=He("span","",o,"0");let a=He("div","grp",r);He("div","lbl",a,"Power cells");let c=He("div","cells",a);for(let y=0;y<10;y++)this.cells.push(He("i","",c));let l=He("div","grp",r);He("div","lbl",l,"Hull"),this.hull=He("div","val",l,"100%");let h=He("div","grp",r);this.rigsLbl=He("div","lbl",h,"Rigs 0/6");let u=He("div","hexes",h);for(let y=0;y<6;y++)this.hexes.push(He("i","",u));let d=He("div","grp",r);He("div","lbl",d,"Status"),this.status=He("div","val",d,"Flying"),this.status.style.minWidth="96px",this.status.style.whiteSpace="nowrap";let f=He("div","glass top-right",this.root),m=He("div","row",f);He("div","lbl",m,"Rival HQ"),this.rivalRigs=He("div","lbl",m,"Rigs 0/6");let x=He("div","hqbar",f);this.hqFill=He("div","",x),this.sound=He("div","glass sound",this.root),this.toast=He("div","glass toast hidden",this.root),this.buy=He("div","glass buy",this.root),this.buyHead=He("div","lbl head",this.buy),this.cardsBox=He("div","cards",this.buy),fn.forEach((y,I)=>{let E=He("div","card",this.cardsBox),A=He("div","pic",E),R=He("img","",A);R.src=n[y],R.alt="",He("div","nm",E,I+1+"&nbsp;&nbsp;"+Mt[y].name);let b=He("div","cost",E,'<i class="diamond sm"></i>'+Mt[y].cost.toLocaleString());this.cards.push({root:E,cost:b})}),this.buyInfo=He("div","info",this.buy),this.carry=He("div","glass carry hidden",this.root),this.carryTitle=He("div","title",this.carry);let g=He("div","chips",this.carry);ki.forEach(y=>{let I=He("div","chip",g),E=He("div","nm",I,Sn[y].name),A=He("div","cost",I,'<i class="diamond sm"></i>'+Sn[y].cost.toLocaleString());this.chips.push({root:I,nm:E,cost:A})});let p=He("div","glass minimap",this.root);this.mm=He("canvas","",p);let M=Math.min(2,window.devicePixelRatio||1);this.mm.width=Nn*M,this.mm.height=pi*M,this.mm.style.width=Nn+"px",this.mm.style.height=pi+"px",this.mmCtx=this.mm.getContext("2d"),this.mmCtx?.scale(M,M),this.mmBg=zM(t,M),this.dot=HM(),this.pause=He("div","pause hidden",this.root);let v=He("div","glass box",this.pause);this.pauseBox=v,v.innerHTML="<b>PAUSED</b>Esc to resume &nbsp;\xB7&nbsp; Q to quit to title<br>Left click (or J) fire, aim with mouse<br>M sound &nbsp;\xB7&nbsp; N music &nbsp;\xB7&nbsp; F low effects"+vc(),this.syncVolume=_c(v,s)}root;ore;cells=[];hull;rigsLbl;hexes=[];status;rivalRigs;hqFill;sound;toast;buy;buyHead;cardsBox;cards=[];buyInfo;carry;carryTitle;chips=[];mm;mmCtx;mmBg;dot;pause;cache=new Map;syncVolume=()=>{};me=0;flip=!1;pauseBox;syncMusic(){this.syncVolume()}setOnlineMenu(){this.pauseBox.innerHTML="<b>MENU</b>The match keeps running. Esc to close &nbsp;\xB7&nbsp; Q to leave the match<br>Left click (or J) fire, aim with mouse<br>M sound &nbsp;\xB7&nbsp; N music &nbsp;\xB7&nbsp; F low effects"+vc(),this.syncVolume=_c(this.pauseBox,this.music)}set(e,t,n){this.cache.get(e)!==t&&(this.cache.set(e,t),n())}cls(e,t,n){this.set(t,n,()=>e.className=n)}update(e,t){let{state:n}=e,s=this.me,r=s===0?1:0,o=n.crafts[s],a=n.ore[s];this.set("ore",String(a),()=>this.ore.textContent=a.toLocaleString());let c=Math.max(0,o.power)/Be.maxPower,l=Math.ceil(c*10);this.cells.forEach((b,_)=>this.cls(b,"cell"+_,_<l?c<.25?"low":"on":""));let h=Math.max(0,Math.round(o.hp/Be.hp*100));this.set("hull",String(h),()=>{this.hull.textContent=h+"%",this.hull.style.color=h<30?"var(--bad)":""});let u=eo(n,s),d=eo(n,r);this.set("rigs",u+"/"+d,()=>{this.rigsLbl.textContent="Rigs "+u+"/6",this.rivalRigs.textContent="Rigs "+d+"/6"}),this.hexes.forEach((b,_)=>this.cls(b,"hex"+_,_<u?"b":_>=6-d?"r":""));let f=Sm(n,o),m=o.respawn>0?"Rebuilding "+Math.ceil(o.respawn/20)+"s":f?"Repair paused":o.mode==="fly"?o.carrying!==null?"Hauling":"Flying":"Walker";this.set("status",m,()=>{this.status.textContent=m,this.status.style.color=o.respawn>0?"var(--bad)":f?"var(--ore)":""});let x=n.structures.find(b=>b.kind==="hq"&&b.side===r),g=x?Math.max(0,x.hp)/Qs:0;this.set("hq",g.toFixed(3),()=>this.hqFill.style.width=(g*100).toFixed(1)+"%"),this.set("sound",String(t.soundOn)+t.musicOn,()=>this.sound.textContent=(t.soundOn?"Sound on (M)":"Sound off (M)")+"  \xB7  "+(t.musicOn?"Music on (N)":"Music off (N)")),this.set("toast",t.toastOn?t.toast:"",()=>{this.toast.textContent=t.toast,this.toast.classList.toggle("hidden",!t.toastOn)});let p=n.jobs.filter(b=>b.side===s),M=n.units.filter(b=>b.side===s&&b.state==="waiting").length,v=[];p.length&&v.push("Building: "+p.map(b=>Mt[b.type].name+" "+Math.ceil(b.ticksLeft/20)+"s").join(", "));let y=Qr(n,o);y?v.push("<b>E</b>  pick up "+Mt[y.type].name):M&&v.push("Ready to pick up: "+M+" (fly over, E)");let I=o.carrying===null?void 0:n.units.find(b=>b.id===o.carrying),E=t.buyOpen&&!I;this.set("buyHead",E?"open":I?"carry":"closed",()=>{this.buyHead.textContent=E?"Buy units  \xB7  press 1-4  \xB7  B to close":I?"B  Buy units (drop the unit first)":"B  Buy units",this.buyHead.className=E?"lbl head":"head",this.cardsBox.classList.toggle("hidden",!E)}),E&&fn.forEach((b,_)=>this.cls(this.cards[_].root,"card"+_,a>=Mt[b].cost?"card":"card poor"));let A=v.join("<br>");this.set("buyInfo",A,()=>{this.buyInfo.innerHTML=A,this.buyInfo.classList.toggle("hidden",!A)}),this.set("carry",I?I.type+(I.order??""):"",()=>{if(this.carry.classList.toggle("hidden",!I),!I)return;let b=Yr(I.type);ki.forEach((_,D)=>{let F=this.chips[D],N=b.indexOf(_);F.root.style.display=N<0?"none":"",F.root.style.order=String(N),N>=0&&(F.nm.innerHTML=N+1+"&nbsp;&nbsp;"+Sn[_].name)}),this.carryTitle.textContent="Carrying "+Mt[I.type].name+(I.order?"  \xB7  order: "+Sn[I.order].name+"  \xB7  E to drop":"  \xB7  pick an order (1-4), then E to drop")}),I&&ki.forEach((b,_)=>this.cls(this.chips[_].root,"chip"+_,"chip"+(I.order===b?" sel":"")+(a<Sn[b].cost?" poor":"")));let R=window.innerWidth>1180;this.set("carryPos",String(R)+E,()=>{this.carry.style.bottom=R?"16px":16+this.buy.offsetHeight+12+"px"}),this.set("pause",String(t.paused),()=>{this.pause.classList.toggle("hidden",!t.paused),t.paused&&this.syncVolume()}),this.drawMinimap(e,t)}drawMinimap(e,t){let n=this.mmCtx;if(!n)return;let{state:s,map:r}=e,o=Nn/(r.w*1e3),a=this.me;n.clearRect(0,0,Nn,pi),n.save(),this.flip&&(n.translate(Nn,pi),n.rotate(Math.PI)),n.drawImage(this.mmBg,0,0,Nn,pi);for(let h of s.units)h.state==="active"&&(n.fillStyle=h.side===a?"#3d8bff":"#ff3b30",n.fillRect(h.x*o-1.5,h.y*o-1.5,3,3));for(let h of s.structures){let u=h.x*o,d=h.y*o,f=h.kind==="hq"?6:4.5,m=h.side===a?"#3d8bff":h.side!==null?"#ff3b30":"#c8c4cf";n.globalCompositeOperation="lighter",n.globalAlpha=.55,n.drawImage(this.dot,u-f*3,d-f*3,f*6,f*6),n.globalAlpha=1,n.globalCompositeOperation="source-over",n.fillStyle="rgba(11,11,18,0.7)",n.beginPath(),n.arc(u,d,f+1.5,0,Math.PI*2),n.fill(),n.fillStyle=m,n.beginPath(),n.arc(u,d,f,0,Math.PI*2),n.fill()}for(let h of s.crafts){if(h.respawn>0)continue;let u=h.x*o,d=h.y*o;n.globalCompositeOperation="lighter",n.drawImage(this.dot,u-9,d-9,18,18),n.globalCompositeOperation="source-over",n.fillStyle=h.side===a?"#ffffff":"#ffb0a8",n.beginPath(),n.arc(u,d,h.side===a?3.2:2.4,0,Math.PI*2),n.fill()}let c=Nn/r.w,l=t.view;n.save(),n.beginPath(),n.rect(0,0,Nn,pi),n.clip(),n.strokeStyle="rgba(255,255,255,0.75)",n.lineWidth=1.5,n.beginPath();for(let h=0;h<4;h++)n.lineTo((l[h*2]??0)*c,(l[h*2+1]??0)*c);n.closePath(),n.stroke(),n.restore(),n.restore()}destroy(){this.root.remove()}};function HM(){let i=document.createElement("canvas");i.width=i.height=32;let e=i.getContext("2d");if(e){let t=e.createRadialGradient(16,16,0,16,16,16);t.addColorStop(0,"rgba(255,255,255,0.9)"),t.addColorStop(.4,"rgba(255,255,255,0.3)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,32,32)}return i}function zM(i,e){let t=document.createElement("canvas");t.width=Nn*e,t.height=pi*e;let n=t.getContext("2d");if(!n)return t;n.scale(e,e),n.fillStyle="#2f2e38",n.fillRect(0,0,Nn,pi);let s=Nn/i.w,r=pi/i.h;for(let o=0;o<i.h;o++)for(let a=0;a<i.w;a++){let c=i.tiles[o*i.w+a];n.fillStyle=c===2?"#6a6676":c===1?"#1c1b22":c===3?"#ff5a1f":(a*7+o*13)%5===0?"#36353f":"#33323c",c===3&&(n.shadowColor="#ff5a1f",n.shadowBlur=6),n.fillRect(a*s,o*r,s+.5,r+.5),n.shadowBlur=0}return t}var Tm=`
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
.logo.small { font-size: clamp(40px, 6vw, 72px); }
.lobby .tagline { max-width: min(720px, calc(100vw - 40px)); text-align: center; }
.lobby .note { margin-top: 22px; font-size: 14px; color: var(--dim); text-align: center; max-width: min(620px, calc(100vw - 40px)); }
.lobby .lbl { font-size: 13px; }
.room { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: clamp(48px, 8vw, 88px); font-weight: 700; letter-spacing: 6px; color: var(--ore); text-shadow: 0 0 24px rgba(255,207,90,0.45); margin: 4px 0 18px; }
.linkbox { display: flex; gap: 10px; align-items: center; padding: 10px; pointer-events: auto; }
.linkbox input, .joinrow input { font: 500 16px ui-monospace, "SF Mono", Menlo, monospace; color: var(--text); background: rgba(0,0,0,0.35); border: 1px solid rgba(255,255,255,0.18); border-radius: 7px; padding: 0 12px; height: 48px; user-select: text; pointer-events: auto; outline: none; }
.linkbox input { width: min(440px, 52vw); }
.linkbox .btn { width: 160px; }
.joinrow { display: flex; gap: 10px; }
.joinrow input { width: 190px; text-transform: uppercase; letter-spacing: 2px; }
.joinrow input:focus, .linkbox input:focus { border-color: #f2b440; }
.joinrow input.bad { border-color: var(--bad); box-shadow: 0 0 10px rgba(255,106,74,0.5); }
.joinrow .btn { width: 100px; }
.count { font-family: "Avenir Next", Futura, var(--font); font-size: clamp(96px, 16vw, 180px); font-weight: 800; color: var(--ore); text-shadow: 0 0 40px rgba(255,207,90,0.6); line-height: 1; }
.errbox { max-width: min(560px, calc(100vw - 40px)); padding: 16px 22px; margin: 18px 0 26px; font-size: 16px; line-height: 1.5; text-align: center; }
.dots::after { content: ''; display: inline-block; width: 1.2em; text-align: left; animation: dots 1.2s steps(4) infinite; }
@keyframes dots { 0% { content: ''; } 25% { content: '.'; } 50% { content: '..'; } 75% { content: '...'; } }
.netov { position: absolute; left: 0; right: 0; top: 140px; display: flex; justify-content: center; pointer-events: none; z-index: 30; }
.netov.block { inset: 0; top: 0; align-items: center; background: rgba(0,0,0,0.55); pointer-events: auto; }
.netov .box { padding: 20px 30px; text-align: center; font-size: 15px; color: #d8d4de; max-width: min(620px, calc(100vw - 40px)); pointer-events: auto; }
.netov .box b { display: block; font-size: 22px; color: var(--text); margin-bottom: 10px; letter-spacing: 2px; }
.netov .box .btns { margin-top: 16px; justify-content: center; }
.netov .dim { margin-top: 8px; font-size: 13px; color: var(--dim); }
`;var ir={value:1};function Em(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");n&&e(n,i);let s=new _n(t);return s.colorSpace=mt,s}function wc(){return Em(64,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.2,"rgba(255,255,255,0.8)"),t.addColorStop(.45,"rgba(255,255,255,0.25)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)})}function wm(){return Em(64,(i,e)=>{let t=e/2;i.filter="blur(2px)",i.fillStyle="rgba(255,255,255,0.9)",i.beginPath();let n=7;for(let s=0;s<n;s++){let r=s/n*Math.PI*2,o=t*(.62+.18*Math.sin(s*2.7+1));i.lineTo(t+Math.cos(r)*o,t+Math.sin(r)*o)}i.closePath(),i.fill(),i.filter="none",i.globalCompositeOperation="destination-out",i.fillStyle="rgba(0,0,0,0.25)",i.beginPath(),i.moveTo(t,t),i.lineTo(t+t*.7,t+t*.2),i.lineTo(t+t*.2,t+t*.7),i.closePath(),i.fill()})}var VM=`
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
}`,GM=`
uniform sampler2D map;
uniform float uBoost;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  vec4 t = texture2D(map, vUv);
  gl_FragColor = vec4(t.rgb * vTint.rgb * vTint.a * t.a * uBoost, 1.0);
  #include <colorspace_fragment>
}`,WM=`
uniform sampler2D map;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  vec4 t = texture2D(map, vUv);
  float a = t.a * vTint.a;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vTint.rgb * mix(0.8, 1.0, t.r), a);
  #include <colorspace_fragment>
}`,rs=class{mesh;cap;geo;aOff;aSize;aRot;aTint;px;vel;age;life;sz;col;phys;live=0;limit;attrs;imm=0;immCap;immData;tmpC=new me;constructor(e,t,n,s=256){this.cap=e,this.limit=e,this.immCap=s;let r=e+s,o=new vn(1,1);this.geo=new $s,this.geo.index=o.index,this.geo.setAttribute("position",o.getAttribute("position")),this.geo.setAttribute("uv",o.getAttribute("uv")),this.aOff=new Rt(new Float32Array(r*3),3).setUsage(Nt),this.aSize=new Rt(new Float32Array(r),1).setUsage(Nt),this.aRot=new Rt(new Float32Array(r),1).setUsage(Nt),this.aTint=new Rt(new Float32Array(r*4),4).setUsage(Nt),this.geo.setAttribute("offset",this.aOff),this.geo.setAttribute("size",this.aSize),this.geo.setAttribute("rot",this.aRot),this.geo.setAttribute("tint",this.aTint),this.attrs=[this.aOff,this.aSize,this.aRot,this.aTint],this.geo.instanceCount=0;let a=new dt({uniforms:{map:{value:t},uBoost:ir},vertexShader:VM,fragmentShader:n?GM:WM,transparent:!0,depthWrite:!1,blending:n?yn:wi});this.mesh=new Ke(this.geo,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?5:4,this.px=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.age=new Float32Array(e),this.life=new Float32Array(e),this.sz=new Float32Array(e*3),this.col=new Float32Array(e*4),this.phys=new Float32Array(e*2),this.immData=new Float32Array(s*8)}emit(e,t,n,s){if(this.live>=this.limit)return;let r=this.live++;this.px[r*3]=e,this.px[r*3+1]=t,this.px[r*3+2]=n,this.vel[r*3]=s.vx??0,this.vel[r*3+1]=s.vy??0,this.vel[r*3+2]=s.vz??0,this.age[r]=-(s.delay??0),this.life[r]=s.life,this.sz[r*3]=s.s0,this.sz[r*3+1]=s.s1,this.sz[r*3+2]=s.spin??0,this.tmpC.setHex(s.color),this.col[r*4]=this.tmpC.r,this.col[r*4+1]=this.tmpC.g,this.col[r*4+2]=this.tmpC.b,this.col[r*4+3]=s.alpha??1,this.phys[r*2]=s.grav??0,this.phys[r*2+1]=s.drag??0}draw(e,t,n,s,r,o){if(this.imm>=this.immCap)return;let a=this.immData,c=this.imm++*8;this.tmpC.setHex(r),a[c]=e,a[c+1]=t,a[c+2]=n,a[c+3]=s,a[c+4]=this.tmpC.r,a[c+5]=this.tmpC.g,a[c+6]=this.tmpC.b,a[c+7]=o}clear(){this.live=0,this.imm=0}get alive(){return this.live}update(e){let t=0,n=this.aOff.array,s=this.aSize.array,r=this.aRot.array,o=this.aTint.array,a=0;for(let l=0;l<this.live;l++){let h=(this.age[l]??0)+e,u=this.life[l]??1;if(!(h>=u)){if(t!==l&&(this.px.copyWithin(t*3,l*3,l*3+3),this.vel.copyWithin(t*3,l*3,l*3+3),this.sz.copyWithin(t*3,l*3,l*3+3),this.col.copyWithin(t*4,l*4,l*4+4),this.phys.copyWithin(t*2,l*2,l*2+2),this.life[t]=u),this.age[t]=h,h>=0){let d=this.phys[t*2+1]??0,f=d>0?Math.max(0,1-d*e):1,m=(this.vel[t*3]??0)*f,x=(this.vel[t*3+1]??0)*f-(this.phys[t*2]??0)*e,g=(this.vel[t*3+2]??0)*f,p=(this.px[t*3]??0)+m*e,M=(this.px[t*3+1]??0)+x*e,v=(this.px[t*3+2]??0)+g*e;M<.02&&(M=.02,m*=.5,g*=.5,x=0),this.vel[t*3]=m,this.vel[t*3+1]=x,this.vel[t*3+2]=g,this.px[t*3]=p,this.px[t*3+1]=M,this.px[t*3+2]=v;let y=h/u,I=1-(1-y)*(1-y),E=y<.12?.35+y/.12*.65:1-(y-.12)/.88;n[a*3]=p,n[a*3+1]=M,n[a*3+2]=v,s[a]=(this.sz[t*3]??1)+((this.sz[t*3+1]??1)-(this.sz[t*3]??1))*I,r[a]=(this.sz[t*3+2]??0)*h+t,o[a*4]=this.col[t*4]??1,o[a*4+1]=this.col[t*4+1]??1,o[a*4+2]=this.col[t*4+2]??1,o[a*4+3]=(this.col[t*4+3]??1)*E,a++}t++}}this.live=t;let c=this.immData;for(let l=0;l<this.imm;l++){let h=l*8;n[a*3]=c[h]??0,n[a*3+1]=c[h+1]??0,n[a*3+2]=c[h+2]??0,s[a]=c[h+3]??1,r[a]=0,o[a*4]=c[h+4]??1,o[a*4+1]=c[h+5]??1,o[a*4+2]=c[h+6]??1,o[a*4+3]=c[h+7]??1,a++}this.imm=0,this.geo.instanceCount=a;for(let l of this.attrs)l.clearUpdateRanges(),l.addUpdateRange(0,a*l.itemSize),l.needsUpdate=!0}},XM=`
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
}`,qM=`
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
}`,Mc=class{constructor(e){this.cap=e;this.geo=new $s,this.geo.setAttribute("position",new ct(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),this.geo.setIndex([0,1,2,0,2,3]),this.aS=new Rt(new Float32Array(e*3),3).setUsage(Nt),this.aE=new Rt(new Float32Array(e*3),3).setUsage(Nt),this.aW=new Rt(new Float32Array(e),1).setUsage(Nt),this.aT=new Rt(new Float32Array(e*4),4).setUsage(Nt),this.geo.setAttribute("aStart",this.aS),this.geo.setAttribute("aEnd",this.aE),this.geo.setAttribute("aWidth",this.aW),this.geo.setAttribute("aTint",this.aT),this.attrs=[this.aS,this.aE,this.aW,this.aT],this.geo.instanceCount=0;let t=new dt({uniforms:{uBoost:ir},vertexShader:XM,fragmentShader:qM,transparent:!0,depthWrite:!1,blending:yn,side:Wt});this.mesh=new Ke(this.geo,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}mesh;geo;aS;aE;aW;aT;attrs;n=0;c=new me;add(e,t,n,s,r,o,a,c,l){this.c.setHex(c),this.addRGB(e,t,n,s,r,o,a,this.c.r,this.c.g,this.c.b,l)}addRGB(e,t,n,s,r,o,a,c,l,h,u){if(this.n>=this.cap)return;let d=this.n++,f=this.aS.array,m=this.aE.array;f[d*3]=e,f[d*3+1]=t,f[d*3+2]=n,m[d*3]=s,m[d*3+1]=r,m[d*3+2]=o,this.aW.array[d]=a;let x=this.aT.array;x[d*4]=c,x[d*4+1]=l,x[d*4+2]=h,x[d*4+3]=u}flush(){this.geo.instanceCount=this.n;for(let e of this.attrs)e.clearUpdateRanges(),e.addUpdateRange(0,Math.max(1,this.n)*e.itemSize),e.needsUpdate=!0;this.n=0}},YM=`
attribute vec3 aPos;
attribute vec4 aRect;
attribute vec4 aTint;
varying vec4 vTint;
void main() {
  vTint = aTint;
  vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
  mv.xy += aRect.xy + position.xy * aRect.zw;
  gl_Position = projectionMatrix * mv;
}`,$M=`
varying vec4 vTint;
void main() {
  gl_FragColor = vTint;
  #include <colorspace_fragment>
}`,Sc=class{constructor(e){this.cap=e;this.geo=new $s,this.geo.setAttribute("position",new ct(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),this.geo.setIndex([0,1,2,0,2,3]),this.aP=new Rt(new Float32Array(e*3),3).setUsage(Nt),this.aR=new Rt(new Float32Array(e*4),4).setUsage(Nt),this.aT=new Rt(new Float32Array(e*4),4).setUsage(Nt),this.geo.setAttribute("aPos",this.aP),this.geo.setAttribute("aRect",this.aR),this.geo.setAttribute("aTint",this.aT),this.attrs=[this.aP,this.aR,this.aT];let t=new dt({vertexShader:YM,fragmentShader:$M,transparent:!0,depthTest:!1,depthWrite:!1});this.mesh=new Ke(this.geo,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10}mesh;geo;aP;aR;aT;attrs;n=0;c=new me;add(e,t,n,s,r,o,a,c,l=1){if(this.n>=this.cap)return;let h=this.n++,u=this.aP.array,d=this.aR.array;u[h*3]=e,u[h*3+1]=t,u[h*3+2]=n,d[h*4]=s,d[h*4+1]=r,d[h*4+2]=o,d[h*4+3]=a,this.c.setHex(c);let f=this.aT.array;f[h*4]=this.c.r,f[h*4+1]=this.c.g,f[h*4+2]=this.c.b,f[h*4+3]=l}bar(e,t,n,s,r,o){this.add(e,t,n,-s/2-.03,-.03,s+.06,.09+.06,723730,.85),this.add(e,t,n,-s/2,0,s*Math.max(0,Math.min(1,r)),.09,o,1)}flush(){this.geo.instanceCount=this.n;for(let e of this.attrs)e.clearUpdateRanges(),e.addUpdateRange(0,Math.max(1,this.n)*e.itemSize),e.needsUpdate=!0;this.n=0}},Tc=class{constructor(e){this.cap=e;this.limit=e,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.a=new Float32Array(e*4),this.c=new Float32Array(e*3)}p;v;a;c;n=0;limit;tmp=new me;emit(e,t,n,s,r,o,a,c,l,h=.07){if(this.n>=this.limit)return;let u=this.n++;this.p[u*3]=e,this.p[u*3+1]=t,this.p[u*3+2]=n,this.v[u*3]=s,this.v[u*3+1]=r,this.v[u*3+2]=o,this.a[u*4]=0,this.a[u*4+1]=a,this.a[u*4+2]=l,this.a[u*4+3]=h,this.tmp.setHex(c),this.c[u*3]=this.tmp.r,this.c[u*3+1]=this.tmp.g,this.c[u*3+2]=this.tmp.b}burst(e,t,n,s,r,o,a,c,l=.4){for(let h=0;h<s;h++){let u=Math.random()*Math.PI*2,d=r*(.45+Math.random()*.75);this.emit(e,t,n,Math.cos(u)*d,o*(.3+Math.random()),Math.sin(u)*d,l*(.6+Math.random()*.6),a,c)}}clear(){this.n=0}get alive(){return this.n}update(e,t){let n=0,{p:s,v:r,a:o,c:a}=this;for(let c=0;c<this.n;c++){let l=(o[c*4]??0)+e,h=o[c*4+1]??1;if(l>=h)continue;n!==c&&(s.copyWithin(n*3,c*3,c*3+3),r.copyWithin(n*3,c*3,c*3+3),o.copyWithin(n*4,c*4,c*4+4),a.copyWithin(n*3,c*3,c*3+3)),o[n*4]=l;let u=Math.max(0,1-1.6*e),d=(r[n*3]??0)*u,f=(r[n*3+1]??0)*u-11*e,m=(r[n*3+2]??0)*u,x=(s[n*3]??0)+d*e,g=(s[n*3+1]??0)+f*e,p=(s[n*3+2]??0)+m*e,M=o[n*4+2]??0;g<M&&(g=M,f=Math.abs(f)*.3,d*=.55,m*=.55),r[n*3]=d,r[n*3+1]=f,r[n*3+2]=m,s[n*3]=x,s[n*3+1]=g,s[n*3+2]=p;let v=l/h,y=1-v*v,I=.028,E=d*I,A=f*I,R=m*I,b=Math.hypot(E,A,R);if(b<.05){let O=b>1e-4?.05/b:0;E*=O,A*=O,R=b>1e-4?R*O:.05}let _=Math.max(0,1-v*2.2),D=(a[n*3]??1)+(1-(a[n*3]??1))*_,F=(a[n*3+1]??1)+(1-(a[n*3+1]??1))*_,N=(a[n*3+2]??1)+(1-(a[n*3+2]??1))*_;x-=E*.5,g-=A*.5,p-=R*.5,t.addRGB(x-E,g-A,p-R,x+E,g+A,p+R,(o[n*4+3]??.07)*(.6+.4*y),D,F,N,y),n++}this.n=n}},Ec=class{constructor(e,t,n,s=!1){this.cap=e;this.glow=t;this.smoke=n;this.cubes=s;this.limit=e;let r;if(s)r=new Dn(1,1,1);else{r=new Yn(1,0);let a=r.getAttribute("position");for(let c=0;c<a.count;c++){let l=a.getX(c),h=a.getY(c),u=a.getZ(c),d=.75+.35*Math.abs(Math.sin(l*3.1+h*1.7+u*2.3));a.setXYZ(c,l*d,h*d*.7,u*d)}r.computeVertexNormals()}let o=new Ut({flatShading:!0,roughness:.75,metalness:.2});this.mesh=new Ln(r,o,e),this.mesh.setColorAt(0,this.col),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.instanceMatrix.setUsage(Nt),this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.r=new Float32Array(e*6),this.s=new Float32Array(e*3),this.a=new Float32Array(e*5),this.cols=new Float32Array(e*3)}mesh;p;v;r;s;a;n=0;limit;m4=new tt;q=new Xt;e=new on;pos=new C;sc=new C;col=new me;cols;emit(e,t,n,s,r,o,a,c,l,h){if(this.n>=this.limit)return;let u=this.n++;this.p[u*3]=e,this.p[u*3+1]=t,this.p[u*3+2]=n,this.v[u*3]=s,this.v[u*3+1]=r,this.v[u*3+2]=o;for(let d=0;d<3;d++)this.r[u*6+d]=Math.random()*6.28,this.r[u*6+3+d]=(Math.random()-.5)*16;if(this.cubes){let d=a*(.8+Math.random()*.4);this.s[u*3]=this.s[u*3+1]=this.s[u*3+2]=d}else this.s[u*3]=a*(.7+Math.random()*.6),this.s[u*3+1]=a*(.6+Math.random()*.5),this.s[u*3+2]=a*(.7+Math.random()*.6);this.a[u*5]=0,this.a[u*5+1]=1.6+Math.random()*1.1,this.a[u*5+2]=l,this.a[u*5+3]=h,this.a[u*5+4]=0,this.col.setHex(c),this.cols[u*3]=this.col.r,this.cols[u*3+1]=this.col.g,this.cols[u*3+2]=this.col.b}clear(){this.n=0,this.mesh.count=0}get alive(){return this.n}update(e){let{p:t,v:n,r:s,s:r,a:o,cols:a}=this,c=0;for(let h=0;h<this.n;h++){let u=(o[h*5]??0)+e,d=o[h*5+1]??1;if(u>=d)continue;c!==h&&(t.copyWithin(c*3,h*3,h*3+3),n.copyWithin(c*3,h*3,h*3+3),s.copyWithin(c*6,h*6,h*6+6),r.copyWithin(c*3,h*3,h*3+3),o.copyWithin(c*5,h*5,h*5+5),a.copyWithin(c*3,h*3,h*3+3)),o[c*5]=u;let f=n[c*3]??0,m=(n[c*3+1]??0)-15*e,x=n[c*3+2]??0,g=(t[c*3]??0)+f*e,p=(t[c*3+1]??0)+m*e,M=(t[c*3+2]??0)+x*e,v=r[c*3+1]??.1,y=(o[c*5+2]??0)+v*.6,I=1;p<y&&(p=y,m<-1.6?(m=-m*.32,f*=.55,x*=.55,I=.5):(m=0,f*=Math.max(0,1-8*e),x*=Math.max(0,1-8*e),I=Math.max(0,1-10*e))),n[c*3]=f,n[c*3+1]=m,n[c*3+2]=x,t[c*3]=g,t[c*3+1]=p,t[c*3+2]=M;for(let b=0;b<3;b++){let _=(s[c*6+3+b]??0)*I;s[c*6+3+b]=_,s[c*6+b]=(s[c*6+b]??0)+_*e}let E=(o[c*5+3]??0)-e;o[c*5+3]=E,E>0&&u-(o[c*5+4]??0)>.045&&(o[c*5+4]=u,this.glow.emit(g,p,M,{life:.35,s0:.32,s1:.06,color:16751162,alpha:.9}),u>.08&&this.smoke.emit(g,p,M,{vy:.4,life:.7,s0:.18,s1:.55,color:2894386,alpha:.55,spin:1}));let A=Math.min(1,(d-u)/.35);this.e.set(s[c*6]??0,s[c*6+1]??0,s[c*6+2]??0),this.q.setFromEuler(this.e),this.pos.set(g,p,M),this.sc.set((r[c*3]??.1)*A,v*A,(r[c*3+2]??.1)*A),this.m4.compose(this.pos,this.q,this.sc),this.mesh.setMatrixAt(c,this.m4);let R=Math.max(0,Math.min(1,E*1.5));this.col.setRGB((a[c*3]??.2)+1.6*R,(a[c*3+1]??.2)+.45*R,a[c*3+2]??.2),this.mesh.setColorAt(c,this.col),c++}this.n=c;let l=this.mesh;l.count=c,l.instanceMatrix.clearUpdateRanges(),l.instanceMatrix.addUpdateRange(0,Math.max(1,c)*16),l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.clearUpdateRanges(),l.instanceColor.addUpdateRange(0,Math.max(1,c)*3),l.instanceColor.needsUpdate=!0)}};var to=.065,ZM={hull:14209732,hullD:10854291,steel:8159118,steelD:4869209,rubber:2368556,haz:15246138,glass:7329535,lamp:16773570},Am=[[1985184,4033535,10274815],[10099733,16726832,16753820]],JM=[5591646,9407386,13157583],KM=[Am[0],Am[1],JM],jM={glass:.2,lamp:.9,tip:1.4},en=class{m=new Map;set(e,t,n,s){return this.m.set(`${e},${t},${n}`,s),this}del(e,t,n){return this.m.delete(`${e},${t},${n}`),this}get(e,t,n){return this.m.get(`${e},${t},${n}`)}box(e,t,n,s,r,o,a){for(let c=Math.min(e,s);c<=Math.max(e,s);c++)for(let l=Math.min(t,r);l<=Math.max(t,r);l++)for(let h=Math.min(n,o);h<=Math.max(n,o);h++)this.set(c,l,h,a);return this}boxM(e,t,n,s,r,o,a){return this.box(e,t,n,s,r,o,a),this.box(e,t,-1-n,s,r,-1-o,a)}setM(e,t,n,s){return this.set(e,t,n,s),this.set(e,t,-1-n,s)}delM(e,t,n){return this.del(e,t,n),this.del(e,t,-1-n)}get count(){return this.m.size}};function QM(i,e,t){let n=Math.imul(i+101,374761393)^Math.imul(e+211,668265263)^Math.imul(t+307,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var e1=[{d:[1,0,0],c:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],c:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]},{d:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{d:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],c:[[1,0,1],[1,1,1],[0,1,1],[0,0,1]]},{d:[0,0,-1],c:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}],t1={T0:[0,0],T1:[1,0],T2:[2,0],tip:[2,1.4],Tg:[2,.55],Tb:[1,.9]};function Jn(i,e={}){let t=e.size??to,[n,s,r]=e.offset??[0,0,0],o=[],a=[],c=[],l=[],h=[],u=new me;for(let[f,m]of i.m){let[x,g,p]=f.split(",").map(Number),M=t1[m],v=16777215,y=-1,I=0;e.flat!==void 0?v=e.flat:M?(y=M[0],I=M[1]):m==="treadA"?v=2894901:m==="treadB"?v=4013384:(v=ZM[m]??16711935,I=jM[m]??0);for(let E of e1){let[A,R,b]=E.d;if(i.get(x+A,g+R,p+b)!==void 0)continue;u.setHex(v),e.flat===void 0&&(u.multiplyScalar(.95+QM(x,g,p)*.08),R===1&&(!i.get(x+1,g,p)||!i.get(x-1,g,p)||!i.get(x,g,p+1)||!i.get(x,g,p-1))&&u.multiplyScalar(1.16),R===0&&!i.get(x,g-1,p)&&u.multiplyScalar(.85));let _=E.c.map(([D,F,N])=>[(x+D+n)*t,(g+F+s)*t,(p+N+r)*t]);for(let D of[0,1,2,0,2,3]){let F=_[D];o.push(F[0],F[1],F[2]),a.push(A,R,b),c.push(u.r,u.g,u.b),l.push(y),h.push(I)}}}let d=new lt;return d.setAttribute("position",new We(o,3)),d.setAttribute("normal",new We(a,3)),d.setAttribute("color",new We(c,3)),d.setAttribute("shade",new We(l,1)),d.setAttribute("emit",new We(h,1)),d}function no(i={}){let e={value:i.side??0},t={value:KM.flat().map(s=>new me(s))},n=new Na({vertexColors:!0,gradientMap:n1()});return n.onBeforeCompile=s=>{s.uniforms.uSide=e,s.uniforms.uRamp=t,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += diffuseColor.rgb * vEmit + mix(vec3(1.0, 0.18, 0.1), vec3(1.0, 0.95, 0.9), vFlash) * vFlash * 1.6;`)},n.customProgramCacheKey=()=>i.instanced?"voxteam-i":"voxteam",{material:n,setSide(s){e.value=s}}}var os=null;function n1(){if(os)return os;let i=new Uint8Array([90,90,90,255,170,170,170,255,255,255,255,255]);return os=new Ur(i,3,1,un),os.minFilter=os.magFilter=It,os.needsUpdate=!0,os}var _t={WORLD:0,PIXEL:1,FX:2,PROXY:3},Cm=new Bt({colorWrite:!1,depthWrite:!1});function mi(i,e,t=!0){let n=new Ke(i,e);if(n.layers.set(_t.PIXEL),n.castShadow=!1,n.receiveShadow=!0,t){let s=new Ke(i,Cm);s.layers.set(_t.PROXY),s.castShadow=!0,n.add(s)}return n}function Rm(i,e,t){let n=new Ln(i,e,t);n.layers.set(_t.PIXEL),n.castShadow=!1,n.receiveShadow=!0,n.frustumCulled=!1,n.instanceMatrix.setUsage(Nt),n.count=0;let s=new Ln(i,Cm,t);return s.instanceMatrix=n.instanceMatrix,s.layers.set(_t.PROXY),s.castShadow=!0,s.frustumCulled=!1,s.count=0,{mesh:n,proxy:s}}function Cc(...i){for(let e of i)e.layers.enableAll()}var i1="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",s1=`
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
}`,Ac=class extends dn{constructor(t,n){super();this.scene=t;this.camera=n;this.needsSwap=!1,this.mat=new dt({uniforms:{map:{value:null},depthMap:{value:null},texel:{value:new Z},outline:{value:1},outlineColor:{value:this.outlineColor}},vertexShader:i1,fragmentShader:s1,depthTest:!0,depthWrite:!0}),this.quad=new Ke(new vn(2,2),this.mat),this.quad.frustumCulled=!1,this.qScene.add(this.quad)}factor=2;outline=!0;outlineColor=new me(.012,.01,.018);rt=null;depthOnly=new Bt({colorWrite:!1});quad;qScene=new qn;qCam=new Ii(-1,1,1,-1,0,1);mat;target(t,n){let s=Math.max(1,Math.ceil(t/this.factor)),r=Math.max(1,Math.ceil(n/this.factor));return(!this.rt||this.rt.width!==s||this.rt.height!==r)&&(this.rt?.dispose(),this.rt=new Et(s,r,{type:jt,minFilter:It,magFilter:It,depthBuffer:!0}),this.rt.depthTexture=new Gs(s,r),this.rt.depthTexture.minFilter=this.rt.depthTexture.magFilter=It),this.rt}render(t,n,s){let{scene:r,camera:o}=this,a=o.layers.mask,c=t.autoClear,l=t.shadowMap.autoUpdate,h=t.getClearColor(new me),u=t.getClearAlpha(),d=r.background;if(t.autoClear=!0,o.layers.set(_t.WORLD),o.layers.enable(_t.PROXY),t.setRenderTarget(this.renderToScreen?null:s),t.render(r,o),t.shadowMap.autoUpdate=!1,this.factor>1){let f=this.target(s.width,s.height);t.setRenderTarget(f),t.setClearColor(0,0),t.clear(),t.autoClear=!1,r.background=null,o.layers.set(_t.WORLD),r.overrideMaterial=this.depthOnly,t.render(r,o),r.overrideMaterial=null,o.layers.set(_t.PIXEL),t.render(r,o),this.mat.uniforms.map.value=f.texture,this.mat.uniforms.depthMap.value=f.depthTexture,this.mat.uniforms.texel.value.set(1/f.width,1/f.height),this.mat.uniforms.outline.value=this.outline?1:0,t.setRenderTarget(this.renderToScreen?null:s),t.render(this.qScene,this.qCam)}else t.autoClear=!1,r.background=null,o.layers.set(_t.PIXEL),t.render(r,o);o.layers.set(_t.FX),t.render(r,o),r.background=d,o.layers.mask=a,t.autoClear=c,t.shadowMap.autoUpdate=l,t.setClearColor(h,u)}dispose(){this.rt?.dispose(),this.mat.dispose()}};var gt=to*1.45;function r1(){let i=new en;i.boxM(-11,0,0,11,2,1,"hull"),i.boxM(-11,0,0,11,0,1,"hullD"),i.boxM(12,0,0,14,2,0,"hull"),i.boxM(12,0,1,13,1,1,"hull"),i.boxM(15,0,0,15,1,0,"hull"),i.boxM(16,1,0,17,1,0,"steel"),i.boxM(-8,3,0,5,3,0,"hull"),i.boxM(-8,3,0,-1,3,0,"T1"),i.boxM(6,3,0,11,3,0,"glass"),i.boxM(7,4,0,10,4,0,"glass"),i.boxM(11,3,0,11,3,0,"T2"),i.boxM(1,0,2,8,2,2,"steelD"),i.boxM(8,1,2,8,1,2,"rubber"),i.boxM(9,1,3,11,1,5,"hull"),i.boxM(9,1,5,9,1,5,"T2");let e=t=>Math.min(15,3+Math.floor((5-t)*.85));for(let t=-10;t<=4;t++){let n=e(t);for(let s=3;s<=n;s++){let r="T1";t===-10&&(r="T0"),(s>e(t+1)||t===4)&&(r="T2"),(s===8||s===9)&&(r=t===-10?"hullD":"hull"),i.setM(t,1,s,r)}}i.boxM(-10,1,15,-7,2,15,"hull"),i.setM(-7,2,15,"tip"),i.boxM(-12,0,0,-6,2,2,"steelD"),i.boxM(-13,0,1,-13,2,2,"rubber");for(let t=3;t<=7;t++){let n=-7-(t-3);i.boxM(-11,t,2,n,t,2,t===7?"T2":"T1")}return i.boxM(-1,-1,0,1,-1,0,"steelD"),i.boxM(0,-2,0,0,-2,0,"haz"),i}function o1(){let i=new en;i.boxM(-8,7,0,8,11,4,"hull"),i.boxM(-8,7,0,8,7,4,"steelD"),i.boxM(-8,9,5,7,9,5,"T1"),i.boxM(-8,8,5,7,8,5,"hullD"),i.boxM(-8,10,5,7,10,5,"hullD"),i.boxM(9,7,0,11,10,2,"hull"),i.boxM(12,8,0,12,9,1,"hull"),i.boxM(13,8,0,14,8,0,"steel"),i.boxM(9,10,0,11,11,1,"glass"),i.boxM(7,11,0,8,12,1,"glass"),i.boxM(-7,12,0,5,12,3,"steel"),i.boxM(-7,12,0,-3,12,0,"T1");for(let e=12;e<=19;e++){let t=4-Math.floor((e-12)*1.1);for(let n=-8;n<=t;n++){let s="T1";e===12&&(s="T0"),(n===t||e===19)&&(s="T2"),e===15&&(s="hull"),i.setM(n,e,5,s)}}i.setM(-8,20,5,"tip"),i.boxM(-11,8,1,-9,10,3,"steelD"),i.boxM(-12,8,1,-12,10,3,"rubber");for(let e of[-7,3])i.boxM(e,7,5,e+3,9,5,"steelD");return i}function Pm(i){let e=new en,t=s=>i>0?s:-1-s,n=(s,r,o,a,c,l,h)=>{e.box(s,r,t(o),a,c,t(l),h)};return n(-1,-1,0,0,0,1,"steelD"),n(-1,1,2,0,2,4,"steel"),n(-1,0,2,0,0,2,"steel"),n(-1,2,5,0,3,6,"T1"),n(-1,3,5,0,3,5,"T2"),n(-1,-6,6,0,1,7,"steel"),n(-1,-3,7,0,-3,7,"steelD"),n(-2,-8,5,2,-7,8,"rubber"),n(1,-7,6,2,-7,7,"haz"),e}function a1(){let i=new en;return i.boxM(-3,0,0,2,1,2,"steelD"),i.boxM(-2,2,0,1,2,1,"T1"),i.boxM(-2,2,0,-1,2,0,"T2"),i.boxM(3,1,1,12,1,1,"steel"),i.boxM(13,1,1,13,1,1,"rubber"),i}function c1(){let i=new en;return i.boxM(-1,-1,0,0,-1,0,"steelD"),i.boxM(-2,-2,1,-2,-3,1,"haz"),i.boxM(1,-2,1,1,-3,1,"haz"),i.boxM(-2,-2,0,1,-2,0,"steelD"),i}function Im(){return{dart:Jn(r1(),{size:gt,offset:[0,-1.5,0]}),walker:Jn(o1(),{size:gt}),leg:Jn(Pm(1),{size:gt}),legL:Jn(Pm(-1),{size:gt}),gun:Jn(a1(),{size:gt}),hook:Jn(c1(),{size:gt})}}var l1=[[5*gt,6*gt],[-5*gt,6*gt],[5*gt,-6*gt],[-5*gt,-6*gt]];function Dm(i,e,t){let s=no({side:i}).material,r=new Ct,o=new Ct;o.add(mi(e.dart,s)),r.add(o);let a=new Ct;a.add(mi(e.walker,s));let c=[];for(let[m,x]of l1){let g=new Ct;g.position.set(m,8*gt,x),g.add(mi(x>0?e.leg:e.legL,s)),a.add(g),c.push(g)}let l=new Ct;l.position.set(0,13*gt,0),l.add(mi(e.gun,s)),a.add(l),a.visible=!1,r.add(a);let h=new Ke(new ui(.016,.016,1,4),new Bt({color:1710624}));h.layers.set(_t.WORLD),h.visible=!1,r.add(h);let u=new Ct;u.visible=!1;let d=mi(e.hook,s,!1);d.name="hook",u.add(d);for(let m of fn){let x=t(m,s);x.name=m,x.visible=!1,u.add(x)}r.add(u);let f=[[-13*gt,0,1.5*gt],[-13*gt,0,-1.5*gt]];return{group:r,dart:o,walker:a,legs:c,gun:l,cable:h,carry:u,hook:d,material:s,nozzles:f}}var io=new C;function En(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;io.copy(e),io[n]=0,io.normalize();let l=.5*o/(o+a),h=1-io.angleTo(i)/c;return Math.sign(io[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Rc=class extends Dn{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new C,c=new C,l=new C(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new C,x=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[p+0]=En(m,c,"z","y",r,n),d[p+1]=1-En(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),d[p+0]=1-En(m,c,"z","y",r,n),d[p+1]=1-En(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),d[p+0]=1-En(m,c,"x","z",r,e),d[p+1]=En(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),d[p+0]=1-En(m,c,"x","z",r,e),d[p+1]=1-En(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),d[p+0]=1-En(m,c,"x","y",r,e),d[p+1]=1-En(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),d[p+0]=En(m,c,"x","y",r,e),d[p+1]=1-En(m,c,"y","x",r,t);break}}};function Um(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new lt,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Lm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Lm(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Lm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ct(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var sr=[4033535,16726832],Dc=13157583,h1=16764762,Oe={white:15001323,panel:13225172,steel:8225422,dark:4080204,deck:9080473,asphalt:3093050,haz:15906352},u1=["body","team","glow","light","blink"],Pc=new me,Lc=class{parts={body:[],team:[],glow:[],light:[],blink:[]};add(e,t,n=16777215,s=0,r=0,o=0,a=0){let c=t.index?t.toNonIndexed():t;for(let u of Object.keys(c.attributes))u!=="position"&&u!=="normal"&&c.deleteAttribute(u);a&&c.rotateY(a),c.translate(s,r,o),Pc.setHex(n);let l=c.getAttribute("position").count,h=new Float32Array(l*3);for(let u=0;u<l;u++)h[u*3]=Pc.r,h[u*3+1]=Pc.g,h[u*3+2]=Pc.b;return c.setAttribute("color",new ct(h,3)),this.parts[e].push(c),this}build(){let e={};for(let t of u1){let n=this.parts[t];if(!n.length)continue;let s=Um(n,!1);s&&(s.computeBoundingSphere(),e[t]=s)}return e}};function On(i,e,t=.02){let n=(i-t)/Math.cos(Math.PI/8),s=new Hr;for(let o=0;o<8;o++){let a=Math.PI/8+o*Math.PI/4;o===0?s.moveTo(Math.cos(a)*n,Math.sin(a)*n):s.lineTo(Math.cos(a)*n,Math.sin(a)*n)}s.closePath();let r=new Da(s,{depth:Math.max(.001,e-2*t),bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelSegments:1,curveSegments:1});return r.rotateX(-Math.PI/2),r.translate(0,t,0),r}function Fn(i,e,t,n=.03){return new Rc(i,e,t,2,Math.min(n,i/2-.001,e/2-.001,t/2-.001))}function Tt(i,e,t){return new Dn(i,e,t)}function qt(i,e,t=16,n=i){return new ui(n,i,e,t).translate(0,e/2,0)}function so(i,e,t,n=6){let s=new C().subVectors(e,i),r=new ui(t,t,s.length(),n);r.applyQuaternion(new Xt().setFromUnitVectors(new C(0,1,0),s.normalize()));let o=i.clone().add(e).multiplyScalar(.5);return r.translate(o.x,o.y,o.z),r}function Uc(i,e){let t=new Or(i.map(n=>new C(...n)),!1,"catmullrom",.2);return new Ua(t,16,e,8,!1)}function d1(i,e){let t=[new Z(0,0),new Z(i*.92,0),new Z(i,.04)];t.push(new Z(i,e-i*.6));for(let n=1;n<=6;n++){let s=n/6*(Math.PI/2);t.push(new Z(Math.cos(s)*i,e-i*.6+Math.sin(s)*i*.6))}return new Br(t,20)}var km=null,Nm=null,Om=new Map;function Vm(){return km??=new Ut({vertexColors:!0,roughness:.48,metalness:.28}),km}function f1(){return Nm??=new Ut({color:1054752,emissive:10476799,emissiveIntensity:1.15,roughness:.2,metalness:.1}),Nm}function Ic(i){let e=Om.get(i);if(!e){let t=i===2?9277852:sr[i],n=i===2?Dc:sr[i];e={team:new Ut({color:t,roughness:.38,metalness:.35}),glow:new Ut({color:0,emissive:n,emissiveIntensity:i===2?.55:1.5,roughness:.4})},Om.set(i,e)}return e}function Gm(i){return new Ut({color:0,emissive:i,emissiveIntensity:3,roughness:.4})}function Wm(i,e,t=!0){if(!i)return null;let n=new Ke(i,e);return n.castShadow=t,n.receiveShadow=!0,n.layers.set(_t.WORLD),n}var ro=null;function p1(){if(ro)return ro;let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");if(e){let t=e.createRadialGradient(64,64,30,64,64,64);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.62,"rgba(255,255,255,0.08)"),t.addColorStop(.78,"rgba(255,255,255,0.75)"),t.addColorStop(.86,"rgba(255,255,255,0.3)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)}return ro=new _n(i),ro.colorSpace=mt,ro}function Xm(i,e,t,n){let s=new Bt({color:Dc,side:Wt}),r=new Ke(new Xs(e,t,64),s);r.rotation.x=-Math.PI/2,r.position.y=.06,i.add(r);let o=new Bt({map:p1(),color:Dc,transparent:!0,depthWrite:!1,blending:yn,opacity:.9}),a=new Ke(new vn(n,n),o);return a.rotation.x=-Math.PI/2,a.position.y=.08,a.renderOrder=2,i.add(a),{ring:s,halo:o}}function m1(i){let t=document.createElement("canvas");t.width=t.height=512;let n=t.getContext("2d");if(n){let o=i===0?"#5aa2ff":"#ff5a4e";n.lineCap="butt",n.strokeStyle="rgba(235,238,245,0.95)",n.lineWidth=9,n.beginPath(),n.arc(256,256,236,0,Math.PI*2),n.stroke(),n.strokeStyle="#f2b630",n.lineWidth=14,n.setLineDash([26,18]),n.beginPath(),n.arc(256,256,212,0,Math.PI*2),n.stroke(),n.setLineDash([]),n.strokeStyle=o,n.lineWidth=12,n.beginPath(),n.arc(256,256,150,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(235,238,245,0.95)";for(let a=0;a<4;a++)n.save(),n.translate(256,256),n.rotate(Math.PI/4+a*Math.PI/2),n.fillRect(166,-22,14,44),n.fillRect(166,-5,32,10),n.restore();n.fillStyle="rgba(235,238,245,0.7)",n.fillRect(216,252,80,8),n.fillRect(252,216,8,80)}let s=new _n(t);return s.colorSpace=mt,s.anisotropy=8,s}function g1(){let i=new Lc;i.add("body",On(2.3,.14,.035),Oe.dark),i.add("body",On(2.16,.025,.008),Oe.deck,0,.135,0),i.add("glow",On(2.33,.03,.006),16777215,0,.085,0);for(let o of[-1.5,1.5])i.add("body",Tt(.012,.006,3.6),Oe.steel,o,.162,0),i.add("body",Tt(3.6,.006,.012),Oe.steel,0,.162,o);for(let[o,a]of[[-1.55,1.25],[1.55,1.25]])i.add("body",qt(.025,.42,6),Oe.steel,o,.16,a),i.add("body",Fn(.12,.05,.08,.015),Oe.dark,o,.6,a),i.add("glow",Tt(.1,.012,.06),16777215,o,.57,a);i.add("body",qt(1.08,.04,40),Oe.asphalt,0,.15,0);for(let o=0;o<12;o++){let a=o/12*Math.PI*2;i.add("glow",qt(.03,.025,8),16777215,Math.cos(a)*1.15,.155,Math.sin(a)*1.15)}let e=-.15,t=-1.6;i.add("body",Fn(3,.82,.86,.06),Oe.white,e,.16+.41,t),i.add("team",Fn(3.04,.07,.9,.025),16777215,e,.98,t),i.add("glow",Tt(3,.025,.012),16777215,e,.2,t+.437),i.add("body",Fn(2.1,.32,.62,.05),Oe.panel,e-.35,1.17,t-.06),i.add("team",Tt(2.12,.035,.012),16777215,e-.35,1.26,t+.255);for(let o of[-1.05,-.35,.35])i.add("body",Tt(.012,.7,.01),Oe.steel,e+o,.58,t+.433);i.add("light",Tt(2.6,.1,.02),16777215,e-.05,.8,t+.432);for(let o of[-1.2,-.85,-.5,-.15])i.add("light",Tt(.24,.13,.02),16777215,e+o,.47,t+.432);i.add("light",Tt(1.7,.07,.02),16777215,e-.35,1.17,t+.25),i.add("body",Tt(.86,.56,.02),Oe.haz,e+.85,.44,t+.432),i.add("body",Tt(.74,.5,.03),Oe.dark,e+.85,.42,t+.437);for(let o=0;o<4;o++)i.add("body",Tt(.72,.012,.035),Oe.steel,e+.85,.24+o*.12,t+.44);for(let o=0;o<3;o++){i.add("body",Fn(.2,.07,.24,.02),Oe.steel,e+.75+o*.27,1.05,t-.2);for(let a=0;a<4;a++)i.add("body",Tt(.16,.012,.02),Oe.dark,e+.75+o*.27,1.095,t-.29+a*.06)}let n=new qs(.2,18,8,0,Math.PI*2,0,Math.PI/2.6);n.rotateX(Math.PI*.85),i.add("body",n,Oe.white,e+.95,1.33,t+.12),i.add("body",qt(.025,.2,8),Oe.steel,e+.95,1.05,t+.12),i.add("body",qt(.012,.6,6),Oe.steel,e-1.25,1,t-.25),i.add("body",qt(.012,.42,6),Oe.steel,e-1.12,1,t-.3);let s=-1.78,r=-.95;i.add("body",On(.34,1.5,.025),Oe.white,s,.15,r),i.add("team",On(.355,.06,.01),16777215,s,.62,r),i.add("light",On(.36,.2,.012),16777215,s,1.42,r),i.add("body",On(.4,.08,.02),Oe.panel,s,1.62,r),i.add("team",On(.41,.03,.008),16777215,s,1.66,r),i.add("body",qt(.04,.12,8),Oe.dark,s,1.7,r),i.add("body",qt(.022,.75,6,.012),Oe.steel,s,1.82,r);for(let o of[2,2.2,2.38])i.add("body",Tt(.16-(o-2)*.2,.012,.012),Oe.steel,s,o,r);i.add("blink",new qs(.05,10,8),16777215,s,2.6,r);for(let[o,a]of[[1.78,-.62],[1.78,.1]])i.add("body",d1(.24,.62),Oe.white,o,.15,a),i.add("team",qt(.247,.06,20),16777215,o,.5,a),i.add("body",qt(.27,.05,20),Oe.dark,o,.15,a);i.add("body",Uc([[1.78,.3,-.62],[1.6,.3,-1],[1.36,.36,-1.25]],.035),Oe.steel),i.add("body",Uc([[1.78,.25,.1],[1.55,.22,-.25],[1.55,.25,-.8],[1.36,.3,-1.25]],.03),Oe.steel),i.add("body",Fn(.5,.36,.56,.04),Oe.panel,-1.7,.15+.18,.45),i.add("team",Tt(.52,.04,.58),16777215,-1.7,.42,.45);for(let o=0;o<5;o++)i.add("body",Tt(.012,.22,.02),Oe.dark,-1.84+o*.07,.31,.735);for(let o of[-.5,.5])i.add("body",qt(.045,.16,10),Oe.haz,o,.15,1.55),i.add("glow",qt(.046,.03,10),16777215,o,.31,1.55);return i}var x1=new C(-1.78,2.62,-.95),Fm=null,Bm=[];function qm(i){Fm??=g1().build();let e=Ic(i),t=new Ct,n=Gm(i===0?10274815:16753820);for(let[o,a]of[["body",Vm()],["team",e.team],["glow",e.glow],["light",f1()],["blink",n]]){let c=Wm(Fm[o],a,o==="body"||o==="team");c&&t.add(c)}Bm[i]??=m1(i);let s=new Ke(new Ra(1.08,48).rotateX(-Math.PI/2),new Ut({map:Bm[i],transparent:!0,roughness:.7,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));s.position.y=.192,s.receiveShadow=!0,s.renderOrder=1,t.add(s);let r=Xm(t,2.62,2.78,6);return r.ring.color.setHex(sr[i]),r.halo.color.setHex(sr[i]),{group:t,beacon:x1.clone(),update(o){n.emissiveIntensity=o*.9%1<.14?5:.35}}}function y1(){let i=new Lc;i.add("body",On(1.25,.12,.03),Oe.dark),i.add("body",On(1.13,.022,.007),Oe.deck,0,.115,0),i.add("glow",On(1.275,.026,.006),16777215,0,.07,0),i.add("body",Fn(.95,.4,.78,.06),Oe.white,0,.135+.2,0),i.add("team",Fn(.97,.06,.8,.025),16777215,0,.55,0),i.add("glow",Tt(.7,.035,.012),16777215,0,.42,.392),i.add("body",Tt(.3,.24,.02),Oe.dark,-.22,.27,.393),i.add("body",Tt(.012,.36,.01),Oe.steel,.12,.33,.393);let e=.58,t=2.6,n=.36,s=.11,r=(h,u,d)=>{let f=(d-e)/(t-e),m=n+(s-n)*f;return new C(h*m,d,u*m)},o=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[h,u]of o)i.add("body",so(r(h,u,e),r(h,u,t),.03,6),Oe.steel);let a=[.95,1.4,1.85,2.3];for(let h of a)for(let u=0;u<4;u++){let[d,f]=o[u],[m,x]=o[(u+1)%4];i.add("body",so(r(d,f,h),r(m,x,h),.016,4),Oe.steel)}let c=[e,...a];for(let h=0;h+1<c.length;h++){let u=c[h],d=c[h+1];for(let f=0;f<4;f++){let[m,x]=o[f],[g,p]=o[(f+1)%4];i.add("body",so(r(m,x,u),r(g,p,d),.011,4),Oe.steel)}}i.add("team",Tt(.34,.26,.012),16777215,0,1.17,r(1,1,1.17).z+.01),i.add("team",Tt(.012,.26,.34),16777215,r(1,1,1.17).x+.01,1.17,0),i.add("body",qt(.045,2.05,10),Oe.panel,0,.58,0);for(let h of[.85,1.6,2.2])i.add("body",qt(.06,.05,10),Oe.haz,0,h,0);i.add("body",Fn(.34,.12,.34,.03),Oe.dark,0,2.66,0),i.add("team",Fn(.36,.04,.36,.012),16777215,0,2.74,0);for(let[h,u]of o)i.add("blink",new qs(.03,8,6),16777215,h*.16,2.79,u*.16);i.add("body",so(new C(-.15,2.2,0),new C(-.85,2.05,0),.025,6),Oe.haz),i.add("body",so(new C(-.85,2.05,0),new C(-.85,1.6,0),.006,4),Oe.dark),i.add("body",Fn(.08,.1,.08,.02),Oe.dark,-.85,1.56,0);let l=new Ca(.17,.5,6,16).rotateX(Math.PI/2);i.add("body",l,Oe.white,.82,.33,.05),i.add("team",new ui(.175,.175,.06,16).rotateX(Math.PI/2),16777215,.82,.33,.05);for(let h of[-.18,.28])i.add("body",Tt(.26,.16,.05),Oe.dark,.82,.2,h);return i.add("body",Uc([[.82,.48,-.25],[.7,.62,-.32],[.48,.5,-.3]],.03),Oe.steel),i.add("body",Uc([[.65,.25,.3],[.55,.22,.42],[.3,.2,.42]],.025),Oe.steel),i.add("body",qt(.22,.3,8,.28),Oe.dark,-.78,.13,-.25),i.add("body",qt(.285,.04,8),Oe.haz,-.78,.43,-.25),i}var v1=2.95,Hm=null,zm=null;function Ym(){Hm??=y1().build(),zm??=Gm(16730682);let i=zm,e=new Ct,t=(l,h)=>{let u=Wm(Hm?.[l],h,l==="body"||l==="team");return u&&e.add(u),u};t("body",Vm());let n=t("team",Ic(2).team),s=t("glow",Ic(2).glow);t("blink",i);let r=new Ke(new La(.22,0),new Ut({color:0,emissive:h1,emissiveIntensity:2.2,flatShading:!0,roughness:1}));r.position.y=v1,r.scale.set(1,1.5,1),e.add(r);let o=Xm(e,1.55,1.68,4.3),a=[[],[]],c=new Yn(.1,0);for(let l of[0,1]){let h=new Ut({color:0,emissive:sr[l],emissiveIntensity:2,flatShading:!0});for(let u=0;u<4;u++){let d=Math.PI/2+(l===0?1:-1)*(.35+u*.22),f=new Ke(c,h);f.position.set(Math.cos(d)*1.95,.22,Math.sin(d)*1.95),f.visible=!1,e.add(f),a[l]?.push(f)}}return{group:e,crystal:r,ring:o.ring,halo:o.halo,pips:a,setSide(l){let h=Ic(l===null?2:l);n&&(n.material=h.team),s&&(s.material=h.glow);let u=l===null?Dc:sr[l];o.ring.color.setHex(u),o.halo.color.setHex(u)},update(l){i.emissiveIntensity=l*.7%1<.5?2.6:.25}}}function $m(i,e,t,n,s){i.box(e-1,0,t,e+1,2,n,"rubber"),i.del(e-1,0,t).del(e+1,0,t).del(e-1,2,t).del(e+1,2,t),i.del(e-1,0,n).del(e+1,0,n).del(e-1,2,n).del(e+1,2,n),i.set(e,1,s,"steel")}function sd(i,e,t,n){$m(i,e,t,n,n),$m(i,e,-1-t,-1-n,-1-n)}function _1(){let i=new en;i.box(-2,0,-1,1,1,0,"steel"),i.box(-1,0,-2,0,1,1,"steel"),i.box(-2,2,-1,1,2,0,"T1"),i.box(-1,2,-2,0,2,1,"T1"),i.box(0,2,-1,0,2,0,"T2"),i.box(2,1,-1,2,1,0,"glass"),i.box(2,0,-1,2,0,0,"steelD"),i.box(-3,0,-1,-3,2,0,"hullD"),i.set(-3,3,-1,"lamp");for(let[e,t]of[[2,2],[-3,2]])i.boxM(e-1,2,t-1,e+1,2,t+1,"steelD"),i.delM(e,2,t),i.setM(e,1,t,"hull");return i.boxM(1,1,1,1,1,1,"steelD"),i.boxM(-2,1,1,-2,1,1,"steelD"),i.box(3,-1,-1,3,0,0,"haz"),i.box(4,-1,-1,4,-1,0,"haz"),i.set(4,0,-1,"haz"),i.set(5,-1,-1,"steel"),i.box(-1,-1,-1,0,-1,0,"steelD"),{body:i,hover:.42}}function b1(){let i=new en;sd(i,3,3,4),sd(i,-3,3,4),i.boxM(-5,1,0,5,1,2,"steelD"),i.boxM(2,2,0,5,2,2,"T1"),i.boxM(3,3,0,4,3,1,"T1"),i.boxM(5,3,0,5,3,0,"T2"),i.boxM(6,1,0,6,1,2,"steel"),i.setM(6,2,2,"lamp"),i.boxM(2,3,2,4,3,3,"T0"),i.boxM(-2,2,0,1,2,2,"steelD"),i.box(-1,3,-1,-1,3,0,"T0"),i.box(-1,4,-1,-1,4,0,"hull"),i.box(0,4,-1,0,4,0,"glass");for(let e of[1,-2])i.boxM(e,3,2,e,4,2,"steel");return i.boxM(-2,5,2,1,5,2,"hull"),i.boxM(1,5,0,1,5,2,"hull"),i.boxM(-2,5,0,-2,5,2,"hull"),i.boxM(2,5,0,3,5,0,"steelD"),i.boxM(-5,2,0,-3,3,1,"steelD"),i.boxM(-4,4,0,-3,4,0,"steel"),i.boxM(-6,3,1,-6,3,1,"rubber"),i.boxM(-5,2,2,-3,2,2,"T0"),i.box(-4,3,-3,-4,9,-3,"steel"),i.set(-4,10,-3,"tip"),{body:i,hover:0}}function M1(){let i=new en;for(let t=-8;t<=7;t++)for(let n=0;n<=3;n++)for(let s=4;s<=6;s++)(t===-8||t===7)&&(n===0||n===3)||i.setM(t,n,s,(t+n)%2?"treadA":"treadB");for(let t of[-6,-3,0,3,6])i.setM(t,1,6,"steel");i.boxM(-7,1,0,6,3,3,"steelD"),i.boxM(-8,4,0,4,4,6,"hull"),i.boxM(5,3,0,6,3,3,"hull"),i.boxM(7,2,0,7,2,2,"hullD"),i.boxM(5,4,4,6,4,6,"hullD"),i.boxM(-8,4,6,4,4,6,"T1"),i.boxM(-8,4,5,-7,4,5,"T1"),i.setM(5,3,2,"haz").setM(6,3,1,"haz"),i.setM(6,3,3,"lamp"),i.boxM(-8,5,0,-5,5,3,"steel");for(let t=-8;t<=-5;t+=2)i.boxM(t,5,0,t,5,2,"steelD");i.boxM(-7,5,5,-6,6,5,"steelD"),i.boxM(-3,5,4,-1,5,5,"hullD"),i.boxM(1,5,5,3,5,5,"steelD");let e=new en;return e.boxM(-4,0,0,2,2,3,"hull"),e.delM(-4,2,3).delM(2,2,3),e.boxM(3,0,0,3,1,2,"hullD"),e.boxM(-3,3,0,1,3,2,"T1"),e.boxM(-3,3,0,-2,3,0,"T2"),e.box(-1,3,-3,0,4,-3,"steelD"),e.set(0,4,-3,"glass"),e.boxM(4,1,0,11,1,0,"steelD"),e.boxM(4,2,0,6,2,0,"steel"),e.boxM(12,0,0,13,2,1,"rubber"),e.boxM(12,1,0,13,1,0,"steelD"),e.box(-4,3,2,-4,7,2,"steel"),e.set(-4,8,2,"tip"),{body:i,top:e,topAt:[-1,5,0],hover:0}}function S1(){let i=new en;for(let t of[4,-2,-5])sd(i,t,3,4);i.boxM(-7,1,0,7,1,2,"steelD"),i.boxM(3,2,0,7,4,2,"T1"),i.boxM(3,4,2,7,4,2,"T0"),i.boxM(4,5,0,6,5,2,"hull"),i.boxM(7,4,0,7,4,1,"glass"),i.boxM(6,5,0,6,5,1,"T2"),i.boxM(8,1,0,8,1,2,"steel"),i.setM(8,2,2,"lamp"),i.boxM(3,2,3,6,3,3,"T0"),i.boxM(-7,2,0,2,2,3,"steel"),i.boxM(-7,3,3,2,3,3,"hullD"),i.boxM(-7,3,3,-6,3,3,"T1");for(let t of[1,-7])i.boxM(t,2,4,t,2,5,"haz"),i.boxM(t,0,5,t,1,5,"steelD");i.box(-6,3,-2,-6,6,-2,"steel"),i.box(-7,7,-3,-5,7,-1,"hull"),i.box(-8,8,-3,-8,8,-1,"hull"),i.box(-6,8,-4,-6,8,-4,"hull"),i.box(-6,8,0,-6,8,0,"hull"),i.set(-6,8,-2,"lamp");let e=new en;e.boxM(-2,0,0,1,0,2,"steelD"),e.boxM(-2,1,0,1,2,1,"T1"),e.boxM(-1,3,0,0,3,0,"T2"),e.boxM(-2,1,2,0,3,2,"T1"),e.boxM(-2,3,2,0,3,2,"T2"),e.boxM(-1,1,3,0,2,3,"T0");for(let t=0;t<=6;t++)e.setM(1+t,3+t,2,"steel"),e.setM(t,3+t,2,t<3?"hull":"steel");return e.setM(7,10,2,"steelD"),e.setM(8,10,2,"steelD"),e.setM(8,11,2,"rubber"),{body:i,top:e,topAt:[-2,3,0],hover:0}}function T1(){return{drone:_1(),scout:b1(),crawler:M1(),flak:S1()}}function Zm(){let i=T1(),e={},t={drone:0,scout:0,crawler:0,flak:0},n={drone:0,scout:0,crawler:0,flak:0},s={};for(let r of["drone","scout","crawler","flak"]){let o=i[r],a=o.topAt?[-o.topAt[0],0,-o.topAt[2]]:[0,0,0];e[r]=Jn(o.body,{offset:a}),n[r]=o.hover,o.top&&o.topAt&&(r==="crawler"||r==="flak")&&(s[r]=Jn(o.top),t[r]=o.topAt[1]*to)}return{body:e,top:s,topY:t,hover:n}}function rd(i,e,t){let n=new Ct;if(n.add(mi(i.body[e],t)),e==="crawler"||e==="flak"){let s=mi(i.top[e],t);s.position.y=i.topY[e],s.name="top",n.add(s)}return n}var as=[4033535,16726832],oo=[10274815,16753820],od=16764762,kc=1.45;function Km(){return{...Zm(),craft:Im()}}function jm(){return no({instanced:!0}).material}var Jm=[];function E1(i){return Jm[i]??=no({side:i}),Jm[i].material}function Qm(i,e,t){let n=rd(i,e,E1(t));return n.scale.setScalar(kc),n}function ao(i,e){return Dm(i,e.craft,(t,n)=>{let s=rd(e,t,n);return s.scale.setScalar(kc*.9),s})}var e0=qm,t0=Ym;function n0(){let i=new Yn(1,1),e=i.getAttribute("position"),t=new C;for(let n=0;n<e.count;n++){t.fromBufferAttribute(e,n);let s=1+.04*Math.sin(t.x*7+t.y*3)+.03*Math.cos(t.z*9);e.setXYZ(n,t.x*s,t.y*s,t.z*s)}return i.computeVertexNormals(),i}var i0=55*Math.PI/180,s0=33,cs=2.4,ad=1.6,r0=13*gt,o0=1.5*gt,w1=["drone","scout","crawler","flak"],a0=.2,Oc=class{constructor(e,t){this.terrain=e;this.geos=t;this.scene.background=new me(1381403),this.scene.fog=new Ws(1381403,42,85),this.camera=new At(36,16/9,1,200);let n=new Di(12897535,2893364,.7);this.scene.add(n),this.sun=new Li(16773598,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let s=this.sun.shadow.camera;s.left=-28,s.right=28,s.top=24,s.bottom=-24,s.near=1,s.far=90,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target),this.flash=new Ba(16751168,0,12,1.6),this.scene.add(this.flash),Cc(n,this.sun,this.flash);let r=jm(),o=(l,h)=>{let u=l.clone();u.setAttribute("aFlash",new Rt(new Float32Array(h),1).setUsage(Nt)),u.setAttribute("iSide",new Rt(new Float32Array(h),1).setUsage(Nt));let{mesh:d,proxy:f}=Rm(u,r,h);return u0.set(d,f),this.scene.add(d,f),d};this.body={drone:o(t.body.drone,300),scout:o(t.body.scout,160),crawler:o(t.body.crawler,160),flak:o(t.body.flak,160)},this.tops={crawler:o(t.top.crawler,160),flak:o(t.top.flak,160)};let a=new Bt({transparent:!0,depthWrite:!1,blending:yn,side:Wt});this.marks=new Ln(new Xs(.42,.52,24).rotateX(-Math.PI/2),a,160),this.marks.setColorAt(0,new me),this.marks.count=0,this.marks.frustumCulled=!1,this.marks.renderOrder=3,this.scene.add(this.marks);let c=new me(oo[0]).multiplyScalar(2.2);this.pickRing=new Ke(new vn(2.4,2.4).rotateX(-Math.PI/2),new Bt({map:R1(),color:c,transparent:!0,depthTest:!1,depthWrite:!1,blending:yn,side:Wt,toneMapped:!0})),this.pickRing.renderOrder=50,this.pickRing.visible=!1,this.pickRing.layers.set(_t.FX),this.pickKey=new _a(new Lr({map:C1("E"),transparent:!0,depthTest:!1,depthWrite:!1})),this.pickKey.scale.set(1.05,1.05,1),this.pickKey.renderOrder=51,this.pickKey.visible=!1,this.pickKey.layers.set(_t.FX),this.scene.add(this.pickRing,this.pickKey),this.craftModels=[ao(0,t),ao(1,t)],this.crafts=this.craftModels.slice();for(let l of this.crafts)this.scene.add(l.group);this.glow=new rs(1400,wc(),!0,400),this.smoke=new rs(900,wm(),!1,16),this.sparks=new Tc(700),this.debris=new Ec(260,this.glow,this.smoke,!0),this.debris.mesh.layers.set(_t.PIXEL),this.beams=new Mc(1100),this.bars=new Sc(600);for(let l of[this.smoke.mesh,this.glow.mesh,this.beams.mesh,this.bars.mesh])l.layers.set(_t.FX);this.scene.add(this.debris.mesh,this.smoke.mesh,this.glow.mesh,this.beams.mesh,this.bars.mesh)}scene=new qn;camera;target=new C(32,0,24);audio=null;sun;flash;flashLevel=0;body;tops;marks;pickRing;pickKey;structs=new Map;crafts;craftModels;me=0;flip=!1;glow;smoke;sparks;debris;beams;fxScale=1;trauma=0;hurt=0;hitAt=new Map;craftHp=[0,0];craftHit=[-9,-9];camAt=new C;bars;known=new Map;face=new Map;aim=new Map;lastDust=new Map;bulletsSeen=new Map;playerAimYaw=null;shots=[];craftAlt=[cs,cs];craftYaw=[0,Math.PI];craftBank=[0,0];craftPos=[[0,0,0],[0,0,0]];craftMode=["fly","fly"];carrying=[null,null];lastHqSpark=[0,0];time=0;fxTime=0;snap=!0;v2={x:0,z:0};d2={x:0,z:0};m4=new tt;q=new Xt;pos=new C;sc=new C;up=new C(0,1,0);markColor=new me;sunOffset=new C(-13,24,-9);ray=new za;ndc=new Z;plane=new In(new C(0,1,0),0);hit=new C;quad=new Float32Array(8);bx0=0;bx1=64;bz0=0;bz1=48;setLowEffects(e){this.fxScale=e?.35:1,this.glow.limit=Math.round(1400*(e?.4:1)),this.smoke.limit=Math.round(900*(e?.4:1)),this.sparks.limit=Math.round(700*(e?.3:1)),this.debris.limit=Math.round(260*(e?.25:1))}n(e){return Math.max(1,Math.round(e*this.fxScale))}shake(e,t,n){let s=Math.hypot(t-this.target.x,n-this.target.z),r=Math.max(0,1-s/24);this.trauma=Math.min(1,this.trauma+e*r)}dustRing(e,t,n,s){let r=this.ground(e,t),o=this.n(n);for(let a=0;a<o;a++){let c=a/o*Math.PI*2+Math.random()*.3,l=s*(.8+Math.random()*.4);this.smoke.emit(e+Math.cos(c)*.3,r+.12,t+Math.sin(c)*.3,{vx:Math.cos(c)*l,vy:.25+Math.random()*.2,vz:Math.sin(c)*l,life:.8+Math.random()*.4,s0:.35,s1:1.25,color:11051698,alpha:.5,drag:2.6,spin:(Math.random()-.5)*2})}}attachTerrain(){this.scene.add(this.terrain.group)}setPlayer(e,t){this.me=e,this.flip=t;let[n,s]=this.craftModels;n&&s&&(this.crafts=e===0?[n,s]:[s,n]);for(let r of this.structs.values())this.scene.remove(r.group);this.structs.clear()}col(e){return e===this.me?0:1}resize(e,t){this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}reset(e){for(let t of this.structs.values())this.scene.remove(t.group);this.structs.clear(),this.known.clear(),this.face.clear(),this.aim.clear(),this.lastDust.clear(),this.bulletsSeen.clear(),this.shots=[],this.glow.clear(),this.smoke.clear(),this.sparks.clear(),this.debris.clear(),this.hitAt.clear(),this.trauma=0,this.hurt=0,this.craftHp=[e.state.crafts[0].hp,e.state.crafts[1].hp],this.craftHit=[-9,-9],this.craftAlt=[cs,cs],this.craftMode=["fly","fly"],this.carrying=[null,null],this.snap=!0;for(let t of e.state.units)this.known.set(t.id,{x:je(t.x),z:je(t.y),type:t.type,side:t.side,carried:t.state==="carried",hp:t.hp})}viewQuad(e){this.camera.updateMatrixWorld(),A1.forEach(([t,n],s)=>{this.ndc.set(t,n),this.ray.setFromCamera(this.ndc,this.camera),this.ray.ray.intersectPlane(this.plane,this.hit)&&(e[s*2]=this.hit.x,e[s*2+1]=this.hit.z)})}ground(e,t){return this.terrain.field.ground(e,t)}aimPoint(e,t,n){this.camera.updateMatrixWorld(),this.ndc.set(e,t),this.ray.setFromCamera(this.ndc,this.camera);let s=this.ray.ray,r=n.state.crafts[this.me===0?1:0],o=this.craftPos[this.me===0?1:0];if(r.respawn===0&&r.mode==="fly"&&o&&(this.plane.constant=-o[1],s.intersectPlane(this.plane,this.hit)&&Math.hypot(this.hit.x-o[0],this.hit.z-o[2])<1.4))return this.plane.constant=0,{x:o[0],z:o[2],onCraft:!0};let a=0,c=!1;for(let l=0;l<4&&(this.plane.constant=-a,!!s.intersectPlane(this.plane,this.hit));l++)c=!0,a=this.ground(this.hit.x,this.hit.z);return this.plane.constant=0,c?{x:this.hit.x,z:this.hit.z,onCraft:!1}:null}inView(e,t,n=2){return e>this.bx0-n&&e<this.bx1+n&&t>this.bz0-n-2&&t<this.bz1+n}updateBounds(){let e=this.quad;this.viewQuad(e);let t=[e[0]??0,e[2]??0,e[4]??0,e[6]??0],n=[e[1]??0,e[3]??0,e[5]??0,e[7]??0];this.bx0=Math.min(...t),this.bx1=Math.max(...t),this.bz0=Math.min(...n),this.bz1=Math.max(...n)}vol(e,t){let n=Math.hypot(e-this.target.x,t-this.target.z);return Math.max(0,1-n/26)}explode(e,t,n,s,r=!0,o=4867922){if(r&&this.audio?.explosion(s,this.vol(e,n)),this.shake(.14*s,e,n),!this.inView(e,n,6))return;let a=this.glow,c=this.ground(e,n);a.emit(e,t+.2,n,{life:.16,s0:1.8*s,s1:3.2*s,color:16774358,alpha:.6});let l=this.n(4+Math.round(s*5));for(let d=0;d<l;d++){let f=Math.random()*Math.PI*2,m=(1.6+Math.random()*3.2)*Math.min(1.4,s);this.debris.emit(e,t+.35,n,Math.cos(f)*m,4+Math.random()*4.5,Math.sin(f)*m,(.08+Math.random()*.06)*Math.min(1.5,s),d%3===0?o:d%3===1?14209732:3815490,c,d%2===0?.5+Math.random()*.5:0)}let h=this.n(8+s*8);for(let d=0;d<h;d++){let f=Math.random()*Math.PI*2,m=(.6+Math.random()*1.8)*s;a.emit(e,t+.4,n,{vx:Math.cos(f)*m,vy:1.5+Math.random()*2.5,vz:Math.sin(f)*m,life:.9+Math.random()*.9,s0:.16,s1:.05,color:d%3?16751162:16765562,grav:2.6,drag:1.4,delay:.05+Math.random()*.1})}this.sparks.burst(e,t+.3,n,this.n(12+s*10),7*Math.min(1.5,s),6,16756800,c+.03,.55);for(let d=0;d<6;d++){let f=Math.random()*Math.PI*2,m=Math.random()*.35*s;a.emit(e+Math.cos(f)*m,t+.2+Math.random()*.3,n+Math.sin(f)*m,{vx:Math.cos(f)*.6,vy:.8+Math.random()*.8,vz:Math.sin(f)*.6,life:.45+Math.random()*.3,s0:.6*s,s1:(1.6+Math.random()*.6)*s,color:d%2?16742948:16760906,alpha:.95,delay:d*.03,drag:2})}let u=this.n(4+Math.round(s*3));for(let d=0;d<u;d++)this.smoke.emit(e+(Math.random()-.5)*.6*s,t+.3+Math.random()*.3,n+(Math.random()-.5)*.6*s,{vx:.25+Math.random()*.3,vy:.9+Math.random()*.8,vz:-.1-Math.random()*.2,life:1.6+Math.random()*.9,s0:.5*s,s1:(1.8+Math.random()*.8)*s,color:d%2?2039333:3420732,alpha:.85,delay:.05+d*.04,spin:(Math.random()-.5)*1.5,drag:.6});this.flash.position.set(e,t+1.2,n),this.flashLevel=Math.max(this.flashLevel,20*s)}onTick(e){let{state:t}=e,n=new Set;for(let r of t.units){n.add(r.id);let o=je(r.x),a=je(r.y),c=this.known.get(r.id);!c&&this.inView(o,a)&&this.glow.emit(o,this.ground(o,a)+.5,a,{life:.6,s0:.4,s1:2.2,color:oo[this.col(r.side)],alpha:.9}),c&&r.hp<c.hp&&(this.hitAt.set(r.id,this.fxTime),r.type==="crawler"&&this.shake(.08,o,a)),c?(c.x=o,c.z=a,c.carried=r.state==="carried",c.hp=r.hp):this.known.set(r.id,{x:o,z:a,type:r.type,side:r.side,carried:r.state==="carried",hp:r.hp})}for(let[r,o]of this.known){if(n.has(r)||(this.known.delete(r),this.face.delete(r),this.aim.delete(r),this.lastDust.delete(r),this.hitAt.delete(r),o.carried))continue;let a=this.ground(o.x,o.z),c=t.structures.find(l=>l.kind==="rig"&&Math.abs(je(l.x)-o.x)<.9&&Math.abs(je(l.y)-o.z)<.9);if(o.type==="drone"&&c){if(!this.inView(o.x,o.z))continue;this.glow.emit(o.x,a+.5,o.z,{life:.5,s0:.4,s1:1.6,color:as[this.col(o.side)],alpha:.9});for(let l=0;l<6;l++)this.glow.emit(o.x,a+.4,o.z,{vx:(Math.random()-.5)*.8,vy:2+Math.random()*1.5,vz:(Math.random()-.5)*.8,life:.6,s0:.22,s1:.06,color:oo[this.col(o.side)],delay:l*.04})}else this.explode(o.x,a+.3,o.z,o.type==="drone"?.6:o.type==="scout"?.8:1.15,!0,as[this.col(o.side)])}for(let r of t.shots){let o=t.units.find(x=>x.x===r.x1&&x.y===r.y1&&x.side===r.side);o&&this.aim.set(o.id,Math.atan2(-(r.y2-r.y1),r.x2-r.x1));let a=je(r.x2),c=je(r.y2),l=this.ground(a,c)+.4,h=!1;for(let x=0;x<2;x++){let g=t.crafts[x],p=this.craftPos[x];g&&p&&g.side!==r.side&&g.respawn===0&&Math.abs(g.x-r.x2)<200&&Math.abs(g.y-r.y2)<200&&(l=p[1]+.1,h=!0)}let u=o?.type==="flak";o?.type==="crawler"&&this.shake(.06,je(r.x1),je(r.y1));let d=je(r.x1),f=je(r.y1),m=this.ground(d,f)+(u?1.15:.5);if(u&&h&&(a+=(Math.random()-.5)*.9,l+=(Math.random()-.3)*.7,c+=(Math.random()-.5)*.9),this.shots.push({x1:d,y1:m,z1:f,x2:a,z2:c,y2:l,side:r.side,born:this.fxTime,flak:u}),!(!this.inView(a,c)&&!this.inView(d,f)))if(u)this.flakBurst(d,m,f,a,l,c);else{this.glow.emit(a,l,c,{life:.16,s0:.7,s1:.2,color:16773826});let x=o?.type==="crawler";this.sparks.burst(a,l,c,this.n(x?9:4),x?5:3.5,3.5,this.col(r.side)===0?9225471:16752752,h?l-3:this.ground(a,c)+.03,.32),this.audio?.laser(this.vol(a,c)*.8)}}let s=new Set(t.bullets);for(let[r,{x:o,z:a,ttl:c,y:l}]of this.bulletsSeen)if(!s.has(r)&&(this.bulletsSeen.delete(r),c>1&&this.inView(o,a))){let h=this.ground(o,a),u=Math.max(h+.3,l);this.glow.emit(o,u,a,{life:.18,s0:.8,s1:.2,color:16764762}),this.sparks.burst(o,u,a,this.n(6),4,3.5,16760896,h+.03,.35)}for(let r of t.bullets){let o=this.bulletsSeen.get(r);if(o){let a=this.craftPos[r.side===0?1:0],c=o.air&&a?a[1]:this.ground(je(r.x),je(r.y))+.35;o.x=je(r.x),o.z=je(r.y),o.ttl=r.ttl,o.y+=(c-o.y)*(o.air?.4:.22)}else{let a=r.side,c=(this.craftPos[a]?.[1]??1)-.1;r.side===this.me&&this.audio?.shot(.9),this.bulletsSeen.set(r,{x:je(r.x),z:je(r.y),ttl:r.ttl,y:c,air:this.aimedAtCraft(e,r)})}}for(let r of t.events)if(r.kind==="craftDown"){let o=this.craftPos[r.side]??[0,0,0];this.explode(o[0],o[1],o[2],1.7,!0,as[this.col(r.side)]);let a=this.ground(o[0],o[2]);for(let c=0;c<this.n(5);c++){let l=Math.random()*Math.PI*2;this.debris.emit(o[0],o[1],o[2],Math.cos(l)*2.2,1+Math.random()*2,Math.sin(l)*2.2,.17+Math.random()*.08,c%2?as[this.col(r.side)]:2763574,a,1.6)}r.side===this.me?(this.trauma=Math.min(1,this.trauma+.85),this.hurt=1):this.shake(.5,o[0],o[2])}else if(r.kind==="captured"){let o=t.structures.find(a=>a.id===r.structureId);if(o){let a=je(o.x),c=je(o.y);this.audio?.claim(r.side===this.me),this.inView(a,c,4)&&(this.glow.emit(a,.4,c,{life:.9,s0:1,s1:7,color:as[this.col(r.side)],alpha:.8}),this.glow.emit(a,2.95,c,{life:.8,s0:1,s1:3.5,color:od,alpha:.9}))}}else if(r.kind==="hqHit"&&this.fxTime-(this.lastHqSpark[r.side]??0)>.14){this.lastHqSpark[r.side]=this.fxTime;let o=t.structures.find(a=>a.kind==="hq"&&a.side===r.side);if(o){let a=je(o.x)+(Math.random()-.5)*2,c=je(o.y)+(Math.random()-.5)*1.4;this.inView(a,c)&&(this.glow.emit(a,1.1+Math.random()*.4,c,{life:.3,s0:.4,s1:1.2,color:16751162}),this.smoke.emit(a,1.3,c,{vx:.2,vy:1,life:1.2,s0:.4,s1:1.3,color:2762800,alpha:.7,delay:.05}))}}else r.kind==="hqHit"&&r.side===this.me&&this.audio?.alert();t.crafts.forEach((r,o)=>{let a=r.respawn>0?"down":r.mode,c=this.craftPos[o]??[0,0,0];a!==this.craftMode[o]&&a!=="down"&&this.craftMode[o]!=="down"&&this.inView(c[0],c[2])&&this.dustRing(c[0],c[2],12,2.4),this.craftMode[o]=a;let l=this.carrying[o],h=r.carrying===null&&l!==null&&l!==void 0&&a!=="down";o===this.me&&(r.carrying!==null&&l===null?this.audio?.pickup():h&&this.audio?.drop()),h&&this.inView(c[0],c[2])&&this.dustRing(c[0],c[2],9,1.8),this.carrying[o]=r.carrying,r.respawn===0&&r.hp<(this.craftHp[o]??0)&&(this.craftHit[o]=this.fxTime,this.inView(c[0],c[2])&&this.sparks.burst(c[0],c[1],c[2],this.n(5),4,2.5,16765056,this.ground(c[0],c[2])+.03,.35),o===this.me&&(this.trauma=Math.min(1,this.trauma+.2),this.hurt=Math.min(1,this.hurt+.55))),this.craftHp[o]=r.respawn>0?Be.hp:r.hp})}aimedAtCraft(e,t){let n=e.state.crafts[t.side],s=e.state.crafts[t.side===0?1:0];if(n.mode!=="fly"||s.respawn>0||s.mode!=="fly")return!1;let r=s.x-t.x,o=s.y-t.y,a=Math.hypot(r,o),c=Math.hypot(t.dx,t.dy);return a>9e3||c===0?!1:a<1200||(r*t.dx+o*t.dy)/(a*c)>.9}flakBurst(e,t,n,s,r,o){let a=this.glow;a.emit(e,t+.1,n,{life:.12,s0:.9,s1:.3,color:16767120});let c=.05;a.emit(s,r,o,{life:.35,s0:1,s1:3.4,color:16752704,alpha:.95,delay:c}),a.emit(s,r,o,{life:.12,s0:1.3,s1:.5,color:16777215,delay:c});for(let h=0;h<8;h++){let u=Math.random()*Math.PI*2,d=2+Math.random()*2.5;a.emit(s,r,o,{vx:Math.cos(u)*d,vy:(Math.random()-.3)*3,vz:Math.sin(u)*d,life:.3+Math.random()*.2,s0:.16,s1:.05,color:16765562,grav:6,delay:c})}let l=this.n(4);for(let h=1;h<=l;h++){let u=h/(l+1);this.smoke.emit(e+(s-e)*u,t+(r-t)*u,n+(o-n)*u,{vy:.25,life:.6+u*.3,s0:.12,s1:.45,color:9078164,alpha:.4,delay:u*c})}for(let h=0;h<this.n(3);h++)this.smoke.emit(s+(Math.random()-.5)*.5,r+(Math.random()-.5)*.3,o+(Math.random()-.5)*.5,{vx:.2,vy:.15,life:1.1+Math.random()*.5,s0:.6,s1:1.7,color:h?2499628:3815234,alpha:.8,delay:c+h*.03,spin:(Math.random()-.5)*2,drag:1.5});this.audio?.flak(this.vol(s,o)*.9)}emitTrail(e,t,n,s,r,o,a){if(this.fxTime-(this.lastDust.get(e)??-1e9)<o)return;this.lastDust.set(e,this.fxTime);let c=Math.cos(r),l=-Math.sin(r);this.smoke.emit(t-c*.4+(Math.random()-.5)*.2,n+.1,s-l*.4+(Math.random()-.5)*.2,{vx:-c*.3,vy:.35,vz:-l*.3,life:.8,s0:.25*a,s1:.9*a,color:11709628,alpha:.5,spin:1})}frame(e,t,n,s){let{state:r}=e;this.time+=s,this.fxTime+=s;let o=this.time;this.terrain.update(o);let a=r.crafts[this.me],c=r.structures.find(m=>m.kind==="hq"&&m.side===this.me),l,h;a.respawn>0?(l=je(c?.x??0),h=je(c?.y??0)):(t.get(nr(this.me),a.x,a.y,n,this.v2),l=this.v2.x,h=this.v2.z);let u=this.terrain.field;if(l=Math.max(10,Math.min(u.W-10,l)),h=this.flip?Math.max(3,Math.min(u.H-6,h)):Math.max(6,Math.min(u.H-3,h)),this.snap)this.target.set(l,0,h),this.snap=!1;else{let m=1-Math.exp(-s*7);this.target.x+=(l-this.target.x)*m,this.target.z+=(h-this.target.z)*m}let d=this.camera,f=this.flip?-1:1;if(d.position.set(this.target.x,s0*Math.sin(i0),this.target.z+f*s0*Math.cos(i0)),d.lookAt(this.target),this.updateBounds(),this.sun.position.set(this.target.x+f*this.sunOffset.x,this.target.y+this.sunOffset.y,this.target.z+f*this.sunOffset.z),this.sun.target.position.set(this.target.x,0,this.target.z-f*3),this.sun.target.updateMatrixWorld(),this.trauma=Math.max(0,this.trauma-s*1.5),this.hurt=Math.max(0,this.hurt-s*2.2),this.trauma>0){let m=this.trauma*this.trauma*.55,x=this.fxTime,g=m*(Math.sin(x*53.1)*.6+Math.sin(x*21.7+1.3)*.4),p=m*.5*(Math.sin(x*47.3+2.1)*.6+Math.sin(x*17.9)*.4),M=m*(Math.sin(x*41.9+.7)*.6+Math.sin(x*25.3+2.9)*.4);d.position.x+=g,d.position.y+=p,d.position.z+=M,this.camAt.copy(this.target),this.camAt.x+=g*.8,this.camAt.z+=M*.8,d.lookAt(this.camAt)}this.flashLevel*=Math.exp(-s*9),this.flash.intensity=this.flashLevel,this.renderStructures(e,o),this.renderUnits(e,t,n,o),this.renderShots(e,n),r.crafts.forEach((m,x)=>this.renderCraft(e,t,x,n,s,o)),this.debris.update(s),this.glow.update(s),this.smoke.update(s),this.sparks.update(s,this.beams),this.beams.flush(),this.bars.flush()}renderStructures(e,t){for(let n of e.state.structures){let s=je(n.x),r=je(n.y),o=this.structs.get(n.id);if(!o){if(n.kind==="hq"){let l=e0(this.col(n.side??0));l.group.position.set(s,0,r),this.flip&&(l.group.rotation.y=Math.PI),o={kind:"hq",side:n.side,hq:l,group:l.group}}else{let l=t0();l.group.position.set(s,0,r),this.flip&&(l.group.rotation.y=Math.PI),o={kind:"rig",side:null,rig:l,group:l.group},l.setSide(n.side===null?null:this.col(n.side)),o.side=n.side}this.scene.add(o.group),this.structs.set(n.id,o)}let a=this.inView(s,r,4);if(o.group.visible=a,!a)continue;let c=.5+.5*Math.sin(t*3+n.id);if(o.hq){let l=this.col(n.side??0),h=o.hq.beacon;o.hq.update(t),this.glow.draw(s+h.x,h.y,r+h.z,.6+.3*c,oo[l],.7),this.glow.draw(s+h.x,h.y,r+h.z,.22,16777215,1);let u=Math.max(0,n.hp)/Qs;this.bars.bar(s,3.5,r,2.2,u,u>.3?6479994:16738890)}else if(o.rig){o.side!==n.side&&(o.rig.setSide(n.side===null?null:this.col(n.side)),o.side=n.side);let l=o.rig;l.update(t+n.id*.37),l.crystal.rotation.y=t*1.2+n.id,l.crystal.position.y=2.95+Math.sin(t*2+n.id)*.06,this.glow.draw(s,l.crystal.position.y,r,1+.4*c,od,.75),l.halo.opacity=.65+.3*c;for(let h of[0,1]){let u=l.pips[this.col(h)]??[];for(let d=0;d<u.length;d++){let f=u[d];f&&(f.visible=d<n.capture[h])}}}}}renderUnits(e,t,n,s){let r={drone:0,scout:0,crawler:0,flak:0},o={crawler:0,flak:0},a=0,c=e.state.crafts[this.me],l=c?Qr(e.state,c):null;this.pickRing.visible=!1,this.pickKey.visible=!1;for(let h of e.state.units){if(h.state==="carried")continue;let u=t.get(h.id,h.x,h.y,n,this.v2),d=u.x,f=u.z;if(!this.inView(d,f,1))continue;let m=t.delta(h.id,this.d2),x=Math.abs(m.x)+Math.abs(m.z)>.004,g=this.face.get(h.id);if(x){let R=Math.atan2(-m.z,m.x);g=g===void 0?R:g+c0(g,R)*.25,this.face.set(h.id,g)}g===void 0&&(g=h.side===0?0:Math.PI);let p=this.ground(d,f),M=p+this.geos.hover[h.type];h.type==="drone"&&(M+=Math.sin(s*5+h.id)*.05);let v=this.body[h.type],y=r[h.type]++;if(y>=v.instanceMatrix.count)continue;let I=this.hitAt.get(h.id),E=I===void 0?0:Math.max(0,1-(this.fxTime-I)/a0);l0(v)[y]=E,this.q.setFromAxisAngle(this.up,g),this.pos.set(d,M,f);let A=kc*(h.state==="waiting"?.92+.05*Math.sin(s*4):1);if(this.sc.set(A,A,A),this.m4.compose(this.pos,this.q,this.sc),v.setMatrixAt(y,this.m4),h0(v)[y]=this.col(h.side),h.type==="crawler"||h.type==="flak"){let R=this.tops[h.type],b=o[h.type]++;this.q.setFromAxisAngle(this.up,this.aim.get(h.id)??g),this.pos.set(d,M+this.geos.topY[h.type]*A,f),this.sc.set(A,A,A),this.m4.compose(this.pos,this.q,this.sc),R.setMatrixAt(b,this.m4),h0(R)[b]=this.col(h.side),l0(R)[b]=E}if(x&&h.type!=="drone"&&this.emitTrail(h.id,d,p,f,g,h.type==="scout"?.07:.12,h.type==="scout"?.8:1.1),h===l){let R=.5+.5*Math.sin(s*6);this.pickRing.visible=!0,this.pickRing.position.set(d,p+.08,f),this.pickRing.scale.setScalar(1.1-.2*R),this.pickRing.rotation.y=s*.8,this.pickRing.material.opacity=.55+.45*R,this.pickKey.visible=!0,this.pickKey.position.set(d,M+1.55+.12*Math.sin(s*4),f)}if(h.state==="waiting"&&h.side===this.me&&a<160){this.pos.set(d,p+.06,f);let R=1.3+.15*Math.sin(s*5);this.sc.set(R,1,R),this.q.identity(),this.m4.compose(this.pos,this.q,this.sc),this.marks.setMatrixAt(a,this.m4),this.markColor.setHex(as[0]).multiplyScalar(.7+.3*Math.sin(s*5)),this.marks.setColorAt(a++,this.markColor)}if(h.state==="active"&&h.power<=0&&a<160&&(this.pos.set(d,p+.06,f),this.sc.set(1.2,1,1.2),this.q.identity(),this.m4.compose(this.pos,this.q,this.sc),this.marks.setMatrixAt(a,this.m4),this.markColor.setRGB(.5,.5,.5),this.marks.setColorAt(a++,this.markColor)),h.state==="active"&&h.hp<Mt[h.type].hp){let R=h.hp/Mt[h.type].hp;this.bars.bar(d,M+(h.type==="drone"?.7:1.35),f,.8,R,R>.35?6479994:16738890)}}for(let h of w1)Nc(this.body[h],r[h]);Nc(this.tops.crawler,o.crawler),Nc(this.tops.flak,o.flak),Nc(this.marks,a)}renderShots(e,t){let n=this.fxTime,s=0;for(let r of this.shots){let o=n-r.born;if(o>(r.flak?.22:.17)||(this.shots[s++]=r,!this.inView(r.x1,r.z1,4)&&!this.inView(r.x2,r.z2,4)))continue;let a=1-o/(r.flak?.22:.17);if(r.flak){let c=Math.min(1,o/.05),l=Math.min(.85,Math.max(0,c-.6)+o*2.5),h=(u,d,f)=>u+(d-u)*f;this.beams.add(h(r.x1,r.x2,l),h(r.y1,r.y2,l),h(r.z1,r.z2,l),h(r.x1,r.x2,c),h(r.y1,r.y2,c),h(r.z1,r.z2,c),.2,16767120,a)}else this.beams.add(r.x1,r.y1,r.z1,r.x2,r.y2,r.z2,.16,this.col(r.side)===0?4888319:16730682,a)}this.shots.length=s;for(let r of e.state.bullets){let o=je(r.x+r.dx*t),a=je(r.y+r.dy*t);if(!this.inView(o,a))continue;let c=this.bulletsSeen.get(r)?.y??1,l=o-je(r.dx)*.9,h=a-je(r.dy)*.9;this.beams.add(l,c+.05,h,o,c,a,.14,16758858,.9),this.glow.draw(o,c,a,.6,16764762,.9)}}renderCraft(e,t,n,s,r,o){let a=e.state.crafts[n],c=this.crafts[n];if(!a||!c)return;if(a.respawn>0){c.group.visible=!1,this.craftAlt[n]=cs,n===this.me&&this.audio?.engine("off",0,!1);return}let l=t.get(nr(n),a.x,a.y,s,this.v2),h=l.x,u=l.z,d=Math.max(0,1-(this.fxTime-(this.craftHit[n]??-9))/a0);c.material.emissive.setRGB(d*(.7+d*.4),d*d*.8,d*d*.75);let f=t.delta(nr(n),this.d2),m=Math.hypot(f.x,f.z)/je(Be.flySpeed),g=(n===this.me?this.playerAimYaw:null)??Math.atan2(-a.fy,a.fx),p=this.craftYaw[n]??0,M=c0(p,g),v=p+M*Math.min(1,r*12);this.craftYaw[n]=v;let y=a.mode==="fly"?cs:0,I=this.craftAlt[n]??cs,E=I+(y-I)*Math.min(1,r*5);this.craftAlt[n]=E;let A=this.ground(h,u),b=(a.mode==="fly"?Math.max(A,0):A)+E;if(this.craftPos[n]=[h,b+.2,u],n===this.me&&this.audio?.engine(a.mode,Math.min(1,m),a.carrying!==null),!this.inView(h,u,4)){c.group.visible=!1;return}c.group.visible=!0,c.group.position.set(h,b,u);let _=E>.8;c.dart.visible=_,c.walker.visible=!_;let D=Math.cos(v),F=-Math.sin(v);if(_){let O=Math.sin(o*2.4+n)*.08;c.dart.position.y=O;let J=this.craftBank[n]??0,G=J+(Math.max(-.5,Math.min(.5,-M*2))-J)*Math.min(1,r*6);this.craftBank[n]=G,c.dart.rotation.set(G,v,m>.2?-.08:0,"YXZ");let te=m>.2,W=h-D*r0,ae=u-F*r0,ue=b+O,be=te?1.4+Math.random()*.3:.55+Math.random()*.15,re=this.col(n)===0?7325951:16747114;for(let Se of[-o0,o0]){let H=-F*Se,K=D*Se;this.beams.add(W+H,ue,ae+K,W+H-D*be,ue,ae+K-F*be,.22,re,.95),this.glow.draw(W+H,ue,ae+K,.75,re,.9)}te&&this.emitTrailGlow(n,W-D*.6,ue,ae-F*.6,re),this.damageSmoke(n,a.hp/Be.hp,W,ue+.1,ae)}else{let O=m>.05;c.walker.rotation.y=v,c.legs.forEach((J,G)=>{let te=G===0||G===3?0:Math.PI;J.rotation.z=O?Math.sin(o*11+te)*.45:0}),c.walker.position.y=O?Math.abs(Math.sin(o*11))*.05:0,c.walker.position.y+=Math.max(0,E),O&&this.emitTrail(-10-n,h,A,u,v,.12,1.1)}let N=a.carrying===null?void 0:e.state.units.find(O=>O.id===a.carrying);if(c.cable.visible=!!N&&_,c.carry.visible=!!N&&_,N&&_){c.cable.position.set(0,-ad/2-.1,0),c.cable.scale.set(1,ad-.15,1),c.carry.position.set(0,-ad-.45,0),c.carry.rotation.y=v,c.hook.position.y=.47;for(let O of c.carry.children)O.visible=O.name===N.type||O===c.hook}}damageSmoke(e,t,n,s,r){if(t>=.5)return;let o=-30-e,a=(.03+t*.12)/Math.max(.35,this.fxScale);if(this.fxTime-(this.lastDust.get(o)??-1e9)<a)return;this.lastDust.set(o,this.fxTime);let c=t<.25;this.smoke.emit(n+(Math.random()-.5)*.2,s,r+(Math.random()-.5)*.2,{vx:.15,vy:.6,life:1.1+Math.random()*.5,s0:.25,s1:c?1.2:.9,color:c?1907746:4867922,alpha:c?.8:.6,spin:(Math.random()-.5)*2,drag:.6}),c&&Math.random()<.5&&this.glow.emit(n,s,r,{vy:.5,life:.3,s0:.35,s1:.1,color:16742948,alpha:.9})}emitTrailGlow(e,t,n,s,r){let o=-20-e;this.fxTime-(this.lastDust.get(o)??-1e9)<.03||(this.lastDust.set(o,this.fxTime),this.glow.emit(t,n,s,{life:.3,s0:.45,s1:.1,color:r,alpha:.7}))}},A1=[[-1,-1],[1,-1],[1,1],[-1,1]];function c0(i,e){let t=e-i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function C1(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t&&(t.fillStyle="rgba(6,8,14,0.9)",t.beginPath(),t.roundRect(6,10,116,112,24),t.fill(),t.fillStyle="#ffd23f",t.beginPath(),t.roundRect(14,14,100,96,18),t.fill(),t.fillStyle="#fff2b0",t.fillRect(28,20,72,6),t.fillStyle="#14161c",t.font="bold 74px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,64,66));let n=new _n(e);return n.colorSpace=mt,n}function R1(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");if(t){let r=t.createRadialGradient(128,128,0,128,128,128);r.addColorStop(.55,"rgba(255,255,255,0)"),r.addColorStop(.72,"rgba(255,255,255,0.35)"),r.addColorStop(.76,"rgba(255,255,255,1)"),r.addColorStop(.82,"rgba(255,255,255,1)"),r.addColorStop(.86,"rgba(255,255,255,0.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,256,256),t.fillStyle="rgba(255,255,255,1)";for(let o=0;o<4;o++)t.save(),t.translate(128,128),t.rotate(o*Math.PI/2),t.beginPath(),t.moveTo(0,-128*.56),t.lineTo(-14,-128*.7),t.lineTo(14,-128*.7),t.closePath(),t.fill(),t.restore()}let n=new _n(e);return n.colorSpace=mt,n}var u0=new Map;function l0(i){return i.geometry.getAttribute("aFlash").array}function h0(i){return i.geometry.getAttribute("iSide").array}function Nc(i,e){i.count=e;let t=u0.get(i);t&&(t.count=e);for(let n of["aFlash","iSide"]){let s=i.geometry.getAttribute(n);s&&(s.clearUpdateRanges(),s.addUpdateRange(0,Math.max(1,e)),s.needsUpdate=!0)}i.instanceMatrix.clearUpdateRanges(),i.instanceMatrix.addUpdateRange(0,Math.max(1,e)*16),i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.clearUpdateRanges(),i.instanceColor.addUpdateRange(0,Math.max(1,e)*3),i.instanceColor.needsUpdate=!0)}function d0(i,e,t=160,n=112){let s=t*2,r=n*2,o=new qn,a=new Di(13687039,4208712,1.4),c=new Li(16777215,2.6);c.position.set(-2,4,3),o.add(a,c),a.layers.enableAll(),c.layers.enableAll();let l=new At(30,s/r,.1,50);l.layers.set(_t.PIXEL);let h=new Et(s,r,{colorSpace:mt}),u=new Uint8Array(s*r*4),d=document.createElement("canvas");d.width=s,d.height=r;let f=d.getContext("2d"),m=document.createElement("canvas");m.width=t,m.height=n;let x=m.getContext("2d"),g={},p=i.getRenderTarget(),M=i.getClearColor(new me),v=i.getClearAlpha();i.setClearColor(0,0);for(let y of fn){let I=Qm(e,y,0);I.rotation.y=.65,o.add(I);let E=y==="drone"?.95:1.55,A=y==="drone"?0:.25;if(l.position.set(E*1.6,A+E*1.25,E*2.2),l.lookAt(0,A,0),i.setRenderTarget(h),i.clear(),i.render(o,l),i.readRenderTargetPixels(h,0,0,s,r,u),o.remove(I),f&&x){let R=f.createImageData(s,r);for(let b=0;b<r;b++)R.data.set(u.subarray((r-1-b)*s*4,(r-b)*s*4),b*s*4);f.putImageData(R,0,0),x.clearRect(0,0,t,n),x.drawImage(d,0,0,t,n),g[y]=m.toDataURL()}else g[y]=""}return i.setRenderTarget(p),i.setClearColor(M,v),h.dispose(),g}var Yt=16,Fc=.5,cd=-.2;function Bc(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function Hc(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),c=Bc(t,n),l=Bc(t+1,n),h=Bc(t,n+1),u=Bc(t+1,n+1);return c+(l-c)*o+(h-c)*a+(c-l-h+u)*o*a}function hd(i){let e=i%2147483647||1;return()=>(e=e*16807%2147483647)/2147483647}function f0(i,e,t){let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function p0(i,e){let t=new Uint8Array(i.w*i.h),n=[];for(let s=0;s<i.tiles.length;s++){if(t[s]||i.tiles[s]!==e)continue;let r=[],o=[s];for(t[s]=1;o.length;){let a=o.pop()??0,c=a%i.w,l=(a-c)/i.w;r.push([c,l]);for(let[h,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=c+h,f=l+u;if(d<0||f<0||d>=i.w||f>=i.h)continue;let m=f*i.w+d;!t[m]&&i.tiles[m]===e&&(t[m]=1,o.push(m))}}n.push(r)}return n}function P1(i){let e=[],t=[];for(let n=0;n<i.w;n++){let s=-1,r=-1;for(let o=0;o<i.h;o++)i.tiles[o*i.w+n]===3&&(s<0&&(s=o),r=o);s<0?(t.length&&e.push(t),t=[]):t.push({x:n,top:s,bot:r})}return t.length&&e.push(t),e.map(n=>{let s=n.length,r=0,o=0,a=0,c=0,l=0;for(let p of n){let M=p.x+.5,v=(p.top+p.bot+1)/2;r+=M,o+=v,a+=M*M,c+=M*v,l+=p.bot+1-p.top}let h=s*a-r*r,u=s>1&&h!==0?(s*c-r*o)/h:0,d=(o-u*r)/s,f=n[0],m=n[s-1],x=(f?.x??0)===0?-Yt-2:(f?.x??0)+.15,g=(m?.x??0)===i.w-1?i.w+Yt+2:(m?.x??0)+.85;return{x0:x,x1:g,a:d,b:u,half:l/s/2*.82}})}var ld=class{constructor(e){this.map=e;this.W=e.w,this.H=e.h;for(let t of p0(e,1)){let n=0,s=0;for(let[r,o]of t)n+=r+.5,s+=o+.5;this.craters.push({x:n/t.length,z:s/t.length,r:Math.sqrt(t.length/Math.PI)+.25})}for(let t of p0(e,2)){let n=1/0,s=-1/0,r=1/0,o=-1/0;for(let[h,u]of t)n=Math.min(n,h),s=Math.max(s,h),r=Math.min(r,u),o=Math.max(o,u);let a=s-n>=o-r,c=(r+o)/2+.5,l=(n+s)/2+.5;this.ridges.push(a?{ax:n+.3,az:c,bx:s+.7,bz:c}:{ax:l,az:r+.3,bx:l,bz:o+.7})}this.lava=P1(e),e.hq.forEach(([t,n])=>this.pads.push({x:t+.5,z:n+.5,r:2.4}));for(let[t,n]of e.rigs)this.pads.push({x:t+.5,z:n+.5,r:1.6});this.gw=Math.round((this.W+2*Yt)*4)+1,this.gh=Math.round((this.H+2*Yt)*4)+1,this.grid=new Float32Array(this.gw*this.gh);for(let t=0;t<this.gh;t++)for(let n=0;n<this.gw;n++)this.grid[t*this.gw+n]=this.raw(n/4-Yt,t/4-Yt)}craters=[];ridges=[];lava;pads=[];W;H;grid;gw;gh;outside(e,t){let n=Math.max(-e,e-this.W,0),s=Math.max(-t,t-this.H,0);return Math.hypot(n,s)}lavaDist(e,t){let n=1/0;for(let s of this.lava){let r=Math.max(s.x0,Math.min(s.x1,e)),o=1/Math.sqrt(1+s.b*s.b),a=Math.abs(t-(s.a+s.b*e))*o,c=Math.abs(e-r)/o,l=Math.hypot(a,c)-s.half;l<n&&(n=l)}return n}ridgeAmount(e,t){let n=0;for(let s of this.ridges){let r=s.bx-s.ax,o=s.bz-s.az,a=r*r+o*o,c=Math.max(0,Math.min(1,((e-s.ax)*r+(t-s.az)*o)/a)),l=Math.hypot(e-(s.ax+r*c),t-(s.az+o*c)),h=.95;if(l<h){let u=c*Math.sqrt(a),d=1.25+.45*Hc(u*.9+s.ax,s.az);n=Math.max(n,d*(1-l/h))}}return n}craterAt(e,t){let n=0;for(let s of this.craters){let r=Math.hypot(e-s.x,t-s.z);r<s.r&&(n=Math.max(n,1-r/s.r))}return n}raw(e,t){let n=.28*Hc(e*.3+11,t*.3+7)+.12*Hc(e*1.2,t*1.2)-.18,s=this.outside(e,t);s>0&&(n+=s*.2+s*.16*Hc(e*.22+3,t*.22)+Math.max(0,s-6)*.25);for(let o of this.craters){let a=Math.hypot(e-o.x,t-o.z);if(a>o.r*2+1)continue;let c=.9+.35*o.r;a<o.r&&(n-=c*(1-a/o.r*(a/o.r)));let l=(a-o.r)/(.28*o.r+.35);n+=(.4+.12*o.r)*Math.exp(-l*l)}n+=this.ridgeAmount(e,t);for(let o of this.pads){let a=Math.hypot(e-o.x,t-o.z);if(a<o.r+.8){let c=f0(o.r+.8,o.r,a);n=n*(1-c)}}let r=this.lavaDist(e,t);if(r<.7){let o=f0(.7,-.1,r);n=n*(1-o)-.45*o}return n}height(e,t){let n=Math.max(0,Math.min(this.gw-1.001,(e+Yt)*4)),s=Math.max(0,Math.min(this.gh-1.001,(t+Yt)*4)),r=Math.floor(n),o=Math.floor(s),a=n-r,c=s-o,l=this.grid,h=l[o*this.gw+r]??0,u=l[o*this.gw+r+1]??0,d=l[(o+1)*this.gw+r]??0,f=l[(o+1)*this.gw+r+1]??0;return h+(u-h)*a+(d-h)*c+(h-u-d+f)*a*c}ground(e,t){return Math.max(this.height(e,t),cd)}};function I1(){return new dt({uniforms:$n.merge([de.fog,{uTime:{value:0}}]),fog:!0,vertexShader:`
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
      }`})}function m0(i){let e=new ld(i),t=hd(4711),n=-Yt,s=-Yt,r=Math.round((e.W+2*Yt)/Fc),o=Math.round((e.H+2*Yt)/Fc),a=new Float32Array((r+1)*(o+1)),c=new Float32Array((r+1)*(o+1)),l=new Float32Array((r+1)*(o+1));for(let re=0;re<=o;re++)for(let Se=0;Se<=r;Se++){let H=re*(r+1)+Se,K=n+Se*Fc,he=s+re*Fc;if(!(Se===0||re===0||Se===r||re===o)){let ke=e.outside(K,he)>0?.2:.11;K+=(t()-.5)*ke,he+=(t()-.5)*ke}a[H]=K,c[H]=he,l[H]=e.raw(K,he)}let h=r*o*2,u=new Float32Array(h*9),d=new Float32Array(h*9),f=new Float32Array(h*3),m=0,x=0,g=new me(6249577),p=new me(9275797),M=new me(4078662),v=new me(5913910),y=new me,I=(re,Se,H)=>{let K=a[re]??0,he=c[re]??0,ie=a[Se]??0,Re=c[Se]??0,ke=a[H]??0,Ne=c[H]??0,Ge=(K+ie+ke)/3,q=(he+Re+Ne)/3,se=.9+t()*.16;y.copy(g);let P=e.ridgeAmount(Ge,q);P>.15&&y.lerp(p,Math.min(1,P));let Te=e.craterAt(Ge,q);Te>0&&y.lerp(M,Math.min(1,Te*1.6));let ne=e.lavaDist(Ge,q);ne<1.8&&y.lerp(v,Math.max(0,1-ne/1.8)*.8);let _e=e.outside(Ge,q),le=_e>0?1-.45*Math.min(1,_e/8):1;y.multiplyScalar(se*le);for(let Ue of[re,Se,H]){u[m]=a[Ue]??0,u[m+1]=l[Ue]??0,u[m+2]=c[Ue]??0,d[m]=y.r,d[m+1]=y.g,d[m+2]=y.b,m+=3;let ye=e.lavaDist(a[Ue]??0,c[Ue]??0);f[x++]=ye<0?.6:Math.pow(Math.max(0,1-ye/1.3),2)*.45}};for(let re=0;re<o;re++)for(let Se=0;Se<r;Se++){let H=re*(r+1)+Se,K=H+1,he=H+r+1,ie=he+1;(Se+re)%2?(I(H,he,K),I(K,he,ie)):(I(H,he,ie),I(H,ie,K))}let E=new lt;E.setAttribute("position",new ct(u,3)),E.setAttribute("color",new ct(d,3)),E.setAttribute("glow",new ct(f,1)),E.computeVertexNormals();let A={value:1},R=new Ut({vertexColors:!0,flatShading:!0,roughness:.95,metalness:0});R.onBeforeCompile=re=>{re.uniforms.uGlow=A,re.vertexShader=re.vertexShader.replace("#include <common>",`#include <common>
attribute float glow;
varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = glow;`),re.fragmentShader=re.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;
uniform float uGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.28, 0.05) * vGlow * uGlow;`)};let b=new Ke(E,R);b.receiveShadow=!0,b.castShadow=!0;let _=new Ct;_.add(b);let D=I1();D.uniforms.uBoost=ir;for(let re of e.lava){let Se=Math.max(2,Math.round((re.x1-re.x0)/.5)),H=1/Math.sqrt(1+re.b*re.b),K=-re.b*H,he=H,ie=re.half+.42,Re=new Float32Array((Se+1)*2*3),ke=new Float32Array((Se+1)*2*2),Ne=[];for(let q=0;q<=Se;q++){let se=re.x0+(re.x1-re.x0)*q/Se,P=re.a+re.b*se,Te=(se-re.x0)/H;Re.set([se-K*ie,cd,P-he*ie,se+K*ie,cd,P+he*ie],q*6),ke.set([Te,0,Te,1],q*4),q<Se&&Ne.push(q*2,q*2+1,q*2+2,q*2+1,q*2+3,q*2+2)}let Ge=new lt;Ge.setAttribute("position",new ct(Re,3)),Ge.setAttribute("uv",new ct(ke,2)),Ge.setIndex(Ne),_.add(new Ke(Ge,D))}let F=new Yn(1,0),N=new Ut({color:8025731,flatShading:!0,roughness:.9}),O=new Ln(F,N,520),J=new tt,G=new Xt,te=new on,W=new C,ae=new C,ue=0,be=(re,Se)=>e.pads.some(H=>Math.hypot(H.x-re,H.z-Se)<H.r+.8);for(let re=0;re<4e3&&ue<520;re++){let Se=-Yt+t()*(e.W+2*Yt),H=-Yt+t()*(e.H+2*Yt),K=e.outside(Se,H);if(K===0&&(i.tiles[Math.floor(H)*i.w+Math.floor(Se)]!==0||be(Se,H)||e.lavaDist(Se,H)<.8||ue>380))continue;let he=K>0?.15+t()*.45:t()<.85?.05+t()*.1:.14+t()*.12;te.set(t()*6,t()*6,t()*6),G.setFromEuler(te),W.set(he*(.8+t()*.5),he*(.6+t()*.4),he*(.8+t()*.5)),ae.set(Se,e.raw(Se,H)+he*.15,H),J.compose(ae,G,W),O.setMatrixAt(ue++,J)}return O.count=ue,O.castShadow=!0,O.receiveShadow=!0,_.add(O),{group:_,field:e,update(re){D.uniforms.uTime.value=re,A.value=.85+.15*Math.sin(re*1.7)}}}var rr=13*gt,g0=1.5*gt,zc=class{constructor(e,t){this.terrain=e;let n=document.createElement("canvas");n.width=4,n.height=256;let s=n.getContext("2d");if(s){let f=s.createLinearGradient(0,0,0,256);f.addColorStop(0,"#05060a"),f.addColorStop(.55,"#121119"),f.addColorStop(1,"#2a2632"),s.fillStyle=f,s.fillRect(0,0,4,256)}let r=new _n(n);r.colorSpace=mt,this.scene.background=r,this.scene.fog=new Ws(1841700,26,70),this.hemi=new Di(12108031,3156536,.8),this.sun=new Li(16770764,2.4),this.sun.position.set(-30,30,-40),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024);let o=this.sun.shadow.camera;o.left=-20,o.right=20,o.top=20,o.bottom=-20,o.far=120,this.sun.shadow.bias=-.001,this.sun.shadow.normalBias=.04,this.scene.add(this.hemi,this.sun,this.sun.target),Cc(this.hemi,this.sun);let a=hd(99),c=new Float32Array(900*3);for(let f=0;f<900;f++){let m=a()*Math.PI*2,x=.04+a()*1.2,g=300;c.set([Math.cos(m)*Math.cos(x)*g,Math.sin(x)*g,Math.sin(m)*Math.cos(x)*g],f*3)}let l=new lt;l.setAttribute("position",new ct(c,3));let h=new ba(l,new kr({color:16777215,size:1.6,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.85}));h.layers.set(_t.FX),this.scene.add(h),this.planet=new Ke(n0(),new Ut({color:11568234,flatShading:!0,roughness:.9,fog:!1})),this.planet.scale.setScalar(26),this.scene.add(this.planet);let u=new Pa(1,1,5,1),d=new Ut({color:3815492,flatShading:!0,roughness:1});for(let f=0;f<46;f++){let m=f/46*Math.PI*2+a()*.1,x=70+a()*25,g=new Ke(u,d),p=8+a()*16;g.scale.set(10+a()*12,p,10+a()*12),g.position.set(32+Math.cos(m)*x,p/2-2,24+Math.sin(m)*x),g.rotation.y=a()*6,this.scene.add(g)}this.craft=ao(0,t),this.scene.add(this.craft.group),this.glow=new rs(200,wc(),!0,32),this.glow.mesh.layers.set(_t.FX),this.scene.add(this.glow.mesh)}scene=new qn;camera=new At(42,16/9,.5,400);craft;glow;planet;time=0;mood="title";sun;hemi;attachTerrain(){this.scene.add(this.terrain.group)}resize(e,t){this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}frame(e){this.time+=e;let t=this.time;this.terrain.update(t);let n=t*.025+(this.mood==="title"?0:2.2),s=30+Math.cos(n)*18,r=30+Math.sin(n)*12,o=this.camera;o.position.set(s,6.5+Math.sin(t*.2)*.4,r);let a=s+Math.cos(n+2.2)*30,c=r+Math.sin(n+2.2)*30;o.lookAt(a,5.5,c);let l=new C(a-s,0,c-r).normalize(),h=new C(-l.z,0,l.x),u=l.clone().multiplyScalar(260).addScaledVector(h,70);this.planet.position.set(s+u.x,85,r+u.z),this.planet.rotation.y=t*.03,this.sun.position.set(s-30,30,r-40),this.sun.target.position.set(s+l.x*10,0,r+l.z*10),this.sun.target.updateMatrixWorld();let d=s+l.x*9+h.x*3.2,f=r+l.z*9+h.z*3.2,m=5.3+Math.sin(t*1.6)*.18,x=Math.atan2(-(h.z*.6+l.z*-.4),h.x*.6+l.x*-.4);this.craft.group.position.set(d,m,f),this.craft.dart.rotation.set(Math.sin(t*.9)*.08,x,-.05,"YXZ"),this.craft.group.visible=this.mood!=="lost";let g=Math.cos(x),p=-Math.sin(x);if(this.mood!=="lost"){for(let M of[-g0,g0]){let v=-p*M,y=g*M;this.glow.draw(d-g*rr+v,m,f-p*rr+y,.7,7325951,.9),this.glow.draw(d-g*(rr+.3)+v,m,f-p*(rr+.3)+y,.45,4033535,.7)}Math.random()<.6&&this.glow.emit(d-g*(rr+.35),m,f-p*(rr+.35),{vx:-g*2,vz:-p*2,life:.35,s0:.35,s1:.05,color:7325951,alpha:.6})}this.glow.update(e),this.hemi.color.setHex(this.mood==="lost"?16756896:12108031)}};var D1=1,Gc="p"+D1+"-333e1c6",Fi=1e6,L1=8192;function x0(i){if(i===void 0||!Number.isFinite(i))return 0;let e=Math.trunc(i);return e>Fi?Fi:e<-Fi?-Fi:e}function ud(i){let e=i.buy?fn.indexOf(i.buy)+1:0,t=i.order?ki.indexOf(i.order)+1:0,n=Math.sign(i.mx||0)+1|Math.sign(i.my||0)+1<<2|(i.toggleMode?16:0)|(i.fire?32:0)|(i.pickupDrop?64:0)|Math.max(0,e)<<7|Math.max(0,t)<<10,s=x0(i.aimX),r=x0(i.aimY);return s===0&&r===0?n:[n,s,r]}function Oi(i,e,t){return typeof i=="number"&&Number.isInteger(i)&&i>=e&&i<=t}function Wc(i){let e=i,t=0,n=0;if(Array.isArray(i)){if(i.length!==3||!Oi(i[1],-Fi,Fi)||!Oi(i[2],-Fi,Fi))return null;e=i[0],t=i[1],n=i[2]}if(!Oi(e,0,L1-1))return null;let s=e&3,r=e>>2&3,o=e>>7&7,a=e>>10&7;if(s>2||r>2||o>fn.length||a>ki.length)return null;let c={mx:s-1,my:r-1,toggleMode:(e&16)!==0,fire:(e&32)!==0,pickupDrop:(e&64)!==0,buy:o?fn[o-1]??null:null,order:a?ki[a-1]??null:null};return(t!==0||n!==0)&&(c.aimX=t,c.aimY=n),c}var lo=ud(is),dd=64,co=2**31-1;function Xc(i){let e=i;if(typeof i=="string"){if(i.length>8192)return null;try{e=JSON.parse(i)}catch{return null}}if(typeof e!="object"||e===null||Array.isArray(e))return null;let t=e;switch(t.t){case"hello":return typeof t.v!="string"||t.v.length>64||t.role!=="host"&&t.role!=="guest"?null:{t:"hello",v:t.v,role:t.role};case"start":return!Oi(t.seed,-co-1,co)||!Oi(t.delay,1,20)?null:{t:"start",seed:t.seed,delay:t.delay};case"full":return{t:"full"};case"i":{if(!Oi(t.a,0,co)||!Oi(t.s,1,co)||!Array.isArray(t.c)||t.c.length>dd)return null;for(let n of t.c)if(Wc(n)===null)return null;return{t:"i",a:t.a,s:t.s,c:t.c}}case"h":return!Oi(t.k,1,co)||typeof t.h!="string"||!/^[0-9a-f]{8}$/.test(t.h)?null:{t:"h",k:t.k,h:t.h};case"bye":return{t:"bye"};default:return null}}function ho(i,e){i(JSON.stringify(e))}var Vc="23456789ABCDEFGHJKMNPQRSTUVWXYZ";function y0(i=Math.random){let e="";for(let t=0;t<4;t++)e+=Vc[Math.floor(i()*Vc.length)%Vc.length];return"ORE-"+e}function fd(i){let e=i.trim().toUpperCase().replace(/^ORE-?/,"");if(e.length!==4)return null;for(let t of e)if(!Vc.includes(t))return null;return"ORE-"+e}function pd(i){let e=/(?:^#|&)room=([^&]+)/.exec(i);return e?.[1]?fd(decodeURIComponent(e[1])):null}function or(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}var qc=class{constructor(e,t){this.actions=t;this.root=document.createElement("div"),this.root.className="layer",this.root.innerHTML='<div class="vignette"></div><div class="menu lobby"></div>',this.body=this.root.querySelector(".lobby"),e.appendChild(this.root)}root;body;copied=!1;show(e){this.copied=!1;let t=this.body;switch(e.kind){case"menu":t.innerHTML=`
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
          <div class="room">${or(e.code)}</div>
          <div class="glass linkbox"><input class="link" readonly value="${or(e.link)}" aria-label="Invite link"><button class="btn primary" data-a="copy">Copy link</button></div>
          <div class="tagline wait">Send the link to a friend. Waiting for them to join<span class="dots"></span></div>
          <div class="btns"><button class="btn" data-a="back">Cancel &nbsp;(Esc)</button></div>
          <div class="note">You play from the bottom-left base. Keep this tab open.</div>`;break;case"joining":t.innerHTML=`
          <div class="lbl">Room</div>
          <div class="room">${or(e.code)}</div>
          <div class="tagline wait">Joining<span class="dots"></span></div>
          <div class="btns"><button class="btn" data-a="back">Cancel &nbsp;(Esc)</button></div>`;break;case"countdown":t.innerHTML=`
          <div class="tagline">Connected. Get ready!</div>
          <div class="count">${e.n}</div>
          <div class="note">Your team is blue on your screen. Esc opens the menu but doesn't pause online.</div>`;break;case"error":t.innerHTML=`
          <div class="logo small lost">${or(e.title.toUpperCase())}</div>
          <div class="glass errbox">${or(e.message)}</div>
          <div class="btns row">
            <button class="btn primary" data-a="back">Online menu &nbsp;(Enter)</button>
            <button class="btn" data-a="title">Title &nbsp;(Esc)</button>
          </div>`;break}let n=(o,a)=>{let c=t.querySelector(`[data-a="${o}"]`);c&&(c.onclick=a)};n("create",()=>this.actions.create()),n("join",()=>this.submitJoin()),n("back",()=>this.actions.back()),n("title",()=>this.actions.title()),n("copy",()=>this.copy());let s=this.codeInput();s&&s.addEventListener("keydown",o=>{o.stopPropagation(),o.key==="Enter"?this.submitJoin():o.key==="Escape"&&s.blur()});let r=t.querySelector(".link");r?.addEventListener("focus",()=>r.select())}codeInput(){return this.body.querySelector(".code")}submitJoin(){let e=this.codeInput();e&&this.actions.join(e.value)}badCode(){let e=this.codeInput();e&&(e.classList.add("bad"),e.focus())}copy(){let e=this.body.querySelector(".link"),t=this.body.querySelector('[data-a="copy"]');if(!e||!t)return;let n=()=>{this.copied=!0,t.textContent="Copied!"},s=()=>{e.focus(),e.select();try{document.execCommand("copy")?n():t.textContent="Press Ctrl/Cmd+C"}catch{t.textContent="Press Ctrl/Cmd+C"}};navigator.clipboard?.writeText?navigator.clipboard.writeText(e.value).then(n,s):s()}get linkCopied(){return this.copied}destroy(){this.root.remove()}},Yc=class{constructor(e,t){this.actions=t;this.root=document.createElement("div"),this.root.className="netov hidden",e.appendChild(this.root)}root;shown="";show(e,t=0,n=!1,s=""){let r=e+":"+(e==="wait"?Math.floor(t)+String(n):s);if(r===this.shown)return;if(this.shown=r,this.root.classList.toggle("hidden",e===""),this.root.classList.toggle("block",e==="desync"||e==="error"),e===""){this.root.innerHTML="";return}if(e==="wait"){let a=t>=60;this.root.innerHTML=`<div class="glass box">
        <b>${n?"CONNECTION LOST":"WAITING FOR OPPONENT"}<span class="dots"></span></b>
        <div>${n?"The link to the other player dropped.":"Their moves stopped arriving."} ${Math.floor(t)}s</div>
        ${a?'<div class="btns row"><button class="btn primary" data-a="claim">Claim the win</button><button class="btn" data-a="title">Leave</button></div>':'<div class="dim">You can claim the win after 60s.</div>'}
      </div>`}else e==="desync"?this.root.innerHTML=`<div class="glass box">
        <b>OUT OF SYNC</b>
        <div>The two games stopped matching, so the match can't go on. Sorry! Downloading the match log helps fix the bug.</div>
        <div class="btns row"><button class="btn primary" data-a="download">Download match log</button><button class="btn" data-a="title">Title</button></div>
      </div>`:this.root.innerHTML=`<div class="glass box">
        <b>CONNECTION PROBLEM</b>
        <div>${or(s)}</div>
        <div class="btns row"><button class="btn primary" data-a="download">Download match log</button><button class="btn" data-a="title">Title</button></div>
      </div>`;let o=(a,c)=>{let l=this.root.querySelector(`[data-a="${a}"]`);l&&(l.onclick=c)};o("claim",()=>this.actions.claim()),o("download",()=>this.actions.download()),o("title",()=>this.actions.title())}destroy(){this.root.remove()}};function v0(i){let{events:e,shots:t,...n}=i,s=JSON.stringify(n),r=2166136261;for(let o=0;o<s.length;o++)r^=s.charCodeAt(o),r=Math.imul(r,16777619);return(r>>>0).toString(16).padStart(8,"0")}var $c=1e3/20,md=3,U1=20,k1=25,N1=200,_0=400,Zc=class{constructor(e,t,n,s){this.world=e;this.side=t;this.transport=n;this.seed=s.seed,this.delay=s.delay??md,this.hashEvery=s.hashEvery??U1,this.onTick=s.onTick;for(let r=1;r<=this.delay;r++)this.local.set(r,lo),this.remote.set(r,lo);this.sentUpTo=this.delay,this.remoteUpTo=this.delay,this.peerAck=this.delay,n.onMessage=r=>this.receive(r),n.onClose=()=>{this.status==="running"&&(this.connectionLost=!0)}}delay;hashEvery;seed;status="running";error="";desyncTick=-1;connectionLost=!1;waitingMs=0;log=[];acc=0;clock=0;lastSend=-1e9;local=new Map;remote=new Map;sentUpTo;remoteUpTo;peerAck;myHashes=new Map;theirHashes=new Map;allMine={};allTheirs={};onTick;setOnTick(e){this.onTick=e}get tick(){return this.world.state.tick}get alpha(){return Math.min(1,this.acc/$c)}get running(){return this.status==="running"&&this.world.state.winner===null}advance(e,t){if(this.clock+=e,!this.running)return 0;this.acc+=Math.min(Math.max(0,e),1e3);let n=0,s=!1;for(;this.acc>=$c&&n<k1;){if(this.schedule(t),!this.ready()){s=!0;break}if(this.acc-=$c,this.stepOnce(),n++,!this.running)break}return s&&(this.acc=Math.min(this.acc,$c),n===0&&(this.waitingMs+=e),this.clock-this.lastSend>=N1&&this.flush()),n>0&&(this.waitingMs=0),n}ready(){let e=this.tick+1;return this.local.has(e)&&e<=this.remoteUpTo}schedule(e){let t=!1;for(;this.sentUpTo<this.tick+1+this.delay;)this.sentUpTo++,this.local.set(this.sentUpTo,ud(e(this.world))),t=!0;t&&this.flush()}flush(){let e=[],t=this.peerAck+1;for(let n=t;n<=this.sentUpTo&&e.length<dd;n++){let s=this.local.get(n);if(s===void 0)break;e.push(s)}this.send({t:"i",a:this.remoteUpTo,s:t,c:e}),this.lastSend=this.clock}send(e){try{ho(t=>this.transport.send(t),e)}catch{}}stepOnce(){let e=this.tick+1,t=this.local.get(e)??lo,n=this.remote.get(e)??lo,s=this.side===0?[t,n]:[n,t],r=Wc(s[0]),o=Wc(s[1]);if(!r||!o){this.fail("Bad input");return}if(hc(this.world,[r,o]),this.log.push(s),this.remote.delete(e),e<=this.peerAck&&this.local.delete(e),e%this.hashEvery===0){let a=v0(this.world.state);this.myHashes.set(e,a),this.allMine[e]=a,this.send({t:"h",k:e,h:a}),this.check(e)}this.onTick?.()}check(e){let t=this.myHashes.get(e),n=this.theirHashes.get(e);t===void 0||n===void 0||(this.myHashes.delete(e),this.theirHashes.delete(e),t!==n&&this.status==="running"&&(this.status="desync",this.desyncTick=e))}fail(e){this.status==="running"&&(this.status="error",this.error=e)}receive(e){if(this.status==="left"||this.status==="error")return;let t=Xc(e);if(!t){this.fail("Bad data from the other player");return}if(t.t==="i"){if(t.a>this.sentUpTo){this.fail("Bad acknowledgement from the other player");return}if(t.a>this.peerAck){this.peerAck=t.a;for(let n of this.local.keys())n<=this.peerAck&&n<=this.tick&&this.local.delete(n)}for(let n=0;n<t.c.length;n++){let s=t.s+n;if(s<=this.remoteUpTo)continue;if(s!==this.remoteUpTo+1)break;if(s>this.tick+_0){this.fail("The other player ran too far ahead");return}let r=t.c[n];if(r===void 0)break;this.remote.set(s,r),this.remoteUpTo=s}}else if(t.t==="h"){if(t.k>this.tick+_0)return;this.theirHashes.set(t.k,t.h),this.allTheirs[t.k]=t.h,this.check(t.k)}else t.t==="bye"&&this.status==="running"&&(this.status="left")}leave(){this.send({t:"bye"}),this.status==="running"&&(this.status="left"),this.transport.onClose=null,setTimeout(()=>this.transport.close(),300)}exportLog(){return{game:"orehawk",version:Gc,seed:this.seed,side:this.side,delay:this.delay,tick:this.tick,desyncTick:this.desyncTick,myHashes:{...this.allMine},theirHashes:{...this.allTheirs},inputs:this.log.slice()}}};var Jc=class{constructor(e,t,n,s={}){this.transport=e;this.role=t;this.cb=n;this.opts=s;this.version=s.version??Gc,e.onMessage=r=>this.receive(r)}gotHello=!1;done=!1;version;begin(){ho(e=>this.transport.send(e),{t:"hello",v:this.version,role:this.role})}finish(){this.done=!0,this.transport.onMessage=null}receive(e){if(this.done)return;let t=Xc(e);if(!t){this.finish(),this.cb.onError("protocol","Unexpected data from the other player");return}if(t.t==="full"){this.finish(),this.cb.onError("full","That room already has two players.");return}if(t.t==="hello"){if(t.role===this.role){this.finish(),this.cb.onError("protocol","Both players tried to "+(this.role==="host"?"host":"join"));return}if(t.v!==this.version){this.finish(),this.cb.onError("version","You have "+this.version+", the other player has "+t.v+".");return}if(this.gotHello=!0,this.role==="host"){let n=(this.opts.seed??1)|0,s=this.opts.delay??md;ho(r=>this.transport.send(r),{t:"start",seed:n,delay:s}),this.finish(),this.cb.onStart({seed:n,side:0,delay:s})}return}t.t==="start"&&this.role==="guest"&&this.gotHello&&(this.finish(),this.cb.onStart({seed:t.seed,side:1,delay:t.delay}))}};var O1=3;function F1(i){return location.origin+location.pathname+"#room="+i}function B1(i,e){return i==="version"?{kind:"error",title:"Different game versions",message:"You and the other player have different versions of Orehawk. Both reload the page, then try a new game. ("+e+")"}:i==="full"?{kind:"error",title:"Room full",message:e}:{kind:"error",title:"Connection problem",message:e}}var Kc=class{constructor(e,t,n){this.onChange=e;this.onMatch=t;this.connector=n}state={kind:"menu"};pending=null;transport=null;net=null;timer=null;code="";set(e){this.state=e,this.onChange(e)}create(){this.reset(),this.set({kind:"creating"}),this.pending=this.connector.host({onReady:e=>{this.code=e,this.set({kind:"hosting",code:e,link:F1(e)})},onGuest:e=>this.connected(e,"host"),onError:e=>this.set({kind:"error",title:"Couldn't create a game",message:e})})}join(e){this.reset(),this.code=e,this.set({kind:"joining",code:e}),this.pending=this.connector.join(e,{onOpen:t=>this.connected(t,"guest"),onError:t=>this.set({kind:"error",title:"Couldn't join "+e,message:t})})}connected(e,t){this.transport=e,e.onClose=()=>{this.state.kind!=="error"&&this.fail("The other player left","The connection closed before the match started.")};let n=(crypto.getRandomValues(new Uint32Array(1))[0]??Date.now())|0||1;new Jc(e,t,{onStart:r=>this.started(e,r),onError:(r,o)=>{this.set(B1(r,o)),this.dropTransport()}},{seed:n}).begin()}started(e,t){let n=new Zc(lc(t.seed),t.side,e,{seed:t.seed,delay:t.delay});this.net=n;let s=O1;this.set({kind:"countdown",n:s,code:this.code});let r=()=>{if(n.status==="left"||n.connectionLost){this.fail("The other player left","They left before the match started.");return}if(n.status!=="running"){this.fail("Connection problem",n.error||"Something went wrong starting the match.");return}if(s--,s>0){this.set({kind:"countdown",n:s,code:this.code}),this.timer=setTimeout(r,1e3);return}this.timer=null,this.net=null,this.transport=null,this.pending=null,this.onMatch(n)};this.timer=setTimeout(r,1e3)}fail(e,t){this.set({kind:"error",title:e,message:t}),this.dropTransport()}dropTransport(){this.timer&&clearTimeout(this.timer),this.timer=null;let e=this.transport;this.transport=null,this.net=null,e&&(e.onClose=null,e.close())}reset(){this.pending?.cancel(),this.pending=null,this.net&&this.net.leave(),this.net=null,this.dropTransport(),this.state={kind:"menu"}}};var gd=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return H1(e).buffer}};function H1(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function vd(i){return new xd(i).unpack()}function _d(i){let e=new yd,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var xd=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,s="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},yd=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new gd,this._textEncoder=new TextEncoder}};var M0=!0,S0=!0;function ar(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function Kn(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){uo("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function T0(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(M0=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function E0(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(S0=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function uo(){if(typeof window=="object"){if(M0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function cr(i,e){S0&&console.warn(i+" is deprecated, please use "+e+" instead.")}function w0(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(ar(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(ar(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(ar(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=ar(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function b0(i){return Object.prototype.toString.call(i)==="[object Object]"}function Md(i){return b0(i)?Object.keys(i).reduce(function(e,t){let n=b0(i[t]),s=n?Md(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function bd(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?bd(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{bd(i,i.get(s),t)})}))}function Sd(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&bd(i,a,s)})}),s}var el={};Eo(el,{fixNegotiationNeeded:()=>Rd,shimAddTrackRemoveTrack:()=>Cd,shimAddTrackRemoveTrackWithNative:()=>C0,shimGetSendersWithDtmf:()=>wd,shimGetUserMedia:()=>jc,shimMediaStream:()=>Td,shimOnTrack:()=>Ed,shimPeerConnection:()=>Qc,shimSenderReceiverGetStats:()=>Ad});var A0=uo;function jc(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(m=>m.kind==="videoinput");let f=d.find(m=>u.some(x=>m.label.toLowerCase().includes(x)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),A0("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return A0("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Td(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Ed(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Kn(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function wd(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Ad(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Sd(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Kn(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Sd(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function C0(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Cd(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return C0(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(x=>x===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[u.id];if(m)m.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new i.MediaStream([h]);this._streams[u.id]=x,this._reverseStreams[x.id]=u,this.addStream(x)}return this.getSenders().find(x=>x.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],m=l._streams[f.id];u=u.replace(new RegExp(m.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],m=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=i.RTCPeerConnection.prototype[l],u={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[m=>{let x=r(this,m);d[0].apply(null,[x])},m=>{d[1]&&d[1].apply(null,m)},arguments[2]]):h.apply(this,arguments).then(m=>r(this,m))}};i.RTCPeerConnection.prototype[l]=u[l]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(x=>h.track===x)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Qc(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function Rd(i,e){e.version>102||Kn(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var il={};Eo(il,{shimAddTransceiver:()=>Nd,shimCreateAnswer:()=>Bd,shimCreateOffer:()=>Fd,shimGetDisplayMedia:()=>R0,shimGetParameters:()=>Od,shimGetStats:()=>Id,shimGetUserMedia:()=>tl,shimOnTrack:()=>Pd,shimPeerConnection:()=>nl,shimRTCDataChannel:()=>kd,shimReceiverGetStats:()=>Ld,shimRemoveStream:()=>Ud,shimSenderGetStats:()=>Dd});function tl(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){cr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function R0(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Pd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function nl(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function Id(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function Dd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Ld(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Kn(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Ud(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){cr("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function kd(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function Nd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Od(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Fd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Bd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var sl={};Eo(sl,{shimAudioContext:()=>Yd,shimCallbacksAPI:()=>Vd,shimConstraints:()=>P0,shimCreateOfferLegacy:()=>qd,shimGetUserMedia:()=>Gd,shimLocalStreamsAPI:()=>Hd,shimRTCIceServerUrls:()=>Wd,shimRemoteStreamsAPI:()=>zd,shimTrackEventTransceiver:()=>Xd});function Hd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function zd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function Vd(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function Gd(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(P0(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}.bind(e))}function P0(i){return i&&i.video!==void 0?Object.assign({},i,{video:Md(i.video)}):i}function Wd(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(cr("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Xd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function qd(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Yd(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var Jd={};Eo(Jd,{removeExtmapAllowMixed:()=>al,shimAddIceCandidateNullOrEmpty:()=>go,shimConnectionState:()=>ol,shimMaxMessageSize:()=>po,shimParameterlessSetLocalDescription:()=>xo,shimRTCIceCandidate:()=>fo,shimRTCIceCandidateRelayProtocol:()=>rl,shimSendThrowTypeError:()=>mo});var lr=yf(Zd());function fo(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new e(n),r=lr.default.parseCandidate(n.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,Kn(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function rl(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Kn(i,"icecandidate",e=>{if(e.candidate){let t=lr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function po(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=lr.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=lr.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=lr.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=n(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function mo(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return t(r,this),r},Kn(i,"datachannel",s=>(t(s.channel,s.target),s))}function ol(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function al(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function go(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function xo(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var z1=yf(Zd());function I0({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=uo,n=w0(i),s={browserDetails:n,commonShim:Jd,extractVersion:ar,disableLog:T0,disableWarnings:E0,sdp:z1};switch(n.browser){case"chrome":if(!el||!Qc||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=el,go(i,n),xo(i,n),jc(i,n),Td(i,n),Qc(i,n),Ed(i,n),Cd(i,n),wd(i,n),Ad(i,n),Rd(i,n),fo(i,n),rl(i,n),ol(i,n),po(i,n),mo(i,n),al(i,n);break;case"firefox":if(!il||!nl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=il,go(i,n),xo(i,n),tl(i,n),nl(i,n),Id(i,n),Pd(i,n),Ud(i,n),Dd(i,n),Ld(i,n),kd(i,n),Nd(i,n),Od(i,n),Fd(i,n),Bd(i,n),fo(i,n),ol(i,n),po(i,n),mo(i,n);break;case"safari":if(!sl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=sl,go(i,n),xo(i,n),Wd(i,n),qd(i,n),Vd(i,n),Hd(i,n),zd(i,n),Xd(i,n),Gd(i,n),Yd(i,n),fo(i,n),rl(i,n),po(i,n),mo(i,n),al(i,n);break;default:t("Unsupported browser!");break}return s}var V1=I0({window:typeof window>"u"?void 0:window}),Kd=V1;function hs(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var ll=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function G1(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.byteLength;return t}var jd=Kd.default||Kd,yo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return jd.browserDetails.browser}getVersion(){return jd.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=jd.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},W1=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),L0=()=>Math.random().toString(36).slice(2),D0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Qd=class extends ll{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=D0,this.browser=yo.getBrowser(),this.browserVersion=yo.getVersion(),this.pack=_d,this.unpack=vd,this.supports=function(){let t={browser:yo.isBrowserSupported(),webRTC:yo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(D0),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!yo.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t}(),this.validateId=W1,this.randomToken=L0}},an=new Qd,X1="PeerJS: ";var ef=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[X1,...t];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Ae=new ef,cf={},q1=Object.prototype.hasOwnProperty,tn="~";function _o(){}Object.create&&(_o.prototype=Object.create(null),new _o().__proto__||(tn=!1));function Y1(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function U0(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new Y1(t,n||i,s),o=tn?tn+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function cl(i,e){--i._eventsCount===0?i._events=new _o:delete i._events[e]}function Zt(){this._events=new _o,this._eventsCount=0}Zt.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)q1.call(t,n)&&e.push(tn?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Zt.prototype.listeners=function(e){var t=tn?tn+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};Zt.prototype.listenerCount=function(e){var t=tn?tn+e:e,n=this._events[t];return n?n.fn?1:n.length:0};Zt.prototype.emit=function(e,t,n,s,r,o){var a=tn?tn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,s),!0;case 5:return c.fn.call(c.context,t,n,s,r),!0;case 6:return c.fn.call(c.context,t,n,s,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,n);break;case 4:c[u].fn.call(c[u].context,t,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};Zt.prototype.on=function(e,t,n){return U0(this,e,t,n,!1)};Zt.prototype.once=function(e,t,n){return U0(this,e,t,n,!0)};Zt.prototype.removeListener=function(e,t,n,s){var r=tn?tn+e:e;if(!this._events[r])return this;if(!t)return cl(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!n||o.context===n)&&cl(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:cl(this,r)}return this};Zt.prototype.removeAllListeners=function(e){var t;return e?(t=tn?tn+e:e,this._events[t]&&cl(this,t)):(this._events=new _o,this._eventsCount=0),this};Zt.prototype.off=Zt.prototype.removeListener;Zt.prototype.addListener=Zt.prototype.on;Zt.prefixed=tn;Zt.EventEmitter=Zt;cf=Zt;var us={};hs(us,"ConnectionType",()=>Hi);hs(us,"PeerErrorType",()=>Pt);hs(us,"BaseConnectionErrorType",()=>tf);hs(us,"DataConnectionErrorType",()=>lf);hs(us,"SerializationType",()=>ml);hs(us,"SocketEventType",()=>Bi);hs(us,"ServerMessageType",()=>$t);var Hi=function(i){return i.Data="data",i.Media="media",i}({}),Pt=function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i}({}),tf=function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i}({}),lf=function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i}({}),ml=function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i}({}),Bi=function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i}({}),$t=function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i}({}),k0="1.5.5",nf=class extends cf.EventEmitter{constructor(e,t,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+k0),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Ae.log("Server message received:",r)}catch{Ae.log("Invalid server message",s.data);return}this.emit(Bi.Message,r)},this._socket.onclose=s=>{this._disconnected||(Ae.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Bi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ae.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ae.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:$t.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Bi.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},hl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Hi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ae.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Ae.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ae.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:$t.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ae.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(tf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ae.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(tf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ae.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ae.log("Listening for data channel"),e.ondatachannel=o=>{Ae.log("Received data channel");let a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},Ae.log("Listening for remote stream"),e.ontrack=o=>{Ae.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,n);if(c.type===Hi.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ae.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);Ae.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ae.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Hi.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:$t.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Pt.WebRTC,s),Ae.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(Pt.WebRTC,n),Ae.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();Ae.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ae.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:$t.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Pt.WebRTC,s),Ae.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(Pt.WebRTC,n),Ae.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,s=this.connection.provider;Ae.log("Setting remote description",t);let r=this;try{await n.setRemoteDescription(t),Ae.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Pt.WebRTC,o),Ae.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ae.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ae.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Pt.WebRTC,t),Ae.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ae.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ae.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Ae.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},ul=class extends cf.EventEmitter{emitError(e,t){Ae.error("Error:",t),this.emit("error",new sf(`${e}`,t))}},sf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},dl=class extends ul{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},fl=class i extends dl{static#e=this.ID_PREFIX="mc_";get type(){return Hi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||i.ID_PREFIX+an.randomToken(),this._negotiator=new hl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ae.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ae.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ae.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case $t.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case $t.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Ae.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ae.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},rf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",k0),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ae.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==an.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===an.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ae.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},pl=class i extends dl{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Hi.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||i.ID_PREFIX+L0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new hl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ae.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ae.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ae.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(lf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case $t.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case $t.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ae.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},bo=class extends pl{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>pl.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ae.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},vo=class extends bo{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new ll,this.serialization=ml.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=vd(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let s=G1(n.data);this._handleDataMessage({data:s})}}_send(e,t){let n=_d(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ae.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},of=class extends bo{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=ml.None}},af=class extends bo{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=an.chunkedMTU){this.emitError(lf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=ml.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Mo=class i extends ul{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:of,json:af,binary:vo,"binary-utf8":vo,default:vo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:an.CLOUD_HOST,port:an.CLOUD_PORT,path:"/",key:i.DEFAULT_KEY,token:an.randomToken(),config:an.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==an.CLOUD_HOST?this._options.secure=an.isSecure():this._options.host==an.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ae.setLogFunction(this._options.logFunction),Ae.logLevel=this._options.debug||0,this._api=new rf(t),this._socket=this._createServerConnection(),!an.supports.audioVideo&&!an.supports.data){this._delayedAbort(Pt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!an.validateId(n)){this._delayedAbort(Pt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Pt.ServerError,s))}_createServerConnection(){let e=new nf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Bi.Message,t=>{this._handleMessage(t)}),e.on(Bi.Error,t=>{this._abort(Pt.SocketError,t)}),e.on(Bi.Disconnected,()=>{this.disconnected||(this.emitError(Pt.Network,"Lost connection to server."),this.disconnect())}),e.on(Bi.Close,()=>{this.disconnected||this._abort(Pt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,s=e.src;switch(t){case $t.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case $t.Error:this._abort(Pt.ServerError,n.msg);break;case $t.IdTaken:this._abort(Pt.UnavailableID,`ID "${this.id}" is taken`);break;case $t.InvalidKey:this._abort(Pt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case $t.Leave:Ae.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case $t.Expire:this.emitError(Pt.PeerUnavailable,`Could not connect to peer ${s}`);break;case $t.Offer:{let r=n.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),Ae.warn(`Offer received for existing Connection ID:${r}`)),n.type===Hi.Media){let c=new fl(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===Hi.Data){let c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Ae.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!n){Ae.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Ae.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ae.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Pt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Ae.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Pt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ae.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new fl(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Ae.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ae.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ae.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ae.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ae.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ae.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Pt.ServerError,t))}};var $1="orehawk-1-",Z1=2e4;function N0(i){return $1+i.toLowerCase()}var gl=class{constructor(e,t){this.conn=e;this.peer=t;e.on("data",n=>{this.receiver?this.receiver(n):this.queue.length<1e3&&this.queue.push(n)}),e.on("close",()=>this.ended()),e.on("error",()=>this.ended())}onClose=null;receiver=null;queue=[];closed=!1;get onMessage(){return this.receiver}set onMessage(e){for(this.receiver=e;this.receiver&&this.queue.length;)this.receiver(this.queue.shift())}send(e){this.closed||!this.conn.open||this.conn.send(e)}ended(){this.closed||(this.closed=!0,this.onClose?.(),this.peer.destroy())}close(){if(!this.closed){try{this.conn.close()}catch{}this.ended()}}};function O0(i){switch(i.type){case"browser-incompatible":return"This browser can't do direct connections (WebRTC). Try a recent Chrome, Firefox, Safari or Edge.";case"network":case"server-error":case"socket-error":case"socket-closed":case"unavailable-id":return"Couldn't reach the matchmaking server. Check your internet connection and try again.";case"webrtc":return"Couldn't open a direct connection. One of your networks may block it (some office or school networks do).";default:return"Connection problem ("+i.type+")."}}function J1(i){let e=null,t=0,n=!1,s=null,r=()=>{let o=y0(),a=new Mo(N0(o),{debug:1});e=a,a.on("open",()=>{n||i.onReady(o)}),a.on("connection",c=>{if(n||s){c.on("open",()=>{c.send(JSON.stringify({t:"full"})),setTimeout(()=>c.close(),1e3)});return}c.on("open",()=>{n||s||(s=new gl(c,a),i.onGuest(s))})}),a.on("error",c=>{if(!(n||s)){if(c.type==="unavailable-id"&&t++<3){a.destroy(),r();return}n=!0,a.destroy(),i.onError(O0(c))}})};return r(),{cancel(){n=!0,s||e?.destroy()}}}var F0={host:i=>J1(i),join:(i,e)=>K1(i,e)};function K1(i,e){let t=!1,n=new Mo({debug:1}),s=o=>{t||(t=!0,clearTimeout(r),n.destroy(),e.onError(o))},r=setTimeout(()=>s("Couldn't connect to the other player in time. Check the code, or ask them to create a new game."),Z1);return n.on("open",()=>{if(t)return;let o=n.connect(N0(i),{reliable:!0,serialization:"json"});o.on("open",()=>{t||(t=!0,clearTimeout(r),e.onOpen(new gl(o,n)))}),o.on("error",()=>s("Couldn't open a direct connection. One of your networks may block it."))}),n.on("error",o=>{o.type==="peer-unavailable"?s("No game with the code "+i+". It may have ended, or the code is mistyped."):s(O0(o))}),{cancel(){t||(t=!0,clearTimeout(r),n.destroy())}}}var B0=50;function j1(i){try{let e=`setInterval(() => postMessage(0), ${B0});`,t=new Worker(URL.createObjectURL(new Blob([e],{type:"text/javascript"})));t.onmessage=i}catch{setInterval(i,B0)}}var H0="orehawk.lowfx",xl={strength:.85,radius:.3,threshold:1,boost:1.8},Q1={name:"SanitizeShader",uniforms:{tDiffuse:{value:null}},vertexShader:`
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
    }`};function eS(i){try{return localStorage.getItem(i)==="1"}catch{return!1}}var yl=class{renderer;ui;sfx=new nc;terrain;geos;gameView;titleView;icons=null;screen=null;difficulty="normal";help=!1;last=0;reticle;hurtEl;hurtShown="";mouse={x:0,y:0};lastRaf=0;lastSim=0;composer;renderPass;sanitize;bloom;lowFx=eS(H0);constructor(e,t={}){let n=document.createElement("style");n.textContent=Tm,document.head.appendChild(n),this.renderer=new ya({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Cu,this.renderer.toneMapping=Xr,this.renderer.toneMappingExposure=1.1,this.renderer.outputColorSpace=mt,e.appendChild(this.renderer.domElement),this.ui=document.createElement("div"),this.ui.id="ui",e.appendChild(this.ui),this.reticle=document.createElement("div"),this.reticle.className="reticle hidden",this.reticle.innerHTML="<i></i><i></i><i></i><i></i><b></b>",this.ui.appendChild(this.reticle),this.hurtEl=document.createElement("div"),this.hurtEl.className="hurt",this.ui.appendChild(this.hurtEl);let s=Qa();this.terrain=m0(s),this.geos=Km(),this.gameView=new Oc(this.terrain,this.geos),this.titleView=new zc(this.terrain,this.geos);let r=new Et(1,1,{type:jt,samples:4});this.composer=new $a(this.renderer,r),this.renderPass=new Ac(this.titleView.scene,this.titleView.camera),this.bloom=new js(new Z(256,256),xl.strength,xl.radius,xl.threshold),this.sanitize=new Ks(Q1),this.composer.addPass(this.renderPass),this.composer.addPass(this.sanitize),this.composer.addPass(this.bloom),this.composer.addPass(new Za),this.applyLowFx(),this.resize(),window.addEventListener("resize",()=>this.resize()),window.addEventListener("keydown",c=>this.onKey(c,!0)),window.addEventListener("keyup",c=>this.onKey(c,!1)),window.addEventListener("pointerdown",()=>this.sfx.unlock()),window.addEventListener("blur",()=>{this.screen?.kind==="game"&&this.screen.session.keyboard.releaseAll()}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.screen?.kind==="game"&&this.screen.session.keyboard.releaseAll()}),window.addEventListener("pagehide",()=>{this.screen?.kind==="game"&&this.screen.session.net?.leave()}),window.addEventListener("hashchange",()=>{let c=pd(location.hash),l=this.screen?.kind;c&&(l==="title"||l==="end"||this.screen?.kind==="lobby"&&this.screen.lobby.state.kind!=="countdown")&&this.showLobby(c)});let o=this.renderer.domElement;window.addEventListener("pointermove",c=>this.onPointer(c)),o.addEventListener("pointerdown",c=>{this.onPointer(c),!(c.button!==0||this.screen?.kind!=="game")&&(c.preventDefault(),o.setPointerCapture(c.pointerId),this.screen.session.setMouseFire(!0))});let a=c=>{c.button===0&&this.screen?.kind==="game"&&this.screen.session.setMouseFire(!1)};if(window.addEventListener("pointerup",a),window.addEventListener("pointercancel",a),o.addEventListener("contextmenu",c=>c.preventDefault()),this.sfx.onChange=()=>{this.screen?.kind==="game"&&(this.screen.session.ui.soundOn=this.sfx.enabled)},this.sfx.music.onChange=()=>{this.screen?.kind==="game"?this.screen.session.hud.syncMusic():this.screen?.kind==="title"&&this.screen.menu.syncMusic()},!t.manual){let c=pd(location.hash);c?this.showLobby(c):this.showTitle(),this.renderer.setAnimationLoop(l=>this.tick(l)),j1(()=>this.pump())}}pump(){let e=this.screen;if(e?.kind!=="game"||!e.session.net)return;let t=performance.now();if(t-this.lastRaf<200)return;let n=Math.min(1,(t-this.lastSim)/1e3);this.lastSim=t,e.session.update(n)}onPointer(e){if(this.mouse.x=e.clientX,this.mouse.y=e.clientY,this.screen?.kind!=="game")return;let t=this.renderer.domElement.getBoundingClientRect(),n=this.screen.session.pointer;n.nx=(e.clientX-t.left)/Math.max(1,t.width)*2-1,n.ny=-((e.clientY-t.top)/Math.max(1,t.height))*2+1,n.inside=e.target===this.renderer.domElement}updateAim(e){let t=e.pointer,n=t.inside&&!e.ui.paused;if(this.reticle.classList.toggle("hidden",!n),this.renderer.domElement.style.cursor=n?"none":"",this.gameView.playerAimYaw=null,!n)return;this.reticle.style.transform=`translate(${this.mouse.x}px, ${this.mouse.y}px)`;let s=this.gameView.aimPoint(t.nx,t.ny,e.world);this.reticle.classList.toggle("hot",!!s?.onCraft),this.reticle.classList.toggle("firing",e.keyboard.mouseFire);let r=e.world.state.crafts[e.me];if(s&&e.keyboard.mouseFire&&r.respawn===0&&r.carrying===null){let o=s.x-r.x/1e3,a=s.z-r.y/1e3;Math.abs(o)+Math.abs(a)>.05&&(this.gameView.playerAimYaw=Math.atan2(-a,o))}}resize(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(2,window.devicePixelRatio||1);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t);let s=n>=1.5?0:4;for(let r of[this.composer.renderTarget1,this.composer.renderTarget2])r.samples!==s&&(r.samples=s,r.dispose());this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.renderPass.factor=Math.max(1,Math.round(2*n)),this.bloom.setSize(e,t),this.gameView.resize(e,t),this.titleView.resize(e,t)}applyLowFx(){ir.value=this.lowFx?1:xl.boost,this.bloom.enabled=!this.lowFx,this.sanitize.enabled=!this.lowFx,this.gameView.setLowEffects(this.lowFx)}toggleLowFx(){this.lowFx=!this.lowFx;try{localStorage.setItem(H0,this.lowFx?"1":"0")}catch{}this.applyLowFx(),this.screen?.kind==="game"&&this.screen.session.toast(this.lowFx?"Low effects on (F)":"Full effects on (F)")}render(e,t){this.renderPass.scene=e,this.renderPass.camera=t,this.composer.render()}clearScreen(){let e=this.screen;e&&(e.kind==="game"?(e.session.net?.leave(),e.overlay?.destroy(),e.session.hud.destroy(),this.sfx.engine("off",0,!1),this.reticle.classList.add("hidden"),this.renderer.domElement.style.cursor="",this.gameView.playerAimYaw=null):(e.kind==="lobby"&&e.lobby.reset(),e.menu.destroy()),this.screen=null)}showLobby(e){this.clearScreen(),this.help=!1,this.titleView.mood="title",this.titleView.attachTerrain(),this.sfx.music.play("title");let t=new qc(this.ui,{create:()=>n.create(),join:s=>{let r=fd(s);r?n.join(r):t.badCode()},back:()=>{n.reset(),t.show(n.state)},title:()=>this.leaveLobby()}),n=new Kc(s=>t.show(s),s=>this.startOnline(s),F0);this.screen={kind:"lobby",menu:t,lobby:n},e?n.join(e):t.show(n.state)}leaveLobby(){this.clearHash(),this.showTitle()}clearHash(){if(location.hash)try{history.replaceState(null,"",location.pathname+location.search)}catch{}}startOnline(e){this.clearHash();let t=this.startGame(this.difficulty,{net:e,flip:e.side===1}),n=new Yc(this.ui,{claim:()=>{e.leave(),this.showEnd(t.endData(!0,"You claimed the win: your opponent stopped responding."))},download:()=>tS(e),title:()=>this.showTitle()});return this.screen?.kind==="game"&&(this.screen.overlay=n),this.lastSim=performance.now(),t}showTitle(){this.clearScreen(),this.help=!1,this.titleView.mood="title",this.titleView.attachTerrain(),this.sfx.music.play("title");let e=new xc(this.ui,{start:()=>this.startGame(this.difficulty),online:()=>this.showLobby(),toggleDifficulty:()=>this.toggleDifficulty(),toggleHelp:()=>this.toggleHelp()},this.sfx.music);e.setDifficulty(this.difficulty),this.screen={kind:"title",menu:e}}toggleDifficulty(){this.difficulty=this.difficulty==="easy"?"normal":"easy",this.screen?.kind==="title"&&this.screen.menu.setDifficulty(this.difficulty)}toggleHelp(){this.help=!this.help,this.screen?.kind==="title"&&this.screen.menu.setHelp(this.help)}startGame(e,t={}){this.clearScreen(),this.difficulty=e,this.icons||(this.icons=d0(this.renderer,this.geos)),this.gameView.attachTerrain(),this.sfx.music.play("match");let n=new bc(this.ui,this.terrain.field.map,this.icons,this.sfx.music),s=new gc(e,this.gameView,n,this.sfx,t);return this.screen={kind:"game",session:s,overlay:null},s}showEnd(e){this.clearScreen(),this.titleView.mood=e.won?"won":"lost",this.titleView.attachTerrain(),this.sfx.music.jingle(e.won);let t=new yc(this.ui,e,()=>this.startGame(e.difficulty),()=>this.showTitle());this.screen={kind:"end",menu:t,data:e}}onKey(e,t){let n=e.code;t&&this.sfx.unlock(),(n==="Space"||n.startsWith("Arrow"))&&e.preventDefault();let s=this.screen;if(s){if(t&&n==="KeyM"&&!e.repeat){this.sfx.toggle();return}if(t&&n==="KeyN"&&!e.repeat){this.sfx.music.toggleMute();return}if(t&&n==="KeyF"&&!e.repeat){this.toggleLowFx();return}if(t&&(n==="Minus"||n==="NumpadSubtract"||n==="Equal"||n==="NumpadAdd")){let r=n==="Equal"||n==="NumpadAdd";this.sfx.music.setVolume(this.sfx.music.volume+(r?.1:-.1));return}if(s.kind==="game"){if(!t){s.session.keyUp(n);return}s.session.keyDown(n,e.repeat)==="quit"&&this.showTitle();return}if(!(!t||e.repeat)){if(s.kind==="lobby"){let r=s.lobby.state.kind;n==="Escape"?r==="menu"||r==="error"?this.leaveLobby():r!=="countdown"&&(s.lobby.reset(),s.menu.show(s.lobby.state)):(n==="Enter"||n==="NumpadEnter")&&(r==="menu"?s.lobby.create():r==="error"&&(s.lobby.reset(),s.menu.show(s.lobby.state)));return}s.kind==="title"?n==="Enter"||n==="NumpadEnter"?this.startGame(this.difficulty):n==="KeyO"?this.showLobby():n==="KeyD"?this.toggleDifficulty():n==="KeyH"?this.toggleHelp():n==="Escape"&&this.help&&this.toggleHelp():s.kind==="end"&&(n==="Enter"||n==="NumpadEnter"?this.startGame(s.data.difficulty):n==="KeyT"&&this.showTitle())}}}tick(e){let t=this.last?Math.min(.1,(e-this.last)/1e3):.016666666666666666;this.last=e,this.lastRaf=performance.now(),this.frame(t)}checkNet(e){let t=e.session,n=t.net;return n?n.status==="left"?(this.showEnd(t.endData(!0,"Your opponent left the match.")),!0):(n.status==="desync"?e.overlay?.show("desync"):n.status==="error"?e.overlay?.show("error",0,!1,n.error):n.running&&(n.waitingMs>500||n.connectionLost&&n.waitingMs>0)?e.overlay?.show("wait",n.waitingMs/1e3,n.connectionLost):e.overlay?.show(""),!1):!1}frame(e){let t=this.screen;if(t)if(t.kind==="game"){let n=t.session;if(n.net){let s=performance.now();if(n.update(Math.min(.25,Math.max(0,(s-this.lastSim)/1e3))),this.lastSim=s,this.checkNet(t)){this.frame(0);return}}else n.update(e);if(n.ended){this.showEnd(n.ended),this.frame(0);return}this.updateAim(n),this.gameView.frame(n.world,n.interp,n.alpha,n.ui.paused&&!n.net?0:e),this.gameView.viewQuad(n.ui.view),n.hud.update(n.world,n.ui),this.setHurt(this.gameView.hurt),this.render(this.gameView.scene,this.gameView.camera)}else this.setHurt(0),this.titleView.frame(e),this.render(this.titleView.scene,this.titleView.camera)}setHurt(e){let t=e<.01?"0":(e*.85).toFixed(2);t!==this.hurtShown&&(this.hurtShown=t,this.hurtEl.style.opacity=t)}};function tS(i){let e=i.exportLog(),t=new Blob([JSON.stringify(e)],{type:"application/json"}),n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=`orehawk-match-${e.side===0?"blue":"red"}-tick${e.tick}.json`,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)}var z0=document.getElementById("game");if(!z0)throw new Error("missing #game");new yl(z0);
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# sourceMappingURL=main.js.map
