(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={oceanRadius:10,maxPixelRatio:2,spotCount:24,seas:{keyboard:{wide:1,deep:1,places:24},upright:{wide:.36,deep:.68,places:8},sideways:{wide:.8,deep:.34,places:8}},phoneTilt:{upright:46,sideways:40},spotSpread:8.3,neighbourReach:.6,joinClearance:.18,islandMost:4,leftoverReach:.75,takesAfter:.5,nearbyReach:.12,placesASecond:2,fullShare:.75,reachStep:1.3,phoneReachStep:1.45,phoneNewSpots:6,newSpots:10,newSpotsAt:.9,ringTries:40,popSeconds:1,popOver:.8,squash:.85,bounce:{cheerSeconds:1.4,cheerHeight:.4,hopSeconds:.6,bobSeconds:1.3,bobHeight:.25,bobGive:.05,perk:.12,perkMost:2,perkSeconds:1.5,cheers:1,crowd:2,neighbourRest:1},splashes:{dropsEvery:.9,ringRoom:6,ringEvery:.9,drops:5,fewDrops:2,dabSpeed:.6},joinSpreadSeconds:1.4,crossSeconds:2.5,windmillSpeed:.1,windmillWindSpeed:.35,windmillCheerSpeed:.45,visitors:{most:1,restSeconds:5},phoneVisitors:{birdSize:.7,planeSize:.8,flockSize:.75,flock:4},visitorPopSeconds:.45,visitorSeconds:{birds:9,boat:11,plane:11,ducks:10},palmKeys:4,palmSeconds:.15,palmGapSeconds:14,flockWaits:{calm:1.2,most:2},visitorWaits:{calm:.6,most:2},flockSeconds:7,maxEffects:40,maxVoices:4,calmNotes:3,gentleNote:.5,callGapSeconds:.3,mashingCallGapSeconds:2.5,masterVolume:.5,pointerHideSeconds:3,sea:{rings:34,fewRings:22},ripples:{cells:96,fewCells:64,speed:.47,fadeSeconds:5.5,maxHeight:.022,landRising:.6,raindrop:.008},foam:{streaks:40},toys:{radius:.06,fromRim:.09,reach:.35,glide:.3,glideSeconds:1,fastest:.3,carried:.25,hopSeconds:1.8},wind:{breezeLeast:.2,breezeMost:.4,gust:.4,gustSpeed:.6,gustEveryLeast:10,gustEveryMost:20,puff:.6,puffSpeed:1.2,puffSeconds:2,swipe:.4,swipeSeconds:3,treeLean:.6,current:.1},swipe:{step:.08,fullSpeed:2,sweepKeys:4,sweepLeast:.1,sweepMost:.5,sweepTravel:.4,sweepSteady:.9,sweepNarrow:.4},detail:{slowest:45,helps:1.15,nearly:.85,judgeSeconds:2,settleSeconds:3,tryAfterSeconds:30,pauseSeconds:.5,sharpness:.75},clouds:{skies:{round:{count:3,widthLeast:3.5,widthMost:4.5,up:4.6,fromRim:.28,side:.72,back:-.46,fading:.16},upright:{count:2,widthLeast:2.3,widthMost:2.8,up:4.3,fromRim:.2,side:.23,back:-.16,fading:.12},sideways:{count:2,widthLeast:2.3,widthMost:2.8,up:4.3,fromRim:.14,side:.52,back:.1,fading:.07}},speed:1.35,rainSeconds:3,leftAfterRain:.35,enoughToRain:.6,refillSeconds:20,generous:1.25,slideMost:.75,slideAlong:.25,slideAll:.5,slideHeld:3},rainbow:{stays:5,every:30}};function t(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var n=[1046.5,1174.7,1318.5,1568,1760,2093],r=24,i=.05;function a(e){let t=0;for(let n of e)t=Math.max(t,Math.abs(n));return e.map(e=>e/t)}function o(e){let n=t(1),r=Math.floor(e/8),i=new Float32Array(e+r),o=0;for(let e=0;e<i.length;e++)i[e]=o=o*.94+(n()*2-1)*.06;let s=i.slice(0,e);for(let t=0;t<r;t++){let n=t/r;s[t]=i[t]*Math.sqrt(n)+i[e+t]*Math.sqrt(1-n)}return a(s)}function s(e,o){let s=t(2),c=new Float32Array(e),l=Math.round(e/o*r);for(let t=0;t<l;t++){let r=Math.floor((t+s())/l*e),a=n[Math.floor(s()*n.length)],u=.25+.75*s()**2;for(let t=0;t<i*o&&r+t<e;t++){let e=t/o,n=Math.min(1,e/.003)*Math.exp(-e/.012);c[r+t]+=u*n*Math.sin(2*Math.PI*a*(e+e*e*2))}}for(let t=0;t<e;t++){let n=t/e;c[t]*=Math.min(1,n/.2)*Math.min(1,(1-n)/.35)}return a(c)}var c=48,l=[0,2,4,7,9];function u({u:e,v:t},n){let r=Math.round(e*10)+Math.round((1-t)*2)+Math.max(0,n-1);return 440*2**((c+12*Math.floor(r/5)+l[r%5]-69)/12)}var d=.32,f=1.1,p=.6,m=.008,h=.03,g=.06,_={notes:[261.63,392,523.25,659.26],apart:.11,swell:.07,ring:1.5,volume:.13},v={notes:[196,261.63,329.63,392],apart:.3,swell:.3,ring:2.2,volume:.1},y={seconds:1.1,rise:.25,fall:.75,mouth:[350,1100],volume:.12},b={seconds:7.6,rise:2,fall:3.2,mouth:[450,1e3],volume:.12},x=1,S=.045,C=d/18,w=12,T=.2,E=.1,D=.8,O=8,k={sheep:{pitch:[[0,290],[.12,330],[.75,280]],wave:`sawtooth`,mouth:[700,1300],wobble:[8,.6],volume:.3},goat:{pitch:[[0,470],[.08,560],[.5,500]],wave:`sawtooth`,mouth:[1200,2e3],wobble:[15,.7],volume:.22},cow:{pitch:[[0,125],[.3,165],[1.1,115]],wave:`sawtooth`,mouth:[260,800],volume:.5},person:{pitch:[[0,520],[.16,540],[.2,700],[.5,640]],wave:`triangle`,mouth:[1200,2400],volume:.4}},A=.18,j={birds:{pitch:[[0,1900],[.06,2500],[.13,2100],[.19,2e3],[.25,2700],[.36,2200]],wave:`sine`,mouth:[5e3,6e3],wobble:[5.5,1],volume:.05},ducks:{pitch:[[0,400],[.05,470],[.2,360],[.27,440],[.44,350]],wave:`sawtooth`,mouth:[900,1900],wobble:[4.6,1],volume:.13},plane:{pitch:[[0,196],[.5,262],[1.6,330]],wave:`triangle`,mouth:[500,900],wobble:[11,.4],volume:.17},boat:{pitch:[[0,247],[.08,294],[.3,294],[.38,330],[.66,330]],wave:`sawtooth`,mouth:[380,760],wobble:[3.1,1],volume:.2}},M={pitch:[[0,620],[.5,880],[1.7,1250]],wave:`triangle`,mouth:[500,1500],wobble:[12,1],volume:.045},N=15,P=(e,t)=>e.map((e,n)=>[e,t+n]),F=e=>[...e].map(e=>`Key${e}`),ee=[0,.1,.325,.55,.775,1],I=[[[`Escape`,.5],...P([`F1`,`F2`,`F3`,`F4`],2.5),...P([`F5`,`F6`,`F7`,`F8`],7),...P([`F9`,`F10`,`F11`,`F12`],11.5)],[[`Backquote`,.5],...P([...`1234567890`].map(e=>`Digit${e}`),1.5),[`Minus`,11.5],[`Equal`,12.5],[`Backspace`,14]],[[`Tab`,.75],...P(F(`QWERTYUIOP`),2),[`BracketLeft`,12],[`BracketRight`,13],[`Backslash`,14.25]],[[`CapsLock`,.9],...P(F(`ASDFGHJKL`),2.25),[`Semicolon`,11.25],[`Quote`,12.25],[`Enter`,13.9]],[[`ShiftLeft`,1.1],[`IntlBackslash`,1.75],...P(F(`ZXCVBNM`),2.75),[`Comma`,9.75],[`Period`,10.75],[`Slash`,11.75],[`ShiftRight`,13.6]],[[`ControlLeft`,.6],[`MetaLeft`,1.9],[`AltLeft`,3.1],[`Space`,6.9],[`AltRight`,10.6],[`MetaRight`,11.9],[`ContextMenu`,13.1],[`ControlRight`,14.4]]],te=new Map(Object.entries({PrintScreen:{u:.82,v:0},ScrollLock:{u:.86,v:0},Pause:{u:.9,v:0},Insert:{u:.82,v:.2},Home:{u:.86,v:.2},PageUp:{u:.9,v:.2},Delete:{u:.82,v:.4},End:{u:.86,v:.4},PageDown:{u:.9,v:.4},ArrowUp:{u:.86,v:.8},ArrowLeft:{u:.82,v:1},ArrowDown:{u:.86,v:1},ArrowRight:{u:.9,v:1},NumLock:{u:.88,v:.2},NumpadDivide:{u:.92,v:.2},NumpadMultiply:{u:.96,v:.2},NumpadSubtract:{u:1,v:.2},Numpad7:{u:.88,v:.4},Numpad8:{u:.92,v:.4},Numpad9:{u:.96,v:.4},NumpadAdd:{u:1,v:.5},Numpad4:{u:.88,v:.6},Numpad5:{u:.92,v:.6},Numpad6:{u:.96,v:.6},Numpad1:{u:.88,v:.8},Numpad2:{u:.92,v:.8},Numpad3:{u:.96,v:.8},NumpadEnter:{u:1,v:.9},Numpad0:{u:.9,v:1},NumpadDecimal:{u:.96,v:1}}));I.forEach((e,t)=>{for(let[n,r]of e)te.set(n,{u:r/N,v:ee[t]})}),I.flat().map(([e])=>e);function ne(e){let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;let n=/^(Audio|Media|Brightness)/.test(e)?0:Math.floor(t/1e3)%1e3/999;return{u:t%1e3/999,v:n}}function re(e,t){let n=new Set,r=e=>{var r;e.preventDefault(),e.repeat||(n.add(e.code),t({kind:`poke`,id:e.code,place:(r=e.code,te.get(r)??ne(r))}))},i=e=>{e.preventDefault(),n.delete(e.code)&&t({kind:`release`,id:e.code})},a=()=>{for(let e of n)t({kind:`release`,id:e});n.clear()};return e.addEventListener(`keydown`,r),e.addEventListener(`keyup`,i),e.addEventListener(`blur`,a),()=>{a(),e.removeEventListener(`keydown`,r),e.removeEventListener(`keyup`,i),e.removeEventListener(`blur`,a)}}function ie(e,t,n,r=()=>{}){let i=new Set,a=e=>{if(e.pointerType===`mouse`)return;let a=`touch-${e.pointerId}`;i.add(a),n({kind:`poke`,id:a,place:t(e.clientX,e.clientY)}),r(`start`,a,e.clientX,e.clientY,e.timeStamp/1e3)},o=e=>{let t=`touch-${e.pointerId}`;i.has(t)&&r(`move`,t,e.clientX,e.clientY,e.timeStamp/1e3)},s=e=>{let t=`touch-${e.pointerId}`;i.delete(t)&&(n({kind:`release`,id:t}),r(`end`,t,e.clientX,e.clientY,e.timeStamp/1e3))},c=e=>e.preventDefault();return e.addEventListener(`pointerdown`,a),e.addEventListener(`pointermove`,o),e.addEventListener(`pointerup`,s),e.addEventListener(`pointercancel`,s),e.addEventListener(`touchstart`,c,{passive:!1}),()=>{for(let e of i)n({kind:`release`,id:e});i.clear(),e.removeEventListener(`pointerdown`,a),e.removeEventListener(`pointermove`,o),e.removeEventListener(`pointerup`,s),e.removeEventListener(`pointercancel`,s),e.removeEventListener(`touchstart`,c)}}var L=1e3,R=1001,ae=1002,oe=1003,se=1004,ce=1005,le=1006,ue=1007,de=1008,fe=1009,pe=1010,me=1011,he=1012,ge=1013,_e=1014,ve=1015,ye=1016,be=1017,xe=1018,Se=1020,Ce=35902,we=35899,Te=1021,Ee=1022,et=1023,z=1026,tt=1027,nt=1028,rt=1029,it=1030,at=1031,ot=1033,B=33776,st=33777,V=33778,ct=33779,lt=35840,ut=35841,dt=35842,ft=35843,pt=36196,mt=37492,ht=37496,gt=37488,_t=37489,vt=37490,yt=37491,bt=37808,xt=37809,St=37810,Ct=37811,wt=37812,Tt=37813,Et=37814,en=37815,tn=37816,nn=37817,rn=37818,an=37819,on=37820,sn=37821,cn=36492,ln=36494,un=36495,dn=36283,fn=36284,pn=36285,mn=36286,hn=2300,gn=2301,_n=2302,vn=2303,yn=2400,bn=2401,xn=2402,Sn=3200,Cn=`srgb`,wn=`srgb-linear`,Tn=`linear`,En=`srgb`,er=7680,tr=35044,nr=35048,rr=2e3;function ir(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ar(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function or(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function sr(){let e=or(`canvas`);return e.style.display=`block`,e}var cr={};function lr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ur(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=ur(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=ur(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dr(...e){let t=e.join(` `);t in cr||(cr[t]=!0,H(...e))}function fr(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},hr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gr=1234567,_r=Math.PI/180,vr=180/Math.PI;function yr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(hr[e&255]+hr[e>>8&255]+hr[e>>16&255]+hr[e>>24&255]+`-`+hr[t&255]+hr[t>>8&255]+`-`+hr[t>>16&15|64]+hr[t>>24&255]+`-`+hr[n&63|128]+hr[n>>8&255]+`-`+hr[n>>16&255]+hr[n>>24&255]+hr[r&255]+hr[r>>8&255]+hr[r>>16&255]+hr[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function br(e,t){return(e%t+t)%t}function xr(e,t,n){return(1-n)*e+n*t}function Sr(e){return 2**Math.floor(Math.log2(e))}function Cr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function wr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Tr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Er={DEG2RAD:_r,RAD2DEG:vr,generateUUID:yr,clamp:W,euclideanModulo:br,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:xr,damp:function(e,t,n,r){return xr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(br(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(gr=e);let t=gr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*_r},radToDeg:function(e){return e*vr},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Sr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Tr,denormalize:wr},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ni.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ni.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ti.copy(this).projectOnVector(e),this.sub(ti)}reflect(e){return this.sub(ti.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ti=new K,ni=new ei,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return dr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ri.makeScale(e,t)),this}rotate(e){return dr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ri.makeRotation(-e)),this}translate(e,t){return dr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ri.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ri=new q,ii=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ai=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),oi=function(){let e={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=si(e.r),e.g=si(e.g),e.b=si(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ci(e.r),e.g=ci(e.g),e.b=ci(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Tn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wn]:{primaries:t,whitePoint:r,transfer:Tn,toXYZ:ii,fromXYZ:ai,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:r,transfer:En,toXYZ:ii,fromXYZ:ai,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),e}();function si(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ci(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var li,ui=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{li===void 0&&(li=or(`canvas`)),li.width=e.width,li.height=e.height;let t=li.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=or(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=si(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(si(t[e]/255)*255):t[e]=si(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},di=0,fi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pi(r[t].image)):e.push(pi(r[t]))}else e=pi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ui.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var mi=0,hi=new K,gi=class e extends mr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=R,i=R,a=le,o=de,s=et,c=fe,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mi++}),this.uuid=yr(),this.name=``,this.source=new fi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hi).x}get height(){return this.source.getSize(hi).y}get depth(){return this.source.getSize(hi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case L:e.x-=Math.floor(e.x);break;case R:e.x=e.x<0?0:1;break;case ae:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case L:e.y-=Math.floor(e.y);break;case R:e.y=e.y<0?0:1;break;case ae:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null,gi.DEFAULT_MAPPING=300,gi.DEFAULT_ANISOTROPY=1;var _i=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vi=class extends mr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _i(0,0,e,t),this.scissorTest=!1,this.viewport=new _i(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new gi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:le,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},yi=class extends vi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bi=class extends gi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=oe,this.minFilter=oe,this.wrapR=R,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},xi=class extends gi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=oe,this.minFilter=oe,this.wrapR=R,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Si=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ci.setFromMatrixColumn(e,0).length(),i=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ti,e,Ei)}lookAt(e,t,n){let r=this.elements;return na.subVectors(e,t),na.lengthSq()===0&&(na.z=1),na.normalize(),ea.crossVectors(n,na),ea.lengthSq()===0&&(Math.abs(n.z)===1?na.x+=1e-4:na.z+=1e-4,na.normalize(),ea.crossVectors(n,na)),ea.normalize(),ta.crossVectors(na,ea),r[0]=ea.x,r[4]=ta.x,r[8]=na.x,r[1]=ea.y,r[5]=ta.y,r[9]=na.y,r[2]=ea.z,r[6]=ta.z,r[10]=na.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ci.set(r[0],r[1],r[2]).length(),o=Ci.set(r[4],r[5],r[6]).length(),s=Ci.set(r[8],r[9],r[10]).length();i<0&&(a=-a),wi.copy(this);let c=1/a,l=1/o,u=1/s;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=l,wi.elements[5]*=l,wi.elements[6]*=l,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=rr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=rr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ci=new K,wi=new Si,Ti=new K(0,0,0),Ei=new K(1,1,1),ea=new K,ta=new K,na=new K,ra=new Si,ia=new ei,aa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ra.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ra,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ia.setFromEuler(this),this.setFromQuaternion(ia,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};aa.DEFAULT_ORDER=`XYZ`;var oa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},sa=0,ca=new K,la=new ei,ua=new Si,da=new K,fa=new K,pa=new K,ma=new ei,ha=new K(1,0,0),ga=new K(0,1,0),_a=new K(0,0,1),va={type:`added`},ya={type:`removed`},ba={type:`childadded`,child:null},xa={type:`childremoved`,child:null},Sa=!0,Ca=!0,wa=class e extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sa++}),this.uuid=yr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new aa,r=new ei,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Si},normalMatrix:{value:new q}}),this.matrix=new Si,this.matrixWorld=new Si,this.matrixAutoUpdate=Sa,this.matrixWorldAutoUpdate=Ca,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(ha,e)}rotateY(e){return this.rotateOnAxis(ga,e)}rotateZ(e){return this.rotateOnAxis(_a,e)}translateOnAxis(e,t){return ca.copy(e).applyQuaternion(this.quaternion),this.position.add(ca.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ha,e)}translateY(e){return this.translateOnAxis(ga,e)}translateZ(e){return this.translateOnAxis(_a,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ua.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?da.copy(e):da.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ua.lookAt(fa,da,this.up):ua.lookAt(da,fa,this.up),this.quaternion.setFromRotationMatrix(ua),r&&(ua.extractRotation(r.matrixWorld),la.setFromRotationMatrix(ua),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(va),ba.child=e,this.dispatchEvent(ba),ba.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ya),xa.child=e,this.dispatchEvent(xa),xa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ua.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ua.multiply(e.parent.matrixWorld)),e.applyMatrix4(ua),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(va),ba.child=e,this.dispatchEvent(ba),ba.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,pa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,ma,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Sa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){dr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Sa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ca}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){dr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ca=e}};wa.DEFAULT_UP=new K(0,1,0);var Ta=class extends wa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ea={type:`move`},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ta,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ta,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ta,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ea)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ta;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},to={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},no={h:0,s:0,l:0},ro={h:0,s:0,l:0};function io(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,oi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=oi.workingColorSpace){return this.r=e,this.g=t,this.b=n,oi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=oi.workingColorSpace){if(e=br(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=io(i,r,e+1/3),this.g=io(i,r,e),this.b=io(i,r,e-1/3)}return oi.colorSpaceToWorking(this,r),this}setStyle(e,t=Cn){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=to[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return oi.workingToColorSpace(ao.copy(this),e),Math.round(W(ao.r*255,0,255))*65536+Math.round(W(ao.g*255,0,255))*256+Math.round(W(ao.b*255,0,255))}getHexString(e=Cn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=oi.workingColorSpace){oi.workingToColorSpace(ao.copy(this),t);let n=ao.r,r=ao.g,i=ao.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=oi.workingColorSpace){return oi.workingToColorSpace(ao.copy(this),t),e.r=ao.r,e.g=ao.g,e.b=ao.b,e}getStyle(e=Cn){oi.workingToColorSpace(ao.copy(this),e);let t=ao.r,n=ao.g,r=ao.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(no),this.setHSL(no.h+e,no.s+t,no.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(no),e.getHSL(ro),no.s===0&&(no.h=ro.h),ro.s===0&&(ro.h=no.h);let n=xr(no.h,ro.h,t),r=xr(no.s,ro.s,t),i=xr(no.l,ro.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ao=new J;J.NAMES=to;var oo=class extends wa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new aa,this.environmentIntensity=1,this.environmentRotation=new aa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},so=new K,co=new K,lo=new K,uo=new K,fo=new K,po=new K,mo=new K,ho=new K,go=new K,_o=new K,vo=new _i,yo=new _i,bo=new _i,xo=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),so.subVectors(e,t),r.cross(so);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){so.subVectors(r,t),co.subVectors(n,t),lo.subVectors(e,t);let a=so.dot(so),o=so.dot(co),s=so.dot(lo),c=co.dot(co),l=co.dot(lo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,uo)!==null&&uo.x>=0&&uo.y>=0&&uo.x+uo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,uo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,uo.x),s.addScaledVector(a,uo.y),s.addScaledVector(o,uo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return vo.setScalar(0),yo.setScalar(0),bo.setScalar(0),vo.fromBufferAttribute(e,t),yo.fromBufferAttribute(e,n),bo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(vo,i.x),a.addScaledVector(yo,i.y),a.addScaledVector(bo,i.z),a}static isFrontFacing(e,t,n,r){return so.subVectors(n,t),co.subVectors(e,t),so.cross(co).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return so.subVectors(this.c,this.b),co.subVectors(this.a,this.b),so.cross(co).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;fo.subVectors(r,n),po.subVectors(i,n),ho.subVectors(e,n);let s=fo.dot(ho),c=po.dot(ho);if(s<=0&&c<=0)return t.copy(n);go.subVectors(e,r);let l=fo.dot(go),u=po.dot(go);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(fo,a);_o.subVectors(e,i);let f=fo.dot(_o),p=po.dot(_o);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(po,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return mo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(mo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(fo,a).addScaledVector(po,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},So=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,wo):wo.fromBufferAttribute(r,t),wo.applyMatrix4(e.matrixWorld),this.expandByPoint(wo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,wo),wo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(as),os.subVectors(this.max,as),Eo.subVectors(e.a,as),es.subVectors(e.b,as),ts.subVectors(e.c,as),!us(ls,Eo,es,ts,os)))return!1;ns.subVectors(es,Eo),rs.subVectors(ts,es),is.subVectors(Eo,ts);let t=[0,-ns.z,ns.y,0,-rs.z,rs.y,0,-is.z,is.y,ns.z,0,-ns.x,rs.z,0,-rs.x,is.z,0,-is.x,-ns.y,ns.x,0,-rs.y,rs.x,0,-is.y,is.x,0];return us(t,Eo,es,ts,os)?(ss.crossVectors(ns,rs),t=[ss.x,ss.y,ss.z],us(t,Eo,es,ts,os)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Co[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Co[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Co[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Co[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Co[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Co[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Co[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Co[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Co)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Co=[new K,new K,new K,new K,new K,new K,new K,new K],wo=new K,To=new So,Eo=new K,es=new K,ts=new K,ns=new K,rs=new K,is=new K,as=new K,os=new K,ss=new K,cs=new K,ls=[1,0,0,0,1,0,0,0,1];function us(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){cs.fromArray(e,a);let o=i.x*Math.abs(cs.x)+i.y*Math.abs(cs.y)+i.z*Math.abs(cs.z),s=t.dot(cs),c=n.dot(cs),l=r.dot(cs);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ds=new K,fs=new G,ps=0,ms=class extends mr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ps++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tr,this.updateRanges=[],this.gpuType=ve,this.version=0,this._normalizationScale=e===void 0?void 0:Cr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.applyMatrix3(e),this.setXY(t,fs.x,fs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ds.fromBufferAttribute(this,t),ds.applyMatrix3(e),this.setXYZ(t,ds.x,ds.y,ds.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ds.fromBufferAttribute(this,t),ds.applyMatrix4(e),this.setXYZ(t,ds.x,ds.y,ds.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ds.fromBufferAttribute(this,t),ds.applyNormalMatrix(e),this.setXYZ(t,ds.x,ds.y,ds.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ds.fromBufferAttribute(this,t),ds.transformDirection(e),this.setXYZ(t,ds.x,ds.y,ds.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?wr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tr(e,this.array):Math.round(e*t)}},hs=class extends ms{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gs=class extends ms{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_s=class extends ms{constructor(e,t,n){super(new Float32Array(e),t,n)}},vs=new So,ys=new K,bs=new K,xs=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);let t=ys.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ys,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(bs)),this.expandByPoint(ys.copy(e.center).sub(bs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ss=0,Cs=new Si,ws=new wa,Ts=new K,Es=new So,ec=new So,tc=new K,nc=new K,rc=new K,ic=class e extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ss++}),this.uuid=yr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ir(e)?gs:hs)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cs.makeRotationFromQuaternion(e),this.applyMatrix4(Cs),this}rotateX(e){return Cs.makeRotationX(e),this.applyMatrix4(Cs),this}rotateY(e){return Cs.makeRotationY(e),this.applyMatrix4(Cs),this}rotateZ(e){return Cs.makeRotationZ(e),this.applyMatrix4(Cs),this}translate(e,t,n){return Cs.makeTranslation(e,t,n),this.applyMatrix4(Cs),this}scale(e,t,n){return Cs.makeScale(e,t,n),this.applyMatrix4(Cs),this}lookAt(e){return ws.lookAt(e),ws.updateMatrix(),this.applyMatrix4(ws.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new _s(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new So);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Es.setFromBufferAttribute(n),this.morphTargetsRelative?(nc.addVectors(this.boundingBox.min,Es.min),rc.addVectors(this.boundingBox.max,Es.max),this.boundingBox.expandByPoint(nc),this.boundingBox.expandByPoint(rc)):(this.boundingBox.expandByPoint(Es.min),this.boundingBox.expandByPoint(Es.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(Es.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ec.setFromBufferAttribute(n),this.morphTargetsRelative?(nc.addVectors(Es.min,ec.min),rc.addVectors(Es.max,ec.max),Es.expandByPoint(nc),Es.expandByPoint(rc)):(Es.expandByPoint(ec.min),Es.expandByPoint(ec.max))}Es.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)tc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(tc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)tc.fromBufferAttribute(a,t),o&&(Ts.fromBufferAttribute(e,t),tc.add(Ts)),r=Math.max(r,n.distanceToSquared(tc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ms(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ms(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tc.fromBufferAttribute(e,t),tc.normalize(),e.setXYZ(t,tc.x,tc.y,tc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ms(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ac=new K,oc=new K,sc=new q,cc=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ac.subVectors(n,t).cross(oc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ac),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sc.getNormalMatrix(e),r=this.coplanarPoint(ac).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lc=0,uc=class extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lc++}),this.uuid=yr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},dc=new K,fc=new K,pc=new K,mc=new K,hc=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dc.copy(this.origin).addScaledVector(this.direction,t),dc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fc.copy(e).add(t).multiplyScalar(.5),pc.copy(t).sub(e).normalize(),mc.copy(this.origin).sub(fc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(pc),o=mc.dot(this.direction),s=-mc.dot(pc),c=mc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fc).addScaledVector(pc,d),f}intersectSphere(e,t){if(e.radius<0)return null;dc.subVectors(e.center,this.origin);let n=dc.dot(this.direction),r=dc.dot(dc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,dc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,I=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,L=M-F*N,R=ie*re-L*ne,ae=I*L-te*ie,oe=ne*te-re*I;if(r){if(R<0||ae<0||oe<0)return null}else if((R<0||ae<0||oe<0)&&(R>0||ae>0||oe>0))return null;let se=R+ae+oe;if(se===0)return null;let ce=ee*(R*D+ae*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gc=class extends uc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_c=new Si,vc=new hc,yc=new xs,bc=new K,xc=new K,Sc=new K,Cc=new K,wc=new K,Tc=new K,Ec=new K,el=new G,tl=new G,nl=new G,rl=new _i,il=new _i,al=new K,ol=new K,sl=class extends wa{constructor(e=new ic,t=new gc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){il.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(rl.fromBufferAttribute(a[e],t),o?il.addScaledVector(rl,r):il.addScaledVector(rl.sub(n),r))}n.add(il)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(i),vc.copy(e.ray).recast(e.near),yc.containsPoint(vc.origin)===!1&&(vc.intersectSphere(yc,bc)===null||vc.origin.distanceToSquared(bc)>(e.far-e.near)**2)||(_c.copy(i).invert(),vc.copy(e.ray).applyMatrix4(_c),(n.boundingBox===null||vc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ll(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ll(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ll(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ll(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function cl(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ol.copy(s),ol.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ol);return c<n.near||c>n.far?null:{distance:c,point:ol.clone(),object:e}}function ll(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,xc),e.getVertexAttribute(`position`,c,Sc),e.getVertexAttribute(`position`,l,Cc);let u=cl(e,t,n,r,xc,Sc,Cc,al);if(u){let t=new K;xo.getBarycoord(al,xc,Sc,Cc,t),i&&(e.getVertexAttribute(`uv`,s,el),e.getVertexAttribute(`uv`,c,tl),e.getVertexAttribute(`uv`,l,nl),u.uv=new G().addScaledVector(el,t.x).addScaledVector(tl,t.y).addScaledVector(nl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,el),e.getVertexAttribute(`uv1`,c,tl),e.getVertexAttribute(`uv1`,l,nl),u.uv1=new G().addScaledVector(el,t.x).addScaledVector(tl,t.y).addScaledVector(nl,t.z)),o&&(e.getVertexAttribute(`normal`,s,wc),e.getVertexAttribute(`normal`,c,Tc),e.getVertexAttribute(`normal`,l,Ec),u.normal=new K().addScaledVector(wc,t.x).addScaledVector(Tc,t.y).addScaledVector(Ec,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};xo.getNormal(xc,Sc,Cc,n.normal),u.face=n,u.barycoord=t}return u}var ul=class extends gi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=oe,l=oe,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dl=class extends ms{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fl=new Si,pl=new Si,ml=[],hl=new So,gl=new Si,_l=new sl,vl=new xs,yl=class extends sl{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new So),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fl),hl.copy(e.boundingBox).applyMatrix4(fl),this.boundingBox.union(hl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fl),vl.copy(e.boundingSphere).applyMatrix4(fl),this.boundingSphere.union(vl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_l.geometry=this.geometry,_l.material=this.material,_l.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(n),e.ray.intersectsSphere(vl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fl),pl.multiplyMatrices(n,fl),_l.matrixWorld=pl,_l.raycast(e,ml);for(let e=0,n=ml.length;e<n;e++){let n=ml[e];n.instanceId=i,n.object=this,t.push(n)}ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ul(new Float32Array(r*this.count),r,this.count,nt,ve));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bl=new xs,xl=new G(.5,.5),Sl=new K,Cl=class{constructor(e=new cc,t=new cc,n=new cc,r=new cc,i=new cc,a=new cc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bl)}intersectsSprite(e){return bl.center.set(0,0,0),bl.radius=.7071067811865476+xl.distanceTo(e.center),bl.applyMatrix4(e.matrixWorld),this.intersectsSphere(bl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Sl.x=r.normal.x>0?e.max.x:e.min.x,Sl.y=r.normal.y>0?e.max.y:e.min.y,Sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wl=new Si,Tl=class e{constructor(){this.coordinateSystem=rr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];wl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Cl),n[e].setFromProjectionMatrix(wl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Cl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},El=class extends gi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eu=class extends gi{constructor(e,t,n=_e,r,i,a,o=oe,s=oe,c,l=z,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tu=class extends eu{constructor(e,t=_e,n=301,r,i,a=oe,o=oe,s,c=z){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nu=class extends gi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ru=class e extends ic{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new _s(c,3)),this.setAttribute(`normal`,new _s(l,3)),this.setAttribute(`uv`,new _s(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},iu=class e extends ic{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new _s(a,3)),this.setAttribute(`normal`,new _s(o,3)),this.setAttribute(`uv`,new _s(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},au=class e extends ic{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new _s(u,3)),this.setAttribute(`normal`,new _s(d,3)),this.setAttribute(`uv`,new _s(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ou=class e extends au{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},su=class e extends ic{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new _s(i,3)),this.setAttribute(`normal`,new _s(i.slice(),3)),this.setAttribute(`uv`,new _s(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},cu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new Si;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function lu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var uu=new K,du=new K,fu=new lu,pu=new lu,mu=new lu,hu=class extends cu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(du.subVectors(r[0],r[1]).add(r[0]),c=du);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(uu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=uu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),pu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),mu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(fu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),pu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),mu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(fu.calc(s),pu.calc(s),mu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=_u(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=wu(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return yu(a,o,n,s,c,l,0),o}function _u(e,t,n,r,i){let a;if(i===xd(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=vd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=vd(i/r|0,e[i],e[i+1],a);return a&&ud(a,a.next)&&(yd(a),a=a.next),a}function vu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ud(n,n.next)||ld(n.prev,n,n.next)===0)){if(yd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function yu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&nd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?xu(e,r,i,a):bu(e))t.push(c.i,e.i,l.i),yd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Su(vu(e),t),yu(e,t,n,r,i,a,2)):o===2&&Cu(e,t,n,r,i,a):yu(vu(e),t,n,r,i,a,1);break}}}function bu(e){let t=e.prev,n=e,r=e.next;if(ld(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&sd(i,s,a,c,o,l,m.x,m.y)&&ld(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ld(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=id(p,m,t,n,r),v=id(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&sd(s,u,c,d,l,f,y.x,y.y)&&ld(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&sd(s,u,c,d,l,f,b.x,b.y)&&ld(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&sd(s,u,c,d,l,f,y.x,y.y)&&ld(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&sd(s,u,c,d,l,f,b.x,b.y)&&ld(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Su(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ud(r,i)&&dd(r,n,n.next,i)&&hd(r,i)&&hd(i,r)&&(t.push(r.i,n.i,i.i),yd(n),yd(n.next),n=e=i),n=n.next}while(n!==e);return vu(n)}function Cu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&cd(o,e)){let s=_d(o,e);o=vu(o,o.next),s=vu(s,s.next),yu(o,t,n,r,i,a,0),yu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function wu(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=_u(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ad(o))}i.sort(Tu);for(let e=0;e<i.length;e++)n=Eu(i[e],n);return n}function Tu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Eu(e,t){let n=ed(e,t);if(!n)return t;let r=_d(n,e);return vu(r,r.next),vu(n,n.next)}function ed(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ud(e,n))return n;do{if(ud(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&od(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);hd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&td(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function td(e,t){return ld(e.prev,e,t.prev)<0&&ld(t.next,e,e.next)<0}function nd(e,t,n,r){let i=e;do i.z===0&&(i.z=id(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,rd(i)}function rd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function id(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ad(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function od(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function sd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&od(e,t,n,r,i,a,o,s)}function cd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!md(e,t)&&(hd(e,t)&&hd(t,e)&&gd(e,t)&&(ld(e.prev,e,t.prev)||ld(e,t.prev,t))||ud(e,t)&&ld(e.prev,e,e.next)>0&&ld(t.prev,t,t.next)>0)}function ld(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ud(e,t){return e.x===t.x&&e.y===t.y}function dd(e,t,n,r){let i=pd(ld(e,t,n)),a=pd(ld(e,t,r)),o=pd(ld(n,r,e)),s=pd(ld(n,r,t));return!!(i!==a&&o!==s||i===0&&fd(e,n,t)||a===0&&fd(e,r,t)||o===0&&fd(n,e,r)||s===0&&fd(n,t,r))}function fd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function pd(e){return e>0?1:e<0?-1:0}function md(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&dd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function hd(e,t){return ld(e.prev,e,e.next)<0?ld(e,t,e.next)>=0&&ld(e,e.prev,t)>=0:ld(e,t,e.prev)<0||ld(e,e.next,t)<0}function gd(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function _d(e,t){let n=bd(e.i,e.x,e.y),r=bd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function vd(e,t,n,r){let i=bd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function yd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function bd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xd(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Sd=class{static triangulate(e,t,n=2){return gu(e,t,n)}},Cd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];wd(e),Td(n,e);let a=e.length;t.forEach(wd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Td(n,t[e]);let o=Sd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function wd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Td(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ed=class e extends su{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ef=class e extends ic{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new _s(p,3)),this.setAttribute(`normal`,new _s(m,3)),this.setAttribute(`uv`,new _s(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},tf=class e extends ic{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new _s(s,3)),this.setAttribute(`normal`,new _s(c,3)),this.setAttribute(`uv`,new _s(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},nf=class e extends ic{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new _s(p,3)),this.setAttribute(`normal`,new _s(m,3)),this.setAttribute(`uv`,new _s(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},rf=class e extends ic{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new _s(c,3)),this.setAttribute(`normal`,new _s(l,3)),this.setAttribute(`uv`,new _s(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function af(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(sf(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(sf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function of(e){let t={};for(let n=0;n<e.length;n++){let r=af(e[n]);for(let e in r)t[e]=r[e]}return t}function sf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function lf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oi.workingColorSpace}var uf={clone:af,merge:of},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pf=class extends uc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=af(e.uniforms),this.uniformsGroups=cf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new _i().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Si().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mf=class extends pf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},hf=class extends uc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gf=class extends uc{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_f=class extends uc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Sn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vf=class extends uc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sf=class extends xf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yn,endingEnd:yn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case bn:i=e,o=2*t-n;break;case xn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case bn:a=e,s=2*n-t;break;case xn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cf=class extends xf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wf=class extends xf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tf=class extends xf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tp(n,t,g,y,r);i[p]=Ef(x,o,_,b,m)}return i}};function Ef(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ep(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ef(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ep(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var np=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yf(t,this.TimeBufferType),this.values=yf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yf(e.times,Array),values:yf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bf(e.settings)&&(n.settings={inTangents:yf(e.settings.inTangents,Array),outTangents:yf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hn:t=this.InterpolantFactoryMethodDiscrete;break;case gn:t=this.InterpolantFactoryMethodLinear;break;case _n:t=this.InterpolantFactoryMethodSmooth;break;case vn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hn;case this.InterpolantFactoryMethodLinear:return gn;case this.InterpolantFactoryMethodSmooth:return _n;case this.InterpolantFactoryMethodBezier:return vn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bf(this.settings)&&(rp(this.settings.inTangents,e),rp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bf(this.settings)&&(ip(this.settings.inTangents,e),ip(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ar(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_n,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ip(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}np.prototype.ValueTypeName=``,np.prototype.TimeBufferType=Float32Array,np.prototype.ValueBufferType=Float32Array,np.prototype.DefaultInterpolation=gn;var ap=class extends np{constructor(e,t,n){super(e,t,n)}};ap.prototype.ValueTypeName=`bool`,ap.prototype.ValueBufferType=Array,ap.prototype.DefaultInterpolation=hn,ap.prototype.InterpolantFactoryMethodLinear=void 0,ap.prototype.InterpolantFactoryMethodSmooth=void 0;var op=class extends np{constructor(e,t,n,r){super(e,t,n,r)}};op.prototype.ValueTypeName=`color`;var sp=class extends np{constructor(e,t,n,r){super(e,t,n,r)}};sp.prototype.ValueTypeName=`number`;var cp=class extends xf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ei.slerpFlat(i,0,a,c-o,a,c,s);return i}},lp=class extends np{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cp(this.times,this.values,this.getValueSize(),e)}};lp.prototype.ValueTypeName=`quaternion`,lp.prototype.InterpolantFactoryMethodSmooth=void 0;var up=class extends np{constructor(e,t,n){super(e,t,n)}};up.prototype.ValueTypeName=`string`,up.prototype.ValueBufferType=Array,up.prototype.DefaultInterpolation=hn,up.prototype.InterpolantFactoryMethodLinear=void 0,up.prototype.InterpolantFactoryMethodSmooth=void 0;var dp=class extends np{constructor(e,t,n,r){super(e,t,n,r)}};dp.prototype.ValueTypeName=`vector`;var fp=class extends wa{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pp=class extends fp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(wa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mp=new Si,hp=new K,gp=new K,_p=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=fe,this.map=null,this.mapPass=null,this.matrix=new Si,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cl,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new _i(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(hp),gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vp=new K,yp=new ei,bp=new K,xp=class extends wa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Si,this.projectionMatrix=new Si,this.projectionMatrixInverse=new Si,this.coordinateSystem=rr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vp,yp,bp),bp.x===1&&bp.y===1&&bp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vp,yp,bp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vp,yp,bp),bp.x===1&&bp.y===1&&bp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vp,yp,bp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sp=new K,Cp=new G,wp=new G,Tp=class extends xp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sp.x,Sp.y).multiplyScalar(-e/Sp.z),Sp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sp.x,Sp.y).multiplyScalar(-e/Sp.z)}getViewSize(e,t){return this.getViewBounds(e,Cp,wp),t.subVectors(wp,Cp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ep=class extends xp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},em=class extends _p{constructor(){super(new Ep(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tm=class extends fp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(wa.DEFAULT_UP),this.updateMatrix(),this.target=new wa,this.shadow=new em}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},nm=-90,rm=1,im=class extends wa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tp(nm,rm,e,t);r.layers=this.layers,this.add(r);let i=new Tp(nm,rm,e,t);i.layers=this.layers,this.add(i);let a=new Tp(nm,rm,e,t);a.layers=this.layers,this.add(a);let o=new Tp(nm,rm,e,t);o.layers=this.layers,this.add(o);let s=new Tp(nm,rm,e,t);s.layers=this.layers,this.add(s);let c=new Tp(nm,rm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},am=class extends Tp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},om=RegExp(`[\\[\\]\\.:\\/]`,`g`),sm=`[^\\[\\]\\.:\\/]`,cm=`((?:WC+[\\/:])*)`.replace(`WC`,sm),lm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sm),um=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sm),dm=RegExp(`^`+cm+`([^\\[\\]:\\/]+)?`+lm+um+`$`),fm=[`material`,`materials`,`bones`,`map`],pm=[`__proto__`,`constructor`,`prototype`],mm=class{constructor(e,t,n){let r=n||hm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(om,``)}static parseTrackName(e){let t=dm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);fm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(pm.includes(r)||pm.includes(n.objectIndex)||pm.includes(i)||pm.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hm.Composite=mm,hm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hm.prototype.GetterByBindingType=[hm.prototype._getValue_direct,hm.prototype._getValue_array,hm.prototype._getValue_arrayElement,hm.prototype._getValue_toArray],hm.prototype.SetterByBindingTypeAndVersioning=[[hm.prototype._setValue_direct,hm.prototype._setValue_direct_setNeedsUpdate,hm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hm.prototype._setValue_array,hm.prototype._setValue_array_setNeedsUpdate,hm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hm.prototype._setValue_arrayElement,hm.prototype._setValue_arrayElement_setNeedsUpdate,hm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hm.prototype._setValue_fromArray,hm.prototype._setValue_fromArray_setNeedsUpdate,hm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gm=new Si,_m=class{constructor(e,t,n=0,r=1/0){this.ray=new hc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return gm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gm),this}intersectObject(e,t=!0,n=[]){return ym(e,this,n,t),n.sort(vm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ym(e[r],this,n,t);return n.sort(vm),n}};function vm(e,t){return e.distance-t.distance}function ym(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ym(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var bm=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function xm(e){Math.abs(e)>65504&&H(`DataUtils.toHalfFloat(): Value out of range.`),e=W(e,-65504,65504),bm.floatView[0]=e;let t=bm.uint32View[0],n=t>>23&511;return bm.baseTable[n]+((t&8388607)>>bm.shiftTable[n])}function Sm(e){let t=e>>10;return bm.uint32View[0]=bm.mantissaTable[bm.offsetTable[t]+(e&1023)]+bm.exponentTable[t],bm.floatView[0]}var Cm=class{static toHalfFloat(e){return xm(e)}static fromHalfFloat(e){return Sm(e)}};function wm(e,t,n,r){let i=Tm(r);switch(n){case Te:return e*t;case nt:case rt:return e*t/i.components*i.byteLength;case it:case at:return e*t*2/i.components*i.byteLength;case Ee:return e*t*3/i.components*i.byteLength;case et:case ot:return e*t*4/i.components*i.byteLength;case B:case st:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case V:case ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ut:case ft:return Math.max(e,16)*Math.max(t,8)/4;case lt:case dt:return Math.max(e,8)*Math.max(t,8)/2;case pt:case mt:case gt:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ht:case vt:case yt:case bt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case St:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ct:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case wt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Tt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Et:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case en:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case nn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case rn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case an:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case on:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case sn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case cn:case ln:case un:return Math.ceil(e/4)*Math.ceil(t/4)*16;case dn:case fn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case pn:case mn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Tm(e){switch(e){case fe:case pe:return{byteLength:1,components:1};case he:case me:case ye:return{byteLength:2,components:1};case be:case xe:return{byteLength:2,components:4};case _e:case ge:case ve:return{byteLength:4,components:1};case Ce:case we:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Em(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function eh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},th=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new El(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ru(5,5,5),i=new pf({name:`CubemapFromEquirect`,uniforms:af(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new sl(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=le),new im(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},nh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new im(1,10,null),this._boxMesh=new sl(new ru(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ah(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rh(e,t,n){return new th(e,{minFilter:de,generateMipmaps:t,type:ye,colorSpace:wn,depthBuffer:n})}function ih(e,t,n){return new pf({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ah(e){return ih(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function oh(e){return ih(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sh=256,ch=256,lh=512,uh=class{constructor(e){this._cubeMapGenerator=new nh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Sr(6/i),16),sh),o=Math.min(2*a,ch),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rh(a,!1,!1),n.texture.minFilter=le);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dh());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sr(n),ch),lh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dh(){return ih(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},fh={basic:{uniforms:of([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:of([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:of([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:of([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:of([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:of([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:of([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:of([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:of([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:of([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:of([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:of([X.common,X.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:of([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};fh.physical={uniforms:of([fh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var ph={r:0,b:0,g:0},mh=new Si,hh=new q;hh.set(-1,0,0,0,1,0,0,0,1);function gh(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new uh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(ph,lf(e)),n.buffers.color.setClear(ph.r,ph.g,ph.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new sl(new ru(1,1,1),new pf({name:`BackgroundCubeMaterial`,uniforms:af(fh.backgroundCube.uniforms),vertexShader:fh.backgroundCube.vertexShader,fragmentShader:fh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hh),l.material.toneMapped=oi.getTransfer(i.colorSpace)!==En,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new sl(new ef(2,2),new pf({name:`BackgroundMaterial`,uniforms:af(fh.background.uniforms),vertexShader:fh.background.vertexShader,fragmentShader:fh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=oi.getTransfer(i.colorSpace)!==En,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function _h(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function vh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function yh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function bh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cc,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var xh=256,Sh=3,Ch=20,wh=256,Th=16,Eh=3,eg=new K,tg=new J,ng=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=eg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(tg));let h=new im(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xh,Sr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rh(e,!1,!1),n=Math.log2(e)-Sh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rg(),this._integrationMaterial=ig());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Th);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Eh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ag());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function rg(){return ih(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wh}u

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
	`)}function ig(){return ih(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Th}},`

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
	`)}function ag(){return ih(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ch}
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
	`)}function og(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new th(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ng(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ng(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function sg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?gs:hs)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function lg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ug(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function dg(e,t,n){let r=new WeakMap,i=new _i;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new bi(h,p,m,u);g.type=ve,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function fg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var pg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mg(e,t,n,r,i,a){let o=new yi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ic;u.setAttribute(`position`,new _s([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _s([0,2,0,0,2,0],2));let d=new mf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new sl(u,d),p=new Ep(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new yi(t,n,{type:ye,depthBuffer:!1,stencilBuffer:!1}),c=new yi(t,n,{type:ye,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new eu(t,n),a===!0&&(l.format=tt,l.type=Se)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},oi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var hg=new gi,gg=new eu(1,1),_g=new tu(1),vg=new bi,yg=new xi,bg=new El,xg=[],Sg=[],Cg=new Float32Array(16),wg=new Float32Array(9),Tg=new Float32Array(4);function Eg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xg[i];if(a===void 0&&(a=new Float32Array(i),xg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function e_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function t_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function n_(e,t){let n=Sg[t];n===void 0&&(n=new Int32Array(t),Sg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function r_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function i_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e_(n,t))return;e.uniform2fv(this.addr,t),t_(n,t)}}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(e_(n,t))return;e.uniform3fv(this.addr,t),t_(n,t)}}function o_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e_(n,t))return;e.uniform4fv(this.addr,t),t_(n,t)}}function s_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),t_(n,t)}else{if(e_(n,r))return;Tg.set(r),e.uniformMatrix2fv(this.addr,!1,Tg),t_(n,r)}}function c_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),t_(n,t)}else{if(e_(n,r))return;wg.set(r),e.uniformMatrix3fv(this.addr,!1,wg),t_(n,r)}}function l_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),t_(n,t)}else{if(e_(n,r))return;Cg.set(r),e.uniformMatrix4fv(this.addr,!1,Cg),t_(n,r)}}function u_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e_(n,t))return;e.uniform2iv(this.addr,t),t_(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e_(n,t))return;e.uniform3iv(this.addr,t),t_(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e_(n,t))return;e.uniform4iv(this.addr,t),t_(n,t)}}function m_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function h_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e_(n,t))return;e.uniform2uiv(this.addr,t),t_(n,t)}}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e_(n,t))return;e.uniform3uiv(this.addr,t),t_(n,t)}}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e_(n,t))return;e.uniform4uiv(this.addr,t),t_(n,t)}}function v_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function y_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?v_(gg):hg,n.setTexture2D(t||a,i)}function b_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yg,i)}function x_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?v_(_g):bg,n.setTextureCube(t||a,i)}function S_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vg,i)}function C_(e){switch(e){case 5126:return r_;case 35664:return i_;case 35665:return a_;case 35666:return o_;case 35674:return s_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return u_;case 35667:case 35671:return d_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return h_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return S_}}function w_(e,t){e.uniform1fv(this.addr,t)}function T_(e,t){let n=Eg(t,this.size,2);e.uniform2fv(this.addr,n)}function E_(e,t){let n=Eg(t,this.size,3);e.uniform3fv(this.addr,n)}function e1(e,t){let n=Eg(t,this.size,4);e.uniform4fv(this.addr,n)}function t1(e,t){let n=Eg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function n1(e,t){let n=Eg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function r1(e,t){let n=Eg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function i1(e,t){e.uniform1iv(this.addr,t)}function a1(e,t){e.uniform2iv(this.addr,t)}function o1(e,t){e.uniform3iv(this.addr,t)}function s1(e,t){e.uniform4iv(this.addr,t)}function c1(e,t){e.uniform1uiv(this.addr,t)}function l1(e,t){e.uniform2uiv(this.addr,t)}function u1(e,t){e.uniform3uiv(this.addr,t)}function d1(e,t){e.uniform4uiv(this.addr,t)}function f1(e,t,n){let r=this.cache,i=t.length,a=n_(n,i),o;e_(r,a)||(e.uniform1iv(this.addr,a),t_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?v_(gg):hg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function p1(e,t,n){let r=this.cache,i=t.length,a=n_(n,i);e_(r,a)||(e.uniform1iv(this.addr,a),t_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yg,a[e])}function m1(e,t,n){let r=this.cache,i=t.length,a=n_(n,i),o;e_(r,a)||(e.uniform1iv(this.addr,a),t_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?v_(_g):bg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function h1(e,t,n){let r=this.cache,i=t.length,a=n_(n,i);e_(r,a)||(e.uniform1iv(this.addr,a),t_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vg,a[e])}function g1(e){switch(e){case 5126:return w_;case 35664:return T_;case 35665:return E_;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return r1;case 5124:case 35670:return i1;case 35667:case 35671:return a1;case 35668:case 35672:return o1;case 35669:case 35673:return s1;case 5125:return c1;case 36294:return l1;case 36295:return u1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return h1}}var _1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C_(t.type)}},v1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g1(t.type)}},y1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},b1=/(\w+)(\])?(\[|\.)?/g;function x1(e,t){e.seq.push(t),e.map[t.id]=t}function S1(e,t,n){let r=e.name,i=r.length;for(b1.lastIndex=0;;){let a=b1.exec(r),o=b1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){x1(n,l===void 0?new _1(s,e,t):new v1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new y1(s),x1(n,e)),n=e}}}var C1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);S1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function w1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var T1=37297,E1=0;function e0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var t0=new q;function n0(e){oi._getMatrix(t0,oi.workingColorSpace,e);let t=`mat3( ${t0.elements.map(e=>e.toFixed(4))} )`;switch(oi.getTransfer(e)){case Tn:return[t,`LinearTransferOETF`];case En:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function r0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+e0(e.getShaderSource(t),r)}return i}var i0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},a0=new K;function o0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function s0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function c0(e){return e!==``}function l0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function u0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d0=/^[ \t]*#include +<([\w\d./]+)>/gm;function f0(e){return e.replace(d0,p0)}function p0(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return f0(n)}var m0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h0(e){return e.replace(m0,g0)}function g0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var v0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},y0={302:`ENVMAP_MODE_REFRACTION`},b0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function x0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return v0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:y0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:b0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(c0).join(`
`),p=o0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c0).join(`
`)).length>0&&(g+=`
`)):(h=[_0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(c0).join(`
`),g=[_0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=i0[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=n0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(oi.getLuminanceCoefficients(a0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${a0.x.toFixed(4)}, ${a0.y.toFixed(4)}, ${a0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(c0).join(`
`)),o=f0(o),o=l0(o,n),o=u0(o,n),s=f0(s),s=l0(s,n),s=u0(s,n),o=h0(o),s=h0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=w1(i,i.VERTEX_SHADER,v),x=w1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=r0(i,b,`vertex`),n=r0(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new C1(i,m),w=s0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,T1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=E1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var S0=0,C0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new w0(e),t.set(e,n)),n}},w0=class{constructor(e){this.id=S0++,this.code=e,this.usedTimes=0}};function T0(e,t,n,r,i,a){let o=new oa,s=new C0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=fh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,I=!!x,te=I&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,R=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,et=!!i.specularIntensityMap,z=he&&!!i.transmissionMap,tt=he&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,B=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(B=e.toneMapping);let st=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,V={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:oi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:te,envMapMaxLod:te?st.length-1:null,envMapSize:te?st[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:L,displacementMap:R,emissiveMap:ae,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:et,transmission:he,transmissionMap:z,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:R&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:z&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:B,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&oi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&oi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=fh[t];n=uf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new x0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function E0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ev(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ev),r.length>1&&r.sort(t||tv),i.length>1&&i.sort(t||tv)}}}function rv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new nv,e.set(t,[i])):n>=r.length?(i=new nv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function iv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new J};break;case`SpotLight`:n={position:new K,direction:new K,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function av(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ov=0;function sv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function cv(e){let t=new iv,n=av(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new Si,o=new Si;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(sv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ov++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function lv(e){let t=new cv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function uv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new lv(e),t.set(n,[a])):r>=i.length?(a=new lv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,pv=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],mv=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],hv=new Si,gv=new K,_v=new K;function vv(e,t,n){let r=new Cl,i=new G,a=new G,o=new _i,s=new _f,c=new vf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new pf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ic;m.setAttribute(`position`,new ms(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new sl(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new yi(i.x,i.y,{format:it,type:ye,minFilter:le,magFilter:le,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new eu(i.x,i.y,ve),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=z,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=oe,d.map.depthTexture.magFilter=oe}else l.isPointLight?(d.map=new th(i.x),d.map.depthTexture=new tu(i.x,_e)):(d.map=new yi(i.x,i.y),d.map.depthTexture=new eu(i.x,i.y,_e)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=z,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=le,d.map.depthTexture.magFilter=le):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=oe,d.map.depthTexture.magFilter=oe);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),gv.setFromMatrixPosition(l.matrixWorld),e.position.copy(gv),_v.copy(e.position),_v.add(pv[t]),e.up.copy(mv[t]),e.lookAt(_v),e.updateMatrixWorld(),n.makeTranslation(-gv.x,-gv.y,-gv.z),hv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(hv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new yi(i.x,i.y,{format:it,type:ye}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function yv(e,t){let n=new function(){let t=!1,n=new _i,r=null,i=new _i(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),I=new _i().fromArray(F),te=new _i().fromArray(ee);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),ie(e.CULL_FACE),oe(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let R={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};R[103]=e.MIN,R[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(R[n],R[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?L(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:L,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function bv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):or(`canvas`)}function v(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Tn:oi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function I(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[L]:e.REPEAT,[R]:e.CLAMP_TO_EDGE,[ae]:e.MIRRORED_REPEAT},ne={[oe]:e.NEAREST,[se]:e.NEAREST_MIPMAP_NEAREST,[ce]:e.NEAREST_MIPMAP_LINEAR,[le]:e.LINEAR,[ue]:e.LINEAR_MIPMAP_NEAREST,[de]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&dr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=oe,s=s!==1003&&s!==1006&&a.mipmaps.length>0?se:oe),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=oi.getPrimaries(oi.workingColorSpace),r=o.colorSpace===``?null:oi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=we(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===tt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&me(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=wm(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=wm(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Te(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=oi.getPrimaries(oi.workingColorSpace),r=o.colorSpace===``?null:oi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===tt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?I(i.depthTexture,0):ee(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(oi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=I,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function xv(e,t){return{convert:function(n,r=``){let i,a=oi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,wv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pf({vertexShader:Sv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sl(new ef(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tv=class extends mr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new wv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new Tp;T.viewport=new _i;let E=new Tp;E.viewport=new _i;let D=[T,E],O=new am,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new eo,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new eo,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new eo,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?tt:z,a=_.stencil?Se:_e);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new yi(d.textureWidth,d.textureHeight,{format:et,type:fe,depthTexture:new eu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yi(f.framebufferWidth,f.framebufferHeight,{format:et,type:fe,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=vr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,I=new Em;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Tp,o.layers.enable(n),o.viewport=new _i,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new nu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},Ev=new Si,ey=new q;ey.set(-1,0,0,0,1,0,0,0,1);function ty(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ey),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,lf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function ny(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),iy=null;function ay(){return iy===null&&(iy=new ul(ry,16,16,it,ye),iy.name=`DFG_LUT`,iy.minFilter=le,iy.magFilter=le,iy.wrapS=R,iy.wrapT=R,iy.generateMipmaps=!1,iy.needsUpdate=!0),iy}var oy=class{constructor(e={}){let{canvas:t=sr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=fe}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ot,at,rt]),g=new Set([fe,_e,he,Se,be,xe]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Cn;let j=0,M=0,N=null,P=-1,F=null,ee=new _i,I=new _i,te=null,ne=new J(0),re=0,ie=t.width,L=t.height,R=1,ae=null,oe=null,se=new _i(0,0,ie,L),ce=new _i(0,0,ie,L),le=!1,ue=new Cl,pe=new Tl,me=!1,ge=!1,ve=new Si,Ce=new K,we=new _i,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function et(){return N===null?R:1}let z=n;function tt(e,n){return t.getContext(e,n)}let nt,it,B,st,V,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,tn,!1),t.addEventListener(`webglcontextrestored`,nn,!1),t.addEventListener(`webglcontextcreationerror`,rn,!1),z===null){let t=`webgl2`;if((z=tt(t,e))===null)throw tt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Et()}catch(e){throw t.removeEventListener(`webglcontextlost`,tn,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,rn,!1),U(`WebGLRenderer: `+e.message),e}function Et(){nt=new sg(z),nt.init(),Ct=new xv(z,nt),it=new yh(z,nt,e,Ct),B=new yv(z,nt),it.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),O=z.createFramebuffer(),k=z.createFramebuffer(),A=z.createFramebuffer(),st=new ug(z),V=new E0,ct=new bv(z,nt,B,V,it,Ct,st),lt=new og(T),ut=new eh(z),wt=new _h(z,ut),dt=new cg(z,ut,st,wt),ft=new fg(z,dt,ut,wt,st),bt=new dg(z,it,ct),_t=new bh(V),pt=new T0(T,lt,nt,it,wt,_t),mt=new ty(T,V),ht=new rv,gt=new uv(nt),yt=new gh(T,lt,B,ft,p,s),vt=new vv(T,ft,it),Tt=new ny(z,st,it,B),xt=new vh(z,nt,st),St=new lg(z,nt,st),st.programs=pt.programs,T.capabilities=it,T.extensions=nt,T.properties=V,T.renderLists=ht,T.shadowMap=vt,T.state=B,T.info=st}m!==1009&&(w=new mg(m,t.width,t.height,o,r,i));let en=new Tv(T,z);this.xr=en,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(e){e!==void 0&&e!==R&&(R=e,this.setSize(ie,L,!1))},this.getSize=function(e){return e.set(ie,L)},this.setSize=function(e,n,r=!0){en.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(ie=e,L=n,t.width=Math.floor(e*R),t.height=Math.floor(n*R),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ie*R,L*R).floor()},this.setDrawingBufferSize=function(e,n,r){ie=e,L=n,R=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),B.viewport(ee.copy(se).multiplyScalar(et()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),B.scissor(I.copy(ce).multiplyScalar(et()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){B.setScissorTest(le=e)},this.setOpaqueSort=function(e){ae=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=yt.getClearColor(),r=yt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tn,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,rn,!1),w!==null&&w.dispose(),yt.dispose(),ht.dispose(),gt.dispose(),ct.dispose(),V.dispose(),lt.dispose(),ft.dispose(),dt.dispose(),wt.dispose(),Tt.dispose(),pt.dispose(),en.dispose(),en.removeEventListener(`sessionstart`,cn),en.removeEventListener(`sessionend`,ln),un.stop()};function tn(e){e.preventDefault(),lr(`WebGLRenderer: Context Lost.`),E=!0}function nn(){lr(`WebGLRenderer: Context Restored.`),E=!1;let e=st.autoReset,t=vt.enabled,n=vt.autoUpdate,r=vt.needsUpdate,i=vt.type;Et(),st.autoReset=e,vt.enabled=t,vt.autoUpdate=n,vt.needsUpdate=r,vt.type=i}function rn(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function an(e){let t=e.target;t.removeEventListener(`dispose`,an),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){pt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&pt.releaseShaderCache(e)})(e),V.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=xn(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=dt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;wt.setup(i,r,s,n,c);let h,g=xt;if(c!==null&&(h=ut.get(c),(g=St).setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*et()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*et()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(nt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ut.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function on(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&_t.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,_n(e,t,r),e.side=0,e.needsUpdate=!0,_n(e,t,r),e.side=2):_n(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=gt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(me=_t.init(this.clippingPlanes,ge))===!0&&_t.setGlobalState(this.clippingPlanes,t),D!==null&&vt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];on(o,n,t,e),r.add(o)}else on(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}nt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let sn=null;function cn(){un.stop()}function ln(){un.start()}let un=new Em;un.setAnimationLoop(function(e){sn&&sn(e)}),typeof self<`u`&&un.setContext(self),this.setAnimationLoop=function(e){sn=e,en.setAnimationLoop(e),e===null?un.stop():un.start()},en.addEventListener(`sessionstart`,cn),en.addEventListener(`sessionend`,ln),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=en.enabled===!0&&en.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),en.enabled===!0&&en.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(en.cameraAutoUpdate===!0&&en.updateCamera(t),t=en.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=gt.get(e,C.length),x.init(t),x.state.textureUnits=ct.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):ue.setFromProjectionMatrix(ve,rr,t.reversedDepth),ge=this.localClippingEnabled,me=_t.init(this.clippingPlanes,ge),b=ht.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,en.enabled===!0&&en.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&dn(e,t,-1/0,T.sortObjects)}dn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ae,oe),(Ee=en.enabled===!1||en.isPresenting===!1||en.hasDepthSensing()===!1)&&yt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&_t.beginShadows();let i=x.state.shadowsArray;if(vt.render(i,e,t),me===!0&&_t.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)pn(n,r,e,i[t]);Ee&&yt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];fn(b,e,n,n.viewport)}}else r.length>0&&pn(n,r,e,t),Ee&&yt.render(e),fn(b,e,t)}N!==null&&M===0&&(ct.updateMultisampleRenderTarget(N),ct.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),wt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],ct.setTextureUnits(x.state.textureUnits),me===!0&&_t.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function dn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=ft.update(e),a=e.material;a.visible&&b.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ft.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,we.z,s,t)}}else a.visible&&b.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)dn(i[e],t,n,r)}function fn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&_t.setGlobalState(T.clippingPlanes,n),r&&B.viewport(ee.copy(r)),i.length>0&&mn(i,t,n),a.length>0&&mn(a,t,n),o.length>0&&mn(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function pn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=nt.has(`EXT_color_buffer_half_float`)||nt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new yi(1,1,{generateMipmaps:!0,type:e?ye:fe,minFilter:de,samples:Math.max(4,it.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),(re=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ee&&yt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&_t.setGlobalState(T.clippingPlanes,r),mn(e,n,r),ct.updateMultisampleRenderTarget(a),ct.updateRenderTargetMipmap(a),nt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,hn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ct.updateMultisampleRenderTarget(a),ct.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,re),d!==void 0&&(r.viewport=d),T.toneMapping=u}function mn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&hn(o,t,n,s,l,c)}}function hn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function gn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function _n(e,t,n){t.isScene!==!0&&(t=Te);let r=V.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=pt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=pt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=lt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,an),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return bn(e,s),d}else s.uniforms=pt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=pt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=_t.uniform),bn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=gn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function vn(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=_n(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function yn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=C1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function bn(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function xn(e,t,n,r,i){t.isScene!==!0&&(t=Te),ct.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:oi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=lt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),b=x.state.lights;if(me===!0&&(ge===!0||e!==F)){let t=e===F&&r.id===P;_t.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==_t.numPlanes||v.numIntersection!==_t.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===gn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?vn(r,t,i,s,h):_n(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(B.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(z,`projectionMatrix`,e.projectionMatrix),A.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(z,Ce.setFromMatrixPosition(e.matrixWorld)),it.logarithmicDepthBuffer&&A.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(z,`sunShadowMap`,b.state.sunShadowMap,ct),b.state.directionalShadowMap.length>0&&A.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,ct),b.state.spotShadowMap.length>0&&A.setValue(z,`spotShadowMap`,b.state.spotShadowMap,ct),b.state.pointShadowMap.length>0&&A.setValue(z,`pointShadowMap`,b.state.pointShadowMap,ct)),i.isSkinnedMesh){A.setOptional(z,i,`bindMatrix`),A.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(z,`boneTexture`,e.boneTexture,ct))}i.isBatchedMesh&&(A.setOptional(z,i,`batchingTexture`),A.setValue(z,`batchingTexture`,i._matricesTexture,ct),A.setOptional(z,i,`batchingIdTexture`),A.setValue(z,`batchingIdTexture`,i._indirectTexture,ct),A.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(z,`batchingColorTexture`,i._colorsTexture,ct));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&bt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=ay()),O){if(A.setValue(z,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Sn(j,k),a&&r.fog===!0&&mt.refreshFogUniforms(j,a),mt.refreshMaterialUniforms(j,r,R,L,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}C1.upload(z,yn(v),j,ct)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(C1.upload(z,yn(v),j,ct),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(z,`center`,i.center),A.setValue(z,`modelViewMatrix`,i.modelViewMatrix),A.setValue(z,`normalMatrix`,i.normalMatrix),A.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Tt.update(n,w),Tt.bind(n,w)}}return w}function Sn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),I.copy(e.scissor),te=e.scissorTest,B.viewport(ee),B.scissor(I),B.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)ct.setupRenderTarget(e);else if(o.__hasExternalTextures)ct.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ct.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ct.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),I.copy(e.scissor),te=e.scissorTest}else ee.copy(se).multiplyScalar(R).round(),I.copy(ce).multiplyScalar(R).round(),te=le;if(n!==0&&(r=O),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ee),B.scissor(I),B.setScissorTest(te),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}P=-1};function wn(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=it.textureFormatReadable(e.format),t.__typeReadable=it.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,Ct.convert(c),Ct.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=wn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,Ct.convert(u),Ct.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await fr(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ct.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Ct.convert(t.format),_=Ct.convert(t.type),v;t.isData3DTexture?(ct.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ct.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(ct.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,k),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&ct.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ct.setTextureCube(e,0):e.isData3DTexture?ct.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ct.setTexture2DArray(e,0):ct.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,B.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=oi._getDrawingBufferColorSpace(e),t.unpackColorSpace=oi._getUnpackColorSpace()}},sy=e.oceanRadius-e.spotSpread,cy=e=>e.wide===e.deep?{thick:1.3,tuck:.6}:{thick:.8,tuck:.12};function ly({wide:t,deep:n},r){let[i,a]=[t*e.spotSpread,n*e.spotSpread],[o,s]=[Math.cos(r),Math.sin(r)],c=Math.hypot(i*o,a*s);return{x:i*i*o/c,z:a*a*s/c}}var uy=Array.from({length:72},(e,t)=>t/72*Math.PI*2);function dy(e,t,n=0){let{x:r,z:i}=ly(e,t),a=sy-n;return{x:r+Math.cos(t)*a,z:i+Math.sin(t)*a}}var fy=.01;function py(e,{x:t,z:n},r){let{thick:i,tuck:a}=cy(e),o=1/0;for(let s of uy){let[c,l]=[Math.cos(s),Math.sin(s)],u=dy(e,s,fy),d=(u.x-t)*c+(u.z-n)*l;for(let e of r){let t=e.x*c+e.z*l;t>0&&(o=Math.min(o,(d+a*e.y/i)/t))}}return o}function my(e,{x:t,z:n}){return Math.min(...uy.map(r=>{let i=dy(e,r);return(i.x-t)*Math.cos(r)+(i.z-n)*Math.sin(r)}))}function hy(t,n=1){let r=e.spotSpread/(e.oceanRadius*n);return{x:t.x*r,z:t.z*r}}var gy={room:(e,t)=>1-Math.hypot(e,t),share:(e,t)=>Math.hypot(e,t),inwards(e,t){let n=Math.hypot(e,t)||1;return{x:-e/n,z:-t/n}},within(e,t,n){let r=Math.min(1,(1-n)/(Math.hypot(e,t)||1));return{x:e*r,z:t*r}}},_y=(t,n)=>{let{x:r,z:i}=dy(t,n);return(r*Math.cos(n)+i*Math.sin(n))/e.oceanRadius};function vy(e){let t=uy.map(t=>({angle:t,x:Math.cos(t),z:Math.sin(t),edge:_y(e,t)})),n=(n,r,i)=>{let a=0,o=-1/0;for(let e of t){let t=i(n*e.x+r*e.z,e.edge);t>o&&([a,o]=[e.angle,t])}let s=t=>i(n*Math.cos(t)+r*Math.sin(t),_y(e,t));for(let e of[.08,.008,8e-4]){let[t,n]=[s(a-e),s(a+e)],r=t+n-2*o;if(r>-1e-14)break;let i=a+Math.max(-1,Math.min(1,(t-n)/(2*r)))*e,c=s(i);c>o&&([a,o]=[i,c])}return{angle:a,most:o}},r=(e,t)=>n(e,t,(e,t)=>e-t),i=e=>({x:-Math.cos(e),z:-Math.sin(e)});return{room:(e,t)=>-r(e,t).most,share:(e,t)=>n(e,t,(e,t)=>e/t).most,inwards:(e,t)=>i(r(e,t).angle),within(e,t,n){for(let a=0;a<4;a++){let{angle:a,most:o}=r(e,t),s=n+o;if(s<=1e-9)break;let c=i(a);[e,t]=[e+c.x*s,t+c.z*s]}return{x:e,z:t}}}}var yy=(t=e.seas.keyboard)=>t.wide===1&&t.deep===1?gy:vy(t),by=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function xy(e){let t=[...e],n=[];for(;t.length;){let e=[t.pop()];for(let n of e)for(let r=t.length-1;r>=0;r--)by(n,t[r])<=n.r+t[r].r&&e.push(...t.splice(r,1));n.push(e)}return n}var Sy=.1,Cy=.02,wy=.8,Ty=.3,Ey=.3,e2=.18,t2=.05,n2=.22,r2=.1,i2=.35,a2=.16,o2=.9,s2=1.5,c2=.04,l2=.3,u2=.9,d2=60;function f2({wide:t,deep:n}){let{round:r,upright:i,sideways:a}=e.clouds.skies;return t===n?r:t<n?i:a}function p2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ic;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=m2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=m2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function m2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ve:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ms(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var h2=.52,g2=.75,_2=`0.46, 0.55, 0.72`,v2=160,y2=e.oceanRadius*2.1,b2=[1,1],x2=b2.reduce((e,t)=>e+t)+1,S2=new ul(new Uint8Array(25600),v2,v2,nt);S2.minFilter=S2.magFilter=le;var C2=S2.image.data,w2=e=>(e/y2+.5)*v2-.5;function T2({left:e,top:t,wide:n,dark:r},i,a){let[o,s,c,l,u,d]=[i[a],i[a+1],i[a+2],i[a+3],i[a+4],i[a+5]],f=(c-o)*(d-s)-(u-o)*(l-s);if(Math.abs(f)<1e-6)return;let[p,m]=[Math.max(o,c,u),Math.max(s,l,d)];for(let i=Math.ceil(Math.min(s,l,d));i<=m;i++)for(let a=Math.ceil(Math.min(o,c,u));a<=p;a++){let p=((a-o)*(d-s)-(u-o)*(i-s))/f,m=((c-o)*(i-s)-(a-o)*(l-s))/f;p>=0&&m>=0&&p+m<=1&&(r[(i-t)*n+a-e]=1)}}function E2({dark:e},t,n,r,i,a){let o=new Float32Array(r);for(let s=0;s<n;s++){for(let t=0;t<r;t++)o[t]=e[s*i+t*a];for(let n=0;n<r;n++){let c=0;for(let e=Math.max(0,n-t);e<=Math.min(r-1,n+t);e++)c+=o[e];e[s*i+n*a]=c/(t*2+1)}}}function e4(e,t,n){let r=[];e.updateMatrixWorld(!0),e.traverseVisible(e=>void(e instanceof sl&&r.push(e)));let i=({geometry:e})=>e.index?.count??e.attributes.position.count,a=new Float32Array(r.reduce((e,t)=>e+i(t),0)*2),o=0,[s,c,l,u]=[1/0,1/0,-1/0,-1/0];for(let e of r){let r=e.geometry.attributes.position.array,d=e.geometry.index?.array,f=e.matrixWorld.elements,p=i(e);for(let e=0;e<p;e+=3){let i=-1/0;for(let s=0;s<3;s++){let c=(d?d[e+s]:e+s)*3,[l,u,p]=[r[c],r[c+1],r[c+2]];i=Math.max(i,f[1]*l+f[5]*u+f[9]*p+f[13]),a[o+s*2]=w2(t.x+(f[0]*l+f[4]*u+f[8]*p+f[12])*n),a[o+s*2+1]=w2(t.z+(f[2]*l+f[6]*u+f[10]*p+f[14])*n)}if(!(i<h2))for(let e=o+6;o<e;o+=2)s=Math.min(s,a[o]),l=Math.max(l,a[o]),c=Math.min(c,a[o+1]),u=Math.max(u,a[o+1])}}if(!o)return{left:0,top:0,wide:0,deep:0,dark:new Float32Array};[s,c]=[Math.floor(s)-x2,Math.floor(c)-x2];let[d,f]=[Math.ceil(l)+x2+1-s,Math.ceil(u)+x2+1-c],p={left:s,top:c,wide:d,deep:f,dark:new Float32Array(d*f)};for(let e=0;e<o;e+=6)T2(p,a,e);for(let e of b2)E2(p,e,f,d,d,1),E2(p,e,d,f,1,d);return p}var t4=new Map,n4=new Float32Array(25600);function r4(...e){for(let[t,n]of e)n>0?t4.set(t,n):t4.delete(t);let t=e.map(([e])=>e).filter(e=>e.wide);if(!t.length)return;let n=Math.max(0,Math.min(...t.map(e=>e.left))),r=Math.max(0,Math.min(...t.map(e=>e.top))),i=Math.min(v2,Math.max(...t.map(e=>e.left+e.wide))),a=Math.min(v2,Math.max(...t.map(e=>e.top+e.deep)));for(let e=r;e<a;e++)n4.fill(1,e*v2+n,e*v2+i);for(let[e,t]of t4){let[o,s]=[Math.max(n,e.left),Math.min(i,e.left+e.wide)];for(let n=Math.max(r,e.top);n<Math.min(a,e.top+e.deep);n++){let r=(n-e.top)*e.wide-e.left;for(let i=o;i<s;i++)n4[n*v2+i]*=1-e.dark[r+i]*t}}for(let e=r;e<a;e++)for(let t=e*v2+n;t<e*v2+i;t++)C2[t]=Math.round((1-n4[t])*255);S2.needsUpdate=!0}function i4(e){let[t,n]=[e.onBeforeCompile,e.clone];return Object.assign(e,{onBeforeCompile:(n,r)=>{t.call(e,n,r),n.uniforms.groundShade={value:S2},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vStands;`).replace(`#include <project_vertex>`,`#include <project_vertex>
          vec4 stands = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            stands = instanceMatrix * stands;
          #endif
          vStands = (modelMatrix * stands).xyz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vStands;
uniform sampler2D groundShade;`).replace(`#include <opaque_fragment>`,`float up = dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
          float under = texture2D(groundShade, vStands.xz / ${y2.toFixed(1)} + 0.5).r;
          under *= (1.0 - smoothstep(${h2}, ${g2}, vStands.y)) * smoothstep(0.5, 0.9, up);
          outgoingLight *= mix(vec3(1.0), vec3(${_2}), under);
          #include <opaque_fragment>`)},clone:()=>i4(n.call(e))})}var a4=3,o4=`0.53, 0.67, 0.81`,s4={value:Array.from({length:a4},()=>new _i(0,0,1,0))};function c4(e,t,n,r,i){s4.value[e].set(t,n,r,i)}function l4(e){let[t,n]=[e.onBeforeCompile,e.clone];return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.shadows=s4,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vGround;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 ground = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          ground = instanceMatrix * ground;
        #endif
        vGround = (modelMatrix * ground).xz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vGround;
uniform vec4 shadows[${a4}];`).replace(`#include <opaque_fragment>`,`float shade = 0.0;
        for (int i = 0; i < ${a4}; i++) {
          float away = distance(vGround, shadows[i].xy) / shadows[i].z;
          shade = max(shade, shadows[i].w * smoothstep(1.0, 0.6, away));
        }
        outgoingLight *= mix(vec3(1.0), vec3(${o4}), shade);
        #include <opaque_fragment>`)},Object.assign(e,{customProgramCacheKey:()=>`under clouds ${t}`,clone:()=>l4(n.call(e))})}var u4=.65,d4=e=>1-Math.exp(-((e/u4)**3)),f4=.1,p4=.35,m4=2,h4=.3,g4=.15,_4=.25,v4=4.5,y4=.8,b4=.2,x4=.7,S4=e=>Math.exp(-e*e),C4=(e,t,n)=>e.strength*S4((t*e.direction.x+n*e.direction.z-e.along)/p4),w4=(t,n)=>{let{puffSeconds:r,puffSpeed:i}=e.wind,a=(n-t.age*i)/h4;return a>3||a<-3?0:Math.min(1,t.age/_4)*(1-(t.age/r)**3)*t.left*S4(a)},T4=20,E4=e.oceanRadius*2.1,e3=.1,t3=25,n3=4,r3=1.6,i3=.06,a3=.5,o3=[{speed:2.6,x:1.1,z:1.7},{speed:1.9,x:-1.6,z:.9}],s3=new ul(new Uint16Array(800),T4,T4,it,ye);s3.minFilter=s3.magFilter=le;var c3=s3.image.data,l3=e=>((e+.5)/T4-.5)*E4,u3=e=>Math.min(18.999,Math.max(0,(e/E4+.5)*T4-.5)),d3=t=>e.wind.treeLean*d4(t);function f3(e){let[t,n]=[e.onBeforeCompile,e.clone];return Object.assign(e,{onBeforeCompile:(n,r)=>{t.call(e,n,r),n.uniforms.leaning={value:s3},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 sway;
uniform sampler2D leaning;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          if (sway.x > 0.0) {
            vec2 at = (modelMatrix * vec4(transformed, 1.0)).xz;
            vec2 lean = texture2D(leaning, at / ${E4.toFixed(1)} + 0.5).xy;
            // A bent tree is no longer than a straight one.
            transformed += vec3(lean.x, -0.5 * dot(lean, lean), lean.y) * sway.x;
            transformed.y -= dot(lean, sway.yz);
          }`)},clone:()=>f3(n.call(e))})}var p3=.3,m3=Math.cos(Er.degToRad(62)),h3=.7,g3=.2,_3=.5,v3=[1,.85,.55];function y3(e){let t=e.clone;return Object.assign(e,{onBeforeCompile:e=>{let t=Y.lights_lambert_pars_fragment.replace(`saturate( dot( geometryNormal, directLight.direction ) )`,`saturate( ( dot( geometryNormal, directLight.direction ) + ${p3} ) / 1.3 )`);e.fragmentShader=e.fragmentShader.replace(`#include <lights_lambert_pars_fragment>`,t)},clone:()=>y3(t.call(e))})}var b3=l4(f3(i4(y3(new gf({vertexColors:!0}))))),x3=l4(new hf({name:`window`,color:`#ffd76a`,emissive:`#ffb52e`,emissiveIntensity:.35})),S3=25e-5;function C3(e){let t=(e.index?e.toNonIndexed():e).getAttribute(`position`).array,n=t.length/3,r=new Float32Array(n),i=new Float32Array(n);for(let e=0,a=0;e<n;e+=3,a+=9){let n=t[a+3]-t[a],o=t[a+4]-t[a+1],s=t[a+5]-t[a+2],c=t[a+6]-t[a],l=t[a+7]-t[a+1],u=t[a+8]-t[a+2];r[e]=o*u-s*l,r[e+1]=s*c-n*u,r[e+2]=n*l-o*c;let d=Math.sqrt(r[e]**2+r[e+1]**2+r[e+2]**2)||1;for(let t=e;t<e+3;t++)i[t]=r[t]/d}let a=2**Math.ceil(Math.log2(n)),o=new Int32Array(a).fill(-1),s=new Int32Array(n),c=new Int32Array(n);for(let e=0;e<n;e++){let[n,r,i]=[Math.round(t[e*3]/S3),Math.round(t[e*3+1]/S3),Math.round(t[e*3+2]/S3)],l=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&a-1;c[e]=l,s[e]=o[l],o[l]=e}let l=new Float32Array(t.length),u=new Uint8Array(n),d=new Int32Array(n);for(let e=0;e<n;e++){if(u[e])continue;let[n,a,f,p]=[1,0,0,0];d[0]=e,u[e]=1;for(let l=0;l<n;l++){let m=d[l]-d[l]%3;a+=r[m],f+=r[m+1],p+=r[m+2];for(let r=o[c[e]];r>=0;r=s[r]){if(u[r])continue;let a=r-r%3;i[m]*i[a]+i[m+1]*i[a+1]+i[m+2]*i[a+2]<m3||Math.abs(t[r*3]-t[e*3])+Math.abs(t[r*3+1]-t[e*3+1])+Math.abs(t[r*3+2]-t[e*3+2])>S3*3||(u[r]=1,d[n++]=r)}}let m=Math.sqrt(a*a+f*f+p*p)||1;for(let e=0;e<n;e++){let t=d[e]*3;l[t]=a/m,l[t+1]=f/m,l[t+2]=p/m}}return{at:t,looks:l}}var w3=500;function T3(e){let t=new Map;return(...n)=>{let r=n.join(),i=t.get(r);return i||(t.size>=w3&&t.clear(),t.set(r,i=C3(e(...n)))),i}}var E3=[`position`,`normal`,`color`],e6=1.3;function t6(e,{foot:t,tall:n}){let r=new Float32Array(e.length);for(let i=0;i<r.length;i+=3){let a=Math.max(0,(e[i+1]-t[1])/n),o=e6*a**.30000000000000004;r[i]=n*a**e6,r[i+1]=(e[i]-t[0])*o,r[i+2]=(e[i+2]-t[2])*o}return r}var Z=class{pieces=[];add(e,t,{at:n=[0,0,0],scale:r=1,turn:i=[0,0,0],facet:a=h3,bends:o}={}){let{at:s,looks:c}=e instanceof ic?C3(e):e,l=typeof r==`number`?[r,r,r]:r,u=new Si().compose(new K(...n),new ei().setFromEuler(new aa(...i)),new K(...l)),d=u.elements,f=new q().getNormalMatrix(u).elements,p=new J(t),m=new Float32Array(s.length),h=new Float32Array(s.length),g=new Float32Array(s.length),_=1/0,v=-1/0;for(let e=0;e<s.length;e+=3){let t=s[e],n=s[e+1],r=s[e+2];m[e]=d[0]*t+d[4]*n+d[8]*r+d[12],m[e+1]=d[1]*t+d[5]*n+d[9]*r+d[13],m[e+2]=d[2]*t+d[6]*n+d[10]*r+d[14],_=Math.min(_,m[e+1]),v=Math.max(v,m[e+1])}let y=Math.max(1e-6,v-_),b=g3*Math.min(1,y/_3);for(let e=0;e<s.length;e+=3){let t=1-(m[e+1]-_)/y,n=b*t*Math.sqrt(t);g[e]=p.r*(1-n*v3[0]),g[e+1]=p.g*(1-n*v3[1]),g[e+2]=p.b*(1-n*v3[2])}for(let e=0;e<s.length;e+=9){let t=m[e+3]-m[e],n=m[e+4]-m[e+1],r=m[e+5]-m[e+2],i=m[e+6]-m[e],o=m[e+7]-m[e+1],s=m[e+8]-m[e+2],l=n*s-r*o,u=r*i-t*s,d=t*o-n*i,p=a/(Math.sqrt(l*l+u*u+d*d)||1);for(let t=e;t<e+9;t+=3){let e=f[0]*c[t]+f[3]*c[t+1]+f[6]*c[t+2],n=f[1]*c[t]+f[4]*c[t+1]+f[7]*c[t+2],r=f[2]*c[t]+f[5]*c[t+1]+f[8]*c[t+2],i=(1-a)/(Math.sqrt(e*e+n*n+r*r)||1),o=e*i+l*p,s=n*i+u*p,m=r*i+d*p,g=Math.sqrt(o*o+s*s+m*m)||1;h[t]=o/g,h[t+1]=s/g,h[t+2]=m/g}}return this.pieces.push({position:m,normal:h,color:g,sway:o&&t6(m,o)}),this}build(e=b3){let t=new ic,n=this.pieces.reduce((e,t)=>e+t.position.length,0);for(let e of E3){let r=new Float32Array(n),i=0;for(let t of this.pieces)r.set(t[e],i),i+=t[e].length;t.setAttribute(e,new ms(r,3))}if(this.pieces.some(e=>e.sway)){let e=new Float32Array(n),r=0;for(let{sway:t,position:n}of this.pieces)t&&e.set(t,r),r+=n.length;t.setAttribute(`sway`,new ms(e,3))}return this.pieces=[],new sl(t,e)}},n6=(e,t=1)=>new Ed(e,t),r6=(e,t=7,n=5)=>new nf(e,t,n),i6=(e,t=7)=>new ou(e,e*.35,t,1,!0),a6=(e,t,n)=>new ru(e,t,n),o6=(e,t,n,r=8)=>new au(e,t,n,r);function s6(e,t){let n=[],r=[],i=new K(1,0,0);e.forEach((a,o)=>{let s=e[Math.min(o+1,e.length-1)].clone().sub(e[Math.max(o-1,0)]);Math.hypot(s.x,s.z)>1e-4&&i.set(s.z,0,-s.x).normalize();let c=t(o/(e.length-1))/2;for(let e of[-1,0,1])n.push(a.x+i.x*c*e,a.y,a.z+i.z*c*e);if(o===0)return;let[l,u]=[o*3,o*3-3];for(let e of[0,1])r.push(u+e,l+e,u+e+1,l+e,l+e+1,u+e+1)});let a=new ic;return a.setAttribute(`position`,new _s(n,3)),a.setIndex(r),a.computeVertexNormals(),a}function c6(e){e.traverse(e=>{e instanceof sl&&e.geometry.dispose()})}function l6(e,t,n){let r=Math.sin((e+1)*(t*78.233+12.9898))*43758.5453;return n[Math.floor((r-Math.floor(r))*n.length)]}var u6=Math.PI*2,d6=(e,t=1)=>e.reduce((n,r,i)=>{let a=e[(i+1)%e.length];return n+r[0]*a[t]-a[0]*r[t]},0);function f6(e,t=`closed`){let n=e[0].length,r={closed:n-2,dented:n,open:0}[t],i=new Float32Array(((e.length-1)*n*2+r)*9),a=d6(e[0],2)>0,o=0,s=e=>{i[o++]=e[0],i[o++]=e[1],i[o++]=e[2]},c=(e,t,n)=>{s(e),s(a?n:t),s(a?t:n)};for(let t=1;t<e.length;t++)for(let r=0;r<n;r++){let[i,a,o]=[e[t-1],e[t],(r+1)%n];c(i[r],i[o],a[o]),c(i[r],a[o],a[r])}let l=e[e.length-1];if(t===`closed`)for(let e=2;e<n;e++)c(l[0],l[e-1],l[e]);if(t===`dented`){let e=[0,1,2].map(e=>l.reduce((t,n)=>t+n[e],0)/n);l.forEach((t,r)=>c(e,t,l[(r+1)%n]))}return new ic().setAttribute(`position`,new ms(i,3))}var p6=(e,t)=>e.map(([e,n])=>[e,t,n]);function m6(e,t,n=1){return e.flatMap(([r,i],a)=>{let o=typeof t==`number`?t:t[a];if(!o)return[[r,i]];let[s,c]=[e[(a+e.length-1)%e.length],e[(a+1)%e.length]].map(([e,t])=>{let n=Math.min(.5,o/Math.hypot(e-r,t-i));return[(e-r)*n,(t-i)*n]});return Array.from({length:n+1},(e,t)=>{let[a,o]=[(1-t/n)**2,(t/n)**2];return[r+s[0]*a+c[0]*o,i+s[1]*a+c[1]*o]})})}function h6(e,t){let n=Math.sign(d6(e)),r=(e,t)=>{let r=Math.hypot(t[0]-e[0],t[1]-e[1]);return[(e[1]-t[1])/r*n,(t[0]-e[0])/r*n]};return e.map((n,i)=>{let[a,o]=[r(e[(i+e.length-1)%e.length],n),r(n,e[(i+1)%e.length])],s=t/(1+a[0]*o[0]+a[1]*o[1]);return[n[0]+(a[0]+o[0])*s,n[1]+(a[1]+o[1])*s]})}var g6=(e,t,n)=>f6(e.map(([e,n])=>Array.from({length:t},(r,i)=>{let a=i/t*u6;return[Math.sin(a)*e,n,Math.cos(a)*e]})),n);function _6({at:e,looks:t},n){let r=[0,1,2].map(()=>new K),[i,a,o]=r,s=[];for(let t=0;t<e.length;t+=9)if(r.forEach((n,r)=>n.fromArray(e,t+r*3)),n(r,a.clone().sub(i).cross(o.clone().sub(i)).normalize()))for(let e=t;e<t+9;e++)s.push(e);return{at:s.map(t=>e[t]),looks:Float32Array.from(s,e=>t[e])}}var Q=T3(n6),v6=T3(a6),y6=(e,t)=>[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]],b6=T3((e,t,n,r=Math.min(.1,Math.min(e,n)*.14))=>{let i=r?m6(y6(e,n),r):y6(e,n),a=Math.min(r||Math.min(e,n)*.16,t*.42);return f6([p6(i,-t/2),p6(i,t/2-a),p6(h6(i,a),t/2)])}),x6=(e,t,n,r)=>f6([p6(e,-r/2),p6(h6(e,Math.min(.03,r/2,t*.12,n*.12)),r/2)]).rotateX(Math.PI/2),S6=T3((e,t,n)=>x6(m6(y6(e,t),Math.min(e,t)*.26),e,t,n)),C6=T3((e,t,n)=>{let r=Math.min(e*.46,t*.46);return x6(m6(y6(e,t),[r,r,0,0],2),e,t,n)}),w6=T3((e,t)=>g6([[e,-t/2],[e,t/2]],6,`open`)),T6=T3((e,t)=>f6([[.94,-.02],[1,.08],[.55,.55],[.17,.95]].map(([n,r])=>p6(m6(y6(e*n*2,e*n*2),e*n*.4),r*t)))),E6=T3((e,t,n)=>{let r=m6([[-e/2,0],[e/2,0],[0,-t]],[.08,.08,.2]);return f6([p6(r,-n/2),p6(r,n/2-.045),p6(h6(r,.045),n/2)]).rotateX(Math.PI/2)}),eb=T3((e,t,n,r=8)=>{let i=Math.min(.09,e*.42,n*.4);return g6([[t,-n/2],[e+(t-e)*i/n,n/2-i],[e-i,n/2]],r)}),tb=T3((e,t,n=8)=>g6([[.86,0],[1,.09],[.6,.52],[.26,.85],[.1,.96]].map(([n,r])=>[n*e,(r-.5)*t]),n)),nb=[[[0,-.03,.2,.37],[-.3,.09,-.08,.38],[.27,.04,-.1,.4],[-.62,-.04,.02,.3],[.64,-.05,.02,.29],[-.84,-.13,.08,.17],[0,.05,-.32,.27]],[[.12,-.04,.2,.37],[-.18,.1,-.1,.41],[.38,.03,-.12,.34],[-.54,-.02,.02,.32],[.62,-.06,.04,.27],[-.83,-.13,.08,.18],[.84,-.14,.02,.17]],[[-.05,-.03,.2,.37],[.3,.1,-.08,.39],[-.3,.05,-.12,.37],[.64,-.04,.03,.31],[-.63,-.05,.03,.28],[.85,-.14,.12,.15],[.02,.05,-.33,.26]]],rb=-.27,ib=.2,ab=.94,[ob,sb,cb]=[`#eff4fa`,`#e3edf8`,`#b5d3ee`].map(e=>new J(e)),lb=`#2b2b33`;function ub([e,t,n,r]){let i=new Z,a=(i,a,o)=>({at:[e+Math.sin(i)*Math.cos(a)*r*o,t+Math.sin(a)*r*o,n+Math.cos(i)*Math.cos(a)*r*o],turn:[-a,i,0]}),o=e=>new rf(e,.017,4,8,Math.PI).rotateZ(Math.PI);for(let e of[-1,1])i.add(o(.062),lb,a(e*.42,.62,.99)),i.add(i6(.065,8).rotateX(Math.PI/2),`#ffb0bf`,a(e*.74,.38,.97));return i.add(o(.05),lb,a(0,.45,.99)).build().geometry}var db=[.3,.6,.87].flatMap(e=>[-.55,0,.55].map(t=>{let n=Math.sqrt(1-e**2);return new K(t*n,e,Math.sqrt(1-t**2)*n)})),fb=([e,t,n,r],i)=>{let a=n6(r,r<ib?1:2).rotateY(i*1.3).rotateX(i*.7).translate(e,t,n),o=a.getAttribute(`position`);for(let e=0;e<o.count;e++)o.getY(e)<t&&o.setY(e,t+(o.getY(e)-t)*(t-rb)/r);return C3(a)};function pb([e,t,n,r],i,a){let o=new K(e,t,n).sub(i);return o.addScaledVector(a,-Math.max(0,o.dot(a))),o.y>0&&(o.y*=r/(t-rb)),o.length()<r*ab}function mb(e){let t=nb[e%nb.length],n=new Z;t.forEach((e,r)=>{let i=t.filter(t=>t!==e&&t[3]>=ib);n.add(_6(fb(e,r),(e,t)=>db.some(n=>t.dot(n)>0&&!i.some(t=>e.every(e=>pb(t,e,n))))),`#ffffff`)});let r=n.build().geometry,[i,a]=[r.getAttribute(`position`),r.getAttribute(`color`)],o=new J;for(let e=0;e<i.count;e+=3){let t=(i.getY(e)+i.getY(e+1)+i.getY(e+2))/3;t>.1?o.lerpColors(sb,ob,Math.min(1,(t-.1)/.2)):o.lerpColors(cb,sb,(t-rb)/.37);for(let t=0;t<3;t++)a.setXYZ(e+t,o.r,o.g,o.b)}return{whole:p2([ub(t[0]),r]),puffs:r}}var hb=[{aside:.62,up:.16,ahead:.05,size:.34,after:0},{aside:-.58,up:.3,ahead:.12,size:.27,after:.1},{aside:.1,up:.52,ahead:-.05,size:.22,after:.2}],gb=.35,_b=1.7,vb=.45,yb=.25,bb=hb.length*2,xb=e=>Er.smoothstep(e,0,1);function Sb(e,t){let n=new yl(new Z().add(n6(1,1),`#eaf1f9`).build().geometry,t,bb);n.name=`wisps`,n.count=0,n.frustumCulled=!1,e.add(n);let r=[],i=new wa;return{leave(e,t,n,i,a){let o=Math.hypot(i,a)||1,[s,c]=[i/o,a/o],l=hb.map(({aside:r,up:i,ahead:a,size:o,after:l})=>({x:e+s*a-c*r,y:t+i,z:n+c*a+s*r,dx:s,dz:c,size:o,age:-l}));r=[...r,...l].slice(-bb)},update(e){if(r.length||n.count){for(let t of r)t.age+=e;r=r.filter(e=>e.age<_b),n.count=0;for(let e of r){if(e.age<=0)continue;let t=1-(1-e.age/_b)**2;i.position.set(e.x+e.dx*vb*t,e.y+yb*t,e.z+e.dz*vb*t),i.scale.setScalar(e.size*xb(e.age/gb)*xb((_b-e.age)/1.35)),i.updateMatrix(),n.setMatrixAt(n.count++,i.matrix)}n.instanceMatrix.needsUpdate=!0}}}}var Cb=.2,wb=.08,Tb=2,Eb=1.6,e8={left:Cb,clear:.3,whole:.8},t8=.1,n8=1,r8=.96,i8=.18,a8=.7,o8=4,s8=.8,c8=1.6,l8=.6,u8=.5,d8=.55,f8=.12,p8=.8,m8=2.2,h8=.09,g8=.3,_8=.5,v8=.55,y8=.65,b8=.75,x8=.09,S8=.8,C8=.5,w8=10,T8=new gc({colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});function E8(e){let t=new hf({vertexColors:!0,roughness:1,transparent:!0,emissive:`#7fb2e6`,emissiveIntensity:.2});return t.userData.hole=e,t.onBeforeCompile=t=>{t.uniforms.hole=e,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 hole;`).replace(`#include <opaque_fragment>`,`float away = distance(-vViewPosition.xy / vViewPosition.z, hole.xy) * vViewPosition.z / hole.w;
      diffuseColor.a *= 1.0 - hole.z * ${1-e8.left} * (1.0 - smoothstep(${e8.clear.toFixed(2)}, ${e8.whole.toFixed(2)}, away));
      #include <opaque_fragment>`)},t}var ex=e.oceanRadius*1.05,tx=64;function nx(e){let t=e.getAttribute(`position`),n=e.getIndex().array,r=e=>Math.min(63,Math.max(0,Math.floor((e+ex)/(2*ex)*tx))),i=Array.from({length:4096},()=>[]);for(let e=0;e<n.length;e+=3){let a=[n[e],n[e+1],n[e+2]],[o,s]=[a.map(e=>t.getX(e)),a.map(e=>t.getZ(e))];for(let t=r(Math.min(...s));t<=r(Math.max(...s));t++)for(let n=r(Math.min(...o));n<=r(Math.max(...o));n++)i[t*tx+n].push(e)}let a=[0,0,0],o=(e,r,i)=>{let[o,s,c]=[n[e],n[e+1],n[e+2]],[l,u]=[t.getX(c),t.getZ(c)],[d,f,p,m]=[t.getX(o)-l,t.getZ(o)-u,t.getX(s)-l,t.getZ(s)-u],h=d*m-p*f;return a[0]=((r-l)*m-p*(i-u))/h,a[1]=(d*(i-u)-(r-l)*f)/h,a[2]=1-a[0]-a[1],Math.min(a[0],a[1],a[2])};return(e,t,s)=>{let c=-1,l=-1/0;for(let e of i[r(s)*tx+r(t)]){let n=o(e,t,s);if(n>l&&([c,l]=[e,n]),n>=0)break}if(c<0)return 0;o(c,t,s);let[u,d]=[0,0];for(let t=0;t<3;t++){let r=Math.max(0,a[t]);u+=e(n[c+t])*r,d+=r}return u/d}}var rx={wide:1,deep:1},ix=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function ax(e,t,n){let[r,i]=[n.x-t.x,n.z-t.z],a=((e.x-t.x)*r+(e.z-t.z)*i)/(r*r+i*i),o=Math.min(1,Math.max(0,a));return ix(e,{x:t.x+o*r,z:t.z+o*i})}function ox(e,t,n,r){if(e===n||e===r||t===n||t===r)return!1;let i=(e,t,n)=>(t.x-e.x)*(n.z-e.z)>(t.z-e.z)*(n.x-e.x);return i(e,t,n)!==i(e,t,r)&&i(n,r,e)!==i(n,r,t)}function sx({u:e,v:t},{wide:n,deep:r}=rx){let i=2*e-1,a=2*t-1;return{x:i*Math.sqrt(1-a*a/2)*n,z:a*Math.sqrt(1-i*i/2)*r}}function cx(e,{wide:t,deep:n}){if(Math.hypot(e.x/t,e.z/n)<=1)return e;let[r,i]=[Math.SQRT1_2,Math.SQRT1_2],[a,o]=[Math.abs(e.x),Math.abs(e.z)];for(let e=0;e<6;e++){let e={x:(t**2-n**2)*r**3/t,z:(n**2-t**2)*i**3/n},s=Math.hypot(t*r-e.x,n*i-e.z),c=Math.hypot(a-e.x,o-e.z);r=Math.max(0,(a-e.x)*s/c+e.x)/t,i=Math.max(0,(o-e.z)*s/c+e.z)/n;let l=Math.hypot(r,i);r/=l,i/=l}return{x:Math.sign(e.x)*t*r,z:Math.sign(e.z)*n*i}}function lx(e,t=rx){let n=cx(e,t),r=1/Math.max(1,Math.hypot(n.x/t.wide,n.z/t.deep)),i=n.x/t.wide*r,a=n.z/t.deep*r,o=e=>Math.sqrt(Math.max(0,e)),s=(e,t)=>{let n=2+e*e-t*t,r=2*Math.SQRT2*e;return(o(n+r)-o(n-r))/2};return{u:(s(i,a)+1)/2,v:(s(a,i)+1)/2}}var ux=3600;function dx(e,t){let n=t=>e[(t+1)%e.length],r=e.map((e,t)=>ix(e,n(t))),i=r.reduce((e,t)=>e+t)/t,a=[],o=0;return e.forEach((e,s)=>{for(;a.length<t&&a.length*i<=o+r[s];){let t=r[s]?(a.length*i-o)/r[s]:0;a.push({x:e.x+(n(s).x-e.x)*t,z:e.z+(n(s).z-e.z)*t})}o+=r[s]}),a}function fx(e,t){let n=new ic;return n.setAttribute(`position`,new _s(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function px(e,{thick:t,tuck:n}){let r=[[-.055,.1],[n*.45,.74],[n*.45+.36,1]],i=e.flatMap(({x:e,z:t})=>[e,0,t]),a=e.length/2;for(let[n,o]of r)for(let r=0;r<a;r++){let[a,s,c]=[e.at(r*2-1),e[r*2],e[r*2+1]],l=ix(a,c)/n;i.push(s.x-(a.z-c.z)/l,-t*o,s.z-(c.x-a.x)/l)}let o=[];for(let e=0;e<a;e++){let t=(e+1)%a,[n,i,s]=[e*2,e*2+1,t*2],c=n=>[a*2+n*a+e,a*2+n*a+t],[l,u]=c(0);o.push(n,l,i,i,l,u,i,u,s);for(let e=1;e<r.length;e++){let[[t,n],[r,i]]=[c(e-1),c(e)];o.push(t,r,n,n,r,i)}}return fx(i,o)}function mx(t,n){let r=e.oceanRadius/n,i=n*6,a=t.deep>t.wide,o=a?{wide:t.deep,deep:t.wide}:t,[s,c]=[dy(o,0).x,dy(o,Math.PI/2).z],l=s-c,u=Math.round(c/r),d=Math.round(2*l/r),f=Array.from({length:d+1},(e,t)=>({x:d?l-2*l*t/d:0,z:0})),p=f.map(()=>0),m=[],h=e=>{let t=e%(2*d||1);return t<=d?t:2*d-t},g=[],_=Array.from({length:ux},(e,t)=>{let n=-t/ux*Math.PI*2;return{...dy(o,n),end:Math.sign(Math.cos(n))*l}});for(let e=1;e<=u;e++){let t=e/u,n=_.map(({x:e,z:n,end:r})=>({x:e*t+r*(1-t),z:n*t})),r=f.length,a=2*d+6*e,o=e===u?Math.ceil(i/a):1;g=dx(n,a*o),f.push(...g),p.push(...g.map(()=>t*t));let s=e=>r+e%(a*o),c=e=>s(e*o),[l,v]=[0,0];for(let t of[e,e+d,e,e,e+d,e])for(let e=0;e<t;e++,l++){for(let e=l*o;e<(l+1)*o;e++)m.push(s(e),s(e+1),h(v));e<t-1&&m.push(c(l+1),h(v+1),h(v++))}h=c}let v=({x:e,z:t})=>a?{x:t,z:-e}:{x:e,z:t};return{surface:fx(f.map(v).flatMap(({x:e,z:t})=>[e,0,t]),m),slab:px(g.map(v),cy(t)),calm:p,rim:f.length-g.length}}var hx=[{x:1.1,z:0,speed:.9,high:.13},{x:.6,z:1.7,speed:-.7,high:.12},{x:2.3,z:-2.3,speed:1.1,high:.04}],gx=[{x:12.3,z:4.1,speed:4.6},{x:-5.7,z:13.9,speed:-3.7},{x:8.9,z:-9.7,speed:4.1}],_x=.03,vx=`#41bbe8`,yx=`#63c8ef`,bx=`#3cb5e3`,xx=.12,Sx=1.6,Cx=4,wx=4,Tx=1.3,Ex=.4,e5=.05,t5=.5,n5=.03,r5=.05,i5=3,a5=.05,o5=.6,s5=.05,c5=.22,l5=.07,u5=.45,d5=.04,f5=.2,p5=.35,m5=.06,h5=.06,g5=[.17,.29],_5=[.1,.6],v5=[.88,1],y5=.02,b5=.22/(2*Math.PI)/(2*y5),x5=.75,S5=e=>`vec3(${new J(e).toArray().map(e=>e.toFixed(4))})`;function C5(){let e=y3(new gf),t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute float foam;
attribute vec3 part;
varying float vFoam;
varying vec3 vPart;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFoam = foam;
vPart = part;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vFoam;
varying vec3 vPart;`).replace(`#include <color_fragment>`,`float top = vPart.y / max(0.001, length(vPart));
        float pale = vFoam * smoothstep(${g5}, vFoam) * smoothstep(${v5.map(e=>e.toFixed(2))}, top);
        vec3 sea = mix(${S5(vx)}, ${S5(bx)}, smoothstep(${_5}, -vFoam));
        diffuseColor.rgb = mix(sea, ${S5(yx)}, pale);`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        vec3 facet = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
        normal = normalize(mix(normal, facet, ${x5}));`)},l4(e)}var w5=y3(new gf({vertexColors:!0})),T5=.2,E5=`#2787bd`;function e7(e){let t=e.getAttribute(`position`),[n,r,i]=[new J(vx),new J(E5),new J],a=new Float32Array(t.count*3);for(let e=0;e<t.count;e++)i.lerpColors(n,r,Math.min(1,-t.getY(e)/T5)).toArray(a,e*3);return new ms(a,3)}function t7(e){let t=e.getIndex().array,n=Array.from({length:e.getAttribute(`position`).count},()=>new Set);for(let e=0;e<t.length;e+=3)for(let[r,i]of[[0,1],[1,2],[2,0]])n[t[e+r]].add(t[e+i]),n[t[e+i]].add(t[e+r]);let r=new Uint32Array(n.length+1);return n.forEach((e,t)=>r[t+1]=r[t]+e.size),{list:Uint32Array.from(n.flatMap(e=>[...e])),from:r}}function n7(e,t,n){let{surface:r,slab:i,calm:a,rim:o}=mx(e,t);i.setAttribute(`color`,e7(i));let s=r.getAttribute(`position`),c=new ms(new Float32Array(s.count),1);s.setUsage(nr),c.setUsage(nr),r.setAttribute(`foam`,c);let l=new ms(new Float32Array(s.count*3),3).setUsage(nr);r.setAttribute(`part`,l);let u=new sl(r,n);u.name=`surface`;let d=new sl(i,w5);return d.name=`slab`,u.add(d),{mesh:u,side:i.getAttribute(`position`),below:i.getAttribute(`position`).getY(s.count-o),position:s,foam:c,part:l,calm:a,rim:o,read:nx(r),going:new Int8Array(s.count).fill(1),turned:new Float32Array(s.count).fill(-1),near:t7(r),ripple:new Float32Array(s.count),lifted:new Float32Array(s.count),slosh:new Float32Array(s.count),dip:new Float32Array(s.count),wake:new Float32Array(s.count),asideX:new Float32Array(s.count),asideZ:new Float32Array(s.count),rings:t}}var r7=()=>0,i7=.9,a7=9,o7=.35,s7=3,c7=.3;function l7(e,t){let{geometry:n,material:r}=new Z().add(e,`#f2fbff`,{facet:.3}).build();return new yl(n,r,t)}var u7=.5,d7=.085,f7=9,p7=1.7,m7=3.4,h7=7,g7=2,_7=2.5,v7=.5,y7=1.2,b7=.045,x7=.012,S7=4,C7=.004,w7=.025,T7=[0,1.05,1.25,1.4,1.55],$=.42,E7=`#f3d38a`,e9=`#8ccf5a`;function t9(e){return T7[e]}var n9=[[1,-.37],[.886,.2],[.79,.33]],r9=[[.82,.26],[.79,.365],[.69,$]],i9=.04,a9=.4,o9=e=>T3(t=>{let n=m6(Array.from({length:11},(e,n)=>{let r=n/11*Math.PI*2;return[Math.sin(r)*t,Math.cos(r)*t]}),t*i9);return f6(e.map(([e,t])=>p6(n.map(([t,n])=>[t*e,n*e]),t)))}),s9=o9(n9),c9=o9(r9);function l9(e,t,n=e9){let r=t9(e),i={turn:[0,t*Math.PI*2,0],facet:a9},a=new Z().add(s9(r),E7,i);return e>1&&a.add(c9(r),n,i),new Ta().add(a.build())}var u9=t9(4),d9=.22;function f9(e,t){return u9-.11*t*Math.cos(Math.min(1,Math.abs(e))*Math.PI/2)**2}function p9(e,t,n){let r=Math.hypot(e.x,e.z),i=Math.abs(t*e.x+n*e.z)/r,a=Math.abs(t*e.z-n*e.x)/r,o=i>r?Math.hypot(i-r,a):a;return f9(i/r,r)-d9-o}var m9={color:E7,edge:[[0,-.37],[.2,.2],[.33,.33]]},h9={color:e9,edge:[[.28,.26],[.33,.365],[.47,$]]};function g9({edge:e},t){let n=e.findIndex(([e])=>e>=t);if(n<0)return e[e.length-1][1];if(n===0)return-1/0;let[[r,i],[a,o]]=[e[n-1],e[n]];return i+(o-i)*(t-r)/(a-r)}var _9=e=>Math.max(m9.edge[0][1],g9(m9,e),g9(h9,e)),v9=(e,t,n)=>_9(p9(e,t,n)+d9);function y9(e,t,n=()=>[h9]){let r=Math.hypot(e.x,e.z),[i,a]=[e.x/r,e.z/r],o=r*.4,s=e=>1+.045*Math.sin(t*50+e*2.4),c=e=>[-1,1].flatMap(t=>[-1,0,1].map(n=>[n*t*-o,t*(f9(n*o/r,r)-e)])),l=(e,t)=>m6(e,e.map((e,n)=>t.includes(n)?0:.2)),u=e=>t=>{let n=f9(o/r,r)-t,i=Array.from({length:7},(n,i)=>{let a=(i/6-.5)*Math.PI,o=u9*(i===0||i===6?1:s(i+e*9))-t;return[e*(r+Math.cos(a)*o),Math.sin(a)*o]});return l([[e*o,-n],...i,[e*o,n]],[0,8])},d=(e,t,{edge:n},s)=>{let[c,l]=n[n.length-1],u=u9-c-.09;for(let n=o+.2;n<r+u-.12;n+=.3){let o=n<r?f9(n/r,r)-c-.09:Math.sqrt(u*u-(n-r)**2);e.add(a6(.13,.1,o*2),s,{at:[t*(n-r)*i,l,t*(n-r)*a],turn:[0,-Math.atan2(a,i),0]})}};return[[-1,u(-1)],[0,c],[1,u(1)]].map(([e,t])=>{let o=e*r,s=e=>t(e).map(([e,t])=>[(e-o)*i-t*a,(e-o)*a+t*i]),c=new Z;for(let t of[m9,...n(e)])c.add(f6(t.edge.map(([e,t])=>p6(s(e),t)),`dented`),t.color,{facet:a9}),t.ridges&&d(c,e,t,t.ridges);let l=c.build();return l.position.set(o*i,0,o*a),l})}var b9=5,x9=4,S9=.2,C9=.3,w9=.8,T9=.12,E9=.13,eS=12,tS=.05,nS=.618,rS=.755;function iS(){let e=n6(1),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=Math.max(0,t.getY(e)),r=1-.55*n**2;t.setXYZ(e,t.getX(e)*r,t.getY(e)+.75*n**2,t.getZ(e)*r)}return e.computeVertexNormals(),e}var aS=[`#ff7f78`,`#ffb45f`,`#ffe272`,`#8fdc92`,`#74bdf4`,`#b795ea`],oS=.053,sS=[[0,0],[.24,.2],[.76,.2],[1,0]],cS=26,lS=[1,1-aS.length*oS].map(e=>({x:e,y:-.4}));function uS(){let e=[{x:0,y:-.4,angle:Math.PI},...Array.from({length:27},(e,t)=>({x:0,y:0,angle:Math.PI*(1-t/cS)})),{x:0,y:-.4,angle:0}],t=aS.map((t,n)=>{let r=e.flatMap(({y:e,angle:t})=>sS.flatMap(([r,i])=>{let a=1-(n+r)*oS;return[Math.cos(t)*a,e+Math.sin(t)*a,i*oS]})),i=[];for(let t=0;t<e.length-1;t++)for(let e=0;e<sS.length-1;e++){let[n,r]=[t*sS.length+e,(t+1)*sS.length+e];i.push(n,n+1,r,r,n+1,r+1)}let a=new ic;a.setAttribute(`position`,new _s(r,3)),a.setIndex(i);let o=new J(t);return a.setAttribute(`color`,new _s(r.map((e,t)=>o.toArray()[t%3]),3)),a}),n=p2(t);return t.forEach(e=>e.dispose()),n.computeVertexNormals(),n}var dS=1,fS=1.6,pS=.88,mS=.12,hS=3,gS=.95,_S=.9,vS=2.6,yS=new hc,bS=new cc(new K(0,1,0),0),xS=`#2b2b33`,SS=`#ffffff`,CS=10,wS=.58,TS=.18,ES=Math.PI/2,eC=e=>[Math.sin(e*ES),Math.cos(e*ES)];function tC(e,t,n){let r=e.rotateX(ES-wS).rotateY(-t*TS).getAttribute(`position`);for(let e=0;n&&e<r.count;e++){let t=.55-r.getX(e)**2*.8;r.getY(e)<t&&r.setXYZ(e,r.getX(e),t+(r.getY(e)-t)*.12,r.getZ(e)*.6)}return e}var nC=T3((e,t,...n)=>tC(g6(n.map(eC),CS,`open`),e,t)),rC=T3((e,t,n)=>tC(g6([eC(n)],CS),e,t)),iC=T3(()=>g6([eC(.13)],6).rotateX(ES-wS-.18).rotateY(-.22)),aC=T3(e=>new nf(1.09,3,6,-.25*ES,(1.25-e)*ES).rotateZ(-ES)),oC=T3(()=>new ou(.2,.8,3,1,!0).translate(0,.4,0));function sC(e,t,{y:n,z:r,apart:i,scale:a=1}){let{iris:o,size:s,tall:c=1,colour:l,dark:u,lid:d,lidColor:f=xS,lashes:p,smile:m}=t,h=s*a,g=[h,h*c,h],_=Number(!!m);for(let t of[-1,1]){let m=[t*i,n,r+(.1-s)*a*.7],v={at:m,scale:g,facet:0};l<1&&e.add(nC(t,_,1.2,(1.2+l)/2,l),SS,v);let y=l>1&&s>.12?[l,(l+u)/2,u]:[l,u];if(e.add(nC(t,_,...y),o,v),e.add(rC(t,_,u),xS,v),(d??1)>.5&&e.add(iC(),SS,{at:m,scale:g.map(e=>e*1.04),facet:0}),d!==void 0&&e.add(aC(d),f,{at:m,scale:g,turn:[0,0,-t*.05],facet:0}),p)for(let r of[.35,.85,1.35])e.add(oC(),xS,{at:[m[0]+t*Math.sin(r)*h*.9,n+Math.cos(r)*h*c*.9,m[2]+h*.35],turn:[.35,0,-t*r],scale:h})}}var cC={sheep:{iris:`#8a5a34`,size:.128,tall:1.25,colour:.54,dark:.4,smile:!0},cow:{iris:`#8f5229`,size:.12,colour:.64,dark:.42,lashes:!0},goat:{iris:`#3a2a2a`,size:.075,colour:1.2,dark:.7},chick:{iris:`#4a3020`,size:.1,colour:.56,dark:.5},rabbit:{iris:`#6b3b2e`,size:.08,tall:1.45,colour:1.2,dark:.6},bear:{iris:`#3f8fd8`,size:.1,colour:.64,dark:.36,lid:.7},bird:{iris:`#fff4dc`,size:.14,colour:1.2,dark:.52},duck:{iris:`#c9822c`,size:.09,tall:1.15,colour:1.2,dark:.55,lashes:!0},duckling:{iris:`#5a3216`,size:.11,colour:1.2,dark:.72},plane:{iris:`#2f9e77`,size:.115,tall:1.25,colour:.6,dark:.36}},lC=[`#94522a`,`#c08030`,`#3b8fdc`,`#3fa862`,`#a3924a`],uC=[{size:.115,colour:.58,dark:.35},{size:.115,colour:.52,dark:.33,lid:.76},{size:.08,colour:.6,dark:.38},{size:.118,colour:.56,dark:.36,smile:!0},{size:.088,tall:1.4,colour:.62,dark:.38,lashes:!0}],dC=`#2b2b33`,fC=`#4a4550`,pC=T3((e,t)=>g6([[e,-t/2],[e*.64,0],[e*.24,t/2]],6)),mC=T3(e=>g6([[.05,0],[.085,.035],[.08,e]],7,`open`)),hC=T3(()=>g6([[.055,0],[.088,.04],[.075,.24]],7,`open`)),gC=T3(()=>g6([[.27,.19],[.34,.25],[.28,.52],[.17,.76]],9,`open`));function _C(e,t,n,r,i,a){for(let o of[-1,1])for(let s of[i,a])e.add(mC(n),t,{at:[o*r,0,s]})}function vC(e,t,n,r,i){let a=new Ta;return a.add(e.build()),a.position.set(t,0,n),a.scale.setScalar(r),a.rotation.set(-.24,i,0,`YXZ`),a}var yC=(e,t,n,r)=>{let i=new Z;_C(i,fC,.45,.25,.16,-.3),i.add(Q(.5),`#fffdf6`,{at:[0,.62,-.08],scale:[1.08,.85,1]});for(let[e,t,n]of[[-.36,.8,-.05],[.36,.8,-.05],[0,.98,-.2]])i.add(Q(.24),`#ffffff`,{at:[e,t,n]});i.add(Q(.31),fC,{at:[0,.78,.42],scale:[.95,1.1,.9]}),i.add(Q(.21),`#ffffff`,{at:[0,1.08,.36],scale:[1.3,.8,1]});for(let e of[-1,1])i.add(Q(.13,0),fC,{at:[e*.38,.86,.36],scale:[1.4,.6,.7]});return sC(i,cC.sheep,{y:.82,z:.66,apart:.13}),i.add(Q(.05,0),`#f2a3b3`,{at:[0,.66,.7],scale:[1.4,.8,.6]}),vC(i,e,t,n,r)},bC=(e,t,n,r)=>{let i=new Z;_C(i,`#fff8ee`,.58,.26,.2,-.32),i.add(Q(.52),`#fffaf2`,{at:[0,.72,-.12],scale:[1,.85,1.15]}),i.add(Q(.27),`#5b3a29`,{at:[-.32,.86,-.1],scale:[.9,1,1.2]}),i.add(Q(.24,0),`#5b3a29`,{at:[.34,.74,-.35]}),i.add(Q(.34),`#fffaf2`,{at:[0,.98,.42],scale:[.95,1,.85]}),i.add(Q(.17),`#5b3a29`,{at:[.18,1.14,.5]}),i.add(Q(.24),`#f6b1b8`,{at:[0,.82,.62],scale:[1.15,.72,.8]});for(let e of[-1,1])i.add(Q(.045,0),`#b8606e`,{at:[e*.09,.85,.82]}),i.add(Q(.13,0),`#5b3a29`,{at:[e*.4,1.06,.36],scale:[1.4,.6,.7]}),i.add(pC(.07,.24),`#f0dfb8`,{at:[e*.2,1.36,.36],turn:[0,0,-e*.4]});return sC(i,cC.cow,{y:1.07,z:.67,apart:.15}),vC(i,e,t,n,r)},xC=(e,t,n,r)=>{let i=new Z;_C(i,`#8d7f78`,.6,.17,.16,-.32),i.add(Q(.42),`#fbf7f0`,{at:[0,.68,-.1],scale:[.85,.8,1.15]}),i.add(Q(.28),`#fbf7f0`,{at:[0,1,.38],scale:[.9,1.1,.95]}),i.add(Q(.15),`#e8d9cc`,{at:[0,.87,.6],scale:[1,.8,.9]}),i.add(pC(.1,.3),`#d8c6b6`,{at:[0,.65,.55],turn:[Math.PI,0,0]});for(let e of[-1,1])i.add(pC(.08,.42),`#8d7f78`,{at:[e*.13,1.4,.26],turn:[-.35,0,-e*.2]}),i.add(Q(.11,0),`#e8d9cc`,{at:[e*.32,1.02,.32],scale:[1.5,.55,.7]});return sC(i,cC.goat,{y:1.07,z:.6,apart:.13}),vC(i,e,t,n,r)},SC=(e,t,n,r,{skin:i,hair:a,clothes:o,eyes:s})=>{let c=new Z;for(let e of[-1,1])c.add(hC(),dC,{at:[e*.12,0,.01]}),c.add(w6(.07,.4),o,{at:[e*.32,.55,.02],turn:[0,0,e*.7]}),c.add(Q(.09,0),i,{at:[e*.45,.4,.04]});return c.add(gC(),o),c.add(Q(.34),i,{at:[0,1,0]}),c.add(Q(.36),a,{at:[0,1.09,-.09],scale:[1.03,.98,.95]}),sC(c,{...s,lidColor:i},{y:1,z:.3,apart:.13}),c.add(Q(.05,0),`#d9576b`,{at:[0,.85,.31],scale:[1.7,.8,.6]}),vC(c,e,t,n,r)},CC=[`#c9473f`,`#b84a5e`,`#4f7fae`];function wC(e,t,n,r,i=$){e.add(b6(1,.8,.8),r,{at:[t,i+.4,n]}),e.add(E6(1.24,.74,.96),`#6d4a3d`,{at:[t,i+.74,n]}),e.add(C6(.44,.52,.06),`#fff3df`,{at:[t,i+.27,n+.4]}),e.add(v6(.06,.52,.08),r,{at:[t,i+.27,n+.41]})}function TC(e,t,n){e.add(eb(.5,.5,.05,11),`#e9d8a6`,{at:[t,$+.02,n],scale:[1.1,1,.75]}),e.add(eb(.42,.42,.05,11),`#4fb8e3`,{at:[t,$+.05,n],scale:[1.1,1,.75]})}function EC(e,t){for(let n=0;n<8;n++){let r=Math.PI*(1.08+.84*n/7),[i,a]=[Math.cos(r)*t,Math.sin(r)*t];if(e.add(eb(.05,.055,.42,6),`#fff6e6`,{at:[i,$+.16,a]}),n===7)continue;let o=r+Math.PI*.84/7,[s,c]=[Math.cos(o)*t,Math.sin(o)*t];e.add(w6(.038,Math.hypot(s-i,c-a)),`#fff6e6`,{at:[(i+s)/2,$+.24,(a+c)/2],turn:[0,-Math.atan2(c-a,s-i),Math.PI/2]})}}function ew(e){let t=e.z>=0?e:{x:-e.x,z:-e.z},n=Math.abs(e.z)/Math.hypot(e.x,e.z);return{front:t,deep:n,at:(e,n,r)=>({x:t.x*e+n,z:t.z*e+r}),blend:(e,t)=>e+(t-e)*n}}var tw=.15,nw=.6,rw=.3,iw=.65,aw=1e3,ow=.03;function sw(e,t,n,r){if(e.face===void 0)return 0;let i=r.z-n.deep/2-t.z;if(r.z<=t.z)return 0;let a=Math.abs(r.x-t.x)-n.wide/2-(e.shows??e.wide*iw)/2-rw*Math.max(0,i),o=n.tall-e.face-nw*Math.max(0,i);return a>=0||o<=0?0:Math.min(-a,o)}function cw(e,t,n,r){let i=(e.wide+n.wide)/2-Math.abs(t.x-r.x),a=(e.deep+n.deep)/2-Math.abs(t.z-r.z);return Math.max(0,Math.min(i,a))}function lw(e,{wide:t,deep:n},{x:r,z:i}){let a=0;for(let o of[-.5,.5])for(let s of[-.5,.5])a=Math.max(a,-p9(e,r+o*t,i+s*n));return a}function uw(e,t){let n=Math.abs(e.x)+t9(4),r=Math.abs(e.z)+t9(4),i=[];for(let a of t){if(a.fixed){i.push(a.wish);continue}let o={x:0,z:0},s=1/0,c=0,l=n=>{let r=(n.x-a.wish.x)**2+(n.z-a.wish.z)**2;if(r>=s)return;let l=lw(e,a,n);i.forEach((e,r)=>{if(!e)return;let i=t[r];l+=cw(a,n,i,e)+sw(a,n,i,e)+sw(i,e,a,n)});let u=r+aw*l;u<s&&([o,s,c]=[n,u,l])};l(a.wish);for(let e=-n;e<=n;e+=tw)for(let t=-r;t<=r;t+=tw)l({x:e,z:t});i.push(a.extra&&c>ow?null:o)}return i}var{cheerSeconds:dw,cheerHeight:fw,hopSeconds:pw}=e.bounce;function mw(e,t){return{y:.04*(1+Math.sin(e*2.1+t*2.4)),turn:.3*Math.sin(e*.6+t*1.7)}}var hw=e=>e>=0&&e<dw,gw=e=>e>=0&&e<pw,_w=t=>t>=0&&t<e.bounce.bobSeconds,vw=t=>_w(t)?1-e.bounce.bobGive*Math.sin(t/e.bounce.bobSeconds*Math.PI*2):1,yw={cheer:{pose:function(e){return hw(e)?{y:fw*Math.abs(Math.sin(e/dw*Math.PI*2)),turn:0}:{y:0,turn:0}},seconds:dw},hop:{pose:function(e){return gw(e)?{y:fw/2*Math.sin(e/pw*Math.PI),turn:0}:{y:0,turn:0}},seconds:pw},bob:{pose:function(t){return _w(t)?{y:e.bounce.bobHeight*Math.sin(t/e.bounce.bobSeconds*Math.PI),turn:0}:{y:0,turn:0}},seconds:e.bounce.bobSeconds}},bw=.3,xw=3;function Sw(t,n=0){let r=t/bw,i=(xw-t)/2.7,a=Math.max(0,Math.min(1,r,i)),{breezeMost:o}=e.wind,s=Math.min(1,Math.max(0,(n-o)/(1-o))),c=e.windmillSpeed+(e.windmillWindSpeed-e.windmillSpeed)*s;return c+(e.windmillCheerSpeed-c)*a*a*(3-2*a)}var Cw=(e,t)=>({color:e,ridges:t,edge:[[.56,$-.1],[.58,$],[.64,$+.03]]}),ww=Cw(`#f6cf57`,`#e3ab2f`),Tw=Cw(`#c3a0ea`,`#9a6fd0`),Ew=Cw(`#b98256`,`#5cab4a`),eT=1.83,tT=1.08,nT=.64,rT=.4,iT=[`#e8483f`,`#3b7fd1`,`#d9508f`];function aT(e){let t=new Z().add(eb(.4,.66,1.95,8),`#fffaf0`,{at:[0,.975,0],turn:[0,Math.PI/8,0]}).add(eb(.6,.68,.22,8),e,{at:[0,.11,0],turn:[0,Math.PI/8,0]}).add(eb(.48,.52,.12,8),e,{at:[0,1.42,0],turn:[0,Math.PI/8,0]}).add(tb(.54,.52,8),e,{at:[0,2.21,0],turn:[0,Math.PI/8,0]}).add(C6(.36,.5,.1),`#8a5a3b`,{at:[0,.27,.59]}).add(eb(.07,.07,.3,8),`#8a5a3b`,{at:[0,eT,.45],turn:[Math.PI/2,0,0]}),n=new Z().add(S6(.2,.24,.06),`#ffffff`,{at:[0,.96,.5],turn:[-.13,0,0]}),r=new Z().add(Q(.14),`#fffaf0`,{at:[0,0,.06]});for(let t=0;t<4;t++){let n=t*Math.PI/2,i=(e,t,r)=>[e*Math.cos(n)-t*Math.sin(n),e*Math.sin(n)+t*Math.cos(n),r];r.add(S6(.08,tT,.05),`#fffaf0`,{at:i(0,tT/2,0),turn:[0,0,n]}),r.add(S6(.33,.8,.03),t%2?`#ffffff`:e,{at:i(.2,.6600000000000001,0),turn:[0,0,n]})}let i=r.build();return i.name=`sails`,i.position.set(0,eT,nT),i.rotation.z=Math.PI/5,{mill:new Ta().add(t.build(),n.build(x3),i),sails:i}}var oT=[`#e0584f`,`#f0913e`,`#3f8fc4`,`#8a63b8`,`#2f9e8a`],sT=[`#fff1d8`,`#ffe3cf`,`#f4f0ff`],cT=[`#f6cfae`,`#e0a67c`,`#b87a50`,`#7d4e33`],lT=[`#3a2a25`,`#6b4329`,`#d9a441`,`#b5522f`,`#8d8d99`],uT=[`#e85d8a`,`#3f9fd0`,`#f2b32f`,`#5fae57`,`#8c6ad0`],dT=(e,t)=>({skin:l6(e,40+t,cT),hair:l6(e,50+t,lT),clothes:l6(e,60+t,uT),eyes:function(e,t){let n=(t,n)=>n.indexOf(l6(e,t,n));return{...uC[(n(90,uC)+t)%uC.length],iris:lC[(n(91,lC)+t*2)%lC.length]}}(e,t)}),fT={color:`#dcd9e6`,edge:[[.55,$-.1],[.58,$],[.64,$+.04]]},pT=$+.04,mT=[`#ee6a5f`,`#2fa69b`,`#7d68d8`,`#e2659c`,`#3f86d6`,`#4b57a8`],hT=`#fff6e6`,gT=`#5b6472`,_T=(e,t,n,r,i=.2,a=.24,o=0)=>e.add(S6(i,a,.06),`#ffffff`,{at:[t,n,r],turn:[0,o,0]}),vT={tall:2.92,wide:1.02,deep:.86,build(e,t,n){e.add(b6(.96,1.3,.8),n,{at:[0,.65,0]}),e.add(b6(1.02,.08,.86),hT,{at:[0,1.32,0]}),e.add(b6(.72,.78,.6),n,{at:[0,1.73,0]}),e.add(b6(.78,.08,.66),hT,{at:[0,2.14,0]}),e.add(b6(.46,.3,.4),n,{at:[0,2.3,0]}),e.add(b6(.52,.07,.46),hT,{at:[0,2.46,0]}),e.add(tb(.12,.34,6),hT,{at:[0,2.64,0]}),e.add(Q(.09),`#ffc93c`,{at:[0,2.83,0]}),e.add(eb(.27,.27,.06,14),hT,{at:[0,1.75,.32],turn:[Math.PI/2,0,0]}),e.add(v6(.05,.19,.03),`#2b2b33`,{at:[0,1.82,.36]}),e.add(v6(.15,.05,.03),`#2b2b33`,{at:[.06,1.75,.36]});for(let e of[-.28,0,.28])for(let n of[.56,1])_T(t,e,n,.4,.2,.28);_T(t,0,2.31,.2,.24,.15),e.add(C6(.3,.32,.06),hT,{at:[0,.16,.4]})}},yT={tall:2.42,wide:.94,deep:.94,build(e,t,n){e.add(eb(.44,.46,2,12),n,{at:[0,1,0]}),e.add(eb(.5,.5,.1,12),hT,{at:[0,2.03,0]}),e.add(Q(.42),`#ffc93c`,{at:[0,2.07,0],scale:[1,.85,1]});for(let e of[.42,.86,1.3,1.74])for(let n of[-.72,0,.72])_T(t,Math.sin(n)*.455,e,Math.cos(n)*.455,.2,.24,n)}},bT={tall:2.62,wide:1.04,deep:.72,build(e,t,n){e.add(b6(.5,2.15,.62),n,{at:[-.26,1.075,0]}),e.add(b6(.56,.08,.68),hT,{at:[-.26,2.17,0]}),e.add(b6(.48,1.55,.56),`#fff0d9`,{at:[.25,.775,.02]}),e.add(b6(.54,.08,.62),n,{at:[.25,1.57,.02]}),e.add(w6(.03,.3),gT,{at:[-.26,2.35,0]}),e.add(Q(.08),`#e8483f`,{at:[-.26,2.54,0]});for(let e of[.45,.85,1.25,1.65])for(let n of[-.37,-.15])_T(t,n,e+.2,.31,.15,.26);for(let e of[.62,1.02,1.38])_T(t,.25,e,.3,.3,.22);e.add(C6(.24,.32,.06),hT,{at:[-.26,.16,.31]})}},xT={tall:2.2,wide:.96,deep:.8,build(e,t,n){e.add(b6(.9,1.5,.74),n,{at:[0,.75,0]}),e.add(b6(.98,.1,.82),hT,{at:[0,1.53,0]});for(let t of[-.13,.13])for(let n of[-.13,.13])e.add(w6(.03,.2),gT,{at:[t,1.66,n]});e.add(eb(.22,.22,.28,9),`#c98a5a`,{at:[0,1.88,0]}),e.add(tb(.27,.2,9),`#e8483f`,{at:[0,2.12,0]});for(let e of[-.27,0,.27])for(let n of[.58,.92,1.26])_T(t,e,n,.37);e.add(C6(.3,.34,.06),hT,{at:[0,.17,.37]})}},ST={tall:1.45,wide:1.1,deep:.86,build(e,t,n){e.add(b6(1.04,.9,.72),n,{at:[0,.45,-.04]}),e.add(b6(1.1,.1,.78),hT,{at:[0,.93,-.04]}),e.add(b6(.96,.06,.64),`#7cc653`,{at:[0,.97,-.04]});for(let[t,n]of[[-.24,.24],[.24,.19]])e.add(Q(n),`#3f9e4d`,{at:[t,1+n*.85,-.05],bends:{foot:[t,1,-.05],tall:n*1.85}});for(let t=0;t<6;t++)e.add(b6(.17,.05,.28,0),t%2?`#ffffff`:`#e8483f`,{at:[(t-2.5)*.17,.48,.42],turn:[.5,0,0]});for(let e of[-.3,0,.3])_T(t,e,.72,.32,.22,.2);for(let e of[-.24,.24])_T(t,e,.2,.32,.34,.3)}},CT={wide:1.9,deep:.62};function wT(){let[e,t]=[CT.wide/2,CT.deep/2],n=m6([[-e,-t],[e,-t],[e,t],[-e,t]],.09),r=new Z().add(f6([p6(n,-.04),p6(n,.04)]),gT);for(let e of[-.45,0,.45])r.add(v6(.28,.03,.09),`#ffffff`,{at:[e,.04,0]});for(let e of[-1,1])for(let t of[-.18,0,.18])r.add(v6(.16,.03,.08),`#ffffff`,{at:[e*.8,.04,t]});return r.build()}var TT=.75;function ET(e,t){let n=new Z().add(b6(.86,.26,.5),l6(e,80,[`#e8483f`,`#d9508f`,`#7a55c7`]),{at:[0,.32,0]}).add(b6(.96,.08,.6),t,{at:[0,.47,0]});for(let e of[-.27,.27])for(let t of[-.27,.27])n.add(eb(.18,.18,.1,9),`#4a3b3f`,{at:[e,.18,t],turn:[Math.sign(t)*Math.PI/2,0,0]});return n.build()}var eE=T3(()=>g6([[.05,0],[.085,.2],[.075,.36],[.025,.47]],7));function tE(e){let t=e?`#ffd93b`:`#fffaf2`,n=new Z().add(Q(.26,0),t,{at:[0,.6,0]}).add(Q(.29),t,{at:[0,.92,.04]});if(sC(n,e?cC.chick:cC.rabbit,{y:.96,z:.26,apart:.125}),e)n.add(pC(.085,.2),`#f07f2e`,{at:[0,.83,.37],turn:[Math.PI/2,0,0]}),n.add(pC(.075,.2),`#f07f2e`,{at:[0,1.25,0]});else{n.add(pC(.055,.08),`#e8718a`,{at:[0,.85,.34],turn:[Math.PI,0,0]});for(let e of[-1,1])n.add(eE(),`#f7b8c6`,{at:[e*.085,1.1,-.02],scale:[1,1,.8],turn:[0,0,-e*.2]})}let r=n.build();return r.rotation.x=-.2,r}var nE=t9(4)-.11,rE=1.32,iE=1.42,aE=1.05,oE=.44,sE=.46;function cE(t){let n=t/e.crossSeconds;return n<0||n>=1?null:n-.5*Math.sin(n*Math.PI*2)/(Math.PI*2)}var lE=2.6,uE=1.2,dE=2,fE=.78,pE=()=>1/0;function mE(e,t,n,r){let i=Math.hypot(e.x,e.z),a={x:e.x/i,z:e.z/i},o=Math.min(1,Math.max(0,(i-aE)/rE)),s=[1,-1].flatMap(e=>(t?[1,.8,.6,.4,.2,0]:[0]).map(n=>{let r=n*o,s=t?i-rE*r:Math.max(i,1.2),c=e*(t?rE*Math.sqrt(1-r*r):iE);return{middle:{x:-a.z*c,z:a.x*c},half:{x:a.x*s,z:a.z*s}}})),c=[e,{x:-e.x,z:-e.z},...n],l=({middle:e,half:t})=>{let i=0;for(let a of[-1,-.6,-.2,.2,.6,1]){let[o,s]=[e.x+t.x*a,e.z+t.z*a],l=c.some(e=>e.z>s&&e.z<s+lE&&Math.abs(e.x-o)<uE),u=Math.min(dE,...n.map(e=>Math.hypot(e.x-o,e.z-s))),d=Math.max(0,fE-r({x:o,z:s}));i+=+!l-2.5*(dE-u)-1e3*d}return i};return s.reduce((e,t)=>l(t)>l(e)+.01?t:e)}function hE(e,t=[],n=pE){let r=Math.hypot(e.x,e.z)>nE;return{water:r,...mE(e,r,t,n)}}var gE=e=>Math.min(6,Math.max(4,Math.round(e/.6)));function _E(e,t,n){let r=l6(n,70,[`#e8483f`,`#ffffff`,`#f2a03d`]),i=gE(e),a=t=>t*e;return Array.from({length:i},(e,n)=>{let o=(n+.5)/i-.5,s=new Z,c=(e,n,r,i)=>{let[s,c,l,u]=[a(e-o),a(n-o),t(e)-t(o)+r,t(n)-t(o)+r];return{long:Math.hypot(c-s,u-l),at:[(s+c)/2,(l+u)/2,i],lean:Math.atan2(u-l,c-s)}},l=1/i/2;for(let e of[-1,0]){let t=o+e*l,r=c(t+.06*l,t+.94*l,-.05,0);s.add(b6(r.long,.1,.94,0),(n*2+e)%2?`#d9a066`:`#c58a50`,{at:r.at,turn:[0,0,r.lean]})}for(let e of[-.45,.45]){let n=c(o-l,o+l,.3,e);s.add(w6(.045,n.long),r,{at:n.at,turn:[0,0,n.lean-Math.PI/2]});let i=t(o)+.35;s.add(eb(.05,.055,i+.36,6),r,{at:[0,.36-(i+.36)/2,e]})}let u=s.build();return u.position.y=t(o),{u:o,piece:u}})}function vE(e,t){let n=Math.max(4,Math.round(e/.56)),r=e/n,i=(e,r)=>(e===0||e===n?.4:.56)+.05*Math.sin(t*40+e*2.6+r);return Array.from({length:n},(e,t)=>{let a=(e,t)=>e===0?t-.2:e===n?.2-t:0,o=e=>{let o=(n,o)=>[(n-t-.5)*r+a(n,e),o*(i(n,o)-e)],[s,c]=[t===0?.2:0,t===n-1?.2:0];return m6([o(t,-1),o(t+1,-1),o(t+1,1),o(t,1)],[s,c,c,s])},s=new Z().add(f6([p6(o(0),-.37),p6(o(.15),.2),p6(o(.2),.41000000000000003)]),E7).add(v6(r+.002,.08,.6),`#8f8aa3`,{at:[0,.42000000000000004,0]}).add(v6(r*.5,.02,.08),`#fff6dc`,{at:[0,.465,0]});return{u:(t+.5)/n-.5,piece:s.build()}})}function yE(e,t,n=pE){let{middle:r,half:i}=hE(e,t,n);return[-1,-.6,-.2,.2,.6,1].map(e=>({x:r.x+i.x*e,z:r.z+i.z*e}))}var bE=9,xE=Math.PI/bE,SE=[[1,0],[.8,.24],[.63,.44],[.47,.64],[.28,.87],[.11,1]],CE=.05,wE=(e,t,n)=>e+(t-e)*n;function TE(e){let t=Math.max(1,SE.findIndex(([,t])=>t>=e)),[[n,r],[i,a]]=[SE[t-1],SE[t]];return wE(n,i,(e-r)/(a-r))}var EE=(e,t)=>e*TE(t)*Math.cos(xE);function eD(e,t,n){let r=Er.smoothstep(Math.abs(Math.atan2(Math.sin(e),Math.cos(e))),.4,1.4);return 1+.2*t**.5*(1-t)*r*(Math.sin(e*3+n)+.8*Math.sin(e*2+n*2.3+t*2))}function tD(e,{r:t,tall:n,seed:r},i,a,o=[0,0,0]){let s=(e,n)=>{let i=(e*2+1)*xE,a=t*TE(n)*eD(i,n,r);return[Math.sin(i)*a,Math.cos(i)*a]},c=a?SE.slice(0,5):SE;if(e.add(f6(c.map(([,e])=>Array.from({length:bE},(t,r)=>{let[i,a]=s(r,e);return[i,e*n,a]})),a?`open`:`closed`),i,{at:o}),!a)return e;let l=(e,t,r)=>{let[i,a]=[s(Math.floor(e/2),t),s(Math.ceil(e/2),t)],[o,c]=[(i[0]+a[0])/2,(i[1]+a[1])/2],l=1+r/Math.hypot(o,c);return[o*l,t*n,c*l]},u=e=>.73+.07*Math.cos(e*5*Math.PI/bE+r),d=CE*Math.sqrt(t),f=f6([[u,0,0],[e=>u(e)+.02,d,0],[()=>.87,d*.8,d*.7],[()=>1,d*.2,d*.5]].map(([e,t,n])=>Array.from({length:18},(r,i)=>{let[a,o,s]=l(i,e(i),t);return[a,o+n,s]})));return e.add(f,`#ffffff`,{at:o})}var nD=new J(`#5cc6ee`),rD=new J(`#b4e5f6`),iD=`#e6f6fb`,aD=1.5,oD=.32,sD=.6,cD=1.75;function lD(e,t,n,r,{ran:i=0,wet:a=0}={}){let o=s6(e,t),s=new _s(new Float32Array(e.length*9),3);o.setAttribute(`color`,s);let c=[0];for(let t=1;t<e.length;t++)c.push(c[t-1]+e[t].distanceTo(e[t-1]));let l=r.map(({mesh:t,at:n})=>(t.geometry.computeBoundingBox(),{tall:t.geometry.boundingBox.max.y,along:c[Math.round(n*(e.length-1))],sunk:0})),u=0,d=new J,f=t=>{u+=t;let f=a+Math.max(0,u-(i?0:sD))*cD,p=c.filter(e=>e<f).length;o.setDrawRange(0,Math.max(0,p-1)*12),r.forEach(({mesh:e},t)=>{let n=l[t],r=n.along<a?1:Math.min(1,Math.max(0,(f-n.along)/.8)),i=r?n.tall*(1-r):0;e.visible=r>0,e.scale.setScalar(1+.04*Math.sin(u*1.2+t*2)),e.position.y+=n.sunk-i,n.sunk=i}),c.forEach((t,r)=>{let a=n(r/(e.length-1));for(let e of[0,1,2]){let n=.5+.5*Math.cos((t-(e===1?.16:0)-(i+u)*oD)/aD*Math.PI*2);d.lerpColors(nD,rD,a*n).toArray(s.array,(r*3+e)*3)}}),s.needsUpdate=!0};return f(0),{mesh:new sl(o,b3),update:f,ran:()=>i+u}}function uD(e,t,n,r){let i=e.getAttribute(`position`).count-r*12,a=()=>{let a=t.geometry.drawRange.count/12-n;e.setDrawRange(0,i+Math.min(r,Math.max(0,a))*12)};return a(),a}var dD=[`#3f9e4d`,`#58b04a`,`#2f8f63`,`#7dbb3c`,`#e58a4e`],fD=[`#9a93a6`,`#a89688`,`#8796a8`],pD=T3(()=>g6([[.15,0],[.1,.6]],6,`open`)),mD=T3(()=>g6([[.84,0],[1,.1],[.56,.5],[.27,.82],[.09,1]],8));function hD(e,t,n,r,i,a,o){let s=l6(a,o,dD),c=[0,o*1.3,0],l={foot:[t,n,r],tall:1.6*i},u=(a,o,u,d)=>e.add(Q(a),s,{at:[t+o*i,n+u*i,r+d*i],scale:i,turn:c,bends:l});e.add(pD(),`#8a5a3b`,{at:[t,n,r],scale:i,bends:l}),a<.5?(e.add(mD(),s,{at:[t,n+.42*i,r],scale:[.61*i,.88*i,.61*i],turn:c,bends:l}),e.add(mD(),s,{at:[t,n+.88*i,r],scale:[.47*i,.74*i,.47*i],turn:c,bends:l})):(u(.55,0,1,0),u(.33,.35,.8,.15),u(.26,-.36,1.08,.1))}function gD(e){return{x:(e<.5?-1:1)*.62,r:.62,tall:(2.75+e*.3)*.55}}function _D(e){let{x:t,r:n,tall:r}=gD(e),i=t+Math.sign(t)*.05;return[...Array.from({length:11},(e,t)=>{let a=.7*(1-t/10)+.04;return new K(i,$-.05+a*r,EE(n,a)+(a>.6?.07:.04))}),new K(i,$,EE(n,0)+.13)]}var vD=$-.05,yD=[[-.3,0,.14],[.02,.08,.16],[.32,0,.13]],bD=.32,xD=1.1;function SD(e,t,n,r,i){let a=[],o=e=>new K(t.x,vD+e*t.tall,t.z+EE(t.r,e)+(e>.6?.08:.04));for(let e=0;e<=14;e++)a.push(o(.72*(1-e/14)+.03));let s=new K(t.x,$,t.z+EE(t.r,0)+.15),c=t=>{let n=s.z;for(;p9(e,t,n)>-.1;)n+=.02;for(;p9(e,t,n)>-.2&&i({x:t,z:n})>bD;)n+=.02;return n},l=t=>[.25,.5,.75].every(n=>p9(e,s.x+(t-s.x)*n,s.z+(c(t)-s.z)*n)>.25),u=e=>Math.min(bD,i({x:e,z:c(e)})),d=[.7,.45,.2,0].map(e=>s.x+(n-s.x)*e).filter(e=>e===s.x||l(e)).reduce((e,t)=>u(t)>u(e)+.02?t:e),f=c(d),[p,m]=[d-s.x,f-s.z],h=Math.min(.32,m*.12)*r,g=new hu([s,new K(s.x+p*.3+h,0,s.z+m*.33),new K(s.x+p*.7-h,0,s.z+m*.66),new K(d,0,f)]),_=Math.max(8,Math.round(g.getLength()/.12));for(let t of g.getSpacedPoints(_)){let n=Math.max(-.06,v9(e,t.x,t.z+(t.z>f-.6?-.09:0)));a.push(new K(t.x,n+.035,t.z))}return{path:a,pool:s,fall:14/(a.length-1)}}var CD={wild:function(e,t){let n=l9(e,t),r=new Z;if(e===1&&hD(r,0,$-.1,0,1,t,1),e===2&&(r.add(Q(.95,2),l6(t,2,[`#6fbf4e`,`#83c955`,`#5fb562`]),{at:[0,$-.05,0],scale:[1,.85+t*.1,.9]}),hD(r,.05,$+.7,-.1,.85,t,1),hD(r,-.68,$,.42,.6,t,3),hD(r,.72,$,.35,.65,t,4)),e>=3){let n=(e===3?2.3:2.75)+t*.3,i=l6(t,5,fD),a=t<.5?-1:1,o=t*6,s=(t,n,a,s)=>tD(r,{r:a,tall:s,seed:o+t},i,e===4,[t,$-.05,n]);s(0,-.25,1.05,n),s(a*.62,0,.62,e===4?gD(t).tall:n*.55),hD(r,-a*.85,$-.05,.4,.5,t,6),e===3&&hD(r,a*.35,$-.05,.85,.5,t,7)}n.add(r.build());let i=e===4?[xC(.1,.85,.85,0)]:[];return i.forEach(e=>e.position.y=$),i.length&&n.add(...i),{root:n,residents:i,voice:e===4?`goat`:null}},farm:function(e,t){let n=l9(e,t,l6(t,1,[`#9ed85f`,`#8ccf5a`,`#a9d65a`])),r=t<.5?yC:bC,i=l6(t,2,CC),a=l6(t,3,[!0,!1]),o=new Z,s=!1;(e===4||e===3&&a)&&(wC(o,e===4?-.35:0,-.62,i),s=!0),e===4?(TC(o,.72,-.35),EC(o,1.28)):e===3&&!a&&(TC(o,0,-.55),s=!0),s&&n.add(o.build());let c={0:[],1:[[0,-.05,.95,0]],2:[[-.52,.1,.78,.25],[.55,.05,.78,-.25]],3:[[-.6,.45,.8,.2],[.55,.5,.8,-.2]],4:[[-.78,.45,.78,.25],[.02,.82,.78,0],[.8,.42,.78,-.25]]}[e].map(([e,t,n,i])=>r(e,t,n,i));return c.forEach(t=>t.position.y=$-(e===1?.1:0)),n.add(...c),{root:n,residents:c,voice:t<.5?`sheep`:`cow`}},home:function(e,t){let n=l9(e,t),r=new Z,i=new Z,a=t<.5?1:-1,o=({x:e,z:n,size:a,tall:o=1},s)=>{let c=.85*a,l=.68*a*o,u=l6(t,10+s,sT);r.add(b6(c,l,c),u,{at:[e,$+l/2-.05,n]}),r.add(T6(c*.62,.6*a),l6(t,20+s,oT),{at:[e,$+l-.05,n]}),r.add(C6(c*.28,.4*a,.06),`#8a5a3b`,{at:[e-c*.22,$+.2*a-.05,n+c/2]});let d=Math.round(o);for(let t=0;t<d;t++){let r=$+.42*a+t*.55*a-.05;i.add(S6(c*.28,.22*a,.06),`#ffffff`,{at:[e+c*.22,r,n+c/2]}),t>0&&i.add(S6(c*.28,.22*a,.06),`#ffffff`,{at:[e-c*.22,r,n+c/2]})}};({0:[],1:[{x:-.28,z:-.15,size:1}],2:[{x:-.55,z:-.1,size:.92},{x:.48,z:-.4,size:.92}],3:[{x:-.72,z:.05,size:.85},{x:.02,z:-.65,size:.95,tall:1.6},{x:.76,z:0,size:.85}],4:[{x:-.9,z:.05,size:.8},{x:-.62,z:-.75,size:.8,tall:2},{x:.68,z:-.72,size:.8,tall:2.6},{x:.92,z:.08,size:.8}]})[e].forEach((e,t)=>o({...e,x:e.x*a},t)),e===4&&((e,n)=>{r.add(b6(.5,1.5,.5),`#fff8ea`,{at:[e,$+.7,n]});for(let t of[-1,1])for(let i of[-1,1])r.add(w6(.05,.45),`#fff8ea`,{at:[e+t*.18,$+1.65,n+i*.18]});r.add(Q(.16),`#f2b32f`,{at:[e,$+1.64,n],scale:[1,1.15,1]}),r.add(T6(.335,.6),l6(t,30,oT),{at:[e,$+1.85,n]}),i.add(S6(.2,.3,.06),`#ffffff`,{at:[e,$+1,-.09999999999999998]})})(0,-.35),n.add(r.build(),i.build(x3));let s={0:[],1:[[.5,.35,.85]],2:[[.1,.55,.85]],3:[[-.35,.8,.8],[.4,.8,.8]],4:[[-.62,.9,.75],[0,.95,.75],[.62,.9,.75]]}[e].map(([e,n,r],i)=>SC(e*a,n,r,0,dT(t,i)));return s.forEach(e=>e.position.y=$-.08),n.add(...s),{root:n,residents:s,voice:`person`}}};function wD({character:e,stage:t,variant:n}){return CD[e??`wild`](t,n)}var TD={city:function(e,t){let n=new Ta;n.add(...y9(t,e,()=>[h9,fT]));let r=e<.5?1:-1,{at:i,blend:a}=ew(t),o=[vT,...l6(e,1,[[yT,bT,ST,xT],[bT,yT,xT,ST],[xT,bT,ST,yT]]),bT,ST],s=[[0,0,.5],[1,0,-.5],[-1,1,-.5],[2,1,.5],[-2,2,.5],[3,2,-.5],[-3,3,-.5]],c=[[-.95,.35,-.75],[.95,.35,.75],[-.2,.5,0],[-1.45,.75,.8],[1.45,.75,-.8]],l=o.map(({wide:e,deep:t,tall:n},o)=>{let[c,l,u]=s[o];return{wide:e,deep:t,tall:n,wish:i(a(0,-1),r*a(c*1.05,u),a(-.65,-.45+l*.88)),extra:o>2}}),u=c.map(([e,t,n],r)=>({wide:.62,deep:.4,tall:1.1,face:.6,wish:i(a(e,t),a(0,n),r<3?.25:.6),extra:r>3})),d=[{...CT,tall:0,face:.1,wish:i(a(0,1),0,.72)},...l,...u],f=[...d.filter(e=>!e.extra),...d.filter(e=>e.extra)],p=uw(t,f),m=e=>p[f.indexOf(e)],h=wT(),g=m(d[0]);h.position.set(g.x,pT+.02,g.z),n.add(h);let _=Math.floor(e*97)%mT.length;o.forEach((e,t)=>{let r=m(l[t]);if(!r)return;let i=new Z,a=new Z;e.build(i,a,mT[(_+t)%mT.length]);let o=new Ta().add(i.build(),a.build(x3));o.position.set(r.x,pT,r.z),n.add(o)});let v=u.flatMap((t,n)=>{let r=m(t),i=uT[(_+n)%uT.length];return r?SC(r.x,r.z,TT,0,{...dT(e,n),clothes:i}):[]});return v.forEach(e=>e.position.y=pT),n.add(...v),{root:n,residents:v,voice:`person`,replaces:!0,runway:{x:g.x,z:g.z}}},range:function(e,t,n=[],r=()=>1/0){let i=new Ta;i.add(...y9(t,e));let{at:a,blend:o,deep:s,front:c}=ew(t),l=Math.hypot(t.x,t.z),u=e<.5?1:-1,d=[[0,0,-.1,1.14,2.86],[1.08,1.3,.52,1,2.2+e*.2],[-1.02,.95,-.62,.88,1.6+e*.15],[-1.85,2,-.68,.74,1.15],[2.05,2.85,-.72,.66,.85]],f={x:c.x/l,z:c.z/l},p=Math.abs(f.x)<.2?u:Math.sign(f.x),m=e=>{for(let n=0;n<40&&p9(t,e.x,e.z)<e.r*.65+.15;n++){let t=Math.min(l,Math.max(-l,e.x*f.x+e.z*f.z));e.x+=(t*f.x-e.x)*.1,e.z+=(t*f.z-e.z)*.1}return e},h=l<1.45?3:l<2?4:5,g=d.slice(0,h).map(([e,t,n,r,i],a)=>{let c=o(u*e,t-l-.1),d=o(0,p*n);return m({x:c*f.x-d*f.z,z:c*f.z+d*f.x-(a%2?.42:.28)*(1-s),r,tall:i})}),_=l6(e,5,fD);g.forEach((t,n)=>{let r=new J(_).offsetHSL(0,0,[0,-.05,.05,-.02,.03][n]),a=tD(new Z,{...t,seed:e*9+n*2},`#${r.getHexString()}`,!0).build();a.name=`peak`,a.position.set(t.x,vD,t.z),i.add(a)});let v=e=>g.some(t=>t.z>e.z+.1&&Math.abs(t.x-e.x)<t.r*.7+.3),y=g.find(e=>!v(e))??g[1],{path:b,pool:x,fall:S}=SD(t,y,c.x,u,r),C=b[b.length-1].clone().setY(.03),w=e=>yD.every(([t,n,i])=>r({x:C.x+t*e,z:C.z+n*e})>i*e*xD),T=1;for(;T>.2&&!w(T);)T-=.05;let E=e=>e<S?.3+e/S*.26:.5*(1-(1-T)*Er.smoothstep(e,.7,1)),D=(e,t,n=new Z)=>{for(let[e,r,i]of t)n.add(Q(i),iD,{at:[e,0,r],scale:[1,.8,1]});let r=n.build();return r.position.copy(e),r},O=new Z().add(o6(.37,.37,.03,12),`#7fd3f4`,{scale:[1.1,1,.75]}),k=D(x.clone().setY($+.05),[[-.3,-.08,.13],[.3,-.06,.12],[-.13,-.16,.11],[.15,-.16,.12]],O),A=D(C,yD.map(e=>e.map(e=>e*T))),j=[{at:S,mesh:k},{at:.97,mesh:A}],M=lD(b,E,e=>e<S?.9:.35,j);M.mesh.name=`waterfall`,A.scale.setScalar(xD);let N=Math.round(S*b.length)+2,P=b.slice(N,-3),F=new Z().add(o6(.44,.44,.06,12),`#e9d8a6`,{at:[x.x,$,x.z],scale:[1.1,1,.75]}).add(s6(P,()=>.72),`#e9d8a6`,{at:[0,-.015,0]}).build(),ee=uD(F.geometry,M.mesh,N,P.length-1),I=new Ta().add(F,M.mesh,...j.map(e=>e.mesh));for(let e of I.children)e.position.sub(x);I.position.copy(x),I.name=`river`,i.add(I);let te=.5,ne={wide:.66,deep:.8,tall:1.35,face:.62},re=[...g.map(e=>({wide:e.r*1.7,deep:e.r*1.7,tall:e.tall*.5,wish:e,fixed:!0})),{wide:.6,deep:.1,tall:0,face:.25,wish:x,fixed:!0},...b.filter((e,t)=>t/b.length>S&&t%3==0).map(e=>({wide:.5,deep:.3,tall:0,face:.05,wish:e,fixed:!0}))],ie=[{wide:1,deep:.95,tall:1.85,face:1.12,wish:a(o(0,.4),o(y.x-u,-p*.75),.6)},{...ne,wish:a(o(0,1),o(y.x+u*.95,-p*.55),.75)},{...ne,extra:!0,wish:a(o(0,.95),-u*o(2.2,.8),.6)},...[[2.4,.2,.9],[-1.8,.9,-1],[-2.9,.4,1],[1.9,1,.9]].map(([e,t,n])=>({wide:.5,deep:.5,tall:.95,extra:!0,wish:a(o(0,t),u*o(e,n),.4)}))],[L,R,ae,...oe]=uw(t,[...re,...ie]).slice(re.length),se=(e,{x:t,z:n},r)=>{let a=e.build();a.position.set(t,r,n),i.add(a)};se(new Z().add(eb(.46,.57,te,8),_,{at:[0,te/2-.01,0]}),L,$),oe.forEach((t,n)=>{if(!t)return;let r=new Z;hD(r,0,0,0,.58,e,20+n),se(r,t,$-.03)});let ce=[L,R,ae].flatMap((e,t)=>{if(!e)return[];let n=xC(e.x,e.z,.82,t===0?u*.15:-u*.2);return n.position.y=$+(t===0?.48:0),n});return i.add(...ce),{root:i,residents:ce,voice:`goat`,replaces:!0,update:e=>{M.update(e),ee()},streams:[{path:b,halves:b.map((e,t)=>E(t/(b.length-1))/2),pool:Math.round(S*(b.length-1))+1,lake:0,ran:M.ran,drawn:I}]}},bigFarm:function(t,n){let r=new Ta,[i,a]=l6(t,4,[[ww,Tw],[Tw,ww],[Ew,ww],[ww,Ew]]);r.add(...y9(n,t,e=>e===0?[h9]:[h9,e<0?i:a]));let{at:o,blend:s}=ew(n),c=l6(t,7,[1,-1]),l=[[-1.6,.35,.75],[-.6,.75,-.6],[.5,1,.45],[1.5,.15,-.8]],u=[[-2.6,-.4,1],[2.7,.6,1],[-3.2,1,-1]],d=Math.min(.78,.6+.11*Math.hypot(n.x,n.z)),f=([e,t,n],r)=>({wide:d*1.08,deep:d*1.02,tall:1.2,face:.45,wish:o(s(0,t),c*s(e,n),s(r%2?.8:.55,.3))}),p={wide:1.32,deep:1.3,tall:2.6,face:.62,shows:1.9,wish:o(s(0,-1),c*s(.35,.3),s(-.55,-.3))},m=uw(n,[p])[0],h={wide:tT*2,deep:.1,tall:2.6,wish:{x:m.x,z:m.z+nT},fixed:!0},[,,...g]=uw(n,[{...p,wish:m,fixed:!0},h,...l.map(f),{wide:1.12,deep:.85,tall:1.35,extra:!0,wish:o(s(0,-.5),-c*s(1.6,.6),s(-.6,.6))},{wide:.6,deep:.6,tall:1.7,extra:!0,wish:o(s(0,-.6),-c*s(2.4,.8),s(-.55,-.4))},{...f([2.5,1.15,-.5],4),extra:!0},...u.map(([e,t,n])=>({wide:.6,deep:.6,tall:1,extra:!0,wish:o(s(0,t),c*s(e,n),-.4)}))]),[_,v,y,...b]=g.splice(l.length),x=[...g,y],S=(e,t)=>{t&&(e.position.set(t.x,$,t.z),r.add(e))},{mill:C,sails:w}=aT(l6(t,3,iT));S(C,m);let T=new Z;wC(T,0,0,l6(t,2,CC),0),S(T.build(),_),S(new Z().add(eb(.28,.28,1.3,10),`#e9e4da`,{at:[0,.65,0]}).add(eb(.3,.3,.1,10),`#b9b3c4`,{at:[0,.75,0]}).add(Q(.29),`#b9b3c4`,{at:[0,1.3,0]}).build(),v);let E={foot:[0,0,0],tall:.92};b.forEach((e,n)=>{let r=new Z().add(eb(.07,.09,.4,6),`#8a5a3b`,{at:[0,.2,0],bends:E}).add(Q(.32),l6(t,30+n,[`#3f9e4d`,`#58b04a`]),{at:[0,.6,0],bends:E});for(let[e,t]of[[-.14,.52],[.15,.6],[0,.74]])r.add(Q(.06,0),`#e8483f`,{at:[e,t,.27],bends:E});S(r.build(),e)});let[D,O]=t<.5?[yC,bC]:[bC,yC],k=x.flatMap((e,t)=>{if(!e)return[];let n=(t%3==2?O:D)(e.x,e.z,d,0);return n.position.y=$,n});r.add(...k);let A=e.windmillSpeed,j=0;return{root:r,residents:k,sails:w,voice:t<.5?`sheep`:`cow`,replaces:!0,feel:e=>void(j=e),update(e,t=1/0){let n=Sw(t,j),r=Sw(t+e,j)>n;A=Math.max(n,r?A:A-e*rT),w.rotation.z-=e*A*Math.PI*2}}},link:function(e,t,n=[],r=pE){var i,a,o;let s=new Ta,{water:c,middle:l,half:u}=hE(t,n,r),d=2*Math.hypot(u.x,u.z),f=c?d*.14:0,p=e=>(c?oE:sE)+f*Math.cos(e*Math.PI),m=-Math.atan2(u.z,u.x);if(c)for(let e of[-1,1]){let t=new Z().add(eb(.52,.7,.7,7),E7,{at:[0,-.03,0]}).build();t.position.set(l.x+e*u.x*.94,0,l.z+e*u.z*.94),s.add(t)}for(let{u:t,piece:n}of c?_E(d,p,e):vE(d,e))n.position.x=l.x+u.x*t*2,n.position.z=l.z+u.z*t*2,n.rotation.y=m,s.add(n);let{crosser:h,cart:g}=(i=l6(e,81,[!0,!1]),a=ET(e,i?`#fffaf0`:`#ffd23f`),o=new Ta().add(a,tE(i)),o.name=`crosser`,{crosser:o,cart:a});return h.visible=!1,s.add(h),{root:s,residents:[],voice:null,replaces:!1,crosser:h,cross(e){if(h.visible=e!==null,e===null)return;let t=(e-.5)*.92;h.position.set(l.x+u.x*t*2,p(t),l.z+u.z*t*2),h.scale.setScalar(Math.max(.02,Math.min(1,e/.08,(1-e)/.08)));let n=-f*Math.PI*Math.sin(t*Math.PI);g.rotation.set(0,m,Math.atan2(n,d),`YZX`)}}}};function ED({kind:e,a:t,b:n},r,i=[],a){return TD[e]((t.variant+n.variant)/2,r,i,a)}var eO=.08,tO=2.3,nO=.36,rO=40,iO=.4,aO=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function oO(e,t,n){let[r,i]=[n.x-t.x,n.z-t.z],a=Math.min(1,Math.max(0,((e.x-t.x)*r+(e.z-t.z)*i)/(r*r+i*i||1)));return{x:t.x+r*a,z:t.z+i*a}}function sO(e,t,n){let r=e.map(e=>({a:e,b:e,r:e.r}));return e.forEach((i,a)=>e.slice(a+1).forEach((e,o)=>{let s=n.some(([e,t])=>e===a&&t===a+1+o||t===a&&e===a+1+o),c=aO(i,e)<5&&t.every(t=>aO(t,oO(t,i,e))>tO);(s||c)&&r.push({a:i,b:e,r:Math.min(i.r,e.r)-.055*aO(i,e)})})),r}function cO(e,t){let n=-1/0,r=t;for(let{a:i,b:a,r:o}of e){let e=oO(t,i,a),s=o-aO(t,e);s>n&&([n,r]=[s,e])}let i=aO(t,r)||1;return{deep:n,out:{x:(t.x-r.x)/i,z:(t.z-r.z)/i}}}function lO(e){let t=(t,n)=>n*Math.max(...e.flatMap(({a:e,b:r,r:i})=>[e[t]*n+i,r[t]*n+i]))+n*iO,[n,r]=[t(`x`,-1),t(`z`,-1)],[i,a]=[Math.ceil((t(`x`,1)-n)/iO)+1,Math.ceil((t(`z`,1)-r)/iO)+1],o=(e,t)=>({x:n+e*iO,z:r+t*iO}),s=Array.from({length:i*a},(t,n)=>cO(e,o(n%i,Math.floor(n/i))).deep+eO),c=(e,t)=>e>=0&&t>=0&&e<i&&t<a&&s[t*i+e]>0,l=s.findIndex(e=>e>0),u=[],[d,f,p]=[l%i,Math.floor(l/i),0],m=[[0,-1],[1,0],[0,1],[-1,0]],h=`${d},${f},0`;do{let[e,t]=m[p],[n,r]=[d+e,f+t];if(c(n,r)){[d,f]=[n,r],p=(p+3)%4;continue}let[a,l]=[s[f*i+d],s[r*i+n]??-.4],[h,g]=[o(d,f),a/(a-l)];u.push({x:h.x+e*iO*g,z:h.z+t*iO*g}),p=(p+1)%4}while(`${d},${f},${p}`!==h);return u}function uO(e,t){let n=e.map((t,n)=>aO(t,e[(n+1)%e.length])),r=Math.max(8,Math.round(n.reduce((e,t)=>e+t)/t)),i=n.reduce((e,t)=>e+t)/r,a=[],[o,s]=[0,0];for(let t=0;t<r;t++){for(;s+n[o]<t*i;)s+=n[o++];let[r,c,l]=[e[o],e[(o+1)%e.length],(t*i-s)/n[o]];a.push({x:r.x+(c.x-r.x)*l,z:r.z+(c.z-r.z)*l})}return a}function dO(e){let t=uO(lO(e),nO);for(let n=0;n<rO;n++)t=t.map((n,r)=>{let[i,a]=[t[(r+t.length-1)%t.length],t[(r+1)%t.length]],o={x:(n.x*2+i.x+a.x)/4,z:(n.z*2+i.z+a.z)/4},{deep:s,out:c}=cO(e,o),l=Math.max(0,s+eO);return{x:o.x+c.x*l,z:o.z+c.z*l}}),n%10==9&&(t=uO(t,nO));return t}function fO(e,t){let{x:n,z:r}=t,i=1/0,a=!1,o=e[e.length-1];for(let t=0;t<e.length;t++){let s=e[t],c=o.x-s.x,l=o.z-s.z,u=Math.min(1,Math.max(0,((n-s.x)*c+(r-s.z)*l)/(c*c+l*l))),d=s.x+c*u-n,f=s.z+l*u-r;i=Math.min(i,d*d+f*f),s.z>r!=o.z>r&&n<c*(r-s.z)/l+s.x&&(a=!a),o=s}return Math.sqrt(i)*(a?1:-1)}var pO=[[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5]];function mO(e,t){let n=t.flatMap(({a:e,b:t,r:n})=>{let r=Math.ceil(aO(e,t)/.9);return Array.from({length:r+1},(i,a)=>({x:e.x+(t.x-e.x)*a/(r||1),z:e.z+(t.z-e.z)*a/(r||1),r:n+eO}))});e.forEach((t,r)=>{if(n.some(e=>aO(e,t)<e.r+.12))return;let[i,a]=[e[(r+e.length-1)%e.length],e[(r+1)%e.length]],o=aO(i,a),s={x:(i.z-a.z)/o,z:(a.x-i.x)/o},c=e=>({x:t.x+s.x*e,z:t.z+s.z*e,r:e}),l=[1.6,1.3,1,.8,.6,.4].find(t=>fO(e,c(t))>t-.06)??.25;n.push(c(l))});let r=[...e,...n.flatMap(({x:e,z:t,r:n})=>pO.map(([r,i])=>({x:e+r*n,z:t+i*n})))],i=[],a=e=>t=>aO(e,t)<e.r+.12;for(;r.length;){let e=n.reduce((e,t)=>r.filter(a(t)).length>r.filter(a(e)).length?t:e);i.push(e),r=r.filter(t=>!a(e)(t))}return i}function hO(e){let t=e.map(({x:e,z:t})=>[e,t]),n=new Z;for(let{edge:e,color:r}of[m9,h9]){let i=e.map(([e,n])=>p6(e?h6(t,e):t,n));if(n.add(f6(i,`open`),r,{facet:.4}),r!==h9.color)continue;let a=i[i.length-1],o=Cd.triangulateShape(a.map(([e,,t])=>new G(e,t)),[]).flatMap(([e,t,n])=>{let[r,i,o]=[a[e],a[t],a[n]];return(i[2]-r[2])*(o[0]-r[0])-(i[0]-r[0])*(o[2]-r[2])>0?[r,i,o]:[r,o,i]});n.add(new ic().setAttribute(`position`,new _s(o.flat(),3)),r,{facet:.4})}let r=n.build();return r.name=`ground`,r}var gO=-.1,_O=.3,vO=4,yO=1.4,bO=(e,t)=>Math.max(0,aO(e,t)-yO)/vO,xO=(t,n)=>Math.max(...t.map(e=>bO(e,n)))+e.popSeconds;function SO(t,n){let r=t.geometry.getAttribute(`position`),i=Float32Array.from({length:r.count},(e,t)=>r.getY(t)),a=Float32Array.from({length:r.count},(e,t)=>bO({x:r.getX(t),z:r.getZ(t)},n)),o=a.map(e=>gO+-.30000000000000004*Math.min(1,e/_O));return t=>{for(let n=0;n<i.length;n++){let s=(1-Math.min(1,Math.max(0,(t-a[n])/e.popSeconds)))**3;r.setY(n,i[n]+(o[n]-i[n])*s)}r.needsUpdate=!0}}var CO=.15;function wO(e,t,n,r){if(e.index)return null;let i=e.getAttribute(`position`),a=new K,o=[];for(let e=0;e<i.count;e+=3){let s=!0;for(let o=e;s&&o<e+3;o++)a.fromBufferAttribute(i,o).applyMatrix4(n),s=a.y<t(a)+CO&&a.y<r;s||o.push(e,e+1,e+2)}if(o.length===i.count)return null;let s=new ic;for(let[t,{array:n,itemSize:r}]of Object.entries(e.attributes)){let e=new Float32Array(o.length*r);o.forEach((t,i)=>{for(let a=0;a<r;a++)e[i*r+a]=n[t*r+a]}),s.setAttribute(t,new ms(e,r))}return s}var TO=.15,EO=$+.022,ek=.42,tk=.27,nk=.14,rk=.62,ik=.1,ak=.34,ok=.12,sk=5.5,ck=.75,lk=[1,1.2,.8],uk=.62,dk=24;function fk(e){let[t,n]=[e.map(e=>e.x),e.map(e=>e.z)],[r,i]=[Math.min(...t)-.5,Math.min(...n)-.5],[a,o]=[Math.ceil((Math.max(...t)+.5-r)/TO)+1,Math.ceil((Math.max(...n)+.5-i)/TO)+1],s=new Float32Array(a*o);for(let t=0;t<s.length;t++)s[t]=fO(e,{x:r+t%a*TO,z:i+Math.floor(t/a)*TO});return{left:r,top:i,wide:a,deep:o,inside:s,high:new Float32Array(a*o),risky:new Uint8Array(a*o),space:new Float32Array(a*o).fill(1)}}function*pk({left:e,top:t,wide:n,inside:r,space:i},a){let o=0;for(let s=0;s<i.length;s++)r[s]>.5||r[s]<-.9||(i[s]=a({x:e+s%n*TO,z:t+Math.floor(s/n)*TO}),++o%200==0&&(yield))}function mk(e,t,n,r=1){let{left:i,top:a,wide:o,deep:s,high:c}=e;t.updateWorldMatrix(!0,!0);let l=t.matrixWorld.clone().invert(),u=new Si,[d,f]=[[0,0,0],[0,0,0]],p=e=>{if(!e.visible||e.name===`river`||(e.children.forEach(p),!(e instanceof sl)))return;let t=e.geometry.attributes.position.array,m=e.geometry.index?.array,h=u.multiplyMatrices(l,e.matrixWorld).elements,g=m?.length??t.length/3,_=e=>(m?m[e]:e)*3,v=e=>h[1]*t[e]+h[5]*t[e+1]+h[9]*t[e+2]+h[13];for(let e=0;e<g;e+=3){let l=Math.max(v(_(e)),v(_(e+1)),v(_(e+2)));if(l<EO)continue;for(let o=0;o<3;o++){let s=_(e+o);d[o]=(n.x+(h[0]*t[s]+h[4]*t[s+1]+h[8]*t[s+2]+h[12])*r-i)/TO,f[o]=(n.z+(h[2]*t[s]+h[6]*t[s+1]+h[10]*t[s+2]+h[14])*r-a)/TO}let[u,p]=[Math.max(0,Math.round(Math.min(...d))),Math.min(o-1,Math.round(Math.max(...d)))],[m,g]=[Math.max(0,Math.round(Math.min(...f))),Math.min(s-1,Math.round(Math.max(...f)))],y=p-u<2&&g-m<2,b=Math.sign((d[1]-d[0])*(f[2]-f[0])-(d[2]-d[0])*(f[1]-f[0]))||1;for(let e=m;e<=g;e++)for(let t=u;t<=p;t++){let n=e*o+t;c[n]<l&&(y||hk(d,f,b,t,e))&&(c[n]=l)}}};t.children.forEach(p)}function hk(e,t,n,r,i){for(let a=0;a<3;a++){let o=(a+1)%3,[s,c]=[e[o]-e[a],t[o]-t[a]];if((s*(i-t[a])-c*(r-e[a]))*n<-.55*Math.hypot(s,c))return!1}return!0}var gk=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]];function _k({wide:e,deep:t},n,r){let i=new Float32Array(e*t).fill(1/0),a=new Float32Array(e*t),o=new Int32Array(e*t).fill(-1),s=[],c=(e,t)=>void(s[Math.floor(t*8)]??=[]).push(e);for(let[e,t]of n)t>=i[e]||(i[e]=t,c(e,t));for(let n=0;n<s.length;n++)for(let l=0;l<(s[n]?.length??0);l++){let u=s[n][l];if(Math.floor(i[u]*8)<n)continue;let[d,f]=[u%e,Math.floor(u/e)];for(let[n,s,l]of gk){if(d+n<0||f+s<0||d+n>=e||f+s>=t)continue;let p=u+s*e+n,m=i[u]+r[p]*l*TO;m<i[p]-1e-6&&(i[p]=m,a[p]=a[u]+l*TO,o[p]=u,c(p,m))}}return{cost:i,far:a,before:o}}function vk({middle:e,half:t},n){let r=Math.hypot(t.x,t.z),[i,a]=[n.x-e.x,n.z-e.z];return Math.abs((a*t.x-i*t.z)/r)<uk&&Math.abs((i*t.x+a*t.z)/r)<r+.4}function yk({wide:e,deep:t},n){let r=new Float32Array(e*t);for(let e=0;e<r.length;e++)r[e]=n(e)?0:99;let i=(n,i,a,o)=>{i>=0&&i<e&&a>=0&&a<t&&(r[n]=Math.min(r[n],r[a*e+i]+o*TO))};for(let t of[-1,1])for(let n=0;n<r.length;n++){let a=t<0?n:r.length-1-n,[o,s]=[a%e,Math.floor(a/e)];i(a,o+t,s,1),i(a,o,s+t,1),i(a,o+t,s+t,Math.SQRT2),i(a,o-t,s+t,Math.SQRT2)}return r}function*bk(e,t,n,r){let{left:i,top:a,wide:o,deep:s,inside:c,high:l,risky:u,space:d}=e,f=e=>({x:i+e%o*TO,z:a+Math.floor(e/o)*TO}),p=e=>Math.round((e.z-a)/TO)*o+Math.round((e.x-i)/TO),m=new Set(t.kind===`end`?t.path.slice(0,-5).map(p):[]),h=yk(e,e=>l[e]>0),g=new Float32Array(l.length);for(let e=0;e<l.length;e++)if(!(c[e]<-.4))for(let t=1;t*TO<3.4&&e+t*o<l.length;t++)l[e+t*o]-.42>t*TO*ck+.1&&(g[e]=1);let _=new Float32Array(l.length);for(let e=0;e<l.length;e++){let{x:t,z:n}=f(e);if(h[e]<nk||c[e]<-.24-.1||d[e]<ok||m.has(e)){_[e]=1/0;continue}let i=.7+.7*Math.sin(t*2.1+r*9)*Math.sin(n*2.4+r*23),a=c[e]<-.05?40:c[e]<.65?13:c[e]<.9?4:0,o=d[e]<.45?12:0;_[e]=1+i+a+o+g[e]*9+u[e]*6+Math.max(0,.7-h[e])*2.5+(h[e]<.2?30:h[e]<tk?14:h[e]<ek?3:0)}yield;let v=a+s*TO,y=e=>!(c[e]<=-.09)||h[e]<nk||d[e]<ok||c[e]>-.18&&d[e]>2*ok?1/0:Math.max(0,ak-d[e])*40+g[e]*12+u[e]*14+(v-f(e).z)*1.1,b=[];for(let e=0;e<l.length;e++)c[e]<=-.09&&Number.isFinite(_[e])&&Number.isFinite(y(e))&&b.push([e,y(e)]);let x=new Map(b),S=e=>Math.min(rk,h[e]-.12,c[e]-.5),C=[];if(t.kind===`lake`)for(let e=0;e<l.length;e++){let t=S(e);t>=ik&&C.push({n:e,worth:t*14-g[e]*8,from:0})}else t.kind===`pool`?t.at.forEach((e,t)=>{for(let[n,r]of[[0,.32],[.24,.26],[-.24,.26],[.36,.1],[-.36,.1]])C.push({n:p({x:e.x+n,z:e.z+r}),worth:-g[p(e)]*6-(r<.2),from:t})}):t.path.forEach((e,t)=>C.push({n:p(e),worth:t*4,from:t}));let w=({before:e},t)=>{let n=[];for(let r=t;r>=0;r=e[r])n.push(f(r));return n},T=[],E=-1/0,D=(e,n,r,i,a)=>{if(!Number.isFinite(r)||!Number.isFinite(_[e.n]))return;let o=Math.min(sk,n)*(t.kind===`end`?0:8)-r+e.worth+(i?dk:0);o<=E||(E=o,T.push({path:a,n:e.n,from:e.from,under:i,good:o}))};if(t.kind===`pool`)t.at.forEach((t,n)=>{let r=C.filter(e=>e.from===n&&Number.isFinite(_[e.n]));if(!r.length)return;let i=_k(e,r.map(e=>[e.n,0]),_);for(let[e,t]of b)D(r[0],i.far[e],i.cost[e]+t,!1,()=>w(i,e).reverse())});else{let t=_k(e,b,_);for(let e of C)D(e,t.far[e.n],t.cost[e.n],!1,()=>w(t,e.n))}for(let{middle:t,half:r}of n){yield;let n=Math.hypot(r.x,r.z),i={x:-r.z/n,z:r.x/n},a=_.slice();for(let e=0;e<a.length;e++)vk({middle:t,half:r},f(e))&&(a[e]=1/0);let o=_k(e,b,a);for(let n of[1,-1]){let r=e=>({x:t.x-i.x*n*e,z:t.z-i.z*n*e}),s=e=>lk.map(t=>p(r(t*e))).find(e=>Number.isFinite(a[e]??NaN)),[l,u]=[s(-1),s(1)];if(l===void 0||c[l]<.5)continue;let d=.3;for(;d<1&&!Number.isFinite(y(p(r(d))));)d+=.1;let f=y(p(r(d))),m=Number.isFinite(f)?f:void 0;if(m===void 0&&u===void 0)continue;let[h,g]=m===void 0?[1+o.far[u],1+o.cost[u]]:[d,d+m];if(!Number.isFinite(g))continue;let _=_k(e,[[l,0]],a),v=()=>m===void 0?w(o,u):[r(d)];for(let e of C)D(e,_.far[e.n]+1+h,_.cost[e.n]+1+g,!0,()=>[...w(_,e.n),t,...v()])}}let O=T.at(-1);if(!O)return null;let k=O.path(),A=k.findIndex(e=>x.has(p(e))),j=A<0?k:k.slice(0,A+1),M=t.kind===`pool`?t.at[O.from]:null,N=e=>M!==null&&Math.hypot(e.x-M.x,e.z-M.z)<.35,P=Math.min(...j.filter(e=>!N(e)).map(e=>h[p(e)])),F=e=>O.under&&n.some(({middle:t})=>Math.hypot(e.x-t.x,e.z-t.z)<lk[0]),ee=O.under?yk(e,e=>l[e]>0&&!n.some(t=>vk(t,f(e)))):h,I=e=>{let[t,n]=[(e.x-i)/TO,(e.z-a)/TO],[r,s]=[Math.floor(t),Math.floor(n)],c=e=>h[e*o+r]*(1-t+r)+h[e*o+r+1]*(t-r);return c(s)*(1-n+s)+c(s+1)*(n-s)};for(let e of[16,10,6,3,1]){let n=M?xk([M,...j],e,.14).slice(1):xk(j,e,.14);for(let e=0;e<5;e++)for(let e=1;e<n.length-1;e++){let[t,r,i]=[n[e],n[e-1],n[e+1]];if(I(t)>.36||c[p(t)]<.3||N(t)||F(t))continue;let a=Math.hypot(i.x-r.x,i.z-r.z)||1;for(let o of[-.025,.025]){let s={x:t.x+(i.z-r.z)/a*o,z:t.z-(i.x-r.x)/a*o};I(s)>I(n[e])+.001&&(n[e]=s)}}let r=n.map(e=>F(e)?Math.min(ek,ee[p(e)]):I(e));if(!(e>1&&r.some((e,t)=>e<Math.min(.23,P)&&!N(n[t]))))return{kind:t.kind,path:n,room:r,lake:t.kind===`lake`?S(O.n):0,from:O.from,under:O.under}}return null}function xk(e,t,n){let r=e.map(e=>({...e}));for(let e=0;e<t;e++)r=r.map((e,t)=>t===0||t===r.length-1?e:{x:(r[t-1].x+e.x*2+r[t+1].x)/4,z:(r[t-1].z+e.z*2+r[t+1].z)/4});let i=[r[0]],a=n;for(let e=1;e<r.length;e++){let t=r[e-1],o=r[e],s=Math.hypot(o.x-t.x,o.z-t.z);for(;s>=a;)t={x:t.x+(o.x-t.x)*a/s,z:t.z+(o.z-t.z)*a/s},i.push(t),s-=a,a=n;a-=s}return a<n-.04&&i.push(r[r.length-1]),i}var Sk=`#e9d8a6`,Ck=`#6fcdf2`,wk=`#7fd3f4`,Tk=1.15,Ek=[.22,.3],eA=.1,tA=.03,nA=.025,rA=.1,iA=(e,t)=>e.reduce((e,n,r)=>t(n)?r:e,-1),aA=e=>e.reduce((t,n,r)=>t+(r?n.distanceTo(e[r-1]):0),0),oA=({left:e,top:t,wide:n},r)=>Math.round((r.z-t)/.15)*n+Math.round((r.x-e)/.15);function sA(e,t){let{high:n}=e;for(let r of t){let t=oA(e,r);t>=0&&t<n.length&&(n[t]=Math.max(n[t],$+.03))}}function cA({left:e,top:t,wide:n,deep:r,high:i},a,o){for(let{x:s,z:c,r:l}of a){let[a,u,d]=[(s-e)/.15,(c-t)/.15,(l+o)/.15];for(let e=Math.max(0,Math.ceil(u-d));e<=Math.min(r-1,u+d);e++)for(let t=Math.max(0,Math.ceil(a-d));t<=Math.min(n-1,a+d);t++)Math.hypot(t-a,e-u)<=d&&(i[e*n+t]=Math.max(i[e*n+t],$+.03))}}function lA({left:e,top:t,wide:n,deep:r,risky:i},a){a.forEach((o,s)=>{for(let c of a.slice(s+1)){let[a,s,l]=[c.x-o.x,c.z-o.z,Math.min(o.r,c.r)],u=Math.hypot(a,s);if(u>5.2)continue;let d=(e,t,n,r)=>[Math.max(0,Math.ceil((Math.min(t,n)-l-e)/.15)),Math.min(r-1,Math.floor((Math.max(t,n)+l-e)/.15))],[[f,p],[m,h]]=[d(e,o.x,c.x,n),d(t,o.z,c.z,r)];for(let r=m;r<=h;r++)for(let c=f;c<=p;c++){let d=e+c*.15-o.x,f=t+r*.15-o.z,p=Math.min(1,Math.max(0,(d*a+f*s)/(u*u)));(d-a*p)**2+(f-s*p)**2<l*l&&(i[r*n+c]=1)}}})}var uA=({shore:e,old:t})=>n=>{let r=_9(fO(e,n));return r<.3?r:r+Math.max(0,...t.map(e=>Math.hypot(n.x-e.x,n.z-e.z)<e.r-.1?e.lift:0))};function*dA(e){let{shore:t,standing:n,arches:r,springs:i,streams:a,places:o,others:s,room:c,seed:l}=e,u=fk(t);yield,yield*pk(u,c);let d=i;for(let[e,{model:t,size:r,x:i,z:a}]of n.entries()){yield;let n=u.high.slice();mk(u,t,{x:i,z:a},r);let o=e=>[-.13,0,.13].map(t=>oA(u,{x:e.x+t,z:e.z})).some(t=>u.high[t]>n[t]&&u.high[t]>e.y);d=d.filter(({on:t,path:n})=>t===e||!n.some(o))}yield;let f=[-.1,-3*rA].map(e=>{let t={...u,high:u.high.slice()};return cA(t,s,e),t});cA(u,s,rA),yield,lA(u,o),yield;let p=[],m=a.map(({path:e,halves:t,pool:n})=>{let r=e.findIndex((r,i)=>{if(i<=n||i===e.length-1)return!1;let[a,o]=[e[i+1].x-e[i-1].x,e[i+1].z-e[i-1].z],s=Math.hypot(a,o)||1;return[-1.15,0,1.15].some(e=>u.high[oA(u,{x:r.x+o/s*t[i]*e,z:r.z-a/s*t[i]*e})]>0)});return r<0?e.length:r});for(let[e,n]of a.entries()){let{path:r,pool:i,lake:a}=n,o=Math.max(i+1,iA(r,e=>e.y>$)),c=r[r.length-1];if(m[e]===r.length&&fO(t,c)<=-.1&&s.every(e=>Math.hypot(e.x-c.x,e.z-c.z)>e.r)){let e=r.slice(o+1);p.push({course:{kind:`end`,path:e,room:e.map(()=>1),lake:a,from:0,under:!1},head:r.slice(0,o+1),pool:i,lake:a,old:n}),sA(u,r)}}for(let[e,t]of a.entries()){if(p.some(e=>e.old===t))continue;let{path:n,pool:i,lake:a}=t,o=Math.min(m[e]-1,Math.max(i+1,iA(n,e=>e.y>$))),s=(yield*bk(u,{kind:`end`,path:n.slice(i+1,o+1)},r,l))??(yield*bk(u,{kind:`pool`,at:[n[i]]},r,l));p.push({course:s,head:n.slice(0,s?.kind===`end`?i+1+s.from:Math.max(s?1:2,i+1)),pool:i,lake:a,old:t}),s&&sA(u,s.path)}if(p.some(e=>e.course))return{chart:u,plans:p};let h=d.map(({path:e})=>e[e.length-1]),g=null,_=null;for(let e of[u,...f]){if(_)break;h.length&&(g=yield*bk(e,{kind:`pool`,at:h},r,l)),_=g??(yield*bk(e,{kind:`lake`},r,l))}let v=g?d[g.from].path:[];return _&&p.push({course:_,head:v,pool:Math.max(0,v.length-1),lake:_.lake}),{chart:u,plans:p}}function fA(e,{x:t,y:n,z:r},i,a,o,s){let c=Array.from({length:16},(e,n)=>{let a=n/16*Math.PI*2,o=i*(1+.08*Math.sin(a*3+s*20)+.05*Math.sin(a*2+s*50));return[t+Math.sin(a)*o*1.1,r+Math.cos(a)*o*.9]});e.add(f6([p6(c,n+a-.03),p6(c,n+a)]),o)}var pA=(e,t)=>t?pA(e.map((t,n)=>(e[Math.max(0,n-1)]+t+e[Math.min(e.length-1,n+1)])/3),t-1):[...e];function mA(e,{course:t,head:n,pool:r,lake:i,old:a}){let o=uA(e),s=[...n.slice(r+1),...t?.path??[]],c=(e,t,n)=>{let[r,i]=[e[Math.max(0,t-1)],e[Math.min(e.length-1,t+1)]],a=Math.hypot(i.x-r.x,i.z-r.z)||1;return o({x:e[t].x+(i.z-r.z)/a*n,z:e[t].z-(i.x-r.x)/a*n})},l=s.map(e=>o(e)),u=l.map((e,t)=>e<0?e:Math.max(...l.slice(Math.max(0,t-2),t+2),c(s,t,.3),c(s,t,-.3))).map(e=>Math.max(nA,e+tA));for(let e=u.length-2;e>=0;e--)u[e]=Math.max(u[e],u[e+1]);let d=s.map((e,t)=>new K(e.x,u[t],e.z)),f=n.slice(0,r+1),p=Math.max(f[r]?Math.max(a?f[r].y:0,o(f[r])+tA):0,d[0]?.y??0),m=[...f.map((e,t)=>e.clone().setY(t<r?Math.max(e.y,p):p)),...d],h=[...n.map((e,t)=>a?.halves[t]??.14),...pA((t?.room??[]).map((e,t,{length:n})=>{let r=Ek[0]+(Ek[1]-Ek[0])*t/n;return Math.max(.12,Math.min(r,e-eA-.02))}),2).map((e,n)=>Math.min(e,Math.max(.11,t.room[n]-.05)))];if(a&&n.length>r+1)for(let e=0;e<6&&n.length+e<h.length;e++)h[n.length+e]+=(a.halves[n.length-1]-h[n.length+e])*(6-e)/7;let g=(t,n,r)=>{let[i,a,o]=[m[t],m[Math.max(f.length,t-1)],m[Math.min(m.length-1,t+1)]],s=Math.hypot(o.x-a.x,o.z-a.z)||1,[c,l]=[(o.z-a.z)/s,(a.x-o.x)/s],u=n;for(;u>r&&[-1,1].some(t=>e.room({x:i.x+c*u*t,z:i.z+l*u*t})<.05);)u-=.03;return u};s.forEach((e,t)=>h[t+f.length]=g(t+f.length,h[t+f.length],.1));let _=e=>t=>e[Math.round(t*(e.length-1))]*2,v=(e,t,n)=>{let r=e.getAttribute(`position`),i=r.count/3-1;for(let e=i;e>=t;e--)for(let t of[e*3,e*3+2]){let[a,s]=[r.getX(t),r.getZ(t)],c=o({x:a,z:s})+.02;e<i&&(c=Math.max(c,2*(o({x:(a+r.getX(t+3))/2,z:(s+r.getZ(t+3))/2})+.02)-r.getY(t+3))),r.setY(t,n(r.getY(t),c))}e.computeVertexNormals()},y=[],b=new Z,x=iA(m,e=>e.y>$),S=m.slice(r,x+1),C=s6(S,_(h.slice(r,x+1).map((e,t)=>t?g(r+t,e+eA,e):e+eA)));v(C,0,(e,t)=>Math.min(e,Math.max(-.1,t)));let w=(e,t)=>{let n=new Z;for(let[e,r,i]of t)n.add(Q(i),iD,{at:[e,0,r],scale:[1,.55,1]});let r=n.build();return r.position.copy(e),r};if(r){let t=h[r-1]/.14*.25;fA(b,m[r],t+.08,-.012,Sk,e.seed),fA(b,m[r],t,.002,wk,e.seed);let n=[[-.8,-.24,.36],[.8,-.2,.32],[0,-.52,.36]].map(e=>e.map(e=>e*t));y.push({at:r/(m.length-1),mesh:w(m[r],n)})}if(i&&(fA(b,m[0],i+.1,-.012,Sk,e.seed),fA(b,m[0],i,.004,Ck,e.seed)),t){let t=m[m.length-1].clone().setY(.03),[n,r]=[t.clone().sub(m[m.length-4]),h[h.length-1]*.8],[i,a]=[n.x,n.z].map(e=>e/Math.hypot(n.x,n.z)),o=[[-r,-.05,.14],[0,.03,.17],[r,-.05,.13]].map(([e,t,n])=>[e*a+t*i,t*a-e*i,n]),s=1;for(;s>.2&&o.some(([n,r,i])=>e.room({x:t.x+n*s,z:t.z+r*s})<i*s*Tk);)s-=.05;y.push({at:.98,mesh:w(t,o.map(e=>e.map(e=>e*s)))})}b.add(C,Sk,{at:[0,-.012,0]});let T=lD(m,_(h),e=>e*(m.length-1)<r?.9:.35,y,a?{ran:a.ran(),wet:aA(m.slice(0,n.length))}:{wet:i&&i*1.25+.35});v(T.mesh.geometry,f.length,Math.max);let E=b.build(),D=uD(E.geometry,T.mesh,r,S.length-1),O=new Ta().add(E,T.mesh,...y.map(e=>e.mesh));O.name=`river`;let k=0,A=e=>{k+=e,E.position.y=a?0:-.12*Math.max(0,1-k/.6)**2,i&&(T.mesh.position.y=E.position.y),T.update(e),D()};return A(0),{update:A,stream:{path:m,halves:h,pool:r,lake:i,ran:T.ran,drawn:O}}}var hA=.55,gA=7,_A=2,vA=[`#ff8fb8`,`#ffffff`,`#ffd64f`,`#c59bf0`];function yA(e,t,n){let r=uA(e),{seed:i}=e,{left:a,top:o,wide:s,high:c,inside:l}=t,u=n.flatMap(({path:e,lake:t})=>[...e.filter(e=>e.y>0).map(e=>({x:e.x,z:e.z,r:.4})),...t?[{x:e[0].x,z:e[0].z,r:t+.25}]:[]]),d=[];for(let e=0;e<c.length;e++){if(l[e]<.85||c[e])continue;let[t,n]=[e%s,Math.floor(e/s)];if(t%2||n%2)continue;let r=9;for(let t=-10;t<=10;t++)for(let n=-10;n<=10;n++)c[e+t*s+n]>.47&&(r=Math.min(r,Math.hypot(n,t)*.15));r>=hA&&d.push({x:a+t*.15,z:o+n*.15,open:r})}let f=new Z,p=0,m=0;for(;p<gA;){let e=null;for(let t of d){let n=Math.min(t.open,1.5,...u.map(e=>Math.hypot(e.x-t.x,e.z-t.z)-e.r+.2));n>=hA&&n>(e?.open??0)+.01&&(e={...t,open:n})}if(!e)break;let{x:t,z:n,open:a}=e,o=r(e)-.01,s=u.some(e=>e.r===.4&&Math.abs(e.x-t)<.5&&e.z<n&&n-e.z<1.5);if(m<_A&&a>.95&&!s)hD(f,t,o-.02,n,.6,i,40+p),m++;else if(p%2){let e=l6(i,50+p,[`#58b04a`,`#3f9e4d`,`#7dbb3c`]);f.add(Q(.2),e,{at:[t,o+.11,n],scale:[1.1,.85,1]}).add(Q(.14),e,{at:[t+.2,o+.07,n+.05],scale:[1.1,.85,1]})}else{let e=l6(i,60+p,vA);for(let[r,i]of[[0,0],[.19,.08],[-.17,.1],[.05,-.17],[-.06,.23]])f.add(Q(.105,0),e,{at:[t+r*1.3,o+.09,n+i*1.3],scale:[1,.7,1]}).add(Q(.045,0),`#ffc93c`,{at:[t+r*1.3,o+.17,n+i*1.3+.03]})}u.push({x:t,z:n,r:.6}),p++}if(!p)return null;let h=f.build();return h.name=`lawn`,h}var bA=.62,xA=t=>({x:t.x*e.spotSpread,z:t.z*e.spotSpread,r:t9(t.stage)*t.size});function SA({a:t,b:n},r,i=e.seas.keyboard){let a=Math.max(t.size,n.size),o={x:(t.x+n.x)/2,z:(t.z+n.z)/2},s=({x:t,z:n})=>({x:(t-o.x)*e.spotSpread/a,z:(n-o.z)*e.spotSpread/a});return{size:a,middle:o,span:s(n),others:r.filter(e=>e.id!==t.id&&e.id!==n.id).map(s),room:({x:t,z:n})=>my(i,{x:o.x*e.spotSpread+t*a,z:o.z*e.spotSpread+n*a})/a}}function CA(t,n,r){let{size:i,middle:a,room:o}=SA(t,n,r),s=[...t.before??[],t],c=[...new Map(s.flatMap(e=>[e.a,e.b]).map(e=>[e.id,e])).values()],l=({x:t,z:n})=>({x:(t-a.x)*e.spotSpread/i,z:(n-a.z)*e.spotSpread/i}),u=c.map(e=>({...l(e),r:t9(4)*e.size/i})),d=n.filter(e=>!c.some(t=>t.id===e.id)).map(l),f=e=>c.findIndex(t=>t.id===e.id);return{size:i,middle:a,room:o,stands:u,others:d,ties:s.map(({a:e,b:t})=>[f(e),f(t)]),joins:s,from:l}}var wA=new WeakMap;function TA(e,t,n){let r=wA.get(e);if(r&&r.sea===n)return r;let{stands:i,others:a,ties:o}=CA(e,t,n),s=sO(i,a,o),c=dO(s),l={sea:n,shore:c,circles:mO(c,s)};return wA.set(e,l),l}function EA(t,n,r){let{size:i,middle:a,span:o,others:s,room:c}=SA(t,n,r),l=(t,n)=>({x:a.x*e.spotSpread+t.x*i,z:a.z*e.spotSpread+t.z*i,r:n*i});if(t.kind===`island`)return TA(t,n,r).circles.map(e=>l(e,e.r));if(t.kind===`link`)return yE(o,s,c).map(e=>l(e,bA));let u=Math.ceil(2*Math.hypot(o.x,o.z)/.9);return Array.from({length:u+1},(e,t)=>{let n=2*t/u-1;return l({x:o.x*n,z:o.z*n},t9(4))})}var ej=e.popOver;function tj(t,n=ej){let r=Math.max(0,t/e.popSeconds);return r>=1?1:Math.max(.02,Math.sqrt(r*(1.5-r**2/2))+n*r**3*(1-r))}var nj=.12,rj=25,ij=e.bounce.perk*e.bounce.perkMost,aj=.6,oj=.2,sj=.55,cj=.12,lj=e.joinSpreadSeconds+cj+e.popSeconds,uj=.5,dj=.003,fj=e=>({tall:e,wide:1+(1-e)*.25}),pj={tall:0,wide:0},mj=fj(e.squash),hj=(e,t,n=ej)=>{let r=tj(t,n);return{tall:e.tall+(1-e.tall)*r,wide:e.wide+(1-e.wide)*r}},gj=(e,t,{tall:n,wide:r})=>e.scale.set(t*r,t*n,t*r),_j=e=>{let t=new So().setFromObject(e.root);return{tall:t.max.y,wide:t.max.x-t.min.x}};function vj(e){let t=[];e.updateWorldMatrix(!0,!0);let n=e.getWorldPosition(new K);return e.traverse(e=>{if(!(e instanceof sl))return;let r=e.geometry.getAttribute(`position`);for(let i=0;i<r.count;i++){let a=new K().fromBufferAttribute(r,i).applyMatrix4(e.matrixWorld);a.y<0&&t.push(a.sub(n))}}),t}var yj=e=>e.residents.map(e=>({body:e,y:e.position.y,turn:e.rotation.y,size:e.scale.x,late:0})),bj=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),xj=.98,Sj=30;function Cj(e,t,n,r){let[i,a]=[Math.sin(r),Math.cos(r)],o=e.map(({x:e,y:t,z:n})=>({side:Math.abs(e),up:t*a-n*i,ahead:-t*i-n*a})),s=Math.tan(t/2),c=e=>{let t=Math.max(...o.map(t=>t.up-s*e*t.ahead)),n=Math.min(...o.map(t=>t.up+s*e*t.ahead));return{back:(t-n)/(2*s*e),up:(t+n)/2}},l=c(xj),u=Math.max(...o.map(e=>e.side/(s*n*xj)-e.ahead));if(l.back<u){let[e,t]=[0,xj];for(let n=0;n<Sj;n++){let n=(e+t)/2;(l=c(n)).back<u?t=n:e=n}}return{tilt:r,distance:l.back+l.up*a/i,aimZ:-l.up/i}}var wj=new _m,Tj=new cc(new K(0,1,0),0),Ej=new cc,eM=new K,tM=new K;function nM(t,n,r,i=e.seas.keyboard,a=!1){let o=e.oceanRadius;wj.setFromCamera(new G(n,r),t);let s=wj.ray.intersectPlane(Tj,new K);if(!a&&s&&my(i,s)>=0)return{x:s.x/o,z:s.z/o,over:`sea`};t.matrixWorld.extractBasis(eM,tM,Ej.normal),Ej.constant=0;let c=wj.ray.intersectPlane(Ej,new K);return{x:c.dot(eM)/o,z:-c.dot(tM)/o,over:`sky`}}var rM=32,iM=Er.degToRad(40),aM=3.4,oM=.7,sM=3.5,cM=.1;function lM(){let t=[];for(let n=0;n<24;n++){let r=n/24*Math.PI*2,i=Math.cos(r)*e.oceanRadius,a=Math.sin(r)*e.oceanRadius;t.push(new K(i,0,a)),a<0&&t.push(new K(i*.85,aM,a*.85))}return t}function uM(e){let{thick:t,tuck:n}=cy(e);return uy.flatMap(r=>{let[i,a,o]=[dy(e,r),dy(e,r,n),ly(e,r)];return[new K(i.x,0,i.z),new K(a.x,-t,a.z),new K(o.x,sM,o.z)]})}function dM(e,t,{tilt:n,distance:r,aimZ:i}){e.fov=rM,e.aspect=t,e.position.set(0,Math.sin(n)*r,Math.cos(n)*r+i),e.lookAt(0,0,i),e.updateProjectionMatrix(),e.updateMatrixWorld()}function fM(e){let t=new Tp,n=lM(),r=new K;for(let i=15;i<200;i+=.5)if(dM(t,e,{tilt:iM,distance:i,aimZ:oM}),n.every(e=>(r.copy(e).project(t),Math.abs(r.x)<.95&&Math.abs(r.y)<.95)))return i;return 200}function pM(t,n,r=e.seas.keyboard){if(r.wide===r.deep){dM(t,n,{tilt:iM,distance:fM(n),aimZ:oM});return}let{upright:i,sideways:a}=e.phoneTilt,o=Er.degToRad(n<1?i:a);dM(t,n,Cj(uM(r),Er.degToRad(rM),n,o))}var mM=3,hM=.8,gM=12,_M=.3,vM=1.2,yM=.3,bM=.6,xM=.75,SM=.11,CM=2.6,wM=3.2,TM=.16,EM=3.4,eN=16,tN=9,nN=Math.PI*2,rN=`#fffaf0`;function iN(e){let{position:t,normal:n}=e.toNonIndexed().attributes;return{at:t.array,looks:n.array}}var aN=e=>_6(e,(e,t)=>t.y>-.9);function oN(e){let t=[`#ff5a4e`,rN,`#ffc93c`,rN,`#3f7fe8`,rN],n=[.5,0,-.45];t.forEach((r,i)=>{let a=new nf(.64,3,8,i/t.length*nN,nN/t.length);e.add(iN(a),r,{turn:n})});for(let t of[0,Math.PI]){let r=g6([[.16,.6],[.11,.665]],7).rotateX(t);e.add(r,rN,{turn:n})}}function sN(e){for(let t=0;t<4;t++){let n=new rf(.46,.22,8,5,nN/4);n.rotateZ(t/4*nN),n.rotateX(-Math.PI/2),e.add(aN(iN(n)),t%2?rN:`#ff6b9d`,{at:[0,.1,0]})}}function cN(e){let t=(t,n)=>e.add(aN(C3(n.rotateZ(.26-Math.PI/2))),t,{at:[0,.1,0]}),n=(e,n,r=9)=>t(e,g6(n,r,`open`));t(`#1f9c67`,g6([[.37,.5],[.32,.61],[.2,.68]],9).rotateZ(Math.PI)),n(`#2fbf83`,[[.37,-.5],[.37,-.42]]),n(`#fff3d9`,[[.37,-.42],[.37,-.02]]),n(`#ff5a4e`,[[.37,-.3],[.405,-.26],[.405,-.18],[.37,-.14]]),n(`#2fbf83`,[[.37,-.02],[.35,.12],[.25,.27],[.15,.36],[.15,.54]]),n(`#8ce8bf`,[[.15,.52],[.2,.545],[.2,.605],[.12,.63]],8),t(`#c98f55`,g6([[.11,.6],[.13,.76],[.1,.8]],7))}var lN={ball:[.7,.7],ring:[.76,.76],bottle:[.84,.46]},uN=1.1,dN=.26,fN=70,pN=6,mN=.25,hN=.12,gN=8.6,_N=.456,vN=(e,t)=>(e-gN*t)/_N,yN=(e,t,n)=>Math.min(n,Math.max(t,e)),bN=e=>yN(e,0,1)**2*(3-2*yN(e,0,1)),xN=e=>Math.atan2(Math.sin(e),Math.cos(e));function SN(e,t,[n,r]=[.04,.88]){let i=t=>{let i=yN(t,n,r),[a,o]=[e(i-.012),e(i+.012)];return Math.atan2(o.x-a.x,o.z-a.z)};return n=>{let r=xN(i(n+.02)-i(n-.02))/.04;return{...e(n),turn:i(n),bank:yN(r/(Math.PI*2)*t,-.7,.7)}}}function CN(e,t){let n=[0];for(let t=1;t<e.length;t++)n.push(n[t-1]+Math.hypot(e[t].x-e[t-1].x,e[t].z-e[t-1].z));let r=n[e.length-1],i=Math.max(2,Math.round(r/t)),a=1;return Array.from({length:i+1},(t,o)=>{let s=o/i*r;for(;a<e.length-1&&n[a]<s;)a++;let c=yN((s-n[a-1])/Math.max(1e-9,n[a]-n[a-1]),0,1);return{x:e[a-1].x+(e[a].x-e[a-1].x)*c,z:e[a-1].z+(e[a].z-e[a-1].z)*c}})}function wN(e,t,n=.6){let r=e.length-1,i=[0],a=[0];for(let n=0;n<=r;n++){let[o,s]=[e[Math.max(0,n-1)],e[Math.min(r,n+1)]],c=Math.atan2(s.x-o.x,s.z-o.z);if(n===0){i[0]=c;continue}i.push(i[n-1]+xN(c-i[n-1]));let l=Math.hypot(e[n].x-e[n-1].x,e[n].z-e[n-1].z);a.push(a[n-1]+l+Math.abs(i[n]-i[n-1])/Math.PI*t)}let o=t=>{let o=yN(t,0,1),s=(o-n*Math.sin(o*Math.PI*2)/(Math.PI*2))*a[r],[c,l]=[0,r];for(;l-c>1;){let e=c+l>>1;a[e]<=s?c=e:l=e}let u=(s-a[c])/Math.max(1e-9,a[l]-a[c]),[d,f]=[e[c],e[l]];return{x:d.x+(f.x-d.x)*u,z:d.z+(f.z-d.z)*u,turn:i[c]+(i[l]-i[c])*u}};return e=>{let t=(o(e+.015).turn-o(e-.015).turn)/.03;return{...o(e),y:0,bank:yN(-t*.012,-.2,.2)}}}var TN=e=>e.x>0?1:-1;function EN(t,n,r,i=TN(t)){let[a,o]=[2.5*n,2.1*n],s=function(e,t){let n=Math.min(1,t/Math.max(1e-6,Math.hypot(e.x,e.z)));return{x:e.x*n,z:e.z*n}}(t,e.oceanRadius*r-a-1.8*n),c=3.95*n,l={x:s.x,z:Math.max(s.z,vN(c+1.75*n,r)+o)},u={x:t.x,y:1.5*n,z:t.z+.75*n},d=Math.atan2((u.z-l.z)/o,(u.x-l.x)/a);return SN(e=>{let t=bN(e/.3)*bN((1-e)/.3),r=(1-(1-yN(e/.16,0,1))**2)*bN((1-e)/.24),s=d+i*Math.PI*2*e;return{x:u.x+(l.x+Math.cos(s)*a-u.x)*t,y:u.y+(c+.18*n*Math.sin(e*Math.PI*6)-u.y)*r,z:u.z+(l.z+Math.sin(s)*o-u.z)*t}},.5)}function eP(e,t,n,r){let[i,a]=[1.12*t,4.05*t],o=Math.abs(e.x)<2.5*t,s=(e.x>0?-1:1)*(o&&r?-1:1),c={x:e.x-s*(.45+.5*r)*t,z:e.z},l=vN(a+1.1*t,n)+1.6*t,u=Math.max(l,e.z+yN(2.2*t-e.z,-5*t,6*t)),d=u-6.5*t>l,f=r&&!o?u+(d?-6.5:5)*t:u,p=r&&!o&&!d?-s:s,m={x:e.x+s*Math.sqrt(Math.max(25*t**2,60*t**2-(f-e.z)**2)),z:f},h=e=>{let[n,r,i]=[(1-e)**2,2*e*(1-e),e**2],a=c.x+s*3*t;return{x:n*c.x+r*a+i*m.x,z:(n+r)*c.z+i*m.z}};return SN(e=>{let n=yN(e,0,1)*Math.PI*2,r=(1-Math.cos(n))/2,o=3.2*t*Math.sin(n)*r,[s,c]=[h(r-.01),h(r+.01)],l=Math.hypot(c.x-s.x,c.z-s.z),{x:u,z:d}=h(r),f=bN((e-.045)/.17)*bN((1-e-.045)/.17);return{x:u+(c.z-s.z)/l*p*o,y:i+(a+.12*t*Math.sin(e*Math.PI*4)-i)*f,z:d-(c.x-s.x)/l*p*o}},.36)}function tP(e,t,n){let r=e-t;return e-(r<-n?0:r>n?r:(r+n)**2/(4*n))}function nP(e,t,n){let r=e.x>0?-1:1,[i,a,o]=[{x:e.x+r*2.5*t,z:Math.max(e.z+.5*t,-3*n)},{x:r*6*n,z:-1.5*n},{x:r*1.5*n,z:-14*n}],s=.25;return SN(r=>{let c=(r<s?r**2/(2*s):r-s/2)/(1-s/2),[l,u,d,f]=[(1-c)**3,3*c*(1-c)**2,3*c**2*(1-c),c**3],p=1-(1-yN(r/.22,0,1))**2,m=l*e.z+u*i.z+d*a.z+f*o.z,h=(.9+3*p)*t,g=gN*n+_N*m-1.05*t-.15*Math.max(0,-8.5*n-m);return{x:l*e.x+u*i.x+d*a.x+f*o.x,y:tP(h,g,.25*t),z:m}},.4,[.04,.985])}var rP=b3.clone();function iP(e,t){let n=new yl(e.geometry,rP,t);return n.setColorAt(0,new J(`#ffffff`)),n.count=0,n.frustumCulled=!1,n}function aP(e){for(let[t,n]of Object.entries(e))n.name=t;return Object.values(e)}var oP=new J(`#ffffff`);function sP(e,t,n=oP){e.setMatrixAt(e.count,t),e.setColorAt(e.count,n),e.count++}function cP(t,n){if(t<0||t>=n)return 0;let r=Math.min(0,t/e.visitorPopSeconds-1);return Math.max(.02,1+3.2*r**3+2.2*r**2)*Math.min(1,(n-t)/.4)}function lP(e,t){let[n,r]=[e(Math.max(0,t-.01)),e(Math.min(1,t+.01))];return Math.atan2(r.y-n.y,Math.hypot(r.x-n.x,r.z-n.z))}function uP(e,t,n,r=0,i){e.position.set(t.x,t.y+(i?.lift??0),t.z),e.rotation.set(-r,t.turn,-t.bank,`YXZ`),i&&e.quaternion.premultiply(i.lean),e.scale.setScalar(n),e.updateMatrix()}var dP=e=>Math.max(-1.35,Math.min(1.35,xN(-e)));function fP(e,t){return e.updateMatrix(),e.matrix.premultiply(t.matrix)}var pP=`#2b2b33`,mP=[`#ee7568`,`#f5c75f`,`#ab8ce0`].map(e=>new J(e)),hP=1.2,[gP,_P]=[.6,1.25],vP=.2,yP=.08,bP=new K(0,1,0),xP=[[-.06,.97],[-.16,.85],[-.29,.56],[-.38,.2],[-.4,-.18],[-.35,-.54],[-.17,-.76]],SP=e=>[...xP,...xP.map(([e,t])=>[-e,t]).reverse()].map(([t,n])=>[t*(1+e),n*(1+e*.5)]),CP=[[.87,.22],[.5,.42],[.06,.47],[-.4,.5]],wP={behind:0,within:1.1,covers:({x:e,z:t,turn:n},r)=>CP.map(([i,a])=>({x:e+Math.sin(n)*i*r,z:t+Math.cos(n)*i*r,r:a*r}))},TP=()=>new Z().add(f6([p6(SP(-.35),-.3),p6(SP(-.06),.08),p6(SP(.05),.46)],`open`),`#ffffff`).build(),EP=.5,eF=()=>new Z().add(f6([p6(SP(.15),.47),p6(SP(.08),.58),p6(SP(-.08),.58),p6(SP(-.13),.49)],`open`),`#fff6e6`).add(f6([p6(SP(-.12),EP)]),`#c98a4b`).build(),tF=-.28,nF=[0,2.62,-.73],rF=()=>{let[e,t]=[`#a5673f`,`#f0cfa0`],n=new Z().add(g6([[.06,-1.1],[.05,1.1]],6),`#8a5a3b`,{at:[0,1.56,-.42],turn:[tF,0,0]}).add(g6([[.27,.48],[.29,.66],[.17,.92]],8,`open`),`#3f86d6`,{at:[0,0,.04]}).add(Q(.35),e,{at:[0,1.12,.12],scale:[1.08,.96,.95]}).add(r6(.18,8,4),t,{at:[0,1.03,.4],scale:[1.15,.85,.85]}).add(Q(.06,0),pP,{at:[0,1.12,.52],scale:[1.35,.9,.7]}).add(g6([[.27,0],[.285,.08]],9,`open`),`#2f5fa8`,{at:[0,1.35,.08],turn:[-.2,0,0]}).add(g6([[.29,.07],[.32,.14],[.2,.23]],9),`#ffffff`,{at:[0,1.35,.08],turn:[-.2,0,0]});for(let t of[-1,1])n.add(Q(.12,0),e,{at:[t*.32,1.33,.04]});return sC(n,{...cC.bear,lidColor:e},{y:1.18,z:.4,apart:.145}),n.build()},iF=4;function aF(e,t,n,r){let i=(r,i)=>{let a=e*(1-i)**.86,o=Math.sin(Math.PI*Math.min(1,i*.8+.16))*Math.sin(Math.PI*r*.82);return[.05*Math.sign(e)+a*r,n+(t-n)*i-.05*Math.sin(Math.PI*r)*(1-i),.3*Math.abs(e)*o]},a=[],o=Math.abs(e)>1?3:2;for(let e=0;e<iF;e++)if(r(e))for(let t=0;t<o;t++){let[n,r,s,c]=[[t,e],[t+1,e],[t+1,e+1],[t,e+1]].map(([e,t])=>i(e/o,t/iF));for(let e of[[n,r,s],[n,s,c],[s,r,n],[c,s,n]])a.push(...e.flat())}return new ic().setAttribute(`position`,new _s(a,3))}var oF=[0,.95,-.27],sF=e=>{let t=t=>t%2==0===e,n=e?`#ffffff`:`#fff3df`;return new Z().add(aF(1.15,1.65,.1,t),n,{facet:.3}).add(aF(-.72,1.4,.1,t),n,{facet:.3}).build()};function cF(){let e=[.13,.11,.075,.02],t=[],n=(t,n)=>[t*.15,e[t]*n-t*.012,.05*Math.sin(t*1.9)];for(let r=0;r<e.length-1;r++){let[e,i,a,o]=[n(r,-1),n(r+1,-1),n(r+1,1),n(r,1)];for(let n of[[e,i,a],[e,a,o],[a,i,e],[o,a,e]])t.push(...n.flat())}return new Z().add(new ic().setAttribute(`position`,new _s(t,3)),`#ffffff`).build()}function lF(e){let t={hull:iP(TP(),e),deck:iP(eF(),e),captain:iP(rF(),e),stripes:iP(sF(!0),e),cloth:iP(sF(!1),e),pennant:iP(cF(),e)},[n,r,i]=[new wa,new wa,new wa],[a,o]=[new ei,new K];return{parts:aP(t),behind:[0],draw({route:e,look:s,age:c,clock:l,seconds:u,size:d,sinceAnswer:f,rides:[p]}){let m=cP(c,u)*d,h=mP[s%mP.length];if(!m)return;let g=e(c/u),_=Math.min(1,f/hP),v=Math.sin(_*Math.PI),y=.05*Math.sin(l*1.7)+.2*v*Math.sin(_*Math.PI*2),b=.04*Math.sin(l*2.3)+.2*v,x=p?.wind??{x:0,z:0},S=x.x*Math.cos(g.turn)-x.z*Math.sin(g.turn);uP(n,{...g,y:g.y+b*d,bank:g.bank+y+yP*S},m,.04*Math.sin(l*1.3),p),sP(t.hull,n.matrix,h),sP(t.deck,n.matrix);let C=.35*Math.sin(g.turn);uP(r,{...g,y:g.y+b*d,turn:C,bank:(g.bank+y)*.8},m,0,p),a.setFromUnitVectors(bP,o.set(x.x*vP,1,x.z*vP).normalize());let w=o.set(0,EP*m,0).applyQuaternion(r.quaternion);r.position.add(w).sub(w.applyQuaternion(a)),r.quaternion.premultiply(a),r.updateMatrix(),sP(t.captain,r.matrix),i.scale.set(1,1,gP+(_P-gP)*Math.hypot(x.x,x.z)),i.rotation.set(tF,0,0),i.position.set(...oF);let T=fP(i,r);sP(t.stripes,T,h),sP(t.cloth,T),i.scale.setScalar(1),i.rotation.set(0,0,0),i.position.set(...nF),sP(t.pennant,fP(i,r),h)}}}var[uF,dF]=[new J(`#fffaf0`),new J(`#fbd75c`)],fF=1.1,pF=[{size:1.15,behind:0,colour:uF},{size:.62,behind:1.42/fF,colour:dF},{size:.62,behind:2.49/fF,colour:dF},{size:.62,behind:3.56/fF,colour:dF}],mF=1.1,hF=1.3,gF=[.26,.16],_F=pF.map(({size:e,behind:t},n)=>{let[r,i]=n?[hF,gF[1]]:[1,gF[0]];return{behind:t,within:.95*e,covers({x:t,z:n,turn:a},o){let s=e*o,c=a+dP(a),l={x:t+Math.sin(a)*i*s,z:n+Math.cos(a)*i*s},u=(e,t,n,r)=>({x:e.x+Math.sin(t)*n*s,z:e.z+Math.cos(t)*n*s,r:r*s});return[u({x:t,z:n},a,-.47,.17),u({x:t,z:n},a,-.2,.36),u({x:t,z:n},a,.06,.42),u(l,c,.1*r,.28*r),u(l,c,.43*r,.15*r)]}}}),vF=.4,yF=e=>_6(C3(e),(e,t)=>t.y>-.72),bF=()=>{let e=r6(.42,8,4).rotateX(Math.PI/2),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=t.getZ(e);n<0&&t.setY(e,t.getY(e)+n*n*1.6),t.setZ(e,n*(n<0?1.5:1.1))}return new Z().add(yF(e),`#ffffff`,{at:[0,.2,0],scale:[.96,.85,1],facet:vF}).build()},xF=()=>new Z().add(r6(.3,5,2).rotateZ(Math.PI/2),`#f3f3f6`,{at:[.03,-.13,-.1],turn:[.1,.25,.12],scale:[.24,.62,1.15],facet:vF}).build(),SF=()=>new Z().add(yF(r6(.27,8,4)),`#ffffff`,{at:[0,.3,.1],scale:[1,1.08,1],facet:vF}).build(),CF=(e,t)=>{let n=g6(t,6).rotateY(Math.PI/6),r=new Z().add(n,`#ff8a1f`,{at:[0,.27,.28],turn:[Math.PI/2+.15,0,0],scale:[1.15,1,.5],facet:vF});return sC(r,e,{y:.41,z:.29,apart:.13}),r.build()};function wF(e){let t=e*pF.length,n={duck:iP(bF(),t),head:iP(SF(),t),wing:iP(xF(),t*2),face:iP(CF(cC.duck,[[.14,0],[.16,.18],[.1,.28]]),e),ducklingFace:iP(CF(cC.duckling,[[.17,0],[.13,.27]]),t-e)},[r,i]=[new wa,new wa],a=({route:e,age:t,clock:a,seconds:o,size:s,sinceAnswer:c,rides:l},u)=>{let{size:d,behind:f,colour:p}=pF[u],m=t-f,h=cP(m,o)*d*s;if(!h)return;let g=e(m/o),_=Math.max(0,Math.min(1,(c-u*.09)/mF)),v=Math.sin(_*Math.PI),y=(a-f)*(u?6:4.5),b=g.y+s*d*(.03*Math.sin(y*.5)+.35*v);uP(r,{...g,y:b,turn:g.turn+.1*Math.sin(y),bank:.06*Math.sin(y)},h,.35*v,l[u]),sP(n.duck,r.matrix,p),i.scale.setScalar(u?hF:1),i.position.set(0,.34,gF[+!!u]+.03*Math.sin(y)),i.rotation.set(0,dP(g.turn),0);let x=fP(i,r);sP(n.head,x,p),sP(u?n.ducklingFace:n.face,x);for(let e of[-1,1])i.scale.set(e,1,1),i.position.set(e*.34,.42,0),i.rotation.set(0,0,e*v*(1.5+.9*Math.sin(_*Math.PI*3))),sP(n.wing,fP(i,r),p)};return{parts:aP(n),behind:pF.map(e=>e.behind),draw:e=>pF.forEach((t,n)=>a(e,n))}}var{visitorSeconds:TF}=e,EF={boat:{bodies:[wP],beach:.4,rim:.73,lanes:1,length:14,shortest:5,along(e,t,n){let r=Math.min(1.3,Math.max(.6,t/(14*n)));return{route:wN(e,1.6*n),seconds:TF.boat*r}}},ducks:{bodies:_F,beach:.42,rim:.79,lanes:1.2,length:fF*TF.ducks,shortest:5,along:(e,t,n)=>({route:wN(e,0,0),seconds:t/(fF*n)})}},eI=.06,tI=.16,nI=.55,rI=.2,iI=.22,aI=new K(0,1,0),oI=new K;function sI(){let t={lift:0,lean:new ei,wind:{x:0,z:0}},n=null,[r,i,a,o,s]=[NaN,0,0,0,1/0];return{ride:t,shifted(e){o=o*(1-bN(s/iI))-e,s=0},update(c,{x:l,y:u,z:d,turn:f},p,m,h){let g=h(l/e.oceanRadius,d/e.oceanRadius),_=Math.hypot(g.x,g.z),v=d4(_)/(_||1);n||Object.assign(t.wind,n={x:g.x*v,z:g.z*v});let y=1-Math.exp(-c/nI);for(let e of[`x`,`z`])n[e]+=(g[e]*v-n[e])*y,t.wind[e]+=(n[e]-t.wind[e])*y;let[b,x]=[.65*p,.35*p],[S,C]=[Math.sin(f),Math.cos(f)],[w,T]=[m(l+S*b,d+C*b),m(l-S*b,d-C*b)],[E,D]=[m(l+C*x,d-S*x),m(l-C*x,d+S*x)],O=(2*m(l,d)+w+T+E+D)/6,[k,A]=[(w-T)/(2*b),(E-D)/(2*x)],j=u>.05?0:1,[M,N]=[(S*k+C*A)*j,(C*k-S*A)*j],P=Math.hypot(M,N),F=P>1e-6?rI*Math.tanh(P/rI)/P:1;Number.isNaN(r)&&([r,i,a]=[O,M*F,N*F]),r+=(O-r)*(1-Math.exp(-c/(eI*p))),r=yN(r,O-.15*p,O+.08*p);let ee=1-Math.exp(-c/tI);i+=(M*F-i)*ee,a+=(N*F-a)*ee,s+=c,t.lift=r+o*(1-bN(s/iI)),t.lean.setFromUnitVectors(aI,oI.set(-i,1,-a).normalize())}}}var cI=[`#f98a7c`,`#fbd06a`,`#b795e6`].map(e=>new J(e)),lI=[{behind:0,aside:0,up:0},{behind:1.2,aside:.45,up:.15},{behind:2.4,aside:-.35,up:-.1}],uI=.9,dI=1.5,fI=.5,pI=.12,mI=()=>new Z().add(r6(.44,8,6),`#ffffff`,{scale:[1,.94,1.08],facet:.5}).add(r6(1,6,2).rotateY(Math.PI/6),`#dcd6e0`,{at:[0,.13,-.58],scale:[.21,.06,.3],turn:[.35,0,0]}).build(),hI=()=>{let e=g6([[.13,0],[.04,.24]],6),t=new Z().add(e,`#ff8a1f`,{at:[0,.03,.4],turn:[Math.PI/2,0,0],scale:[1,1,.85]});return sC(t,cC.bird,{y:.21,z:.33,apart:.175,scale:1.25}),t.build()},gI=()=>new Z().add(r6(1,8,2).rotateY(Math.PI/8),`#f0ecf2`,{at:[.42,0,0],scale:[.5,.08,.27],facet:.4}).build();function _I(e){let t={bird:iP(mI(),e),birdFace:iP(hI(),e),birdWing:iP(gI(),e*2)},[n,r]=[new wa,new wa];return{parts:aP(t),draw(e,i,a,o,s){uP(n,e,a,i),sP(t.bird,n.matrix,s),uP(r,{...e,turn:e.turn+dP(e.turn),bank:e.bank*.4},a,.35),sP(t.birdFace,r.matrix),r.scale.setScalar(1);for(let e of[0,1])r.position.set(e?-.32:.32,.02,-.16),r.rotation.set(0,e*Math.PI,o,`YXZ`),sP(t.birdWing,fP(r,n),s)}}}function vI(e,t){return .15+(.75-.6*(Math.max(0,Math.sin(e*1.9))*(1-t)))*Math.sin(e*uI*Math.PI*2)}var yI=(e,t,n)=>({...e,x:e.x+Math.cos(e.turn)*t,y:e.y+n,z:e.z-Math.sin(e.turn)*t}),bI=e=>e>=0&&e<dI?Math.sin(e/dI*Math.PI)**2:0;function xI(e){let t=_I(e*lI.length),n=({route:e,look:n,age:r,seconds:i,size:a,sinceAnswer:o},s)=>{let{behind:c,aside:l,up:u}=lI[s],d=r-c,f=cP(d,i);if(!f)return;let p=d/i,m=Math.min(1,p*5,(1-p)*5)*a,h=bI(o-s*pI),g=yI(e(p),l*m,(u-h*fI)*m),_=lP(e,p)*.7,v=h>.05?.9*h:vI(d+s*.37,Math.max(0,_));t.draw(g,_,a*f*(1+.15*h),v,cI[(s+n)%cI.length])};return{parts:t.parts,behind:lI.map(e=>e.behind),draw:e=>lI.forEach((t,r)=>n(e,r))}}var SI=6,CI=.9,wI=Array.from({length:SI},(e,t)=>({behind:t*.8,aside:t?CI*(t%2?1:-1)*(t%3?1:.7):0,up:.1*Math.sin(t*2.4)}));function TI(e=SI){let t=wI.slice(0,e),n=_I(e);return{parts:n.parts,behind:t.map(e=>e.behind),draw({route:e,age:r,seconds:i,size:a,sinceAnswer:o}){t.forEach(({behind:t,aside:s,up:c},l)=>{let u=r-t,d=cP(u,i);if(!d)return;let f=u/i,p=Math.min(1,.5+f*2)*a,m=1-.7*Math.max(0,(f-.68)/.32),h=lP(e,f)*.6,g=bI(o-l*pI),_=yI(e(f),s*p,(c-g*fI)*p);n.draw(_,h,.9*a*d*m,vI(u+l*.29,Math.max(0,h)),cI[l%cI.length])})}}}var EI=`#2b2b33`,eL=[[`#fbd068`,`#ee7b6c`],[`#f493a9`,`#9c86da`]].map(e=>e.map(e=>new J(e))),tL=1.2,nL=.6,[rL,iL,aL]=[.54,.675,.18],oL=()=>{let e=r6(rL,12,8).rotateX(Math.PI/2),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=t.getZ(e);n<0&&t.setY(e,t.getY(e)+n*n*.7),t.setZ(e,aL+n*(n<0?2.5:iL/rL))}return new Z().add(e,`#ffffff`,{facet:.5}).build()},sL=(e,t,n)=>[[.78,0],[-.78,0],[-.945,.2],[-1,.5],[-.945,.8],[-.78,1],[.78,1],[.945,.8],[1,.5],[.945,.2]].map(([r,i])=>[r*e,t+(n-t)*i]);function cL(e,t,n,r){for(let i of[0,Math.PI])e.add(f6([p6(t,0),p6(h6(t,.045),r/2)]),`#ffffff`,{at:[0,n,0],turn:[0,0,i]})}var lL=()=>{let e=new Z;cL(e,sL(1.12,.37,-.27),-.17,.17),cL(e,sL(.52,-.74,-1.13),.23,.12);let t=g6([[.24,0],[.22,.32],[.11,.5]],8);return e.add(t,`#ffffff`,{at:[0,.26,-.92],turn:[-.35,0,0],scale:[.28,1,1]}).build()},uL=()=>{let e=new Z().add(g6([[.23,-.1],[.23,.02],[.15,.1]],9),`#fff6e6`,{at:[0,0,.86],turn:[Math.PI/2,0,0]});for(let t of[-1,1]){let n=[0,0,-t*Math.PI/2];e.add(eb(.17,.17,.15),EI,{at:[t*.34,-.52,.3],turn:n}),e.add(new iu(.17,8),EI,{at:[t*.265,-.52,.3],turn:[0,-t*Math.PI/2,0]}),e.add(g6([[.08,0],[.05,.03]],7),`#ffffff`,{at:[t*.41,-.52,.3],turn:n})}return e.build()};function dL(){let[e,t,n]=[.19,Math.PI*.8,7],r=new rf(e,.03,3,n,t),i=r.getAttribute(`position`);for(let r=0;r<i.count;r++){let a=r%(n+1);(a===0||a===n)&&i.setXYZ(r,Math.cos(a/n*t)*e,Math.sin(a/n*t)*e,0)}return r.rotateZ(Math.PI*1.1)}var fL=()=>{let e=new Z().add(dL(),EI,{at:[0,.2,.5],turn:[-.15,0,0]});return sC(e,cC.plane,{y:.4,z:.36,apart:.2,scale:1.65}),e.build()},pL=()=>{let e=new Z().add(g6([[.12,0],[.1,.1],[.04,.16]],7),`#ff8f3f`,{turn:[Math.PI/2,0,0]});for(let t of[0,1,2]){let n=t/3*Math.PI*2;e.add(r6(1,6,2),`#fff6e6`,{at:[Math.sin(n)*.25,Math.cos(n)*.25,0],turn:[Math.PI/2,-n,0],scale:[.08,.03,.19]})}return e.build()};function mL(e){let t={plane:iP(oL(),e),wings:iP(lL(),e),wheels:iP(uL(),e),face:iP(fL(),e),propeller:iP(pL(),e)},[n,r]=[new wa,new wa];return{parts:aP(t),behind:[0],draw({route:e,look:i,age:a,seconds:o,size:s,sinceAnswer:c}){let l=cP(a,o)*s;if(!l)return;let u=a/o,d=e(u),f=Math.min(1,c/tL),p=.4*Math.sin(f*Math.PI)*Math.sin(f*Math.PI*2),m=Math.max(-.45,Math.min(.6,lP(e,u)));uP(n,{...d,bank:d.bank+p},l,m);let[h,g]=eL[i%eL.length];sP(t.plane,n.matrix,h),sP(t.wings,n.matrix,g),sP(t.wheels,n.matrix);let _=dP(d.turn),v=1/Math.hypot(Math.sin(_)/rL,Math.cos(_)/iL)-rL;r.rotation.set(0,_,0),r.position.set(Math.sin(_)*v,0,aL+Math.cos(_)*v),sP(t.face,fP(r,n)),r.rotation.set(0,0,a*nL*Math.PI*2),r.position.set(0,0,.94),sP(t.propeller,fP(r,n))}}}var hL=.75,[gL,_L]=[Math.sin(hL),Math.cos(hL)],vL=2.7,yL=.25,bL=(e,t)=>Math.hypot(e.x-t.x,(e.y-t.y)*_L-(e.z-t.z)*gL),xL=({route:e,seconds:t,age:n,behind:r},i)=>r.map(e=>(n+i-e)/t).filter(e=>e>=0&&e<1).map(e);function SL(e,t){let n=({seconds:e,age:t,behind:n})=>e+Math.max(...n)-t;return t.every(t=>{let r=vL*(e.size+t.size)/2;for(let i=0;i<Math.min(n(e),n(t));i+=yL){let n=xL(t,i);if(n.length&&xL(e,i).some(e=>n.some(t=>bL(e,t)<r)))return!1}return!0})}var CL=e=>e/180*Math.PI,wL=CL(16),TL=3.5;function EL(t,n){let[r,i]=[dy(t,0).x*n,dy(t,Math.PI/2).z*n],{thick:a,tuck:o}=cy(t),s=e.oceanRadius-e.spotSpread-i,c=Object.values(e.phoneTilt).map(CL).map(e=>{let[t,n]=[Math.tan(e-wL),Math.tan(e+wL)],r=i-o,c=(TL+a-t*s+n*r)/(n-t),l=TL+t*(c-s);return{top:t,down:Math.sin(e),along:Math.cos(e),distance:l*Math.sin(e)+c*Math.cos(e)}});return{wide:r,deep:i,ceiling:e=>Math.min(...c.map(({top:t})=>TL+t*(e-s))),furthestBack:e=>Math.max(...c.map(({top:t})=>s+(e-TL)/t)),side:(e,t)=>Math.min(...c.map(({down:n,along:i,distance:a})=>r*(1-Math.max(0,e*n+t*i)/a)))}}var eR=3.95,tR=7.7;function nR(e,t){let n=EL(e,t),r=e.deep>e.wide,i=({x:e,y:t,z:r},i,a)=>{let o=tP(t,n.ceiling(r)-i,.3);return{x:Math.sign(e)*tP(Math.abs(e),n.side(o,r)-a,.3),y:o,z:r}};return{birds(e,t,a=TN(e)){let o=(r?2.6:2)*Math.sqrt(t),s=n.furthestBack(eR+1.8*t)+o,c=Math.max(s,Math.min(e.z,n.deep-o-1)),l=n.side(eR+t,c+o)-1.8*t,u=Math.min(2.5*Math.sqrt(t),l),d={x:yN(e.x,u-l,l-u),z:c},f={x:e.x,y:1.5,z:e.z+.75},p=Math.atan2((f.z-d.z)/o,(f.x-d.x)/u);return SN(e=>{let n=bN(e/.3)*bN((1-e)/.3),r=(1-(1-yN(e/.16,0,1))**2)*bN((1-e)/.24),s=p+a*Math.PI*2*e;return i({x:f.x+(d.x+Math.cos(s)*u-f.x)*n,y:f.y+(eR+.18*t*Math.sin(e*Math.PI*6)-f.y)*r,z:f.z+(d.z+Math.sin(s)*o-f.z)*n},1.7*t,t*(.6+1.5*bN(e/.12)*bN((1-e)/.12)))},.5)},plane(e,t){let[a,o]=[.52+.6*t,4.05],s=e.x>0?-1:1,c=n.side(o,e.z)-1.8*t,l={x:yN(e.x-s*.45*t,-c,c),z:e.z},[u,d]=[n.furthestBack(o+1.25*t)+(r?0:2*t),n.deep-1],f=r?{x:0,z:d-e.z>e.z-u?d:u}:{x:s*(n.side(o+t,u+2*t)-1.4*t),z:u},p=Math.min(1,tR/Math.hypot(f.x-e.x,f.z-e.z)),m={x:e.x+(f.x-e.x)*p,z:Math.max(u,e.z+(f.z-e.z)*p)},h=e=>{let[n,r,i]=[(1-e)**2,2*e*(1-e),e**2];return{x:n*l.x+r*(l.x+s*2*t)+i*m.x,z:(n+r)*l.z+i*m.z}};return SN(e=>{let n=yN(e,0,1)*Math.PI*2,r=(1-Math.cos(n))/2,c=3.2*t*Math.sin(n)*r,[l,u]=[h(r-.01),h(r+.01)],d=Math.hypot(u.x-l.x,u.z-l.z),{x:f,z:p}=h(r),m=bN((e-.045)/.17)*bN((1-e-.045)/.17);return i({x:f+(u.z-l.z)/d*s*c,y:a+(o+.12*t*Math.sin(e*Math.PI*4)-a)*m,z:p-(u.x-l.x)/d*s*c},1.1*t,1.5*t)},.36)},flock(e,t){let a=e.x>0?-1:1,o=.9*t,s=CI*t,c=n.furthestBack(eR+o),l=Math.max(e.z+.3,c+s),u=n.side(eR,l)-s-1.2*o,d={x:yN(e.x,-u,u),z:e.z},f={x:yN(d.x+a*1.5,-u,u),z:l},p={x:a*u,z:r?c:c+s/2},m={x:a*n.wide*.68,z:-1.25*n.deep},h=.25;return SN(e=>{let t=(e<h?e**2/(2*h):e-h/2)/(1-h/2),[r,a,c,l]=[(1-t)**3,3*t*(1-t)**2,3*t**2*(1-t),t**3],u=e=>r*d[e]+a*f[e]+c*p[e]+l*m[e],g=e=>(1-t)**2*(f[e]-d[e])+2*t*(1-t)*(p[e]-f[e])+t**2*(m[e]-p[e]),_=1-(1-yN(e/.22,0,1))**2,[v,y]=[u(`x`),u(`z`)],b=s*Math.abs(g(`x`))/Math.max(1e-6,Math.hypot(g(`x`),g(`z`))),x=n.ceiling(y)-n.ceiling(y-b);return i({x:v,y:.9+3.0500000000000003*_,z:y},1.5*o+x,1.2*o+s)},.4,[.04,.985])}}}var rR=.2,iR=30,aR=4,oR=.16,sR=.05;function cR({age:e,timetable:t},n){if(!t)return e+n;let r=n/rR,i=t.length-1;if(r>=i)return t[i]+(r-i)*rR;let a=Math.floor(r);return t[a]+(t[a+1]-t[a])*(r-a)}var lR=(e,t)=>e.map((n,r)=>cR({age:0,timetable:e},r*rR+t)),uR=e=>Math.max(...e.map(e=>e.behind)),dR=t=>t<e.visitorPopSeconds?1.14:1;function fR({route:e,seconds:t,size:n,bodies:r},i){return r.flatMap(({behind:r,covers:a})=>{let o=i-r;return o<0||o>=t?[]:a(e(o/t),n*dR(o))})}var pR=(e,t,n)=>e.some(e=>t.some(t=>(e.x-t.x)**2+(e.z-t.z)**2<(e.r+t.r+n)**2)),mR=({route:e,seconds:t,size:n,bodies:r},i)=>r.flatMap(({behind:r,within:a,covers:o})=>{let s=i-r;if(s<0||s>=t)return[];let c=e(s/t),l=n*dR(s),u;return[{x:c.x,z:c.z,r:a*l,parts:()=>u??=o(c,l)}]}),hR=(e,t,n)=>e.some(e=>t.some(t=>(e.x-t.x)**2+(e.z-t.z)**2<(e.r+t.r+n)**2&&pR(e.parts(),t.parts(),n)));function gR({route:e,seconds:t,size:n,bodies:r},i=0){if(r.length<2)return!1;for(let a=i;a<t+uR(r);a+=rR){let i=r.map(r=>fR({route:e,seconds:t,size:n,bodies:[r]},a));if(i.some((e,t)=>i.slice(0,t).some(t=>pR(e,t,sR))))return!0}return!1}function _R(e,t){let n=Math.ceil((e.seconds+uR(e.bodies)-e.age)/rR),r=n+iR,i=[],a=[],o=e=>a[e]??=t.flatMap(t=>mR(t,cR(t,e*rR/2))),s=new Int8Array((n+1)*(r+1)),c=(t,r)=>{let a=r*(n+1)+t;return s[a]||(i[t]??=mR(e,e.age+t*rR),s[a]=hR(i[t],o(r*2),oR)?2:1),s[a]===2};if(c(0,0))return!1;let l=0;for(;l<=n&&!c(l,l);)l++;if(l>n)return null;let u=Array.from({length:n+1},(t,n)=>e.bodies.some(({behind:t})=>[-2,0,2].some(r=>{let i=(e.age+(n+r)*rR-t)/e.seconds;return i>0&&i<1&&e.route(i).y>.05}))),d=[new Uint8Array(31)];d[0][0]=1;let f=-1,p=0;for(;p<r&&f<0;p++){let t=new Uint8Array(31),r=!1;for(let i=0;i<=iR;i++){let a=p-i;!d[p][i]||a<0||(c(Math.min(n,a+1),p+1)||(t[i]|=1),i<iR&&(p>=aR||e.age>0)&&!u[a]&&!c(a,p+1)&&(t[i+1]|=2),r=!0)}if(!r)return!1;d.push(t),f=t.findIndex((e,t)=>e>0&&p+1-t>=n)}if(f<0)return!1;if(f===0)return null;let m=new Float32Array(p+1),h=!1;for(let t=p,n=f;t>=0;t--)m[t]=e.age+(t-n)*rR,(h=d[t][n]===3?h:d[t][n]===2)&&n--;let g=e=>e<0?m[0]+e*rR:e>p?m[p]+(e-p)*rR:m[e],_=m.map((e,t)=>t===0?m[0]:(g(t-2)+g(t-1)+g(t)+g(t+1)+g(t+2))/5),v={...e,timetable:_};for(let t=0;t<=p*2;t++)if(hR(mR(e,cR(v,t*rR/2)),o(t),sR))return!1;return _}var vR=1584,yR=.948,bR=.0425;function xR(e){let[t,n,r]=[new Float64Array(vR),new Float64Array(vR),new Float64Array(vR)];for(let i=0;i<vR;i++){let a=e(Math.floor(i/72),i%72/72*Math.PI*2);[t[i],n[i],r[i]]=[a.x,a.z,a.inward]}return{x:t,z:n,inward:r}}function SR(t){let n=e.oceanRadius*t;return{scale:t,small:!1,...xR((e,t)=>{let r=n*(yR-bR*e);return{x:Math.cos(t)*r,z:Math.sin(t)*r,inward:(.052000000000000046+e*bR)*n}}),room:(e,t)=>n-Math.hypot(e,t),bringIn(e,t){let r=(n-t)/Math.max(n-t,Math.hypot(e.x,e.z));e.x*=r,e.z*=r}}}var CR=60;function wR(t,n){let[r,i,a]=[new Float64Array(61),new Float64Array(61),new Float64Array(61)];for(let e=0;e<=CR;e++){let o=e/CR*(Math.PI/2),s=dy(t,o);[r[e],i[e]]=[Math.cos(o),Math.sin(o)],a[e]=(s.x*r[e]+s.z*i[e])*n}let o=0,s=(e,t)=>{let[n,s]=[Math.abs(e),Math.abs(t)],c=1/0;for(let e=0;e<=CR;e++){let t=a[e]-n*r[e]-s*i[e];t<c&&([c,o]=[t,e])}return c},c=.052000000000000046*e.oceanRadius;return{scale:1,small:!0,...xR((e,r)=>{let i=dy(t,Math.atan2(Math.sin(r)*t.wide,Math.cos(r)*t.deep),c/n),a=n*(1-e/22.3);return{x:i.x*a,z:i.z*a,inward:s(i.x*a,i.z*a)}}),room:s,bringIn(e,t){for(let n=0;n<3;n++){let n=t-s(e.x,e.z);if(n<=1e-9)return;e.x-=Math.sign(e.x)*r[o]*n,e.z-=Math.sign(e.z)*i[o]*n}}}}var TR=new Map;function ER(t=e.seas.keyboard,n=1){let r=[t.wide,t.deep,n].join();return TR.has(r)||TR.set(r,t.wide===t.deep?SR(n):wR(t,n)),TR.get(r)}var ez=null;function tz(e,t){if(ez?.land===e&&ez.waters===t)return ez.chart;let n={x:Float32Array.from(t.x),z:Float32Array.from(t.z),room:new Float32Array(vR),hidden:new Uint8Array(vR)};for(let r=0;r<vR;r++){let[i,a]=[t.x[r],t.z[r]],o=3*t.scale;for(let t of e){let e=t.x-i,s=t.z-a,c=e*e+s*s;c<(o+t.r)*(o+t.r)&&(o=Math.sqrt(c)-t.r),s>0&&s<t.r*2.4&&Math.abs(e)<t.r*.8&&(n.hidden[r]=1)}n.room[r]=o}return ez={land:e,waters:t,chart:n},n}function*nz(e){let t=Math.floor(e/72);for(let n=Math.max(0,t-1);n<=Math.min(21,t+1);n++)for(let r of[-1,0,1])(n!==t||r)&&(yield n*72+(e+r+72)%72)}var rz=Array.from({length:vR},(e,t)=>[...nz(t)]);function iz({x:e,z:t},n,r){let i=new Float32Array(vR).fill(1/0),a=new Float32Array(vR),o=new Int16Array(vR).fill(-1),s=new Uint8Array(vR),c=[n];i[n]=0;for(let n=0;n<c.length;n++){let l=c[n];s[l]=0;for(let n of rz[l]){if(r[n]===1/0)continue;let[u,d]=[e[n]-e[l],t[n]-t[l]],f=Math.sqrt(u*u+d*d),p=i[l]+f*r[n];p>=i[n]-1e-4||(i[n]=p,a[n]=a[l]+f,o[n]=l,s[n]||c.push(n),s[n]=1)}}return{cost:i,length:a,wayTo:e=>{let t=[e];for(;o[t[0]]>=0;)t.unshift(o[t[0]]);return t}}}var az=(e,t)=>Math.sqrt((e.x-t.x)**2+(e.z-t.z)**2),oz=({x:e,z:t},n)=>({x:e[n],z:t[n]}),sz=1e-5;function cz(e,t,n){let[r,i]=[-1,1/0];for(let a=0;a<vR;a++){let o=az(oz(e,a),t);o<i-sz&&n(a)&&([r,i]=[a,o])}return r}var lz=(e,t)=>t.reduce((t,n)=>Math.min(t,az(n,e)-n.r),1/0);function uz(e,t,n,r,i){for(let r of n){let[n,i]=[e.x-r.x,e.z-r.z],a=n*n+i*i,o=r.r+t;if(a>=o*o)continue;let s=o/Math.max(1e-6,Math.sqrt(a));e.x=r.x+n*s,e.z=r.z+i*s}i.bringIn(e,r)}var dz=(e,t,n)=>t.filter(t=>e.some(e=>(e.x-t.x)**2+(e.z-t.z)**2<(t.r+n)**2)),fz=.1,pz=.3;function mz(e,{within:t,covers:n},r,i,a,o){let s=e.length,[c,l]=[new Float32Array(s),new Float32Array(s)];e.forEach((a,o)=>{let u=r.filter(e=>(a.x-e.x)**2+(a.z-e.z)**2<(e.r+t*i)**2);if(!u.length)return;let[d,f]=[e[(o+s-1)%s],e[(o+1)%s]],p=0;for(let e of n({...a,y:0,turn:Math.atan2(f.x-d.x,f.z-d.z),bank:0},i))for(let t of u){let n=Math.max(1e-6,az(e,t)),r=t.r+e.r-fz/2-n;r<=p||(p=r,c[o]=(e.x-t.x)/n*r,l[o]=(e.z-t.z)/n*r)}}),e.forEach((e,t)=>{let[n,r]=[(t+s-1)%s,(t+1)%s];(c[t]||l[t]||c[n]||l[n]||c[r]||l[r])&&(e.x+=(c[n]+2*c[t]+c[r])/4,e.z+=(l[n]+2*l[t]+l[r])/4,a.bringIn(e,o))})}function*hz(e,t,n,r,i,a){let[o,s,c]=[n.beach*i,n.lanes*i,n.rim*i],l={...e[0]},u=e,d=r;for(let e=0;e<30;e++){e%6==0&&(yield,u=CN([...u,u[0]],Math.min(pz*i,aB(u)/20)).slice(0,-1),d=dz(u,r,o+i));let f=u.length,p=Math.min(Math.ceil(s*1.45/Math.max(1e-6,az(u[0],u[1]))),Math.max(1,Math.floor(f/2)-1));for(let e of[.6,-.62]){let t=u.map(e=>({...e}));u.forEach((n,r)=>{let[i,a]=[t[(r+f-1)%f],t[(r+1)%f]];n.x+=((i.x+a.x)/2-n.x)*e,n.z+=((i.z+a.z)/2-n.z)*e})}for(let e=0;e<f;e++){let t=u[e];for(let n=e+p;n<Math.min(f,e+f-p+1);n++){let e=u[n],[r,i]=[t.x-e.x,t.z-e.z],a=r*r+i*i;if(a>=s*s||a<1e-9)continue;let o=(s/Math.sqrt(a)-1)*.3;t.x+=r*o,t.z+=i*o,e.x-=r*o,e.z-=i*o}}for(let e of u)uz(e,o,d,c,a);a.small&&e%2&&mz(u,n.bodies[0],d,i,a,c),t&&Object.assign(u[0],l)}return u}function gz(e,t){let n=n=>e.map((r,i)=>{let[a,o]=[e[Math.max(0,i-1)],e[Math.min(e.length-1,i+1)]],s=Math.max(1e-6,az(a,o));return{x:r.x-n*t*(o.z-a.z)/s,z:r.z+n*t*(o.x-a.x)/s}});return[...n(1),...n(-1).reverse()]}var _z=(e,t)=>Array.from({length:24},(n,r)=>({x:e.x+t*Math.cos(r/24*Math.PI*2),z:e.z+t*Math.sin(r/24*Math.PI*2)}));function vz(e,t,n,r,i,a=0,o=e.seconds){let s={...e,size:r,bodies:[{...t.bodies[0],behind:0}]};for(let c=a;c<=o;c+=i.small?.05:.12){let a=e.route(c/e.seconds);if(a.y<.05&&lz(a,n)<.6*t.beach*r)return!1;let o=fR(s,c);if(o.some(e=>i.room(e.x,e.z)<e.r+.09*r)||i.small&&a.y<.05&&o.some(e=>lz(e,n)<e.r-.8*fz))return!1}return!0}var yz=.19,bz=300;function xz(e){let t=e(0).turn;for(let n=1;n<=bz;n++){let{turn:r}=e(n/bz);if(Math.abs(xN(r-t))>yz)return!0;t=r}return!1}var Sz=(e,t,n,r,{inward:i,scale:a})=>e.room.map((o,s)=>{let c=Math.min(o-t.beach*r,i[s]-t.rim*r)-n;return c<0?1/0:1+Math.max(0,1-c/(.6*a))+2.5*e.hidden[s]});function Cz(e,t){let n=new Uint8Array(vR),r=[],i=e=>{n[e]||t[e]===1/0||(n[e]=1,r.push(e))};e.forEach((e,t)=>e<1/0&&i(t));for(let e=0;e<r.length;e++)rz[r[e]].forEach(i);return n}var wz=10,Tz=2.5,Ez=4.5,eB=[[1,Ez],[.8,Ez],[.65,Ez],[1,1/0],[.65,1/0]],tB=[[1,Ez],[.8,Ez],[.65,Ez]];function*nB(e,t,n,r,i,a,o){let s=ER(o,r);for(let[r,o]of s.small?tB:eB){let c=yield*iB(e,t,n*r,s,i,a,o*s.scale);if(c)return c}return null}function rB(e,t,n,r,i,a=[],o){let s=nB(e,t,n,r,i,()=>a,o);for(;;){let{done:e,value:t}=s.next();if(e)return t}}function*iB(e,t,n,r,i,a,o){let{chart:s,narrow:c,wide:l,open:u}=function(e,t,n,r){let i=tz(r,n),a=Sz(i,e,0,t,n),o=Sz(i,e,e.lanes*t/2,t,n);return{chart:i,narrow:a,wide:o,open:Cz(o,a)}}(e,n,r,i),{scale:d,inward:f}=r;yield;let[p,m,h]=[e.beach*n,e.lanes*n/2,e.length*n],g=a().flatMap(e=>[0,1,2].flatMap(t=>fR(e,e.age+t))),_=a().map(e=>e.route(.5)),v=e.shortest*n,y=function*(s,c=!1){let l=yield*hz(s,c,e,i,n,r);yield;let u=function(e,t){let n=e.reduce((n,r,i)=>az(r,t)<az(e[n],t)?i:n,0);return CN([...e.slice(n),...e.slice(0,n+1)],aB(e)/e.length)}(l,c?l[0]:t),d=aB(u);if(d<v||d>1.5*h||r.small&&az(u[0],t)>o)return null;let f=!c&&d<.55*h?[...u,...u.slice(1)]:u,p=e.along(f,aB(f),n);if(xz(p.route))return null;let m={...p,size:n,bodies:e.bodies,age:0},g=r.small?4:1;for(let t=0;t<g;t++)if(t&&(yield),!vz(p,e,i,n,r,t/g*p.seconds,(t+1)/g*p.seconds))return null;if(gR(m))return null;yield;let _=_R(m,a());return _===!1?null:{...p,timetable:_,size:n}},b=(e,t,n)=>{let[r,i]=[-1,-1/0];for(let a=0;a<vR;a++){if(e.cost[a]===1/0||l[a]===1/0)continue;let o=oz(s,a),c=Math.min(4,..._.map(e=>az(e,o)/d)),u=-3*Math.abs(e.length[a]-n)/n+Math.min(1.2,s.room[a]/d)+.15*o.z/d+.4*az(o,t)/n+.4*c-2*s.hidden[a];u>i+sz&&([r,i]=[a,u])}return r},x=[],S=function*(){let e=x;x=[];for(let{middle:t,r:n}of e){let e=yield*y(_z(t,n));if(e)return e}return null};for(let a=0;a<wz;a++){let a=cz(s,t,e=>{if(!u[e]||f[e]<n)return!1;let t=oz(s,e);return g.every(e=>az(e,t)>e.r+.9*n)});if(a<0)break;let _=oz(s,a);if(az(_,t)>o)break;if(x.length&&az(_,t)>x[0].near+Tz*n){let e=yield*S();if(e)return e}let v=iz(s,a,c),C=b(v,_,h/2),w=v.wayTo(C).map(e=>oz(s,e));if(v.length[C]>.2*h){let e=w.slice(4,-4),t=iz(s,C,c.map((t,n)=>t<1/0&&e.some(e=>az(e,oz(s,n))<1.4*d)?t*3:t)).wayTo(a).map(e=>oz(s,e));yield;let n=yield*y([...w,...t.slice(1,-1)],!r.small);if(n)return n}let T=iz(s,cz(s,_,e=>l[e]<1/0&&v.cost[e]<1/0),l),E=T.wayTo(b(T,_,Math.max(1,h/2-3*m))).map(e=>oz(s,e));if(E.length>1){yield;let e=yield*y(gz(fB(CN(E,pz*n),p+m,i,r,m),m));if(e)return e}let D=t=>Math.min(s.room[t]-p,f[t]-e.rim*n),O=cz(s,_,e=>v.cost[e]<1/0&&D(e)>1.35*m);O>=0&&x.push({near:az(_,t),middle:oz(s,O),r:Math.min(1.4*n,D(O))}),v.length.forEach((e,t)=>e<5*n&&v.cost[t]<1/0&&(u[t]=0))}return yield*S()}var aB=e=>e.reduce((t,n,r)=>t+(r?az(n,e[r-1]):0),0);function oB({route:e,seconds:t,bodies:n,age:r,size:i},a){let o=Math.max(...n.map(e=>e.behind));for(let n=Math.max(0,r-o);n<=t;n+=.1){let r=e(n/t);if(r.y<.05&&lz(r,a)<.1*i)return!0}return!1}var sB=.7,cB=2.2,lB=.4;function uB(e,t,[n,r],i,a){let[o,s]=[1/0,-1/0];for(let c=Math.max(0,n);c<=r;c+=.05){let n=e(c/t);n.y>.05||lz(n,i)>.1*a||([o,s]=[Math.min(o,c),Math.max(s,c)])}if(o>s)return e;let[c,l]=[o-.25,s>t-.25?t+.3:s+.25];return n=>{let r=e(n),i=(n*t-c)/(l-c);return i<=0||i>=1?r:{...r,y:Math.max(r.y,1.2*a*Math.sin(i*Math.PI)**.7)}}}function dB(e,t,n,r,i,a){let o=ER(a,n),{route:s,seconds:c,age:l,size:u,bodies:d}=t,f=Math.max(...d.map(e=>e.behind)),p=e=>{let t={route:uB(t=>s(t*e/c),e,[l-f,e],r,u),seconds:e,size:u};return{...t,timetable:_R({...t,bodies:d,age:l},i)||null}},m=s(Math.min(1,l/c)),h=l;for(;h<c&&lz(s(h/c),r)>.1*u;)h+=.05;if(l>=c||h>=c)return p(c);let g=tz(r,o),_=e.beach*u,v=Sz(g,e,0,u,o),y=lz(m,r)<.6*_,b=cz(g,m,e=>v[e]<1/0);if(b>=0&&az(m,oz(g,b))<cB*o.scale){let t=iz(g,b,v),n=cz(g,s(1),e=>t.cost[e]<1/0),a=t.wayTo(n).map(e=>oz(g,e)),p=fB(CN([y?oz(g,b):m,...a],pz*u),_,r,o),{route:h,seconds:x}=e.along(p,Math.max(1.5*u,aB(p)),u),S=l+x,C={route:uB(e=>{let t=e*S-l;if(t<=0)return s(e*S/c);let n=h(t/x),r=Math.min(1,t/sB);if(r===1)return n;let i=r*r*(3-2*r);return{x:m.x+(n.x-m.x)*i,y:y?1.3*u*Math.sin(r*Math.PI):0,z:m.z+(n.z-m.z)*i,turn:m.turn+xN(n.turn-m.turn)*i,bank:n.bank}},S,[l-f,l],r,u),seconds:S,size:u,bodies:d,age:l};if(vz(C,e,r,u,o,l)&&!gR(C,l)){let e=_R(C,i);if(e!==!1)return{route:C.route,seconds:S,timetable:e,size:u}}}return p(Math.min(c,Math.max(l+lB,h-.3)))}function fB(e,t,n,r,i=0){let a=r.inward[0]+i,o=dz(e,n,t+r.scale);for(let n=0;n<24;n++)for(let n=1;n<e.length-1;n++){let i=e[n];i.x+=((e[n-1].x+e[n+1].x)/2-i.x)*.6,i.z+=((e[n-1].z+e[n+1].z)/2-i.z)*.6,uz(i,t,o,a,r)}return e}function pB(e,t){return e.character===`wild`?`birds`:e.character===`farm`?`ducks`:t?.joins.some(({kind:t,a:n,b:r})=>t===`city`&&(n.id===e.id||r.id===e.id))?`plane`:`boat`}var mB=2.5,hB=e.palmSeconds+.05,gB={birds:cI.length,boat:mP.length,plane:eL.length,ducks:1,flock:1},_B=e=>e in EF,vB=e=>_B(e.kind),yB=3,bB=({kind:e,route:t,seconds:n,size:r,age:i,timetable:a,sincePlanned:o})=>({route:t,seconds:n,size:r,age:i,bodies:EF[e].bodies,timetable:a&&lR(a,o)}),xB=.5,SB=({kind:t,route:n,seconds:r,size:i,age:a,timetable:o,sincePlanned:s},c)=>EF[t].bodies.flatMap(({behind:t,covers:l})=>{let u=e=>(o?cR({age:a,timetable:o},s+e):a+e)-t,d=u(c),f=cP(d,r)*i,p=n(yN(d/r,0,1));if(!f||p.y>.05)return[];let m=n(yN(u(c+xB)/r,0,1)),h=e.oceanRadius,[g,_]=[(m.x-p.x)/xB/h,(m.z-p.z)/xB/h];return l(p,f).map(({x:e,z:t,r:n})=>({x:e/h,z:t/h,r:n/h,dx:g,dz:_}))}),CB=[1,-1],wB={instead:!1,many:6,birds:(e,t,n)=>CB.map(r=>({size:t,route:EN(e,t,n,r*TN(e))})),plane:(e,t,n)=>[0,1].map(r=>({size:t,route:eP(e,t,n,r)})),flock:(e,t,n)=>[{size:n,route:nP(e,n,n)}]};function TB(t){let{flock:n,birdSize:r,planeSize:i,flockSize:a}=e.phoneVisitors;return{instead:!0,many:n,birds:(e,n,i)=>CB.map(n=>({size:r,route:nR(t,i).birds(e,r,n*TN(e))})),plane:(e,n,r)=>[{size:i,route:nR(t,r).plane(e,i)}],flock:(e,n,r)=>[{size:a,route:nR(t,r).flock(e,a)}]}}var EB=3;async function eV(e){try{await e.requestFullscreen(),await navigator.keyboard?.lock()}catch{}}var tV=1500;function nV(e,t){let n,r=()=>{clearTimeout(n),n=void 0},i=e=>{e.code===`Escape`&&n===void 0&&(n=setTimeout(()=>{document.fullscreenElement||t()},tV))},a=e=>{e.code===`Escape`&&r()};return e.addEventListener(`keydown`,i),e.addEventListener(`keyup`,a),e.addEventListener(`blur`,r),()=>{r(),e.removeEventListener(`keydown`,i),e.removeEventListener(`keyup`,a),e.removeEventListener(`blur`,r)}}var rV=.5,iV=.36,aV=40,oV=200;function sV(e,{wide:t,deep:n},r){let i=()=>Array.from({length:e},()=>{let e=r()*Math.PI*2,i=Math.sqrt(r());return{x:Math.cos(e)*i*t,z:Math.sin(e)*i*n}}),a=e=>{for(let r=0;r<oV;r++){let r=!1;if(e.forEach((t,n)=>{for(let i of e.slice(n+1)){let e=Math.max(ix(t,i),.001);if(e>=.36)continue;r=!0;let n=(iV*1.01-e)/2/e,[a,o]=[(i.x-t.x)*n,(i.z-t.z)*n];t.x-=a,t.z-=o,i.x+=a,i.z+=o}}),!r)break;for(let r of e){let e=Math.max(1,Math.hypot(r.x/t,r.z/n));r.x/=e,r.z/=e}}return e},o=e=>Math.min(...e.flatMap((t,n)=>e.slice(n+1).map(e=>ix(t,e)))),s=a(i());for(let e=1;e<aV&&o(s)<.36;e++){let e=a(i());o(e)>o(s)&&(s=e)}return s}function cV(t){let n=t.map(e=>e.stage),r=n.sort((e,t)=>t-e).slice(0,Math.ceil(n.length*e.fullShare));return r.reduce((e,t)=>e+t,0)/(r.length*4)}function lV(e,t,n){let r=e.flatMap(e=>t.map(t=>({a:e,b:t}))).sort((e,t)=>ix(e.a,e.b)-ix(t.a,t.b)),i=r.find(({a:e,b:t})=>n.clearBetween(e,t)),a=i??r[0];return a?{...a,clear:!!i}:null}function uV(e,t){let{spots:n,lands:r}=e,i=[],a=n.filter(e=>e.stage===0);n.splice(0,n.length,...n.filter(e=>e.stage>0));let o=n.filter(e=>e.stage<4);for(let e of o)e.stage=4;for(let t of n){let n=t.land===null&&e.partnerFor(t);n&&i.push(e.tie(t,n).join)}for(;;){let t=lV(n.filter(e=>e.land===null),n.filter(e=>e.land!==null),e);if(!t)break;i.push(e.tie(t.a,t.b,`link`).join)}if(t){let t=new Set(r.filter(e=>e.spots.some(e=>e.size===1)));for(let n of t){let a=(t=>lV(n.spots,t.flatMap(e=>e.spots),e))([...t].filter(e=>e!==n));t.delete(n),a?.clear&&(t.delete(r.find(e=>e.id===a.b.land)),i.push(e.tie(a.a,a.b,`link`).join))}}return{sank:a,finished:o,joins:i.map(e=>({land:r.find(t=>t.id===e.a.land),join:e}))}}var dV=(e.oceanRadius-e.spotSpread)/e.spotSpread,fV=.38,pV=.37,mV=.04,hV=30;function gV(t,n,r,i,a,o){let s=n.flatMap(e=>e.joins),c=n.map(e=>e.spots).filter(e=>e.length>2),l=c.flatMap(t=>t.flatMap((n,r)=>t.slice(r+1).filter(t=>ix(n,t)<e.neighbourReach).map(e=>[n,e]))),u=e=>Math.min(...t.map(t=>ix(t,e)-iV),...s.map(t=>ax(e,t.a,t.b)-(t.kind===`link`?fV:iV)),...c.flat().map(t=>ix(t,e)-pV),...l.map(([t,n])=>ax(e,t,n)-pV)),[d,f]=[r.wide,r.deep].map(e=>(e+dV)*i-dV),p=[];for(let e=-d+a()*mV;e<=d;e+=mV)for(let t=-f+a()*mV;t<=f;t+=mV){if(Math.hypot(e/d,t/f)>1)continue;let n=u({x:e,z:t});n>=0&&p.push({x:e,z:t,spare:n})}let m=[];for(let t=0;t<hV&&m.length<e.phoneNewSpots;t++){let t=[],n=p,r=n[Math.floor(a()*n.length)];for(;r&&t.length<e.phoneNewSpots;){let e=r;t.push(e),n=n.filter(t=>ix(t,e)>=iV),r=n.length?n.reduce((t,n)=>ix(n,e)<ix(t,e)?n:t):void 0}t.length>m.length&&(m=t)}for(let e=0;e<3;e++)m.forEach((e,t)=>{let n=m.filter((e,n)=>n!==t),r=e=>Math.min(e.spare,...n.map(t=>ix(t,e)-iV));m[t]=p.reduce((e,t)=>r(t)>r(e)?t:e)});return m.map(({x:e,z:t},n)=>({id:o+n,x:e,z:t,character:null,stage:0,variant:a(),size:1,land:null}))}function _V(t,n,r,i,a){let o=e.newSpots,s=Math.PI*2/o,c=i.map(e=>sx(e)).map(({x:e,z:t})=>({x:e*n,z:t*n})),l=Array.from({length:o},()=>(r()-.5)*s*.15),u=l.map(()=>r()),d=r()*s,f=t=>l.map((r,i)=>{let o=d+t+i*s+r,[c,l]=[Math.cos(o),Math.sin(o)].map(t=>t*e.newSpotsAt*n);return{id:a+i,x:c,z:l,character:null,stage:0,variant:u[i],size:n,land:null}}),p=e=>{let n=[...t,...e],r=new Set(c.map(e=>n.reduce((t,n)=>ix(n,e)<ix(t,e)?n:t)));return e.filter(e=>!r.has(e)).length},m=f(0);if(!c.length)return m;let h=p(m);for(let t=1;t<e.ringTries&&h>0;t++){let n=f(t/e.ringTries*s),r=p(n);r<h&&([m,h]=[n,r])}return m}var vV=[`wild`,`farm`,`home`],yV={wild:`range`,farm:`bigFarm`,home:`city`},bV=.9,xV=.82,SV=.04;function CV(e){let t=Math.max(1,Math.round(Math.sqrt(e))),n=Array.from({length:t},(e,n)=>{let r=t===1?0:(n/(t-1)-.5)*2*xV;return{z:r,half:Math.sqrt(bV*bV-r*r),n:0}});for(let t=0;t<e;t++){let e=n.reduce((e,t)=>t.half/(t.n+1)>e.half/(e.n+1)?t:e);e.n++}return n.flatMap(({z:e,half:t,n})=>Array.from({length:n},(r,i)=>({x:n===1?0:(i/(n-1)-.5)*2*t,z:e})))}var wV=.16,TV=1e-4,EV=e=>e>=1?1:(15*e-10*e**3+3*e**5)/8,eH=e=>{let t=EV(Math.max(1e-6,e)/wV);return(1-t)/t};function tH(t=yy()){let n=[],r=(e,n)=>1-t.share(e,n)**2,i=(e,t,n,r)=>(n.x*t-n.z*e)*r,a=(e,a,o)=>{let s=i(e,a,o,r(e,a)),c=1+eH(t.room(e,a));for(let t of n){let n=eH(by(t,{x:e,z:a})-t.r);n&&(s+=n*i(t.middle.x,t.middle.z,o,t.deep),c+=n)}return s/c};return{setLand(e){n=xy(e).flatMap(e=>{let t=t=>e.reduce((e,n)=>e+t(n),0)/e.length,n={x:t(e=>e.x),z:t(e=>e.z)},i=r(n.x,n.z);return e.map(e=>({...e,middle:n,deep:i}))})},at(t,r,i){if(n.some(e=>by(e,{x:t,z:r})<=e.r))return{x:0,z:0};let o=(a(t,r+TV,i)-a(t,r-TV,i))/(2*TV),s=-(a(t+TV,r,i)-a(t-TV,r,i))/(2*TV),c=Math.hypot(i.x,i.z)*3,l=e.wind.current*Math.min(1,c/Math.max(1e-9,Math.hypot(o,s)));return{x:o*l,z:s*l}}}}var nH=.8,rH=.55,iH=.62,aH=.12,oH=.45;function sH(e,t,n,r){let i=Math.max(1,Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/n));return Array.from({length:i+1},(n,a)=>{let o=a/i;return{x:e.x+(t.x-e.x)*o,z:e.z+(t.z-e.z)*o,r:r(o)}})}function cH(e,t,n,r){let i={x:-t.x,z:-t.z};if(e!==`link`)return sH(i,t,nH,e=>f9(e*2-1,Math.hypot(t.x,t.z)));let{water:a,middle:o,half:s}=hE(t,n,r),c=(e,t=0)=>{let n=Math.hypot(s.x,s.z);return{x:o.x+s.x*e-s.z/n*t,z:o.z+s.z*e+s.x/n*t}};if(!a)return sH(c(-1),c(1),rH,()=>rH);let l=gE(2*Math.hypot(s.x,s.z)),u=Array.from({length:l},(e,t)=>(t+.5)/l*2-1).flatMap(e=>[-.45,oH].map(t=>({...c(e,t),r:aH})));return[{...c(-.94),r:iH},...u,{...c(.94),r:iH}]}var lH=new WeakMap;function uH(t,n,r,i){let a=lH.get(t);if(a?.reach===r&&a.sea===i)return a.circles;if(t.kind===`island`){let a=1/(e.oceanRadius*r),o=EA(t,n,i).map(e=>({x:e.x*a,z:e.z*a,r:e.r*a}));return lH.set(t,{reach:r,sea:i,circles:o}),o}let{size:o,middle:s,span:c,others:l,room:u}=SA(t,n,i),d=o/(e.oceanRadius*r),f=hy(s,r),p=cH(t.kind,c,l,u).map(e=>({x:f.x+e.x*d,z:f.z+e.z*d,r:e.r*d}));return lH.set(t,{reach:r,sea:i,circles:p}),p}function dH(t,n,r,i){let a=1/(e.oceanRadius*r),o=t.filter(e=>e.stage>0).map(e=>({...hy(e,r),r:t9(e.stage)*e.size*a}));for(let e of n)for(let n of e.joins)o.push(...uH(n,t,r,i));return o}var fH=1/120,pH=.1,mH=.1,hH=2.7,gH=2.5,_H=2,vH=.2,yH=1.4,bH=2,xH=6;function SH(e,t,n,r){let i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=a*t+i;return(e[c]*(1-o)+e[c+1]*o)*(1-s)+(e[c+t]*(1-o)+e[c+t+1]*o)*s}function CH(t,n=yy()){let{speed:r,fadeSeconds:i,maxHeight:a}=e.ripples,o=2*Math.log(20)/i,s=Math.exp(-o*fH),c=Math.exp(-(o+xH)*fH),l=bH*fH*fH,u=t+2,d=2/t,f=new Float32Array(u*u),p=new Float32Array(u*u),m=new Float32Array(u*u),h=new Uint8Array(u*u),g=new Float32Array(u*u),_=0,v=new Uint32Array(u*u),y=new Float32Array(u*u),b=new Float32Array(u*u),x=new Float32Array(u*u),S=e=>(e-.5)*d-1,C=(e,t)=>Math.max(1,Math.floor((e-t+1)/d+.5)),w=(e,n)=>Math.min(t,Math.ceil((e+n+1)/d+.5)),T=[],E=()=>{let e=new Uint8Array(u*u);for(let r=1;r<=t;r++)for(let i=1;i<=t;i++)n.room(S(i),S(r))>0&&(e[r*u+i]=1);return e},D=E(),O=e=>{T=e,h.set(D);for(let t of e)for(let e=C(t.z,t.r);e<=w(t.z,t.r);e++)for(let n=C(t.x,t.r);n<=w(t.x,t.r);n++)(S(n)-t.x)**2+(S(e)-t.z)**2<=t.r**2&&(h[e*u+n]=0);for(let e=u;e<u*u-u;e++){h[e]||(f[e]=p[e]=m[e]=0);let t=!(h[e-1]&&h[e+1]&&h[e-u]&&h[e+u]);g[e]=t?c:s}};O([]);let k=e=>{if(e===t)return;let[n,r,i,a]=[f,p,u,d];t=e,u=t+2,d=2/t,[f,p,m,g,y,b,x]=Array.from({length:7},()=>new Float32Array(u*u)),h=new Uint8Array(u*u),v=new Uint32Array(u*u),D=E();for(let e=1;e<=t;e++)for(let o=1;o<=t;o++){let t=(S(o)+1)/a+.5,s=(S(e)+1)/a+.5;f[e*u+o]=SH(n,i,t,s),p[e*u+o]=SH(r,i,t,s)}O(T)},A=()=>{let e=(r*fH/d)**2;for(let n=1;n<=t;n++)for(let r=n*u+1,i=n*u+t;r<=i;r++){if(!h[r])continue;let t=f[r],n=(h[r-1]?f[r-1]:t)+(h[r+1]?f[r+1]:t)+(h[r-u]?f[r-u]:t)+(h[r+u]?f[r+u]:t);m[r]=t+(t-p[r])*g[r]+e*(n-4*t)-l*t}let n=p;p=f,f=m,m=n},j=e=>a*Math.tanh(e/a),M=(e,t)=>{let n=Math.min(u-1.001,Math.max(0,(e+1)/d+.5)),r=Math.min(u-1.001,Math.max(0,(t+1)/d+.5));return h[Math.round(r)*u+Math.round(n)]?j(SH(f,u,n,r)):0};return{setLand:O,setCells:k,push(e,t,n=1){let r=T.find(n=>Math.hypot(e-n.x,t-n.z)<=n.r)??{x:e,z:t,r:0},i=r.r+mH*hH,o=0,s=0,c=0,l=0;for(let e=C(r.z,i);e<=w(r.z,i);e++)for(let t=C(r.x,i);t<=w(r.x,i);t++){let n=e*u+t;if(!h[n])continue;let i=Math.sqrt((S(t)-r.x)**2+(S(e)-r.z)**2)-r.r,d=(Math.max(0,i)/mH)**2;if(d>hH**2)continue;let p=Math.exp(-d);v[o]=n,y[o]=p,b[o++]=p*(1-d),s+=p,c+=p*(1-d),l+=p*Math.abs(f[n])/a}if(!o)return;let d=-n*gH*a/(1+l/s*_H),m=c/s;for(let e=0;e<o;e++){let t=d*(b[e]-m*y[e]);f[v[e]]+=t,p[v[e]]+=t}},sweep(e,t,n,i,o=1){let s=Math.hypot(n,i);if(!s)return;let[c,l]=[n/s,i/s],d=(n,r)=>((n-e)*c+(r-t)*l)/mH,m=(n,r)=>((n-e)*l-(r-t)*c)/vH,g=Math.max(vH,mH)*2.5,_=0,[T,E,D,O]=[0,0,0,0];for(let n=C(t,g);n<=w(t,g);n++)for(let t=C(e,g);t<=w(e,g);t++){let e=n*u+t;if(!h[e])continue;let i=d(S(t),S(n)),o=Math.exp(-(m(S(t),S(n))**2)),s=Math.exp(-i*i)*o;if(s<.002)continue;let c=i+r*fH/mH;v[_]=e,y[_]=s,b[_]=i*s,x[_]=c*Math.exp(-c*c)*o,T+=s,E+=b[_],D+=x[_++],O+=s*Math.abs(f[e])/a}if(!_)return;let k=o*yH*a/(1+O/T*_H);for(let e=0;e<_;e++)f[v[e]]+=k*(b[e]-E/T*y[e]),p[v[e]]+=k*(x[e]-D/T*y[e])},update(e){for(_+=Math.min(e,pH);_>=.008333332333333334;)A(),_-=fH},heightAt:M,roughness(){let e=0,t=0;for(let n=0;n<h.length;n++)t+=h[n],e+=Math.min(a,Math.abs(f[n]));return t?e/t/a:0},slopeAt(e,t){return{x:(M(e+d,t)-M(e-d,t))/(2*d),z:(M(e,t+d)-M(e,t-d))/(2*d)}}}}var wH=3,TH=10,EH=.3,eU=.5,tU=.15,nU=250;function rU(t,n,r){let[i,a,o]=[0,0,0];for(let s of r){let r=s.r+e.toys.radius,[c,l]=[t-s.x,n-s.z];if(c*c+l*l>=r*r)continue;let u=Math.hypot(c,l);r-u>i&&([i,a,o]=[r-u,c/(u||1),l/(u||1)])}return{deep:i,nx:a,nz:o}}function iU({x:t,z:n,hop:r},i,a,o,s){let c=e.toys.hopSeconds*(1-r),l=Array.from({length:Math.ceil((c+wH)/tU)},(t,n)=>{let r=a(n*tU);return{all:r,...function(t){let n=t.reduce((e,t)=>e+t.x,0)/(t.length||1),r=t.reduce((e,t)=>e+t.z,0)/(t.length||1);return{x:n,z:r,r:t.reduce((t,i)=>Math.max(t,Math.hypot(i.x-n,i.z-r)+i.r+e.toys.radius),0)}}(r)}}),u=rU(t,n,l[0].all).deep,d=(e,r)=>{let[i,a]=[u,0];for(let o=1;o<l.length&&a<r;o++){let r=Math.min(1,o*tU/c),[s,u,d]=[t+(e.x-t)*r,n+(e.z-n)*r,l[o]],f=(s-d.x)**2+(u-d.z)**2<d.r*d.r?rU(s,u,d.all).deep:0;(f>i||f&&(r===1||o*tU>eU))&&(a+=o*tU<c+EH?TH:1),i=Math.min(i,f)}return Math.min(a,r)},[f,p]=[null,d(i,1/0)];if(!p)return null;let m=e=>(e.x-t)**2+(e.z-n)**2,h=o.filter(s).map(e=>({to:e,far:m(e)})).sort((e,t)=>e.far-t.far);for(let{to:e}of h.slice(0,nU)){let t=d(e,p);if(t<p&&([f,p]=[e,t]),!p)break}return f&&{to:f,meets:p>0}}var aU=.5,oU=9,sU=1.8,cU=1.4,lU=.02,uU=.025,dU=.16,fU=1.2,pU=.6,mU=.012,hU=.1,gU=.25,_U=.03,vU=.25,yU=.3,bU=2,xU=.1,SU=.3,CU=.7,wU=.5;function TU(e){let t=new Map;return n=>t.get(n)??t.set(n,e(n)).get(n)}function EU(n,r=yy()){let{radius:i,fromRim:a,reach:o,glide:s,glideSeconds:c,fastest:l,carried:u,hopSeconds:d}=e.toys,f=t(n),p=f()*Math.PI*2,m=[`ball`,`ring`,`bottle`].map((e,t)=>{let n=p+t/3*Math.PI*2+(f()-.5)*.8,i=.35+f()*.3,a=1/r.share(Math.cos(n),Math.sin(n)),o={x:Math.cos(n)*i*a,z:Math.sin(n)*i*a};return{toy:{kind:e,...o,turn:f()*Math.PI*2,hop:0},vx:0,vz:0,spin:0,way:f()<.5?-1:1,from:o,to:o,looks:0,least:1/0,stuck:0,washes:null}}),h=[],g=Array.from({length:Math.ceil(1/_U)},(e,t)=>(t+.5)*_U),_=g.flatMap(e=>g.map(t=>({x:e,z:t}))).filter(({x:e,z:t})=>r.room(e,t)>=a).flatMap(({x:e,z:t})=>[{x:e,z:t},{x:-e,z:t},{x:e,z:-t},{x:-e,z:-t}]),v=_,y=e=>e.toy.hop>0?e.to:e.toy,b=(e,t,n,r)=>(e-n.x)**2+(t-n.z)**2>=(r-1e-9)**2,x=(e,t)=>h.every(n=>b(e,t,n,n.r+i)),S=(e,t)=>x(e,t)&&r.room(e,t)>=a-2e-9,C=(e,t,n)=>m.every(r=>r===e||b(t,n,y(r),i*2)),w=(e,t,n)=>S(t,n)&&C(e,t,n),T=e=>{let{x:t,z:n}=e.toy;for(let r=0;r<2;r+=uU){let i=Math.max(1,Math.ceil(r*Math.PI*2/uU));for(let a=0;a<i;a++){let o=a/i*Math.PI*2,s={x:t+Math.cos(o)*r,z:n+Math.sin(o)*r};if(w(e,s.x,s.z))return s}}let i=Math.hypot(t,n),[o,s]=i>1e-6?[t/i,n/i]:[0,1];return r.within(t+o*2,n+s*2,a)},E=(e,t=T(e))=>{e.vx=e.vz=0,Math.hypot(t.x-e.toy.x,t.z-e.toy.z)<1e-6||(e.from={x:e.toy.x,z:e.toy.z},e.to=t,e.toy.hop=1e-6,D(e,1))},D=(e,t)=>{e.spin=Math.max(-1.8,Math.min(sU,e.spin+sU*t*e.way))},O=(e,t,n,r)=>{let i=-(e.vx*t+e.vz*n);return i<=0?0:(e.vx+=t*i*(1+r),e.vz+=n*i*(1+r),i)},k=(e,t,n)=>{let[o,s]=[e.toy.x+t,e.toy.z+n];for(let t=0;t<4&&!w(e,o,s);t++){for(let t of h){let n=Math.hypot(o-t.x,s-t.z);if(n>=t.r+i)continue;let[r,a]=n>1e-6?[(o-t.x)/n,(s-t.z)/n]:[1,0];[o,s]=[t.x+r*(t.r+i),t.z+a*(t.r+i)],O(e,r,a,aU)}for(let t of m){if(t===e)continue;let n=y(t),r=Math.hypot(o-n.x,s-n.z);if(r>=i*2)continue;let[a,c]=r>1e-6?[(o-n.x)/r,(s-n.z)/r]:[1,0];[o,s]=[n.x+a*i*2,n.z+c*i*2];let l=O(e,a,c,0);t.toy.hop||(t.vx-=a*l,t.vz-=c*l)}if(r.room(o,s)<a){let t=r.inwards(o,s);O(e,t.x,t.z,aU),{x:o,z:s}=r.within(o,s,a)}}w(e,o,s)&&([e.toy.x,e.toy.z]=[o,s])},A=(e,t)=>{let{toy:n}=e,r=T(e),a=Math.hypot(r.x-n.x,r.z-n.z),o=[0,.5,1].every(e=>h.every(t=>b(n.x+(r.x-n.x)*e,n.z+(r.z-n.z)*e,t,t.r)));!n.hop&&a<i*1.5&&o&&w(e,r.x,r.z)?e.washes=r:E(e,t?.(0).length&&N(e,t,r)?.to||r)},j=(e,t)=>{let{toy:n,washes:r}=e;if(!r)return;let[i,a]=[r.x-n.x,r.z-n.z],o=gU*t/Math.hypot(i,a);o<1?(n.x+=i*o,n.z+=a*o):(Object.assign(n,r),[e.vx,e.vz]=[0,0],e.washes=null)},M=(e,t,{ripples:n,hulls:r})=>{let{toy:i,from:a,to:o}=e,s=i.hop+t/d;if(e.looks-=t,r&&e.looks<=0&&s<CU){e.looks=vU;let a=r(0).length&&N(e,r,o)?.to;if(a)return e.from={x:(i.x-a.x*i.hop)/(1-i.hop),z:(i.z-a.z*i.hop)/(1-i.hop)},e.to=a,M(e,t,{ripples:n,hulls:r,land:h})}s<1?(i.hop=s,i.x=a.x+(o.x-a.x)*s,i.z=a.z+(o.z-a.z)*s):(Object.assign(i,{x:o.x,z:o.z,hop:0}),n.push(i.x,i.z,wU),S(i.x,i.z)||A(e,r))},N=(e,t,n=e.toy)=>iU(e.toy,n,t,v,t=>C(e,t.x,t.z)),P=({toy:e},t)=>{let{x:n,z:o}=e,s=0;for(let e=xU;e<bU;e+=xU){let{deep:c,nx:l,nz:u}=rU(n,o,t(e)),d=Math.min(c,pU*xU);[n,o]=[n+l*d,o+u*d];for(let e of h){let t=Math.hypot(n-e.x,o-e.z)||1;t<e.r+i&&([n,o]=[e.x+(n-e.x)/t*(e.r+i),e.z+(o-e.z)/t*(e.r+i)])}if(r.room(n,o)<a&&({x:n,z:o}=r.within(n,o,a)),(s=rU(n,o,t(e)).deep>mU?s+xU:0)>hU*2)return!0}return!1},F=(e,t)=>{for(let n of t){let[t,r]=[e.toy.x-n.x,e.toy.z-n.z],a=Math.hypot(t,r)||1e-6,o=Math.hypot(n.dx,n.dz),s=Math.max(0,a-n.r-i),c=(t*n.dx+r*n.dz)/(a*o||1);if(s>=dU||c<=0)continue;let[u,d]=[n.dx/o,n.dz/o],f=n.r+i*1.5,p=Math.sign(u*r-d*t)||1,m=[p,-p].find(t=>S(e.toy.x-d*t*f,e.toy.z+u*t*f))??p,[h,g]=[t/a*(1-c)-d*m*c,r/a*(1-c)+u*m*c],_=Math.hypot(h,g)||1;[h,g]=[h/_,g/_];let v=Math.min(l,o*fU)*(1-s/dU)-(e.vx*h+e.vz*g);v<=0||(e.vx+=h*v,e.vz+=g*v)}},ee=(e,t,n,r)=>{let{deep:a,nx:o,nz:s}=rU(e.toy.x,e.toy.z,n);if(e.looks-=t,a<mU&&([e.least,e.stuck]=[1/0,0],r&&e.looks<=0&&n.some(t=>!b(e.toy.x,e.toy.z,t,t.r+i+yU)))){e.looks=vU;let t=P(e,r)&&N(e,r);if(t&&!t.meets)return E(e,t.to)}if(!a)return;let c=Math.min(a,pU*t);k(e,o*c,s*c);let l=rU(e.toy.x,e.toy.z,n).deep;if(e.stuck=l<e.least-c/4?0:e.stuck+t,e.least=Math.min(e.least,l),!r||e.looks>0||l<mU||e.stuck<hU)return;e.looks=vU;let u=N(e,r);u&&E(e,u.to)},I=(e,t,n,r)=>{let{toy:i}=e,a=n.ripples.slopeAt(i.x,i.z),o=n.flowAt?.(i.x,i.z),s=1-Math.exp(-t/c);e.vx+=((o?.x??0)-e.vx)*s-a.x*oU*t,e.vz+=((o?.z??0)-e.vz)*s-a.z*oU*t,F(e,r);let u=Math.hypot(e.vx,e.vz);u>l&&(e.vx*=l/u,e.vz*=l/u);let d=Math.ceil(Math.min(u,l)*t/lU);for(let n=0;n<d;n++)k(e,e.vx*t/d,e.vz*t/d);ee(e,t,r,n.hulls)};return{toys:m.map(e=>e.toy),canGiveWay(e,t){let n=TU(e);return m.every(e=>{let r=y(e),i=0;for(;i*SU<t&&rU(r.x,r.z,n(i*SU)).deep<mU;)i++;if(i*SU>=t)return!0;let a=Math.max(0,i-Math.round(d/SU))*SU,o=iU({x:r.x,z:r.z,hop:0},r,e=>n(a+e),v,t=>C(e,t.x,t.z));return!!o&&!o.meets})},pushFrom(e,t,n=1){for(let r of m){let i=Math.hypot(r.toy.x-e,r.toy.z-t);if(i>=o||r.toy.hop>0)continue;let a=(1-(i/o)**2)*n,[l,u]=i>.001?[(r.toy.x-e)/i,(r.toy.z-t)/i]:[Math.cos(r.toy.turn),Math.sin(r.toy.turn)];r.vx+=l*a*s/c,r.vz+=u*a*s/c,D(r,a)}},carry(t,n,r,i,a=1){let s=Math.hypot(r,i);if(!s)return;let[c,d]=[r/s,i/s];for(let r of m){if(r.toy.hop>0)continue;let i=Math.min(s,Math.max(0,(t-r.toy.x)*c+(n-r.toy.z)*d)),f=Math.hypot(t-c*i-r.toy.x,n-d*i-r.toy.z);if(f>=o)continue;let p=Math.min(u,a*e.swipe.fullSpeed)*(1-(f/o)**2)-(r.vx*c+r.vz*d);p<=0||(r.vx+=c*p,r.vz+=d*p,D(r,p/l))}},update(e,t){let n=t.land!==h;h=t.land,n&&(v=_.filter(e=>x(e.x,e.z))),t.hulls&&(t={...t,hulls:TU(t.hulls)});let r=t.hulls?.(0)??[];for(let i of m)i.toy.hop>0?M(i,e,t):(n&&!S(i.toy.x,i.toy.z)&&A(i,t.hulls),i.washes?j(i,e):S(i.toy.x,i.toy.z)&&I(i,e,t,r)),i.spin*=Math.exp(-e/cU),i.toy.turn+=i.spin*e}}}var eW=.06,tW=.3,nW=[-.25,0,.25],rW=()=>({x:0,z:0}),iW=document.querySelector(`#sea`),aW=function(t,n,r){return r?n>t?e.seas.upright:e.seas.sideways:e.seas.keyboard}(window.innerWidth,window.innerHeight,window.matchMedia(`(pointer: coarse)`).matches),oW=function(t,n){let r=new oy({canvas:t,antialias:!0}),i=t=>r.setPixelRatio(Math.min(window.devicePixelRatio,e.maxPixelRatio)*t);i(1);let a=new oo;a.background=new J(`#bfe6f7`),a.add(new pp(`#f8fbff`,`#b3cbc8`,1.85));let o=new tm(`#ffefd6`,2);o.position.set(-8,14,9),a.add(o);let s=new Tp,c=()=>{let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);r.setSize(e,t,!1),pM(s,e/t,n)};c(),window.addEventListener(`resize`,c);let l=[],u=0,d=null,f=e=>{let t=d===null?0:(e-d)/1e3,n=Math.min(t,cM);d=e,u+=n;for(let e of l)e(n,u,t);r.render(a,s)},p=(e,t)=>[e/window.innerWidth*2-1,1-t/window.innerHeight*2];return{scene:a,renderer:r,camera:s,onScreen:p,pointedAt:(t,n,r)=>function(t,n,r,i){wj.setFromCamera(new G(n,r),t);let a=wj.intersectObjects(i)[0]?.point??wj.ray.intersectPlane(Tj,new K);return a?{x:a.x/e.spotSpread,z:a.z/e.spotSpread}:{x:n,z:-1}}(s,...p(t,n),r),swipedAt:(e,t,r)=>nM(s,...p(e,t),n,r),onFrame:e=>void l.push(e),setSharpness:i,start(){d=null,r.setAnimationLoop(f)},stop:()=>void r.setAnimationLoop(null)}}(iW,aW),sW=function(t=e.placesASecond){let n=[];return{start(e){return n=n.filter(t=>t>e-1),n.length>=t?!1:(n.push(e),!0)}}}(),cW=function(n,r,{bowls:i=1,places:a=[],sea:o=e.seas.keyboard,mayGrow:s=()=>!0}={}){let c=t(n),l=()=>(c()*2-1)*SV,u=e=>e[Math.floor(c()*e.length)],d=o.wide===o.deep,f=e=>d?CV(e):sV(e,o,c),p=()=>d?l():0,m=typeof r==`number`?f(r).map(({x:e,z:t},n)=>({id:n,x:e+p(),z:t+p(),character:null,stage:0,variant:c(),size:1,land:null})):r.map(e=>({...e})),h=Math.min(i,d?3:2)-1,g=[...m],_=[],v=e=>_.find(t=>t.id===e.land)??null,y=0,b=0,x=1,S=!1,C=!0,w=(t,n=e.neighbourReach)=>m.filter(e=>e!==t&&ix(e,t)<n*Math.max(e.size,t.size)),T=t=>{let n=w(t).flatMap(e=>e.character??[]);return n.length&&c()<e.takesAfter?u(n):u(vV)},E=(t,n)=>m.every(r=>r===t||r===n||ax(r,t,n)>=e.joinClearance*Math.max(t.size,n.size))&&_.every(e=>e.joins.every(e=>!ox(t,n,e.a,e.b))),D=e=>{let t=t=>(t.character===e.character?0:100)+ix(t,e);return w(e).filter(t=>t.stage===4&&t.land===null&&E(e,t)).sort((e,n)=>t(e)-t(n))[0]},O=t=>{if(!g.includes(t))return;let n=v(t)?.spots??[t],r=e.islandMost-n.length;return n.flatMap(e=>w(e).map(t=>({a:e,b:t}))).filter(({a:e,b:t})=>t.stage===4&&!n.includes(t)&&(v(t)?.spots.length??1)<=r&&E(e,t)).sort((e,t)=>ix(e.a,e.b)-ix(t.a,t.b))[0]},k=e=>v(e)?.spots??[e],A=t=>t.every(n=>w(n).every(r=>t.includes(r)||k(r).length>e.islandMost-t.length||!E(n,r))),j=t=>{if(!g.includes(t))return;let n=k(t);if(A(n))return n.flatMap(t=>w(t,e.leftoverReach).map(e=>({a:t,b:e,theirs:k(e)}))).filter(({a:e,b:t,theirs:r})=>{let i=n.length===1||r.length===1;return t.stage===4&&!n.includes(t)&&i&&E(e,t)&&A(r)}).sort((e,t)=>ix(e.a,e.b)-ix(t.a,t.b))[0]},M=(e,t,n)=>{let r=n??(e.character===t.character?yV[e.character]:`link`),[i,a]=[v(e),v(t)],o={kind:r,a:e,b:t};r===`island`&&(o.before=[...i?.joins??[],...a?.joins??[]]);let s=a??i;s||_.push(s={id:y++,spots:[],joins:[]}),i&&a&&i!==a&&(a.joins.push(...i.joins),a.spots.push(...i.spots),_.splice(_.indexOf(i),1)),s.joins.push(o);for(let n of[e,t])s.spots.includes(n)||s.spots.push(n);for(let e of s.spots)e.land=s.id;return{land:s,join:o}},N=t=>{let n=t.land===null&&D(t);if(n)return{a:t,b:n};let r=O(t);if(r)return{...r,as:`island`};let i=j(t);if(!i)return;let a=k(i.a).length+k(i.b).length;return{...i,as:a>2&&a<=e.islandMost?`island`:`link`}},P=e=>{if(e.stage<4)return e.character??=T(e),e.stage+=1,{kind:`grew`,spot:e};let t=N(e);if(t&&s())return{kind:`joined`,spot:e,...M(t.a,t.b,t.as)};let n=w(e).filter(t=>t.stage===4&&(t.land===null||t.land!==e.land));return{kind:`cheered`,spot:e,land:v(e),beside:n}},F=t=>{let n=x,r=Math.max(...m.map(e=>e.id))+1,i=uV({spots:m,lands:_,partnerFor:D,clearBetween:E,tie:M},b===1);return b=b===0?1:2,x*=d?e.reachStep:e.phoneReachStep,g=d?_V(m,x,c,a,r):gV(m,_,o,x,c,r),m.push(...g),C=!1,{kind:`overflowed`,spot:t,from:n,reach:x,...i}};return{spots:m,lands:_,get bowl(){return b},get reach(){return x},get fill(){return cV(g)},get full(){return S},poke(t,n=x){let r=sx(t,o),i={x:r.x*n,z:r.z*n},a=e=>e.reduce((e,t)=>ix(t,i)<ix(e,i)?t:e),c=a(m),l=e=>e.stage<4&&C;if(c.stage<4&&!(C&&s()))return[{kind:`splashed`,spot:c,...i}];let u=c.stage===4,d=[P(c)],f=u?m.filter(l):[];if(f.length){let t=a(f);ix(t,i)<=ix(c,i)+e.nearbyReach*n&&s()&&d.push(P(t))}let p=d.filter(e=>e.kind===`grew`).at(-1);return p&&!S&&cV(g)===1&&(b<h?d.push(F(p.spot)):S=!0),d},settle(){C=!0}}}(Math.floor(Math.random()*2**32),aW.places,{sea:aW,mayGrow:()=>sW.start(performance.now()/1e3)}),lW=function(n){let r=e.wind,i=t(n),a=Array.from({length:4},()=>i()*Math.PI*2),o=i()*Math.PI*2,s=(e,t)=>e+i()*(t-e),c=0,l=0,u={x:1,z:0},d=[],f=s(r.gustEveryLeast,r.gustEveryMost)/2,p=[],m=0,h=0,g=0,_=0,v=0,y=0,b=()=>{g=o+m+1.2*Math.sin(c*.041+a[0])+.6*Math.sin(c*.023+a[1]),u.x=Math.cos(g),u.z=Math.sin(g);let e=.6*Math.sin(c*.31+a[2])+.4*Math.sin(c*.17+a[3]);l=r.breezeLeast+(e+1)/2*(r.breezeMost-r.breezeLeast)};return b(),{direction:u,at(e,t){let n=u.x*(l+_),i=u.z*(l+_);for(let r of d){let a=C4(r,e,t);n+=u.x*a,i+=u.z*a}for(let a of p){let[o,s]=[e-a.x,t-a.z],c=Math.hypot(o,s),l=r.puff*w4(a,c)/Math.max(c,g4);n+=o*l,i+=s*l}let a=Math.hypot(n,i);if(a<=x4)return{x:n,z:i};let o=x4+.30000000000000004*Math.tanh((a-x4)/.30000000000000004);return{x:n/a*o,z:i/a*o}},gustAt(e,t){let n=0;for(let r of d)n+=C4(r,e,t);return Math.min(1,n/r.gust)},puffAt(e,t){let n=0;for(let r of p){let i=Math.sqrt((e-r.x)**2+(t-r.z)**2);n+=w4(r,i)*Math.min(1,i/g4)}return Math.min(1,n)},puff(e,t){p.push({x:e,z:t,age:0,left:1})},follow(e,t,n=1){if(!e&&!t)return;let i=Math.atan2(t,e)-g;h=m+Math.atan2(Math.sin(i),Math.cos(i)),v=r.swipe*n,y=r.swipeSeconds},update(e){let t=Math.min(e,f4);c+=t;let n=(h-m)*(1-Math.exp(-6*t));m+=Math.max(-4.5*t,Math.min(v4*t,n)),y-=t;let i=y>0?v:0;_=i>_?Math.min(i,_+y4*t):Math.max(i,_-b4*t),b(),(f-=t)<=0&&(f+=s(r.gustEveryLeast,r.gustEveryMost),d.push({direction:{...u},along:-2,strength:r.gust*s(.7,1)}));for(let e of d)e.along+=r.gustSpeed*t;d=d.filter(e=>e.along<m4),p.forEach((e,n)=>{e.age+=t,n<p.length-1&&(e.left-=t/_4)}),p=p.filter(e=>e.age<r.puffSeconds&&e.left>0)}}}(Math.floor(Math.random()*2**32)),uW=function(t,n=1,r=1,i=e.seas.keyboard,a=rW){let o=yy(i),s=CH(e.ripples.cells,o),c=EU(n,o),l=tH(o),u=[],d=!1,f=[],p=[],m=(e,t)=>l.at(e,t,a(e,t)),h=(e,t,n)=>u.every(r=>Math.hypot(e-r.x,t-r.z)>=r.r+n)&&o.room(e,t)>=n;return{ripples:s,toys:c.toys,toysGiveWay:c.canGiveWay,flowAt:m,isOpen:h,press(n,a){let{x:s,z:l}=hy(n.at??sx(n,i),r),p=o.within(s,l,eW);f.push({...p,strength:1}),c.pushFrom(p.x,p.z);for(let t of a){if(t.kind===`cheered`||t.kind===`splashed`)continue;let[n,i]=t.kind===`joined`?[t.join.a,t.join.b]:[t.spot,t.spot];f.push({...hy({x:(n.x+i.x)/2,z:(n.z+i.z)/2},r),strength:e.ripples.landRising}),d=!0}return d&&(u=dH(t.spots,t.lands,r,i)),u.find(e=>Math.hypot(p.x-e.x,p.z-e.z)<=e.r)??{...p,r:.03}},drip(t,n){return h(t,n,0)?(f.push({x:t,z:n,strength:e.ripples.raindrop}),!0):!1},swipe({x:t,z:n,dx:r,dz:i,speed:a,over:o}){if(o===`sky`)return 0;let s=Math.min(1,a/e.swipe.fullSpeed),l=Math.hypot(r,i)||1,[u,d]=[r/l,i/l];if(o===`sea`)p.push({x:t,z:n,dx:r,dz:i,strength:s});else for(let e of nW)p.push({x:t+u*tW-d*e,z:n+d*tW+u*e,dx:r,dz:i,strength:s});return c.carry(t,n,r,i,s),s},update(e,t){d&&(s.setLand(u),l.setLand(u));for(let{x:e,z:t,strength:n}of f)s.push(e,t,n);for(let{x:e,z:t,dx:n,dz:r,strength:i}of p)s.sweep(e,t,n,r,i);d=!1,f.length&&(f=[]),p.length&&(p=[]),s.update(e),c.update(e,{ripples:s,land:u,flowAt:m,hulls:t})}}}(cW,Math.floor(Math.random()*2**32),1,aW,lW.at),dW=function(t,n=e.seas.keyboard,r=r7,i=r7){let a=e.oceanRadius,{maxHeight:o}=e.ripples,s=new Ta,c=o*e5,l=C5(),u=n7(n,e.sea.rings,l);s.add(u.mesh);let d=0,f=0,p=(e,t)=>{let n=0;for(let r of hx)n+=Math.sin(e*r.x+t*r.z+d*r.speed)*r.high;return n},m=(e,t)=>{let n=0;for(let r of gx)n+=Math.sin(e*r.x+t*r.z+d*r.speed)*_x;return n},h=.975/a,g=(e,n)=>t.heightAt(e*h,n*h),_=(e,t,n,r,i)=>{let{part:o,wake:s,asideX:c,asideZ:l}=u,d=Math.min(1,s[e]/g5[1]),[f,p,m]=[c[e]*d,d,l[e]*d];if(d<1&&i){let e=(g(n+y5*a,r)-g(n-y5*a,r))*b5,i=(g(n,r+y5*a)-g(n,r-y5*a))*b5,o=(1-d)/Math.sqrt(e*e+t*t+i*i);f+=e*o,p+=t*o,m+=i*o}else p-=1-d;o.setXYZ(e,f,p,m)},v=(e,t,n,r,i,o)=>{let s=u.position.array,c=n*n+r*r||1,l=(i*a)**2;for(let i=0,a=0;a<s.length;i++,a+=3){let[u,d]=[s[a]-e,s[a+2]-t],f=Math.min(1,Math.max(0,-(u*n+d*r)/c)),[p,m]=[u+n*f,d+r*f],h=p*p+m*m;h<l&&o(i,Math.sqrt(h/l),p,m)}},y=e=>{let{position:n,side:s,below:l,foam:h,part:v,calm:y,rim:b,near:x,ripple:S,going:C,turned:w,lifted:T,slosh:E,dip:D,wake:O}=u,k=n.array,A=h.array,j=1-Math.exp(-e/a5),M=1-Math.exp(-e/s5),N=1-Math.exp(-e/c5),P=Math.exp(-e/u5),F=1-Math.exp(-e/wx),ee=Math.exp(-e/Ex),I=o*(xx+Math.max(0,f-n5)*Sx),te=Er.mapLinear(Math.min(Math.max(f,n5),m5),n5,m5,f5,p5);for(let e=0,t=0;e<A.length;e++,t+=3)S[e]=g(k[t],k[t+2]);for(let e=0,t=0;e<A.length;e++,t+=3){let n=0;for(let t=x.from[e];t<x.from[e+1];t++)n+=S[x.list[t]];let o=S[e]+(n/(x.from[e+1]-x.from[e])-S[e])*o5;T[e]+=(o*a-T[e])*j;let s=i(k[t]/a,k[t+2]/a),l=Math.min(1,r(k[t]/a,k[t+2]/a)+s),u=p(k[t],k[t+2])+(l>.01?l*m(k[t],k[t+2]):0);k[t+1]=u*(1-y[e])+T[e];let f=o/(I+E[e]*Cx+(o>0?Math.max(0,D[e]-c)*Tx:0));D[e]=Math.max(-o,D[e]*ee),E[e]+=(Math.abs(o)-E[e])*F;let h=f/(1+Math.abs(f));_(e,o,k[t],k[t+2],h>g5[0]);let g=Math.max(O[e],h)-A[e];if(O[e]*=P,g*C[e]<0){if(Math.abs(g)<h5||d-w[e]<te)continue;C[e]=-C[e],w[e]=d}A[e]+=g*(g>0?M:N)}let ne=A.length-b;for(let e=0;e<ne;e++)s.setY(e,k[(b+e)*3+1]);for(let e=0;e<ne/2;e++)s.setY(ne+e,l+k[(b+e*2)*3+1]);let re=t.roughness()-f;f+=re*(1-Math.exp(-e/(re>0?r5:i5)));for(let e of[n,s,h,v])e.needsUpdate=!0};return y(1),{mesh:s,heightAt:(e,t)=>u.read(e=>u.position.getY(e),e,t),wake(e,t,n,r,i){let{wake:o,asideX:s,asideZ:c}=u,l=.4+.6*i;v(e,t,n,r,l5*2,(e,t,n,r)=>{let i=l*Math.min(1,2-2*t);i<o[e]||(o[e]=i,s[e]=n/(d5*a),c[e]=r/(d5*a))}),this.pressed(e,t,n,r)},pressed(e,t,n=0,r=0){let{slosh:i,dip:a}=u;v(e,t,n,r,t5,(e,t)=>{i[e]*=t*t,a[e]*=t*t})},setCoarse(t){let r=t?e.sea.fewRings:e.sea.rings;if(r===u.rings)return;let i=n7(n,r,l);for(let e=0;e<i.lifted.length;e++){let[t,n]=[i.position.getX(e),i.position.getZ(e)];for(let r of[`lifted`,`slosh`,`dip`,`wake`,`asideX`,`asideZ`])i[r][e]=u.read(e=>u[r][e],t,n);i.foam.setX(e,u.read(e=>u.foam.getX(e),t,n))}s.remove(u.mesh),c6(u.mesh),u=i,s.add(u.mesh),y(0)},update(e,t){d=t,y(e)}}}(uW.ripples,aW,lW.gustAt,lW.puffAt);oW.scene.add(dW.mesh);var fW=function(n,r,{heightAt:i,flowAt:a,isOpen:o},s=1){let c=e.oceanRadius,l=t(s),[u,d]=[dy(r,0).x,dy(r,Math.PI/2).z],f=Math.round(e.foam.streaks*u*d/c**2),p=Array.from({length:f},()=>({x:0,z:0,vx:0,vz:0,path:new Float32Array(28),step:1,gone:0,age:0,stays:0,left:0,over:!0})),m=f*14*2,h=new ic,g=new ms(new Float32Array(m*3),3).setUsage(nr),_=new ms(new Float32Array(m*4).fill(1),4).setUsage(nr);h.setAttribute(`position`,g),h.setAttribute(`color`,_),h.setIndex(p.flatMap((e,t)=>Array.from({length:13},(e,n)=>(t*14+n)*2).flatMap(e=>[e,e+1,e+2,e+2,e+1,e+3])));let v=new sl(h,l4(new gc({color:`#f2fdff`,vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})));v.name=`foam`,v.frustumCulled=!1,n.add(v);let y=0,b=1,x=0,S=_.array;for(let e=3;e<S.length;e+=4)S[e]=0;let C=e=>{let[t,n]=[(l()*2-1)*u,(l()*2-1)*d];if(!o(t/c,n/c,b7))return!1;let r=a(t/c,n/c),i=Math.hypot(r.x,r.z);if(i<C7)return!1;Object.assign(e,{x:t,z:n,vx:r.x*c,vz:r.z*c,gone:0,age:0,left:1,over:!1}),e.stays=h7+l()*6,e.step=Math.min(m7,Math.max(p7,i*c*f7))/13;for(let r=0;r<14;r++){e.path[r*2]=t,e.path[r*2+1]=n;let{x:i,z:s}=a(t/c,n/c),l=Math.hypot(i,s);if(!l||!o(t/c,n/c,x7))return e.left=0,e.over=!0,!1;t-=i/l*e.step,n-=s/l*e.step}return!0},w=e=>{let t=a(e.x/c,e.z/c),[n,r]=[t.x*c,t.z*c];(!(n*(e.path[0]-e.path[4])+r*(e.path[1]-e.path[5])>0)||Math.hypot(t.x,t.z)<C7||!o(e.x/c,e.z/c,x7))&&(e.over=!0);for(let t=2;t<14&&!e.over;t+=2)e.over=!o(e.path[t*2]/c,e.path[t*2+1]/c,x7);e.vx=n,e.vz=r},T=(e,t)=>{let{path:n}=e;e.x+=e.vx*t,e.z+=e.vz*t,e.gone=Math.hypot(e.x-n[0],e.z-n[1]),e.gone<e.step||(n.copyWithin(2,0,n.length-2),n[0]=e.x,n[1]=e.z,e.gone=0)},E=g.array,D=(e,t)=>{let n=u7*y*e.left*Math.min(1,e.age/g7,Math.max(0,(e.stays-e.age)/_7)),{path:r}=e,a=1-e.gone/e.step,[o,s]=[e.x,e.z];for(let c=0;c<14;c++){let[l,u]=[Math.max(0,c-1)*2,c*2],[d,f]=c?[r[l]+(r[u]-r[l])*a,r[l+1]+(r[u+1]-r[l+1])*a]:[e.x,e.z],[p,m]=c?[o-d,s-f]:[e.vx,e.vz],h=Math.hypot(p,m)||1,g=Math.sin(Math.PI*c/13),[_,v]=[-m/h*d7*g,p/h*d7*g],y=i(d,f)+w7,b=(t+c)*2;E[b*3]=d+_,E[b*3+1]=y,E[b*3+2]=f+v,E[b*3+3]=d-_,E[b*3+4]=y,E[b*3+5]=f-v,S[b*4+3]=S[b*4+7]=n*Math.min(1,g*1.5),[o,s]=[d,f]}};for(let e of p)C(e)&&(e.age=l()*e.stays);return{show(e){b=+!!e},update(e){if(y=b>y?Math.min(1,y+e/y7):Math.max(b,y-e/y7),v.visible=y>0,!v.visible){for(let e of p)e.left=0;return}x++;let t=!1;p.forEach((n,r)=>{n.age+=e,n.left>0&&(r+x)%S7===0&&w(n),n.over&&(n.left=Math.max(0,n.left-e/v7)),(!n.left||n.age>=n.stays)&&!t&&(t=!0,C(n)),n.left>0&&T(n,e),D(n,r*14)}),g.needsUpdate=!0,_.needsUpdate=!0}}}(oW.scene,aW,{heightAt:dW.heightAt,flowAt:uW.flowAt,isOpen:uW.isOpen}),pW=function(t,n,r){let i=e.oceanRadius,a=e.toys.radius*i,o=n.map(e=>{let n=new Ta;n.name=e.kind;let r=function(e){let t=new Z;return e===`ball`?oN(t):e===`ring`?sN(t):cN(t),t.build()}(e.kind);e.kind===`ball`&&(r.position.y=dN);let a=function(e){let[t,n]=lN[e],r=new tf(.4,1,18);return r.rotateX(-Math.PI/2),new Z().add(r,`#a6e6f9`,{at:[0,.05,0],scale:[t,1,n]}).build()}(e.kind);return n.add(r,a),t.add(n),{toy:e,body:n,model:r,waterline:a,x:e.x*i,z:e.z*i,y:0,vy:0,up:new K(0,1,0)}}),s=new K(0,1,0),c=new K,l=new K,u=new ei,d=new ei;return{update(e){for(let t of o){let{toy:n,body:o,model:f}=t,[p,m]=[n.x*i,n.z*i],h=r(p,m);if(n.hop>0)t.y=h+Math.sin(n.hop*Math.PI)*uN,t.vy=-3.2,c.copy(s);else{t.vy+=((h-t.y)*fN-t.vy*pN)*e,t.y+=t.vy*e;let n=r(p+a,m)-r(p-a,m),i=r(p,m+a)-r(p,m-a);c.set(-n,2*a,-i).normalize()}if(t.waterline.visible=n.hop===0,t.up.lerp(c,1-Math.exp(-e/hN)).normalize(),o.position.set(p,t.y,m),u.setFromUnitVectors(s,t.up),n.kind===`ball`){let e=Math.hypot(p-t.x,m-t.z);e>1e-6&&(l.set((m-t.z)/e,0,(t.x-p)/e),f.quaternion.premultiply(d.setFromAxisAngle(l,e/a*mN))),o.quaternion.copy(u)}else o.quaternion.copy(u).multiply(d.setFromAxisAngle(s,n.turn));[t.x,t.z]=[p,m]}}}}(oW.scene,uW.toys,dW.heightAt),mW=function(n,r=e.seas.keyboard){let i=e.clouds,{count:a,widthLeast:o,widthMost:s,fromRim:c,side:l,back:u,fading:d}=f2(r),f=yy(r),p=t(n),m=(e,t)=>e+p()*(t-e),h=new Map,g=new Map,_=new Map,v=new Map,y={x:0,z:0,sinceTurn:1/0,shaking:0},b=[],[x,S]=[1/f.share(1,0),1/f.share(0,1)],C=S-c,w=e=>Math.max(0,c-f.room(e.x,e.z),Math.abs(e.x)-l,u-e.z),T=e=>{for(let t=0;t<4&&w(e)>0;t++)e=f.within(Math.max(-l,Math.min(l,e.x)),Math.max(u,e.z),c);return{x:e.x,z:e.z}},E=(e,t,n)=>b.every(r=>r===n||by(r,e)>=r.r+t+Cy*2),D=()=>{let e={x:0,z:0};do e={x:m(-l,l),z:m(u,C)};while(w(e)>0);return e};for(;b.length<a;){let t=m(o,s)/2/e.oceanRadius,n=D(),r=0;for(;!E(n,t)&&++r<d2;)n=D();r<d2?b.push({...n,r:t,water:1,raining:!1,wobble:0,fade:1}):b.length=0}for(let e of b)v.set(e,{x:0,z:0,byX:0,byZ:0,toX:0,toZ:0,left:0,held:0});let O=(e,t)=>{let n=Math.hypot(t.x,t.z);if(!n)return;let[r,i]=[t.x/n,t.z/n],a=D();for(;w(a)<d;)a.x-=r*x*.01,a.z-=i*S*.01;E(a,e.r,e)&&Object.assign(e,a)},k=()=>{for(let e=0;e<8;e++){for(let e=0;e<b.length;e++)for(let t=e+1;t<b.length;t++){let[n,r]=[b[e],b[t]];if(!n.fade||!r.fade)continue;let i=by(n,r),a=n.r+r.r+Cy-i;if(a<=0)continue;let[o,s]=i?[(r.x-n.x)/i,(r.z-n.z)/i]:[1,0];n.x-=o*a/2,n.z-=s*a/2,r.x+=o*a/2,r.z+=s*a/2}for(let e of b)e.fade>u2&&v.get(e).held>0&&Object.assign(e,T(e))}};return{clouds:b,update(e,t){let n=Math.min(e,Sy);y.sinceTurn+=n,y.shaking=Math.max(0,y.shaking-n/s2);for(let e of b){let r=t(e.x,e.z),a=w(e),o=e.raining||e.wobble>0,s=g.get(e)??1,c=o?Math.max(0,s-n/Ty):Math.min(1,s+n/Ty);g.set(e,c);let l=r.x*i.speed*e.r*x*c,u=r.z*i.speed*e.r*S*c,f=v.get(e);f.left-=n,f.held-=n,f.left<=0&&(f.toX*=Math.exp(-n/i2),f.toZ*=Math.exp(-n/i2));let p=1-Math.exp(-n/a2);f.byX+=(f.toX-f.byX)*p,f.byZ+=(f.toZ-f.byZ)*p;let m=f.left>0||Math.hypot(f.byX,f.byZ)>c2;if(f.held>0&&e.fade>0&&(m||!o)){l+=f.byX,u+=f.byZ;let t=T({x:e.x+l*n2,z:e.z+u*n2});l=(t.x-e.x)/n2,u=(t.z-e.z)/n2;let n=e.fade<1?d/l2/(Math.hypot(l,u)||1):1;l*=Math.min(1,n),u*=Math.min(1,n),_.delete(e)}else if(o){let t=_.get(e)??T(e);_.set(e,t);let n=by(e,t),r=Math.min(n/e2,Ey)*(1-c);n&&(l+=(t.x-e.x)/n*r,u+=(t.z-e.z)/n*r)}else _.delete(e);f.x+=(l-f.x)*(1-Math.exp(-n/t2)),f.z+=(u-f.z)*(1-Math.exp(-n/t2)),e.x+=f.x*n,e.z+=f.z*n;let y=w(e);e.fade===0&&y>=d&&y>=a&&O(e,t(0,0));let b=h.get(e);b?(b.left-=n,e.water-=b.rate*n,e.raining=b.left>0,e.raining||h.delete(e)):e.water=Math.min(1,e.water+(1-i.leftAfterRain)/i.refillSeconds*n),e.wobble=Math.max(0,e.wobble-n/wy)}k();for(let e of b)e.fade=Math.max(0,1-w(e)/d)},slide(t,n,r=1,a=null){let o=Math.hypot(t,n);if(!o)return;y.x*t+y.z*n<=0&&(y.shaking=Math.min(1,y.shaking+Math.max(0,1-y.sinceTurn/o2)),y.sinceTurn=0),Object.assign(y,{x:t,z:n});let s=1-.9*y.shaking;for(let c of b){let l=s*Math.min(i.slideMost,r*e.swipe.fullSpeed)*(c===a?1:a?i.slideAlong:i.slideAll),u=v.get(c);u.toX=t/o*l,u.toZ=n/o*l,u.left=r2,u.held=i.slideHeld}},rain(e,t=null){let n=t=>Math.min(...e.map(e=>by(t,e))),r=b.filter(e=>e.fade>.2&&n(e)<=e.r*i.generous),a=t??r.sort((e,t)=>n(e)-n(t))[0];return a?a.raining||a.water<i.enoughToRain?(a.wobble=1,{cloud:a,answer:`wobbled`}):(a.raining=!0,t||_.set(a,T(e.reduce((e,t)=>by(a,t)<by(a,e)?t:e))),h.set(a,{left:i.rainSeconds,rate:(a.water-i.leftAfterRain)/i.rainSeconds}),{cloud:a,answer:`rained`}):null}}}(Math.floor(Math.random()*2**32),aW),hW=function(t,n,r,i){let a=e.oceanRadius,{up:o}=f2(i),s=n.map((e,n)=>{let r=new Ta;r.name=`cloud`;let i=mb(n),a=new sl(i.puffs,T8);a.name=`outline`;let o=new _i(0,0,0,1),s=E8({value:o}),c=new sl(i.whole,s);return c.name=`puffs`,r.add(a,c),t.add(r),{cloud:e,number:n,body:r,outline:a,puffs:c,paint:s,hole:o,clear:1,stays:0,wobble:0,squeeze:0,answers:!1,covers:new _i,next:new _i,holds:0,lift:0,rained:1/0,through:[],left:1/0}}),c=Sb(t,E8({value:new _i(0,0,0,1)})),l=0,[u,d,f,p]=Array.from({length:4},()=>new K),m=new _m,h=new G,g=(e,t,n,i)=>{p.copy(e.position).sub(r.position);let a=p.dot(f);return a>i?!1:(p.addScaledVector(f,-a),u.setFromMatrixColumn(r.matrixWorld,0),d.setFromMatrixColumn(r.matrixWorld,1),Math.hypot(p.dot(u)/(t+n),p.dot(d)/(t*l8+n))<1)},_=(e,t)=>{let{hole:n,covers:i,next:a,body:o}=e;e.holds-=t,(!n.z||e.holds<=0&&!i.equals(a))&&(i.copy(a),e.holds=s8);let s=i.w*o.scale.x;p.set(i.x,i.y,i.z).applyMatrix4(r.matrixWorldInverse);let[c,l]=[p.x/-p.z,p.y/-p.z];if(n.z){let[e,i]=[c-n.x,l-n.y],a=Math.min(1,o8*t/o.position.distanceTo(r.position)/(Math.hypot(e,i)||1));n.x+=e*a,n.y+=i*a,n.w+=(s-n.w)*(1-Math.exp(-t/i8))}else n.set(c,l,0,s);n.z=Math.min(1,n.z+t/t8)},v=(e,t)=>{let{x:n,y:r,z:i}=e.body.position,a=e.body.scale.x;e.through=t.map((t,o)=>{let s=e.through[o];return Math.hypot((t.x-n)/a,(t.y-r)/(a*y8),(t.z-i)/(a*v8))<(s?1:b8)?{x:t.x,y:t.y,z:t.z}:(s&&e.paint.opacity>C8&&(c.leave(s.x,s.y,s.z,t.x-s.x,t.z-s.z),e.left=0),null)})},y=(e,t,n)=>{let[i,a]=[0,n8].map(i=>p.set(e,o+i+n*u8,t).project(r).y);return n8*Math.min(1,Math.max(0,(r8-i)/(a-i)))};return{reveal(e,t,n,i=1){f.set(e,t,n).sub(r.position);let o=f.length();f.divideScalar(o);for(let r of s)g(r.body,r.cloud.r*a,c8,o)&&(r.stays=Tb,r.next.set(e,t,n,i))},touched(e,t){return m.setFromCamera(h.set(e,t),r),f.copy(m.ray.direction),s.find(e=>e.cloud.fade>.2&&g(e.body,e.body.scale.x,0,1/0))?.cloud??null},heightOf:e=>s[e].body.position.y,update(e,t=[]){l+=e;let n=1-Math.exp(-e/h8);for(let r of s){let{cloud:i,body:c,paint:u}=r,d=r.stays>0;i.raining||i.wobble>0?r.answers=!0:!d&&!r.hole.z&&(r.answers=!1);let[f,p]=[.8*e/wb,.8*e/(r.answers?wb*2:Eb)];r.clear=d&&!r.answers?Math.max(Cb,r.clear-f):Math.min(1,r.clear+p),d&&r.answers?_(r,e):r.hole.z=Math.max(0,r.hole.z-e/Eb),r.stays-=e,u.opacity=i.fade*r.clear,c.visible=u.opacity>0,r.wobble+=(i.wobble-r.wobble)*n,r.squeeze+=(Number(i.raining)-r.squeeze)*n,r.rained=i.raining?Number.isFinite(r.rained)?r.rained+e:0:1/0;let m=r.rained<_8?Math.sin(r.rained/_8*Math.PI)**2*g8:0;r.left+=e;let h=r.left<S8?Math.sin(r.left/S8*Math.PI)**2*x8:0,g=Math.sin(l*Math.PI*2*m8)*r.wobble,b=Math.sin(l*p8+r.number*2),x=i.r*a*(d8+.44999999999999996*i.water),S=d&&r.answers?y(i.x*a,i.z*a,x):0;r.lift+=(S-r.lift)*(1-Math.exp(-e/(S>r.lift?i8:a8))),c.position.set(i.x*a,o+b*f8+r.lift,i.z*a),c.rotation.z=g*.05,c.scale.set(x*(1+.06*g+.05*r.squeeze+.3*m+.4*h),x*(1-.1*g-.14*r.squeeze-m-h+.02*b),x*(1+.06*g));let C=w8;for(let e of s)e.cloud.z<i.z&&(C+=2);r.outline.renderOrder=C,r.puffs.renderOrder=C+1,c4(r.number,c.position.x,c.position.z,x,i.fade),v(r,t)}c.update(e)}}}(oW.scene,mW.clouds,oW.camera,aW),gW=function(t,n,{heightAt:r,heightOf:i,drip:a}){let o=e.oceanRadius,s=new hf({color:`#5fb8ea`,emissive:`#6cc4f2`,emissiveIntensity:.6,flatShading:!0,roughness:1}),c=new yl(iS(),s,n.length*eS);c.name=`rain`,c.frustumCulled=!1,c.visible=!1,t.add(c);let l=[],u=n.map(({x:e,z:t})=>({due:C9,count:0,x:e,z:t,dx:0,dz:0})),d=new wa,f=(e,t)=>{let r=n[e],a=t*nS%1*2-1,s=(t*rS%1*2-1)*Math.sqrt(1-a**2),[c,u]=[r.x+a*r.r*w9,r.z+s*r.r*w9];l.push({from:e,x:c*o,z:u*o,up:i(e),size:r.r*o*E9,age:0,landed:!1,onLand:!1})};return{update(e){n.forEach((t,n)=>{let r=u[n],i=Math.hypot(t.x-r.x,t.z-r.z)<tS;if(r.dx=i?(t.x-r.x)*o:0,r.dz=i?(t.z-r.z)*o:0,r.x=t.x,r.z=t.z,!t.raining)r.due=C9;else for(r.due-=e;r.due<=0;)r.due+=1/b9,f(n,r.count++)}),l.length?(l=l.filter(t=>(t.age+=e,!t.landed||t.age<S9)),l.forEach((e,t)=>{e.landed||(e.x+=u[e.from].dx,e.z+=u[e.from].dz);let n=e.onLand?$:r(e.x,e.z),i=e.up-T9-e.age*x9;if(!e.landed&&i<=n+e.size&&(e.landed=!0,e.onLand=!a(e.x/o,e.z/o),e.age=0),e.landed){let t=e.age/S9;d.position.set(e.x,n+.05,e.z),d.scale.set(e.size*(1+t),e.size*(1-t)*.6,e.size*(1+t))}else d.position.set(e.x,i,e.z),d.scale.setScalar(e.size*Math.min(1,.3+e.age*6));d.updateMatrix(),c.setMatrixAt(t,d.matrix)}),c.count=l.length,c.visible=c.count>0,c.instanceMatrix.needsUpdate=!0):c.visible=!1}}}(oW.scene,mW.clouds,{heightAt:dW.heightAt,heightOf:hW.heightOf,drip:uW.drip}),_W=function(t,n,r){let{stays:i,every:a}=e.rainbow,o=new hf({vertexColors:!0,flatShading:!0,roughness:1,transparent:!0,depthWrite:!1}),s=new sl(uS(),o);s.name=`rainbow`,s.visible=!1,t.add(s);let c=dy(r,-Math.PI/2),[l,u]=[new K,new K],d=1/0,f=!1,p=0,[m,h,g]=[0,0,1],_=e=>lS.every(({x:t,y:i})=>(l.set(t*g,h+(i-e)*g,-m).applyMatrix4(n.matrixWorld),yS.origin.copy(n.position),yS.direction.copy(l).sub(n.position).normalize(),yS.intersectPlane(bS,u)!==null&&my(r,u)>0)),v=()=>{p=n.aspect,l.set(0,0,c.z).applyMatrix4(n.matrixWorldInverse),m=hS-l.z;let e=Math.tan(Er.degToRad(n.fov/2))*m,t=l.y/-l.z*m,r=e*gS;g=Math.min((r-t)*vS,e*n.aspect*_S)/.97;do g*=.97,h=Math.min(r-g,t);while(g>e*.1&&!(_(0)&&_(mS)))};return{update(e,t){d+=e,f&&!t&&d>=a&&(d=0),f=t;let r=dS+i+fS-d;if(s.visible=r>0,!s.visible)return;let c=Math.min(1,d/dS);o.opacity=pS*Math.min(c,r/fS,1),p!==n.aspect&&v(),s.position.set(0,h-g*mS*(1-c)**2,-m).applyMatrix4(n.matrixWorld),s.quaternion.setFromRotationMatrix(n.matrixWorld),s.scale.setScalar(g)}}}(oW.scene,oW.camera,aW),vW=function(t,n,r){let i=e.oceanRadius,{up:a}=f2(r),o=Array.from({length:gM},()=>({x:0,z:0,dx:1,dz:0,strength:0,bend:0,age:1/0})),s=new ic,c=new ms(new Float32Array(1152).fill(a),3).setUsage(nr),l=new ms(new Float32Array(1536).fill(1),4).setUsage(nr);s.setAttribute(`position`,c),s.setAttribute(`color`,l),s.setIndex(o.flatMap((e,t)=>Array.from({length:15},(e,n)=>(t*eN+n)*2).flatMap(e=>[e,e+1,e+2,e+2,e+1,e+3])));let u=new sl(s,new gc({color:`#ffffff`,vertexColors:!0,transparent:!0,depthWrite:!1,side:2}));u.name=`streaks`,u.frustumCulled=!1,u.visible=!1,u.renderOrder=tN,t.add(u);let d=c.array,f=l.array;for(let e=3;e<f.length;e+=4)f[e]=0;let p=1/0,m=0,h=new cc(new K(0,1,0),-a),[g,_,v]=Array.from({length:3},()=>new K),y=new hc,b=(e,t)=>{let n=xM*e.strength*Math.max(0,Math.min(1,e.age/yM,(vM-e.age)/bM)),r=wM*(1-(1-Math.min(1,Math.max(0,e.age/vM)))**2-.5);for(let i=0;i<eN;i++){let a=i/15,o=r+(.5-a)*CM,s=o/EM*Math.PI*2+e.bend,c=Math.sin(s)*TM,l=Math.sin(Math.PI*a),u=(t+i)*2;for(let t of[0,1]){let r=c+(t?-.11:SM)*l;d[(u+t)*3]=e.x+e.dx*o-e.dz*r,d[(u+t)*3+2]=e.z+e.dz*o+e.dx*r,f[(u+t)*4+3]=n*l}}};return{blow(e,t,r,a,s,c){let l=Math.hypot(r,a);if(!(!l||p<_M)&&(c===`sky`?(g.setFromMatrixColumn(n.matrixWorld,0),_.setFromMatrixColumn(n.matrixWorld,1),v.copy(g).multiplyScalar(e*i).addScaledVector(_,-t*i)):v.set(e*i,0,t*i),y.origin.copy(n.position),y.direction.copy(v).sub(n.position).normalize(),y.intersectPlane(h,v))){p=0;for(let e=0;e<mM;e++){let t=o.find(e=>e.age>=vM);if(!t)return;let n=(e-1)*hM,[i,c]=[r/l,a/l],u=e===1?.5:-.3;Object.assign(t,{x:v.x-c*n+i*u,z:v.z+i*n+c*u,dx:i,dz:c,strength:.4+.6*Math.min(1,s),bend:m++*2.4,age:-.09*e})}}},update(e){p+=e;let t=u.visible;u.visible=o.some(e=>e.age<vM),(u.visible||t)&&(o.forEach((t,n)=>{t.age>=vM||(t.age+=e,b(t,n*eN))}),c.needsUpdate=!0,l.needsUpdate=!0)}}}(oW.scene,oW.camera,aW),yW=function(t,n=[],r=e.seas.keyboard){let i=new Map,a=new Map,o=new Map,s=e=>e?.joins.flatMap(e=>a.get(e)??[])??[],c=e=>s(o.get(e.land??-1)).filter(({join:t})=>t?.a.id===e.id||t?.b.id===e.id),l=null,u=(e,t,n,i)=>Math.max(1,py(r,e,i.map(e=>({x:e.x*n,y:t+e.y*n,z:e.z*n})))),d=(n,r,i,a,o,s)=>{let[c,l]=[_j(r),vj(r.root)],d=new Ta;return d.name=n,d.position.set(i.x*e.spotSpread,a,i.z*e.spotSpread),d.add(r.root),t.add(d),{holder:d,model:r,size:o,box:c,widest:u(d.position,a,o,l),shade:e4(r.root,d.position,o),sinceShade:-e.popSeconds,oldShade:[],phase:s,move:{since:0,from:pj,overshoot:ej,beat:null,sinceBeat:1/0,again:!1,hit:null,idle:1,sinceCheer:1/0},perk:0,perked:0,share:1,joining:null,spot:null,onIsland:!1,work:null,residents:yj(r),sinceRise:0,rising:[],before:null,sinceCross:1/0,back:!1,join:null,shores:[]}},f=({holder:e,model:n})=>{t.remove(e),c6(n.root)},p=({sinceShade:e})=>Math.min(1,Math.max(0,e/uj)),m=e=>[[e.shade,p(e)],...e.oldShade.map(([t,n])=>[t,n*(1-p(e))])],h=(e,t)=>{e.sinceShade>=uj||(e.sinceShade+=t,e.sinceShade<=0||(r4(...m(e)),e.sinceShade>=uj&&(e.oldShade=[])))},g=e=>{let t=i.get(e.id),n=t??d(`spot-${e.id}`,wD(e),e,e.id*dj,e.size,e.id);if(n.shores=[xA(e)],n.spot=e,i.set(e.id,n),!t){x(n.move,pj);return}let r=wD(e),a=_j(r);n.widest=u(n.holder.position,n.holder.position.y,n.size,vj(r.root)),x(n.move,S(n,a)),n.holder.remove(n.model.root),c6(n.model.root),n.oldShade=m(n),n.shade=e4(r.root,n.holder.position,n.size),n.sinceShade=0,n.model=r,n.box=a,n.holder.add(r.root),n.residents=yj(r)},_=()=>[...i.values(),...a.values()],v=()=>_().flatMap(e=>e.before?[e,e.before.view]:[e]),y=t=>t.since<e.popSeconds,b=e=>!y(e)&&e.beat!==`bob`,x=(e,t,n=O(e))=>{e.overshoot=n||t!==pj&&!b(e)?0:ej,e.since=0,e.from=t},S=(e,t=e?.box)=>{if(!e||!t||b(e.move))return mj;let{holder:n,size:r,box:i}=e,{x:a,y:o}=n.scale;return{tall:o/r*(i.tall/t.tall),wide:a/r*(i.wide/t.wide)}},C=({spot:e,join:t},{id:n})=>e?e.id===n:t?.a.id===n||t?.b.id===n,w=e=>v().filter(t=>t.move===e),T=e=>!e.onIsland||!e.move.hit||C(e,e.move.hit)?1:aj,E=(e,t,n=0)=>{e.beat=t,e.sinceBeat=-n,e.again=!1;for(let t of w(e)){for(let e of t.residents)e.late=0;t.share=T(t)}},D=e=>_().filter(({move:t})=>!e.includes(t)&&(t.beat&&t.beat!==`hop`||y(t))).length,O=(...t)=>D(t)>=e.bounce.crowd,k=(t,n=[t])=>D(n)>=e.bounce.cheers||t.since>0&&y(t)?`bob`:`cheer`,A=(t,n,r=0)=>{let i=[...new Set(t.map(e=>e.joining??e.move))],a=[...i,...t.map(e=>e.move)],o=O(...a),s=t.some(e=>e.rising.length||e.work);for(let c of i)if(c.sinceCheer=-r,c.hit=n,!r&&!o&&!s&&b(c)&&c.beat!==`cheer`&&x(c,mj,!1),c.beat){c.again=!0;for(let r of t)(r.joining??r.move)===c&&(!r.onIsland||C(r,n))&&(r.perk=Math.min(ij,r.perk+e.bounce.perk))}else E(c,k(c,a),r)},j=(e,t)=>{if(e.sinceBeat+=t,!e.beat)return;let n=e.sinceBeat-yw[e.beat].seconds-Math.max(0,...w(e).flatMap(e=>e.residents.map(e=>e.late)));n<0||E(e,e.again?e.beat===`hop`?k(e):`bob`:null,-n)},M=e=>{let{joining:t,move:n}=e;!t||n.beat||y(n)||y(t)||t.beat&&t.sinceBeat>.034||(t.idle=Math.min(t.idle,n.idle),e.move=t,e.joining=null,e.onIsland=!0,e.share=T(e))},N=t=>{for(let n of[i.get(t.id)??c(t)].flat()){let t=n.joining??n.move;n.model.cross||t.beat||t.sinceBeat<e.bounce.neighbourRest||O(t)||(t.hit=null,E(t,`hop`))}},P=(e,t,n=0)=>{let r=s(e).filter(e=>e.model.cross&&e.join);if(!r.length)return;let i=({join:e})=>Math.min(bj(t,e.a),bj(t,e.b)),a=r.reduce((e,t)=>i(t)<i(e)?t:e);a.sinceCross<0||cE(a.sinceCross)!==null||(a.sinceCross=-n,a.back=bj(t,a.join.b)<bj(t,a.join.a))},F=e=>[...e.spots.flatMap(e=>i.get(e.id)??[]),...s(e)],ee=({model:e,holder:t,size:n},r)=>{e.root.updateMatrixWorld(!0);let i=new Si().makeScale(n,n,n).setPosition(t.position),a=new Set(e.residents),o=s=>{if(!(a.has(s)||s===e.crosser)){if(s instanceof sl){let a=new Si().copy(e.root.matrixWorld).invert().multiply(s.matrixWorld),o=wO(s.geometry,r,i.clone().multiply(a),t.position.y+($-.01)*n);o&&(s.geometry.dispose(),s.geometry=o)}s.children.forEach(o)}};o(e.root)},I=(t,i,s)=>{let{size:c,middle:l,from:u,joins:f,room:p}=CA(i,n,r),m=({x:t,z:n})=>u({x:t/e.spotSpread,z:n/e.spotSpread}),h=F(t),{shore:g}=TA(i,n,r),v=hO(g),y={root:new Ta().add(v),residents:[],voice:null,replaces:!1},x=d(`join-${a.size}`,y,l,-.02-a.size*dj,c,s.id);Object.assign(x,{join:i,onIsland:!0,shores:EA(i,n,r)}),x.move.since=1/0,a.set(i,x),o.set(t.id,t);let S=u(s),{move:C}=x;C.hit=s,E(C,O(C,...h.map(e=>e.move))||h.some(e=>!b(e.move))?`bob`:`cheer`),C.sinceCheer=0;for(let e of h){if(e.work=null,e.model.cross||(e.joining=C,M(e),e.move!==C))continue;let t=m(e.holder.position);for(let n of e.residents){let{x:r,z:i}=n.body.position;n.late=bO({x:t.x+r*e.size/c,z:t.z+i*e.size/c},S)}}P(t,s,lj);let w=({holder:e})=>e.position.y-x.holder.position.y,T=(e,t)=>{let n=m(e.holder.position),r=e.size/c;return t.map(t=>new K(n.x+t.x*r,t.y*r+w(e),n.z+t.z*r))},D=SO(v,S),k=xO(g,S);D(0),x.model.update=e=>{x.sinceRise>=k||(x.sinceRise+=e,D(x.sinceRise))},x.work=(function*(){let a=h.flatMap(e=>(e.model.streams??[]).map(t=>({v:e,own:t,now:{...t,path:T(e,t.path),halves:t.halves.map(t=>t*e.size/c),lake:t.lake*e.size/c}}))),o=n.filter(e=>!t.spots.includes(e)).map(e=>({...u(e),r:t9(4)*e.size/c})),s={shore:g,standing:h.map(e=>({...m(e.holder.position),model:e.model.root,size:e.size/c})),old:h.filter(e=>!e.model.cross).flatMap(e=>e.shores.map(t=>({...m(t),r:t.r/c,lift:e.join?.kind===`island`?0:w(e)}))),arches:f.filter(e=>e.kind===`link`).flatMap(e=>{let t=SA(e,n,r),{water:i,middle:a,half:o}=hE(t.span,t.others,t.room),[s,l]=[t.size/c,u(t.middle)];return i?[{middle:{x:l.x+a.x*s,z:l.z+a.z*s},half:{x:o.x*s,z:o.z*s}}]:[]}),springs:h.flatMap((e,t)=>e.spot?.character===`wild`?[{on:t,path:T(e,_D(e.spot.variant))}]:[]),streams:a.map(({now:e})=>e),places:o,others:[...o,..._().filter(e=>e!==x&&!h.includes(e)).flatMap(e=>e.shores.map(e=>({...m(e),r:e.r/c})))],room:p,seed:i.a.variant};do yield;while(x.sinceRise<k||h.some(e=>e.rising.length));let{chart:l,plans:d}=yield*dA(s);yield;for(let e of h){let t=e.join?.kind===`island`&&e.model.root.getObjectByName(`ground`);t&&c6(t.removeFromParent()),ee(e,e=>_9(fO(g,m(e)))*c+x.holder.position.y),yield}let v=d.map(e=>mA(s,e));for(let{v:e,own:t,now:n}of a)d.some(({old:e})=>e===n)&&(e.model.streams=e.model.streams?.filter(e=>e!==t),c6(t.drawn.removeFromParent()));for(let{stream:e}of v)y.root.add(e.drawn);y.streams=v.filter((e,t)=>d[t].course).map(e=>e.stream),y.update=e=>v.forEach(t=>t.update(e)),yield;let b=yA(s,l,[...s.streams,...v.map(e=>e.stream)]);if(!b)return;x.shade=e4(b,x.holder.position,c),x.sinceShade=-e.popSeconds,y.root.add(b);let S=0,C=t=>{S+=t,b.scale.y=tj(Math.min(S,e.popSeconds),0)};C(0),y.update=t=>{v.forEach(e=>e.update(t)),S<e.popSeconds&&C(t)}})()},te=(t,s,l)=>{let{a:p,b:h}=s,{size:g,middle:_,span:v,others:y,room:x}=SA(s,n,r),C=ED(s,v,y,x),w=d(`join-${a.size}`,C,_,-.02-a.size*dj,g,p.id);w.move.since=1/0,w.join=s,w.shores=EA(s,n,r),a.set(s,w),o.set(t.id,t);let T=({x:e,z:t})=>{let n=(e*v.x+t*v.z)/(v.x**2+v.z**2);return Math.min(1,Math.max(-1,l===h?-n:n))},D=t=>Math.max(0,(T(t.position)+sj)/1.55)*e.joinSpreadSeconds,k=[l,l===p?h:p].map(e=>i.get(e.id)),[j,M]=k.map(e=>S(e));w.rising=C.root.children.filter(e=>e!==C.crosser).map(e=>{let t=T(e.position),n=!C.replaces||Math.abs(t)<=sj?pj:t<0?j:M,r=e.position.y>0,{x:i,y:a,z:o}=e.position,s=w.holder.position,c=u({x:s.x+i*g,z:s.z+o*g},s.y+a*g,g,vj(e));return{piece:e,size:e.scale.x,from:n,widest:c,stands:r,far:n!==pj&&t>0,late:D(e)+(r&&n===pj?cj:0)}});let N=Math.min(...w.rising.flatMap(e=>e.far?e.late:[])),ee=!O(w.move)&&k.every(e=>!e||b(e.move));E(w.move,ee?`cheer`:`bob`,oj),w.move.sinceCheer=-.2;for(let e of w.residents)e.late=D(e.body);for(let e of[p,h]){let t=i.get(e.id);t&&C.replaces&&(w.oldShade.push(...m(t)),t.sinceShade=1/0,e!==l&&N<1/0?w.before={view:t,until:N}:f(t),i.delete(e.id))}let I=i.get(l.id)??c(l).find(e=>e!==w&&!e.model.cross);I&&A([I],l);for(let n of F(t))n!==w&&n!==I&&!n.model.cross&&A([n],l,e.joinSpreadSeconds);ne(w),P(t,l,lj)},ne=e=>{e.before&&e.sinceRise>=e.before.until&&(f(e.before.view),e.before=null);for(let{piece:t,size:n,from:r,widest:i,late:a,far:o,stands:s}of e.rising){let c=e.sinceRise-a;if(t.visible=c>=0||r!==pj&&!(o&&e.before),s&&r===pj)t.scale.setScalar(n*tj(c));else{let{tall:e,wide:a}=hj(r,c);gj(t,n,{tall:e,wide:Math.min(i,Math.max(1,a))})}}e.sinceRise>lj&&(e.rising=[])};return{standing:()=>v().map(e=>e.holder),shores:()=>l??=_().flatMap(e=>e.shores),leavingFrom(t){let n=c(t).find(e=>e.model.runway);if(!n)return{x:t.x*e.spotSpread,z:t.z*e.spotSpread};let{x:r,z:i}=n.model.runway;return{x:n.holder.position.x+r*n.size,z:n.holder.position.z+i*n.size}},react(e){let{spot:t}=e;if(e.kind!==`cheered`&&(l=null),e.kind===`grew`&&g(t),e.kind===`joined`&&(e.join.kind===`island`?I:te)(e.land,e.join,t),e.kind===`cheered`){let n=i.get(t.id),r=e.land?F(e.land):n?[n]:[];A(r.filter(e=>!e.model.cross),t),e.land&&P(e.land,t),e.beside.forEach(N)}return(i.get(t.id)??c(t)[0])?.model.voice??null},update(t,n,r){let i=v();for(let e of new Set(i.map(e=>e.move))){e.since+=t,e.sinceCheer+=t,j(e,t);let n=e.beat!==null&&e.sinceBeat>=0;e.idle=Math.min(1,Math.max(0,e.idle+(n?-1:1)*t/nj))}for(let a of i){a.joining&&M(a);let{move:i}=a,o=hj(i.from,i.since,i.overshoot),s=fj(i.beat===`bob`?vw(i.sinceBeat):1),c=a.rising.length?1:a.widest;if(gj(a.holder,a.size,{tall:o.tall*s.tall,wide:a.onIsland?1:Math.min(c,o.wide*s.wide)}),r&&a.model.feel){let{x:t,z:n}=r(a.holder.position.x/e.oceanRadius,a.holder.position.z/e.oceanRadius);a.model.feel(Math.hypot(t,n))}a.model.update?.(t,i.sinceCheer),h(a,t),a.sinceCross+=t;let l=cE(a.sinceCross);a.model.cross?.(l!==null&&a.back?1-l:l),a.rising.length&&(a.sinceRise+=t,ne(a));for(let e=0;a.work&&e<Math.ceil(t*60-.01);e++)a.work.next().done&&(a.work=null);let u=!a.rising.length;a.perk=u?Math.max(0,a.perk-ij*t/e.bounce.perkSeconds):0,a.perked+=(a.perk-a.perked)*(1-Math.exp(-t*rj)),a.residents.forEach(({body:e,y:t,turn:r,size:o,late:s},c)=>{let l=mw(n,a.phase+c*.7),d=i.beat&&yw[i.beat].pose(i.sinceBeat-s);e.position.y=t+l.y*i.idle+(d?.y??0)*a.share,e.rotation.y=r+l.turn*i.idle,u&&e.scale.setScalar(o*(1+a.perked))})}}}}(oW.scene,cW.spots,aW),bW=function(t){let n=new Float32Array(800),r=new Float32Array(800),i=0,a=(e,t,i,a)=>{r[e]+=((t-n[e])*t3-r[e]*n3)*a,r[e+1]+=((i-n[e+1])*t3-r[e+1]*n3)*a;let o=Math.min(1,r3/(Math.sqrt(r[e]*r[e]+r[e+1]*r[e+1])||1));for(let t=e;t<e+2;t++)r[t]*=o,n[t]+=r[t]*a,c3[t]=Cm.toHalfFloat(n[t])};return{leanAt(e,t){let[r,i]=[u3(e),u3(t)],[a,o]=[Math.floor(r),Math.floor(i)],s=e=>{let t=t=>n[(t*T4+a)*2+e]*(a+1-r)+n[(t*T4+a+1)*2+e]*(r-a);return t(o)*(o+1-i)+t(o+1)*(i-o)};return{x:s(0),z:s(1)}},update(r){let o=Math.min(r,e3);i+=o;for(let r=0;r<n.length;r+=2){let n=l3(r/2%T4),s=l3(Math.floor(r/2/T4)),c=t(n/e.oceanRadius,s/e.oceanRadius),l=i3*Math.sin(i*o3[0].speed+n*o3[0].x+s*o3[0].z),u=i3*Math.sin(i*o3[1].speed+n*o3[1].x+s*o3[1].z),d=Math.sqrt(c.x*c.x+c.z*c.z),f=d3(d)/(d||1)+l+u,p=(l-u)*a3;a(r,c.x*f-c.z*p,c.z*f+c.x*p,o)}s3.needsUpdate=!0}}}(lW.at),xW=function(t,n){let{dropsEvery:r,ringRoom:i,ringEvery:a,drops:o,fewDrops:s,dabSpeed:c}=e.splashes,l=l7(new rf(1,.055,6,36).rotateX(Math.PI/2),n),u=l7(r6(.16),n*o);for(let e of[l,u])e.count=0,e.frustumCulled=!1,t.add(e);let d=[],f=[],p=[],m=0,h=new wa,[g,_,v]=[new J(`#ffffff`),new J(yx),new J];l.setColorAt(0,g);let y=()=>{f.forEach((e,t)=>{let n=1-(e.age/o7)**3,r=e.r+e.age*s7;h.position.set(e.x,c7*n,e.z),h.scale.set(r,n,r),h.updateMatrix(),l.setMatrixAt(t,h.matrix),l.setColorAt(t,v.lerpColors(g,_,e.age/o7))}),l.count=f.length,l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0},b=()=>{let e=0;for(let t of d){let n=1-t.age/i7;for(let r=0;r<t.drops;r++){let i=t.turn+r/t.drops*t.arc,a=t.from+t.age*(1.5+r%3*.5)*t.speed,o=(4.2+r%4*.7)*t.speed;h.position.set(t.x+Math.cos(i)*a,.2+o*t.age-a7*t.age**2/2,t.z+Math.sin(i)*a),h.scale.setScalar(n),h.updateMatrix(),u.setMatrixAt(e++,h.matrix)}}u.count=e,u.instanceMatrix.needsUpdate=!0},x=e=>{d.length>=n&&d.shift(),d.push({...e,age:0})},S=(e,t,n=.3)=>x({x:e,z:t,turn:.9+.4*Math.sin(m++*2.4),drops:s,arc:2.8,from:n,speed:c});return{splash(e,t){d.some(n=>n.x===e&&n.z===t&&n.age>0&&n.age<r)||x({x:e,z:t,turn:e+t,drops:d.length?s:o,arc:Math.PI*2,from:.9,speed:1})},dab:S,ring(e,t,r=.3,a=!1){if(p.some(n=>Math.hypot(n.x-e,n.z-t)<i)){a&&S(e,t,r);return}f.length>=n&&f.shift();let o={x:e,z:t,r,age:0};f.push(o),p.push(o)},update(e){if(p.length||l.count){for(let t of p)t.age+=e;p=p.filter(e=>e.age<a),f=f.filter(e=>e.age<o7),y()}if(d.length||u.count){for(let t of d)t.age+=e;d=d.filter(e=>e.age<i7),b()}},activeCount:()=>d.length+f.length}}(oW.scene,e.maxEffects),SW=function(t,{sea:n,heightAt:r=()=>0,windAt:i=()=>({x:0,z:0}),clock:a=()=>performance.now(),toysGiveWay:o=()=>!0,heard:s=()=>{},limit:c=e.visitors}={}){let l=n&&n.wide!==n.deep?TB(n):wB,u={birds:e.visitorSeconds.birds,plane:e.visitorSeconds.plane,flock:e.flockSeconds},d={birds:xI(c.most),boat:lF(c.most),plane:mL(c.most),ducks:wF(c.most),flock:TI(l.many)},f=Object.values(d).flatMap(e=>e.parts);t.add(...f);let p=[],m=1/0,h=!1,g=[],_=[],v={land:[],reach:1},y=1/0,b=null;for(let e of Object.values(EF))rB(e,{x:0,z:0},1,1,[{x:0,z:0,r:1.5}]);let x={birds:-1,boat:-1,plane:-1,ducks:-1,flock:-1},S=e=>e.route(Math.min(1,e.age/e.seconds)),C=e=>EF[e.kind].bodies.map(({behind:t})=>e.route(yN((e.age-t)/e.seconds,0,1))),w=e=>[...p,...g].filter(t=>t.kind===e).length,T=()=>m<c.restSeconds,E=()=>T()||p.length+g.length+ +!!b>=c.most,D=e=>p.filter(vB).filter(t=>t!==e).map(bB),O=(e,t)=>{let n=e=>{let{x:n,z:r}=S(e);return Math.hypot(n-t.x,r-t.z)},r=p.filter(t=>t.kind===e),i=r.length?r:p.filter(t=>vB(t)===_B(e)),a=(i.length?i:p).filter(e=>e.sinceAnswer>mB);if(!a.length)return;let o=a.reduce((e,t)=>n(t)<n(e)?t:e);o.sinceAnswer=0,s(o.kind===`flock`?`birds`:o.kind)},k=e=>{let t=p.filter(t=>t.kind===e).map(e=>e.look),n=Array.from({length:gB[e]},(t,n)=>(x[e]+1+n)%gB[e]);return x[e]=n.find(e=>!t.includes(e))??n[0]},A=(e,t)=>{let n=_B(e)?EF[e].bodies.map(sI):[];p.push({kind:e,...t,sincePlanned:0,look:k(e),age:0,clock:0,sinceAnswer:1/0,floats:n,rides:n.map(e=>e.ride)}),s(e)},j=(e,t,n,r)=>{if(b&&e!==`flock`)return!1;let i=p.filter(e=>!vB(e)).map(e=>({...e,behind:d[e.kind].behind})),a=u[e],o=l[e](t,n,r).find(t=>SL({...t,seconds:a,age:0,behind:d[e].behind},i));return o&&A(e,{...o,seconds:a,timetable:null}),!!o},M=t=>y<e.visitorWaits.calm&&t<e.visitorWaits.most,N=()=>{let[e]=g;if(!e||M(e.since))return;let{kind:t,from:r,size:i,reach:o,land:s}=e;if(!_B(t)){g.shift(),j(t,r,i,o)||O(t,r);return}e.search??=nB(EF[t],r,i,o,s,D,n);let c=a()+yB;do{let{done:n,value:a}=e.search.next();if(n){g.shift(),a&&F(t,a)?A(t,a):l.instead&&j(`birds`,r,i,o)||O(t,r);return}}while(a()<c)},P=(e=0)=>p.filter(vB).flatMap(t=>SB(t,e)),F=(e,t)=>!l.instead||o(n=>[...P(n),...SB({kind:e,...t,age:0,sincePlanned:0},n)],t.seconds),ee=()=>{for(;_.length;){let e=_.shift(),t=bB(e);if(!p.includes(e)||!oB(t,v.land))continue;let r=C(e);return Object.assign(e,dB(EF[e.kind],t,v.reach,v.land,D(e),n),{sincePlanned:0}),C(e).forEach((t,n)=>e.floats[n].shifted(t.y-r[n].y)),!0}return!1},I=t=>{if(!b)return!1;b.left-=t;let n=!T()&&p.length<c.most&&y>=e.flockWaits.calm&&j(`flock`,b.from,b.reach,b.reach);return(n||b.left<=0)&&(b=null),n};return{count:w,where:e=>p.filter(t=>t.kind===e).map(S),hulls:P,send(e,t,n,r,i=[]){if(!E()){if(_B(e)||M(0))return g.push({kind:e,since:0,from:t,size:n,reach:r,land:i,search:null}),`sent`;if(j(e,t,n,r))return`sent`}return O(e,t),`answered`},flock(t,n){g.length=0,p=p.filter(e=>e.age>hB),b={from:t,reach:n,left:e.flockWaits.most},I(0)||O(`flock`,t)},landRose(e,t){for(let t of g)Object.assign(t,{land:e,search:null});v={land:e,reach:t},_=p.filter(vB),y=0},update(e){y+=e,m+=e;for(let t of g)t.since+=e;ee()||N(),I(e);let t=p.length>0;for(let t of p)t.clock+=e,t.sincePlanned+=e,t.age=t.timetable?cR(t,t.sincePlanned):t.age+e,t.sinceAnswer+=e,vB(t)&&C(t).forEach((n,a)=>t.floats[a].update(e,n,EF[t.kind].bodies[a].within*t.size,r,i));if(p=p.filter(e=>e.age<e.seconds+Math.max(...d[e.kind].behind)),t&&!p.length&&(m=0),p.length||h){h=p.length>0;for(let e of f)e.count=0;for(let e of p)d[e.kind].draw(e);for(let e of f)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}}}(oW.scene,{sea:aW,heightAt:dW.heightAt,windAt:lW.at,toysGiveWay:uW.toysGiveWay,heard:e=>e===`flock`?wW.flock():wW.visit(e)}),CW=function(){let t=[],n=-1/0;return{press(r,i){if(t=[...t.filter(t=>i-t.at<=e.palmSeconds),{place:r,at:i}],t.length<e.palmKeys||i-n<e.palmGapSeconds)return null;n=i;let a=e=>t.reduce((t,n)=>t+e(n.place),0)/t.length;return{u:a(e=>e.u),v:a(e=>e.v)}}}}(),wW=function(t=()=>new AudioContext){let n=null,r,i,a=!1,c=[],l=new Map,N=[],P,F,ee=null,I=()=>a?0:e.masterVolume,te=()=>{let a=t();r=a.createGain(),r.gain.value=I(),r.connect(a.destination),i=a.createDynamicsCompressor(),i.threshold.value=-20,i.knee.value=12,i.ratio.value=16,i.attack.value=.003,i.release.value=.2,i.connect(r);let c=e=>{let t=a.createBuffer(1,e.length,a.sampleRate);return t.getChannelData(0).set(e),t};P=c(o(O*a.sampleRate)),F=c(s(e.clouds.rainSeconds*a.sampleRate,a.sampleRate)),n=a},ne=e=>(N=N.filter(t=>t>e.currentTime-1)).length,re=e=>c=c.filter(t=>t.ends>e.currentTime),ie=e=>re(e).filter(e=>e.kind===`note`).length,L=(t,n,r=e.callGapSeconds)=>t.currentTime-(l.get(n)??-1/0)<r||ie(t)>=e.maxVoices||ne(t)>e.calmNotes&&t.currentTime-Math.max(-1/0,...l.values())<e.mashingCallGapSeconds?!1:(l.set(n,t.currentTime),!0),R=(t,n,r)=>{for(re(t);c.length>=e.maxVoices;){let e=c.findIndex(e=>e.kind===`extra`),[n]=c.splice(Math.max(0,e),1);n.out.gain.setTargetAtTime(0,t.currentTime,g)}let a=t.createGain();return a.connect(i),c.push({kind:n,out:a,ends:t.currentTime+r}),a},ae=(e,t,n,r,i,a=0)=>{let o=e.createOscillator(),s=e.currentTime+a;return o.type=t,o.frequency.setValueAtTime(n,s),o.connect(r),o.start(s),o.stop(s+i),o},oe=(e,t,n,r,i,{starts:a=m,heard:o=i}={})=>{let s=R(e,t,o),c=e.currentTime,l=e.createGain();return l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(r,c+a),l.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(s),(t,r)=>{let a=e.createGain();a.gain.value=r,a.connect(l),ae(e,`sine`,n*t,a,i)}},se=(e,{pitch:t,wave:n,mouth:r,wobble:i,volume:a},o=0)=>{let s=e.currentTime+o,c=t.at(-1)[0],l=R(e,`extra`,o+c+.1),u=e.createGain();u.gain.setValueAtTime(1e-4,s),u.gain.linearRampToValueAtTime(a,s+Math.min(.05,c*.2)),u.gain.setValueAtTime(a,s+c*.6),u.gain.linearRampToValueAtTime(1e-4,s+c),u.connect(l);let d=e.createBiquadFilter();d.type=`lowpass`,d.Q.value=3,d.frequency.setValueAtTime(r[0],s),d.frequency.linearRampToValueAtTime(r[1],s+c*.35),d.frequency.linearRampToValueAtTime(r[0],s+c);let f=e.createGain();if(f.connect(d),d.connect(u),i){let t=e.createGain();t.gain.value=i[1]/2,f.gain.value=1-i[1]/2,ae(e,`sine`,i[0],t,c,o),t.connect(f.gain)}let p=ae(e,n,t[0][1],f,c,o);for(let[e,n]of t.slice(1))p.frequency.linearRampToValueAtTime(n,s+e)},ce=(e,{notes:t,apart:n,swell:r,ring:i,volume:a})=>{let o=R(e,`extra`,t.length*n+i);t.forEach((t,s)=>{let c=e.currentTime+s*n,l=e.createGain();l.gain.setValueAtTime(1e-4,e.currentTime),l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(a,c+r),l.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(o),ae(e,`triangle`,t,l,s*n+i)})},le=(e,t,n,r=0)=>{let i=e.createBufferSource();return i.buffer=t,i.connect(n),i.start(e.currentTime+r),i},ue=(e,t)=>{let n=e.createBiquadFilter();return n.type=`lowpass`,n.Q.value=.5,n.frequency.setValueAtTime(t,e.currentTime),n},de=(e,{seconds:t,rise:n,fall:r,mouth:i,volume:a},o=0)=>{let s=e.currentTime+o,c=e.createGain();c.gain.setValueAtTime(1e-4,e.currentTime),c.gain.setValueAtTime(1e-4,s),c.gain.linearRampToValueAtTime(a,s+n),c.gain.setValueAtTime(a,s+t-r),c.gain.linearRampToValueAtTime(1e-4,s+t),c.connect(R(e,`extra`,o+t));let l=ue(e,i[0]);l.frequency.setValueAtTime(i[0],s),l.frequency.linearRampToValueAtTime(i[1],s+t*.4),l.frequency.linearRampToValueAtTime(i[0],s+t),l.connect(c),le(e,P,l,o).stop(s+t)},fe=e=>{let t=e.createGain();t.gain.setValueAtTime(0,e.currentTime),t.connect(i);let n=ue(e,400);return n.connect(t),le(e,P,n).loop=!0,{out:t,filter:n,listens:0,volume:0}};return{async unlock(){try{n||te(),await n.resume()}catch{}},pause:()=>void n?.suspend(),setMuted(e){a=e,n&&(r.gain.value=I())},poke(t,r,i=!1){if(!n)return;N.push(n.currentTime);let a=Math.min(1,e.calmNotes/ne(n))*(i?e.gentleNote:1),o=h+-.022*a,s=oe(n,`note`,u(t,r),d*Math.sqrt(a),f,{starts:o,heard:p});s(1,1),s(2,.12+r*.07),s(4,r*.035)},call(e){n&&L(n,e)&&se(n,k[e])},visit(e){let t=j[e];n&&t&&L(n,e)&&se(n,t,A)},flock(){n&&L(n,`flock`)&&se(n,M,A)},bell(){if(!n||!L(n,`bell`))return;let e=oe(n,`extra`,523.25,.2,2.2);e(1,1),e(2.4,.45),e(4.5,.15)},join(){n&&L(n,`join`)&&ce(n,_)},weather(e){if(!n)return;ee??=fe(n);let t=n.currentTime;if(t<ee.listens)return;ee.listens=t+T;let r=Math.min(1,Math.max(0,e)),i=C*(.6+.4*r)*(1-Math.min(1,ne(n)/w));ee.out.gain.setTargetAtTime(i,t,i<ee.volume?E:D),ee.filter.frequency.setTargetAtTime(400+600*r,t,D),ee.volume=i},rain(){let t=e.clouds.rainSeconds;if(!n||!L(n,`rain`,t))return;let r=R(n,`extra`,t),i=n.createGain();i.gain.value=S,i.connect(r),le(n,F,i)},puff(){n&&L(n,`puff`,y.seconds)&&de(n,y)},overflow(){n&&L(n,`overflow`,x+b.seconds)&&(ce(n,v),de(n,b,x))},activeVoices:()=>n?re(n).length:0}}(),TW=function(t){let n=e.detail,r=0,i=0,a=n.slowest,o=0,s=!1,c=n.settleSeconds,l=0,u=0,d=0,f=e=>{r=e,c=n.settleSeconds,l=0,t(r)};return{get level(){return r},frame(e){if(e>n.pauseSeconds)return;if(c>0){c-=e;return}if(u+=e,d++,u<n.judgeSeconds)return;let t=d/u;t>=n.slowest&&(a=n.slowest),r===0&&(o=t);let p=t<a;l=p?0:l+u,u=0,d=0,p?(s&&(i=r+1),s=!1,r<EB?f(r+1):t<o*n.helps&&(a=t*n.nearly,i=0,f(0))):(s=!1,r>i&&l>=n.tryAfterSeconds&&(f(r-1),s=!0))}}}(t=>{oW.setSharpness(t>0?e.detail.sharpness:1),fW.show(t<2),uW.ripples.setCells(t>2?e.ripples.fewCells:e.ripples.cells),dW.setCoarse(t>2)}),EW=function(e,t){if(!new URLSearchParams(t).has(`speed`))return()=>{};let n=document.createElement(`div`);n.style.cssText=`position:fixed;left:max(8px,env(safe-area-inset-left));bottom:8px;z-index:5;pointer-events:none;font:14px system-ui,sans-serif;color:#1d4a63`,e.append(n);let r=0,i=0;return(e,t)=>{r+=e,i++,r<rV||(n.textContent=`${Math.round(i/r)} fps, detail ${t}`,r=0,i=0)}}(document.body,location.search),eG=1.2,tG=.5;function nG(t){if(t.kind!==`poke`)return;let n=cW.poke(t.place),{x:r,z:i,r:a}=uW.press(t.place,n);dW.pressed(r*e.oceanRadius,i*e.oceanRadius);let o=n[0].kind===`splashed`;xW.ring(r*e.oceanRadius,i*e.oceanRadius,a*e.oceanRadius,!o&&uW.isOpen(r,i,0)),hW.reveal(r*e.oceanRadius,0,i*e.oceanRadius,tG),wW.poke(t.place,n[0].spot.stage,o);for(let t of n){if(t.kind===`splashed`){xW.dab(r*e.oceanRadius,i*e.oceanRadius,a*e.oceanRadius);continue}for(let{x:n,z:r}of t.kind===`joined`?[t.join.a,t.join.b]:[t.spot])hW.reveal(n*e.spotSpread,eG,r*e.spotSpread);let n=yW.react(t);if(xW.splash(t.spot.x*e.spotSpread,t.spot.z*e.spotSpread),t.kind===`joined`){let{a:n,b:r}=t.join;xW.splash((n.x+r.x)/2*e.spotSpread,(n.z+r.z)/2*e.spotSpread),wW.join()}if(t.kind===`cheered`){let e=pB(t.spot,t.land),n=yW.leavingFrom(t.spot);hW.reveal(n.x,eG,n.z),SW.send(e,n,t.spot.size,1,yW.shores())}else SW.landRose(yW.shores(),1);n&&wW.call(n),t.kind!==`grew`&&t.spot.character===`home`&&wW.bell()}let{seen:s}=t.place;mW.rain([{x:r,z:i},...n.map(e=>hy(e.spot))],s&&hW.touched(...oW.onScreen(s.x,s.y)))?.answer===`rained`&&wW.rain();let c=CW.press(t.place,performance.now()/1e3);if(c){let{x:t,z:n}=sx(c,aW);SW.flock({x:t*e.spotSpread,z:n*e.spotSpread},1);let r=hy({x:t,z:n});lW.puff(r.x,r.z),wW.puff()}}var rG=(e,t)=>{let n=oW.pointedAt(e,t,yW.standing());return{...lx(n,aW),at:n,seen:{x:e,y:t}}},iG=new Map;function aG(t,n=``){let r=uW.swipe(t),i=e.oceanRadius;if(r&&dW.wake(t.x*i,t.z*i,t.dx*i,t.dz*i,r),t.over===`sea`)return;let a=Math.min(1,t.speed/e.swipe.fullSpeed);lW.follow(t.dx,t.dz,a),mW.slide(t.dx,t.dz,a,iG.get(n)),vW.blow(t.x,t.z,t.dx,t.dz,a,t.over)}var oG=function(t){let n=new Map;return{start(e,t,r,i,a){n.set(e,{x:t,z:r,over:i,seconds:a})},move(r,i,a,o,s){let c=n.get(r);if(!c)return;let[l,u]=[i-c.x,a-c.z];if(o===c.over){let n=Math.hypot(l,u);if(n<e.swipe.step)return;t({x:i,z:a,dx:l,dz:u,speed:n/Math.max(s-c.seconds,.001),over:o},r)}n.set(r,{x:i,z:a,over:o,seconds:s})},end(e){n.delete(e)}}}(aG),sG=function(t){let{sweepKeys:n,sweepLeast:r,sweepMost:i,sweepTravel:a,sweepSteady:o,sweepNarrow:s}=e.swipe,c=[];return{key(e,l,u){c.push({x:e,z:l,seconds:u}),c=c.filter(e=>u-e.seconds<=i);let d=u-c[0].seconds;if(d<r||new Set(c.map(e=>`${e.x},${e.z}`)).size<n)return;let f=e=>c.reduce((t,n)=>t+e(n),0)/c.length,[p,m,h]=[f(e=>e.x),f(e=>e.z),f(e=>e.seconds)],g=f(e=>(e.seconds-h)**2),_=f(e=>(e.x-p)*(e.seconds-h))/g,v=f(e=>(e.z-m)*(e.seconds-h))/g,y=Math.hypot(_,v);if(y*d<a)return;let b=y*y*g,x=f(e=>(((e.x-p)*_+(e.z-m)*v)/y)**2),S=f(e=>(e.x-p)**2+(e.z-m)**2);b<x*o||b<S*s||(c=[],t({x:e,z:l,dx:_*d,dz:v*d,speed:y,over:`both`}))}}}(aG);function cG(e){if(nG(e),e.kind!==`poke`)return;let{x:t,z:n}=hy(sx(e.place,aW));sG.key(t,n,performance.now()/1e3)}function lG(e,t,n,r,i){if(e!==`move`&&iG.delete(t),e===`end`)return oG.end(t);let a=e===`start`&&hW.touched(...oW.onScreen(n,r));a&&iG.set(t,a);let o=oW.swipedAt(n,r,iG.has(t));oG[e](t,o.x,o.z,o.over,i)}var uG=null;async function dG(){if(uG)return;pG.hide(),document.body.classList.add(`playing`);let e=[re(window,cG),ie(iW,rG,nG,lG),function(e){let t=e=>e.preventDefault();return e.addEventListener(`wheel`,t,{passive:!1}),e.addEventListener(`contextmenu`,t),e.addEventListener(`gesturestart`,t),()=>{e.removeEventListener(`wheel`,t),e.removeEventListener(`contextmenu`,t),e.removeEventListener(`gesturestart`,t)}}(window),nV(window,fG)];uG=()=>e.forEach(e=>e()),await Promise.all([eV(document.documentElement),wW.unlock()])}function fG(){uG?.(),uG=null,wW.pause(),document.body.classList.remove(`playing`),pG.show()}var pG=function(e,{onStart:t,onMute:n}){let r=document.createElement(`main`);r.id=`start`,r.innerHTML=`
    <h1>Splashland</h1>
    <button type="button">Start</button>
    <label><input type="checkbox" role="switch" checked /> Sound</label>
    <p>Hold Esc to leave</p>
  `,e.append(r);let i=r.querySelector(`button`),a=r.querySelector(`input`);i.addEventListener(`click`,t),a.addEventListener(`change`,()=>n(!a.checked));let o=!1;return i.addEventListener(`click`,()=>o=!0),{show(){r.hidden=!1,o||i.focus()},hide(){i.blur(),r.hidden=!0}}}(document.body,{onStart:()=>void dG(),onMute:e=>wW.setMuted(e)});pG.show(),function(e){let t=()=>{document.fullscreenElement||e()};return document.addEventListener(`fullscreenchange`,t),()=>document.removeEventListener(`fullscreenchange`,t)}(fG);var mG=0;window.addEventListener(`pointermove`,()=>{document.body.classList.remove(`pointer-idle`),clearTimeout(mG),mG=window.setTimeout(()=>document.body.classList.add(`pointer-idle`),e.pointerHideSeconds*1e3)}),oW.onFrame((e,t,n)=>{lW.update(e);let r=lW.at(0,0);wW.weather(Math.hypot(r.x,r.z)),mW.update(e,lW.at),hW.update(e,SW.where(`plane`)),gW.update(e),vW.update(e),_W.update(e,mW.clouds.some(e=>e.raining)),uW.update(e,SW.hulls),dW.update(e,t),fW.update(e),pW.update(e),bW.update(e),yW.update(e,t,lW.at),xW.update(e),SW.update(e),TW.frame(n),EW(n,TW.level)}),oW.start();